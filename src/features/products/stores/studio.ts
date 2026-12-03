import { create } from 'zustand';

import { DEFAULT_RULES } from '../engine/default-rules';
import { Rule, rulesSchema } from '../engine/rules';

// Studio state. Like a draft/published page version: the JSON being typed is
// a draft; only a draft that validates replaces the live rules, so a typo
// never breaks the page.
type StudioStore = {
  open: boolean;
  rules: Rule[];
  draft: string;
  errors: string[];
  toggle: () => void;
  setDraft: (draft: string) => void;
  applyDraft: () => void;
  toggleRule: (id: string) => void;
  reset: () => void;
};

const DEFAULTS = rulesSchema.parse(DEFAULT_RULES);
const toText = (rules: Rule[]) => JSON.stringify(rules, null, 2);

export const useStudio = create<StudioStore>((set, get) => ({
  open: false,
  rules: DEFAULTS,
  draft: toText(DEFAULTS),
  errors: [],
  toggle: () => set((s) => ({ open: !s.open })),
  setDraft: (draft) => set({ draft }),
  applyDraft: () => {
    let json: unknown;
    try {
      json = JSON.parse(get().draft);
    } catch (e) {
      set({ errors: [`JSON invalide : ${(e as Error).message}`] });
      return;
    }
    const result = rulesSchema.safeParse(json);
    if (!result.success) {
      set({
        errors: result.error.issues.map(
          (i) => `${i.path.join('.') || '(racine)'} : ${i.message}`,
        ),
      });
      return;
    }
    set({ rules: result.data, draft: toText(result.data), errors: [] });
  },
  toggleRule: (id) => {
    const rules = get().rules.map((r) =>
      r.id === id ? { ...r, enabled: !r.enabled } : r,
    );
    set({ rules, draft: toText(rules), errors: [] });
  },
  reset: () => set({ rules: DEFAULTS, draft: toText(DEFAULTS), errors: [] }),
}));
