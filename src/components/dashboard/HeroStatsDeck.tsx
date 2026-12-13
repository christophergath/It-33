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
  // Coins (TC) paused for now:
  // credits?: number;
  // creditMultiplier?: number;
  last7Days: DayActivity[];
  localize: (text: LocalizedText) => string;
}

function LevelCrestIcon({ level }: { level: number }) {
  const digits = String(level).length;
  const fontSize = digits >= 2 ? 19 : 22;

  return (
    <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="levelCrestHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="levelCrestRim" x1="12%" y1="6%" x2="88%" y2="94%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="var(--accent-primary)" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="28" fill="url(#levelCrestHalo)" />
        {/* Soft rounded shield */}
        <path
          d="M32 7.5C33.4 7.5 49.5 14.2 51 16.2V34.8C51 45.2 42.6 52.6 32 56.8C21.4 52.6 13 45.2 13 34.8V16.2C14.5 14.2 30.6 7.5 32 7.5Z"
          fill="url(#levelCrestRim)"
        />
        <path
          d="M32 11.4L47.2 18.2V34.6C47.2 42.9 40.4 48.8 32 52.4C23.6 48.8 16.8 42.9 16.8 34.6V18.2L32 11.4Z"
          fill="rgba(255,255,255,0.16)"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.2"
        />
        {/* Gentle top star sparkle */}
        <path
          d="M32 14.8L33.1 17.4L35.7 18.5L33.1 19.6L32 22.2L30.9 19.6L28.3 18.5L30.9 17.4L32 14.8Z"
          fill="#FEF08A"
        />
        <text
          x="32"
          y="37.5"
          textAnchor="middle"
          dominantBaseline="central"
          fill="#FFFFFF"
          fontFamily="var(--font-display)"
          fontSize={fontSize}
          fontWeight="800"
        >
          {level}
        </text>
      </svg>
    </div>
  );
}

function StreakFlameIcon({ active }: { active: boolean }) {
  return (
    <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="streakHalo" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor={active ? '#F59E0B' : '#94A3B8'} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="flameOuter" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={active ? '#FDE047' : '#CBD5E1'} />
            <stop offset="55%" stopColor={active ? '#FB923C' : '#94A3B8'} />
            <stop offset="100%" stopColor={active ? '#EA580C' : '#64748B'} />
          </linearGradient>
          <linearGradient id="flameInner" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={active ? '#FEF9C3' : '#F1F5F9'} />
            <stop offset="100%" stopColor={active ? '#FBBF24' : '#94A3B8'} />
          </linearGradient>
        </defs>
        <circle cx="32" cy="34" r="26" fill="url(#streakHalo)" />
        <path
          d="M33.5 11C33.5 11 45 20.5 45 33.5C45 42.2 39.2 49 32 49C24.8 49 19 42.2 19 33.8C19 28.5 21.8 23.6 25 20.2C24.6 24.4 26.8 26.8 28.4 27.6C27.4 21.8 30.2 15.6 33.5 11Z"
          fill="url(#flameOuter)"
        />
        <path
          d="M32.4 26.2C32.4 26.2 38.4 31.2 38.4 37.4C38.4 41.8 35.6 45 32 45C28.4 45 25.6 41.8 25.6 37.4C25.6 34.4 27.3 31.8 29.2 30.2C29 32.6 30.2 33.9 31.2 34.4C30.8 31.4 31.3 28.4 32.4 26.2Z"
          fill="url(#flameInner)"
        />
      </svg>
    </div>
  );
}

/* Coins (TC) paused for now — keep icon helper ready for future return:
function TechCreditsTokenIcon() {
  return (
    <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="tcHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tcRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="28" fill="url(#tcHalo)" />
        <circle cx="32" cy="32" r="21.5" fill="url(#tcRim)" />
        <circle cx="32" cy="32" r="17" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
        <text x="32" y="36.5" textAnchor="middle" fill="#FFFFFF" fontFamily="var(--font-display)" fontSize="15" fontWeight="800" letterSpacing="0.02em">
          TC
        </text>
      </svg>
    </div>
  );
}
*/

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
      className="surface-card rounded-3xl p-5 sm:p-7 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl opacity-65"
        style={{ background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-center">
        {/* Left Friendly Welcome Block with Cute Fox Companion */}
        <div className="xl:col-span-6 flex items-start gap-4">
          <StudyBuddyMascot
            mood={streakDays >= 3 ? 'proud' : 'happy'}
            size={68}
            className="hidden sm:inline-flex mt-0.5"
          />
          <div className="space-y-2 min-w-0">
            <div
              className="text-xs font-bold tracking-tight"
              style={{ color: 'var(--accent-primary)' }}
            >
              {greeting.badgeText}
            </div>

            <h2
              data-testid="greeting-headline"
              className="font-display text-2xl sm:text-[28px] lg:text-[30px] font-extrabold text-slate-900 dark:text-slate-50 leading-[1.18] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {greeting.headline}
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-[1.66]">
              {greeting.encouragement}
            </p>
          </div>
        </div>

        {/* Right Friendly Stat Cards Strip: Level Crest · Tages-Serie (Coins paused for now) */}
        <div className="xl:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* 1. LEVEL & XP CARD */}
          <div
            data-testid="hero-stat-xp"
            className="surface-inset rounded-2xl p-4 flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between gap-2.5">
              <LevelCrestIcon level={rank.level} />

              <div className="min-w-0 text-right">
                <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  Level {rank.level}
                </div>
                <div className="font-display text-xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums leading-none mt-1">
                  {xp.toLocaleString()}
                </div>
                <div
                  className="text-[11px] font-bold tabular-nums mt-1"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  XP · {xpPercent}%
                </div>
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-200/80 dark:border-white/[0.07] space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-display font-bold text-slate-800 dark:text-slate-100 truncate">
                  {localize(rank.title)}
                </span>
              </div>
              <div
                className="h-2 w-full rounded-full bg-slate-200/90 dark:bg-white/[0.1] overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full transition-[width] duration-500"
                  style={{
                    width: `${Math.max(5, xpPercent)}%`,
                    backgroundColor: 'var(--accent-primary)',
                  }}
                />
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {nextRank
                  ? language === 'de'
                    ? `Noch ${xpRemaining.toLocaleString()} XP bis Level ${nextRank.level}`
                    : `${xpRemaining.toLocaleString()} XP to Level ${nextRank.level}`
                  : language === 'de'
                    ? 'Höchstes Level erreicht'
                    : 'Max level reached'}
              </div>
            </div>
          </div>

          {/* 2. TAGES-SERIE (STREAK) CARD */}
          <div
            data-testid="hero-stat-streak"
            className="surface-inset rounded-2xl p-4 flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <StreakFlameIcon active={streakDays > 0} />

              <div className="min-w-0 text-right">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {language === 'de' ? 'Tages-Serie' : 'Daily Streak'}
                </div>
                <div className="font-display text-2xl font-extrabold text-amber-600 dark:text-amber-300 tabular-nums leading-none mt-1">
                  {streakDays}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  {streakDays === 1
                    ? language === 'de'
                      ? 'Tag aktiv'
                      : 'day active'
                    : language === 'de'
                      ? 'Tage aktiv'
                      : 'days active'}
                </div>
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-200/80 dark:border-white/[0.07] space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                <span>{language === 'de' ? 'Letzte 7 Tage' : 'Last 7 days'}</span>
                <span className="font-bold text-amber-600 dark:text-amber-300 tabular-nums">
                  {activeDaysCount}/7
                </span>
              </div>
              <div className="grid grid-cols-7 gap-1" aria-hidden="true">
                {last7Days.map((day) => (
                  <span
                    key={day.key}
                    className={`h-2 rounded-full transition-colors ${
                      day.active
                        ? 'bg-amber-400 dark:bg-amber-400'
                        : 'bg-slate-200 dark:bg-white/[0.1]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* 3. TECH CREDITS (TC) CARD — paused for now:
          <div className="surface-inset rounded-2xl p-4 flex flex-col justify-between gap-3">
            ...
          </div>
          */}
        </div>
      </div>
    </section>
  );
}
