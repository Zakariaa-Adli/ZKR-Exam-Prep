'use client';

import Image from 'next/image';
import {
  IconArrowRight,
  IconLayers,
  IconShield,
  IconUpload,
} from './ui/icons';

interface LandingHeroProps {
  onUploadClick: () => void;
  onFlashcardsClick: () => void;
  flashcardCount: number;
  offlineReady: boolean;
}

const VERIFICATION_LEVELS = [
  {
    level: 'L1',
    title: 'Source Key',
    desc: 'Official document answers are immutable and scored objectively.',
    tone: 'ok',
  },
  {
    level: 'L2',
    title: 'AI Proposal',
    desc: 'Model suggestions are clearly labeled and excluded from scores.',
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
    desc: 'Reviewed and approved directly by you in the Question Library.',
    tone: 'ok',
  },
] as const;

export function LandingHero({
  onUploadClick,
  onFlashcardsClick,
  flashcardCount,
  offlineReady,
}: LandingHeroProps) {
  return (
    <section aria-label="Welcome to ZKR ExamPrep" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="alpine-hero">
        <div className="alpine-hero-media" aria-hidden="true">
          <Image
            src="/hero/hero.jpg"
            alt="Sunlit alpine granite peaks above snow-covered slopes"
            fill
            priority
            sizes="(max-width: 1140px) 100vw, 1140px"
            className="alpine-hero-img"
          />
          <div className="alpine-hero-scrim" />
        </div>

        <div className="alpine-hero-content">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <span
              className="badge"
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                borderColor: 'rgba(255, 255, 255, 0.22)',
                color: '#f8fafc',
              }}
            >
              <IconShield size={12} />
              {offlineReady ? 'Offline OCR & Local Persistence Ready' : 'Local-First Architecture'}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h1>Turn raw exam papers into verified mastery.</h1>
            <p className="alpine-hero-lead">
              Upload any PDF, scanned worksheet, or photo. ZKR ExamPrep extracts questions locally,
              separates official answer keys from AI suggestions, and builds timed exams and SM-2
              flashcard decks.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <button type="button" className="btn warm lg" onClick={onUploadClick}>
              <IconUpload size={16} />
              Upload Exam Document
              <IconArrowRight size={15} />
            </button>
            <button
              type="button"
              className="btn lg"
              onClick={onFlashcardsClick}
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                borderColor: 'rgba(255, 255, 255, 0.24)',
                color: '#f8fafc',
              }}
            >
              <IconLayers size={16} />
              Spaced Repetition {flashcardCount > 0 ? `(${flashcardCount})` : ''}
            </button>
          </div>
        </div>

        <aside className="alpine-hero-aside" aria-label="Four-level verification system">
          <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#f29c79' }}>
            4-Level Verification Integrity
          </div>
          {VERIFICATION_LEVELS.map((item) => (
            <div key={item.level} className="trust-step">
              <span
                className="trust-level-pill"
                style={{
                  background:
                    item.tone === 'ok'
                      ? 'rgba(16, 185, 129, 0.22)'
                      : item.tone === 'warn'
                        ? 'rgba(245, 158, 11, 0.22)'
                        : 'rgba(56, 189, 248, 0.22)',
                  color:
                    item.tone === 'ok'
                      ? '#6ee7b7'
                      : item.tone === 'warn'
                        ? '#fcd34d'
                        : '#7dd3fc',
                }}
              >
                {item.level}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <strong style={{ fontSize: '13px', color: '#f8fafc' }}>{item.title}</strong>
                <span style={{ fontSize: '12px', color: '#cbd5e1', lineHeight: 1.4 }}>{item.desc}</span>
              </div>
            </div>
          ))}
        </aside>
      </div>

      {/* 4-Stage Learning Workflow Strip */}
      <div className="workflow-strip" aria-label="Study workflow">
        <div className="workflow-step-card">
          <span className="workflow-step-num">01 · UPLOAD & EXTRACT</span>
          <strong style={{ fontSize: '14px' }}>PDF & Offline OCR</strong>
          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            Page-aware parsing with two-column & math repair.
          </span>
        </div>
        <div className="workflow-step-card">
          <span className="workflow-step-num">02 · REVIEW & VERIFY</span>
          <strong style={{ fontSize: '14px' }}>Audit Answer Keys</strong>
          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            Resolve disputes and confirm answers before scoring.
          </span>
        </div>
        <div className="workflow-step-card">
          <span className="workflow-step-num">03 · PRACTICE & TEST</span>
          <strong style={{ fontSize: '14px' }}>Timed Exam Simulator</strong>
          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            Distraction-free drills with flag-for-review & hotkeys.
          </span>
        </div>
        <div className="workflow-step-card">
          <span className="workflow-step-num">04 · IMPROVE & REMEMBER</span>
          <strong style={{ fontSize: '14px' }}>SM-2 & Weak Topics</strong>
          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            Targeted revision drills and spaced repetition decks.
          </span>
        </div>
      </div>
    </section>
  );
}
