import chaussettes from '@/testing/mocks/data/chaussettes.json';
import velo from '@/testing/mocks/data/velo.json';
import { Product } from '@/types/api';

import { getProfile } from '../../lib/personality';
import { DEFAULT_RULES } from '../default-rules';
import { parseProduct } from '../meta';
import { pageSchema } from '../page-schema';
import { VisitorLevel, evaluate, rulesSchema, runRules } from '../rules';

const socks = chaussettes as unknown as Product;
const bike = velo as unknown as Product;
const rules = rulesSchema.parse(DEFAULT_RULES);

const build = (product: Product, level: VisitorLevel = 'auto') =>
  runRules(rules, {
    product,
    profile: getProfile(product),
    context: { level },
  });

const keys = (product: Product, level?: VisitorLevel) =>
  build(product, level).page.blocks.map((b) => b.key);

test('socks get a split page with pack picker and eco, no safety section', () => {
  const { page } = build(socks);

  expect(page.template).toBe('split');
  expect(keys(socks)).toEqual(
    expect.arrayContaining(['pack', 'eco', 'size', 'buy']),
  );
  expect(keys(socks)).not.toContain('warning');
});

test('the bike gets a dossier with a protected safety warning', () => {
  const { page } = build(bike);

  expect(page.template).toBe('dossier');
  expect(page.blocks.find((b) => b.key === 'warning')?.protected).toBe(true);
  expect(keys(bike)).not.toContain('pack');
});

test('a beginner cannot lose the protected warning', () => {
  const { page, trace } = build(bike, 'débutant');

  expect(page.blocks.find((b) => b.key === 'warning')).toBeDefined();
  expect(page.blocks.find((b) => b.key === 'lab-tests')).toBeUndefined();
  expect(trace.find((t) => t.ruleId === 'visitor-beginner')?.skipped).toEqual([
    'remove warning: "warning" is protected',
  ]);
});

test('an expert sees lab tests even on socks', () => {
  expect(keys(socks, 'expert')).toContain('lab-tests');
});

test('numeric comparisons on missing facts never match', () => {
  const facts = {
    product: socks,
    profile: getProfile(socks),
    context: { level: 'auto' as const },
  };
  expect(evaluate({ fact: 'profile.nope', op: 'gt', value: 0 }, facts)).toBe(
    false,
  );
  expect(evaluate({ fact: 'profile.nope', op: 'missing' }, facts)).toBe(true);
});

test('rejects duplicate rule ids and block keys', () => {
  expect(
    rulesSchema.safeParse([...DEFAULT_RULES, DEFAULT_RULES[0]]).success,
  ).toBe(false);
  expect(
    pageSchema.safeParse({
      template: 'split',
      tone: 'playful',
      blocks: [
        { key: 'a', type: 'title' },
        { key: 'a', type: 'price' },
      ],
    }).success,
  ).toBe(false);
});

test('meta schema fills defaults and rejects products without models', () => {
  const { reviews, ...withoutReviews } = socks;
  const parsed = parseProduct(withoutReviews);
  expect(parsed.ok && parsed.product.reviews).toEqual({
    notation: 0,
    count: 0,
  });
  expect(reviews.count).toBeGreaterThan(0);

  const broken = parseProduct({ ...socks, models: [] });
  expect(broken.ok).toBe(false);
});
