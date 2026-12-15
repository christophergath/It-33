import { useMemo, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MODULES } from '../../../data/modules';
import { audioEngine } from '../../../engine/audioEngine';
import { RichTechText } from '../../shared/RichTechText';
import type { LocalizedText } from '../../../types/core';
import type { ModuleId } from '../../../types/curriculum';
import type {
  ExamBlueprint,
  ExamEvaluationSummary,
  ExamTaskKind,
} from '../../../types/examSimulator';

interface ExamResultsReportProps {
  language: 'de' | 'en';
  blueprint: ExamBlueprint;
  evaluation: ExamEvaluationSummary;
  elapsedSeconds: number;
  flaggedIds: string[];
  passCalculator: ReactNode;
  localize: (text: LocalizedText) => string;
  onOpenLesson: (lessonId: string) => void;
  onBackToHub: () => void;
  onRetryPreset: () => void;
}

const KIND_LABELS: Record<ExamTaskKind, LocalizedText> = {
  choice: { de: 'Auswahlaufgaben', en: 'Choice Tasks' },
  numeric: { de: 'Rechen- & Eingabefelder', en: 'Calculations' },
  'short-text': { de: 'IHK-Kurztexte', en: 'Short Essays' },
  'case-vlsm': { de: 'VLSM-Subnetzplanung', en: 'VLSM Subnetting' },
  'case-sql': { de: 'SQL-Praxisabfrage', en: 'SQL Query Case' },
  'case-cpm': { de: 'CPM-Netzplan', en: 'CPM Network Case' },
  'case-firewall': { de: 'Firewall-ACL-Policy', en: 'Firewall ACL Case' },
  'case-nutzwert': { de: 'Angebotsvergleich & Nutzwertanalyse', en: 'Weighted Scoring Case' },
};

const TIMING_LABELS = {
  official: { de: 'IHK-Echtzeit', en: 'Official IHK Timing' },
  compact: { de: 'Kompakt-Durchlauf', en: 'Compact Mock' },
  relaxed: { de: 'Ohne Zeitdruck', en: 'Untimed Practice' },
} as const;

function formatElapsed(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}

function formatPts(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace('.', ',');
}

export function ExamResultsReport({
  language,
  blueprint,
  evaluation,
  elapsedSeconds,
  flaggedIds,
  passCalculator,
  localize,
  onOpenLesson,
  onBackToHub,
  onRetryPreset,
}: ExamResultsReportProps) {
  const [reviewFilter, setReviewFilter] = useState<'all' | 'missed' | 'flagged'>('missed');

  const flaggedSet = useMemo(() => new Set(flaggedIds), [flaggedIds]);
  const missedCount = evaluation.partialCount + evaluation.wrongCount;

  const filteredTasks = useMemo(() => {
    if (reviewFilter === 'all') return evaluation.taskResults;
    if (reviewFilter === 'flagged') {
      return evaluation.taskResults.filter((r) => flaggedSet.has(r.taskId));
    }
    return evaluation.taskResults.filter((r) => r.status !== 'full');
  }, [evaluation.taskResults, flaggedSet, reviewFilter]);

  const effectiveFilter =
    reviewFilter === 'missed' && missedCount === 0 ? 'all' : reviewFilter;
  const displayedTasks =
    effectiveFilter === 'all' ? evaluation.taskResults : filteredTasks;

  const { grade } = evaluation;

  return (
    <div data-testid="exam-results-report" className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Top Return Action */}
      <div>
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            onBackToHub();
          }}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'de' ? 'Zur Prüfungsübersicht' : 'Back to Exam Hub'}</span>
        </button>
      </div>

      {/* Main 100-Point IHK Audit Summary Card */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              <span>{localize(blueprint.preset.shortTitle ?? blueprint.preset.title)}</span>
              <span aria-hidden="true">·</span>
              <span>{localize(TIMING_LABELS[blueprint.timingMode])}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {formatElapsed(elapsedSeconds)}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de' ? 'IHK-Prüfungsgutachten' : 'IHK Exam Audit Report'}
            </h1>
          </div>

          <div
            data-testid="exam-verdict-badge"
            className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-bold self-start ${
              grade.passed
                ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/35 text-rose-700 dark:text-rose-300'
            }`}
          >
            {grade.passed ? (
              <Award className="w-4 h-4 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0" />
            )}
            <span>
              {grade.passed
                ? language === 'de'
                  ? 'Bestanden'
                  : 'Passed'
                : language === 'de'
                  ? 'Nicht bestanden'
                  : 'Not Passed'}{' '}
              · {localize(grade.label)}
            </span>
          </div>
        </div>

        {/* Crisp 4-Column KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-6 border-y border-slate-200/80 dark:border-white/[0.08]">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'IHK-Gesamtpunkte' : 'IHK Total Points'}
            </div>
            <div className="font-display text-3xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums mt-1">
              {evaluation.points100}
              <span className="text-base font-mono font-semibold text-slate-400"> / 100</span>
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
              {formatPts(evaluation.earnedPoints)} / {evaluation.maxPoints}{' '}
              {language === 'de' ? 'Rohpunkte' : 'raw pts'}
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'IHK-Note' : 'IHK Grade'}
            </div>
            <div
              className="font-display text-3xl font-extrabold tabular-nums mt-1"
              style={{ color: 'var(--accent-primary)' }}
            >
              {grade.grade.toFixed(1)}
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
              {language === 'de' ? 'Schlüssel AO 2020' : 'AO 2020 Key'}
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Voll / Teil / Offen' : 'Full / Partial / Missed'}
            </div>
            <div className="font-display text-2xl font-extrabold tabular-nums mt-1.5">
              <span className="text-emerald-600 dark:text-emerald-400">{evaluation.fullCount}</span>
              <span className="text-slate-400 dark:text-slate-600"> / </span>
              <span className="text-amber-600 dark:text-amber-400">{evaluation.partialCount}</span>
              <span className="text-slate-400 dark:text-slate-600"> / </span>
              <span className="text-rose-600 dark:text-rose-400">{evaluation.wrongCount}</span>
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
              {evaluation.taskResults.length} {language === 'de' ? 'Aufgaben' : 'tasks'}
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Bearbeitungszeit' : 'Elapsed Time'}
            </div>
            <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums mt-1.5">
              {formatElapsed(elapsedSeconds)}
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
              {blueprint.durationMinutes > 0
                ? `${language === 'de' ? 'Limit' : 'Limit'}: ${blueprint.durationMinutes} Min.`
                : language === 'de'
                  ? 'Kein Limit'
                  : 'No limit'}
            </div>
          </div>
        </div>

        {/* Breakdown 1: By Handlungssituation */}
        <div className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {language === 'de' ? 'Auswertung nach Handlungssituation' : 'Breakdown by Scenario'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {evaluation.bySituation.map((row) => (
              <div
                key={row.situation.id}
                className="surface-inset rounded-xl p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {row.situation.code}
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                    {formatPts(row.earned)} / {row.max} Pkt. ({row.pct}%)
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {localize(row.situation.title)}
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/[0.08] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      row.pct >= 75
                        ? 'bg-emerald-500'
                        : row.pct >= 50
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                    }`}
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Breakdown 2 & 3: Task Format + Module Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Nach Aufgabentyp' : 'By Task Format'}
            </h2>
            <div className="space-y-2.5">
              {evaluation.byKind.map((item) => (
                <div key={item.kind} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {localize(KIND_LABELS[item.kind])}{' '}
                      <span className="text-slate-400 font-mono">({item.taskCount})</span>
                    </span>
                    <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                      {formatPts(item.earned)}/{item.max} Pkt. · {item.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/[0.08] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.pct >= 75
                          ? 'bg-emerald-500'
                          : item.pct >= 50
                            ? 'bg-amber-500'
                            : 'bg-rose-500'
                      }`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Nach FISI-Modul' : 'By FISI Module'}
            </h2>
            <div className="space-y-2.5">
              {evaluation.byModule.map((item) => {
                const mod = MODULES.find((m) => m.id === (item.moduleId as ModuleId));
                return (
                  <div key={item.moduleId} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-800 dark:text-slate-200 truncate pr-2">
                        <span
                          className="font-mono font-bold mr-1.5"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          {item.moduleId}
                        </span>
                        {mod ? localize(mod.shortName) : item.moduleId}
                      </span>
                      <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums shrink-0">
                        {formatPts(item.earned)}/{item.max} Pkt. · {item.pct}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-200 dark:bg-white/[0.08] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          item.pct >= 75
                            ? 'bg-emerald-500'
                            : item.pct >= 50
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                        }`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Report Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onBackToHub();
            }}
            className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
          >
            {language === 'de' ? 'Zur Prüfungsübersicht' : 'Back to Exam Hub'}
          </button>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onRetryPreset();
            }}
            className="btn-accent px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'Prüfung erneut konfigurieren' : 'Configure & Retry'}</span>
          </button>
        </div>
      </section>

      {/* Filterable Detailed Task & Model Answer Review */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de'
                ? 'Aufgaben- & Musterlösungs-Review'
                : 'Task & Official Model Answer Review'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de'
                ? 'Vergleiche deine Antworten direkt mit Rechenwegen, Bewertungskriterien und Unterrichts-Links.'
                : 'Compare your answers directly with worked steps, rubric criteria, and classroom links.'}
            </p>
          </div>

          <div className="segmented-rail p-1 rounded-xl inline-flex items-center gap-1 self-start">
            {(
              [
                {
                  id: 'missed',
                  label:
                    language === 'de'
                      ? `Falsch & Teil (${missedCount})`
                      : `Missed & Partial (${missedCount})`,
                },
                {
                  id: 'all',
                  label:
                    language === 'de'
                      ? `Alle (${evaluation.taskResults.length})`
                      : `All (${evaluation.taskResults.length})`,
                },
                {
                  id: 'flagged',
                  label:
                    language === 'de'
                      ? `Markiert (${flaggedIds.length})`
                      : `Flagged (${flaggedIds.length})`,
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setReviewFilter(opt.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  effectiveFilter === opt.id
                    ? 'segmented-btn-active'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {displayedTasks.map((r) => {
            const isFlagged = flaggedSet.has(r.taskId);
            return (
              <article
                key={r.taskId}
                className="surface-card rounded-2xl p-5 sm:p-6 space-y-4"
              >
                {/* Task Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span
                      className={`inline-flex items-center gap-1.5 font-bold ${
                        r.status === 'full'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : r.status === 'partial'
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {r.status === 'full' ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                      ) : r.status === 'partial' ? (
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0" />
                      )}
                      <span>
                        {language === 'de' ? 'Aufgabe' : 'Task'} {r.taskNumber}
                      </span>
                    </span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="text-slate-600 dark:text-slate-400">
                      {localize(KIND_LABELS[r.kind])}
                    </span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="text-slate-500">{r.moduleId}</span>
                    {isFlagged && (
                      <>
                        <span className="text-slate-400" aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold">
                          <Flag className="w-3 h-3" />
                          {language === 'de' ? 'Markiert' : 'Flagged'}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="font-mono text-xs font-bold tabular-nums text-slate-800 dark:text-slate-200">
                    {formatPts(r.earnedPoints)} / {r.maxPoints} {language === 'de' ? 'Pkt.' : 'pts'}
                  </div>
                </div>

                {/* Task Title */}
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-50 leading-snug">
                  <RichTechText text={localize(r.title)} />
                </h3>

                {/* User Answer vs Model Answer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs">
                  <div className="surface-inset rounded-xl p-3.5 space-y-1">
                    <div className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {language === 'de' ? 'Deine Antwort' : 'Your Answer'}
                    </div>
                    <div className="text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap break-words">
                      {localize(r.userDisplay)}
                    </div>
                  </div>

                  <div className="rounded-xl p-3.5 bg-emerald-500/[0.06] border border-emerald-500/25 space-y-1">
                    <div className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                      {language === 'de' ? 'IHK-Musterlösung' : 'Official Model Answer'}
                    </div>
                    <div className="text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-wrap break-words">
                      <RichTechText text={localize(r.correctDisplay)} />
                    </div>
                  </div>
                </div>

                {/* Rubric Criteria Breakdown (Short Text, SQL, Firewall) */}
                {r.criteriaResults && r.criteriaResults.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {language === 'de' ? 'Bewertungskriterien' : 'Grading Rubric'}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {r.criteriaResults.map((crit, cIdx) => (
                        <div
                          key={cIdx}
                          className="flex items-start justify-between gap-2 text-xs px-3 py-2 rounded-lg surface-inset"
                        >
                          <span className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                            {crit.hit ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                            )}
                            <span>{localize(crit.label)}</span>
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                            {crit.earned}/{crit.max}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Worked Calculation Steps (Numeric) */}
                {r.workedSteps && r.workedSteps.length > 0 && (
                  <div className="surface-inset rounded-xl p-3.5 space-y-1.5">
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {language === 'de' ? 'Rechenweg' : 'Worked Solution'}
                    </div>
                    <ol className="list-decimal list-inside space-y-1 text-xs font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
                      {r.workedSteps.map((step, sIdx) => (
                        <li key={sIdx}>{localize(step)}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Explanation + Direct Lesson Link */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-200/70 dark:border-white/[0.06]">
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    <RichTechText text={localize(r.explanation)} />
                  </p>

                  {r.lessonId && (
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playClick();
                        onOpenLesson(r.lessonId!);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 hover:underline cursor-pointer"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>
                        {language === 'de' ? 'Im Unterricht wiederholen' : 'Review in Classroom'}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}

          {displayedTasks.length === 0 && (
            <div className="surface-card rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {language === 'de'
                ? 'Keine Aufgaben in dieser Filteransicht.'
                : 'No tasks match this filter.'}
            </div>
          )}
        </div>
      </section>

      {/* AO-2020 Overall Pass Calculator */}
      <section className="pt-2">{passCalculator}</section>
    </div>
  );
}
