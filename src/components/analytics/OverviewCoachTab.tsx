import { ArrowRight, Brain, CheckCircle2, Clock, Sparkles, TrendingUp } from 'lucide-react';
import type { AppView, Language } from '../../types/core';
import type {
  CoachInsight,
  IhkForecastSummary,
  TimeframeAnalytics,
} from '../../engine/analyticsEngine';
import type { DailyStudyPlan } from '../../engine/masteryEngine';
import type { GameLaunchConfig } from '../../store/useGameStore';
import { DailyActivityBarChart, IhkGradeGauge } from './AnalyticsCharts';

interface OverviewCoachTabProps {
  language: Language;
  forecast: IhkForecastSummary;
  coachInsights: CoachInsight[];
  dailyPlan: DailyStudyPlan;
  timeframeStats: TimeframeAnalytics;
  onLaunch: (view: AppView, config?: GameLaunchConfig) => void;
  onSwitchTab: (tab: 'overview' | 'ihk' | 'practice' | 'memory' | 'rhythm') => void;
}

export function OverviewCoachTab({
  language,
  forecast,
  coachInsights,
  dailyPlan,
  timeframeStats,
  onLaunch,
  onSwitchTab,
}: OverviewCoachTabProps) {
  const confidenceText =
    forecast.confidence === 'high'
      ? language === 'de'
        ? 'Hohe Datenbasis'
        : 'High confidence'
      : forecast.confidence === 'medium'
        ? language === 'de'
          ? 'Mittlere Datenbasis'
          : 'Medium confidence'
        : language === 'de'
          ? 'Erste Orientierung'
          : 'Initial estimate';

  const toneAccent = (tone: CoachInsight['tone']) => {
    switch (tone) {
      case 'celebrate':
        return 'text-emerald-600 dark:text-emerald-400';
      case 'growth':
        return 'text-amber-600 dark:text-amber-400';
      case 'focus':
        return 'text-sky-600 dark:text-sky-400';
      default:
        return 'text-violet-600 dark:text-violet-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Row 1: IHK Forecast Hero + Daily Study Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-7 surface-card rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'IHK AO 2020 Prognose' : 'IHK AO 2020 Forecast'} · {confidenceText}
              </div>
              <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-50 mt-0.5">
                {language === 'de' ? 'Dein aktueller Prüfungsstand' : 'Your Current Exam Standing'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSwitchTab('ihk')}
              className="text-xs font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer whitespace-nowrap"
              style={{ color: 'var(--accent-primary)' }}
            >
              <span>{language === 'de' ? 'Alle 5 IHK-Bereiche' : 'All 5 IHK areas'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <IhkGradeGauge forecast={forecast} language={language} />
            </div>

            <div className="sm:col-span-7 space-y-3">
              {forecast.areas.map((area) => (
                <div key={area.sectionId} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {language === 'de' ? area.label.de : area.label.en}
                    </span>
                    <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
                      {area.points} {language === 'de' ? 'Pkt.' : 'pts'} · {area.weightPct}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-200/80 dark:bg-white/[0.07] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-[width] duration-400"
                      style={{
                        width: `${Math.max(4, area.points)}%`,
                        backgroundColor:
                          area.points >= 81
                            ? '#10B981'
                            : area.points >= 50
                              ? 'var(--accent-primary)'
                              : '#F59E0B',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-600 dark:text-slate-400">
              {forecast.nextGradeTargetLabel
                ? language === 'de'
                  ? `Nächster Meilenstein: +${forecast.pointsToNextGrade} Pkt. bis ${forecast.nextGradeTargetLabel.de}`
                  : `Next milestone: +${forecast.pointsToNextGrade} pts to ${forecast.nextGradeTargetLabel.en}`
                : language === 'de'
                  ? 'Spitzenniveau erreicht — halte deinen Rhythmus entspannt bei!'
                  : 'Top tier reached — keep your calm rhythm going!'}
            </span>
            <button
              type="button"
              onClick={() => onLaunch('game-exam-simulator')}
              className="btn-accent px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>{language === 'de' ? 'Prüfung simulieren' : 'Run Mock Exam'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Daily Study Plan (1-click launchable) */}
        <section className="lg:col-span-5 surface-card rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'Machbare Etappen' : 'Manageable Steps'}
              </div>
              <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-50 mt-0.5">
                {language === 'de' ? 'Dein Fokus-Plan heute' : 'Your Focus Plan Today'}
              </h3>
            </div>
            <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />~{dailyPlan.totalMinutes} min
            </span>
          </div>

          <div className="divide-y divide-slate-200/80 dark:divide-white/[0.06] flex-1">
            {dailyPlan.items.map((item) => (
              <div
                key={item.id}
                className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {language === 'de' ? item.title.de : item.title.en}
                  </div>
                  <p className="text-[11.5px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {language === 'de' ? item.detail.de : item.detail.en}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onLaunch(item.targetView, item.launchConfig)}
                  className="btn-secondary px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <span className="font-mono tabular-nums">{item.minutes}m</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Row 2: Growth-Mindset Learning Psychology Coach */}
      <section className="surface-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de'
                ? 'Lernpsychologische Auswertung · Wachstums-Fokus'
                : 'Learning Psychology Insights · Growth Mindset'}
            </div>
            <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-50 mt-0.5">
              {language === 'de' ? 'Dein persönlicher Lerncoach' : 'Your Personal Study Coach'}
            </h3>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
            <Brain className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <span>
              {language === 'de'
                ? '100 % aus deinen echten Lernwerten berechnet'
                : '100% derived from your real study metrics'}
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {coachInsights.map((insight) => (
            <article
              key={insight.id}
              className="surface-inset rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5"
            >
              <div className="space-y-1.5">
                <div
                  className={`text-[11px] font-bold inline-flex items-center gap-1.5 ${toneAccent(insight.tone)}`}
                >
                  {insight.tone === 'celebrate' ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : insight.tone === 'growth' ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>{language === 'de' ? insight.category.de : insight.category.en}</span>
                </div>
                <h4 className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-50 leading-snug">
                  {language === 'de' ? insight.title.de : insight.title.en}
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {language === 'de' ? insight.observation.de : insight.observation.en}
                </p>
                <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {language === 'de' ? insight.whyItHelps.de : insight.whyItHelps.en}
                </p>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onLaunch(insight.targetView, insight.launchConfig)}
                  className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <span>{language === 'de' ? insight.ctaLabel.de : insight.ctaLabel.en}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Row 3: Quick Activity Momentum Preview */}
      <section className="surface-card rounded-2xl p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de' ? 'Aktivität im gewählten Zeitraum' : 'Activity in Selected Period'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
              {timeframeStats.activeDays}/{timeframeStats.totalDaysInWindow}{' '}
              {language === 'de' ? 'aktive Tage' : 'active days'} · {timeframeStats.consistencyPct}%{' '}
              {language === 'de' ? 'Konstanz' : 'consistency'} · +{timeframeStats.xpEarned.toLocaleString()} XP
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSwitchTab('rhythm')}
            className="text-xs font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer whitespace-nowrap"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{language === 'de' ? 'Zeit & Rhythmus öffnen' : 'Open Time & Rhythm'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <DailyActivityBarChart
          series={timeframeStats.dailySeries}
          metric={timeframeStats.studyMinutes > 0 ? 'minutes' : 'activity'}
          language={language}
        />
      </section>
    </div>
  );
}
