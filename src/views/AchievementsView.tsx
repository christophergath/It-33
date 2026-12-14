import { useState } from 'react';
import { Award, Check, CheckCircle2, Lock } from 'lucide-react';
import { ACHIEVEMENTS } from '../config/achievements';
import { RANKS, getRankForXp, getXpProgressInRank } from '../config/ranks';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import {
  StudioPageHeader,
  StudioSectionHeading,
  StudioSegmentedTabs,
} from '../components/shared/StudioPrimitives';

type AchievementCat = 'all' | 'mastery' | 'games' | 'streak' | 'exam';

export function AchievementsView() {
  const { state } = useGameStore();
  const { t, l, language } = useTranslation();
  const [catFilter, setCatFilter] = useState<AchievementCat>('all');

  const currentRank = getRankForXp(state.profile.xp);
  const xpProgress = getXpProgressInRank(state.profile.xp);
  const unlockedSet = new Set(state.unlockedAchievements);

  const activeAchievements = ACHIEVEMENTS.filter((a) => a.category !== 'datacenter');
  const unlockedActiveCount = activeAchievements.filter((a) => unlockedSet.has(a.id)).length;

  const visibleAchievements =
    catFilter === 'all'
      ? activeAchievements
      : activeAchievements.filter((a) => a.category === catFilter);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      <StudioPageHeader
        title={t('achievementsTitle')}
        subtitle={t('achievementsSubtitle')}
        meta={
          <span
            className="font-mono text-xs font-semibold tabular-nums"
            style={{ color: 'var(--accent-primary)' }}
          >
            {unlockedActiveCount} / {activeAchievements.length} {t('badgesUnlocked')}
          </span>
        }
      />

      {/* Compact Single-Elevation Level Strip (replaces 12 bulky rank cards) */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">{t('rankLadder')}</div>
            <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
              Level {currentRank.level} · {l(currentRank.title)}
            </div>
          </div>
          <div className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {state.profile.xp.toLocaleString()} XP ·{' '}
            <strong style={{ color: 'var(--accent-primary)' }}>{xpProgress.percent}%</strong>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-slate-200/85 dark:bg-white/[0.08] overflow-hidden">
          <div
            className="h-full rounded-full transition-[width] duration-500"
            style={{
              width: `${Math.max(4, xpProgress.percent)}%`,
              backgroundColor: 'var(--accent-primary)',
            }}
          />
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-1.5 pt-1">
          {RANKS.map((rank) => {
            const reached = state.profile.xp >= rank.minXp;
            const isCurrent = rank.level === currentRank.level;
            const isPast = reached && !isCurrent;
            return (
              <div
                key={rank.level}
                title={`Level ${rank.level}: ${l(rank.title)} (${rank.minXp.toLocaleString()} XP)`}
                className={`px-2 py-2 rounded-xl text-center transition-colors ${
                  isCurrent
                    ? 'bg-[color:var(--accent-soft)] border border-[color:var(--accent-border)]'
                    : isPast
                      ? 'bg-emerald-500/[0.08] text-emerald-700 dark:text-emerald-300'
                      : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                <div
                  className="font-mono text-xs font-bold tabular-nums flex items-center justify-center gap-0.5"
                  style={isCurrent ? { color: 'var(--accent-primary)' } : undefined}
                >
                  {isPast ? <Check className="w-3 h-3" /> : `L${rank.level}`}
                </div>
                <div className="text-[10px] truncate mt-0.5 opacity-80">
                  {rank.minXp >= 1000 ? `${Math.round(rank.minXp / 1000)}k` : rank.minXp}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievements Filter & Calm 2-Column Studio List */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <StudioSectionHeading
            title={language === 'de' ? 'Auszeichnungen' : 'Badges'}
            meta={`${visibleAchievements.length}`}
          />
          <StudioSegmentedTabs
            variant="underline"
            ariaLabel={language === 'de' ? 'Kategorie' : 'Category'}
            value={catFilter}
            onChange={setCatFilter}
            items={[
              { id: 'all', label: language === 'de' ? 'Alle' : 'All' },
              { id: 'mastery', label: language === 'de' ? 'Meisterschaft' : 'Mastery' },
              { id: 'games', label: language === 'de' ? 'Spiele' : 'Games' },
              { id: 'streak', label: language === 'de' ? 'Serie' : 'Streak' },
              { id: 'exam', label: language === 'de' ? 'Prüfung' : 'Exam' },
            ]}
          />
        </div>

        <div className="studio-list grid grid-cols-1 md:grid-cols-2">
          {visibleAchievements.map((ach, idx) => {
            const unlocked = unlockedSet.has(ach.id);
            const isRightCol = idx % 2 === 1;
            return (
              <div
                key={ach.id}
                className={`px-4 sm:px-5 py-4 flex items-center gap-3.5 border-b border-slate-200/75 dark:border-white/[0.06] ${
                  isRightCol ? 'md:border-l' : ''
                } ${unlocked ? '' : 'opacity-65'}`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    unlocked
                      ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
                      : 'bg-slate-100 dark:bg-white/[0.04] text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {unlocked ? <Award className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    <span className="truncate">{l(ach.title)}</span>
                    {unlocked && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {l(ach.description)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
