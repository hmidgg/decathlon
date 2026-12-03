import { BookOpen, Minus, Plus, Square, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';

import { cn } from '@/utils/cn';

import { useReadingPrefs } from '../stores/reading-prefs';

type ReadingToolbarProps = {
  // Text read aloud by the "Écouter" button.
  summary: string;
};

// Sits on the card's blue header strip.
const idle =
  'text-primary-foreground/85 hover:bg-white/10 hover:text-primary-foreground';
const on = 'bg-white text-primary';

const tool =
  'inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-[13px] font-bold transition-[background-color,color] duration-150';

export const ReadingToolbar = ({ summary }: ReadingToolbarProps) => {
  const { zen, toggleZen, fontScale, setFontScale } = useReadingPrefs();
  const [speaking, setSpeaking] = useState(false);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const speak = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(summary);
    utterance.lang = 'fr-FR';
    utterance.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  return (
    <div
      role="toolbar"
      aria-label="Options de lecture"
      className="flex flex-wrap items-center gap-1"
    >
      <button
        type="button"
        aria-pressed={zen}
        onClick={toggleZen}
        className={cn(tool, zen ? on : idle)}
      >
        <BookOpen className="size-4" aria-hidden />
        <span className="max-sm:sr-only">Lecture zen</span>
      </button>
      <span className="mx-1 h-4 w-px bg-white/30" aria-hidden />
      <button
        type="button"
        aria-label="Réduire le texte"
        onClick={() => setFontScale(fontScale - 0.125)}
        className={cn(tool, idle)}
      >
        <Minus className="size-3.5" aria-hidden />A
      </button>
      <button
        type="button"
        aria-label="Agrandir le texte"
        onClick={() => setFontScale(fontScale + 0.125)}
        className={cn(tool, idle)}
      >
        <Plus className="size-3.5" aria-hidden />A
      </button>
      {canSpeak && (
        <>
          <span className="mx-1 h-4 w-px bg-white/30" aria-hidden />
          <button
            type="button"
            aria-pressed={speaking}
            onClick={speak}
            className={cn(tool, speaking ? on : idle)}
          >
            {speaking ? (
              <Square className="size-3.5" aria-hidden />
            ) : (
              <Volume2 className="size-4" aria-hidden />
            )}
            <span className="max-sm:sr-only">
              {speaking ? 'Arrêter' : 'Écouter'}
            </span>
          </button>
        </>
      )}
    </div>
  );
};
