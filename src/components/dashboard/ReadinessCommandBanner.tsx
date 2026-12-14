import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import type { AppView, StudyTrack } from '../../types/core';
import type { GameLaunchConfig } from '../../store/useGameStore';
import { ProgressRing } from '../shared/ProgressRing';

interface TrackStats {
  readinessPct: number;
  uniqueAnswered: number;
  totalQuestions: number;
}

interface ReadinessCommandBannerProps {
  language: 'de' | 'en';
  activeTrack: StudyTrack;
  readiness: number;
  ap1Stats: TrackStats;
  ap2Stats: TrackStats;
  totalQuestions: number;
  totalFlashcards: number;
  totalIncidents: number;
  daysUntilExam: number | null;
  labels: {
    trackLabel: string;
    readinessScore: string;
    questionsCount: string;
    drillAp1: string;
    drillAp2: string;
    dailyMix: string;
    daysRemaining: string;
    noExamDate: string;
    setExamDate: string;
  };
  onSetStudyTrack: (track: StudyTrack) => void;
  onLaunchGame: (view: AppView, config?: GameLaunchConfig) => void;
  onNavigate: (view: AppView) => void;
}

export function ReadinessCommandBanner({
  language,
  activeTrack,
  readiness,
  ap1Stats,
  ap2Stats,
  totalQuestions,
  totalFlashcards,
  totalIncidents,
  daysUntilExam,
  labels,
  onSetStudyTrack,
  onLaunchGame,
  onNavigate,
}: ReadinessCommandBannerProps) {
  const ringColor = activeTrack === 'AP1' ? '#16A34A' : 'var(--accent-primary)';

  const tracks = [
    {
      track: 'AP1' as const,
      badge: 'IHK AP1 · 20 %',
      subtitle: language === 'de' ? 'IT-Arbeitsplatz' : 'IT Workstation',
      stats: ap1Stats,
      drillLabel: labels.drillAp1,
      textCls: 'text-emerald-700 dark:text-emerald-400',
      barCls: 'bg-emerald-500 dark:bg-emerald-400',
    },
    {
      track: 'AP2' as const,
      badge: 'IHK AP2 · 80 %',
      subtitle: language === 'de' ? 'Systemintegration' : 'Systems & WiSo',
      stats: ap2Stats,
      drillLabel: labels.drillAp2,
      textCls: 'text-sky-700 dark:text-sky-400',
      barCls: 'bg-sky-500 dark:bg-sky-400',
    },
  ];

  return (
    <section className="surface-card rounded-2xl p-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-center">
        {/* Left: Readiness Ring */}
        <div className="xl:col-span-4 flex items-center gap-5">
          <ProgressRing
            percentage={readiness}
            size={96}
            strokeWidth={7}
            color={ringColor}
            sublabel={activeTrack === 'ALL' ? 'FISI' : activeTrack}
          />
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {labels.trackLabel}
            </div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 mt-0.5">
              {labels.readinessScore}
            </h2>
            <p className="font-mono text-[11.5px] text-slate-400 dark:text-slate-500 mt-1 tabular-nums">
              {totalQuestions} {labels.questionsCount} · {totalFlashcards}{' '}
              {language === 'de' ? 'Karten' : 'Cards'} · {totalIncidents} Tickets
            </p>
          </div>
        </div>

        {/* Center: Clean Hairline AP1 / AP2 Split (zero nested cards) */}
        <div className="xl:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 xl:border-x xl:border-slate-200/80 dark:xl:border-white/[0.07] xl:px-7">
          {tracks.map((item) => {
            const isSelected = activeTrack === item.track;
            return (
              <div
                key={item.track}
                className={`flex flex-col justify-between gap-2.5 transition-opacity ${
                  activeTrack !== 'ALL' && !isSelected ? 'opacity-55 hover:opacity-100' : ''
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSetStudyTrack(isSelected ? 'ALL' : item.track)}
                    className="text-left group min-w-0 cursor-pointer"
                  >
                    <div className={`text-[11px] font-semibold whitespace-nowrap ${item.textCls}`}>
                      {item.badge}
                    </div>
                    <div className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100 mt-0.5 truncate">
                      {item.subtitle}
                    </div>
                  </button>
                  <span className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 tabular-nums shrink-0">
                    {item.stats.readinessPct}%
                  </span>
                </div>

                <div className="h-1.5 bg-slate-200/85 dark:bg-white/[0.08] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-[width] duration-400 ${item.barCls}`}
                    style={{ width: `${item.stats.readinessPct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11.5px] text-slate-400 dark:text-slate-500 tabular-nums">
                  <span className="font-mono">
                    {item.stats.uniqueAnswered}/{item.stats.totalQuestions}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onLaunchGame('game-rapid-quiz', { moduleId: 'MIXED', examTrack: item.track })
                    }
                    className={`${item.textCls} font-semibold hover:underline whitespace-nowrap cursor-pointer`}
                  >
                    {item.drillLabel} →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Single Dominant Primary CTA + Quiet Countdown */}
        <div className="xl:col-span-3 space-y-3">
          <button
            type="button"
            onClick={() =>
              onLaunchGame('game-rapid-quiz', { moduleId: 'MIXED', examTrack: activeTrack })
            }
            className="btn-accent w-full py-3 px-4 rounded-xl text-sm flex items-center justify-between whitespace-nowrap cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{labels.dailyMix}</span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <div className="flex items-center justify-between gap-2 px-0.5 text-xs">
            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 min-w-0">
              <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
              {daysUntilExam !== null ? (
                <span className="truncate tabular-nums">
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    {daysUntilExam}
                  </strong>{' '}
                  {labels.daysRemaining}
                </span>
              ) : (
                <span className="truncate">{labels.noExamDate}</span>
              )}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {labels.setExamDate}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
