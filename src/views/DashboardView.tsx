import { useMemo, useState } from 'react';
import { BookMarked } from 'lucide-react';
import { ALL_QUESTIONS, CORE_FLASHCARDS } from '../data/allQuestions';
import { CLI_INCIDENTS } from '../data/cliIncidents';
import { MICRO_LESSONS } from '../data/microLessons';
import { FACHGESPRAECH_CARDS } from '../data/projectStudioData';
import { MODULES } from '../data/modules';
import {
  computeAllModuleMastery,
  computeOverallReadiness,
  computeTrackReadiness,
  generateDailyStudyPlan,
} from '../engine/masteryEngine';
import { getPersonalizedGreeting } from '../engine/greetingEngine';
import { formatIsoDate, isCardDue } from '../engine/sm2Engine';
import { getNextRank, getRankForXp, getXpProgressInRank } from '../config/ranks';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { RadarChart } from '../components/shared/RadarChart';
import { MotionSection } from '../components/shared/MotionPrimitives';
import { HeroStatsDeck } from '../components/dashboard/HeroStatsDeck';
import { RoadmapStrip } from '../components/dashboard/RoadmapStrip';
import { ReadinessCommandBanner } from '../components/dashboard/ReadinessCommandBanner';
import { QuickLaunchGrid } from '../components/dashboard/QuickLaunchGrid';
import { DailyStudyPlanCard } from '../components/dashboard/DailyStudyPlanCard';

export function DashboardView() {
  const { state, setActiveView, setStudyTrack, launchGame, claimDailyMission } = useGameStore();
  const { t, l, language } = useTranslation();

  const [greetingVariant] = useState(() => Math.floor(Math.random() * 1000));

  const activeTrack = state.settings.studyTrack;

  const greeting = useMemo(
    () =>
      getPersonalizedGreeting({
        displayName: state.profile.displayName,
        language,
        streakDays: state.profile.streakDays,
        totalAnswered: state.profile.totalQuestionsAnswered,
        mistakeCount: state.mistakeVault.length,
        variantIndex: greetingVariant,
      }),
    [
      greetingVariant,
      language,
      state.mistakeVault.length,
      state.profile.displayName,
      state.profile.streakDays,
      state.profile.totalQuestionsAnswered,
    ]
  );

  const metrics = useMemo(
    () => computeAllModuleMastery(state.moduleStats, ALL_QUESTIONS, activeTrack),
    [activeTrack, state.moduleStats]
  );
  const readiness = useMemo(() => computeOverallReadiness(metrics), [metrics]);
  const ap1Stats = useMemo(
    () => computeTrackReadiness(state.moduleStats, ALL_QUESTIONS, 'AP1'),
    [state.moduleStats]
  );
  const ap2Stats = useMemo(
    () => computeTrackReadiness(state.moduleStats, ALL_QUESTIONS, 'AP2'),
    [state.moduleStats]
  );

  const dueCount = useMemo(
    () => Object.values(state.sm2Cards).filter((c) => isCardDue(c)).length,
    [state.sm2Cards]
  );
  const dailyPlan = useMemo(() => generateDailyStudyPlan(state, ALL_QUESTIONS), [state]);

  const rank = useMemo(() => getRankForXp(state.profile.xp), [state.profile.xp]);
  const nextRank = useMemo(() => getNextRank(state.profile.xp), [state.profile.xp]);
  const xpProgress = useMemo(() => getXpProgressInRank(state.profile.xp), [state.profile.xp]);
  const xpRemaining = nextRank ? Math.max(0, nextRank.minXp - state.profile.xp) : 0;

  const last7Days = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }, (_, idx) => {
      const d = new Date(today);
      d.setDate(today.getDate() - (6 - idx));
      const key = formatIsoDate(d);
      const count = state.activityHeatmap[key] ?? 0;
      return { key, active: count > 0, count };
    });
  }, [state.activityHeatmap]);

  const completedLessonsCount = useMemo(
    () => Object.values(state.completedLessons).filter((entry) => entry.completed).length,
    [state.completedLessons]
  );
  const confidentOralCount = useMemo(
    () => Object.values(state.fachgespraechRatings).filter((r) => r === 'solid').length,
    [state.fachgespraechRatings]
  );

  const radarData = useMemo(
    () =>
      MODULES.map((m) => ({
        code: m.code,
        label: l(m.shortName),
        value: metrics.find((x) => x.moduleId === m.id)?.masteryPct ?? 0,
      })),
    [l, metrics]
  );

  const trackLabel =
    activeTrack === 'AP1'
      ? t('trackAp1Full')
      : activeTrack === 'AP2'
        ? t('trackAp2Full')
        : t('trackAllFull');

  return (
    <div className="space-y-6">
      <MotionSection>
        <HeroStatsDeck
          greeting={greeting}
          language={language}
          rank={rank}
          nextRank={nextRank}
          xp={state.profile.xp}
          xpPercent={xpProgress.percent}
          xpRemaining={xpRemaining}
          streakDays={state.profile.streakDays}
          // Coins (TC) paused for now
          // credits={state.profile.credits}
          // creditMultiplier={rackStats.creditMultiplier}
          last7Days={last7Days}
          localize={l}
        />
      </MotionSection>

      <RoadmapStrip
        language={language}
        completedLessonsCount={completedLessonsCount}
        totalLessons={MICRO_LESSONS.length}
        totalQuestionsAnswered={state.profile.totalQuestionsAnswered}
        confidentOralCount={confidentOralCount}
        totalOralCards={FACHGESPRAECH_CARDS.length}
        lessonsLabel={t('navLessons')}
        gameHubLabel={t('navGameHub')}
        projectStudioLabel={t('navProjectStudio')}
        onNavigate={setActiveView}
      />

      <ReadinessCommandBanner
        language={language}
        activeTrack={activeTrack}
        readiness={readiness}
        ap1Stats={ap1Stats}
        ap2Stats={ap2Stats}
        totalQuestions={ALL_QUESTIONS.length}
        totalFlashcards={CORE_FLASHCARDS.length}
        totalIncidents={CLI_INCIDENTS.length}
        daysUntilExam={dailyPlan.daysUntilExam}
        labels={{
          trackLabel,
          readinessScore: t('readinessScore'),
          questionsCount: t('questionsCount'),
          drillAp1: t('drillAp1'),
          drillAp2: t('drillAp2'),
          dailyMix: t('dailyMix'),
          daysRemaining: t('daysRemaining'),
          noExamDate: t('noExamDate'),
          setExamDate: t('setExamDate'),
        }}
        onSetStudyTrack={setStudyTrack}
        onLaunchGame={launchGame}
        onNavigate={setActiveView}
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 space-y-6">
          <QuickLaunchGrid
            language={language}
            incidentCount={CLI_INCIDENTS.length}
            labels={{
              title: t('quickLaunch'),
              allModesLink: t('allModesLink'),
              paceRelaxed: t('paceRelaxed'),
              paceTimed: t('paceTimed'),
              taskTheoryShort: t('taskTheoryShort'),
              taskCalcShort: t('taskCalcShort'),
              modeIncidentTerminal: t('modeIncidentTerminal'),
              modeOsiPort: t('modeOsiPort'),
              modeExamSimulator: t('modeExamSimulator'),
              modeSubnetBlitz: t('modeSubnetBlitz'),
              modeRaidArchitect: t('modeRaidArchitect'),
              modeBinaryHex: t('modeBinaryHex'),
            }}
            onLaunchGame={launchGame}
            onOpenHub={() => setActiveView('game-hub')}
          />

          <DailyStudyPlanCard
            language={language}
            activeTrack={activeTrack}
            dailyPlan={dailyPlan}
            missionsDate={state.dailyMissions.date}
            missions={state.dailyMissions.missions}
            labels={{
              dailyMissions: t('dailyMissions'),
              claimed: t('claimed'),
              claimReward: t('claimReward'),
            }}
            localize={l}
            onLaunchGame={launchGame}
            onClaimMission={claimDailyMission}
          />
        </div>

        <div className="xl:col-span-5 space-y-6">
          <section className="surface-card rounded-3xl p-6 space-y-1">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {t('skillRadarTitle')}
              </h2>
              <button
                type="button"
                onClick={() => setActiveView('analytics')}
                className="text-xs font-semibold hover:underline whitespace-nowrap cursor-pointer"
                style={{ color: 'var(--accent-primary)' }}
              >
                {t('navAnalytics')} →
              </button>
            </div>
            <RadarChart data={radarData} size={264} />
          </section>

          <section className="surface-card rounded-3xl p-5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-medium">
                <BookMarked className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />
                <span>{t('dueReviews')}</span>
              </div>
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
                  {dueCount}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {t('cardsDueNow')}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => launchGame('game-flashcard-forge')}
              className="btn-secondary px-3.5 py-2 rounded-xl text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('startReview')}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
