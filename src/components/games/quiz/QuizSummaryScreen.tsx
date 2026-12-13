import { motion } from 'motion/react';
import { Flame, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { EASE_SMOOTH } from '../../../config/motion';
import { StudyBuddyMascot, type BuddyMood } from '../../shared/StudyBuddyMascot';
import type { QuizSelectionMode } from '../../../engine/quizRandomizer';
import type { StudyTrack, TaskKindFilter } from '../../../types/core';

interface QuizSummaryScreenProps {
  language: 'de' | 'en';
  quizTrack: StudyTrack;
  taskKind: TaskKindFilter;
  selectionMode: QuizSelectionMode;
  correctCount: number;
  totalQuestions: number;
  bestCombo: number;
  sessionXp: number;
  sessionCredits: number;
  highConfTotal: number;
  highConfCorrect: number;
  lowConfTotal: number;
  lowConfCorrect: number;
  labels: {
    sessionComplete: string;
    modeRapidQuiz: string;
    taskCalc: string;
    taskTheory: string;
    taskAll: string;
    accuracy: string;
    xpEarned: string;
    creditsEarned: string;
    backToHub: string;
    playAgain: string;
  };
  onBack: () => void;
  onOpenSetup: () => void;
  onPlayAgain: () => void;
}

export function QuizSummaryScreen({
  language,
  quizTrack,
  taskKind,
  selectionMode,
  correctCount,
  totalQuestions,
  bestCombo,
  sessionXp,
  sessionCredits: _sessionCredits, // Coins (TC) paused for now
  highConfTotal,
  highConfCorrect,
  lowConfTotal,
  lowConfCorrect,
  labels,
  onBack,
  onOpenSetup,
  onPlayAgain,
}: QuizSummaryScreenProps) {
  const isDe = language === 'de';
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const mood: BuddyMood = accuracy >= 80 ? 'celebrate' : accuracy >= 60 ? 'proud' : 'happy';

  const coachMessage = isDe
    ? accuracy >= 85
      ? 'Starkes Prüfungstempo! Dein Wissen sitzt sicher — und das ganz ohne Raten über Antwortlängen.'
      : accuracy >= 65
        ? 'Solide Runde! Die wenigen Lücken landen im Fehler-Tresor, damit sie beim nächsten Mal sitzen.'
        : 'Gute Trainingsrunde! Jeder Fehler jetzt spart echte Punkte in der IHK-Prüfung — weiter so!'
    : accuracy >= 85
      ? 'Sharp exam form! Your concepts are rock-solid — zero length cues needed.'
      : accuracy >= 65
        ? 'Solid session! Missed items are queued in your Mistake Vault so they lock in next time.'
        : 'Great training round! Catching gaps now builds lasting exam confidence — keep going!';

  const highConfPct = highConfTotal > 0 ? Math.round((highConfCorrect / highConfTotal) * 100) : null;
  const lowConfPct = lowConfTotal > 0 ? Math.round((lowConfCorrect / lowConfTotal) * 100) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, ease: EASE_SMOOTH }}
      className="max-w-2xl mx-auto surface-card rounded-3xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex items-start gap-4">
        <StudyBuddyMascot size={66} mood={mood} className="shrink-0" />
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
            {labels.sessionComplete}
          </h2>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
            {labels.modeRapidQuiz} ·{' '}
            {selectionMode === 'random'
              ? isDe
                ? 'Echter Zufalls-Mix'
                : 'True Random Mix'
              : isDe
                ? 'Schwächen-Fokus'
                : 'Weaknesses Focus'}{' '}
            · {quizTrack === 'ALL' ? 'AP1 & AP2' : `IHK ${quizTrack}`} ·{' '}
            {taskKind === 'CALCULATION'
              ? labels.taskCalc
              : taskKind === 'THEORY'
                ? labels.taskTheory
                : labels.taskAll}
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-300 mt-2.5 leading-relaxed">
            {coachMessage}
          </p>
        </div>
      </div>

      {/* Key Metrics (Coins paused/hidden) */}
      <div className="grid grid-cols-3 gap-4 py-5 border-y border-slate-200/80 dark:border-white/[0.08]">
        <div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {labels.accuracy}
          </div>
          <div className="text-2xl font-display font-extrabold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
            {accuracy}%
          </div>
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            {correctCount}/{totalQuestions}
          </div>
        </div>

        <div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isDe ? 'Beste Serie' : 'Best Streak'}
          </div>
          <div className="text-2xl font-display font-extrabold text-amber-600 dark:text-amber-400 tabular-nums mt-1 inline-flex items-center gap-1.5">
            <Flame className="w-5 h-5 shrink-0" />
            {bestCombo}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isDe ? 'in Folge richtig' : 'in a row'}
          </div>
        </div>

        <div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {labels.xpEarned}
          </div>
          <div
            className="text-2xl font-display font-extrabold tabular-nums mt-1"
            style={{ color: 'var(--accent-primary)' }}
          >
            +{sessionXp} XP
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {isDe ? 'gespeichert' : 'recorded'}
          </div>
        </div>
      </div>

      {/* Confidence Calibration Recap */}
      {(highConfTotal > 0 || lowConfTotal > 0) && (
        <div className="surface-inset rounded-2xl p-4 space-y-1.5">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            {isDe ? 'Selbsteinschätzung (Bauchgefühl-Check)' : 'Confidence Calibration'}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            {highConfPct !== null && (
              <span>
                {isDe ? 'Als „Sicher“ markiert:' : 'Marked “Sure”:'}{' '}
                <strong className="text-emerald-700 dark:text-emerald-300">
                  {highConfPct}% {isDe ? 'richtig' : 'correct'}
                </strong>{' '}
                ({highConfCorrect}/{highConfTotal})
              </span>
            )}
            {lowConfPct !== null && (
              <span>
                {isDe ? 'Als „Geraten“ markiert:' : 'Marked “Unsure”:'}{' '}
                <strong className="text-amber-700 dark:text-amber-300">
                  {lowConfPct}% {isDe ? 'richtig' : 'correct'}
                </strong>{' '}
                ({lowConfCorrect}/{lowConfTotal})
              </span>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="btn-secondary px-4 py-2.5 rounded-xl text-sm cursor-pointer"
          >
            {labels.backToHub}
          </button>
          <button
            type="button"
            onClick={onOpenSetup}
            className="btn-secondary px-4 py-2.5 rounded-xl text-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {isDe ? 'Einstellungen' : 'Settings'}
          </button>
        </div>
        <button
          type="button"
          onClick={onPlayAgain}
          className="btn-accent px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          {selectionMode === 'random'
            ? isDe
              ? 'Neue Zufallsrunde'
              : 'New Random Round'
            : labels.playAgain}
        </button>
      </div>
    </motion.div>
  );
}
