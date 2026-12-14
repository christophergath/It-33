import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Crown,
  Flame,
  Heart,
  Play,
  RotateCcw,
  Shield,
  Snowflake,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  buildBossShieldQueue,
  buildPortAmmoOptions,
  getPortInvadersRank,
  pickPortDroneForWave,
  PORT_BOSS_ARCHETYPES,
  PORT_POWERUPS,
  type PortBossArchetype,
  type PortDroneDef,
  type PortPowerUpKind,
} from '../../engine/portInvadersEngine';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { ArcadeGameShell } from '../../components/arcade/ArcadeGameShell';

type PortCalloutEvent =
  | 'start'
  | 'pew'
  | 'good'
  | 'streak5'
  | 'overdrive'
  | 'portKing'
  | 'bossSpawn'
  | 'bossKill'
  | 'powerup'
  | 'megaLaser'
  | 'miss'
  | 'gameover'
  | 'highscore';

const PORT_BANNER_CAPTIONS: Record<PortCalloutEvent, { de: string[]; en: string[] }> = {
  start: { de: ['WELLE 1 — FEUER FREI!'], en: ['WAVE 1 — WEAPONS FREE!'] },
  pew: { de: ['PEW! PEW!', 'VOLLTREFFER!', 'ZACK! WEG DAMIT!'], en: ['PEW! PEW!', 'DIRECT HIT!', 'VAPORIZED!'] },
  good: { de: ['GUT SO! WEITER!', 'STARK GEMACHT!'], en: ['NICE SHOT!', 'AWESOME HIT!'] },
  streak5: { de: ['5ER-SERIE! STARK!', 'MEGA SERIE!'], en: ['5× STREAK! ON FIRE!', 'MEGA STREAK!'] },
  overdrive: { de: ['OVERDRIVE ×2 AKTIV!', 'UNAUFHALTBAR!'], en: ['OVERDRIVE ×2 ACTIVE!', 'UNSTOPPABLE!'] },
  portKing: { de: ['DU BIST DER PORT KING!'], en: ['YOU ARE THE PORT KING!'] },
  bossSpawn: { de: ['BOSS-MUTTERSCHIFF IM ANFLUG!'], en: ['BOSS MOTHERSHIP INCOMING!'] },
  bossKill: { de: ['BOSS ZERLEGT! KABOOM!'], en: ['BOSS OBLITERATED! KABOOM!'] },
  powerup: { de: ['POWER-UP AKTIVIERT!'], en: ['POWER-UP ACTIVATED!'] },
  megaLaser: { de: ['MEGA-LASER! ALLES WEGGEFEGT!'], en: ['MEGA LASER! SCREEN CLEARED!'] },
  miss: { de: ['KNAPP DANEBEN!'], en: ['CLOSE ONE!'] },
  gameover: { de: ['STARKE RUNDE!'], en: ['GREAT RUN!'] },
  highscore: { de: ['NEUER HIGHSCORE! PORT KING!'], en: ['NEW HIGHSCORE! PORT KING!'] },
};

type Phase = 'TITLE' | 'PLAYING' | 'PAUSED' | 'GAMEOVER';
type EnemyKind = 'standard' | 'scout' | 'powerup' | 'boss';

interface DroneEntity {
  id: number;
  kind: EnemyKind;
  def: PortDroneDef;
  x: number;
  baseX: number;
  y: number;
  speed: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  powerUpKind?: PortPowerUpKind;
  bossMeta?: PortBossArchetype;
  bossShields?: PortDroneDef[];
  bossShieldIdx?: number;
  hitFlash: number;
}

interface LaserBeam {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  ttl: number;
  maxTtl: number;
  color: string;
  width: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  color: string;
  lineWidth: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  rot: number;
  vRot: number;
  shard?: boolean;
}

interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  life: number;
  maxLife: number;
  color: string;
  scale: number;
}

interface Star {
  x: number;
  y: number;
  depth: 1 | 2 | 3;
  twinkle: number;
}

interface AnnouncerBanner {
  text: string;
  life: number;
  maxLife: number;
  color: string;
}

const CANVAS_W = 800;
const CANVAS_H = 420;
const TURRET_X = CANVAS_W / 2;
const TURRET_Y = CANVAS_H - 28;
const DEFENSE_Y = CANVAS_H - 44;

function createStarfield(): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < 84; i++) {
    const depth = ((i % 3) + 1) as 1 | 2 | 3;
    stars.push({
      x: Math.random() * CANVAS_W,
      y: Math.random() * CANVAS_H,
      depth,
      twinkle: Math.random() * Math.PI * 2,
    });
  }
  return stars;
}

export function PortInvadersGame() {
  const { state, recordArcadeResult } = useGameStore();
  const { l, language } = useTranslation();
  const isDe = language === 'de';

  const [phase, setPhase] = useState<Phase>('TITLE');
  const [score, setScore] = useState(0);
  const [wave, setWave] = useState(1);
  const [lives, setLives] = useState(4);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [superCharge, setSuperCharge] = useState(0);
  const [freezeSec, setFreezeSec] = useState(0);
  const [feverSec, setFeverSec] = useState(0);
  const [lockedTarget, setLockedTarget] = useState<{
    def: PortDroneDef;
    kind: EnemyKind;
    bossName?: string;
    bossShieldLeft?: number;
    powerUpTag?: string;
  } | null>(null);
  const [ammoOptions, setAmmoOptions] = useState<number[]>([22, 53, 80, 443]);
  const [lastTip, setLastTip] = useState<string>('');
  const [wrongFlashPort, setWrongFlashPort] = useState<number | null>(null);
  const [xpAwarded, setXpAwarded] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<Phase>(phase);
  phaseRef.current = phase;
  const languageRef = useRef(language);
  languageRef.current = language;

  // Mutable 60-FPS world state refs (zero unnecessary React re-renders!)
  const starsRef = useRef<Star[]>(createStarfield());
  const dronesRef = useRef<DroneEntity[]>([]);
  const beamsRef = useRef<LaserBeam[]>([]);
  const shockwavesRef = useRef<Shockwave[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const floatsRef = useRef<FloatingText[]>([]);
  const bannerRef = useRef<AnnouncerBanner | null>(null);

  const turretAngleRef = useRef(-Math.PI / 2);
  const turretRecoilRef = useRef(0);
  const muzzleFlashRef = useRef(0);
  const megaSweepRef = useRef(0); // >0 triggers dramatic orbital plasma sweep
  const shakeRef = useRef(0);
  const screenFlashRef = useRef<{ alpha: number; color: string }>({ alpha: 0, color: '#38BDF8' });
  const warpBoostRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const scoreRef = useRef(0);
  const waveRef = useRef(1);
  const livesRef = useRef(4);
  const comboRef = useRef(0);
  const killsRef = useRef(0);
  const bossWaveSpawnedRef = useRef(0);
  const freezeRef = useRef(0);
  const feverRef = useRef(0);
  const nextIdRef = useRef(1);
  const spawnTimerRef = useRef(0);
  const lockedIdRef = useRef<number | null>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = Boolean(mq?.matches);
  }, []);

  const triggerCallout = useCallback(
    (event: PortCalloutEvent, color: string, _force = false) => {
      const pool = PORT_BANNER_CAPTIONS[event][languageRef.current === 'de' ? 'de' : 'en'];
      const text = pool[Math.floor(Math.random() * pool.length)];
      bannerRef.current = {
        text,
        life: 0,
        maxLife: 1.45,
        color,
      };
    },
    []
  );

  const pushFloating = (x: number, y: number, text: string, color: string, scale = 1) => {
    floatsRef.current.push({
      x,
      y,
      vy: -68,
      text,
      life: 0,
      maxLife: 0.95,
      color,
      scale,
    });
    if (floatsRef.current.length > 24) {
      floatsRef.current.splice(0, floatsRef.current.length - 24);
    }
  };

  const spawnExplosion = (x: number, y: number, color: string, intensity: 'normal' | 'big' | 'boss' = 'normal') => {
    const reduced = reducedMotionRef.current;
    const count = reduced ? 6 : intensity === 'boss' ? 42 : intensity === 'big' ? 24 : 16;

    shockwavesRef.current.push({
      x,
      y,
      radius: 10,
      maxRadius: intensity === 'boss' ? 165 : intensity === 'big' ? 105 : 68,
      life: 0,
      maxLife: intensity === 'boss' ? 0.6 : 0.4,
      color,
      lineWidth: intensity === 'boss' ? 4.5 : 2.8,
    });
    if (intensity !== 'normal') {
      shockwavesRef.current.push({
        x,
        y,
        radius: 6,
        maxRadius: intensity === 'boss' ? 115 : 72,
        life: 0,
        maxLife: 0.34,
        color: '#FFFFFF',
        lineWidth: 2,
      });
    }

    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const spd = (intensity === 'boss' ? 120 : 75) + Math.random() * (intensity === 'boss' ? 220 : 145);
      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: (intensity === 'boss' ? 0.85 : 0.52) + Math.random() * 0.25,
        size: (intensity === 'boss' ? 4.5 : 3) + Math.random() * 2.5,
        color: i % 3 === 0 ? '#FFFFFF' : color,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 14,
        shard: i % 2 === 0,
      });
    }
    if (sparksRef.current.length > 140) {
      sparksRef.current.splice(0, sparksRef.current.length - 140);
    }

    if (!reduced) {
      shakeRef.current = Math.max(
        shakeRef.current,
        intensity === 'boss' ? 14 : intensity === 'big' ? 8 : 4.5
      );
    }
  };

  const syncTarget = useCallback(
    (preferredId?: number) => {
      const drones = dronesRef.current;
      if (drones.length === 0) {
        lockedIdRef.current = null;
        setLockedTarget(null);
        return;
      }

      let chosen: DroneEntity | undefined;
      if (preferredId !== undefined) {
        chosen = drones.find((d) => d.id === preferredId);
      }
      if (!chosen) {
        // Boss takes priority when low, otherwise lowest/most dangerous drone
        chosen = drones[0];
        for (const d of drones) {
          if (d.y > chosen.y) chosen = d;
        }
      }

      const prevId = lockedIdRef.current;
      const activeDef = chosen.def;
      lockedIdRef.current = chosen.id;

      setLockedTarget({
        def: activeDef,
        kind: chosen.kind,
        bossName: chosen.bossMeta ? l(chosen.bossMeta.name) : undefined,
        bossShieldLeft:
          chosen.bossShields && chosen.bossShieldIdx !== undefined
            ? chosen.bossShields.length - chosen.bossShieldIdx
            : undefined,
        powerUpTag: chosen.powerUpKind ? PORT_POWERUPS[chosen.powerUpKind].shortTag : undefined,
      });

      if (prevId !== chosen.id || !ammoOptions.includes(activeDef.port)) {
        setAmmoOptions(buildPortAmmoOptions(activeDef.port));
      }
    },
    [ammoOptions, l]
  );

  const spawnBoss = useCallback(
    (waveNum: number) => {
      const bossIndex = Math.floor((waveNum / 3 - 1) % PORT_BOSS_ARCHETYPES.length);
      const bossMeta = PORT_BOSS_ARCHETYPES[Math.max(0, bossIndex)];
      const shields = buildBossShieldQueue(bossMeta.shieldPhases);

      dronesRef.current.push({
        id: nextIdRef.current++,
        kind: 'boss',
        def: shields[0],
        x: CANVAS_W / 2,
        baseX: CANVAS_W / 2,
        y: 66,
        speed: 11 + waveNum * 0.9,
        swayAmp: 120,
        swayFreq: 0.75,
        swayPhase: 0,
        bossMeta,
        bossShields: shields,
        bossShieldIdx: 0,
        hitFlash: 0,
      });

      warpBoostRef.current = 1.4;
      screenFlashRef.current = { alpha: 0.22, color: bossMeta.color };
      audioEngine.playArcadeBossHorn();
      triggerCallout('bossSpawn', bossMeta.color, true);
      syncTarget();
    },
    [syncTarget, triggerCallout]
  );

  const spawnDrone = useCallback(() => {
    const activePorts = dronesRef.current.map((d) => d.def.port);
    const def = pickPortDroneForWave(waveRef.current, activePorts);

    // 14% chance for a glowing Power-Up Capsule (when none currently flying), 20% chance for Turbo Scout
    const hasPowerUp = dronesRef.current.some((d) => d.kind === 'powerup');
    const roll = Math.random();
    let kind: EnemyKind = 'standard';
    let powerUpKind: PortPowerUpKind | undefined;

    if (!hasPowerUp && killsRef.current >= 2 && roll < 0.14) {
      kind = 'powerup';
      const kinds: PortPowerUpKind[] =
        livesRef.current < 4
          ? ['cryo-freeze', 'shield-repair', 'hyper-score']
          : ['cryo-freeze', 'hyper-score'];
      powerUpKind = kinds[Math.floor(Math.random() * kinds.length)];
    } else if (waveRef.current >= 2 && roll < 0.34) {
      kind = 'scout';
    }

    const margin = 96;
    const baseX = margin + Math.random() * (CANVAS_W - margin * 2);
    const baseSpeed = 24 + waveRef.current * 4.2 + Math.random() * 8;
    const speed = kind === 'scout' ? baseSpeed * 1.24 : kind === 'powerup' ? baseSpeed * 0.95 : baseSpeed;

    dronesRef.current.push({
      id: nextIdRef.current++,
      kind,
      def,
      x: baseX,
      baseX,
      y: 28,
      speed,
      swayAmp: kind === 'scout' ? 46 : kind === 'powerup' ? 28 : 16,
      swayFreq: kind === 'scout' ? 2.4 : 1.35,
      swayPhase: Math.random() * Math.PI * 2,
      powerUpKind,
      hitFlash: 0,
    });

    syncTarget();
  }, [syncTarget]);

  const finishGame = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    phaseRef.current = 'GAMEOVER';
    setPhase('GAMEOVER');

    const xp = Math.min(220, Math.max(20, Math.round(scoreRef.current / 22)));
    const res = recordArcadeResult({
      gameId: 'port-invaders',
      score: scoreRef.current,
      xpEarned: xp,
      bestMetric: `${isDe ? 'Welle' : 'Wave'} ${waveRef.current}`,
    });
    setXpAwarded(res.xpAwarded);
    setIsNewRecord(res.isNewHighScore);
    if (res.isNewHighScore) {
      audioEngine.playArcadeFanfare();
      triggerCallout('highscore', '#FACC15', true);
    } else {
      audioEngine.playArcadeShield();
      triggerCallout('gameover', '#38BDF8', true);
    }
  }, [isDe, recordArcadeResult, triggerCallout]);

  const startGame = useCallback(() => {
    audioEngine.playArcadeOverdriveDrop();
    dronesRef.current = [];
    beamsRef.current = [];
    shockwavesRef.current = [];
    sparksRef.current = [];
    floatsRef.current = [];
    bannerRef.current = null;
    scoreRef.current = 0;
    waveRef.current = 1;
    livesRef.current = 4;
    comboRef.current = 0;
    killsRef.current = 0;
    bossWaveSpawnedRef.current = 0;
    freezeRef.current = 0;
    feverRef.current = 0;
    spawnTimerRef.current = 0.35;
    lockedIdRef.current = null;
    finishedRef.current = false;
    warpBoostRef.current = 1.2;

    setScore(0);
    setWave(1);
    setLives(4);
    setCombo(0);
    setBestCombo(0);
    setSuperCharge(0);
    setFreezeSec(0);
    setFeverSec(0);
    setLastTip('');
    setWrongFlashPort(null);
    setXpAwarded(0);
    setIsNewRecord(false);
    setPhase('PLAYING');
    phaseRef.current = 'PLAYING';

    triggerCallout('start', '#38BDF8', true);
    spawnDrone();
  }, [spawnDrone, triggerCallout]);

  const applyWaveProgression = useCallback(() => {
    const nextWave = 1 + Math.floor(killsRef.current / 6);
    if (nextWave > waveRef.current) {
      waveRef.current = nextWave;
      setWave(nextWave);
      warpBoostRef.current = 1.6;
      audioEngine.playArcadePowerup();

      // Spawn a Boss Mothership every 3rd wave!
      if (nextWave % 3 === 0 && bossWaveSpawnedRef.current < nextWave) {
        bossWaveSpawnedRef.current = nextWave;
        spawnBoss(nextWave);
      } else {
        pushFloating(
          CANVAS_W / 2,
          CANVAS_H * 0.36,
          `${isDe ? 'WELLE' : 'WAVE'} ${nextWave}!`,
          '#38BDF8',
          1.45
        );
      }
    }
  }, [isDe, spawnBoss]);

  const handleFirePort = useCallback(
    (port: number) => {
      if (phaseRef.current !== 'PLAYING') return;
      const target = dronesRef.current.find((d) => d.id === lockedIdRef.current);
      if (!target) return;

      // Aim & recoil turret immediately
      turretAngleRef.current = Math.atan2(target.y - TURRET_Y, target.x - TURRET_X);
      turretRecoilRef.current = 9;
      muzzleFlashRef.current = 1;

      if (target.def.port === port) {
        const rankBefore = getPortInvadersRank(comboRef.current);
        comboRef.current += 1;
        const rankAfter = getPortInvadersRank(comboRef.current);
        setCombo(comboRef.current);
        setBestCombo((b) => Math.max(b, comboRef.current));

        const feverMult = feverRef.current > 0 ? 2 : 1;
        const beamColor = rankAfter.isPortKing
          ? '#FACC15'
          : rankAfter.isOverdrive
            ? '#E879F9'
            : '#38BDF8';

        // Twin laser bolts from left/right barrel offsets
        const perpX = -Math.sin(turretAngleRef.current) * 7;
        const perpY = Math.cos(turretAngleRef.current) * 7;
        beamsRef.current.push(
          {
            x1: TURRET_X + perpX,
            y1: TURRET_Y + perpY,
            x2: target.x + perpX * 0.3,
            y2: target.y,
            ttl: 0.2,
            maxTtl: 0.2,
            color: beamColor,
            width: rankAfter.isOverdrive ? 6 : 4.5,
          },
          {
            x1: TURRET_X - perpX,
            y1: TURRET_Y - perpY,
            x2: target.x - perpX * 0.3,
            y2: target.y,
            ttl: 0.2,
            maxTtl: 0.2,
            color: beamColor,
            width: rankAfter.isOverdrive ? 6 : 4.5,
          }
        );

        audioEngine.playArcadeLaser(comboRef.current);

        // BOSS MULTI-SHIELD HIT
        if (target.kind === 'boss' && target.bossShields && target.bossShieldIdx !== undefined) {
          const nextIdx = target.bossShieldIdx + 1;
          const hitPts = Math.round(180 * rankAfter.multiplier * feverMult);
          scoreRef.current += hitPts;
          setScore(scoreRef.current);
          setSuperCharge((c) => Math.min(5, c + 1));

          if (nextIdx < target.bossShields.length) {
            target.bossShieldIdx = nextIdx;
            target.def = target.bossShields[nextIdx];
            target.hitFlash = 1;
            target.y = Math.max(54, target.y - 22);
            audioEngine.playArcadeExplosion(false);
            spawnExplosion(target.x, target.y, target.bossMeta?.color ?? '#F43F5E', 'big');
            pushFloating(
              target.x,
              target.y - 24,
              `${isDe ? 'SCHILD GEKNACKT' : 'SHIELD BROKEN'} +${hitPts}`,
              '#FACC15',
              1.2
            );
            triggerCallout('good', '#FACC15');
            setAmmoOptions(buildPortAmmoOptions(target.def.port));
            setLockedTarget({
              def: target.def,
              kind: 'boss',
              bossName: target.bossMeta ? l(target.bossMeta.name) : undefined,
              bossShieldLeft: target.bossShields.length - nextIdx,
            });
            return;
          }

          // FINAL BOSS KILL!
          const bossBonus = Math.round(600 * rankAfter.multiplier * feverMult);
          scoreRef.current += bossBonus;
          killsRef.current += 2;
          dronesRef.current = dronesRef.current.filter((d) => d.id !== target.id);
          audioEngine.playArcadeExplosion(true);
          audioEngine.playArcadeFanfare();
          spawnExplosion(target.x, target.y, '#FACC15', 'boss');
          screenFlashRef.current = { alpha: 0.35, color: '#FACC15' };
          pushFloating(
            target.x,
            target.y,
            `${isDe ? 'BOSS ZERLEGT!' : 'BOSS DOWN!'} +${bossBonus}`,
            '#FACC15',
            1.5
          );
          triggerCallout('bossKill', '#FACC15', true);
          setScore(scoreRef.current);
          setLastTip(`${target.def.protocol} = Port ${target.def.port} · ${isDe ? 'Boss zerstört!' : 'Boss obliterated!'}`);
          applyWaveProgression();
          if (dronesRef.current.length === 0) spawnDrone();
          else syncTarget();
          return;
        }

        // REGULAR / SCOUT / POWER-UP KILL
        audioEngine.playArcadeExplosion(target.kind === 'powerup');
        const expColor =
          target.kind === 'powerup'
            ? PORT_POWERUPS[target.powerUpKind!].color
            : target.kind === 'scout'
              ? '#F59E0B'
              : beamColor;
        spawnExplosion(target.x, target.y, expColor, target.kind === 'powerup' ? 'big' : 'normal');

        const basePts = target.kind === 'scout' ? 160 : target.kind === 'powerup' ? 140 : 100;
        const pts = Math.round((basePts + Math.min(180, comboRef.current * 14)) * rankAfter.multiplier * feverMult);
        scoreRef.current += pts;
        killsRef.current += 1;

        dronesRef.current = dronesRef.current.filter((d) => d.id !== target.id);
        setScore(scoreRef.current);
        setSuperCharge((c) => Math.min(5, c + (target.kind === 'scout' ? 2 : 1)));

        pushFloating(
          target.x,
          target.y - 6,
          `+${pts}${rankAfter.isPortKing ? ' 👑' : ''}`,
          expColor,
          rankAfter.isOverdrive ? 1.25 : 1.08
        );

        // Power-Up Capsule Activation!
        if (target.kind === 'powerup' && target.powerUpKind) {
          const pu = PORT_POWERUPS[target.powerUpKind];
          if (target.powerUpKind === 'cryo-freeze') {
            freezeRef.current = pu.durationSec;
            setFreezeSec(pu.durationSec);
            audioEngine.playArcadeFreeze();
            screenFlashRef.current = { alpha: 0.24, color: '#38BDF8' };
          } else if (target.powerUpKind === 'shield-repair') {
            livesRef.current = Math.min(5, livesRef.current + 1);
            setLives(livesRef.current);
            audioEngine.playArcadePowerup();
            screenFlashRef.current = { alpha: 0.22, color: '#10B981' };
          } else if (target.powerUpKind === 'hyper-score') {
            feverRef.current = pu.durationSec;
            setFeverSec(pu.durationSec);
            audioEngine.playArcadeOverdriveDrop();
            screenFlashRef.current = { alpha: 0.24, color: '#F59E0B' };
          }
          pushFloating(target.x, target.y - 30, pu.shortTag, pu.color, 1.35);
          triggerCallout('powerup', pu.color, true);
        } else if (rankAfter.isPortKing && !rankBefore.isPortKing) {
          audioEngine.playArcadeFanfare();
          screenFlashRef.current = { alpha: 0.28, color: '#FACC15' };
          triggerCallout('portKing', '#FACC15', true);
        } else if (rankAfter.isOverdrive && !rankBefore.isOverdrive) {
          audioEngine.playArcadeOverdriveDrop();
          screenFlashRef.current = { alpha: 0.22, color: '#E879F9' };
          triggerCallout('overdrive', '#E879F9', true);
        } else if (comboRef.current === 5 || (comboRef.current > 12 && comboRef.current % 6 === 0)) {
          triggerCallout(comboRef.current >= 12 ? 'portKing' : 'streak5', '#FACC15', true);
        } else if (comboRef.current % 3 === 0) {
          triggerCallout('good', '#34D399');
        } else if (Math.random() < 0.34) {
          triggerCallout('pew', '#38BDF8');
        }

        setLastTip(
          `${target.def.protocol} = Port ${target.def.port} (${target.def.transport}) · ${l(target.def.role)}`
        );

        applyWaveProgression();
        if (dronesRef.current.length === 0) {
          spawnDrone();
        } else {
          syncTarget();
        }
      } else {
        // WRONG PORT SHOT
        audioEngine.playArcadeShield();
        comboRef.current = 0;
        setCombo(0);
        setWrongFlashPort(port);
        window.setTimeout(() => setWrongFlashPort(null), 260);
        if (!reducedMotionRef.current) shakeRef.current = 5;
        pushFloating(target.x, target.y - 16, `PORT ${target.def.port}!`, '#FB7185', 1.12);
        triggerCallout('miss', '#FB7185');
        setLastTip(
          `${isDe ? 'Merke:' : 'Tip:'} ${target.def.protocol} (${l(target.def.role)}) → Port ${target.def.port}!`
        );
        target.y += target.kind === 'boss' ? 8 : 16;
      }
    },
    [applyWaveProgression, isDe, l, spawnDrone, syncTarget, triggerCallout]
  );

  const handleSuperLaser = useCallback(() => {
    if (phaseRef.current !== 'PLAYING' || superCharge < 5 || dronesRef.current.length === 0) return;

    audioEngine.playArcadeMegaBeam();
    audioEngine.playArcadeExplosion(true);
    megaSweepRef.current = 0.55;
    screenFlashRef.current = { alpha: 0.34, color: '#F59E0B' };
    if (!reducedMotionRef.current) shakeRef.current = 12;

    const survivors: DroneEntity[] = [];
    for (const d of dronesRef.current) {
      beamsRef.current.push({
        x1: TURRET_X,
        y1: TURRET_Y,
        x2: d.x,
        y2: d.y,
        ttl: 0.4,
        maxTtl: 0.4,
        color: '#FACC15',
        width: 9,
      });
      spawnExplosion(d.x, d.y, '#FACC15', 'big');

      if (d.kind === 'boss' && d.bossShields && d.bossShieldIdx !== undefined) {
        const nextIdx = d.bossShieldIdx + 1;
        scoreRef.current += 220;
        if (nextIdx < d.bossShields.length) {
          d.bossShieldIdx = nextIdx;
          d.def = d.bossShields[nextIdx];
          d.hitFlash = 1;
          survivors.push(d);
          continue;
        }
        scoreRef.current += 400;
        killsRef.current += 2;
      } else {
        scoreRef.current += 150;
        killsRef.current += 1;
      }
    }

    dronesRef.current = survivors;
    setScore(scoreRef.current);
    setSuperCharge(0);
    triggerCallout('megaLaser', '#FACC15', true);
    applyWaveProgression();

    if (dronesRef.current.length === 0) spawnDrone();
    else syncTarget();
  }, [applyWaveProgression, spawnDrone, superCharge, syncTarget, triggerCallout]);

  // Keyboard bindings (1-4 fire ports, Space fires Orbital Mega-Laser)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phaseRef.current !== 'PLAYING') return;
      if (e.key === '1' && ammoOptions[0] !== undefined) handleFirePort(ammoOptions[0]);
      else if (e.key === '2' && ammoOptions[1] !== undefined) handleFirePort(ammoOptions[1]);
      else if (e.key === '3' && ammoOptions[2] !== undefined) handleFirePort(ammoOptions[2]);
      else if (e.key === '4' && ammoOptions[3] !== undefined) handleFirePort(ammoOptions[3]);
      else if (e.code === 'Space') {
        e.preventDefault();
        handleSuperLaser();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ammoOptions, handleFirePort, handleSuperLaser]);

  // Click any drone directly on the canvas to lock onto it manually!
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (phaseRef.current !== 'PLAYING') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * CANVAS_W;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * CANVAS_H;

    for (const d of dronesRef.current) {
      const hitW = d.kind === 'boss' ? 110 : 72;
      const hitH = d.kind === 'boss' ? 48 : 34;
      if (Math.abs(x - d.x) <= hitW && Math.abs(y - d.y) <= hitH) {
        audioEngine.playClick();
        syncTarget(d.id);
        return;
      }
    }
  };

  // 60-FPS HiDPI Space-Shooter Rendering & Physics Loop
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;

    const draw = (ts: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      elapsed += dt;

      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        if (canvas.width !== CANVAS_W * dpr || canvas.height !== CANVAS_H * dpr) {
          canvas.width = CANVAS_W * dpr;
          canvas.height = CANVAS_H * dpr;
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const reduced = reducedMotionRef.current;
          const rank = getPortInvadersRank(comboRef.current);
          const isFrozen = freezeRef.current > 0;
          const isFever = feverRef.current > 0;
          const hasBoss = dronesRef.current.some((d) => d.kind === 'boss');

          // --- UPDATE SIMULATION ---
          if (phaseRef.current === 'PLAYING') {
            if (freezeRef.current > 0) {
              freezeRef.current = Math.max(0, Number((freezeRef.current - dt).toFixed(2)));
              if (Math.floor(freezeRef.current * 4) !== Math.floor((freezeRef.current + dt) * 4)) {
                setFreezeSec(freezeRef.current);
              }
            }
            if (feverRef.current > 0) {
              feverRef.current = Math.max(0, Number((feverRef.current - dt).toFixed(2)));
              if (Math.floor(feverRef.current * 4) !== Math.floor((feverRef.current + dt) * 4)) {
                setFeverSec(feverRef.current);
              }
            }

            spawnTimerRef.current -= dt;
            const maxDrones = hasBoss ? 2 : 4;
            const spawnInterval = Math.max(1.45, 3.2 - waveRef.current * 0.2);
            if (spawnTimerRef.current <= 0 && dronesRef.current.length < maxDrones) {
              spawnDrone();
              spawnTimerRef.current = spawnInterval;
            }

            const timeScale = isFrozen ? 0.34 : 1;
            let breached = false;

            for (const d of dronesRef.current) {
              d.y += d.speed * dt * timeScale;
              d.swayPhase += d.swayFreq * dt * timeScale;
              d.x = Math.max(
                76,
                Math.min(CANVAS_W - 76, d.baseX + Math.sin(d.swayPhase) * d.swayAmp)
              );
              d.hitFlash = Math.max(0, d.hitFlash - dt * 4);
              if (d.y >= DEFENSE_Y - (d.kind === 'boss' ? 28 : 12)) {
                breached = true;
              }
            }

            if (breached) {
              const survivors: DroneEntity[] = [];
              for (const d of dronesRef.current) {
                if (d.y >= DEFENSE_Y - (d.kind === 'boss' ? 28 : 12)) {
                  spawnExplosion(d.x, DEFENSE_Y, '#EF4444', 'big');
                  livesRef.current -= d.kind === 'boss' ? 2 : 1;
                } else {
                  survivors.push(d);
                }
              }
              dronesRef.current = survivors;
              comboRef.current = 0;
              setCombo(0);
              setLives(Math.max(0, livesRef.current));
              screenFlashRef.current = { alpha: 0.35, color: '#EF4444' };
              audioEngine.playArcadeExplosion(true);
              audioEngine.playArcadeShield();

              if (livesRef.current <= 0) {
                finishGame();
              } else {
                if (dronesRef.current.length === 0) spawnDrone();
                else syncTarget();
              }
            }

            // Smoothly aim turret toward locked target
            const locked = dronesRef.current.find((d) => d.id === lockedIdRef.current);
            if (locked) {
              const desired = Math.atan2(locked.y - TURRET_Y, locked.x - TURRET_X);
              turretAngleRef.current += (desired - turretAngleRef.current) * Math.min(1, dt * 14);
            }
          }

          // Update FX
          turretRecoilRef.current = Math.max(0, turretRecoilRef.current - dt * 36);
          muzzleFlashRef.current = Math.max(0, muzzleFlashRef.current - dt * 10);
          megaSweepRef.current = Math.max(0, megaSweepRef.current - dt);
          shakeRef.current = Math.max(0, shakeRef.current - dt * 34);
          warpBoostRef.current = Math.max(0, warpBoostRef.current - dt * 1.1);
          screenFlashRef.current.alpha = Math.max(0, screenFlashRef.current.alpha - dt * 1.8);

          // Update Parallax Stars
          const starSpeedMult =
            (rank.isOverdrive || isFever ? 2.8 : 1) + warpBoostRef.current * 4.5;
          for (const st of starsRef.current) {
            st.y += (18 * st.depth * starSpeedMult * (isFrozen ? 0.3 : 1)) * dt;
            st.twinkle += dt * (1.5 + st.depth);
            if (st.y > CANVAS_H + 8) {
              st.y = -8;
              st.x = Math.random() * CANVAS_W;
            }
          }

          // Update Beams, Shockwaves, Sparks, Floats, Banner
          beamsRef.current = beamsRef.current
            .map((b) => ({ ...b, ttl: b.ttl - dt }))
            .filter((b) => b.ttl > 0);
          shockwavesRef.current = shockwavesRef.current
            .map((sw) => ({ ...sw, life: sw.life + dt }))
            .filter((sw) => sw.life < sw.maxLife);
          sparksRef.current = sparksRef.current
            .map((s) => ({
              ...s,
              x: s.x + s.vx * dt,
              y: s.y + s.vy * dt,
              vx: s.vx * 0.96,
              vy: s.vy * 0.96 + 40 * dt,
              rot: s.rot + s.vRot * dt,
              life: s.life + dt,
            }))
            .filter((s) => s.life < s.maxLife);
          floatsRef.current = floatsRef.current
            .map((f) => ({ ...f, y: f.y + f.vy * dt, life: f.life + dt }))
            .filter((f) => f.life < f.maxLife);

          if (bannerRef.current) {
            bannerRef.current.life += dt;
            if (bannerRef.current.life >= bannerRef.current.maxLife) {
              bannerRef.current = null;
            }
          }

          // --- RENDER FRAME ---
          ctx.save();
          ctx.scale(dpr, dpr);

          const sx = !reduced && shakeRef.current > 0.2 ? (Math.random() - 0.5) * shakeRef.current : 0;
          const sy = !reduced && shakeRef.current > 0.2 ? (Math.random() - 0.5) * shakeRef.current : 0;
          ctx.translate(sx, sy);

          // Deep Nebula Backdrop
          const bg = ctx.createRadialGradient(
            CANVAS_W / 2,
            CANVAS_H * 0.35,
            30,
            CANVAS_W / 2,
            CANVAS_H * 0.5,
            CANVAS_W * 0.72
          );
          if (hasBoss) {
            bg.addColorStop(0, '#2A0B1B');
            bg.addColorStop(0.6, '#120D22');
            bg.addColorStop(1, '#070A14');
          } else if (isFrozen) {
            bg.addColorStop(0, '#0C2D48');
            bg.addColorStop(0.6, '#0A192F');
            bg.addColorStop(1, '#060D1A');
          } else if (rank.isPortKing || isFever) {
            bg.addColorStop(0, '#2B1B0A');
            bg.addColorStop(0.55, '#131129');
            bg.addColorStop(1, '#070B16');
          } else if (rank.isOverdrive) {
            bg.addColorStop(0, '#24103B');
            bg.addColorStop(0.58, '#0E1328');
            bg.addColorStop(1, '#070B16');
          } else {
            bg.addColorStop(0, '#10213D');
            bg.addColorStop(0.6, '#0B1325');
            bg.addColorStop(1, '#060A13');
          }
          ctx.fillStyle = bg;
          ctx.fillRect(-16, -16, CANVAS_W + 32, CANVAS_H + 32);

          // 3-Layer Parallax Stars (stretch into warp streaks during Overdrive/Warp!)
          for (const st of starsRef.current) {
            const alpha = 0.28 + 0.22 * st.depth + Math.sin(st.twinkle) * 0.14;
            ctx.fillStyle = isFrozen
              ? `rgba(186, 230, 253, ${alpha})`
              : rank.isPortKing
                ? `rgba(254, 240, 138, ${alpha})`
                : `rgba(226, 232, 240, ${alpha})`;
            const streakLen =
              !reduced && starSpeedMult > 2.2 ? st.depth * starSpeedMult * 2.4 : st.depth * 1.1;
            ctx.fillRect(st.x, st.y, st.depth * 0.9, Math.max(1.5, streakLen));
          }

          // Subtle Perspective Grid near Defense Line
          ctx.strokeStyle = isFrozen
            ? 'rgba(56, 189, 248, 0.16)'
            : 'rgba(148, 163, 184, 0.06)';
          ctx.lineWidth = 1;
          for (let gx = 40; gx < CANVAS_W; gx += 50) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, DEFENSE_Y);
            ctx.stroke();
          }

          // Energy Shield Defense Line
          const shieldGrad = ctx.createLinearGradient(0, DEFENSE_Y, CANVAS_W, DEFENSE_Y);
          shieldGrad.addColorStop(0, 'rgba(56, 189, 248, 0.1)');
          shieldGrad.addColorStop(0.5, isFrozen ? '#7DD3FC' : rank.isPortKing ? '#FACC15' : '#38BDF8');
          shieldGrad.addColorStop(1, 'rgba(56, 189, 248, 0.1)');
          ctx.strokeStyle = shieldGrad;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(14, DEFENSE_Y);
          ctx.lineTo(CANVAS_W - 14, DEFENSE_Y);
          ctx.stroke();

          // Orbital Mega-Laser Sweep Visual
          if (megaSweepRef.current > 0) {
            const p = 1 - megaSweepRef.current / 0.55;
            const beamX = p * CANVAS_W;
            const megaGrad = ctx.createLinearGradient(beamX - 45, 0, beamX + 45, 0);
            megaGrad.addColorStop(0, 'rgba(250, 204, 21, 0)');
            megaGrad.addColorStop(0.5, 'rgba(254, 249, 195, 0.9)');
            megaGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
            ctx.fillStyle = megaGrad;
            ctx.fillRect(beamX - 45, 0, 90, DEFENSE_Y);
          }

          // Faint Targeting Laser Sight to Locked Drone
          const lockedDroneObj = dronesRef.current.find((d) => d.id === lockedIdRef.current);
          if (lockedDroneObj && phaseRef.current === 'PLAYING') {
            ctx.save();
            ctx.setLineDash([5, 7]);
            ctx.strokeStyle = rank.isPortKing
              ? 'rgba(250, 204, 21, 0.28)'
              : 'rgba(56, 189, 248, 0.24)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(TURRET_X, TURRET_Y);
            ctx.lineTo(lockedDroneObj.x, lockedDroneObj.y);
            ctx.stroke();
            ctx.restore();
          }

          // Twin Plasma Laser Bolts
          for (const b of beamsRef.current) {
            const alpha = Math.max(0, b.ttl / b.maxTtl);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.lineCap = 'round';
            // Outer glow
            ctx.strokeStyle = b.color;
            ctx.lineWidth = b.width * 2.2;
            ctx.beginPath();
            ctx.moveTo(b.x1, b.y1);
            ctx.lineTo(b.x2, b.y2);
            ctx.stroke();
            // White hot core
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = b.width * 0.7;
            ctx.beginPath();
            ctx.moveTo(b.x1, b.y1);
            ctx.lineTo(b.x2, b.y2);
            ctx.stroke();
            ctx.restore();
          }

          // Articulated Twin-Barrel Turret
          ctx.save();
          ctx.translate(TURRET_X, TURRET_Y);

          // Turret Base Pedestal
          ctx.fillStyle = '#0F172A';
          ctx.strokeStyle = rank.isPortKing ? '#FACC15' : '#38BDF8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 8, 22, Math.PI, 0);
          ctx.fill();
          ctx.stroke();

          // Rotating Twin Cannons with Recoil
          ctx.save();
          ctx.rotate(turretAngleRef.current + Math.PI / 2);
          const rec = turretRecoilRef.current;
          ctx.fillStyle = rank.isPortKing ? '#FACC15' : rank.isOverdrive ? '#E879F9' : '#38BDF8';
          ctx.fillRect(-10, -24 + rec, 5.5, 22);
          ctx.fillRect(4.5, -24 + rec, 5.5, 22);

          // Turret Cockpit Core
          ctx.beginPath();
          ctx.arc(0, 0, 12, 0, Math.PI * 2);
          ctx.fillStyle = '#1E293B';
          ctx.fill();
          ctx.strokeStyle = '#E0F2FE';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Bright Muzzle Flash
          if (muzzleFlashRef.current > 0.05) {
            ctx.globalAlpha = muzzleFlashRef.current;
            ctx.fillStyle = '#FEF08A';
            ctx.beginPath();
            ctx.arc(-7, -26 + rec, 7, 0, Math.PI * 2);
            ctx.arc(7, -26 + rec, 7, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();

          // Golden Port King Crown hovering above turret at 12+ combo!
          if (rank.isPortKing) {
            const bob = Math.sin(elapsed * 6) * 3;
            ctx.fillStyle = '#FACC15';
            ctx.beginPath();
            ctx.moveTo(-11, -30 + bob);
            ctx.lineTo(-9, -40 + bob);
            ctx.lineTo(-3, -34 + bob);
            ctx.lineTo(0, -43 + bob);
            ctx.lineTo(3, -34 + bob);
            ctx.lineTo(9, -40 + bob);
            ctx.lineTo(11, -30 + bob);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();

          // --- ENEMIES: INTERCEPTORS, SCOUTS, POWER-UP CAPSULES & BOSS MOTHERSHIPS ---
          for (const d of dronesRef.current) {
            const isLocked = d.id === lockedIdRef.current;
            ctx.save();
            ctx.translate(d.x, d.y);

            if (d.kind === 'boss' && d.bossMeta && d.bossShields && d.bossShieldIdx !== undefined) {
              const bw = 188;
              const bh = 62;
              const bColor = d.hitFlash > 0.1 ? '#FFFFFF' : d.bossMeta.color;

              // Twin Engine Thrusters
              const flame = 10 + Math.sin(elapsed * 26) * 5;
              ctx.fillStyle = '#FB923C';
              ctx.beginPath();
              ctx.moveTo(-64, -bh / 2);
              ctx.lineTo(-54, -bh / 2 - flame);
              ctx.lineTo(-44, -bh / 2);
              ctx.moveTo(44, -bh / 2);
              ctx.lineTo(54, -bh / 2 - flame);
              ctx.lineTo(64, -bh / 2);
              ctx.fill();

              // Dreadnought Winged Hull
              ctx.fillStyle = '#1E1B2E';
              ctx.strokeStyle = bColor;
              ctx.lineWidth = 2.6;
              ctx.beginPath();
              ctx.moveTo(-bw / 2, -6);
              ctx.lineTo(-bw / 2 + 22, -bh / 2);
              ctx.lineTo(bw / 2 - 22, -bh / 2);
              ctx.lineTo(bw / 2, -6);
              ctx.lineTo(bw / 2 - 18, bh / 2);
              ctx.lineTo(-bw / 2 + 18, bh / 2);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              // Boss Title + Active Shield Protocol
              ctx.fillStyle = '#FDA4AF';
              ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(l(d.bossMeta.name).toUpperCase(), 0, -18);

              ctx.fillStyle = '#FFFFFF';
              ctx.font = '800 18px "JetBrains Mono", monospace';
              ctx.fillText(`${d.def.protocol} (${d.def.transport})`, 0, 2);

              // Segmented Boss Shield Bar
              const totalSegs = d.bossShields.length;
              const remSegs = totalSegs - d.bossShieldIdx;
              const segW = 28;
              const totalW = totalSegs * segW + (totalSegs - 1) * 5;
              for (let s = 0; s < totalSegs; s++) {
                ctx.fillStyle = s < remSegs ? '#FACC15' : 'rgba(148, 163, 184, 0.2)';
                ctx.fillRect(-totalW / 2 + s * (segW + 5), 18, segW, 5);
              }
            } else if (d.kind === 'powerup' && d.powerUpKind) {
              const pu = PORT_POWERUPS[d.powerUpKind];
              // Rotating Halo Ring
              ctx.save();
              ctx.rotate(elapsed * 2.4);
              ctx.beginPath();
              for (let k = 0; k < 6; k++) {
                const a = (Math.PI / 3) * k;
                const px = Math.cos(a) * 34;
                const py = Math.sin(a) * 25;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.closePath();
              ctx.fillStyle = `${pu.color}28`;
              ctx.fill();
              ctx.strokeStyle = pu.color;
              ctx.lineWidth = 2.2;
              ctx.stroke();
              ctx.restore();

              ctx.fillStyle = pu.color;
              ctx.font = '800 9.5px "JetBrains Mono", monospace';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(`★ ${pu.shortTag} ★`, 0, -10);

              ctx.fillStyle = '#FFFFFF';
              ctx.font = '800 14px "JetBrains Mono", monospace';
              ctx.fillText(d.def.protocol, 0, 6);
            } else {
              // Standard Interceptor OR Amber Turbo Scout Ship
              const isScout = d.kind === 'scout';
              const w = 132;
              const h = 42;
              const accent = isFrozen
                ? '#7DD3FC'
                : isScout
                  ? '#F59E0B'
                  : d.def.transport === 'UDP'
                    ? '#34D399'
                    : '#38BDF8';

              // Flickering Thruster Plume on Top
              const thruster = 8 + Math.sin(elapsed * 30 + d.id) * 4;
              ctx.fillStyle = accent;
              ctx.beginPath();
              ctx.moveTo(-14, -h / 2);
              ctx.lineTo(-8, -h / 2 - thruster);
              ctx.lineTo(-2, -h / 2);
              ctx.moveTo(2, -h / 2);
              ctx.lineTo(8, -h / 2 - thruster);
              ctx.lineTo(14, -h / 2);
              ctx.fill();

              // Swept Sci-Fi Wings
              ctx.fillStyle = isLocked ? '#1E293B' : '#111A2E';
              ctx.strokeStyle = isLocked ? '#FACC15' : `${accent}AA`;
              ctx.lineWidth = isLocked ? 2.2 : 1.4;
              ctx.beginPath();
              ctx.moveTo(-w / 2 - (isScout ? 10 : 6), 2);
              ctx.lineTo(-w / 2 + 12, -h / 2);
              ctx.lineTo(w / 2 - 12, -h / 2);
              ctx.lineTo(w / 2 + (isScout ? 10 : 6), 2);
              ctx.lineTo(w / 2 - 14, h / 2);
              ctx.lineTo(-w / 2 + 14, h / 2);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              // Protocol Name & Transport Tag
              ctx.fillStyle = '#F8FAFC';
              ctx.font = '800 15px "JetBrains Mono", monospace';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(d.def.protocol, 0, -5);

              ctx.fillStyle = accent;
              ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
              ctx.fillText(
                isScout ? `${d.def.transport} · ×1.5` : d.def.transport,
                0,
                11
              );
            }

            // Animated Tactical Corner Lock-On Brackets
            if (isLocked) {
              const bw = d.kind === 'boss' ? 104 : 74;
              const bh = d.kind === 'boss' ? 38 : 27;
              const pulse = Math.sin(elapsed * 10) * 3;
              const x0 = -bw - pulse;
              const x1 = bw + pulse;
              const y0 = -bh - pulse;
              const y1 = bh + pulse;
              const tick = 12;

              ctx.strokeStyle = '#FACC15';
              ctx.lineWidth = 2.4;
              ctx.beginPath();
              // TL
              ctx.moveTo(x0, y0 + tick);
              ctx.lineTo(x0, y0);
              ctx.lineTo(x0 + tick, y0);
              // TR
              ctx.moveTo(x1 - tick, y0);
              ctx.lineTo(x1, y0);
              ctx.lineTo(x1, y0 + tick);
              // BR
              ctx.moveTo(x1, y1 - tick);
              ctx.lineTo(x1, y1);
              ctx.lineTo(x1 - tick, y1);
              // BL
              ctx.moveTo(x0 + tick, y1);
              ctx.lineTo(x0, y1);
              ctx.lineTo(x0, y1 - tick);
              ctx.stroke();
            }

            ctx.restore();
          }

          // Shockwaves
          for (const sw of shockwavesRef.current) {
            const t = sw.life / sw.maxLife;
            const r = sw.radius + (sw.maxRadius - sw.radius) * (1 - Math.pow(1 - t, 3));
            ctx.save();
            ctx.globalAlpha = (1 - t) * 0.85;
            ctx.strokeStyle = sw.color;
            ctx.lineWidth = sw.lineWidth * (1 - t * 0.5);
            ctx.beginPath();
            ctx.arc(sw.x, sw.y, r, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Sparks & Tumbling Debris Shards
          for (const s of sparksRef.current) {
            const alpha = Math.max(0, 1 - s.life / s.maxLife);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(s.x, s.y);
            ctx.rotate(s.rot);
            ctx.fillStyle = s.color;
            if (s.shard) {
              ctx.fillRect(-s.size, -s.size * 0.45, s.size * 2, s.size * 0.9);
            } else {
              ctx.beginPath();
              ctx.arc(0, 0, s.size * 0.7, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }

          // Floating Score & Event Callouts
          for (const f of floatsRef.current) {
            const t = f.life / f.maxLife;
            const alpha = t > 0.65 ? 1 - (t - 0.65) / 0.35 : 1;
            const pop = t < 0.14 ? 0.7 + (t / 0.14) * 0.4 : 1.05 - t * 0.1;
            ctx.save();
            ctx.globalAlpha = Math.max(0, alpha);
            ctx.translate(f.x, f.y);
            ctx.scale(f.scale * pop, f.scale * pop);
            ctx.font = '800 15px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.lineWidth = 3.5;
            ctx.strokeStyle = 'rgba(6, 10, 19, 0.9)';
            ctx.strokeText(f.text, 0, 0);
            ctx.fillStyle = f.color;
            ctx.fillText(f.text, 0, 0);
            ctx.restore();
          }

          // Comic Voice-Announcer Hype Banner Pop
          if (bannerRef.current) {
            const bn = bannerRef.current;
            const t = bn.life / bn.maxLife;
            const alpha = t < 0.12 ? t / 0.12 : t > 0.72 ? 1 - (t - 0.72) / 0.28 : 1;
            const popScale = t < 0.14 ? 0.8 + (t / 0.14) * 0.26 : 1.02;
            ctx.save();
            ctx.globalAlpha = Math.max(0, alpha);
            ctx.translate(CANVAS_W / 2, 34);
            ctx.scale(popScale, popScale);
            ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.lineWidth = 4.5;
            ctx.strokeStyle = 'rgba(6, 10, 19, 0.92)';
            ctx.strokeText(bn.text, 0, 0);
            ctx.fillStyle = bn.color;
            ctx.fillText(bn.text, 0, 0);
            ctx.restore();
          }

          // Full-Screen Energy Flash Overlay
          if (screenFlashRef.current.alpha > 0.01) {
            ctx.fillStyle = screenFlashRef.current.color;
            ctx.globalAlpha = screenFlashRef.current.alpha;
            ctx.fillRect(-16, -16, CANVAS_W + 32, CANVAS_H + 32);
            ctx.globalAlpha = 1;
          }

          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(rafId);
  }, [finishGame, l, spawnDrone, syncTarget]);

  const highScore = state.arcade.records['port-invaders']?.highScore ?? 0;
  const currentRank = getPortInvadersRank(combo);

  return (
    <ArcadeGameShell
      title="Port Invaders"
      subtitle={
        isDe
          ? 'Laser-Action, Boss-Mutterschiffe & Power-Ups für alle 28 IHK-Ports'
          : 'Laser action, Boss motherships & power-ups across 28 IHK ports'
      }
      paused={phase === 'PAUSED'}
      onTogglePause={
        phase === 'PLAYING' || phase === 'PAUSED'
          ? () => setPhase((p) => (p === 'PLAYING' ? 'PAUSED' : 'PLAYING'))
          : undefined
      }
      onRestart={phase !== 'TITLE' ? startGame : undefined}
      hud={
        <>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            {score.toLocaleString()}
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="tabular-nums">
            {isDe ? 'Welle' : 'Wave'} {wave}
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span className="inline-flex items-center gap-1 text-rose-500 tabular-nums">
            <Heart className="w-3.5 h-3.5 fill-current" />
            {lives}
          </span>
          {combo >= 2 && (
            <>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span
                className="font-bold inline-flex items-center gap-1 tabular-nums"
                style={{ color: currentRank.color }}
              >
                {currentRank.isPortKing && <Crown className="w-3.5 h-3.5" />}
                ×{combo}
              </span>
            </>
          )}
        </>
      }
    >
      <div className="space-y-4">
        {/* Live Hype Status Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
          <div className="flex flex-wrap items-center gap-3 tabular-nums">
            <span className="font-mono font-bold" style={{ color: currentRank.color }}>
              {l(currentRank.title)}
            </span>
            {freezeSec > 0 && (
              <span className="inline-flex items-center gap-1 font-semibold text-sky-500">
                <Snowflake className="w-3.5 h-3.5" />
                Cryo {freezeSec.toFixed(1)}s
              </span>
            )}
            {feverSec > 0 && (
              <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                <Flame className="w-3.5 h-3.5" />
                ×2 Fever {feverSec.toFixed(1)}s
              </span>
            )}
          </div>
        </div>

        {/* 60-FPS HiDPI Space Battle Canvas */}
        <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#070B16] shadow-lg">
          <canvas
            ref={canvasRef}
            onPointerDown={handleCanvasPointerDown}
            className="w-full h-auto block aspect-[40/21] cursor-crosshair touch-manipulation"
            aria-label="Port Invaders Arena"
          />

          {/* Title / Pause / Game Over Overlay */}
          {phase !== 'PLAYING' && (
            <div className="absolute inset-0 bg-slate-950/82 backdrop-blur-xs flex items-center justify-center p-6">
              <div className="max-w-md text-center space-y-4 text-white">
                {phase === 'TITLE' && (
                  <>
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-sky-400">
                      <Shield className="w-4 h-4" />
                      <span>PORT DEFENSE ARCADE 2.0</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                      Port Invaders
                    </h2>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {isDe
                        ? 'Ziele per Klick oder automatisch, feuere den exakten Port (Tasten 1–4), schnapp Power-Up-Kapseln, zerlege alle 3 Wellen das Boss-Mutterschiff und hol dir die Port-King-Krone!'
                        : 'Auto-lock or tap any ship, fire the exact port (keys 1–4), grab power-up capsules, destroy Boss motherships every 3 waves, and claim the Port King crown!'}
                    </p>
                    {highScore > 0 && (
                      <div className="text-xs font-mono text-amber-300 tabular-nums">
                        Highscore: {highScore.toLocaleString()}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={startGame}
                      className="btn-accent px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Play className="w-4 h-4" />
                      {isDe ? 'Welle 1 starten' : 'Start Wave 1'}
                    </button>
                  </>
                )}

                {phase === 'PAUSED' && (
                  <>
                    <h2 className="font-display text-2xl font-extrabold">
                      {isDe ? 'Pausiert' : 'Paused'}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setPhase('PLAYING')}
                      className="btn-accent px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Play className="w-4 h-4" />
                      {isDe ? 'Weiter spielen' : 'Resume'}
                    </button>
                  </>
                )}

                {phase === 'GAMEOVER' && (
                  <>
                    <div className="text-xs font-mono text-amber-400">
                      {isNewRecord
                        ? isDe
                          ? 'NEUER HIGHSCORE — PORT KING!'
                          : 'NEW HIGHSCORE — PORT KING!'
                        : isDe
                          ? 'RUNDE BEENDET'
                          : 'RUN COMPLETE'}
                    </div>
                    <h2 className="font-display text-3xl font-extrabold tabular-nums">
                      {score.toLocaleString()} {isDe ? 'Punkte' : 'Points'}
                    </h2>
                    <p className="text-sm text-slate-300 tabular-nums">
                      {isDe ? 'Welle' : 'Wave'} {wave} · {isDe ? 'Beste Combo' : 'Best Combo'} ×{bestCombo} · +{xpAwarded} XP
                    </p>
                    <button
                      type="button"
                      onClick={startGame}
                      className="btn-accent px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      {isDe ? 'Nochmal spielen' : 'Play Again'}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Tactile Weapon Deck & Orbital Mega-Laser */}
        <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {lockedTarget
                ? lockedTarget.kind === 'boss'
                  ? `${lockedTarget.bossName} (${lockedTarget.bossShieldLeft} ${isDe ? 'Schilde' : 'shields'}) → ${lockedTarget.def.protocol} (${l(lockedTarget.def.role)})`
                  : `${isDe ? 'Ziel erfasst:' : 'Target locked:'} ${lockedTarget.def.protocol} (${l(lockedTarget.def.role)})${lockedTarget.powerUpTag ? ` · ★ ${lockedTarget.powerUpTag}` : ''}`
                : isDe
                  ? 'Warte auf Ziel…'
                  : 'Waiting for target…'}
            </span>
            <button
              type="button"
              disabled={phase !== 'PLAYING' || superCharge < 5}
              onClick={handleSuperLaser}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed tabular-nums ${
                superCharge >= 5
                  ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-sm'
                  : 'btn-secondary'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>
                {isDe ? 'Orbital-Laser [SPACE]' : 'Orbital Laser [SPACE]'} ({superCharge}/5)
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ammoOptions.map((port, idx) => {
              const isWrong = wrongFlashPort === port;
              return (
                <button
                  key={`${port}-${idx}`}
                  type="button"
                  disabled={phase !== 'PLAYING'}
                  onClick={() => handleFirePort(port)}
                  className={`min-h-[54px] px-4 py-3 rounded-xl border transition-all flex items-center justify-between font-mono cursor-pointer disabled:opacity-40 active:scale-[0.97] ${
                    isWrong
                      ? 'bg-rose-500/15 border-rose-500 text-rose-500'
                      : 'surface-inset hover:border-[var(--accent-border)]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 font-extrabold text-base text-slate-900 dark:text-slate-50 tabular-nums">
                    <Zap className="w-4 h-4 text-[var(--accent-primary)]" />
                    :{port}
                  </span>
                  <span className="text-xs text-slate-400 hidden sm:inline">[{idx + 1}]</span>
                </button>
              );
            })}
          </div>

          {lastTip && (
            <div className="text-xs text-slate-600 dark:text-slate-300 pt-0.5">{lastTip}</div>
          )}
        </div>
      </div>
    </ArcadeGameShell>
  );
}
