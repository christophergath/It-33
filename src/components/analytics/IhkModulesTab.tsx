import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Play,
  Target,
} from 'lucide-react';
import type { AppView, ExamAttemptRecord, Language, PersistedState, StudyTrack } from '../../types/core';
import type { ModuleId } from '../../types/curriculum';
import { MODULES } from '../../data/modules';
import type { IhkForecastSummary } from '../../engine/analyticsEngine';
import { getExamSectionLabel } from '../../engine/analyticsEngine';
import type { ConceptWeakness, ModuleMasteryMetrics } from '../../engine/masteryEngine';
import type { GameLaunchConfig } from '../../store/useGameStore';
import { RadarChart } from '../shared/RadarChart';
import { ExamTrendChart, IhkGradeGauge } from './AnalyticsCharts';

interface IhkModulesTabProps {
  language: Language;
  activeTrack: StudyTrack;
  forecast: IhkForecastSummary;
  examHistory: ExamAttemptRecord[];
  moduleMetrics: ModuleMasteryMetrics[];
  moduleStats: PersistedState['moduleStats'];
  conceptWeaknesses: ConceptWeakness[];
  onLaunch: (view: AppView, config?: GameLaunchConfig) => void;
}

type ModuleSortMode = 'order' | 'growth' | 'pace';

export function IhkModulesTab({
  language,
  activeTrack,
  forecast,
  examHistory,
  moduleMetrics,
  moduleStats,
  conceptWeaknesses,
  onLaunch,
}: IhkModulesTabProps) {
  const [sortMode, setSortMode] = useState<ModuleSortMode>('order');
  const [expandedModId, setExpandedModId] = useState<ModuleId | null>(null);

  const sortedModules = useMemo(() => {
    const items = MODULES.map((mod) => {
      const metric = moduleMetrics.find((m) => m.moduleId === mod.id)!;
      const raw = moduleStats[mod.id];
      return { mod, metric, avgMs: raw?.avgResponseTimeMs ?? 0 };
    });

    if (sortMode === 'growth') {
      return [...items].sort((a, b) => a.metric.masteryPct - b.metric.masteryPct);
    }
    if (sortMode === 'pace') {
      return [...items].sort((a, b) => {
        if (a.avgMs === 0 && b.avgMs === 0) return 0;
        if (a.avgMs === 0) return 1;
        if (b.avgMs === 0) return -1;
        return b.avgMs - a.avgMs;
      });
    }
    return items;
  }, [moduleMetrics, moduleStats, sortMode]);

  const radarData = useMemo(
    () =>
      MODULES.map((m) => {
        const stat = moduleMetrics.find((x) => x.moduleId === m.id);
        return {
          code: m.code,
          label: language === 'de' ? m.shortName.de : m.shortName.en,
          value: stat?.masteryPct ?? 0,
        };
      }),
    [language, moduleMetrics]
  );

  return (
    <div className="space-y-6">
      {/* Row 1: Official IHK AO 2020 Forecast + Exam History Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-6 surface-card rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'de'
                  ? 'Offizieller 100-Punkte-Schlüssel · AO 2020'
                  : 'Official 100-Point Scale · AO 2020'}
              </div>
              <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-50 mt-0.5">
                {language === 'de' ? 'IHK-Notenprognose im Detail' : 'Detailed IHK Grade Forecast'}
              </h3>
            </div>
            <IhkGradeGauge forecast={forecast} language={language} />
          </div>

          <div className="divide-y divide-slate-200/80 dark:divide-white/[0.06]">
            {forecast.areas.map((area) => {
              const gradeStr =
                language === 'de'
                  ? area.grade.toFixed(1).replace('.', ',')
                  : area.grade.toFixed(1);
              return (
                <div
                  key={area.sectionId}
                  className="py-2.5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {language === 'de' ? area.label.de : area.label.en}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {language === 'de' ? 'Gewichtung' : 'Weight'} {area.weightPct}% ·{' '}
                      {area.source === 'exam'
                        ? language === 'de'
                          ? 'Aus Prüfungssimulation'
                          : 'From mock exam'
                        : language === 'de'
                          ? 'Aus Modul-Stand geschätzt'
                          : 'Estimated from mastery'}
                      {area.isSperrfach
                        ? language === 'de'
                          ? ' · Sperrfach (≥ 50 Pkt.)'
                          : ' · Mandatory pass (≥ 50 pts)'
                        : ''}
                    </div>
                  </div>
                  <div className="text-right font-mono tabular-nums shrink-0">
                    <div
                      className={`font-bold ${
                        area.points >= 81
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : area.points >= 50
                            ? 'text-slate-900 dark:text-slate-100'
                            : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {area.points} {language === 'de' ? 'Pkt.' : 'pts'}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {language === 'de' ? `Note ${gradeStr}` : `Grade ${gradeStr}`}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {forecast.reasons.length > 0 && (
            <div className="surface-inset rounded-xl p-3.5 text-xs text-slate-700 dark:text-slate-300 space-y-1">
              <div className="font-bold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {language === 'de'
                    ? 'Worauf du für das sichere Bestehen achten solltest:'
                    : 'Key items to secure a confident pass:'}
                </span>
              </div>
              {forecast.reasons.map((r, i) => (
                <p key={i} className="text-[11.5px] leading-relaxed pl-5">
                  {language === 'de' ? r.de : r.en}
                </p>
              ))}
            </div>
          )}
        </section>

        {/* Exam History Trend & Recent Attempts */}
        <section className="lg:col-span-6 surface-card rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'Prüfungssimulator-Historie' : 'Exam Simulator History'} ·{' '}
                <span className="font-mono tabular-nums">{examHistory.length}</span>{' '}
                {language === 'de' ? 'Abschlüsse' : 'completed'}
              </div>
              <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-50 mt-0.5">
                {language === 'de' ? 'Dein Prüfungsverlauf' : 'Your Exam Trajectory'}
              </h3>
            </div>
            {forecast.examTrendDelta !== null && (
              <span
                className={`font-mono text-xs font-bold tabular-nums ${
                  forecast.examTrendDelta >= 0
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {forecast.examTrendDelta >= 0 ? '+' : ''}
                {forecast.examTrendDelta} {language === 'de' ? 'Pkt. Trend' : 'pts trend'}
              </span>
            )}
          </div>

          {examHistory.length === 0 ? (
            <div className="surface-inset rounded-2xl p-6 text-center space-y-3 my-auto">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {language === 'de'
                  ? 'Noch keine Prüfungssimulation im Verlauf'
                  : 'No mock exams recorded yet'}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                {language === 'de'
                  ? 'Starte einen entspannten AP1- oder AP2-Check — ab dem ersten Durchlauf zeichnet sich hier deine echte Entwicklungskurve ab.'
                  : 'Complete a relaxed AP1 or AP2 check — your real score trajectory appears here starting with your very first run.'}
              </p>
              <button
                type="button"
                onClick={() => onLaunch('game-exam-simulator')}
                className="btn-accent px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{language === 'de' ? 'Erste Simulation starten' : 'Start First Mock Exam'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              <ExamTrendChart history={examHistory} language={language} />

              <div className="divide-y divide-slate-200/80 dark:divide-white/[0.06] text-xs">
                {[...examHistory]
                  .reverse()
                  .slice(0, 4)
                  .map((attempt) => (
                    <div
                      key={attempt.id}
                      className="py-2 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0 truncate">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {language === 'de'
                            ? getExamSectionLabel(attempt.sectionId).de
                            : getExamSectionLabel(attempt.sectionId).en}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400 font-mono ml-2">
                          {attempt.date}
                        </span>
                      </div>
                      <div className="font-mono tabular-nums flex items-center gap-3 shrink-0">
                        <span className="text-slate-500 dark:text-slate-400">
                          {attempt.correctCount}/{attempt.questionsCount}
                        </span>
                        <span
                          className={`font-bold ${
                            attempt.passed
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {attempt.scorePct} {language === 'de' ? 'Pkt.' : 'pts'} ·{' '}
                          {language === 'de'
                            ? `Note ${attempt.grade.toFixed(1).replace('.', ',')}`
                            : `Gr. ${attempt.grade.toFixed(1)}`}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Row 2: Sortable Expandable Module Mastery + Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 surface-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
                {language === 'de' ? 'Modul-Meisterschaft (M1–M8)' : 'Module Mastery (M1–M8)'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {activeTrack === 'ALL' ? 'AP1 & AP2' : `IHK ${activeTrack}`} ·{' '}
                {language === 'de'
                  ? '60 % Genauigkeit + 40 % Themenabdeckung'
                  : '60% accuracy + 40% syllabus coverage'}
              </p>
            </div>

            <div className="segmented-rail inline-flex items-center gap-1 p-1 rounded-xl text-[11px]">
              {(
                [
                  { id: 'order', de: 'M1–M8', en: 'M1–M8' },
                  { id: 'growth', de: 'Potenzial', en: 'Potential' },
                  { id: 'pace', de: 'Tempo', en: 'Pace' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortMode(opt.id)}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    sortMode === opt.id
                      ? 'segmented-btn-active'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {language === 'de' ? opt.de : opt.en}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-200/80 dark:divide-white/[0.06]">
            {sortedModules.map(({ mod, metric, avgMs }) => {
              const isOpen = expandedModId === mod.id;
              const paceStr =
                avgMs > 0 ? `${(avgMs / 1000).toFixed(1)}s` : '–';

              return (
                <div key={mod.id} className="py-3 first:pt-1 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setExpandedModId(isOpen ? null : mod.id)}
                    className="w-full text-left space-y-1.5 cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-900 dark:text-slate-100 truncate flex items-center gap-2">
                        <span
                          className="font-mono font-bold"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          {mod.code}
                        </span>
                        <span className="truncate">
                          {language === 'de' ? mod.name.de : mod.name.en}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-2 font-mono text-slate-600 dark:text-slate-400 tabular-nums shrink-0">
                        <span className="font-bold text-slate-900 dark:text-slate-100">
                          {metric.masteryPct}%
                        </span>
                        <span className="hidden sm:inline text-[11px]">
                          {metric.correct}/{metric.answered}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                        )}
                      </span>
                    </div>

                    <div className="h-2 bg-slate-200/70 dark:bg-white/[0.07] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-[width] duration-300"
                        style={{
                          width: `${metric.masteryPct}%`,
                          backgroundColor:
                            metric.masteryPct >= 75
                              ? '#10B981'
                              : metric.masteryPct >= 40
                                ? 'var(--accent-primary)'
                                : '#F59E0B',
                        }}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-white/[0.05] flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600 dark:text-slate-400 font-mono tabular-nums text-[11.5px]">
                        <span>
                          {language === 'de' ? 'Trefferquote' : 'Accuracy'}: {metric.accuracyPct}%
                        </span>
                        <span>
                          {language === 'de' ? 'Abdeckung' : 'Coverage'}: {metric.coveragePct}%
                        </span>
                        <span>
                          {language === 'de' ? 'Ø Tempo' : 'Avg Pace'}: {paceStr}
                        </span>
                        <span>
                          {language === 'de' ? 'Theorie/Rechnen' : 'Theory/Calc'}: {metric.theoryCount}/
                          {metric.calcCount}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onLaunch('game-rapid-quiz', { moduleId: mod.id, examTrack: activeTrack })
                        }
                        className="btn-secondary px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <Play className="w-3 h-3" />
                        <span>{language === 'de' ? 'Modul trainieren' : 'Drill Module'}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Column: Competency Radar + Concept Growth Potential */}
        <div className="lg:col-span-5 space-y-6">
          <section className="surface-card rounded-2xl p-6">
            <h3 className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100 mb-2">
              {language === 'de' ? 'Kompetenz-Profil (M1–M8)' : 'Competency Profile (M1–M8)'}
            </h3>
            <RadarChart data={radarData} size={250} />
          </section>

          <section className="surface-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <h3 className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {language === 'de'
                    ? 'Themen mit Wachstumspotenzial'
                    : 'Topics with Growth Potential'}
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {conceptWeaknesses.length}
              </span>
            </div>

            {conceptWeaknesses.length === 0 ? (
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'de'
                  ? 'Sobald du einige Fragen beantwortet hast, zeigen wir dir hier konkrete Einzelthemen (z. B. VLSM, SPF, SQL, DSGVO) samt direktem Sprung in die passende Lektion.'
                  : 'Once you answer a few questions, specific topics (like VLSM, SPF, SQL, GDPR) appear here with direct lesson links.'}
              </p>
            ) : (
              <div className="divide-y divide-slate-200/80 dark:divide-white/[0.06]">
                {conceptWeaknesses.map((cw) => (
                  <div
                    key={cw.tag}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 uppercase">
                          {cw.tag}
                        </span>
                        <span
                          className={`font-mono font-bold tabular-nums ${
                            cw.accuracyPct >= 75
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : cw.accuracyPct >= 50
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {cw.accuracyPct}% ({cw.correct}/{cw.answered})
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-200/60 dark:bg-white/[0.07] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${cw.accuracyPct}%`,
                            backgroundColor:
                              cw.accuracyPct >= 75
                                ? '#10B981'
                                : cw.accuracyPct >= 50
                                  ? '#F59E0B'
                                  : '#FB7185',
                          }}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onLaunch('lessons', { lessonId: cw.recommendedLessonId })
                      }
                      className="btn-secondary px-2.5 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>{language === 'de' ? 'Lektion' : 'Lesson'}</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
