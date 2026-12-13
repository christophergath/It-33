import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Brain,
  Calculator,
  Clock,
  Shuffle,
  Target,
} from 'lucide-react';
import { ALL_QUESTIONS, getQuestionsByModule } from '../../../data/allQuestions';
import { MODULES } from '../../../data/modules';
import { filterQuestionsByTaskKind, filterQuestionsByTrack } from '../../../engine/masteryEngine';
import type { QuizSelectionMode } from '../../../engine/quizRandomizer';
import { audioEngine } from '../../../engine/audioEngine';
import { SPRING_TACTILE } from '../../../config/motion';
import { StudyBuddyMascot } from '../../shared/StudyBuddyMascot';
import type { LocalizedText, StudyTrack, TaskKindFilter } from '../../../types/core';
import type { ModuleId } from '../../../types/curriculum';

export type QuizScope = 'MIXED' | 'MISTAKES' | ModuleId;
export type QuizRoundSize = 8 | 12 | 20;

interface QuizSetupScreenProps {
  language: 'de' | 'en';
  quizTrack: StudyTrack;
  taskKind: TaskKindFilter;
  scope: QuizScope;
  selectionMode: QuizSelectionMode;
  roundSize: QuizRoundSize;
  mistakeVaultCount: number;
  unseenPoolCount: number;
  recallMode: boolean;
  hardcore: boolean;
  hardcoreSeconds: number;
  labels: {
    backToHub: string;
    modeRapidQuiz: string;
    modeRapidQuizDesc: string;
    trackAll: string;
    taskKindLabel: string;
    taskTheory: string;
    taskAll: string;
    taskCalc: string;
    quizModeModule: string;
    questionsCount: string;
    quizModeMixed: string;
    quizModeHardcore: string;
    startQuiz: string;
  };
  localize: (text: LocalizedText) => string;
  onBack: () => void;
  onChangeTrack: (track: StudyTrack) => void;
  onChangeTaskKind: (kind: TaskKindFilter) => void;
  onChangeScope: (scope: QuizScope) => void;
  onChangeSelectionMode: (mode: QuizSelectionMode) => void;
  onChangeRoundSize: (size: QuizRoundSize) => void;
  onChangeRecallMode: (enabled: boolean) => void;
  onChangeHardcore: (hardcore: boolean) => void;
  onStart: () => void;
}

const ROUND_SIZES: QuizRoundSize[] = [8, 12, 20];

export function QuizSetupScreen({
  language,
  quizTrack,
  taskKind,
  scope,
  selectionMode,
  roundSize,
  mistakeVaultCount,
  unseenPoolCount,
  recallMode,
  hardcore,
  hardcoreSeconds,
  labels,
  localize,
  onBack,
  onChangeTrack,
  onChangeTaskKind,
  onChangeScope,
  onChangeSelectionMode,
  onChangeRoundSize,
  onChangeRecallMode,
  onChangeHardcore,
  onStart,
}: QuizSetupScreenProps) {
  const isDe = language === 'de';
  const trackScoped = filterQuestionsByTrack(ALL_QUESTIONS, quizTrack);
  const kindScoped = filterQuestionsByTaskKind(trackScoped, taskKind);
  const theoryTotal = filterQuestionsByTaskKind(trackScoped, 'THEORY').length;
  const calcTotal = filterQuestionsByTaskKind(trackScoped, 'CALCULATION').length;

  const activeScopeCount =
    scope === 'MIXED'
      ? kindScoped.length
      : scope === 'MISTAKES'
        ? mistakeVaultCount
        : filterQuestionsByTaskKind(
            filterQuestionsByTrack(getQuestionsByModule(scope), quizTrack),
            taskKind
          ).length;

  const effectiveRoundCount = Math.max(1, Math.min(roundSize, activeScopeCount || kindScoped.length));

  const kindOptions: Array<{
    id: TaskKindFilter;
    label: string;
    count: number;
    accentCls: string;
  }> = [
    {
      id: 'THEORY',
      label: labels.taskTheory,
      count: theoryTotal,
      accentCls: 'text-emerald-700 dark:text-emerald-300',
    },
    {
      id: 'ALL',
      label: labels.taskAll,
      count: trackScoped.length,
      accentCls: 'text-slate-900 dark:text-slate-100',
    },
    {
      id: 'CALCULATION',
      label: labels.taskCalc,
      count: calcTotal,
      accentCls: 'text-amber-700 dark:text-amber-300',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {labels.backToHub}
        </button>

        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {ALL_QUESTIONS.length} {labels.questionsCount} ·{' '}
          {isDe ? `${unseenPoolCount} ungesehen im Deck` : `${unseenPoolCount} fresh in deck`}
        </div>
      </div>

      <div className="surface-card rounded-3xl p-6 sm:p-7 space-y-6">
        {/* Studio Header with Fips */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <StudyBuddyMascot size={58} mood="happy" className="shrink-0" />
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
                {labels.modeRapidQuiz}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                {labels.modeRapidQuizDesc}
              </p>
            </div>
          </div>

          <div className="segmented-rail inline-flex items-center p-1 rounded-xl shrink-0">
            {(['ALL', 'AP1', 'AP2'] as StudyTrack[]).map((tr) => {
              const active = quizTrack === tr;
              const colorCls =
                tr === 'AP1'
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : tr === 'AP2'
                    ? 'text-sky-700 dark:text-cyan-300'
                    : 'text-slate-900 dark:text-slate-100';
              return (
                <button
                  key={tr}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onChangeTrack(tr);
                  }}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? colorCls
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="quiz-track-pill"
                      transition={SPRING_TACTILE}
                      className="absolute inset-0 rounded-lg segmented-btn-active"
                    />
                  )}
                  <span className="relative z-10">
                    {tr === 'ALL' ? labels.trackAll : `IHK ${tr}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selection Mode (True Random vs Weaknesses Focus) + Round Length */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {isDe ? 'Fragenauswahl' : 'Question Selection'}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {isDe ? 'Antworten 1–4 immer gemischt' : 'Options 1–4 always shuffled'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onChangeSelectionMode('random');
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  selectionMode === 'random'
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50'
                    : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Shuffle
                    className="w-4 h-4 shrink-0"
                    style={selectionMode === 'random' ? { color: 'var(--accent-primary)' } : undefined}
                  />
                  <span>{isDe ? 'Echter Zufalls-Mix' : 'True Random Mix'}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {isDe
                    ? 'Jede Frage gleich wahrscheinlich, ohne Wiederholung bis das Deck durch ist.'
                    : 'Uniform random draw with anti-repeat deck memory across rounds.'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onChangeSelectionMode('adaptive');
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  selectionMode === 'adaptive'
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50'
                    : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Target
                    className="w-4 h-4 shrink-0"
                    style={selectionMode === 'adaptive' ? { color: 'var(--accent-primary)' } : undefined}
                  />
                  <span>{isDe ? 'Schwächen-Fokus' : 'Weaknesses Focus'}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {isDe
                    ? 'Bevorzugt unsichere Module, den Fehler-Tresor und fällige Wiederholungen.'
                    : 'Prioritizes weaker modules, Mistake Vault items, and due reviews.'}
                </p>
              </button>
            </div>
          </div>

          <div className="md:col-span-4 space-y-2 flex flex-col">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {isDe ? 'Rundenlänge' : 'Round Length'}
            </span>
            <div className="segmented-rail grid grid-cols-3 p-1 rounded-2xl gap-1 flex-1 items-stretch">
              {ROUND_SIZES.map((size) => {
                const active = roundSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      onChangeRoundSize(size);
                    }}
                    className={`relative rounded-xl py-2.5 px-2 flex flex-col items-center justify-center transition-colors cursor-pointer ${
                      active
                        ? 'text-slate-900 dark:text-slate-50'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="quiz-size-pill"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 rounded-xl segmented-btn-active"
                      />
                    )}
                    <span className="relative z-10 font-display text-lg font-extrabold tabular-nums leading-none">
                      {size}
                    </span>
                    <span className="relative z-10 text-[11px] font-medium opacity-75 mt-1">
                      {isDe ? 'Fragen' : 'Items'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Task Kind Filter */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {labels.taskKindLabel}
            </label>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {taskKind === 'CALCULATION'
                ? isDe
                  ? 'Mini-Taschenrechner wird automatisch angeboten'
                  : 'Built-in calculator opens automatically'
                : taskKind === 'THEORY'
                  ? isDe
                    ? 'Reine Theorie & Verständnisfragen'
                    : 'Pure theory & conceptual questions'
                  : isDe
                    ? 'Theorie & Rechenaufgaben kombiniert'
                    : 'Theory & calculation tasks combined'}
            </span>
          </div>

          <div
            className="segmented-rail grid grid-cols-3 p-1 rounded-xl gap-1"
            role="group"
            aria-label={labels.taskKindLabel}
          >
            {kindOptions.map((opt) => {
              const active = taskKind === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onChangeTaskKind(opt.id);
                    if (scope !== 'MIXED' && scope !== 'MISTAKES') {
                      const modCount = filterQuestionsByTaskKind(
                        filterQuestionsByTrack(getQuestionsByModule(scope), quizTrack),
                        opt.id
                      ).length;
                      if (modCount === 0) onChangeScope('MIXED');
                    }
                  }}
                  className={`relative py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                    active
                      ? opt.accentCls
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="quiz-kind-pill"
                      transition={SPRING_TACTILE}
                      className="absolute inset-0 rounded-lg segmented-btn-active"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {opt.id === 'CALCULATION' ? (
                      <Calculator className="w-3.5 h-3.5 shrink-0" />
                    ) : opt.id === 'THEORY' ? (
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    ) : null}
                    <span>{opt.label}</span>
                    <span className="font-mono text-[11px] opacity-75 tabular-nums">({opt.count})</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Topic Scope */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {labels.quizModeModule}
            </label>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              {activeScopeCount} {labels.questionsCount} {isDe ? 'im Pool' : 'in pool'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onChangeScope('MIXED');
              }}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                scope === 'MIXED'
                  ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50'
                  : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                  M1–M8
                </span>
                <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                  {kindScoped.length} {isDe ? 'Fragen' : 'Q'}
                </span>
              </div>
              <div className="text-sm font-semibold mt-1">{labels.quizModeMixed}</div>
            </button>

            {mistakeVaultCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onChangeScope('MISTAKES');
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  scope === 'MISTAKES'
                    ? 'bg-amber-500/12 border-amber-500/60 text-slate-900 dark:text-slate-50'
                    : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-amber-400/50'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-amber-600 dark:text-amber-400 inline-flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {isDe ? 'TRESOR' : 'VAULT'}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                    {mistakeVaultCount} {isDe ? 'Fragen' : 'Q'}
                  </span>
                </div>
                <div className="text-sm font-semibold mt-1">
                  {isDe ? 'Fehler-Tresor trainieren' : 'Mistake Vault Drill'}
                </div>
              </button>
            )}

            {MODULES.map((m) => {
              const modCount = filterQuestionsByTaskKind(
                filterQuestionsByTrack(getQuestionsByModule(m.id), quizTrack),
                taskKind
              ).length;
              if (modCount === 0) return null;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onChangeScope(m.id);
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    scope === m.id
                      ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50'
                      : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                      {m.code}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {modCount} {isDe ? 'Fragen' : 'Q'}
                    </span>
                  </div>
                  <div className="text-sm font-medium mt-1 truncate">{localize(m.name)}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Controls & Start CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={recallMode}
                onChange={(e) => {
                  audioEngine.playClick();
                  onChangeRecallMode(e.target.checked);
                }}
                className="w-4 h-4 accent-[var(--accent-primary)] rounded"
              />
              <span className="inline-flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                {isDe ? 'Aktiver Abruf (erst selbst denken)' : 'Active Recall (think first)'}
              </span>
            </label>

            <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={hardcore}
                onChange={(e) => {
                  audioEngine.playClick();
                  onChangeHardcore(e.target.checked);
                }}
                className="w-4 h-4 accent-[var(--accent-primary)] rounded"
              />
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                {labels.quizModeHardcore} ({hardcoreSeconds}s · 1,25× XP)
              </span>
            </label>
          </div>

          <button
            type="button"
            onClick={onStart}
            className="btn-accent px-6 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap cursor-pointer inline-flex items-center gap-2"
          >
            <span>
              {labels.startQuiz} ({effectiveRoundCount})
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
