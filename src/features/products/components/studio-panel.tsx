import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

import { FIELD_ROLES } from '../engine/meta';
import { PageSchema } from '../engine/page-schema';
import { Rule, TraceEntry } from '../engine/rules';
import { useStudio } from '../stores/studio';

type StudioPanelProps = {
  page: PageSchema;
  trace: TraceEntry[];
  aiRule?: Rule;
};

const TABS = ['Règles', 'JSON', 'Schéma', 'Faits'] as const;

// Control plane for the product page: rules are authored here as data and the
// page (the runtime) re-renders from them instantly.
export const StudioPanel = ({ page, trace, aiRule }: StudioPanelProps) => {
  const { rules, draft, errors, setDraft, applyDraft, toggleRule, reset } =
    useStudio();
  const [tab, setTab] = useState<(typeof TABS)[number]>('Règles');
  const traceById = new Map(trace.map((t) => [t.ruleId, t]));

  return (
    <aside
      aria-label="Studio"
      className="flex h-full flex-col border-l bg-white text-sm text-slate-900"
    >
      <header className="flex items-center justify-between border-b p-3">
        <p className="font-bold">
          Studio <span className="font-normal text-slate-500">· moteur</span>
        </p>
        <Button size="sm" variant="ghost" onClick={reset}>
          Réinitialiser
        </Button>
      </header>

      <div role="tablist" className="flex border-b">
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={cn(
              'flex-1 py-2 font-medium',
              tab === t
                ? 'border-b-2 border-slate-900'
                : 'text-slate-500 hover:text-slate-900',
            )}
          >
            {t}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="flex-1 overflow-y-auto p-3">
        {tab === 'Règles' && aiRule && (
          <div className="mb-3 rounded border border-violet-300 bg-violet-50 p-2">
            <p className="font-mono font-semibold">
              ✨ {aiRule.id}{' '}
              <span className="rounded bg-violet-200 px-1 text-xs font-normal">
                IA · priorité {aiRule.priority}
              </span>
            </p>
            <p className="text-slate-600">{aiRule.description}</p>
            <ul className="mt-1 space-y-0.5 font-mono text-xs">
              {trace
                .find((t) => t.ruleId === aiRule.id)
                ?.applied.map((a) => (
                  <li key={a} className="text-green-700">
                    ✓ {a}
                  </li>
                ))}
              {trace
                .find((t) => t.ruleId === aiRule.id)
                ?.skipped.map((s) => (
                  <li key={s} className="text-amber-700">
                    ⨯ {s}
                  </li>
                ))}
            </ul>
          </div>
        )}
        {tab === 'Règles' && (
          <ul className="space-y-2">
            {rules.map((r) => {
              const t = traceById.get(r.id);
              return (
                <li key={r.id} className="rounded border p-2">
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked={r.enabled}
                      onChange={() => toggleRule(r.id)}
                      aria-label={`Activer la règle ${r.id}`}
                      className="mt-1"
                    />
                    <span className="flex-1">
                      <span className="font-mono font-semibold">{r.id}</span>
                      <span
                        className={cn(
                          'ml-2 rounded px-1 text-xs',
                          !r.enabled
                            ? 'bg-slate-100 text-slate-500'
                            : t?.matched
                              ? 'bg-green-100 text-green-800'
                              : 'bg-slate-100 text-slate-600',
                        )}
                      >
                        {!r.enabled ? 'off' : t?.matched ? 'actif' : 'inactif'}
                      </span>
                      <span className="block text-slate-600">
                        {r.description}
                      </span>
                    </span>
                  </div>
                  {t?.matched && (
                    <ul className="mt-1 space-y-0.5 pl-6 font-mono text-xs">
                      {t.applied.map((a) => (
                        <li key={a} className="text-green-700">
                          ✓ {a}
                        </li>
                      ))}
                      {t.skipped.map((s) => (
                        <li key={s} className="text-amber-700">
                          ⨯ {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        {tab === 'JSON' && (
          <div className="flex h-full flex-col gap-2">
            <label htmlFor="studio-rules" className="text-slate-600">
              Brouillon des règles : appliqué seulement s’il est valide.
            </label>
            <textarea
              id="studio-rules"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              spellCheck={false}
              className="min-h-96 flex-1 rounded border p-2 font-mono text-xs"
            />
            {errors.length > 0 && (
              <ul
                role="alert"
                className="max-h-32 overflow-y-auto rounded bg-red-50 p-2 text-xs text-red-800"
              >
                {errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            )}
            <Button size="sm" onClick={applyDraft}>
              Appliquer
            </Button>
          </div>
        )}

        {tab === 'Schéma' && (
          <pre className="whitespace-pre-wrap font-mono text-xs">
            {JSON.stringify(page, null, 2)}
          </pre>
        )}

        {tab === 'Faits' && (
          <dl className="space-y-2">
            {Object.entries(FIELD_ROLES).map(([fact, role]) => (
              <div key={fact}>
                <dt className="font-mono text-xs font-semibold">{fact}</dt>
                <dd className="text-slate-600">{role}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </aside>
  );
};
