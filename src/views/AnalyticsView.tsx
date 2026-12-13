import { useMemo, useState } from 'react';
import {
  Activity,
  Brain,
  Clock,
  Gamepad2,
  GraduationCap,
  Printer,
  Sparkles,
} from 'lucide-react';
import type { AnalyticsTimeframe } from '../types/core';
import { ALL_QUESTIONS } from '../data/allQuestions';
import { CLASSROOM_LESSONS } from '../data/classroomLessons';
import {
  computeAllModuleMastery,
  computeConceptWeaknesses,
  generateDailyStudyPlan,
} from '../engine/masteryEngine';
import {
  computeClassroomSubjectProgress,
  computeIhkForecast,
  computeMemoryHealth,
  computeMinigameOverview,
  computeTimeframeAnalytics,
  formatDurationCompact,
  generatePsychologyCoach,
} from '../engine/analyticsEngine';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { OverviewCoachTab } from '../components/analytics/OverviewCoachTab';
import { IhkModulesTab } from '../components/analytics/IhkModulesTab';
import { GamesLessonsTab } from '../components/analytics/GamesLessonsTab';
import { MemoryVaultTab, TimeRhythmTab } from '../components/analytics/MemoryRhythmTabs';
import { AnalyticsPrintReport } from '../components/analytics/AnalyticsPrintReport';

type AnalyticsTabId = 'overview' | 'ihk' | 'practice' | 'memory' | 'rhythm';

export function AnalyticsView() {
  const { state, launchGame } = useGameStore();
  const { t, language } = useTranslation();

  const [timeframe, setTimeframe] = useState<AnalyticsTimeframe>('30d');
  const [activeTab, setActiveTab] = useState<AnalyticsTabId>('overview');

  const activeTrack = state.settings.studyTrack;

  const moduleMetrics = useMemo(
    () => computeAllModuleMastery(state.moduleStats, ALL_QUESTIONS, activeTrack),
    [activeTrack, state.moduleStats]
  );

  const conceptWeaknesses = useMemo(
    () => computeConceptWeaknesses(state.conceptStats, ALL_QUESTIONS).slice(0, 8),
    [state.conceptStats]
  );

  const dailyPlan = useMemo(
    () => generateDailyStudyPlan(state, ALL_QUESTIONS),
    [state]
  );

  const timeframeStats = useMemo(
    () => computeTimeframeAnalytics(state, timeframe),
    [state, timeframe]
  );

  const ihkForecast = useMemo(
    () => computeIhkForecast(state, ALL_QUESTIONS),
    [state]
  );

  const memoryHealth = useMemo(() => computeMemoryHealth(state), [state]);

  const subjectProgress = useMemo(
    () => computeClassroomSubjectProgress(state, CLASSROOM_LESSONS),
    [state]
  );

  const minigames = useMemo(() => computeMinigameOverview(state), [state]);

  const coachInsights = useMemo(
    () =>
      generatePsychologyCoach(
        state,
        ihkForecast,
        memoryHealth,
        timeframeStats,
        moduleMetrics,
        conceptWeaknesses
      ),
    [state, ihkForecast, memoryHealth, timeframeStats, moduleMetrics, conceptWeaknesses]
  );

  const gradeFormatted =
    language === 'de'
      ? ihkForecast.grade.toFixed(1).replace('.', ',')
      : ihkForecast.grade.toFixed(1);

  const timeframeLabel =
    timeframe === '7d'
      ? language === 'de'
        ? 'Letzte 7 Tage'
        : 'Last 7 days'
      : timeframe === '30d'
        ? language === 'de'
          ? 'Letzte 30 Tage'
          : 'Last 30 days'
        : language === 'de'
          ? 'Gesamtzeitraum'
          : 'All time';

  const tabs: Array<{
    id: AnalyticsTabId;
    label: string;
    icon: typeof Sparkles;
  }> = [
    {
      id: 'overview',
      label: language === 'de' ? 'Überblick & Coach' : 'Overview & Coach',
      icon: Sparkles,
    },
    {
      id: 'ihk',
      label: language === 'de' ? 'IHK & Module' : 'IHK & Modules',
      icon: GraduationCap,
    },
    {
      id: 'practice',
      label: language === 'de' ? 'Spiele & Unterricht' : 'Games & Classroom',
      icon: Gamepad2,
    },
    {
      id: 'memory',
      label: language === 'de' ? 'Gedächtnis & Fehler' : 'Memory & Mistakes',
      icon: Brain,
    },
    {
      id: 'rhythm',
      label: language === 'de' ? 'Zeit & Rhythmus' : 'Time & Rhythm',
      icon: Clock,
    },
  ];

  return (
    <div className="space-y-6 printable-report">
      {/* Complete A4 Print / PDF Report (always includes all 5 sections) */}
      <AnalyticsPrintReport
        language={language}
        state={state}
        forecast={ihkForecast}
        memory={memoryHealth}
        timeframeStats={timeframeStats}
        moduleMetrics={moduleMetrics}
        minigames={minigames}
      />

      {/* Interactive Screen Studio */}
      <div className="space-y-6 print:hidden">
        {/* Top Header: Title + Timeframe Switcher + Print/PDF CTA */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h2
              className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50"
              style={{ textWrap: 'balance' }}
            >
              {t('analyticsTitle')}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {language === 'de'
                ? 'Deine echte Lernentwicklung, IHK-Notenprognose, Gedächtnis-Status & persönlicher Coach'
                : 'Your real study progress, IHK grade forecast, memory health & personal study coach'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label={language === 'de' ? 'Zeitraum wählen' : 'Select timeframe'}
              className="segmented-rail inline-flex items-center gap-1 p-1 rounded-xl text-xs"
            >
              {(
                [
                  { id: '7d', de: '7T', en: '7D' },
                  { id: '30d', de: '30T', en: '30D' },
                  { id: 'all', de: 'Gesamt', en: 'All' },
                ] as const
              ).map((tf) => (
                <button
                  key={tf.id}
                  type="button"
                  onClick={() => setTimeframe(tf.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    timeframe === tf.id
                      ? 'segmented-btn-active'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {language === 'de' ? tf.de : tf.en}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
              <span>
                {language === 'de' ? 'IHK-Bericht drucken / PDF' : 'Print / PDF Report'}
              </span>
            </button>
          </div>
        </div>

        {/* Compact 4-KPI Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="surface-card rounded-2xl p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'IHK-Notenprognose' : 'IHK Grade Forecast'}
            </div>
            <div
              className={`mt-1.5 font-display text-2xl font-extrabold tabular-nums ${
                ihkForecast.weightedPoints >= 81
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : ihkForecast.weightedPoints >= 50
                    ? 'text-slate-900 dark:text-slate-50'
                    : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {language === 'de' ? `Note ${gradeFormatted}` : `Grade ${gradeFormatted}`}
            </div>
            <div className="mt-1 text-[11.5px] font-mono text-slate-500 dark:text-slate-400 tabular-nums truncate">
              {ihkForecast.weightedPoints}/100 {language === 'de' ? 'Pkt.' : 'pts'} ·{' '}
              {language === 'de' ? ihkForecast.gradeLabel.de : ihkForecast.gradeLabel.en}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Aktive Lernzeit' : 'Active Study Time'}
            </div>
            <div
              className="mt-1.5 font-display text-2xl font-extrabold tabular-nums"
              style={{ color: 'var(--accent-primary)' }}
            >
              {formatDurationCompact(timeframeStats.studySeconds, language)}
            </div>
            <div className="mt-1 text-[11.5px] font-mono text-slate-500 dark:text-slate-400 tabular-nums truncate">
              {timeframeLabel} · {timeframeStats.activeDays}/{timeframeStats.totalDaysInWindow}{' '}
              {language === 'de' ? 'Tage' : 'days'}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {t('overallAccuracy')}
            </div>
            <div className="mt-1.5 font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums">
              {timeframeStats.accuracyPct}%
            </div>
            <div className="mt-1 text-[11.5px] font-mono text-slate-500 dark:text-slate-400 tabular-nums truncate">
              {timeframeStats.questionsAnswered.toLocaleString()}{' '}
              {language === 'de' ? 'Aufgaben' : 'items'} · +{timeframeStats.xpEarned.toLocaleString()} XP
            </div>
          </div>

          <div className="surface-card rounded-2xl p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Gedächtnis & Serie' : 'Memory & Streak'}
            </div>
            <div className="mt-1.5 font-display text-2xl font-extrabold text-amber-600 dark:text-amber-400 tabular-nums">
              {state.profile.streakDays}d{' '}
              <span className="text-base font-bold text-emerald-600 dark:text-emerald-400">
                · {memoryHealth.retentionScorePct}%
              </span>
            </div>
            <div className="mt-1 text-[11.5px] font-mono text-slate-500 dark:text-slate-400 tabular-nums truncate">
              {memoryHealth.masteredCount} {language === 'de' ? 'sicher' : 'mastered'} ·{' '}
              {memoryHealth.dueTodayCount} {language === 'de' ? 'fällig' : 'due'}
            </div>
          </div>
        </div>

        {/* 5 Thematic Tabs */}
        <div className="overflow-x-auto pb-1 -mx-1 px-1">
          <div
            role="tablist"
            aria-label={language === 'de' ? 'Analyse-Bereiche' : 'Analytics sections'}
            className="segmented-rail inline-flex items-center gap-1 p-1 rounded-2xl min-w-max"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'segmented-btn-active'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Panel */}
        <div role="tabpanel">
          {activeTab === 'overview' && (
            <OverviewCoachTab
              language={language}
              forecast={ihkForecast}
              coachInsights={coachInsights}
              dailyPlan={dailyPlan}
              timeframeStats={timeframeStats}
              onLaunch={launchGame}
              onSwitchTab={setActiveTab}
            />
          )}

          {activeTab === 'ihk' && (
            <IhkModulesTab
              language={language}
              activeTrack={activeTrack}
              forecast={ihkForecast}
              examHistory={state.examHistory}
              moduleMetrics={moduleMetrics}
              moduleStats={state.moduleStats}
              conceptWeaknesses={conceptWeaknesses}
              onLaunch={launchGame}
            />
          )}

          {activeTab === 'practice' && (
            <GamesLessonsTab
              language={language}
              state={state}
              minigames={minigames}
              subjectProgress={subjectProgress}
              onLaunch={launchGame}
            />
          )}

          {activeTab === 'memory' && (
            <MemoryVaultTab
              language={language}
              memory={memoryHealth}
              onLaunch={launchGame}
            />
          )}

          {activeTab === 'rhythm' && (
            <TimeRhythmTab
              language={language}
              stats={timeframeStats}
              lessLabel={t('less')}
              moreLabel={t('more')}
            />
          )}
        </div>

        {/* Quiet Data Integrity Footnote (no fake telemetry) */}
        <div className="flex items-center justify-between gap-3 pt-2 text-[11.5px] text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 shrink-0" />
            <span>
              {language === 'de'
                ? 'Alle Auswertungen werden zu 100 % lokal auf deinem Gerät aus deinen echten Lernaktivitäten berechnet.'
                : 'All analytics are calculated 100% locally on your device from your real study activity.'}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
