import { ChevronDown, Sparkles } from 'lucide-react';
import { useId, useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

import { PersonalizeResult } from '../api/personalize';
import { VISITOR_LEVELS, VisitorLevel } from '../engine/rules';

type PersonalizePanelProps = {
  level: VisitorLevel;
  onLevelChange: (level: VisitorLevel) => void;
  onRun: (goal: string) => void;
  onClear: () => void;
  pending: boolean;
  result?: PersonalizeResult;
};

const LEVEL_LABELS: Record<VisitorLevel, string> = {
  auto: 'Standard',
  débutant: 'Débutant',
  confirmé: 'Confirmé',
  expert: 'Expert',
};

// The visitor strip of the job card: one control remaps the whole card,
// the goal field asks the AI to annotate it.
export const PersonalizePanel = ({
  level,
  onLevelChange,
  onRun,
  onClear,
  pending,
  result,
}: PersonalizePanelProps) => {
  const id = useId();
  const [goal, setGoal] = useState('');
  // Phones: the strip folds behind one button so the product leads.
  const [open, setOpen] = useState(false);

  return (
    <section
      aria-label="Profil visiteur"
      className="border-b bg-secondary/70 px-5 py-3 sm:px-8 sm:py-4"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-strip`}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 w-full items-center justify-between gap-3 text-left sm:hidden"
      >
        <span className="field-label">Personnaliser la fiche</span>
        <span className="flex items-center gap-2 text-sm font-bold">
          {LEVEL_LABELS[level]}
          <ChevronDown
            className={cn(
              'size-4 transition-transform duration-200',
              open && 'rotate-180',
            )}
            aria-hidden
          />
        </span>
      </button>
      <div
        id={`${id}-strip`}
        className={cn(
          'flex-wrap items-end gap-x-6 gap-y-4 max-sm:pb-1 max-sm:pt-3',
          open ? 'flex' : 'hidden sm:flex',
        )}
      >
        <fieldset className="max-sm:w-full">
          <legend className="field-label mb-2">Profil visiteur</legend>
          <div className="grid grid-cols-4 rounded-md border border-input bg-card p-0.5 sm:inline-grid">
            {VISITOR_LEVELS.map((l) => (
              <label
                key={l}
                className={cn(
                  'relative cursor-pointer rounded-[calc(var(--radius)-2px)] px-1.5 py-2 text-center text-[13px] font-bold sm:px-3 sm:text-sm transition-[background-color,color] duration-150 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring',
                  level === l
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <input
                  type="radio"
                  name={`${id}-level`}
                  value={l}
                  checked={level === l}
                  onChange={() => onLevelChange(l)}
                  className="sr-only"
                />
                {LEVEL_LABELS[l]}
              </label>
            ))}
          </div>
        </fieldset>

        <form
          className="flex flex-1 flex-wrap items-end gap-2 sm:min-w-72"
          onSubmit={(e) => {
            e.preventDefault();
            onRun(goal.trim());
          }}
        >
          <div className="min-w-48 flex-1">
            <label htmlFor={id} className="field-label mb-2 block">
              Objectif{' '}
              <span className="normal-case tracking-normal">(facultatif)</span>
            </label>
            <input
              id={id}
              name="objectif"
              autoComplete="off"
              value={goal}
              maxLength={300}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="ex. aller au travail à vélo…"
              className="h-10 w-full rounded-md border border-input bg-card px-3 text-base placeholder:text-muted-foreground/80"
            />
          </div>
          <Button
            type="submit"
            isLoading={pending}
            disabled={pending}
            className="h-10 max-sm:w-full"
            icon={<Sparkles className="size-4" aria-hidden />}
          >
            {pending ? 'Adaptation…' : 'Adapter la fiche'}
          </Button>
        </form>
      </div>

      <div aria-live="polite">
        {result && (
          <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
            <span
              className={cn(
                'rounded-sm px-1.5 py-0.5 font-display text-xs font-bold uppercase tracking-[0.08em]',
                result.source === 'ai'
                  ? 'bg-stamp text-foreground'
                  : 'border border-input bg-card text-muted-foreground',
              )}
            >
              {result.source === 'ai'
                ? `IA · ${result.detail}`
                : `Local · ${result.detail}`}
            </span>
            <span className="text-foreground/80">{result.plan.rationale}</span>
            <button
              type="button"
              onClick={onClear}
              className="font-bold text-primary underline-offset-4 hover:underline"
            >
              Revenir à la fiche standard
            </button>
          </p>
        )}
      </div>
    </section>
  );
};
