import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  HelpCircle,
  Languages,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { NavigateFn } from '../types/navigation';

interface StudyStudioPageProps {
  onNavigate: NavigateFn;
}

interface Flashcard {
  id: string;
  front: string;
  back: string;
  explanation: string;
  category: string;
  interval: number;
  repetitions: number;
  easeFactor: number;
}

interface QuizQuestion {
  q: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface StudyDeck {
  id: string;
  title: string;
  badge: string;
  tag: string;
  cards: Flashcard[];
  quiz: QuizQuestion[];
}

const STORAGE_KEY = 'mh_studio_active_deck';

const DATAVERSE_SAMPLE_DECK: StudyDeck = {
  id: 'set-dataverse-sec',
  title: 'Microsoft Dataverse Security Architecture',
  badge: 'PL-600 Mastery',
  tag: 'Security Governance',
  cards: [
    {
      id: 'c1',
      front: 'What are the five privilege levels (depths) in Microsoft Dataverse security roles?',
      back: '1. None\n2. User (Basic)\n3. Business Unit (Local)\n4. Parent: Child Business Unit (Deep)\n5. Organization (Global)',
      explanation:
        'These define how far across the business unit hierarchy a user can read, write, create, delete, append, append to, assign, or share records.',
      category: 'Security Roles',
      interval: 1,
      repetitions: 0,
      easeFactor: 2.5,
    },
    {
      id: 'c2',
      front: 'What is the architectural difference between an Owner Team and an Access Team in Dataverse?',
      back: 'Owner Teams can own records and have security roles directly assigned to them. Access Teams cannot own records and have no security roles; they provide record-sharing access dynamically via Access Team Templates.',
      explanation:
        'Use Access Teams when thousands of records need dynamic team collaboration without incurring heavy database overhead or ownership churn.',
      category: 'Teams & Access',
      interval: 1,
      repetitions: 0,
      easeFactor: 2.5,
    },
    {
      id: 'c3',
      front: 'How does Modernized Business Unit (Matrix Data Access) differ from traditional Business Units?',
      back: 'In Modern BU architecture, users can hold security roles from other Business Units directly, without changing their home BU or duplicating security roles across children.',
      explanation:
        'Matrix access enables cross-subsidiary consultants and controllers to work in disparate BUs seamlessly while preserving strict BU hierarchy boundaries.',
      category: 'Hierarchy Architecture',
      interval: 1,
      repetitions: 0,
      easeFactor: 2.5,
    },
    {
      id: 'c4',
      front: 'What is the function of Column-Level Security (Field Security Profiles)?',
      back: 'It secures individual sensitive attributes (e.g. SSN, executive bonus, bank account) within an entity, independently of table-level read/write permissions.',
      explanation:
        'Even if a user has Organization-level Read privilege on the Contact table, they cannot see a secured column without an explicit Field Security Profile.',
      category: 'Column Security',
      interval: 1,
      repetitions: 0,
      easeFactor: 2.5,
    },
    {
      id: 'c5',
      front: 'What are the two types of Hierarchy Security available in Dataverse?',
      back: '1. Manager Hierarchy (Direct management chain based on system user manager field)\n2. Position Hierarchy (Custom job positions spanning cross-BU reporting lines)',
      explanation:
        'Hierarchy security grants managers automatic read/write access to records owned by direct and indirect reports up to a defined depth.',
      category: 'Hierarchy Security',
      interval: 1,
      repetitions: 0,
      easeFactor: 2.5,
    },
    {
      id: 'c6',
      front: 'What happens when a record is assigned to a new user in Dataverse?',
      back: 'The ownership of the record transfers to the new user, and cascading behavior (Cascade Assign) may automatically reassign all child-related records based on 1:N relationship rules.',
      explanation:
        'Architects must review Cascade Assign on entity relationships to avoid unintentional reassignment of historical child transactions.',
      category: 'Cascading Rules',
      interval: 1,
      repetitions: 0,
      easeFactor: 2.5,
    },
    {
      id: 'c7',
      front: 'When should Microsoft Entra ID Group Teams be preferred over Dataverse native teams?',
      back: 'When enterprise identity management is centralized in Entra ID (Azure AD), allowing security group membership changes in corporate IT to automatically grant or revoke Dataverse access.',
      explanation:
        'Eliminates manual user provisioning inside Dynamics 365 / Dataverse and complies with zero-trust automated JML (Joiner-Mover-Leaver) processes.',
      category: 'Entra ID Integration',
      interval: 1,
      repetitions: 0,
      easeFactor: 2.5,
    },
    {
      id: 'c8',
      front: 'What is the difference between Append and Append To privileges?',
      back: '"Append" allows a record to be attached to another entity. "Append To" allows another entity\'s record to be attached to this entity.',
      explanation:
        'To attach a Note (annotation) to an Account, you need Append privilege on the Note and Append To privilege on the Account.',
      category: 'Privileges',
      interval: 1,
      repetitions: 0,
      easeFactor: 2.5,
    },
  ],
  quiz: [
    {
      q: 'When designing access control for a multi-subsidiary enterprise in Dataverse, which model is best for isolating records strictly by subsidiary while allowing global reporting?',
      options: [
        'Flat organization with record sharing via access teams',
        'Hierarchical Business Units with deep/global privileges for corporate executives and local privileges for branch staff',
        'Separate Dataverse environments with custom sync pipelines',
        'Single user security roles duplicated across all staff',
      ],
      correct: 1,
      explanation:
        'Hierarchical Business Units with granular security roles enforce strict subsidiary boundaries while giving executive roles Parent:Child or Organization-level visibility.',
    },
    {
      q: 'A customer requires dynamic collaboration where project teams change weekly across 10,000 active projects. What is the most performant architectural approach?',
      options: [
        'Create a new Owner Team for each project and reassign project records',
        'Use Access Team Templates on the Project entity to dynamically grant access without record ownership changes',
        'Grant Organization-wide Read/Write to all employees',
        'Create custom plugins that update Field Security Profiles continuously',
      ],
      correct: 1,
      explanation:
        'Access Team Templates are lightweight, do not own records or hold security roles, and scale effortlessly for thousands of ad-hoc collaboration teams.',
    },
    {
      q: 'A user needs to attach a custom document record to an existing Opportunity record. What privilege is required on the Opportunity entity?',
      options: ['Create', 'Append', 'Append To', 'Assign'],
      correct: 2,
      explanation:
        'The target record accepting the attachment requires "Append To", while the item being attached requires "Append".',
    },
    {
      q: 'Which identity mechanism automatically removes a user from Dataverse security roles when corporate HR removes them from an Entra security group?',
      options: [
        'Access Teams',
        'Microsoft Entra ID Group Teams',
        'Dataverse Native Owner Teams',
        'Local Active Directory Sync via CSV',
      ],
      correct: 1,
      explanation:
        'Entra ID Group Teams automatically sync group membership upon user login and token refresh, adhering to automated corporate governance.',
    },
    {
      q: 'What is the maximum depth typically recommended for Dataverse Manager Hierarchy security to maintain performant query execution?',
      options: [
        '2 to 4 levels',
        '50 levels',
        'Unlimited depth has no performance impact',
        '1 level only',
      ],
      correct: 0,
      explanation:
        'Hierarchy security depth creates recursive CTE SQL queries; keeping depth between 2-4 maintains snappy sub-second performance.',
    },
    {
      q: 'Under Modernized Business Units (Matrix Data Access), what must be enabled in the Power Platform Admin Center?',
      options: [
        '"Record ownership across business units" setting enabled in the environment',
        'Environment must be converted to an unmanaged solution',
        'All users must be assigned System Administrator',
        'Disable Microsoft Entra ID integration',
      ],
      correct: 0,
      explanation:
        'Enabling "Record ownership across business units" allows matrix security roles where users can hold roles from any BU in the hierarchy.',
    },
    {
      q: 'If a user has Organization Read on the Account table, but a specific "Credit Limit" column is protected by a Field Security Profile they are NOT in, what happens when they open the record?',
      options: [
        'They receive an access denied error and cannot open the Account',
        'The Account opens normally, but the Credit Limit field displays asterisks / masked data and cannot be read',
        'The Credit Limit field displays $0',
        'The entire record is deleted',
      ],
      correct: 1,
      explanation:
        'Column-level security masks protected fields without blocking access to the remainder of the entity record.',
    },
    {
      q: 'In the SuperMemo SM-2 algorithm, what happens to the review interval if you rate a card "Again" (recall failure)?',
      options: [
        'The interval doubles',
        'The interval resets to 1 day and the repetition count restarts at 0',
        'The interval stays at 30 days',
        'The card is permanently deleted',
      ],
      correct: 1,
      explanation:
        'In SM-2, rating a card below 3 (Again) immediately resets the repetition count to 0 and interval to 1 day to re-establish the memory trace.',
    },
  ],
};

function loadInitialDeck(): StudyDeck {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as StudyDeck;
      if (parsed && Array.isArray(parsed.cards) && parsed.cards.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback cleanly if storage is blocked
  }
  return JSON.parse(JSON.stringify(DATAVERSE_SAMPLE_DECK)) as StudyDeck;
}

export const StudyStudioPage: React.FC<StudyStudioPageProps> = () => {
  const [deck, setDeck] = useState<StudyDeck>(loadInitialDeck);
  const [activeTab, setActiveTab] = useState<'flashcards' | 'quiz' | 'notes' | 'tutor'>('flashcards');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizDone, setQuizDone] = useState(false);

  // Notes copy feedback
  const [notesCopied, setNotesCopied] = useState(false);

  // Inline Reset confirmation (never window.confirm)
  const [confirmReset, setConfirmReset] = useState(false);

  // Bilingual EN/AR layout toggle
  const [rtlMode, setRtlMode] = useState(false);

  // New study set modal
  const [newSetModalOpen, setNewSetModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCardFront, setNewCardFront] = useState('');
  const [newCardBack, setNewCardBack] = useState('');

  // AI Tutor state
  const [tutorInput, setTutorInput] = useState('');
  const [tutorMessages, setTutorMessages] = useState<{ from: 'bot' | 'user'; text: string }[]>([
    {
      from: 'bot',
      text: 'Welcome to Menem’s Architectural AI Tutor. Ask me anything about Dataverse security roles, Business Unit isolation, Entra ID Group Teams, or Column-Level Security.',
    },
  ]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(deck));
    } catch {
      // Ignore storage quota errors
    }
  }, [deck]);

  useEffect(() => {
    document.documentElement.dir = rtlMode ? 'rtl' : 'ltr';
    return () => {
      document.documentElement.dir = 'ltr';
    };
  }, [rtlMode]);

  const gradeCard = (grade: 0 | 3 | 4 | 5) => {
    setDeck((prev) => {
      const cards = [...prev.cards];
      const current = { ...cards[cardIndex] };
      let ef = current.easeFactor || 2.5;
      if (grade < 3) {
        current.repetitions = 0;
        current.interval = 1;
      } else {
        if (current.repetitions === 0) current.interval = 1;
        else if (current.repetitions === 1) current.interval = 6;
        else current.interval = Math.round((current.interval || 1) * ef);
        current.repetitions = (current.repetitions || 0) + 1;
      }
      ef = ef + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
      current.easeFactor = Math.max(1.3, Number(ef.toFixed(2)));
      cards[cardIndex] = current;
      return { ...prev, cards };
    });

    setIsFlipped(false);
    setCardIndex((i) => (i + 1) % deck.cards.length);
  };

  // Input-guarded keyboard shortcuts for flashcards
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return;
      }
      if (activeTab !== 'flashcards' || newSetModalOpen) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === '1') {
        gradeCard(0);
      } else if (e.key === '2') {
        gradeCard(3);
      } else if (e.key === '3') {
        gradeCard(4);
      } else if (e.key === '4') {
        gradeCard(5);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleCopyNotes = async () => {
    const notesText = [
      'Microsoft Dataverse Enterprise Security Blueprint',
      '1. Fundamental Access Pillars: Authentication (Microsoft Entra ID), Authorization (Security Roles & Privileges), Record-Level Visibility (Ownership & Hierarchy).',
      '2. Business Unit Hierarchies & Modernized BU: Traditional vs Matrix Data Access (multi-BU security roles).',
      '3. Column-Level Security: Field Security Profiles on sensitive attributes bound to Entra Security Groups or Dataverse Teams.',
    ].join('\n\n');
    try {
      await navigator.clipboard.writeText(notesText);
      setNotesCopied(true);
      window.setTimeout(() => setNotesCopied(false), 2000);
    } catch {
      // Ignore safely
    }
  };

  const handleQuizPick = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === deck.quiz[quizIndex].correct) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuiz = () => {
    if (quizIndex + 1 >= deck.quiz.length) {
      setQuizDone(true);
    } else {
      setQuizIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const handleResetQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setSelectedOption(null);
    setQuizDone(false);
  };

  const askTutor = (promptText: string) => {
    const q = promptText.trim();
    if (!q) return;
    const lower = q.toLowerCase();
    let answer =
      'In Dataverse architecture, combine Hierarchical Business Units with Entra ID Group Teams for automated JML access and reserve Column-Level Security for strictly regulated fields.';
    if (lower.includes('access team') || lower.includes('owner team')) {
      answer =
        'Owner Teams own records and carry security roles directly. Access Teams do not own records and grant temporary per-record sharing via lightweight Access Team Templates—ideal when 10,000+ project teams rotate weekly.';
    } else if (lower.includes('append')) {
      answer =
        'Think of Append as "I attach this child record" (privilege on Note/Task) and Append To as "I allow records to be attached to this parent" (privilege on Account/Opportunity).';
    } else if (lower.includes('matrix') || lower.includes('business unit') || lower.includes('bu')) {
      answer =
        'Enable "Record ownership across business units" in PPAC to unlock Modern Matrix BU access—allowing a single user to hold roles from multiple BUs without changing their home BU.';
    } else if (lower.includes('field') || lower.includes('column')) {
      answer =
        'Enable Column Security on the sensitive attribute, then bind users/teams to a Field Security Profile granting Read, Create, or Update independently of table permissions.';
    }
    setTutorMessages((prev) => [...prev, { from: 'user', text: q }, { from: 'bot', text: answer }]);
    setTutorInput('');
  };

  const handleCreateSet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCardFront.trim() || !newCardBack.trim()) return;
    const customDeck: StudyDeck = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      badge: 'Custom Deck',
      tag: 'Architecture Study',
      cards: [
        {
          id: 'custom-1',
          front: newCardFront.trim(),
          back: newCardBack.trim(),
          explanation: 'Custom study card created in Study Studio.',
          category: 'Custom Note',
          interval: 1,
          repetitions: 0,
          easeFactor: 2.5,
        },
      ],
      quiz: DATAVERSE_SAMPLE_DECK.quiz,
    };
    setDeck(customDeck);
    setCardIndex(0);
    setIsFlipped(false);
    setNewSetModalOpen(false);
    setNewTitle('');
    setNewCardFront('');
    setNewCardBack('');
  };

  const handleConfirmResetDeck = () => {
    const fresh = JSON.parse(JSON.stringify(DATAVERSE_SAMPLE_DECK)) as StudyDeck;
    setDeck(fresh);
    setCardIndex(0);
    setIsFlipped(false);
    handleResetQuiz();
    setConfirmReset(false);
  };

  const card = deck.cards[cardIndex] ?? deck.cards[0];
  const progressPct = ((cardIndex + 1) / deck.cards.length) * 100;

  return (
    <div className="bg-brand-offwhite min-h-screen py-8">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Deck Overview Header */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="rounded-md bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold text-brand-purple">
                  {deck.badge}
                </span>
                <span className="text-xs font-semibold text-brand-teal">{deck.tag}</span>
              </div>
              <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy">{deck.title}</h1>
              <p className="text-xs sm:text-sm text-brand-muted mt-1 tabular-nums">
                {deck.cards.length} Flashcards · {deck.quiz.length} Quiz Questions · SM-2 Spaced Repetition · AI Tutor
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setRtlMode((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-brand-navy hover:border-brand-purple"
              >
                <Languages className="h-3.5 w-3.5 text-brand-teal" />
                <span>{rtlMode ? 'EN (LTR)' : 'AR (RTL)'}</span>
              </button>
              <button
                type="button"
                onClick={() => setNewSetModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-purple px-3.5 py-2 text-xs font-bold text-white hover:bg-brand-navy"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>New Study Set</span>
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 hover:border-rose-300 hover:text-rose-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Progress</span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs">
                  <span className="font-bold text-rose-800">Reset SM-2 deck?</span>
                  <button
                    type="button"
                    onClick={handleConfirmResetDeck}
                    className="rounded bg-rose-600 px-2 py-0.5 font-bold text-white"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded bg-white px-2 py-0.5 font-bold text-slate-700 border border-slate-200"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
            {(
              [
                { id: 'flashcards', label: `Flashcards (${deck.cards.length})`, Icon: Sparkles },
                { id: 'quiz', label: `Quiz Runner (${deck.quiz.length} Qs)`, Icon: HelpCircle },
                { id: 'notes', label: 'Architectural Notes', Icon: BookOpen },
                { id: 'tutor', label: 'AI Tutor', Icon: Bot },
              ] as const
            ).map((t) => {
              const Icon = t.Icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-brand-navy text-white shadow-xs'
                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-brand-purple'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* TAB 1: FLASHCARDS */}
        {activeTab === 'flashcards' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-5">
              {/* Progress Bar */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs tabular-nums">
                <div className="flex items-center justify-between text-xs font-semibold text-brand-muted mb-2">
                  <span>
                    Card {cardIndex + 1} of {deck.cards.length} · {card.category}
                  </span>
                  <span>
                    Interval: {card.interval}d (Reps: {card.repetitions})
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-brand-purple transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* 3D Flip Card */}
              <div
                onClick={() => setIsFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setIsFlipped((f) => !f);
                }}
                className="perspective-1000 cursor-pointer select-none"
              >
                <div
                  className={`transform-style-3d relative min-h-[300px] w-full transition-transform duration-500 ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 sm:p-10 shadow-sm">
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-brand-purple">
                      <span>{card.category}</span>
                      <span className="text-slate-400">Click or press Space to reveal</span>
                    </div>
                    <p className="font-heading text-xl sm:text-2xl font-bold text-brand-navy text-center my-auto py-6">
                      {card.front}
                    </p>
                    <div className="text-center text-xs text-brand-muted">
                      Keyboard shortcuts: Space (flip) · 1 Again · 2 Hard · 3 Good · 4 Easy
                    </div>
                  </div>

                  {/* Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-3xl border border-brand-purple/40 bg-brand-navy p-7 sm:p-10 text-white shadow-md">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-babyblue">
                      Architectural Answer
                    </span>
                    <div className="my-auto py-4 space-y-3">
                      <p className="font-heading text-base sm:text-lg font-bold whitespace-pre-line leading-relaxed">
                        {card.back}
                      </p>
                      <p className="text-xs sm:text-sm text-brand-babyblue/90 leading-relaxed border-t border-white/15 pt-3">
                        {card.explanation}
                      </p>
                    </div>
                    <span className="text-[11px] text-white/60">Rate recall below to schedule next SM-2 review</span>
                  </div>
                </div>
              </div>

              {/* SM-2 Rating Controls */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: '1 · Again', sub: '1d reset', grade: 0 as const, tone: 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100' },
                  { label: '2 · Hard', sub: 'Short step', grade: 3 as const, tone: 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100' },
                  { label: '3 · Good', sub: 'SM-2 standard', grade: 4 as const, tone: 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100' },
                  { label: '4 · Easy', sub: 'Boost ease', grade: 5 as const, tone: 'border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100' },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={() => gradeCard(btn.grade)}
                    className={`rounded-2xl border p-3.5 text-center transition-all ${btn.tone}`}
                  >
                    <span className="font-heading text-xs font-extrabold block">{btn.label}</span>
                    <span className="text-[10px] opacity-80">{btn.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Deck Index Sidebar */}
            <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <h3 className="font-heading text-sm font-bold text-brand-navy mb-3">
                Deck Index ({deck.cards.length} Cards)
              </h3>
              <div className="space-y-2 max-h-[430px] overflow-y-auto pr-1">
                {deck.cards.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setCardIndex(idx);
                      setIsFlipped(false);
                    }}
                    className={`w-full rounded-xl border p-3 text-left text-xs transition-all ${
                      idx === cardIndex
                        ? 'border-brand-purple bg-purple-50/70'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold text-brand-teal mb-1">
                      <span>{c.category}</span>
                      <span className="tabular-nums">{c.interval}d</span>
                    </div>
                    <p className="font-medium text-brand-navy line-clamp-2">{c.front}</p>
                  </button>
                ))}
              </div>
            </aside>
          </div>
        )}

        {/* TAB 2: QUIZ RUNNER */}
        {activeTab === 'quiz' && (
          <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-xs">
            {!quizDone ? (
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-brand-muted mb-4 tabular-nums">
                  <span>
                    Question {quizIndex + 1} of {deck.quiz.length}
                  </span>
                  <span className="text-brand-purple">Score: {quizScore}</span>
                </div>
                <h2 className="font-heading text-lg sm:text-xl font-bold text-brand-navy mb-5">
                  {deck.quiz[quizIndex].q}
                </h2>
                <div className="space-y-3">
                  {deck.quiz[quizIndex].options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    const isCorrect = idx === deck.quiz[quizIndex].correct;
                    let cls = 'border-slate-200 bg-white text-brand-navy hover:border-brand-purple';
                    if (selectedOption !== null) {
                      if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                      else if (picked) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                      else cls = 'border-slate-200 bg-slate-50 text-slate-500';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleQuizPick(idx)}
                        className={`w-full rounded-xl border p-4 text-left text-xs sm:text-sm transition-all ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-5 space-y-4">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 leading-relaxed">
                      <strong className="text-brand-navy block mb-1">Architectural Rationale:</strong>
                      {deck.quiz[quizIndex].explanation}
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNextQuiz}
                        className="rounded-xl bg-brand-navy px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-purple"
                      >
                        {quizIndex + 1 >= deck.quiz.length ? 'Finish Quiz' : 'Next Question →'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 mb-3" />
                <h2 className="font-heading text-2xl font-extrabold text-brand-navy mb-2">
                  Assessment Complete
                </h2>
                <p className="text-sm text-brand-muted mb-6 tabular-nums">
                  You scored <strong className="text-brand-purple">{quizScore}</strong> out of{' '}
                  <strong>{deck.quiz.length}</strong> ({Math.round((quizScore / deck.quiz.length) * 100)}%).
                </p>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="rounded-xl bg-brand-purple px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-navy"
                >
                  Retake Quiz
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ARCHITECTURAL NOTES */}
        {activeTab === 'notes' && (
          <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                  Architectural Study Notes
                </span>
                <h2 className="font-heading text-2xl font-extrabold text-brand-navy mt-1">
                  Microsoft Dataverse Enterprise Security Blueprint
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCopyNotes}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-brand-purple"
              >
                {notesCopied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{notesCopied ? 'Copied' : 'Copy Notes'}</span>
              </button>
            </div>

            <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
              <section>
                <h3 className="font-heading text-lg font-bold text-brand-navy mb-2">1. Fundamental Access Pillars</h3>
                <p className="mb-2">Security in Microsoft Dataverse is founded on three cooperating layers:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Authentication (Microsoft Entra ID):</strong> Validates identity, token issuance, conditional access policies, MFA, and tenant boundaries.
                  </li>
                  <li>
                    <strong>Authorization (Security Roles &amp; Privileges):</strong> Controls what tables a user can read, create, update, delete, append, assign, and share.
                  </li>
                  <li>
                    <strong>Record-Level Visibility (Ownership &amp; Hierarchy):</strong> Determined by Business Unit membership, record ownership, Access Teams, and Manager/Position hierarchy security.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-heading text-lg font-bold text-brand-navy mb-2">
                  2. Business Unit Hierarchies &amp; Modernized BU
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <span className="font-bold text-brand-navy text-xs block mb-1">Traditional Hierarchy</span>
                    <p className="text-xs text-slate-600">
                      Users belong to one BU and can only hold security roles directly belonging to that BU. Moving records across BUs required ownership reassignment.
                    </p>
                  </div>
                  <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4">
                    <span className="font-bold text-brand-teal text-xs block mb-1">
                      Modern Matrix BU (Matrix Data Access)
                    </span>
                    <p className="text-xs text-slate-600">
                      A user can be assigned security roles across multiple BUs directly without changing their home BU—ideal for multi-subsidiary controllers.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="font-heading text-lg font-bold text-brand-navy mb-2">
                  3. Column-Level Security (Field Security Profiles)
                </h3>
                <p className="mb-2">
                  When specific attributes on a table (SSN, salary, margin) require stricter governance than the row itself:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Enable Column Security on the target attribute schema definition.</li>
                  <li>Create a Field Security Profile granting Read, Create, or Update rights.</li>
                  <li>Associate target Entra Security Groups or Dataverse Users/Teams with the profile.</li>
                </ul>
              </section>
            </div>
          </div>
        )}

        {/* TAB 4: AI TUTOR */}
        {activeTab === 'tutor' && (
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col h-[560px]">
            <div className="bg-brand-navy p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-purple text-white">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-heading text-sm font-bold block">Menem&apos;s Architectural AI Tutor</span>
                  <span className="text-[11px] text-brand-babyblue">Context: Dataverse Security &amp; Solution Architecture</span>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-emerald-300">Ready</span>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-50/60 p-5 space-y-3">
              {tutorMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed shadow-xs ${
                      msg.from === 'user'
                        ? 'bg-brand-navy text-white rounded-tr-sm'
                        : 'border border-slate-200 bg-white text-slate-700 rounded-tl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto border-t border-slate-100 bg-white px-4 py-2">
              {['Owner vs Access Teams', 'Append vs Append To', 'Matrix BU Access', 'Column-Level Security'].map(
                (chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => askTutor(chip)}
                    className="whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-brand-navy hover:border-brand-purple hover:text-brand-purple"
                  >
                    {chip}
                  </button>
                )
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                askTutor(tutorInput);
              }}
              className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
            >
              <input
                type="text"
                value={tutorInput}
                onChange={(e) => setTutorInput(e.target.value)}
                placeholder="Ask about Dataverse roles, Business Units, or security profiles..."
                className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs sm:text-sm focus:border-brand-purple focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-navy px-4 py-2 text-xs font-bold text-white hover:bg-brand-purple"
              >
                <span>Ask</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* New Study Set Modal */}
      {newSetModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setNewSetModalOpen(false)}
        >
          <form
            onSubmit={handleCreateSet}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-heading text-lg font-extrabold text-brand-navy">Create Custom Study Set</h3>
              <button
                type="button"
                onClick={() => setNewSetModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div>
              <label className="text-xs font-bold text-brand-navy block mb-1">Deck Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. PL-600 Integration Boundaries"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-brand-purple focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-brand-navy block mb-1">First Card Front</label>
              <input
                type="text"
                required
                value={newCardFront}
                onChange={(e) => setNewCardFront(e.target.value)}
                placeholder="Enter question..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-brand-purple focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-brand-navy block mb-1">First Card Answer</label>
              <textarea
                rows={3}
                required
                value={newCardBack}
                onChange={(e) => setNewCardBack(e.target.value)}
                placeholder="Enter concise architectural answer..."
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-brand-purple focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setNewSetModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-brand-purple px-4 py-2 text-xs font-bold text-white hover:bg-brand-navy"
              >
                Create Deck
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
