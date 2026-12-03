import { create } from 'zustand';

import { VisitorLevel } from '../engine/rules';

// Visitor preferences shared by every product page.
type ReadingPrefsStore = {
  zen: boolean;
  fontScale: number;
  level: VisitorLevel;
  toggleZen: () => void;
  setFontScale: (scale: number) => void;
  setLevel: (level: VisitorLevel) => void;
};

export const useReadingPrefs = create<ReadingPrefsStore>((set) => ({
  zen: false,
  fontScale: 1,
  level: 'auto',
  toggleZen: () => set((s) => ({ zen: !s.zen })),
  setFontScale: (fontScale) =>
    set({ fontScale: Math.min(1.5, Math.max(0.875, fontScale)) }),
  setLevel: (level) => set({ level }),
}));
