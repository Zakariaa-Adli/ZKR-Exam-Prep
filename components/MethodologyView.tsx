'use client';

import Image from 'next/image';
import {
  IconArrowLeft,
  IconArrowRight,
  IconLayers,
  IconShield,
  IconUpload,
} from './ui/icons';

interface MethodologyViewProps {
  onExit: () => void;
  onUpload: () => void;
  onOpenShowcase: () => void;
}

const ANSWER_STATUSES = [
  {
    status: 'official_answer',
    level: 'Level 1 — Source',
    scored: 'Yes',
    tone: 'ok',
    meaning: 'Explicitly extracted from the source document answer key. Immutable and never silently overwritten by AI.',
  },
  {
    status: 'user_confirmed',
    level: 'Level 4 — Human',
    scored: 'Yes',
    tone: 'ok',
    meaning: 'Explicitly reviewed, edited, or confirmed by you in the Question Library.',
  },
  {
    status: 'ai_verified',
    level: 'Level 3 — Independent',
    scored: 'Yes',
    tone: 'ok',
    meaning: 'Confirmed by an independent verifier model or deterministic arithmetic evaluation.',
  },
  {
    status: 'ai_proposed',
    level: 'Level 2 — AI Reasoning',
    scored: 'No',
    tone: 'warn',
    meaning: 'Single-model suggestion awaiting independent verification or student confirmation.',
  },
  {
    status: 'disputed',
    level: 'Level 1 / 2 Conflict',
    scored: 'No',
    tone: 'err',
    meaning: 'Source answer key and AI analysis disagree; surfaced side-by-side for manual resolution.',
  },
  {
    status: 'needs_review',
    level: 'Level 1 — Flagged',
    scored: 'No',
    tone: 'warn',
    meaning: 'Ambiguous prompt, incomplete question, or unparsed diagram reference requiring review.',
  },
  {
    status: 'unanswered',
    level: 'Level 1 — Unkeyed',
    scored: 'No',
    tone: '',
    meaning: 'No verified answer key exists for this question yet.',
  },
] as const;

const SHORTCUTS = [
  { keys: 'Ctrl+K / ⌘K', scope: 'Global', action: 'Open Command Palette & attempt search' },
  { keys: 'Esc', scope: 'Global', action: 'Close active modal or command palette' },
  { keys: '1–9 / A–D', scope: 'Exam & Practice', action: 'Select answer option' },
  { keys: '← / →', scope: 'Exam & Flashcards', action: 'Navigate previous or next item' },
  { keys: 'F', scope: 'Exam & Practice', action: 'Toggle flag for review' },
  { keys: 'Space / Enter', scope: 'Flashcards', action: 'Reveal answer & explanation' },
  { keys: '1–4', scope: 'Flashcards', action: 'Grade recall: Again, Hard, Good, Easy' },
] as const;

export function MethodologyView({ onExit, onUpload, onOpenShowcase }: MethodologyViewProps) {
  return (
    <section aria-labelledby="methodologyTitle" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Editorial Header */}
      <div className="page-header">
        <div>
          <span className="editorial-eyebrow" style={{ marginBottom: '6px' }}>
            <IconShield size={12} /> Architecture & Learning Science
          </span>
          <h1 id="methodologyTitle">Verification Integrity & Study Methodology</h1>
          <p style={{ maxWidth: '64ch' }}>
            How ZKR ExamPrep transforms raw PDFs and scanned papers into trustworthy exams without
            letting AI guesses contaminate your scores.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn secondary" onClick={onOpenShowcase}>
            Before & After
          </button>
          <button type="button" className="btn secondary" onClick={onExit}>
            <IconArrowLeft size={15} /> Back to Dashboard
          </button>
        </div>
      </div>

      {/* Bespoke Editorial Illustration */}
      <figure className="methodology-figure">
        <div className="methodology-image-wrap">
          <Image
            src="/images/methodology-alpine.jpg"
            alt="Minimalist architectural alpine ridges and study desk illustration"
            fill
            sizes="(max-width: 1140px) 100vw, 1140px"
            style={{ objectFit: 'cover', objectPosition: 'center' }}
          />
        </div>
        <figcaption className="methodology-caption">
          Deterministic local extraction, strict answer-key provenance, and SM-2 spaced repetition.
        </figcaption>
      </figure>

      {/* Section 1: Offline-First Pipeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 style={{ margin: 0, fontSize: '20px' }}>1. Offline-First Extraction Pipeline</h2>
        <div className="workflow-index" style={{ borderTopColor: 'var(--border-default)' }}>
          <div className="workflow-index-item">
            <span className="workflow-index-num">STAGE 01 · TEXT LAYER</span>
            <strong style={{ fontSize: '14.5px', color: 'var(--text-primary)' }}>Page-Aware PDF Parsing</strong>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Powered by <code>unpdf</code>, preserving page numbers, ligatures, and two-column layouts up to 200 pages per document.
            </span>
          </div>
          <div className="workflow-index-item">
            <span className="workflow-index-num">STAGE 02 · SCANNED OCR</span>
            <strong style={{ fontSize: '14.5px', color: 'var(--text-primary)' }}>Local Tesseract Engine</strong>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Scanned PDFs and images (PNG, JPG, WebP) are rasterized via <code>@napi-rs/canvas</code> and read locally with bundled English OCR (capped at 30 OCR pages).
            </span>
          </div>
          <div className="workflow-index-item">
            <span className="workflow-index-num">STAGE 03 · DIAGNOSTICS</span>
            <strong style={{ fontSize: '14.5px', color: 'var(--text-primary)' }}>Integrity & Duplicate Audit</strong>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Flags suspicious pages, malformed items, and potential duplicates before you begin studying.
            </span>
          </div>
          <div className="workflow-index-item">
            <span className="workflow-index-num">STAGE 04 · OPTIONAL AI</span>
            <strong style={{ fontSize: '14.5px', color: 'var(--text-primary)' }}>Server-Only Credentials</strong>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Optional AI solving and explanations run strictly server-side; API keys are never exposed to the browser.
            </span>
          </div>
        </div>
      </div>

      {/* Section 2: 7 Answer Statuses & Scoring Integrity */}
      <div className="card" style={{ padding: '22px', gap: '16px' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '19px' }}>2. Answer Statuses & Scoring Integrity</h2>
          <p style={{ margin: '4px 0 0', fontSize: '13.5px' }}>
            Objective exam scores are calculated exclusively from verified keys (`official_answer`, `user_confirmed`, `ai_verified`). Unverified AI proposals never inflate or distort your score.
          </p>
        </div>

        <div className="methodology-table-wrap">
          <table className="methodology-table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Verification Level</th>
                <th>Scored?</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              {ANSWER_STATUSES.map((row) => (
                <tr key={row.status}>
                  <td>
                    <span className={`badge ${row.tone}`}>{row.status}</span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {row.level}
                  </td>
                  <td>
                    <strong style={{ color: row.scored === 'Yes' ? 'var(--status-ok-text)' : 'var(--text-tertiary)' }}>
                      {row.scored}
                    </strong>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3: SM-2 & Keyboard-First Study */}
      <div className="workspace-grid">
        <div className="card" style={{ padding: '22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-text)' }}>
            <IconLayers size={18} />
            <h2 style={{ margin: 0, fontSize: '18px' }}>3. SM-2 Spaced Repetition</h2>
          </div>
          <p style={{ margin: 0, fontSize: '13.5px' }}>
            Reliably answered questions convert into spaced repetition flashcards scheduled by the SM-2 algorithm:
          </p>
          <div className="verification-ledger" style={{ borderTopColor: 'var(--border-subtle)', paddingTop: '8px' }}>
            <div className="verification-ledger-row">
              <span className="ledger-code badge err">1</span>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Again (&lt;1 day):</strong> Resets repetition interval for immediate reinforcement.
              </span>
            </div>
            <div className="verification-ledger-row">
              <span className="ledger-code badge warn">2</span>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Hard (1 day):</strong> Short interval when recall required heavy effort.
              </span>
            </div>
            <div className="verification-ledger-row">
              <span className="ledger-code badge ok">3</span>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Good (SM-2):</strong> Standard ease-factor multiplier for durable retention.
              </span>
            </div>
            <div className="verification-ledger-row">
              <span className="ledger-code badge info">4</span>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Easy (Bonus):</strong> Extended interval for effortless recall.
              </span>
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '22px' }}>
          <h2 style={{ margin: 0, fontSize: '18px' }}>Keyboard-First Navigation</h2>
          <p style={{ margin: 0, fontSize: '13.5px' }}>
            Designed for rapid, distraction-free review without reaching for the mouse.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {SHORTCUTS.map((s) => (
              <div
                key={s.keys}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  paddingBottom: '7px',
                  borderBottom: '1px solid var(--border-subtle)',
                  fontSize: '12.5px',
                }}
              >
                <div>
                  <strong style={{ color: 'var(--text-primary)', display: 'block' }}>{s.action}</strong>
                  <span style={{ color: 'var(--text-tertiary)', fontSize: '11.5px' }}>{s.scope}</span>
                </div>
                <kbd className="kbd-hint" style={{ flexShrink: 0 }}>{s.keys}</kbd>
              </div>
            ))}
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
          100% local persistence with JSON backup export/import in Platform Settings.
        </span>
        <button type="button" className="btn warm" onClick={onUpload}>
          <IconUpload size={15} /> Upload Exam Document <IconArrowRight size={14} />
        </button>
      </div>
    </section>
  );
}
