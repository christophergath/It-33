import { Flame } from 'lucide-react';
import type { LocalizedText } from '../../types/core';
import type { getRankForXp } from '../../config/ranks';
import { StudyBuddyMascot } from '../shared/StudyBuddyMascot';

type RankInfo = ReturnType<typeof getRankForXp>;

interface DayActivity {
  key: string;
  active: boolean;
  count: number;
}

interface HeroStatsDeckProps {
  greeting: {
    badgeText: string;
    headline: string;
    encouragement: string;
  };
  language: 'de' | 'en';
  rank: RankInfo;
  nextRank: RankInfo | null;
  xp: number;
  xpPercent: number;
  xpRemaining: number;
  streakDays: number;
  last7Days: DayActivity[];
  localize: (text: LocalizedText) => string;
}

export function HeroStatsDeck({
  greeting,
  language,
  rank,
  nextRank,
  xp,
  xpPercent,
  xpRemaining,
  streakDays,
  last7Days,
  localize,
}: HeroStatsDeckProps) {
  const activeDaysCount = last7Days.filter((d) => d.active).length;

  return (
    <section
      data-testid="greeting-hero"
      className="pb-7 border-b border-slate-200/80 dark:border-white/[0.07]"
    >
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 xl:gap-10">
        {/* Left: Open Editorial Welcome + Mascot */}
        <div className="flex items-start gap-4 min-w-0">
          <StudyBuddyMascot
            mood={streakDays >= 3 ? 'proud' : 'happy'}
            size={56}
            className="hidden sm:inline-flex mt-0.5 shrink-0"
          />
          <div className="space-y-1.5 min-w-0">
            <div
              className="text-xs font-semibold tracking-wide"
              style={{ color: 'var(--accent-primary)' }}
            >
              {greeting.badgeText}
            </div>
            <h1
              data-testid="greeting-headline"
              className="font-display text-2xl sm:text-[30px] font-bold text-slate-900 dark:text-slate-50 tracking-tight"
            >
              {greeting.headline}
            </h1>
            <p className="text-[14.5px] text-slate-500 dark:text-slate-400 max-w-[58ch] leading-relaxed line-clamp-2">
              {greeting.encouragement}
            </p>
          </div>
        </div>

        {/* Right: Single-Elevation Inline Metrics (no nested boxes) */}
        <div className="flex flex-wrap sm:flex-nowrap items-stretch gap-6 sm:gap-8 shrink-0">
          {/* Level & XP */}
          <div
            data-testid="hero-stat-xp"
            className="min-w-[176px] flex flex-col justify-between gap-2"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Level {rank.level} · {localize(rank.title)}
              </span>
              <span
                className="font-mono text-xs font-semibold tabular-nums"
                style={{ color: 'var(--accent-primary)' }}
              >
                {xpPercent}%
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums leading-none">
                {xp.toLocaleString()}
              </span>
              <span className="font-mono text-xs text-slate-400 dark:text-slate-500">XP</span>
            </div>
            <div className="space-y-1">
              <div
                className="h-1.5 w-full rounded-full bg-slate-200/90 dark:bg-white/[0.09] overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full transition-[width] duration-500"
                  style={{
                    width: `${Math.max(4, xpPercent)}%`,
                    backgroundColor: 'var(--accent-primary)',
                  }}
                />
              </div>
              <div className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums truncate">
                {nextRank
                  ? language === 'de'
                    ? `Noch ${xpRemaining.toLocaleString()} XP bis Lv. ${nextRank.level}`
                    : `${xpRemaining.toLocaleString()} XP to Lv. ${nextRank.level}`
                  : language === 'de'
                    ? 'Höchstes Level erreicht'
                    : 'Max level reached'}
              </div>
            </div>
          </div>

          <span
            className="hidden sm:block w-px bg-slate-200/85 dark:bg-white/[0.08] self-stretch"
            aria-hidden="true"
          />

          {/* Daily Streak */}
          <div
            data-testid="hero-stat-streak"
            className="min-w-[144px] flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>{language === 'de' ? 'Tages-Serie' : 'Daily Streak'}</span>
              <span className="font-mono text-[11px] tabular-nums text-amber-600 dark:text-amber-400">
                {activeDaysCount}/7
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame
                className={`w-4 h-4 shrink-0 ${
                  streakDays > 0
                    ? 'text-amber-500 dark:text-amber-400'
                    : 'text-slate-300 dark:text-slate-600'
                }`}
              />
              <span className="font-display text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums leading-none">
                {streakDays}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {streakDays === 1
                  ? language === 'de'
                    ? 'Tag'
                    : 'day'
                  : language === 'de'
                    ? 'Tage'
                    : 'days'}
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1 pt-1" aria-hidden="true">
              {last7Days.map((day) => (
                <span
                  key={day.key}
                  className={`h-1.5 rounded-full transition-colors ${
                    day.active
                      ? 'bg-amber-400 dark:bg-amber-400'
                      : 'bg-slate-200 dark:bg-white/[0.1]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
