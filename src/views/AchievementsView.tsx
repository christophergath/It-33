import { useState } from 'react';
import { Award, Check, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS } from '../config/achievements';
import { RANKS, getRankForXp, getXpProgressInRank } from '../config/ranks';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';

export function AchievementsView() {
  const { state } = useGameStore();
  const { t, l, language } = useTranslation();
  const [catFilter, setCatFilter] = useState<'all' | 'mastery' | 'games' | 'streak' | 'exam'>('all');

  const categoryLabels: Record<'all' | 'mastery' | 'games' | 'streak' | 'exam', string> = {
    all: language === 'de' ? 'Alle' : 'All',
    mastery: language === 'de' ? 'Meisterschaft' : 'Mastery',
    games: language === 'de' ? 'Spiele' : 'Games',
    // datacenter: language === 'de' ? 'Serverraum' : 'Datacenter', // Paused
    streak: language === 'de' ? 'Serie' : 'Streak',
    exam: language === 'de' ? 'Prüfung' : 'Exam',
  };

  const currentRank = getRankForXp(state.profile.xp);
  const xpProgress = getXpProgressInRank(state.profile.xp);
  const unlockedSet = new Set(state.unlockedAchievements);

  // Exclude datacenter/coin achievements while the Coin & Datacenter system is paused
  const activeAchievements = ACHIEVEMENTS.filter((a) => a.category !== 'datacenter');
  const unlockedActiveCount = activeAchievements.filter((a) => unlockedSet.has(a.id)).length;

  const visibleAchievements =
    catFilter === 'all'
      ? activeAchievements
      : activeAchievements.filter((a) => a.category === catFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {t('achievementsTitle')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {t('achievementsSubtitle')}
          </p>
        </div>
        <div className="font-mono text-sm font-bold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
          {unlockedActiveCount} / {activeAchievements.length} {t('badgesUnlocked')}
        </div>
      </div>

      {/* Level Ladder (Level 1–12) */}
      <section className="surface-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
            {t('rankLadder')}
          </h3>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
            <span>
              {language === 'de' ? 'Dein Stand:' : 'Current:'}{' '}
              <strong className="text-slate-900 dark:text-slate-50">
                Level {currentRank.level} · {l(currentRank.title)}
              </strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {RANKS.map((rank) => {
            const reached = state.profile.xp >= rank.minXp;
            const isCurrent = rank.level === currentRank.level;
            const isPast = reached && !isCurrent;

            return (
              <div
                key={rank.level}
                className={`relative p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-2.5 ${
                  isCurrent
                    ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] shadow-sm'
                    : isPast
                      ? 'surface-inset border-emerald-500/25 dark:border-emerald-400/20'
                      : 'surface-inset opacity-65'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-xl font-display text-xs font-extrabold inline-flex items-center justify-center shrink-0 tabular-nums ${
                        isCurrent
                          ? 'text-white shadow-xs'
                          : isPast
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-slate-200/80 dark:bg-white/[0.06] text-slate-500 dark:text-slate-400'
                      }`}
                      style={isCurrent ? { backgroundColor: 'var(--accent-primary)' } : undefined}
                    >
                      {isPast ? <Check className="w-3.5 h-3.5 stroke-[2.6]" /> : rank.level}
                    </span>
                    <span
                      className={`text-xs font-extrabold tracking-tight ${
                        isCurrent
                          ? ''
                          : isPast
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-slate-500 dark:text-slate-400'
                      }`}
                      style={isCurrent ? { color: 'var(--accent-primary)' } : undefined}
                    >
                      Level {rank.level}
                    </span>
                  </div>

                  <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                    {rank.minXp.toLocaleString()} XP
                  </span>
                </div>

                <div className="font-display text-[13.5px] font-bold text-slate-900 dark:text-slate-50 leading-snug">
                  {l(rank.title)}
                </div>

                {isCurrent && (
                  <div className="space-y-1 pt-0.5">
                    <div
                      className="h-1.5 w-full rounded-full bg-slate-200/90 dark:bg-white/[0.1] overflow-hidden"
                      aria-hidden="true"
                    >
                      <div
                        className="h-full rounded-full transition-[width] duration-500"
                        style={{
                          width: `${Math.max(6, xpProgress.percent)}%`,
                          backgroundColor: 'var(--accent-primary)',
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10.5px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                      <span>{language === 'de' ? 'Aktuelles Level' : 'Current Level'}</span>
                      <span>{xpProgress.percent}%</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Category Filter */}
      <div className="segmented-rail inline-flex flex-wrap items-center gap-1 p-1 rounded-xl">
        {(['all', 'mastery', 'games', 'streak', 'exam'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCatFilter(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              catFilter === cat
                ? 'segmented-btn-active'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      {/* 25 Achievements Trophy Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {visibleAchievements.map((ach) => {
          const unlocked = unlockedSet.has(ach.id);
          return (
            <div
              key={ach.id}
              className={`p-4 rounded-2xl border flex items-start justify-between gap-3 ${
                unlocked
                  ? 'surface-card border-emerald-500/40'
                  : 'surface-inset opacity-80'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                    unlocked
                      ? 'bg-emerald-500/12 border-emerald-500/35 text-emerald-600 dark:text-emerald-400'
                      : 'bg-slate-200/70 dark:bg-white/[0.04] border-slate-300/70 dark:border-white/[0.08] text-slate-500 dark:text-slate-500'
                  }`}
                >
                  {unlocked ? <Award className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span className="truncate">{l(ach.title)}</span>
                    {unlocked && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {l(ach.description)}
                  </p>
                </div>
              </div>
              {/* Coins (TC) paused for now:
              <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap shrink-0 tabular-nums">
                +{ach.rewardCredits} TC
              </span>
              */}
            </div>
          );
        })}
      </div>
    </div>
  );
}
