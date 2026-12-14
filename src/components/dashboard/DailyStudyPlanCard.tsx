import { Check, ChevronRight, Flame, Sparkles } from 'lucide-react';
import type {
  AppView,
  DailyMission,
  LocalizedText,
  StudyTrack,
} from '../../types/core';
import type { GameLaunchConfig } from '../../store/useGameStore';
import type { DailyStudyPlan } from '../../engine/masteryEngine';
import { StudioSectionHeading } from '../shared/StudioPrimitives';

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
      {/* Adaptive Daily Study Plan */}
      <section className="space-y-3">
        <StudioSectionHeading
          title={language === 'de' ? 'Tages-Lernplan' : 'Daily Study Plan'}
          meta={`~${dailyPlan.totalMinutes} min · ${dailyPlan.dueSm2Count} ${language === 'de' ? 'fällig' : 'due'}`}
          action={
            <button
              type="button"
              onClick={() => onLaunchGame('game-weekly-boss')}
              className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{language === 'de' ? 'Wochen-Boss' : 'Weekly Boss'}</span>
            </button>
          }
        />

        <div className="studio-list">
          {dailyPlan.items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                onLaunchGame(item.targetView, {
                  ...item.launchConfig,
                  examTrack: activeTrack,
                })
              }
              className="studio-row group w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`font-mono text-xs font-semibold tabular-nums w-9 shrink-0 ${
                    item.priority === 'high'
                      ? 'text-rose-600 dark:text-rose-400'
                      : item.priority === 'medium'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {item.minutes}m
                </span>
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold text-slate-900 dark:text-slate-50 group-hover:text-[color:var(--accent-primary)] transition-colors truncate">
                    {localize(item.title)}
                  </div>
                  <div className="text-[12.5px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {localize(item.detail)}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          ))}
        </div>
      </section>

      {/* Daily Missions */}
      <section className="space-y-3">
        <StudioSectionHeading title={labels.dailyMissions} meta={missionsDate} />

        <div className="studio-list">
          {missions.map((mission) => {
            const pct = Math.min(100, Math.round((mission.progress / mission.target) * 100));
            const canClaim = mission.progress >= mission.target && !mission.claimed;
            return (
              <div key={mission.id} className="studio-row-static px-4 sm:px-5 py-3.5 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[13.5px] font-medium text-slate-800 dark:text-slate-100 truncate">
                    {localize(mission.title)}
                  </div>
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0 tabular-nums">
                    +{mission.rewardXp} XP
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-slate-200/85 dark:bg-white/[0.08] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-[width] duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: mission.claimed ? '#16A34A' : 'var(--accent-primary)',
                      }}
                    />
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums w-9 text-right">
                    {mission.progress}/{mission.target}
                  </span>
                  {mission.claimed ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                      <Check className="w-3.5 h-3.5" />
                      {labels.claimed}
                    </span>
                  ) : canClaim ? (
                    <button
                      type="button"
                      onClick={() => onClaimMission(mission.id)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-600 text-white hover:bg-emerald-500 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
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
