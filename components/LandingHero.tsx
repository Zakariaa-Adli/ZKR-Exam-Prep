'use client';

import {
  IconArrowRight,
  IconLayers,
  IconShield,
  IconUpload,
} from './ui/icons';

interface LandingHeroProps {
  onUploadClick: () => void;
  onFlashcardsClick: () => void;
  onMethodologyClick: () => void;
  onShowcaseClick: () => void;
  flashcardCount: number;
  offlineReady: boolean;
}

const VERIFICATION_LEVELS = [
  {
    level: 'L1',
    title: 'Source Key',
    desc: 'Official document keys remain immutable and are scored objectively.',
    tone: 'ok',
  },
  {
    level: 'L2',
    title: 'AI Proposal',
    desc: 'Model suggestions are clearly labeled and excluded from formal scores.',
    tone: 'warn',
  },
  {
    level: 'L3',
    title: 'Independent Check',
    desc: 'Verified by dual-model agreement or deterministic arithmetic.',
    tone: 'info',
  },
  {
    level: 'L4',
    title: 'Human Confirmed',
    desc: 'Reviewed and approved directly by you inside the Question Library.',
    tone: 'ok',
  },
] as const;

export function LandingHero({
  onUploadClick,
  onFlashcardsClick,
  onMethodologyClick,
  onShowcaseClick,
  flashcardCount,
  offlineReady,
}: LandingHeroProps) {
  return (
    <section aria-label="Welcome to ZKR ExamPrep" className="editorial-landing">
      <div className="editorial-hero-split">
        {/* Left: Editorial Statement & Primary Actions */}
        <div className="editorial-hero-main">
          <div className="editorial-eyebrow">
            <IconShield size={13} />
            <span>{offlineReady ? 'Offline OCR & Local Persistence Ready' : 'Local-First Architecture'}</span>
          </div>

          <h1 className="editorial-hero-title">
            Turn raw exam papers into verified mastery.
          </h1>

          <p className="editorial-hero-lead">
            Upload any PDF, scanned worksheet, or photo. ZKR ExamPrep extracts questions locally,
            separates official answer keys from AI suggestions, and builds timed exams and SM-2
            flashcard decks.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', paddingTop: '4px' }}>
            <button type="button" className="btn warm lg" onClick={onUploadClick}>
              <IconUpload size={16} />
              Upload Exam Document
              <IconArrowRight size={15} />
            </button>
            <button
              type="button"
              className="btn secondary lg"
              onClick={onFlashcardsClick}
            >
              <IconLayers size={16} />
              Spaced Repetition {flashcardCount > 0 ? `(${flashcardCount})` : ''}
            </button>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', fontSize: '13px' }}>
            <button type="button" className="btn ghost sm" onClick={onMethodologyClick} style={{ paddingLeft: 0 }}>
              How Verification Works <IconArrowRight size={13} />
            </button>
            <button type="button" className="btn ghost sm" onClick={onShowcaseClick}>
              Before & After Redesign <IconArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* Right: Hairline-Ruled Verification Ledger */}
        <aside className="verification-ledger" aria-label="Four-level verification system">
          <div className="verification-ledger-title">
            4-Level Verification Integrity
          </div>
          {VERIFICATION_LEVELS.map((item) => (
            <div key={item.level} className="verification-ledger-row">
              <span
                className={`ledger-code badge ${item.tone}`}
                style={{ justifyContent: 'center' }}
              >
                {item.level}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <strong style={{ fontSize: '13.5px', color: 'var(--text-primary)' }}>{item.title}</strong>
                <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {item.desc}
                </span>
              </div>
            </div>
          ))}
        </aside>
      </div>

      {/* Hairline-Divided 4-Stage Learning Workflow */}
      <div className="workflow-index" aria-label="Study workflow">
        <div className="workflow-index-item">
          <span className="workflow-index-num">01 / UPLOAD & EXTRACT</span>
          <strong style={{ fontSize: '14px', color: 'var(--text-primary)' }}>PDF & Offline OCR</strong>
          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            Page-aware parsing with two-column and math repair.
          </span>
        </div>
        <div className="workflow-index-item">
          <span className="workflow-index-num">02 / REVIEW & VERIFY</span>
          <strong style={{ fontSize: '14px', color: 'var(--text-primary)' }}>Audit Answer Keys</strong>
          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            Resolve disputes and confirm answers before scoring.
          </span>
        </div>
        <div className="workflow-index-item">
          <span className="workflow-index-num">03 / PRACTICE & TEST</span>
          <strong style={{ fontSize: '14px', color: 'var(--text-primary)' }}>Timed Exam Simulator</strong>
          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            Distraction-free drills with flag-for-review and hotkeys.
          </span>
        </div>
        <div className="workflow-index-item">
          <span className="workflow-index-num">04 / IMPROVE & REMEMBER</span>
          <strong style={{ fontSize: '14px', color: 'var(--text-primary)' }}>SM-2 & Weak Topics</strong>
          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            Targeted revision drills and spaced repetition decks.
          </span>
        </div>
      </div>
    </section>
  );
}
