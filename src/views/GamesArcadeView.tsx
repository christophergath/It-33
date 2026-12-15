import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Binary,
  ChefHat,
  Cookie,
  Joystick,
  Layers,
  Network,
  Rocket,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import type { ComponentType } from 'react';
import {
  ARCADE_GAMES,
  formatBytesCompact,
  type ArcadeCategory,
} from '../engine/arcadeCatalog';
import { computeOsiBaseBps } from '../engine/arcadeGameData';
import { audioEngine } from '../engine/audioEngine';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { StudyBuddyMascot } from '../components/shared/StudyBuddyMascot';
import { StudioPageHeader, StudioSegmentedTabs } from '../components/shared/StudioPrimitives';
import type { ArcadeGameId } from '../types/core';

type ArcadeFilter = 'ALL' | ArcadeCategory;

const GAME_ICONS: Record<ArcadeGameId, ComponentType<{ className?: string }>> = {
  'osi-clicker': Cookie,
  'port-invaders': Zap,
  'subnet-snake': Network,
  'binary-drop': Binary,
  'packet-breakout': Layers,
  'sql-kitchen': ChefHat,
  'bit-runner': Rocket,
};

export function GamesArcadeView() {
  const { state, setActiveView } = useGameStore();
  const { l, language } = useTranslation();
  const isDe = language === 'de';

  const [filter, setFilter] = useState<ArcadeFilter>('ALL');

  const osiState = state.arcade.osiClicker;
  const osiBps = useMemo(() => computeOsiBaseBps(osiState), [osiState]);
  const playedCount = useMemo(
    () =>
      ARCADE_GAMES.filter((g) => (state.arcade.records[g.id]?.plays ?? 0) > 0).length,
    [state.arcade.records]
  );

  const featuredGame = ARCADE_GAMES[0];
  const gridGames = useMemo(
    () =>
      ARCADE_GAMES.filter((g) => {
        if (filter === 'ALL') return g.id !== featuredGame.id;
        return g.category === filter;
      }),
    [featuredGame.id, filter]
  );

  const openGame = (view: (typeof ARCADE_GAMES)[number]['view']) => {
    audioEngine.playArcadePop(3);
    setActiveView(view);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      <StudioPageHeader
        leading={
          <StudyBuddyMascot size={52} mood={playedCount >= 4 ? 'celebrate' : 'happy'} />
        }
        title="Games Arcade"
        subtitle={
          isDe
            ? '7 spielerische IT-Lernspiele — Highscores und XP zählen direkt ins Profil.'
            : '7 playful IT learning games — highscores and XP sync directly to your profile.'
        }
        meta={
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {playedCount}/{ARCADE_GAMES.length} ·{' '}
            <strong style={{ color: 'var(--accent-primary)' }}>
              +{state.arcade.totalXpEarned.toLocaleString()} XP
            </strong>
          </span>
        }
        actions={
          <StudioSegmentedTabs
            ariaLabel={isDe ? 'Spiel-Kategorie' : 'Game category'}
            value={filter}
            onChange={(val) => {
              audioEngine.playClick();
              setFilter(val);
            }}
            items={[
              { id: 'ALL', label: isDe ? `Alle ${ARCADE_GAMES.length}` : `All ${ARCADE_GAMES.length}` },
              { id: 'relaxed', label: isDe ? 'Entspannt' : 'Relaxed' },
              { id: 'action', label: 'Arcade' },
            ]}
          />
        }
      />

      {/* Spotlight: 01. OSI Cookie Clicker */}
      {filter === 'ALL' && (
        <div className="surface-card rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-slate-400 dark:text-slate-500">
              <span
                className="inline-flex items-center gap-1 font-semibold"
                style={{ color: 'var(--accent-primary)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                01 · {isDe ? 'Idle-Klassiker' : 'Idle Classic'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{l(featuredGame.topic)}</span>
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
              {l(featuredGame.title)}
            </h2>
            <p className="text-[13.5px] text-slate-500 dark:text-slate-400 max-w-xl line-clamp-1">
              {l(featuredGame.tagline)}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 pt-1 font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span>
                <strong className="text-slate-900 dark:text-slate-100">
                  {formatBytesCompact(osiState.bytes)}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                {formatBytesCompact(osiBps)}/s
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {osiState.unlockedLayers.length}/7 {isDe ? 'OSI-Schichten' : 'OSI Layers'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openGame(featuredGame.view)}
            className="btn-accent shrink-0 px-5 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Joystick className="w-4 h-4" />
            <span>
              {osiState.totalClicks > 0
                ? isDe
                  ? 'Weiterklicken'
                  : 'Continue'
                : isDe
                  ? 'Starten'
                  : 'Play'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Calm 3-Column Game Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {gridGames.map((game) => {
          const Icon = GAME_ICONS[game.id];
          const rec = state.arcade.records[game.id];
          const isRelaxed = game.category === 'relaxed';

          return (
            <button
              key={game.id}
              type="button"
              onClick={() => openGame(game.view)}
              className="group surface-card-interactive rounded-2xl p-5 text-left flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-2 font-mono font-semibold text-slate-400 dark:text-slate-500">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${game.accentHex}16`,
                        color: game.accentHex,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span>{game.num}</span>
                  </span>
                  <span className="text-[11.5px] text-slate-400 dark:text-slate-500 truncate">
                    {isRelaxed ? (isDe ? 'Entspannt' : 'Relaxed') : 'Arcade'} · {l(game.topic)}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-[15.5px] font-semibold text-slate-900 dark:text-slate-50 group-hover:text-[var(--accent-primary)] transition-colors truncate">
                    {l(game.title)}
                  </h3>
                  <p className="text-[12.5px] text-slate-500 dark:text-slate-400 line-clamp-1">
                    {l(game.tagline)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200/70 dark:border-white/[0.06] text-xs tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-slate-400 dark:text-slate-500 truncate">
                  <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  {rec && rec.highScore > 0 ? (
                    <span className="font-mono font-medium text-slate-700 dark:text-slate-200">
                      {rec.highScore.toLocaleString()}
                    </span>
                  ) : (
                    <span>{isDe ? 'Kein Rekord' : 'No score'}</span>
                  )}
                </span>

                <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-[var(--accent-primary)] group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
