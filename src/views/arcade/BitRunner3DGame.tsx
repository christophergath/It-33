import { useCallback, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Flame,
  Heart,
  Magnet,
  Play,
  Rocket,
  RotateCcw,
  Shield,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  ALL_POWERUP_IDS,
  BIT_RUNNER_BIOMES,
  BIT_RUNNER_POWERUPS,
  computeRunXp,
  MAX_HEARTS,
  type BitPowerUpId,
} from '../../engine/bitRunnerEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { ArcadeGameShell } from '../../components/arcade/ArcadeGameShell';
import {
  BitRunnerStage3D,
  type BitRunnerHudSnapshot,
  type BitRunnerStageHandle,
} from '../../components/arcade/BitRunnerStage3D';

const INITIAL_HUD: BitRunnerHudSnapshot = {
  phase: 'idle',
  score: 0,
  distanceM: 0,
  speedMps: 15,
  bitsCollected: 0,
  hearts: MAX_HEARTS,
  quizStreak: 0,
  bestStreak: 0,
  solvedQuizzes: 0,
  totalMultiplier: 1,
  biome: BIT_RUNNER_BIOMES[0],
  biomesReached: 1,
  powerUps: { magnet: 0, shield: 0, jetpack: 0, double: 0 },
  activeGate: null,
  gateSlowMo: false,
  gateApproachPct: 0,
  activeFirewall: null,
  playerLane: 0,
  feedback: null,
};

function PowerUpIcon({ id, className }: { id: BitPowerUpId; className?: string }) {
  if (id === 'magnet') return <Magnet className={className} />;
  if (id === 'shield') return <Shield className={className} />;
  if (id === 'jetpack') return <Rocket className={className} />;
  return <Zap className={className} />;
}

export function BitRunner3DGame() {
  const { state, recordArcadeResult } = useGameStore();
  const { l, language } = useTranslation();
  const isDe = language === 'de';

  const stageRef = useRef<BitRunnerStageHandle | null>(null);
  const [hud, setHud] = useState<BitRunnerHudSnapshot>(INITIAL_HUD);
  const [lastEarnedXp, setLastEarnedXp] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const highScore = state.arcade.records['bit-runner']?.highScore ?? 0;

  const handleHudUpdate = useCallback((snapshot: BitRunnerHudSnapshot) => {
    setHud(snapshot);
  }, []);

  const handleGameOver = useCallback(
    (finalSnap: BitRunnerHudSnapshot) => {
      const xp = computeRunXp(finalSnap.score, finalSnap.solvedQuizzes, finalSnap.distanceM);
      const res = recordArcadeResult({
        gameId: 'bit-runner',
        score: finalSnap.score,
        xpEarned: xp,
        bestMetric: `${finalSnap.distanceM} m · ${finalSnap.solvedQuizzes} IT`,
      });
      setLastEarnedXp(res.xpAwarded);
      setIsNewRecord(res.isNewHighScore);
    },
    [recordArcadeResult]
  );

  const handleStartOrRestart = () => {
    setLastEarnedXp(0);
    setIsNewRecord(false);
    stageRef.current?.startRun();
  };

  const handleTogglePause = () => {
    if (hud.phase === 'playing') stageRef.current?.setPaused(true);
    else if (hud.phase === 'paused') stageRef.current?.setPaused(false);
  };

  const activePowerUpIds = ALL_POWERUP_IDS.filter((id) => hud.powerUps[id] > 0.05);
  const laneNames = isDe ? ['← Links', '● Mitte', 'Rechts →'] : ['← Left', '● Center', 'Right →'];

  return (
    <ArcadeGameShell
      title="Bit Runner 3D"
      subtitle={
        isDe
          ? 'Endlos-3D-Runner durch digitale Bit-Welten — weiche aus, sammle Bits & hol dir Power-Ups durch IT-Tore'
          : 'Endless 3D runner through digital bit worlds — dodge, collect bits & earn power-ups at IT gates'
      }
      maxWidthClass="max-w-[1440px]"
      paused={hud.phase === 'paused'}
      onTogglePause={hud.phase === 'playing' || hud.phase === 'paused' ? handleTogglePause : undefined}
      onRestart={hud.phase !== 'idle' ? handleStartOrRestart : undefined}
      hud={
        <>
          <span className="font-mono font-bold text-slate-900 dark:text-slate-50 tabular-nums">
            {hud.score.toLocaleString()} {isDe ? 'Pkt' : 'Pts'}
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="font-mono text-cyan-600 dark:text-cyan-400 tabular-nums">
            {hud.distanceM} m
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
            {isDe ? 'Rekord' : 'Best'} {Math.max(highScore, hud.score).toLocaleString()}
          </span>
        </>
      }
    >
      <div className="space-y-3">
        {/* Clean, Unobstructed 3D Runner Viewport */}
        <div className="relative w-full h-[560px] sm:h-[640px] xl:h-[700px] rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-slate-950 shadow-xl">
          <BitRunnerStage3D
            ref={stageRef}
            onHudUpdate={handleHudUpdate}
            onGameOver={handleGameOver}
          />

          {/* Minimal Temple-Run Top Corner HUD */}
          {hud.phase !== 'idle' && (
            <div className="pointer-events-none absolute top-3 left-3 right-3 z-10 flex items-start justify-between gap-2">
              {/* Top-Left: Hearts + Current World */}
              <div className="bg-slate-950/78 border border-white/12 rounded-xl px-3 py-2 flex items-center gap-2.5 text-white">
                <div className="flex items-center gap-1" aria-label={`${hud.hearts} / ${MAX_HEARTS}`}>
                  {Array.from({ length: MAX_HEARTS }).map((_, idx) => (
                    <Heart
                      key={idx}
                      className={`w-4 h-4 ${
                        idx < hud.hearts ? 'text-rose-500 fill-rose-500' : 'text-slate-600'
                      }`}
                    />
                  ))}
                </div>
                <span aria-hidden="true" className="text-slate-600">|</span>
                <span className="text-xs font-bold tracking-tight text-slate-100">
                  {l(hud.biome.name)}
                </span>
              </div>

              {/* Top-Right: Score, Meters & Active Power-Ups */}
              <div className="flex flex-col items-end gap-1.5">
                <div className="bg-slate-950/78 border border-white/12 rounded-xl px-3.5 py-2 flex items-center gap-2.5 text-white font-mono text-xs tabular-nums">
                  <span className="font-extrabold text-base">{hud.score.toLocaleString()}</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-cyan-300 font-semibold">{hud.distanceM} m</span>
                  {hud.totalMultiplier > 1 && (
                    <>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="inline-flex items-center gap-0.5 text-amber-400 font-bold">
                        <Flame className="w-3.5 h-3.5" />
                        ×{hud.totalMultiplier}
                      </span>
                    </>
                  )}
                </div>

                {activePowerUpIds.length > 0 && (
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {activePowerUpIds.map((id) => {
                      const meta = BIT_RUNNER_POWERUPS[id];
                      const rem = hud.powerUps[id];
                      const pct = Math.max(0, Math.min(100, (rem / meta.durationSec) * 100));
                      return (
                        <div
                          key={id}
                          className="bg-slate-950/84 border rounded-lg px-2.5 py-1 min-w-[116px] text-white"
                          style={{ borderColor: `${meta.colorHex}70` }}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                            <span className="inline-flex items-center gap-1" style={{ color: meta.colorHex }}>
                              <PowerUpIcon id={id} className="w-3.5 h-3.5" />
                              <span>{l(meta.name)}</span>
                            </span>
                            <span className="font-mono text-slate-200 tabular-nums">
                              {rem.toFixed(1)}s
                            </span>
                          </div>
                          <div className="mt-1 h-1 rounded-full bg-white/15 overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${pct}%`, backgroundColor: meta.colorHex }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Subtle Slow-Mo Edge Vignette while reading an approaching IT Holo-Gate */}
          {hud.phase === 'playing' && hud.gateSlowMo && (
            <div
              className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
              style={{
                boxShadow: 'inset 0 0 70px rgba(6, 182, 212, 0.28)',
              }}
            />
          )}

          {/* Clean 3-Lane IT Power-Up Gate Prompt with Automatic Slow-Mo */}
          {hud.phase === 'playing' && hud.activeGate && (
            <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 w-[min(580px,94%)]">
              <div
                className={`bg-slate-950/92 rounded-2xl px-4 py-3 shadow-2xl text-center border transition-colors ${
                  hud.gateSlowMo ? 'border-cyan-400/80' : 'border-cyan-400/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1">
                  <span className={hud.gateSlowMo ? 'text-cyan-300 font-bold' : 'text-slate-400'}>
                    {hud.gateSlowMo
                      ? isDe
                        ? 'SLOW-MO AKTIV · Spur wählen'
                        : 'SLOW-MO ACTIVE · Pick lane'
                      : isDe
                        ? 'IT-TOR VORAUS'
                        : 'IT GATE AHEAD'}
                  </span>
                  <span className="text-slate-400">← / → {isDe ? 'oder Klick' : 'or click'}</span>
                </div>

                <div className="font-display text-sm sm:text-lg font-extrabold text-white">
                  {l(hud.activeGate.question.prompt)}
                </div>

                <div className="grid grid-cols-3 gap-2 mt-2.5">
                  {hud.activeGate.laneOptions.map((opt, idx) => {
                    const targetLane = (idx - 1) as -1 | 0 | 1;
                    const isCurrent = hud.playerLane === targetLane;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => stageRef.current?.setLane(targetLane)}
                        className={`rounded-xl px-2 py-2 border text-center transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-cyan-500/30 border-cyan-300 text-white shadow-sm'
                            : 'bg-white/[0.05] hover:bg-white/[0.1] border-white/12 text-slate-200'
                        }`}
                      >
                        <div className="text-[10px] font-mono text-slate-400">{laneNames[idx]}</div>
                        <div className="text-xs sm:text-sm font-bold truncate mt-0.5">{opt}</div>
                      </button>
                    );
                  })}
                </div>

                {hud.gateSlowMo && (
                  <div className="mt-2.5 h-1 rounded-full bg-white/12 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-cyan-400 transition-[width] duration-75"
                      style={{ width: `${Math.max(4, Math.min(100, hud.gateApproachPct))}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Compact 1-Line Feedback Toast */}
          {hud.phase === 'playing' && hud.feedback && !hud.activeGate && (
            <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 z-20 max-w-[90%]">
              <div
                className="bg-slate-950/88 border rounded-xl px-4 py-1.5 text-center shadow-lg"
                style={{ borderColor: `${hud.feedback.colorHex}80` }}
              >
                <div
                  className="font-display text-xs sm:text-sm font-bold"
                  style={{ color: hud.feedback.colorHex }}
                >
                  {l(hud.feedback.title)}
                </div>
                {hud.feedback.detail && (
                  <div className="text-[11px] text-slate-200">{l(hud.feedback.detail)}</div>
                )}
              </div>
            </div>
          )}

          {/* Clean, Focused Start Overlay */}
          {hud.phase === 'idle' && (
            <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-slate-950/48">
              <div className="w-[min(460px,100%)] bg-slate-950/92 border border-white/15 rounded-2xl p-6 text-white shadow-2xl space-y-5 text-center">
                <div className="space-y-1.5">
                  <div className="font-mono text-xs text-cyan-300">
                    07 · Temple-Run 3D · 4 {isDe ? 'Welten' : 'Worlds'}
                  </div>
                  <h2 className="font-display text-3xl font-extrabold tracking-tight">
                    Bit Runner 3D
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {isDe
                      ? 'Sprinte auf dem Hoverboard durch digitale Welten, weiche Hindernissen aus und lauf bei IT-Toren durch die richtige Spur für Power-Ups.'
                      : 'Sprint on your hoverboard through digital worlds, dodge obstacles, and steer through the right IT gate lane for power-ups.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-mono text-slate-300 py-2.5 border-y border-white/10">
                  <span>← / → {isDe ? 'Spur' : 'Lane'}</span>
                  <span>↑ / Space {isDe ? 'Sprung' : 'Jump'}</span>
                  <span>↓ Slide</span>
                </div>

                <div className="flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={handleStartOrRestart}
                    className="btn-accent w-full py-3 rounded-xl text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{isDe ? 'Losrennen' : 'Start Running'}</span>
                  </button>
                  {highScore > 0 && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 tabular-nums">
                      <Trophy className="w-3.5 h-3.5 text-amber-400" />
                      <span>
                        {isDe ? 'Highscore' : 'Highscore'}: {highScore.toLocaleString()}
                      </span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Pause Overlay */}
          {hud.phase === 'paused' && (
            <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-slate-950/68">
              <div className="w-[min(340px,100%)] bg-slate-950/95 border border-white/15 rounded-2xl p-6 text-center text-white space-y-4">
                <h3 className="font-display text-xl font-extrabold">
                  {isDe ? 'Pausiert' : 'Paused'}
                </h3>
                <p className="text-xs text-slate-400 font-mono tabular-nums">
                  {hud.distanceM} m · {hud.score.toLocaleString()} {isDe ? 'Pkt' : 'Pts'}
                </p>
                <div className="flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleTogglePause}
                    className="btn-accent px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    <span>{isDe ? 'Weiter' : 'Resume'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleStartOrRestart}
                    className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{isDe ? 'Neu' : 'Restart'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Game Over Overlay */}
          {hud.phase === 'gameover' && (
            <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-slate-950/72">
              <div className="w-[min(460px,100%)] bg-slate-950/95 border border-white/15 rounded-2xl p-6 text-white shadow-2xl space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-xs text-amber-400 font-bold">
                      {isNewRecord
                        ? isDe
                          ? 'NEUER HIGHSCORE!'
                          : 'NEW HIGHSCORE!'
                        : isDe
                          ? 'RUN BEENDET'
                          : 'RUN COMPLETE'}
                    </div>
                    <h3 className="font-display text-2xl font-extrabold mt-0.5 tabular-nums">
                      {hud.score.toLocaleString()} {isDe ? 'Punkte' : 'Points'}
                    </h3>
                  </div>
                  <span className="font-mono text-sm font-bold text-emerald-400 tabular-nums">
                    +{lastEarnedXp} XP
                  </span>
                </div>

                {hud.feedback?.detail && (
                  <div className="rounded-xl bg-white/[0.05] border border-white/10 px-3.5 py-2 text-xs text-slate-200">
                    <span className="font-bold text-amber-300">
                      {isDe ? 'Merkhilfe: ' : 'Tip: '}
                    </span>
                    {l(hud.feedback.detail)}
                  </div>
                )}

                <div className="grid grid-cols-3 gap-2.5 text-center font-mono tabular-nums">
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                    <div className="text-[11px] text-slate-400">{isDe ? 'Distanz' : 'Distance'}</div>
                    <div className="text-base font-bold text-cyan-300 mt-0.5">{hud.distanceM} m</div>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                    <div className="text-[11px] text-slate-400">Bits</div>
                    <div className="text-base font-bold text-amber-300 mt-0.5">{hud.bitsCollected}</div>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3">
                    <div className="text-[11px] text-slate-400">{isDe ? 'IT-Tore' : 'IT Gates'}</div>
                    <div className="text-base font-bold text-emerald-300 mt-0.5">{hud.solvedQuizzes}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-mono text-slate-400 tabular-nums">
                    {isDe ? 'Rekord' : 'Best'}: {Math.max(highScore, hud.score).toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={handleStartOrRestart}
                    className="btn-accent px-5 py-2.5 rounded-xl text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{isDe ? 'Nochmal rennen' : 'Run Again'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quiet External Control Strip BELOW the 3D Stage (Zero Viewport Occlusion) */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-slate-500 dark:text-slate-400">
          <div className="font-mono flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>A / D / ← → {isDe ? 'Spur wechseln' : 'Switch lane'}</span>
            <span aria-hidden="true">·</span>
            <span>W / ↑ / Space {isDe ? 'Springen' : 'Jump'}</span>
            <span aria-hidden="true">·</span>
            <span>S / ↓ {isDe ? 'Sliden' : 'Slide'}</span>
            <span aria-hidden="true">·</span>
            <span>{isDe ? 'Wischen auf Touchscreens' : 'Swipe on touch'}</span>
          </div>

          {hud.phase === 'playing' && (
            <div className="flex items-center gap-1.5 sm:hidden">
              <button
                type="button"
                onClick={() => stageRef.current?.moveLane(-1)}
                className="h-10 w-10 rounded-xl btn-secondary inline-flex items-center justify-center cursor-pointer"
                aria-label={isDe ? 'Links' : 'Left'}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stageRef.current?.jump()}
                className="h-10 px-3 rounded-xl btn-secondary inline-flex items-center gap-1 font-semibold cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stageRef.current?.slide()}
                className="h-10 px-3 rounded-xl btn-secondary inline-flex items-center gap-1 font-semibold cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stageRef.current?.moveLane(1)}
                className="h-10 w-10 rounded-xl btn-secondary inline-flex items-center justify-center cursor-pointer"
                aria-label={isDe ? 'Rechts' : 'Right'}
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </ArcadeGameShell>
  );
}
