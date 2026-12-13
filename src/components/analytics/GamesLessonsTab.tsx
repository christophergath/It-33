import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Minus,
  Play,
} from 'lucide-react';
import type { AppView, Language, PersistedState } from '../../types/core';
import { CLASSROOM_LESSONS, CLASSROOM_SUBJECTS } from '../../data/classroomLessons';
import type { MinigameOverviewItem, SubjectProgressItem } from '../../engine/analyticsEngine';
import type { GameLaunchConfig } from '../../store/useGameStore';
import { getSubjectIcon } from '../classroom/lessonIcons';

interface GamesLessonsTabProps {
  language: Language;
  state: PersistedState;
  minigames: MinigameOverviewItem[];
  subjectProgress: SubjectProgressItem[];
  onLaunch: (view: AppView, config?: GameLaunchConfig) => void;
}

export function GamesLessonsTab({
  language,
  state,
  minigames,
  subjectProgress,
  onLaunch,
}: GamesLessonsTabProps) {
  const completedLessonsCount = Object.values(state.completedLessons).filter(
    (c) => c.completed
  ).length;
  const totalLessons = CLASSROOM_LESSONS.length;
  const lessonsPct = totalLessons > 0 ? Math.round((completedLessonsCount / totalLessons) * 100) : 0;

  const caseEntries = Object.entries(state.caseStudyScores);
  const passedCases = caseEntries.filter(
    ([, s]) => s.maxPoints > 0 && s.bestPoints / s.maxPoints >= 0.5
  ).length;

  const checklistVals = Object.values(state.projectPlan.checklist);
  const checklistDone = checklistVals.filter(Boolean).length;
  const fgRatings = Object.values(state.fachgespraechRatings);
  const fgSolid = fgRatings.filter((r) => r === 'solid').length;
  const fgReview = fgRatings.filter((r) => r === 'review').length;

  const renderTrend = (trend: MinigameOverviewItem['trend']) => {
    if (trend === 'up') {
      return (
        <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400 font-semibold">
          <ArrowUpRight className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Steigend' : 'Rising'}</span>
        </span>
      );
    }
    if (trend === 'down') {
      return (
        <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400 font-semibold">
          <ArrowDownRight className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Ausbaufähig' : 'Dip'}</span>
        </span>
      );
    }
    if (trend === 'steady') {
      return (
        <span className="inline-flex items-center gap-0.5 text-slate-500 dark:text-slate-400">
          <Minus className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Stabil' : 'Steady'}</span>
        </span>
      );
    }
    return (
      <span className="text-slate-400 dark:text-slate-500">
        {language === 'de' ? 'Neu' : 'New'}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Section 1: All 8 Training Games Performance Table */}
      <section className="surface-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de'
                ? 'Spiele & interaktive Drills (8 Formate)'
                : 'Games & Interactive Drills (8 Formats)'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {language === 'de'
                ? 'Alle gespielten Runden, Trefferquoten, Bestwerte und Verlaufs-Trends auf einen Blick'
                : 'All completed rounds, accuracy rates, personal bests, and score trends at a glance'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onLaunch('game-hub')}
            className="text-xs font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer whitespace-nowrap"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{language === 'de' ? 'Alle Spiele öffnen' : 'Open Game Hub'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/[0.08] text-[11px] text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-3 font-semibold">
                  {language === 'de' ? 'Trainingsformat' : 'Training Mode'}
                </th>
                <th className="py-2.5 px-3 font-semibold text-right">
                  {language === 'de' ? 'Runden' : 'Sessions'}
                </th>
                <th className="py-2.5 px-3 font-semibold text-right">
                  {language === 'de' ? 'Trefferquote' : 'Accuracy'}
                </th>
                <th className="py-2.5 px-3 font-semibold text-right">
                  {language === 'de' ? 'Bestwert' : 'Best'}
                </th>
                <th className="py-2.5 px-3 font-semibold hidden sm:table-cell">
                  {language === 'de' ? 'Trend' : 'Trend'}
                </th>
                <th className="py-2.5 pl-3 font-semibold text-right">
                  {language === 'de' ? 'Start' : 'Play'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.05]">
              {minigames.map((g) => (
                <tr
                  key={g.gameId}
                  className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-3 pr-3 font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                    {language === 'de' ? g.title.de : g.title.en}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                    {g.sessions}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums">
                    {g.accuracyPct !== null ? (
                      <span
                        className={
                          g.accuracyPct >= 75
                            ? 'font-bold text-emerald-600 dark:text-emerald-400'
                            : g.accuracyPct >= 50
                              ? 'font-semibold text-slate-800 dark:text-slate-200'
                              : 'font-semibold text-amber-600 dark:text-amber-400'
                        }
                      >
                        {g.accuracyPct}%
                      </span>
                    ) : (
                      <span className="text-slate-400 dark:text-slate-500">–</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-800 dark:text-slate-200 whitespace-nowrap">
                    {g.bestScore > 0 ? (
                      <>
                        {g.bestScore}{' '}
                        <span className="text-slate-500 dark:text-slate-400">
                          {language === 'de' ? g.bestUnit.de : g.bestUnit.en}
                        </span>
                      </>
                    ) : (
                      <span className="text-slate-400 dark:text-slate-500">–</span>
                    )}
                  </td>
                  <td className="py-3 px-3 hidden sm:table-cell whitespace-nowrap">
                    {renderTrend(g.trend)}
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <button
                      type="button"
                      onClick={() => onLaunch(g.targetView)}
                      className="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-3 h-3" />
                      <span>{language === 'de' ? 'Üben' : 'Play'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Classroom 14 Subjects Breakdown */}
      <section className="surface-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de'
                ? 'Unterrichts-Fortschritt nach Fach (14 Fächer)'
                : 'Classroom Progress by Subject (14 Subjects)'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
              {completedLessonsCount}/{totalLessons}{' '}
              {language === 'de' ? 'Lektionen abgeschlossen' : 'lessons completed'} ({lessonsPct}%)
            </p>
          </div>
          <button
            type="button"
            onClick={() => onLaunch('lessons')}
            className="text-xs font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer whitespace-nowrap"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{language === 'de' ? 'Zum Unterricht' : 'Open Classroom'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {subjectProgress.map((sp) => {
            const meta = CLASSROOM_SUBJECTS.find((s) => s.id === sp.subjectId);
            const iconMeta = getSubjectIcon(sp.subjectId);
            const Icon = iconMeta.icon;
            const done = sp.completed === sp.total && sp.total > 0;

            return (
              <div
                key={sp.subjectId}
                className="surface-inset rounded-2xl p-3.5 flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${iconMeta.badgeClass}`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                        {meta ? (language === 'de' ? meta.label.de : meta.label.en) : sp.subjectId}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                        {sp.completed}/{sp.total} · {sp.percent}%
                        {sp.avgCheckPct !== null ? ` · Ø ${sp.avgCheckPct}%` : ''}
                      </div>
                    </div>
                  </div>
                  {done && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="flex-1 h-1.5 rounded-full bg-slate-200/80 dark:bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-[width] duration-300"
                      style={{
                        width: `${sp.percent}%`,
                        backgroundColor: done ? '#10B981' : 'var(--accent-primary)',
                      }}
                    />
                  </div>
                  {sp.nextLessonId && (
                    <button
                      type="button"
                      onClick={() => onLaunch('lessons', { lessonId: sp.nextLessonId! })}
                      className="text-[11px] font-semibold hover:underline cursor-pointer shrink-0 whitespace-nowrap"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {done
                        ? language === 'de'
                          ? 'Wiederholen'
                          : 'Review'
                        : language === 'de'
                          ? 'Weiter'
                          : 'Continue'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Capstone Project, Fachgespräch & Practice Case Studies */}
      <section className="surface-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de'
                ? '50-%-Abschlussprojekt, Fachgespräch & Fallstudien'
                : '50% Capstone Project, Oral Defense & Case Studies'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onLaunch('project-studio')}
            className="text-xs font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer whitespace-nowrap"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{language === 'de' ? 'Projekt-Studio öffnen' : 'Open Project Studio'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="surface-inset rounded-2xl p-4 space-y-1.5">
            <div className="text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'IHK-Projekt-Checkliste' : 'IHK Project Checklist'}
            </div>
            <div className="font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
              {checklistDone}/{checklistVals.length}
            </div>
            <p className="text-[11.5px] text-slate-600 dark:text-slate-400">
              {state.projectPlan.title
                ? state.projectPlan.title
                : language === 'de'
                  ? 'Projektthema noch im Projekt-Studio festlegen'
                  : 'Define your project topic inside Project Studio'}
            </p>
          </div>

          <div className="surface-inset rounded-2xl p-4 space-y-1.5">
            <div className="text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Fachgespräch-Sicherheit' : 'Oral Defense Confidence'}
            </div>
            <div className="font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
              {fgSolid}{' '}
              <span className="text-xs font-normal text-emerald-600 dark:text-emerald-400">
                {language === 'de' ? 'sicher' : 'solid'}
              </span>
            </div>
            <p className="text-[11.5px] text-slate-600 dark:text-slate-400 font-mono tabular-nums">
              {fgRatings.length} {language === 'de' ? 'bewertet' : 'rated'} · {fgReview}{' '}
              {language === 'de' ? 'in Wiederholung' : 'reviewing'}
            </p>
          </div>

          <div className="surface-inset rounded-2xl p-4 space-y-1.5">
            <div className="text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Praxis-Fallstudien' : 'Hands-On Case Studies'}
            </div>
            <div className="font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
              {passedCases}{' '}
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'bestanden' : 'passed'}
              </span>
            </div>
            <p className="text-[11.5px] text-slate-600 dark:text-slate-400">
              {caseEntries.length > 0
                ? language === 'de'
                  ? `${caseEntries.length} Fallstudie(n) bisher trainiert`
                  : `${caseEntries.length} case study(s) attempted so far`
                : language === 'de'
                  ? 'Im Rechen- & Praxis-Lab warten praxisnahe IHK-Szenarien'
                  : 'Authentic IHK scenarios await in the Calc & Practice Lab'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
