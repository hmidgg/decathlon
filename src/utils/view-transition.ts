import { flushSync } from 'react-dom';

// Runs a state update inside a View Transition when the browser supports it
// (and the user has not asked for reduced motion), so the page visibly morphs.
export const withViewTransition = (update: () => void) => {
  const reduceMotion = window.matchMedia?.(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  if (!document.startViewTransition || reduceMotion) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
};
