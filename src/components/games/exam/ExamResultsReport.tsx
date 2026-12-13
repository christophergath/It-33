import type { ReactNode } from 'react';
import { AlertTriangle, Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { MODULES } from '../../../data/modules';
import { gradeIhkPoints, scoreExamQuestionPartialCredit } from '../../../engine/examGrader';
import { StudyBuddyMascot } from '../../shared/StudyBuddyMascot';
import type { LocalizedText } from '../../../types/core';
import type { ModuleId, Question } from '../../../types/curriculum';
import type { ExamPreset } from '../../../types/games';

interface ExamResultsReportProps {
  language: 'de' | 'en';
  preset: ExamPreset;
  examMode: 'relaxed' | 'timed';
  questions: Question[];
  answers: Record<string, number[]>;
  passCalculator: ReactNode;
  labels: {
    examModeRelaxed: string;
    examModeTimed: string;
    examResults: string;
    passed: string;
    failed: string;
    ihkPoints: string;
    ihkGrade: string;
    partialCreditLabel: string;
    moduleBreakdown: string;
    backToHub: string;
    playAgain: string;
    missedQuestions: string;
  };
  localize: (text: LocalizedText) => string;
  onBackToHub: () => void;
  onPlayAgain: () => void;
}

export function ExamResultsReport({
  language,
  preset,
  examMode,
  questions,
  answers,
  passCalculator,
  labels,
  localize,
  onBackToHub,
  onPlayAgain,
}: ExamResultsReportProps) {
  let fullCorrectCount = 0;
  let partialCount = 0;
  let earnedPtsTotal = 0;
  let maxPtsTotal = 0;
  const missed: { q: Question; earned: number; max: number; status: 'partial' | 'wrong' }[] = [];
  const byModule: Record<string, { earned: number; max: number; count: number }> = {};

  for (const q of questions) {
    const picked = answers[q.id] ?? [];
    const res = scoreExamQuestionPartialCredit(q, picked);
    earnedPtsTotal += res.earnedPoints;
    maxPtsTotal += res.maxPoints;

    if (!byModule[q.moduleId]) byModule[q.moduleId] = { earned: 0, max: 0, count: 0 };
    byModule[q.moduleId].earned += res.earnedPoints;
    byModule[q.moduleId].max += res.maxPoints;
    byModule[q.moduleId].count += 1;

    if (res.status === 'full') {
      fullCorrectCount += 1;
    } else {
      if (res.status === 'partial') partialCount += 1;
      missed.push({ q, earned: res.earnedPoints, max: res.maxPoints, status: res.status });
    }
  }

  const points = maxPtsTotal > 0 ? Math.round((earnedPtsTotal / maxPtsTotal) * 100) : 0;
  const grade = gradeIhkPoints(points);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="surface-card rounded-3xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <StudyBuddyMascot
              size={60}
              mood={grade.passed ? 'celebrate' : 'happy'}
              className="shrink-0"
            />
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {localize(preset.title)} ·{' '}
                {examMode === 'relaxed' ? labels.examModeRelaxed : labels.examModeTimed}
              </div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 mt-0.5">
                {labels.examResults}
              </h2>
            </div>
          </div>

          <div
            className={`px-4 py-2 rounded-xl border font-semibold text-sm inline-flex items-center gap-2 ${
              grade.passed
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300'
            }`}
          >
            {grade.passed ? <Award className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
            <span>
              {grade.passed ? labels.passed : labels.failed} ·{' '}
              {language === 'de' ? 'Note' : 'Grade'} {grade.grade.toFixed(1)} ({localize(grade.label)})
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-slate-200/80 dark:border-white/[0.08]">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{labels.ihkPoints}</div>
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-slate-100 tabular-nums mt-1">
              {grade.points} / 100
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{labels.ihkGrade}</div>
            <div
              className="text-2xl sm:text-3xl font-display font-extrabold tabular-nums mt-1"
              style={{ color: 'var(--accent-primary)' }}
            >
              {grade.grade.toFixed(1)}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{labels.partialCreditLabel}</div>
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
              {earnedPtsTotal.toFixed(1)}/{maxPtsTotal}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Voll / Teil / Falsch' : 'Full / Partial / Wrong'}
            </div>
            <div className="text-lg sm:text-xl font-display font-extrabold text-slate-900 dark:text-slate-100 tabular-nums mt-2">
              <span className="text-emerald-600 dark:text-emerald-400">{fullCorrectCount}</span>
              <span className="text-slate-400 dark:text-slate-600"> / </span>
              <span className="text-amber-600 dark:text-amber-400">{partialCount}</span>
              <span className="text-slate-400 dark:text-slate-600"> / </span>
              <span className="text-rose-600 dark:text-rose-400">
                {questions.length - fullCorrectCount - partialCount}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">{labels.moduleBreakdown}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {Object.entries(byModule).map(([modId, stat]) => {
              const mod = MODULES.find((m) => m.id === (modId as ModuleId));
              const pct = stat.max > 0 ? Math.round((stat.earned / stat.max) * 100) : 0;
              return (
                <div key={modId} className="p-3.5 rounded-2xl surface-inset space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      <span
                        className="font-mono mr-1.5 font-semibold"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {modId}
                      </span>
                      {mod ? localize(mod.shortName) : modId}
                    </span>
                    <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {stat.earned.toFixed(1)}/{stat.max} {language === 'de' ? 'Pkt.' : 'pts'} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 dark:bg-white/[0.08] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        pct >= 75 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onBackToHub}
            className="btn-secondary px-4 py-2 rounded-xl text-sm cursor-pointer"
          >
            {labels.backToHub}
          </button>
          <button
            type="button"
            onClick={onPlayAgain}
            className="btn-accent px-5 py-2 rounded-xl text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {labels.playAgain}
          </button>
        </div>
      </div>

      {passCalculator}

      {missed.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {labels.missedQuestions} ({missed.length})
          </h3>
          {missed.map(({ q, earned, max, status }) => (
            <div key={q.id} className="surface-card rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span
                  className={`inline-flex items-center gap-2 ${
                    status === 'partial'
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {status === 'partial' ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : (
                    <XCircle className="w-4 h-4" />
                  )}
                  <span>
                    {q.moduleId} · {q.examPart}
                  </span>
                </span>
                <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                  {earned.toFixed(1)} / {max} {language === 'de' ? 'Pkt.' : 'pts'}
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {localize(q.prompt)}
              </div>
              <div className="text-xs text-emerald-700 dark:text-emerald-300 flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{q.correctIndices.map((i) => localize(q.options[i])).join(' / ')}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {localize(q.explanation)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
