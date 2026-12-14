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
import { StudioPageHeader, StudioSegmentedTabs } from '../components/shared/StudioPrimitives';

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
      <div className="space-y-8 print:hidden">
        <StudioPageHeader
          title={t('analyticsTitle')}
          subtitle={
            language === 'de'
              ? 'Deine Lernentwicklung, IHK-Notenprognose und Gedächtnis-Status auf einen Blick.'
              : 'Your study progress, IHK grade forecast, and memory health at a glance.'
          }
          actions={
            <div className="flex flex-wrap items-center gap-2.5">
              <StudioSegmentedTabs
                ariaLabel={language === 'de' ? 'Zeitraum wählen' : 'Select timeframe'}
                value={timeframe}
                onChange={setTimeframe}
                items={[
                  { id: '7d', label: language === 'de' ? '7T' : '7D' },
                  { id: '30d', label: language === 'de' ? '30T' : '30D' },
                  { id: 'all', label: language === 'de' ? 'Gesamt' : 'All' },
                ]}
              />

              <button
                type="button"
                onClick={() => window.print()}
                className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Printer className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                <span>{language === 'de' ? 'PDF / Drucken' : 'Print / PDF'}</span>
              </button>
            </div>
          }
        />

        {/* Single-Elevation 4-KPI Hairline Strip */}
        <div className="surface-card rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-slate-200/80 dark:divide-white/[0.07] overflow-hidden">
          <div className="p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'IHK-Notenprognose' : 'IHK Grade Forecast'}
            </div>
            <div
              className={`mt-1.5 font-display text-2xl font-bold tabular-nums ${
                ihkForecast.weightedPoints >= 81
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : ihkForecast.weightedPoints >= 50
                    ? 'text-slate-900 dark:text-slate-50'
                    : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {language === 'de' ? `Note ${gradeFormatted}` : `Grade ${gradeFormatted}`}
            </div>
            <div className="mt-1 text-[11.5px] font-mono text-slate-400 dark:text-slate-500 tabular-nums truncate">
              {ihkForecast.weightedPoints}/100 {language === 'de' ? 'Pkt.' : 'pts'}
            </div>
          </div>

          <div className="p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Aktive Lernzeit' : 'Active Study Time'}
            </div>
            <div
              className="mt-1.5 font-display text-2xl font-bold tabular-nums"
              style={{ color: 'var(--accent-primary)' }}
            >
              {formatDurationCompact(timeframeStats.studySeconds, language)}
            </div>
            <div className="mt-1 text-[11.5px] font-mono text-slate-400 dark:text-slate-500 tabular-nums truncate">
              {timeframeLabel} · {timeframeStats.activeDays}/{timeframeStats.totalDaysInWindow}d
            </div>
          </div>

          <div className="p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {t('overallAccuracy')}
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
              {timeframeStats.accuracyPct}%
            </div>
            <div className="mt-1 text-[11.5px] font-mono text-slate-400 dark:text-slate-500 tabular-nums truncate">
              {timeframeStats.questionsAnswered.toLocaleString()}{' '}
              {language === 'de' ? 'Aufgaben' : 'items'} · +{timeframeStats.xpEarned.toLocaleString()} XP
            </div>
          </div>

          <div className="p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Gedächtnis & Serie' : 'Memory & Streak'}
            </div>
            <div className="mt-1.5 font-display text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
              {state.profile.streakDays}d{' '}
              <span className="text-base font-semibold text-emerald-600 dark:text-emerald-400">
                · {memoryHealth.retentionScorePct}%
              </span>
            </div>
            <div className="mt-1 text-[11.5px] font-mono text-slate-400 dark:text-slate-500 tabular-nums truncate">
              {memoryHealth.masteredCount} {language === 'de' ? 'sicher' : 'mastered'} ·{' '}
              {memoryHealth.dueTodayCount} {language === 'de' ? 'fällig' : 'due'}
            </div>
          </div>
        </div>

        {/* 5 Thematic Underline Tabs */}
        <StudioSegmentedTabs
          variant="underline"
          ariaLabel={language === 'de' ? 'Analyse-Bereiche' : 'Analytics sections'}
          value={activeTab}
          onChange={setActiveTab}
          items={tabs.map((tab) => ({ id: tab.id, label: tab.label }))}
        />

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
