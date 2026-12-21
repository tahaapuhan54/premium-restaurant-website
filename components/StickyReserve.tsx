'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EASE } from '@/lib/motion';

/**
 * The reservation CTA, pinned to the bottom of the viewport.
 *
 * It arrives once the hero has scrolled away and steps aside again while the
 * reservation section itself is on screen — two identical CTAs on one screen
 * read as a mistake, not an invitation.
 *
 * Driven by two IntersectionObservers rather than a scroll listener: there is no
 * per-frame work, and no hard-coded scroll offset to drift out of sync with the
 * hero's height. Sits below the navbar's z-50 so the mobile drawer covers it.
 */
export default function StickyReserve() {
  const [heroOnScreen, setHeroOnScreen] = useState(true);
  const [sectionOnScreen, setSectionOnScreen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const watch = (id: string, set: (visible: boolean) => void) => {
      const element = document.getElementById(id);
      if (!element) return null;

      // Fires once on observe, so the initial state syncs without a scroll event.
      const observer = new IntersectionObserver(([entry]) => set(entry.isIntersecting));
      observer.observe(element);
      return observer;
    };

    const observers = [watch('top', setHeroOnScreen), watch('reserve', setSectionOnScreen)];
    return () => observers.forEach((observer) => observer?.disconnect());
  }, []);

  const shown = !heroOnScreen && !sectionOnScreen;
  const offset = reduce ? 0 : 24;

  return (
    <AnimatePresence>
      {shown ? (
        <motion.div
          initial={{ opacity: 0, y: offset }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: offset }}
          transition={{ duration: 0.45, ease: EASE }}
          // Mirrors the navbar's scrolled state, so the page is bracketed by the
          // same bar top and bottom.
          className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/10 bg-char-950/80 pb-safe backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-container items-center justify-center px-5 py-3 sm:px-10 sm:py-4">
            <a href="#reserve" className="btn-ember w-full max-w-xs cursor-pointer sm:w-auto">
              Masa Ayırt
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
