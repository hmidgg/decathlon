import { SlidersHorizontal } from 'lucide-react';

import { cn } from '@/utils/cn';

import { useStudio } from '../stores/studio';

export const StudioToggle = () => {
  const { open, toggle } = useStudio();
  return (
    <button
      type="button"
      aria-pressed={open}
      onClick={toggle}
      className={cn(
        'inline-flex h-10 items-center gap-2 rounded-md border px-3 text-sm font-bold transition-[background-color,color,border-color] duration-150',
        open
          ? 'border-white bg-white text-primary'
          : 'border-white/40 hover:border-white hover:bg-white/10',
      )}
    >
      <SlidersHorizontal className="size-4" aria-hidden />
      Studio
    </button>
  );
};
