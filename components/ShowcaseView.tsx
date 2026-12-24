'use client';

import { useState } from 'react';
import Image from 'next/image';
import { IconArrowLeft, IconArrowRight, IconLayers, IconUpload } from './ui/icons';

interface ShowcaseViewProps {
  onExit: () => void;
  onUpload: () => void;
  onOpenMethodology: () => void;
}

interface ComparisonItem {
  id: 'dark' | 'light' | 'upload' | 'mobile';
  label: string;
  title: string;
  beforeSrc: string;
  afterSrc: string;
  beforeNote: string;
  afterNote: string;
  aspectClass?: string;
}

const COMPARISONS: ComparisonItem[] = [
  {
    id: 'dark',
    label: 'Landing · Dark',
    title: 'Atmospheric Alpine Hero & Hairline Verification Ledger',
    beforeSrc: '/showcase/before-dashboard-dark.png',
    afterSrc: '/showcase/after-dashboard-dark.png',
    beforeNote:
      'Original V0: Generic indigo SaaS template with a dashed empty box, 3+1 orphaned card grid, and no explanation of verification integrity.',
    afterNote:
      'Alpine Atelier V2: Full-viewport hero.jpg backdrop, editorial serif headline, open 4-level verification ledger, and hairline-divided workflow.',
  },
  {
    id: 'light',
    label: 'Landing · Light',
    title: 'Glacial Paper Light Theme & High-Contrast CTA',
    beforeSrc: '/showcase/before-dashboard-light.png',
    afterSrc: '/showcase/after-dashboard-light.png',
    beforeNote:
      'Original V0: Flat white cards with washed-out disabled buttons and no brand photography.',
    afterNote:
      'Alpine Atelier V2: Frosted alpine horizon, crisp #FFFFFF text on burnt terracotta CTA, and theme-adaptive ZKR monogram.',
  },
  {
    id: 'upload',
    label: 'Document Upload',
    title: 'Structured Pipeline & Aligned Engine Toggles',
    beforeSrc: '/showcase/before-upload.png',
    afterSrc: '/showcase/after-upload.png',
    beforeNote:
      'Original V0: Centered inline checkboxes wrapping awkwardly and minimal pipeline context.',
    afterNote:
      'Alpine Atelier V2: Left-aligned engine option cards, frosted workspace backdrop, and clear 4-stage extraction feedback.',
  },
  {
    id: 'mobile',
    label: 'Mobile · 390px',
    title: 'Compact Mobile Navigation & Unclipped Tabs',
    beforeSrc: '/showcase/before-mobile.png',
    afterSrc: '/showcase/after-mobile.png',
    beforeNote:
      'Original V0: Heavy grey horizontal scrollbar clipping "Flashcards" and hiding "Analytics" off-screen.',
    afterNote:
      'Alpine Atelier V2: Zero horizontal overflow, crisp editorial typography, and comfortable touch targets across 360px–390px.',
    aspectClass: 'showcase-frame--mobile',
  },
];

export function ShowcaseView({ onExit, onUpload, onOpenMethodology }: ShowcaseViewProps) {
  const [selectedId, setSelectedId] = useState<ComparisonItem['id']>('dark');
  const [sliderPos, setSliderPos] = useState(52);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');

  const active = COMPARISONS.find((c) => c.id === selectedId) ?? COMPARISONS[0];

  return (
    <section aria-labelledby="showcaseTitle" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Editorial Header */}
      <div className="page-header">
        <div>
          <span className="editorial-eyebrow" style={{ marginBottom: '6px' }}>
            Product Transformation · Before & After
          </span>
          <h1 id="showcaseTitle">From Generic SaaS to Alpine Atelier</h1>
          <p style={{ maxWidth: '64ch' }}>
            Authentic screenshots comparing the original ZKR ExamPrep interface against the
            Alpine Atelier V2 redesign across dark mode, light mode, upload, and mobile viewports.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn secondary" onClick={onOpenMethodology}>
            <IconLayers size={15} /> Methodology
          </button>
          <button type="button" className="btn secondary" onClick={onExit}>
            <IconArrowLeft size={15} /> Back to Dashboard
          </button>
        </div>
      </div>

      {/* Controls Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }} role="tablist" aria-label="Comparison views">
          {COMPARISONS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selectedId === item.id}
              className={`btn sm ${selectedId === item.id ? 'primary' : 'secondary'}`}
              onClick={() => setSelectedId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            className={`btn sm ${viewMode === 'slider' ? 'primary' : 'ghost'}`}
            onClick={() => setViewMode('slider')}
          >
            Interactive Slider
          </button>
          <button
            type="button"
            className={`btn sm ${viewMode === 'side-by-side' ? 'primary' : 'ghost'}`}
            onClick={() => setViewMode('side-by-side')}
          >
            Side by Side
          </button>
        </div>
      </div>

      {/* Comparison Stage */}
      <div className="card" style={{ padding: '22px', gap: '18px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
          <h2 style={{ margin: 0, fontSize: '18px' }}>{active.title}</h2>
          {viewMode === 'slider' && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-tertiary)' }}>
              Drag slider: {sliderPos}% After / {100 - sliderPos}% Before
            </span>
          )}
        </div>

        {viewMode === 'slider' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className={`showcase-slider-stage ${active.aspectClass ?? ''}`}>
              {/* Base layer: AFTER */}
              <Image
                src={active.afterSrc}
                alt={`After V2 redesign: ${active.title}`}
                fill
                sizes="(max-width: 1100px) 100vw, 1080px"
                style={{ objectFit: 'contain', objectPosition: 'center top' }}
              />
              {/* Clipped overlay: BEFORE */}
              <div
                className="showcase-before-clip"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <Image
                  src={active.beforeSrc}
                  alt={`Before V2 redesign: ${active.title}`}
                  fill
                  sizes="(max-width: 1100px) 100vw, 1080px"
                  style={{ objectFit: 'contain', objectPosition: 'center top' }}
                />
              </div>
              {/* Divider line */}
              <div
                className="showcase-divider"
                style={{ left: `${sliderPos}%` }}
                aria-hidden="true"
              />
              <span className="showcase-tag showcase-tag--before">BEFORE</span>
              <span className="showcase-tag showcase-tag--after">AFTER · V2</span>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12.5px', color: 'var(--text-secondary)' }}>
              <span>Before</span>
              <input
                type="range"
                min={0}
                max={100}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare Before and After screenshots"
                style={{ flex: 1, accentColor: 'var(--accent-warm)', cursor: 'ew-resize' }}
              />
              <span>After (V2)</span>
            </label>
          </div>
        ) : (
          <div className="showcase-side-grid">
            <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <figcaption style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--text-tertiary)' }}>
                BEFORE · ORIGINAL INTERFACE
              </figcaption>
              <div className={`showcase-static-frame ${active.aspectClass ?? ''}`}>
                <Image
                  src={active.beforeSrc}
                  alt={`Before V2: ${active.title}`}
                  fill
                  sizes="(max-width: 900px) 100vw, 520px"
                  style={{ objectFit: 'contain', objectPosition: 'center top' }}
                />
              </div>
            </figure>

            <figure style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <figcaption style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: 'var(--accent-warm)' }}>
                AFTER · ALPINE ATELIER V2
              </figcaption>
              <div className={`showcase-static-frame ${active.aspectClass ?? ''}`}>
                <Image
                  src={active.afterSrc}
                  alt={`After V2: ${active.title}`}
                  fill
                  sizes="(max-width: 900px) 100vw, 520px"
                  style={{ objectFit: 'contain', objectPosition: 'center top' }}
                />
              </div>
            </figure>
          </div>
        )}

        {/* Hairline Rationale Comparison */}
        <div className="showcase-notes-grid">
          <div className="showcase-note">
            <span className="badge" style={{ alignSelf: 'flex-start' }}>Before</span>
            <p style={{ margin: 0, fontSize: '13.5px' }}>{active.beforeNote}</p>
          </div>
          <div className="showcase-note">
            <span className="badge warm" style={{ alignSelf: 'flex-start' }}>After · V2</span>
            <p style={{ margin: 0, fontSize: '13.5px' }}>{active.afterNote}</p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          paddingTop: '14px',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
          Ready to test the extraction and verification workflow yourself?
        </span>
        <button type="button" className="btn warm" onClick={onUpload}>
          <IconUpload size={15} /> Upload Exam Document <IconArrowRight size={14} />
        </button>
      </div>
    </section>
  );
}
