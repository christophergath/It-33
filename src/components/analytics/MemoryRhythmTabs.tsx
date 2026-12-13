import { useState } from 'react';
import {
  ArrowRight,
  Brain,
  Calendar,
  Clock,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import type { AppView, Language } from '../../types/core';
import type { MemoryHealthSummary, TimeframeAnalytics } from '../../engine/analyticsEngine';
import { formatDurationCompact } from '../../engine/analyticsEngine';
import type { GameLaunchConfig } from '../../store/useGameStore';
import {
  DailyActivityBarChart,
  MemoryMaturityBar,
  ThemedActivityHeatmap,
} from './AnalyticsCharts';

interface MemoryVaultTabProps {
  language: Language;
  memory: MemoryHealthSummary;
  onLaunch: (view: AppView, config?: GameLaunchConfig) => void;
}

export function MemoryVaultTab({ language, memory, onLaunch }: MemoryVaultTabProps) {
  const maxUpcoming = Math.max(1, ...memory.upcomingDue7Days.map((d) => d.count));

  return (
    <div className="space-y-6">
      {/* Row 1: SM-2 Long-Term Memory Maturity */}
      <section className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              SuperMemo-2 Spaced Repetition · {memory.totalCards}{' '}
              {language === 'de' ? 'Karten im System' : 'cards tracked'}
            </div>
            <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-50 mt-0.5">
              {language === 'de' ? 'Dein Langzeit-Gedächtnisstatus' : 'Your Long-Term Memory Health'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onLaunch('game-flashcard-forge')}
            className="btn-accent px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <span>
              {memory.dueTodayCount > 0
                ? language === 'de'
                  ? `${memory.dueTodayCount} fällige Karten üben`
                  : `Review ${memory.dueTodayCount} Due Cards`
                : language === 'de'
                  ? 'Karteikarten öffnen'
                  : 'Open Flashcards'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <MemoryMaturityBar memory={memory} language={language} />

        <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.07] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <div className="text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Gedächtnis-Stabilität' : 'Retention Stability'}
            </div>
            <div className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">
              {memory.retentionScorePct}%
            </div>
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Heute fällig' : 'Due Today'}
            </div>
            <div className="font-mono text-lg font-bold text-slate-900 dark:text-slate-50 tabular-nums mt-0.5">
              {memory.dueTodayCount}
            </div>
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Ø Leichtigkeit (EF)' : 'Avg Ease Factor'}
            </div>
            <div className="font-mono text-lg font-bold text-slate-900 dark:text-slate-50 tabular-nums mt-0.5">
              {memory.avgEaseFactor.toFixed(2)}
            </div>
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Hartnäckige Karten' : 'Tricky Cards'}
            </div>
            <div className="font-mono text-lg font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">
              {memory.leechCount}
            </div>
          </div>
        </div>
      </section>

      {/* Row 2: 7-Day Due Forecast + Mistake Vault Recovery & Confidence Calibration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-6 surface-card rounded-2xl p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de' ? '7-Tage-Wiederholungs-Vorschau' : '7-Day Review Forecast'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {language === 'de'
                ? 'So viele Karten erreichen an den kommenden Tagen ihr ideales Wiederholungsfenster'
                : 'Cards hitting their optimal spaced-repetition recall window over the next 7 days'}
            </p>
          </div>

          <div className="h-32 flex items-end gap-2.5 pt-2">
            {memory.upcomingDue7Days.map((day) => {
              const pct = day.count > 0 ? Math.max(12, Math.round((day.count / maxUpcoming) * 100)) : 5;
              const label =
                day.dayOffset === 0
                  ? language === 'de'
                    ? 'Heute'
                    : 'Today'
                  : day.dayOffset === 1
                    ? language === 'de'
                      ? 'Morgen'
                      : 'Tmrw'
                    : `+${day.dayOffset}d`;
              return (
                <div key={day.date} className="flex-1 h-full flex flex-col justify-end items-center gap-1.5">
                  <span className="font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300 tabular-nums">
                    {day.count}
                  </span>
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-xl transition-all"
                      style={{
                        height: `${pct}%`,
                        backgroundColor:
                          day.dayOffset === 0 && day.count > 0
                            ? 'var(--accent-primary)'
                            : day.count > 0
                              ? 'color-mix(in srgb, var(--accent-primary) 55%, transparent)'
                              : 'rgba(148, 163, 184, 0.2)',
                      }}
                    />
                  </div>
                  <span className="text-[10.5px] font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-6 surface-card rounded-2xl p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
                {language === 'de'
                  ? 'Fehler-Erholung & Selbsteinschätzung'
                  : 'Mistake Recovery & Self-Calibration'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {language === 'de'
                  ? 'Jeder behobene Fehler zählt doppelt für dein Prüfungsgedächtnis'
                  : 'Every cleared mistake builds stronger long-term exam recall'}
              </p>
            </div>
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="surface-inset rounded-xl p-3">
              <div className="text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'Gemeistert' : 'Cleared'}
              </div>
              <div className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">
                {memory.mistakesResolved}
              </div>
            </div>
            <div className="surface-inset rounded-xl p-3">
              <div className="text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'Aktuell offen' : 'Active'}
              </div>
              <div className="font-mono text-lg font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">
                {memory.activeMistakes}
              </div>
            </div>
            <div className="surface-inset rounded-xl p-3">
              <div className="text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'Erholungsquote' : 'Recovery'}
              </div>
              <div className="font-mono text-lg font-bold text-slate-900 dark:text-slate-50 tabular-nums mt-0.5">
                {memory.recoveryRatePct}%
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.07] space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                <span>
                  {language === 'de' ? 'Bauchgefühl-Kalibrierung' : 'Confidence Calibration'}
                </span>
              </span>
              <span className="font-mono font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {memory.confidenceStats.calibrationPct !== null
                  ? `${memory.confidenceStats.calibrationPct}%`
                  : language === 'de'
                    ? 'Noch im Aufbau'
                    : 'Building data'}
              </span>
            </div>
            <p className="text-[11.5px] text-slate-600 dark:text-slate-400 leading-relaxed">
              {memory.confidenceStats.lowCorrect > 0 || memory.confidenceStats.highWrong > 0
                ? language === 'de'
                  ? `Unsicher getippt & trotzdem richtig: ${memory.confidenceStats.lowCorrect}× · Sicher getippt & Überraschung (Aha-Effekt): ${memory.confidenceStats.highWrong}×.`
                  : `Unsure yet right: ${memory.confidenceStats.lowCorrect}× · High-confidence surprises (Hypercorrection): ${memory.confidenceStats.highWrong}×.`
                : language === 'de'
                  ? 'Nutze im Schnellquiz den Sicher/Unsicher-Schalter — so erkennst du, wo dein Gefühl schon super passt.'
                  : 'Use the Sure/Unsure toggle in Rapid Quiz to discover how accurately your intuition matches reality.'}
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onLaunch('mistake-vault')}
                className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{language === 'de' ? 'Fehler-Tresor öffnen' : 'Open Mistake Vault'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

interface TimeRhythmTabProps {
  language: Language;
  stats: TimeframeAnalytics;
  lessLabel: string;
  moreLabel: string;
}

export function TimeRhythmTab({ language, stats, lessLabel, moreLabel }: TimeRhythmTabProps) {
  const [barMetric, setBarMetric] = useState<'minutes' | 'activity'>('minutes');
  const maxWeekday = Math.max(1, ...stats.weekdays.map((w) => w.activityCount + w.studyMinutes));
  const maxSlot = Math.max(
    1,
    ...stats.timeOfDay.map((s) => s.studyMinutes * 2 + s.questionsAnswered)
  );

  return (
    <div className="space-y-6">
      {/* Row 1: Daily Active Study Minutes / Actions Chart */}
      <section className="surface-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de'
                ? 'Aktive Lernzeit & Tagesverlauf'
                : 'Active Study Time & Daily Rhythm'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
              {formatDurationCompact(stats.studySeconds, language)}{' '}
              {language === 'de' ? 'gesamt' : 'total'} · Ø {stats.avgMinutesPerActiveDay}{' '}
              {language === 'de' ? 'Min./aktivem Tag' : 'min/active day'} · {stats.activeDays}/
              {stats.totalDaysInWindow} {language === 'de' ? 'Tage aktiv' : 'active days'}
            </p>
          </div>

          <div className="segmented-rail inline-flex items-center gap-1 p-1 rounded-xl text-[11px]">
            <button
              type="button"
              onClick={() => setBarMetric('minutes')}
              className={`px-3 py-1 rounded-lg font-semibold cursor-pointer whitespace-nowrap ${
                barMetric === 'minutes'
                  ? 'segmented-btn-active'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {language === 'de' ? 'Lernminuten' : 'Study Minutes'}
            </button>
            <button
              type="button"
              onClick={() => setBarMetric('activity')}
              className={`px-3 py-1 rounded-lg font-semibold cursor-pointer whitespace-nowrap ${
                barMetric === 'activity'
                  ? 'segmented-btn-active'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {language === 'de' ? 'Lern-Aktionen' : 'Study Actions'}
            </button>
          </div>
        </div>

        <DailyActivityBarChart series={stats.dailySeries} metric={barMetric} language={language} />

        <p className="text-[11.5px] text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>
            {language === 'de'
              ? 'Die Lernzeit zählt automatisch nur, solange du aktiv in Unterricht, Spielen, Labs oder Prüfungen arbeitest — Pausen im Hintergrund werden ausgefiltert.'
              : 'Study time automatically counts only active focus in lessons, games, labs, or exams — idle background tabs are excluded.'}
          </span>
        </p>
      </section>

      {/* Row 2: Time of Day Golden Window + Weekday Pattern */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-6 surface-card rounded-2xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
                {language === 'de' ? 'Beste Tageszeit' : 'Peak Time of Day'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {stats.bestTimeOfDay
                  ? language === 'de'
                    ? `Dein stärkstes Fenster: ${stats.bestTimeOfDay.label.de} (${stats.bestTimeOfDay.hoursRange} Uhr)`
                    : `Your peak window: ${stats.bestTimeOfDay.label.en} (${stats.bestTimeOfDay.hoursRange})`
                  : language === 'de'
                    ? 'Wird automatisch aus deinen Tages-Sitzungen ermittelt'
                    : 'Automatically discovered from your daily sessions'}
              </p>
            </div>
            <Sun className="w-4 h-4 text-amber-500 shrink-0" />
          </div>

          <div className="space-y-3">
            {stats.timeOfDay.map((slot) => {
              const weight = slot.studyMinutes * 2 + slot.questionsAnswered;
              const pct = weight > 0 ? Math.max(8, Math.round((weight / maxSlot) * 100)) : 0;
              const isBest = stats.bestTimeOfDay?.slot === slot.slot;
              return (
                <div key={slot.slot} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5">
                      <span>{language === 'de' ? slot.label.de : slot.label.en}</span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        ({slot.hoursRange})
                      </span>
                      {isBest && (
                        <Sparkles
                          className="w-3.5 h-3.5"
                          style={{ color: 'var(--accent-primary)' }}
                        />
                      )}
                    </span>
                    <span className="font-mono text-[11.5px] text-slate-600 dark:text-slate-400 tabular-nums">
                      {slot.studyMinutes}m
                      {slot.questionsAnswered > 0 ? ` · ${slot.accuracyPct}% (${slot.questionsAnswered})` : ''}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200/70 dark:bg-white/[0.07] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-[width] duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: isBest
                          ? 'var(--accent-primary)'
                          : 'color-mix(in srgb, var(--accent-primary) 55%, transparent)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-6 surface-card rounded-2xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
                {language === 'de' ? 'Wochentags-Rhythmus' : 'Weekday Rhythm'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {stats.bestWeekday
                  ? language === 'de'
                    ? `Aktivster Wochentag: ${stats.bestWeekday.label.de}`
                    : `Most active weekday: ${stats.bestWeekday.label.en}`
                  : language === 'de'
                    ? 'Zeigt dir, an welchen Wochentagen du am liebsten lernst'
                    : 'Shows which days of the week you study most consistently'}
              </p>
            </div>
            <Calendar className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
          </div>

          <div className="h-36 flex items-end gap-2.5 pt-2">
            {stats.weekdays.map((wd) => {
              const score = wd.activityCount + wd.studyMinutes;
              const pct = score > 0 ? Math.max(12, Math.round((score / maxWeekday) * 100)) : 5;
              const isBest = stats.bestWeekday?.dayIndex === wd.dayIndex;
              return (
                <div
                  key={wd.dayIndex}
                  className="flex-1 h-full flex flex-col justify-end items-center gap-1.5"
                >
                  <span className="font-mono text-[10.5px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {wd.studyMinutes > 0 ? `${wd.studyMinutes}m` : wd.activityCount > 0 ? wd.activityCount : ''}
                  </span>
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-xl transition-all"
                      style={{
                        height: `${pct}%`,
                        backgroundColor: isBest
                          ? 'var(--accent-primary)'
                          : score > 0
                            ? 'color-mix(in srgb, var(--accent-primary) 55%, transparent)'
                            : 'rgba(148, 163, 184, 0.2)',
                      }}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-semibold ${
                      isBest
                        ? 'text-slate-900 dark:text-slate-50'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {language === 'de' ? wd.label.de : wd.label.en}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Row 3: Dual-Theme Adaptive Activity Heatmap */}
      <section className="surface-card rounded-2xl p-6 space-y-3">
        <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50">
          {language === 'de' ? 'Aktivitäts-Kalender (Heatmap)' : 'Activity Calendar (Heatmap)'}
        </h3>
        <ThemedActivityHeatmap
          days={stats.heatmapDays}
          language={language}
          lessLabel={lessLabel}
          moreLabel={moreLabel}
        />
      </section>
    </div>
  );
}
