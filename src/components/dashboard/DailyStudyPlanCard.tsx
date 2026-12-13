import { ArrowRight, Check, Flame, Sparkles } from 'lucide-react';
import type {
  AppView,
  DailyMission,
  LocalizedText,
  StudyTrack,
} from '../../types/core';
import type { GameLaunchConfig } from '../../store/useGameStore';
import type { DailyStudyPlan } from '../../engine/masteryEngine';

interface DailyStudyPlanCardProps {
  language: 'de' | 'en';
  activeTrack: StudyTrack;
  dailyPlan: DailyStudyPlan;
  missionsDate: string;
  missions: DailyMission[];
  labels: {
    dailyMissions: string;
    claimed: string;
    claimReward: string;
  };
  localize: (text: LocalizedText) => string;
  onLaunchGame: (view: AppView, config?: GameLaunchConfig) => void;
  onClaimMission: (missionId: string) => void;
}

export function DailyStudyPlanCard({
  language,
  activeTrack,
  dailyPlan,
  missionsDate,
  missions,
  labels,
  localize,
  onLaunchGame,
  onClaimMission,
}: DailyStudyPlanCardProps) {
  return (
    <>
      {/* Smart Daily Study Plan + Weekly Boss CTA */}
      <section className="surface-card rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
              {language === 'de' ? 'Dein entspannter Tages-Lernplan' : 'Your Adaptive Daily Study Plan'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              {language === 'de'
                ? `~${dailyPlan.totalMinutes} Min. · Lernkarten fällig: ${dailyPlan.dueSm2Count} · Lücken: ${dailyPlan.leechCount}`
                : `~${dailyPlan.totalMinutes} min · SM-2 Due: ${dailyPlan.dueSm2Count} · Gaps: ${dailyPlan.leechCount}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onLaunchGame('game-weekly-boss')}
            className="btn-secondary px-3.5 py-2 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-500/35 hover:bg-amber-50 dark:hover:bg-amber-500/10 cursor-pointer"
          >
            <Flame className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
            <span>{language === 'de' ? 'Wochen-Boss (15 Min.)' : 'Weekly Boss (15m)'}</span>
          </button>
        </div>

        <div className="divide-y divide-slate-200/80 dark:divide-white/[0.07]">
          {dailyPlan.items.map((item) => (
            <div
              key={item.id}
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2 text-xs sm:text-[13.5px] font-bold text-slate-900 dark:text-slate-100">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      item.priority === 'high'
                        ? 'text-rose-600 dark:text-rose-400'
                        : item.priority === 'medium'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {item.minutes}m
                  </span>
                  <span className="truncate">{localize(item.title)}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{localize(item.detail)}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onLaunchGame(item.targetView, {
                    ...item.launchConfig,
                    examTrack: activeTrack,
                  })
                }
                className="btn-secondary px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{language === 'de' ? 'Starten' : 'Start'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Missions */}
      <section className="surface-card rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
            {labels.dailyMissions}
          </h2>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            {missionsDate}
          </span>
        </div>

        <div className="divide-y divide-slate-200/80 dark:divide-white/[0.07]">
          {missions.map((mission) => {
            const pct = Math.min(100, Math.round((mission.progress / mission.target) * 100));
            const canClaim = mission.progress >= mission.target && !mission.claimed;
            return (
              <div key={mission.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="text-[13.5px] font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                    {localize(mission.title)}
                  </div>
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0 tabular-nums">
                    {/* Coins (TC) paused for now: +{mission.rewardCredits} TC · */}
                    +{mission.rewardXp} XP
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-slate-200/90 dark:bg-white/[0.09] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-[width] duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: mission.claimed ? '#16A34A' : 'var(--accent-primary)',
                      }}
                    />
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums w-9 text-right">
                    {mission.progress}/{mission.target}
                  </span>
                  {mission.claimed ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                      <Check className="w-3.5 h-3.5" />
                      {labels.claimed}
                    </span>
                  ) : canClaim ? (
                    <button
                      type="button"
                      onClick={() => onClaimMission(mission.id)}
                      className="px-3 py-1 rounded-xl text-[11px] font-bold bg-emerald-600 text-white hover:bg-emerald-500 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer shadow-xs"
                    >
                      <Sparkles className="w-3 h-3" />
                      {labels.claimReward}
                    </button>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
