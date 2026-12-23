'use client';

import Image from 'next/image';
import type { ViewTab } from './Home';

interface GlobalBackdropProps {
  view: ViewTab;
  hasActiveExam: boolean;
}

/**
 * Persistent full-viewport atmospheric backdrop built around `public/hero/hero.jpg`.
 * Adapts opacity and scrim intensity per route so landing/dashboard feel distinctly
 * alpine while reading-heavy simulator and review views remain distraction-free.
 */
export function GlobalBackdrop({ view, hasActiveExam }: GlobalBackdropProps) {
  const mode =
    view === 'practice' || view === 'review'
      ? 'focus'
      : view === 'dashboard' && !hasActiveExam
        ? 'landing'
        : 'workspace';

  return (
    <div className={`global-backdrop global-backdrop--${mode}`} aria-hidden="true">
      <Image
        src="/hero/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="global-backdrop-img"
      />
      <div className="global-backdrop-scrim" />
    </div>
  );
}
