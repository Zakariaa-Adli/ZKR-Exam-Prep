'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  AICapabilityStatus,
  Exam,
  ExamAttempt,
  ExamMode,
  Question,
} from '../lib/models/exam';
import { dueFlashcards } from '../lib/exam/flashcards';
import {
  deleteAttempt,
  loadActiveExam,
  loadAttempts,
  saveActiveExam,
  loadFlashcards,
} from '../lib/storage/history';
import { ExamResultView } from './ExamResultView';
import { FlashcardsView } from './FlashcardsView';
import { GlobalBackdrop } from './GlobalBackdrop';
import { LandingHero } from './LandingHero';
import { MethodologyView } from './MethodologyView';
import { PracticeSession } from './PracticeSession';
import { ProcessingReport } from './ProcessingReport';
import { QuestionReview } from './QuestionReview';
import { ShowcaseView } from './ShowcaseView';
import { UploadZone } from './UploadZone';
import { AnalyticsView } from './AnalyticsView';
import { SettingsModal } from './SettingsModal';
import { CommandPalette } from './CommandPalette';
import { BrandLogo } from './ui/BrandLogo';
import {
  IconLayers,
  IconBookOpen,
  IconShuffle,
  IconSettings,
  IconSearch,
  IconHistory,
  IconSun,
  IconMoon,
  IconSparkles,
  IconCheckCircle,
  IconArrowRight,
  IconTrash,
  IconUser,
  IconX,
  IconAlertTriangle,
  IconUpload,
} from './ui/icons';
import { useToast } from './ui/Toast';

const NAME_KEY = 'zkr:name';
const THEME_KEY = 'zkr:theme';

interface StartSessionOptions {
  persist?: boolean;
  title?: string;
}

function readName(fallback = ''): string {
  try {
    const v = localStorage.getItem(NAME_KEY);
    return v === null ? fallback : (JSON.parse(v) as string);
  } catch {
    return fallback;
  }
}

function readTheme(fallback: 'dark' | 'light' = 'dark'): 'dark' | 'light' {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'light' || t === 'dark' ? t : fallback;
  } catch {
    return fallback;
  }
}

export type ViewTab =
  | 'dashboard'
  | 'upload'
  | 'review'
  | 'practice'
  | 'results'
  | 'flashcards'
  | 'analytics'
  | 'methodology'
  | 'showcase';

const URL_VIEWS = new Set<ViewTab>([
  'dashboard',
  'upload',
  'review',
  'flashcards',
  'analytics',
  'methodology',
  'showcase',
]);

export function Home() {
  const [name, setName] = useState('');
  const [part, setPart] = useState('Welcome back');
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [flashcardCount, setFlashcardCount] = useState(0);
  const [dueCardCount, setDueCardCount] = useState(0);
  const [view, setView] = useState<ViewTab>('dashboard');
  const [activeExam, setActiveExam] = useState<Exam | null>(null);
  const [sessionMode, setSessionMode] = useState<ExamMode>('exam');
  const [sessionQuestions, setSessionQuestions] = useState<Question[] | null>(null);
  const [sessionTitle, setSessionTitle] = useState('');
  const [currentAttempt, setCurrentAttempt] = useState<ExamAttempt | null>(null);
  const [aiStatus, setAiStatus] = useState<AICapabilityStatus | null>(null);
  const [shortcutLabel, setShortcutLabel] = useState('Ctrl+K');

  // Modals & Panels
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<'general' | 'ai' | 'data'>('general');
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  const { success, info } = useToast();

  const navigateTo = useCallback((nextView: ViewTab) => {
    setView(nextView);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      if (URL_VIEWS.has(nextView)) {
        const url = new URL(window.location.href);
        if (nextView === 'dashboard') {
          url.searchParams.delete('view');
        } else {
          url.searchParams.set('view', nextView);
        }
        window.history.pushState({ view: nextView }, '', url.toString());
      }
    }
  }, []);

  useEffect(() => {
    const h = new Date().getHours();
    setPart(h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening');

    if (typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.platform)) {
      setShortcutLabel('⌘K');
    }

    const savedName = readName();
    setName(savedName);

    const savedTheme = readTheme();
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    setAttempts(loadAttempts());
    const storedCards = loadFlashcards();
    setFlashcardCount(storedCards.length);
    setDueCardCount(dueFlashcards(storedCards).length);

    const savedExam = loadActiveExam();
    if (savedExam) {
      setActiveExam(savedExam);
    }

    if (typeof window !== 'undefined') {
      const paramView = new URLSearchParams(window.location.search).get('view') as ViewTab | null;
      if (paramView && URL_VIEWS.has(paramView)) {
        if (paramView === 'review' && !savedExam?.questions?.length) {
          setView('dashboard');
        } else {
          setView(paramView);
        }
      }
    }
  }, []);

  useEffect(() => {
    function handlePopState() {
      const paramView = new URLSearchParams(window.location.search).get('view') as ViewTab | null;
      setView(paramView && URL_VIEWS.has(paramView) ? paramView : 'dashboard');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Fetch AI & Engine status
  useEffect(() => {
    let cancelled = false;
    fetch('/api/ai/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AICapabilityStatus | null) => {
        if (!cancelled && data) setAiStatus(data);
      })
      .catch(() => {
        // Core offline workflow works without status
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Global keyboard shortcuts (Ctrl+K / Cmd+K & Escape for History modal)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isHistoryOpen) {
        setIsHistoryOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isHistoryOpen]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore
    }
  }

  function handleSaveName(newName: string) {
    setName(newName);
    try {
      localStorage.setItem(NAME_KEY, JSON.stringify(newName));
    } catch {
      // ignore
    }
  }

  function refreshAttempts() {
    setAttempts(loadAttempts());
    const storedCards = loadFlashcards();
    setFlashcardCount(storedCards.length);
    setDueCardCount(dueFlashcards(storedCards).length);
  }

  function openSettings(tab: 'general' | 'ai' | 'data' = 'general') {
    setSettingsTab(tab);
    setIsSettingsOpen(true);
  }

  function handleExamLoaded(exam: Exam) {
    setActiveExam(exam);
    saveActiveExam(exam);
    success(`Document "${exam.title}" loaded with ${exam.questions.length} questions`);
  }

  function startSession(
    mode: ExamMode,
    customQuestions?: Question[],
    options: StartSessionOptions = {},
  ) {
    const questions = customQuestions ?? activeExam?.questions ?? [];
    if (questions.length === 0) return;

    if (customQuestions && options.persist && activeExam) {
      const updatedExam = { ...activeExam, questions: customQuestions };
      setActiveExam(updatedExam);
      saveActiveExam(updatedExam);
    }

    setSessionQuestions(questions);
    setSessionTitle(options.title ?? activeExam?.title ?? 'Practice session');
    setSessionMode(mode);
    navigateTo('practice');
  }

  function handleSessionComplete(attempt: ExamAttempt) {
    setCurrentAttempt(attempt);
    refreshAttempts();
    navigateTo('results');
  }

  function viewAttemptDetails(attempt: ExamAttempt) {
    setCurrentAttempt(attempt);
    setIsHistoryOpen(false);
    navigateTo('results');
  }

  function handleDeleteAttempt(e: React.MouseEvent, id: string) {
    e.stopPropagation();
    deleteAttempt(id);
    refreshAttempts();
    info('Attempt removed from history');
  }

  const questionsCount = activeExam?.questions.length ?? 0;
  const hasQuestions = questionsCount > 0;
  const knownAnswerCount = activeExam?.questions.filter((x) => x.hasKnownAnswer).length ?? 0;
  const needsAttentionCount = useMemo(
    () =>
      activeExam?.questions.filter(
        (x) =>
          x.answerStatus === 'disputed' ||
          x.answerStatus === 'ai_proposed' ||
          x.answerStatus === 'needs_review',
      ).length ?? 0,
    [activeExam],
  );

  // Weakest topic from most recent scored attempt
  const topWeakTopic = useMemo(() => {
    for (const a of attempts) {
      if (a.weakTopics && a.weakTopics.length > 0) {
        return a.weakTopics[0];
      }
    }
    return null;
  }, [attempts]);

  return (
    <>
      <GlobalBackdrop view={view} hasActiveExam={hasQuestions} />
      <div className="app-container">
      {/* Top Navigation Bar */}
      <header className="top-nav">
        <button
          type="button"
          className="brand-wrapper"
          onClick={() => navigateTo('dashboard')}
          aria-label="ZKR ExamPrep Dashboard"
        >
          <BrandLogo size={30} showWordmark />
        </button>

        {/* Primary Navigation */}
        <nav className="nav-links" aria-label="Main Navigation">
          <button
            type="button"
            className={`nav-btn ${view === 'dashboard' ? 'active' : ''}`}
            onClick={() => navigateTo('dashboard')}
          >
            Dashboard
          </button>
          <button
            type="button"
            className={`nav-btn ${view === 'upload' ? 'active' : ''}`}
            onClick={() => navigateTo('upload')}
          >
            Upload
          </button>
          <button
            type="button"
            className={`nav-btn ${view === 'review' ? 'active' : ''}`}
            disabled={!hasQuestions}
            title={hasQuestions ? 'Review extracted questions' : 'Upload a document first to unlock Library'}
            onClick={() => navigateTo('review')}
          >
            Library {hasQuestions && <span className="nav-count">{questionsCount}</span>}
          </button>
          <button
            type="button"
            className={`nav-btn ${view === 'practice' ? 'active' : ''}`}
            disabled={!hasQuestions}
            title={hasQuestions ? 'Start practice drill' : 'Upload a document first to unlock Practice'}
            onClick={() => startSession('practice')}
          >
            Practice
          </button>
          <button
            type="button"
            className={`nav-btn ${view === 'flashcards' ? 'active' : ''}`}
            onClick={() => navigateTo('flashcards')}
          >
            Flashcards {dueCardCount > 0 ? <span className="nav-count">{dueCardCount} due</span> : flashcardCount > 0 ? <span className="nav-count">{flashcardCount}</span> : null}
          </button>
          <button
            type="button"
            className={`nav-btn ${view === 'analytics' ? 'active' : ''}`}
            onClick={() => navigateTo('analytics')}
          >
            Analytics
          </button>
        </nav>

        {/* Utility Toolbar */}
        <div className="top-actions">
          <button
            type="button"
            className="btn ghost sm"
            onClick={() => setIsCommandPaletteOpen(true)}
            aria-label={`Search and commands (${shortcutLabel})`}
            title={`Search & Commands (${shortcutLabel})`}
          >
            <IconSearch size={15} />
            <kbd className="kbd-hint hide-mobile">{shortcutLabel}</kbd>
          </button>

          <button
            type="button"
            className="btn ghost sm"
            onClick={() => {
              refreshAttempts();
              setIsHistoryOpen(true);
            }}
            aria-label={`View practice history (${attempts.length})`}
            title="Practice History"
          >
            <IconHistory size={15} />
            <span className="hide-mobile">History ({attempts.length})</span>
          </button>

          <button
            type="button"
            className="btn ghost sm icon-only"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <IconSun size={16} /> : <IconMoon size={16} />}
          </button>

          <button
            type="button"
            className="btn ghost sm icon-only hide-mobile"
            onClick={() => openSettings('general')}
            aria-label="Platform Settings"
            title="Platform Settings"
          >
            <IconSettings size={16} />
          </button>

          <button
            type="button"
            className="btn avatar"
            onClick={() => openSettings('general')}
            aria-label={name ? `Profile: ${name}` : 'Set student profile'}
            title={name ? `Signed in as ${name}` : 'Set Student Profile'}
          >
            {name ? name[0].toUpperCase() : <IconUser size={15} />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        {/* DASHBOARD / WELCOME VIEW */}
        {view === 'dashboard' && (
          <>
            {!hasQuestions ? (
              <LandingHero
                onUploadClick={() => navigateTo('upload')}
                onFlashcardsClick={() => navigateTo('flashcards')}
                onMethodologyClick={() => navigateTo('methodology')}
                onShowcaseClick={() => navigateTo('showcase')}
                flashcardCount={flashcardCount}
                offlineReady={aiStatus?.capabilities.ocr ?? true}
              />
            ) : (
              <>
                {/* Personalized Study Header */}
                <div className="page-header">
                  <div>
                    <h1>{name ? `${part}, ${name}` : `${part}`}</h1>
                    <p>
                      {dueCardCount > 0
                        ? `You have ${dueCardCount} flashcard${dueCardCount === 1 ? '' : 's'} due today and ${questionsCount} active exam questions.`
                        : `${questionsCount} questions loaded in "${activeExam?.title}". Pick your next study mode below.`}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn secondary"
                    onClick={() => navigateTo('upload')}
                  >
                    <IconUpload size={15} /> Upload New Document
                  </button>
                </div>

                {/* Active Document + Asymmetric Workspace */}
                <div className="workspace-grid">
                  {/* Left Column: Active Document & Study Modes Action List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {activeExam && (
                      <div className="card" style={{ padding: '20px 22px', borderColor: 'var(--border-strong)' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                              <span className="badge ok">Active Document</span>
                              {activeExam.documentKind && (
                                <span className="badge">{activeExam.documentKind.replace('_', ' ')}</span>
                              )}
                              {needsAttentionCount > 0 && (
                                <span className="badge warn">
                                  <IconAlertTriangle size={12} /> {needsAttentionCount} need review
                                </span>
                              )}
                            </div>
                            <strong style={{ fontSize: '18px', color: 'var(--text-primary)' }}>
                              {activeExam.title}
                            </strong>
                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                              {questionsCount} questions · {knownAnswerCount} verified answers
                              {activeExam.totalPages ? ` · ${activeExam.totalPages} page(s)` : ''}
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            {needsAttentionCount > 0 && (
                              <button className="btn warm sm" type="button" onClick={() => navigateTo('review')}>
                                Review {needsAttentionCount} Flagged
                              </button>
                            )}
                            <button className="btn primary" type="button" onClick={() => startSession('exam')}>
                              Start Exam <IconArrowRight size={14} />
                            </button>
                          </div>
                        </div>

                        {activeExam.processingReport && (
                          <div style={{ marginTop: '6px' }}>
                            <ProcessingReport report={activeExam.processingReport} compact />
                          </div>
                        )}
                      </div>
                    )}

                    {/* Study Modes Action List (replaces repetitive 2x2 card grid) */}
                    <div className="action-list" role="region" aria-label="Study modes">
                      <button type="button" className="action-row" onClick={() => startSession('exam')}>
                        <div className="action-row-left">
                          <span className="action-row-icon" style={{ color: 'var(--accent-text)' }}>
                            <IconBookOpen size={17} />
                          </span>
                          <div>
                            <strong style={{ fontSize: '14.5px', display: 'block', color: 'var(--text-primary)' }}>
                              Simulated Exam ({questionsCount} Qs)
                            </strong>
                            <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                              Timed test environment. Only verified keys count toward your score.
                            </span>
                          </div>
                        </div>
                        <IconArrowRight size={15} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                      </button>

                      <button type="button" className="action-row" onClick={() => startSession('practice')}>
                        <div className="action-row-left">
                          <span className="action-row-icon" style={{ color: 'var(--status-ok-text)' }}>
                            <IconCheckCircle size={17} />
                          </span>
                          <div>
                            <strong style={{ fontSize: '14.5px', display: 'block', color: 'var(--text-primary)' }}>
                              Interactive Practice
                            </strong>
                            <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                              Immediate answer feedback, step-by-step explanations, and challenge tools.
                            </span>
                          </div>
                        </div>
                        <IconArrowRight size={15} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                      </button>

                      <button type="button" className="action-row" onClick={() => startSession('shuffle')}>
                        <div className="action-row-left">
                          <span className="action-row-icon" style={{ color: 'var(--status-purple-text)' }}>
                            <IconShuffle size={17} />
                          </span>
                          <div>
                            <strong style={{ fontSize: '14.5px', display: 'block', color: 'var(--text-primary)' }}>
                              Shuffle Drill
                            </strong>
                            <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                              Randomize question order and choices while preserving key mappings.
                            </span>
                          </div>
                        </div>
                        <IconArrowRight size={15} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                      </button>

                      <button type="button" className="action-row" onClick={() => navigateTo('review')}>
                        <div className="action-row-left">
                          <span className="action-row-icon" style={{ color: 'var(--accent-warm)' }}>
                            <IconLayers size={17} />
                          </span>
                          <div>
                            <strong style={{ fontSize: '14.5px', display: 'block', color: 'var(--text-primary)' }}>
                              Question Library & Key Verification
                            </strong>
                            <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                              Inspect, edit, merge, or confirm AI proposals before scoring.
                            </span>
                          </div>
                        </div>
                        <IconArrowRight size={15} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Spaced Repetition & Weak Topic Focus */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div className="card">
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--status-info-text)' }}>
                          <IconLayers size={18} />
                          <h2>Spaced Repetition</h2>
                        </div>
                        {dueCardCount > 0 && <span className="badge warm">{dueCardCount} due</span>}
                      </div>
                      <p style={{ fontSize: '13px', margin: 0 }}>
                        {dueCardCount > 0
                          ? `${dueCardCount} card(s) scheduled for SM-2 review today across ${flashcardCount} total cards.`
                          : `Review reliably answered questions with SM-2 interval scheduling (${flashcardCount} in deck).`}
                      </p>
                      <button
                        type="button"
                        className="btn secondary sm"
                        onClick={() => navigateTo('flashcards')}
                        style={{ alignSelf: 'flex-start' }}
                      >
                        Open Flashcards ({flashcardCount})
                      </button>
                    </div>

                    {topWeakTopic && (
                      <div className="card" style={{ borderColor: 'var(--accent-warm-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-warm)' }}>
                          <IconAlertTriangle size={17} />
                          <strong style={{ fontSize: '14px', color: 'var(--text-primary)' }}>
                            Focus Topic: {topWeakTopic.topic}
                          </strong>
                        </div>
                        <p style={{ fontSize: '13px', margin: 0 }}>
                          {topWeakTopic.incorrectCount} of {topWeakTopic.totalCount} missed in recent practice.
                        </p>
                        <button
                          type="button"
                          className="btn secondary sm"
                          onClick={() => navigateTo('analytics')}
                          style={{ alignSelf: 'flex-start' }}
                        >
                          View Analytics <IconArrowRight size={13} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* Weak Topic Quick-Launch (shown on landing when no active exam is loaded) */}
            {!hasQuestions && topWeakTopic && (
              <div className="card" style={{ padding: '16px 20px', borderColor: 'var(--accent-warm-border)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <IconAlertTriangle size={18} style={{ color: 'var(--accent-warm)' }} />
                    <div>
                      <strong style={{ fontSize: '14px' }}>Recommended Revision: {topWeakTopic.topic}</strong>
                      <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                        {topWeakTopic.incorrectCount} of {topWeakTopic.totalCount} missed in recent practice
                      </div>
                    </div>
                  </div>
                  <button type="button" className="btn secondary sm" onClick={() => navigateTo('analytics')}>
                    View Analytics <IconArrowRight size={13} />
                  </button>
                </div>
              </div>
            )}

            {/* Recent Sessions */}
            {attempts.length > 0 && (
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <h2 style={{ margin: 0, fontSize: '17px' }}>Recent Practice Sessions</h2>
                  <button type="button" className="btn ghost sm" onClick={() => navigateTo('analytics')}>
                    View Full Analytics <IconArrowRight size={13} />
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {attempts.slice(0, 4).map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => viewAttemptDetails(a)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        textAlign: 'left',
                        padding: '12px 14px',
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-subtle)',
                        cursor: 'pointer',
                        color: 'inherit',
                        fontFamily: 'inherit',
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: '14.5px', color: 'var(--text-primary)' }}>{a.examTitle}</strong>
                        <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                          Mode: <span style={{ textTransform: 'capitalize' }}>{a.mode}</span> • Completed{' '}
                          {new Date(a.completedAt).toLocaleDateString()}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {a.scorePercentage !== null ? (
                          <span
                            className={`badge ${
                              a.scorePercentage >= 80 ? 'ok' : a.scorePercentage >= 60 ? 'warn' : 'err'
                            }`}
                          >
                            Score: {a.scorePercentage}%
                          </span>
                        ) : (
                          <span className="badge">{a.answeredCount} answered</span>
                        )}
                        <IconArrowRight size={14} style={{ color: 'var(--text-tertiary)' }} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Compact System Engine Status Strip */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '14px',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span className={`badge ${aiStatus?.capabilities.ocr ? 'ok' : 'warn'}`}>
                  Offline OCR {aiStatus?.capabilities.ocr ? 'Ready' : 'Unavailable'}
                </span>
                <span className={`badge ${aiStatus?.configured ? 'ok' : 'warn'}`}>
                  <IconSparkles size={12} />
                  {aiStatus
                    ? aiStatus.configured
                      ? `AI Ready: ${aiStatus.provider}/${aiStatus.model}`
                      : 'AI Optional (Offline Mode)'
                    : 'Checking engine status…'}
                </span>
                {aiStatus?.configured && !aiStatus.verifierConfigured && (
                  <span className="badge info">Verifier: Deterministic Math</span>
                )}
              </div>

              <button type="button" className="btn ghost sm" onClick={() => openSettings('ai')}>
                Engine Status <IconArrowRight size={13} />
              </button>
            </div>
          </>
        )}

        {/* UPLOAD VIEW */}
        {view === 'upload' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="page-header">
              <div>
                <h1>Upload Educational Document</h1>
                <p>
                  Extract questions, mathematical expressions, options, and official answer keys locally.
                </p>
              </div>
              <button type="button" className="btn secondary" onClick={() => navigateTo('dashboard')}>
                Back to Dashboard
              </button>
            </div>

            <UploadZone
              onExamLoaded={handleExamLoaded}
              onNavigateToReview={() => navigateTo('review')}
            />
          </div>
        )}

        {/* QUESTION REVIEW VIEW */}
        {view === 'review' && activeExam && (
          <QuestionReview
            initialQuestions={activeExam.questions}
            examTitle={activeExam.title}
            onStartExam={(qs) => startSession('exam', qs, { persist: true })}
            onStartPractice={(qs) => startSession('practice', qs, { persist: true })}
            onStartShuffle={(qs) => startSession('shuffle', qs, { persist: true })}
            onCancel={() => navigateTo('dashboard')}
            aiStatus={aiStatus}
            processingReport={activeExam.processingReport}
          />
        )}

        {/* PRACTICE & EXAM SESSION VIEW */}
        {view === 'practice' && (sessionQuestions || activeExam) && (
          <PracticeSession
            initialQuestions={sessionQuestions ?? activeExam?.questions ?? []}
            examTitle={sessionTitle || activeExam?.title || 'Practice session'}
            mode={sessionMode}
            onComplete={handleSessionComplete}
            onExit={() => navigateTo('dashboard')}
            aiStatus={aiStatus}
          />
        )}

        {/* RESULTS & MASTERY VIEW */}
        {view === 'results' && currentAttempt && (
          <ExamResultView
            attempt={currentAttempt}
            onRetake={(mode) =>
              startSession(mode, currentAttempt.questionsSnapshot, {
                title: currentAttempt.examTitle,
              })
            }
            onReviewQuestions={() => navigateTo('review')}
            onExit={() => navigateTo('dashboard')}
            onPracticeQuestions={(qs) =>
              startSession('practice', qs, { title: currentAttempt.examTitle })
            }
            onOpenFlashcards={() => navigateTo('flashcards')}
          />
        )}

        {/* FLASHCARDS VIEW */}
        {view === 'flashcards' && (
          <FlashcardsView
            questions={activeExam?.questions}
            onExit={() => navigateTo('dashboard')}
            onUpload={() => navigateTo('upload')}
            onPractice={(qs) =>
              startSession('practice', qs, { title: 'Spaced repetition practice' })
            }
          />
        )}

        {/* ANALYTICS VIEW */}
        {view === 'analytics' && (
          <AnalyticsView
            attempts={attempts}
            onSelectAttempt={viewAttemptDetails}
            onPracticeQuestions={(qs) =>
              startSession('practice', qs, { title: 'Targeted Revision Practice' })
            }
            onExit={() => navigateTo('dashboard')}
          />
        )}

        {/* METHODOLOGY VIEW */}
        {view === 'methodology' && (
          <MethodologyView
            onExit={() => navigateTo('dashboard')}
            onUpload={() => navigateTo('upload')}
            onOpenShowcase={() => navigateTo('showcase')}
          />
        )}

        {/* BEFORE & AFTER SHOWCASE VIEW */}
        {view === 'showcase' && (
          <ShowcaseView
            onExit={() => navigateTo('dashboard')}
            onUpload={() => navigateTo('upload')}
            onOpenMethodology={() => navigateTo('methodology')}
          />
        )}
      </main>

      {/* Editorial Footer */}
      {view !== 'practice' && (
        <footer className="app-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BrandLogo size={22} showWordmark={false} />
            <span>ZKR ExamPrep · Alpine Atelier · Deterministic & Offline-First</span>
          </div>
          <div className="app-footer-links">
            <button
              type="button"
              className={`btn ghost sm ${view === 'methodology' ? 'active' : ''}`}
              onClick={() => navigateTo('methodology')}
            >
              Methodology & Verification
            </button>
            <button
              type="button"
              className={`btn ghost sm ${view === 'showcase' ? 'active' : ''}`}
              onClick={() => navigateTo('showcase')}
            >
              Before & After Redesign
            </button>
          </div>
        </footer>
      )}

      {/* History Modal */}
      {isHistoryOpen && (
        <div
          className="modal-overlay"
          onClick={() => setIsHistoryOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="historyModalTitle"
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <IconHistory size={20} style={{ color: 'var(--accent-text)' }} />
                <h2 id="historyModalTitle" style={{ margin: 0, fontSize: '17px' }}>
                  Practice History ({attempts.length})
                </h2>
              </div>
              <button
                type="button"
                className="btn ghost sm icon-only"
                onClick={() => setIsHistoryOpen(false)}
                aria-label="Close history dialog"
              >
                <IconX size={16} />
              </button>
            </div>

            {attempts.length === 0 ? (
              <div style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--text-tertiary)' }}>
                No completed attempts yet. Take an exam simulation or practice session to track your progress.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '420px', overflowY: 'auto' }}>
                {attempts.map((a) => (
                  <div
                    key={a.id}
                    onClick={() => viewAttemptDetails(a)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && viewAttemptDetails(a)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border-subtle)',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <strong style={{ fontSize: '14.5px' }}>{a.examTitle}</strong>
                      <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {a.scorePercentage !== null
                          ? `Score: ${a.scorePercentage}% (${a.correctCount}/${a.knownAnswerQuestions})`
                          : `${a.answeredCount} answered (unkeyed)`}{' '}
                        • <span style={{ textTransform: 'capitalize' }}>{a.mode}</span> •{' '}
                        {new Date(a.completedAt).toLocaleDateString()}
                      </div>
                    </div>

                    <button
                      className="btn ghost sm icon-only danger"
                      type="button"
                      onClick={(e) => handleDeleteAttempt(e, a.id)}
                      aria-label={`Delete attempt ${a.examTitle}`}
                      title="Delete attempt"
                    >
                      <IconTrash size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px' }}>
              <button type="button" className="btn secondary" onClick={() => setIsHistoryOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        attempts={attempts}
        hasActiveExam={hasQuestions}
        shortcutLabel={shortcutLabel}
        onSelectAttempt={viewAttemptDetails}
        onNavigate={(targetView) => navigateTo(targetView)}
        onOpenSettings={() => openSettings('general')}
      />

      {/* Settings & Engine Status Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        aiStatus={aiStatus}
        name={name}
        onSaveName={handleSaveName}
        theme={theme}
        onToggleTheme={toggleTheme}
        initialTab={settingsTab}
      />
    </div>
    </>
  );
}
