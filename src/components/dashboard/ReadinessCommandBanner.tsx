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

  return (
    <section className="surface-card rounded-3xl p-6">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
        {/* Left: Overall Readiness Ring */}
        <div className="xl:col-span-4 flex items-center gap-5">
          <ProgressRing
            percentage={readiness}
            size={112}
            strokeWidth={9}
            color={ringColor}
            sublabel={activeTrack === 'ALL' ? 'FISI' : activeTrack}
          />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {labels.trackLabel}
            </div>
            <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-slate-50 mt-0.5">
              {labels.readinessScore}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {totalQuestions} {labels.questionsCount} · {totalFlashcards}{' '}
              {language === 'de' ? 'Karten' : 'Cards'} · {totalIncidents} Tickets
            </p>
          </div>
        </div>

        {/* Center: AP1 vs AP2 Track Split */}
        <div className="xl:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 xl:border-x xl:border-slate-200/80 dark:xl:border-white/[0.07] xl:px-6">
          {[
            {
              track: 'AP1' as const,
              badge: 'IHK AP1 · 20 %',
              subtitle: language === 'de' ? 'IT-Arbeitsplatz' : 'IT Workstation',
              stats: ap1Stats,
              drillLabel: labels.drillAp1,
              activeCls:
                'bg-emerald-50/90 dark:bg-emerald-500/[0.09] border-emerald-300 dark:border-emerald-500/40',
              textCls: 'text-emerald-700 dark:text-emerald-400',
              hoverCls: 'hover:text-emerald-800 dark:hover:text-emerald-300',
              barCls: 'bg-emerald-500 dark:bg-emerald-400',
            },
            {
              track: 'AP2' as const,
              badge: 'IHK AP2 · 80 %',
              subtitle: language === 'de' ? 'Systemintegration' : 'Systems & WiSo',
              stats: ap2Stats,
              drillLabel: labels.drillAp2,
              activeCls:
                'bg-sky-50/90 dark:bg-sky-500/[0.09] border-sky-300 dark:border-sky-500/40',
              textCls: 'text-sky-700 dark:text-sky-400',
              hoverCls: 'hover:text-sky-800 dark:hover:text-sky-300',
              barCls: 'bg-sky-500 dark:bg-sky-400',
            },
          ].map((item) => (
            <div
              key={item.track}
              className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between ${
                activeTrack === item.track
                  ? item.activeCls
                  : 'surface-inset hover:border-slate-300 dark:hover:border-white/[0.14]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSetStudyTrack(activeTrack === item.track ? 'ALL' : item.track)}
                  className="text-left group min-w-0 cursor-pointer"
                >
                  <div className={`text-[11px] font-bold whitespace-nowrap ${item.textCls}`}>
                    {item.badge}
                  </div>
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5 group-hover:text-slate-950 dark:group-hover:text-white whitespace-nowrap truncate">
                    {item.subtitle}
                  </div>
                </button>
                <span className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
                  {item.stats.readinessPct}%
                </span>
              </div>
              <div className="mt-2.5">
                <div className="h-2 bg-slate-200/90 dark:bg-white/[0.09] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-[width] duration-400 ${item.barCls}`}
                    style={{ width: `${item.stats.readinessPct}%` }}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  <span className="font-mono">
                    {item.stats.uniqueAnswered}/{item.stats.totalQuestions}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onLaunchGame('game-rapid-quiz', { moduleId: 'MIXED', examTrack: item.track })
                    }
                    className={`${item.textCls} ${item.hoverCls} font-semibold whitespace-nowrap cursor-pointer`}
                  >
                    {item.drillLabel} →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Primary Daily Mix CTA + Quiet Exam Countdown */}
        <div className="xl:col-span-3 space-y-3">
          <button
            type="button"
            onClick={() =>
              onLaunchGame('game-rapid-quiz', { moduleId: 'MIXED', examTrack: activeTrack })
            }
            className="btn-accent w-full py-3.5 px-4 rounded-2xl text-sm flex items-center justify-between whitespace-nowrap cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{labels.dailyMix}</span>
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <div className="flex items-center justify-between gap-2 px-1 text-xs">
            <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 min-w-0">
              <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
              {daysUntilExam !== null ? (
                <span className="truncate tabular-nums">
                  <strong className="font-display font-extrabold text-slate-900 dark:text-slate-100">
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
              className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {labels.setExamDate}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
