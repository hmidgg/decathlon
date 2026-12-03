import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';

import { Head } from '@/components/seo';
import { useNotifications } from '@/components/ui/notifications';
import { Spinner } from '@/components/ui/spinner';
import { Product } from '@/types/api';
import { cn } from '@/utils/cn';
import { withViewTransition } from '@/utils/view-transition';

import { useProduct } from '../api/get-product';
import { PersonalizeResult, usePersonalize } from '../api/personalize';
import { planToRule, toPersonalizeRequest } from '../engine/ai-plan';
import { parseProduct } from '../engine/meta';
import {
  Rule,
  VISITOR_LEVELS,
  VisitorLevel,
  ruleSchema,
  runRules,
} from '../engine/rules';
import { ProductProfile, getProfile } from '../lib/personality';
import { productThemeVars } from '../lib/theme';
import { useReadingPrefs } from '../stores/reading-prefs';
import { useStudio } from '../stores/studio';

import { PageRuntimeProvider } from './blocks/page-runtime';
import { SchemaRenderer } from './blocks/schema-renderer';
import { PersonalizePanel } from './personalize-panel';
import { formatPrice } from './product-bits';
import { ReadingToolbar } from './reading-toolbar';
import { StudioPanel } from './studio-panel';

const spokenSummary = (product: Product, profile: ProductProfile) =>
  [
    product.webLabel,
    `${formatPrice(profile.price, profile.currency)}.`,
    product.catchline,
    product.usageRestriction,
    ...product.productBenefits
      .slice(0, 3)
      .map((b) => `${b.productBenefitLabel} : ${b.productBenefitValue}`),
  ]
    .filter(Boolean)
    .join(' ');

// product JSON → meta schema → profile → rules → page schema → renderer
export const ProductView = ({ productId }: { productId: string }) => {
  const productQuery = useProduct({ productId });
  const parsed = useMemo(
    () => productQuery.data && parseProduct(productQuery.data.data),
    [productQuery.data],
  );
  const product = parsed?.ok ? parsed.product : undefined;
  const profile = useMemo(() => product && getProfile(product), [product]);

  const { zen, fontScale, level, setLevel } = useReadingPrefs();
  const { open: studioOpen, rules } = useStudio();

  // The visitor level lives in the URL (?niveau=expert), so a demo state can
  // be shared, refreshed and navigated with Back/Forward.
  const [searchParams, setSearchParams] = useSearchParams();
  const urlLevel = searchParams.get('niveau') as VisitorLevel | null;
  useEffect(() => {
    const next =
      urlLevel && VISITOR_LEVELS.includes(urlLevel) ? urlLevel : 'auto';
    if (next !== level) setLevel(next);
  }, [urlLevel]); // eslint-disable-line react-hooks/exhaustive-deps
  const changeLevel = (next: VisitorLevel) =>
    withViewTransition(() => {
      setLevel(next);
      setSearchParams(
        (params) => {
          if (next === 'auto') params.delete('niveau');
          else params.set('niveau', next);
          return params;
        },
        { replace: true },
      );
    });
  const base = useMemo(
    () =>
      product && profile
        ? runRules(rules, { product, profile, context: { level } })
        : undefined,
    [product, profile, rules, level],
  );

  // The AI plan becomes one more rule on top of the base page. It belongs to
  // the level it was asked for: switching level drops it.
  const personalizeMutation = usePersonalize();
  const [ai, setAi] = useState<{
    level: VisitorLevel;
    rule: Rule;
    result: PersonalizeResult;
  }>();
  const aiRule = ai?.level === level ? ai.rule : undefined;
  const result = useMemo(
    () =>
      product && profile && base && aiRule
        ? runRules([...rules, aiRule], {
            product,
            profile,
            context: { level },
          })
        : base,
    [product, profile, base, aiRule, rules, level],
  );

  const runPersonalize = (goal: string) => {
    if (!product || !profile || !base) return;
    const aiLevel = level === 'auto' ? 'confirmé' : level;
    personalizeMutation.mutate(
      toPersonalizeRequest(product, profile, base.page, aiLevel, goal),
      {
        onSuccess: (res) =>
          withViewTransition(() =>
            setAi({
              level,
              rule: ruleSchema.parse(
                planToRule(res.plan, base.page, res.source),
              ),
              result: res,
            }),
          ),
      },
    );
  };

  const [color, setColor] = useState<string>();
  const [size, setSize] = useState<string>();
  const [lots, setLots] = useState(1);

  if (productQuery.isLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (parsed && !parsed.ok) {
    return (
      <div role="alert" className="mx-auto max-w-xl p-8">
        <p className="font-semibold">Ce produit ne respecte pas le schéma.</p>
        <ul className="mt-2 list-disc pl-5 font-mono text-sm">
          {parsed.issues.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (!product || !profile || !result) return null;

  const activeColor = color ?? product.models[0].colors[0].colorHexa;

  const addToCart = () =>
    useNotifications.getState().addNotification({
      type: 'success',
      title: 'Ajouté au panier',
      message: `${lots} × ${product.webLabel}${size ? ` (${size})` : ''}`,
    });

  return (
    <div
      className={cn(
        studioOpen &&
          'lg:grid lg:h-[calc(100dvh-3.5rem)] lg:grid-cols-[minmax(0,1fr)_400px]',
      )}
    >
      <div
        data-archetype={profile.archetype}
        style={{
          ...productThemeVars(activeColor),
          fontSize: `${fontScale}rem`,
        }}
        className="min-h-[calc(100dvh-3.5rem)] px-3 pb-16 pt-4 sm:px-6 lg:overflow-y-auto"
      >
        <Head title={product.webLabel} description={product.designedFor} />
        <PageRuntimeProvider
          value={{
            product,
            profile,
            page: result.page,
            color: activeColor,
            setColor: (hex) => withViewTransition(() => setColor(hex)),
            size,
            setSize,
            lots,
            setLots,
            addToCart,
            zen,
            inspect: studioOpen,
          }}
        >
          <SchemaRenderer
            tools={<ReadingToolbar summary={spokenSummary(product, profile)} />}
            profile={
              <PersonalizePanel
                level={level}
                onLevelChange={changeLevel}
                onRun={runPersonalize}
                onClear={() => withViewTransition(() => setAi(undefined))}
                pending={personalizeMutation.isPending}
                result={aiRule ? ai?.result : undefined}
              />
            }
          />
        </PageRuntimeProvider>
      </div>
      {studioOpen && (
        <div className="h-[70vh] border-t lg:h-auto lg:overflow-hidden lg:border-t-0">
          <StudioPanel
            page={result.page}
            trace={result.trace}
            aiRule={aiRule}
          />
        </div>
      )}
    </div>
  );
};
