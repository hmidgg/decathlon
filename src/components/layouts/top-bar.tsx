import { ArrowLeft } from 'lucide-react';
import * as React from 'react';
import { Link } from 'react-router';

import { paths } from '@/config/paths';

type TopBarProps = {
  back?: boolean;
  actions?: React.ReactNode;
};

// Decathlon-blue bar shared by every page, with the skip link before it.
export const TopBar = ({ back, actions }: TopBarProps) => (
  <>
    <a
      href="#contenu"
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:font-bold focus:text-foreground"
    >
      Aller au contenu
    </a>
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 bg-primary px-3 text-primary-foreground shadow-[0_1px_0_rgb(255_255_255/0.08)] sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        {back && (
          <Link
            to={paths.home.getHref()}
            viewTransition
            className="inline-flex h-10 items-center gap-1.5 rounded-md px-2 text-sm font-bold hover:bg-white/10"
          >
            <ArrowLeft className="size-4" aria-hidden />
            <span className="hidden sm:inline">Toutes les fiches</span>
            <span className="sm:hidden">Fiches</span>
          </Link>
        )}
        <Link
          to={paths.home.getHref()}
          viewTransition
          className="truncate font-display text-xl font-bold uppercase tracking-[0.04em]"
        >
          Caméléon
          <span className="ml-2 hidden font-normal normal-case tracking-normal opacity-80 md:inline">
            · Défi Decathlon, Nuit de l’Info&nbsp;2026
          </span>
        </Link>
      </div>
      {actions}
    </header>
  </>
);
