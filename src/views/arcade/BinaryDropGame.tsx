import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Binary,
  CornerDownLeft,
  Crown,
  Flame,
  Heart,
  Play,
  RotateCcw,
  Snowflake,
  Sparkles,
  Trash2,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  BINARY_DROP_POWERUPS,
  BIT_WEIGHTS,
  applyAutoBitForge,
  computeBowlWidth,
  decomposeToBits,
  formatBinary8,
  generateBinaryDropTarget,
  getBinaryDropRank,
  stepSelectedBitIndex,
  toggleBitAt,
  type BinaryDropPowerUpKind,
  type BinaryDropTarget,
  type BitWeight,
} from '../../engine/binaryDropEngine';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { ArcadeGameShell } from '../../components/arcade/ArcadeGameShell';

type Phase = 'TITLE' | 'PLAYING' | 'PAUSED' | 'GAMEOVER';

interface TargetDrop {
  id: number;
  target: BinaryDropTarget;
  x: number;
  y: number;
  speed: number;
  spawnTime: number;
  pulse: number;
}

interface PowerUpDrop {
  id: number;
  kind: BinaryDropPowerUpKind;
  x: number;
  y: number;
  vy: number;
  phase: number;
}

interface ForgeFlight {
  id: number;
  weight: BitWeight;
  adding: boolean;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  t: number;
  duration: number;
  color: string;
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
  shard?: boolean;
  rot: number;
  vRot: number;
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

interface FloatingLabel {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  scale: number;
}

interface MatrixColumn {
  x: number;
  y: number;
  speed: number;
  char: string;
  alpha: number;
}

interface HypeBanner {
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

const W = 800;
const H = 460;
const FLOOR_Y = H - 30;
const RUNNER_SPEED = 490;
const GRAVITY = 1080;
const JUMP_VY = -390;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

export function BinaryDropGame() {
  const { state, recordArcadeResult } = useGameStore();
  const { language, l } = useTranslation();
  const isDe = language === 'de';

  const [phase, setPhase] = useState<Phase>('TITLE');
  const [bowlBits, setBowlBits] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0]);
  // Default selected bit index = 4 (Bit 8 — nice middle starting point for ↑/↓!)
  const [selectedBitIdx, setSelectedBitIdx] = useState<number>(4);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(4);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [cleared, setCleared] = useState(0);
  const [activeTarget, setActiveTarget] = useState<BinaryDropTarget | null>(null);
  const [freezeLeft, setFreezeLeft] = useState(0);
  const [formulaFeedback, setFormulaFeedback] = useState<{
    text: string;
    tone: 'info' | 'good' | 'bad';
  }>({ text: '', tone: 'info' });
  const [xpAwarded, setXpAwarded] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<Phase>(phase);
  phaseRef.current = phase;
  const langRef = useRef(language);
  langRef.current = language;

  const gameRef = useRef({
    // Expressive Cyber-Runner ("Männchen") + Overhead Morphing Bowl ("Schale")
    charX: W / 2,
    charY: FLOOR_Y,
    charVx: 0,
    charVy: 0,
    facing: 1 as 1 | -1,
    runCycle: 0,
    bowlWidth: 52,
    bowlSquash: 0,
    bowlFlash: 0,
    dizzyTimer: 0,
    celebrateTimer: 0,
    pointerTargetX: null as number | null,
    keys: { left: false, right: false },

    // Manual Bit-Forge state (user builds the bowl size actively!)
    bits: [0, 0, 0, 0, 0, 0, 0, 0],
    selectedBitIdx: 4,
    dronePulse: 0,

    // Active world entities (no RNG bit orbs — only Target Drops & tactical Power-Ups!)
    targets: [] as TargetDrop[],
    powerUps: [] as PowerUpDrop[],
    forgeFlights: [] as ForgeFlight[],
    sparks: [] as Spark[],
    shockwaves: [] as Shockwave[],
    labels: [] as FloatingLabel[],
    matrixCols: Array.from({ length: 34 }, (_, i) => ({
      x: (i + 0.5) * (W / 34),
      y: (i * 47) % H,
      speed: 26 + (i % 5) * 14,
      char: i % 2 === 0 ? '1' : '0',
      alpha: 0.06 + (i % 4) * 0.03,
    })) as MatrixColumn[],
    hypeBanner: null as HypeBanner | null,

    // Timers
    targetSpawnTimer: 0.25,
    powerUpCooldown: 16,
    freezeTimer: 0,
    screenShake: 0,
    bgTime: 0,
    uiSyncTimer: 0,
    nextId: 1,

    // Run stats
    score: 0,
    level: 1,
    lives: 4,
    combo: 0,
    bestCombo: 0,
    cleared: 0,
    finished: false,
  });

  const currentBowlVal = bowlBits.reduce((acc, b, i) => acc + (b ? BIT_WEIGHTS[i] : 0), 0);

  const pushBanner = useCallback((text: string, color: string) => {
    gameRef.current.hypeBanner = {
      text: text.toUpperCase(),
      color,
      life: 1.65,
      maxLife: 1.65,
    };
  }, []);

  const spawnBurst = useCallback(
    (x: number, y: number, color: string, count: number, withShards = true) => {
      const g = gameRef.current;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 75 + Math.random() * 210;
        const life = 0.36 + Math.random() * 0.4;
        g.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 40,
          life,
          maxLife: life,
          size: withShards && i % 3 === 0 ? 4.5 + Math.random() * 3 : 2.2 + Math.random() * 2.2,
          color,
          shard: withShards && i % 3 === 0,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 14,
        });
      }
      if (g.sparks.length > 210) {
        g.sparks.splice(0, g.sparks.length - 210);
      }
    },
    []
  );

  const spawnTargetDrop = useCallback(() => {
    const g = gameRef.current;
    const target = generateBinaryDropTarget(g.level);
    const lanes = [145, 275, 400, 525, 655];
    const occupiedLanes = new Set(g.targets.map((t) => Math.round(t.x)));
    const freeLanes = lanes.filter((lx) => !occupiedLanes.has(lx));
    const pool = freeLanes.length > 0 ? freeLanes : lanes;
    const x = pool[Math.floor(Math.random() * pool.length)];
    // Fair, escalating descent speed tailored for manual bit-forging + sprinting under the drop!
    const speed = Math.min(54, 24 + (g.level - 1) * 3.8);
    g.targets.push({
      id: g.nextId++,
      target,
      x,
      y: 36,
      speed,
      spawnTime: performance.now(),
      pulse: Math.random() * Math.PI * 2,
    });
    setActiveTarget(g.targets[0]?.target ?? target);
  }, []);

  // Step the Bit-Forge Selector up (bigger bit: 1->2->...->128) or down (smaller: 128->...->1)
  const stepSelector = useCallback((direction: 'bigger' | 'smaller') => {
    const g = gameRef.current;
    if (phaseRef.current !== 'PLAYING') return;
    const nextIdx = stepSelectedBitIndex(g.selectedBitIdx, direction);
    if (nextIdx !== g.selectedBitIdx) {
      g.selectedBitIdx = nextIdx;
      g.dronePulse = 1;
      setSelectedBitIdx(nextIdx);
      audioEngine.playArcadeSwitch(7 - nextIdx);
    }
  }, []);

  // Forge (insert) or extract (remove) a specific bit into/out of the overhead bowl!
  const forgeBitAt = useCallback(
    (bitIdx: number) => {
      const g = gameRef.current;
      if (phaseRef.current !== 'PLAYING') return;
      const safeIdx = Math.max(0, Math.min(7, bitIdx));
      g.selectedBitIdx = safeIdx;
      setSelectedBitIdx(safeIdx);

      const { nextBits, added, weight } = toggleBitAt(g.bits, safeIdx);
      g.bits = nextBits;
      setBowlBits(nextBits);

      const newVal = nextBits.reduce((acc, b, i) => acc + (b ? BIT_WEIGHTS[i] : 0), 0);
      const matchedNow = g.targets.some((t) => t.target.value === newVal) && newVal > 0;
      const bowlY = g.charY - 56;
      const droneX = g.charX + g.facing * (Math.max(36, g.bowlWidth / 2) + 20);
      const droneY = g.charY - 34;

      if (added) {
        g.bowlSquash = 7.5;
        g.bowlFlash = 1;
        g.dronePulse = 1;
        audioEngine.playArcadeBitCatch(safeIdx, matchedNow);

        // Launch a glowing bit-block from the Bit-Drone straight into the overhead bowl!
        g.forgeFlights.push({
          id: g.nextId++,
          weight,
          adding: true,
          startX: droneX,
          startY: droneY,
          endX: g.charX,
          endY: bowlY,
          t: 0,
          duration: 0.2,
          color: matchedNow ? '#FACC15' : weight >= 16 ? '#38BDF8' : '#34D399',
        });

        spawnBurst(
          g.charX,
          bowlY,
          matchedNow ? '#FACC15' : weight >= 16 ? '#38BDF8' : '#34D399',
          matchedNow ? 18 : 10,
          true
        );
        g.shockwaves.push({
          x: g.charX,
          y: bowlY,
          radius: 8,
          maxRadius: matchedNow ? 88 : 42,
          life: 0.34,
          maxLife: 0.34,
          color: matchedNow ? '#FACC15' : '#38BDF8',
          lineWidth: matchedNow ? 3.5 : 2,
        });
        g.labels.push({
          x: g.charX,
          y: bowlY - 20,
          vy: -44,
          text: matchedNow
            ? langRef.current === 'de'
              ? `+${weight} · SCHALE PASST!`
              : `+${weight} · EXACT FIT!`
            : `+${weight}`,
          color: matchedNow ? '#FACC15' : '#7DD3FC',
          life: matchedNow ? 1.0 : 0.65,
          maxLife: matchedNow ? 1.0 : 0.65,
          scale: matchedNow ? 1.15 : 0.95,
        });
      } else {
        g.bowlSquash = -5;
        g.dronePulse = 0.7;
        audioEngine.playArcadeBowlFlush();

        // Eject bit-block outward from the bowl
        g.forgeFlights.push({
          id: g.nextId++,
          weight,
          adding: false,
          startX: g.charX,
          startY: bowlY,
          endX: droneX,
          endY: droneY - 10,
          t: 0,
          duration: 0.2,
          color: '#FB7185',
        });

        spawnBurst(g.charX, bowlY, '#FB7185', 8, false);
        g.labels.push({
          x: g.charX,
          y: bowlY - 18,
          vy: -36,
          text: `−${weight}`,
          color: '#FDA4AF',
          life: 0.6,
          maxLife: 0.6,
          scale: 0.9,
        });
      }
    },
    [spawnBurst]
  );

  const triggerJumpSlam = useCallback(() => {
    const g = gameRef.current;
    if (phaseRef.current !== 'PLAYING') return;
    if (g.charY >= FLOOR_Y - 1) {
      g.charVy = JUMP_VY;
      audioEngine.playArcadePaddleSnap(false);
      spawnBurst(g.charX, FLOOR_Y, '#38BDF8', 8, false);
    }
  }, [spawnBurst]);

  const flushBowl = useCallback(() => {
    const g = gameRef.current;
    if (phaseRef.current !== 'PLAYING') return;
    if (!g.bits.some((b) => b === 1)) return;
    g.bits = [0, 0, 0, 0, 0, 0, 0, 0];
    setBowlBits([0, 0, 0, 0, 0, 0, 0, 0]);
    g.bowlSquash = -6;
    audioEngine.playArcadeBowlFlush();
    spawnBurst(g.charX, g.charY - 56, '#94A3B8', 11, false);
    g.labels.push({
      x: g.charX,
      y: g.charY - 78,
      vy: -38,
      text: langRef.current === 'de' ? 'SCHALE GELEERT' : 'BOWL FLUSHED',
      color: '#CBD5E1',
      life: 0.7,
      maxLife: 0.7,
      scale: 0.9,
    });
  }, [spawnBurst]);

  const finishGame = useCallback(() => {
    const g = gameRef.current;
    if (g.finished) return;
    g.finished = true;
    phaseRef.current = 'GAMEOVER';
    setPhase('GAMEOVER');

    const xp = Math.min(200, Math.max(15, Math.round(g.score / 22) + g.cleared * 5));
    const res = recordArcadeResult({
      gameId: 'binary-drop',
      score: g.score,
      xpEarned: xp,
      bestMetric: `${g.cleared} Drops · ${g.bestCombo}×`,
    });
    setScore(g.score);
    setCleared(g.cleared);
    setBestCombo(g.bestCombo);
    setXpAwarded(res.xpAwarded);
    setIsNewRecord(res.isNewHighScore);

    if (res.isNewHighScore && g.score > 0) {
      audioEngine.playArcadeFanfare();
    } else {
      audioEngine.playArcadeShield();
    }
  }, [recordArcadeResult]);

  const startGame = useCallback(() => {
    const g = gameRef.current;
    g.charX = W / 2;
    g.charY = FLOOR_Y;
    g.charVx = 0;
    g.charVy = 0;
    g.facing = 1;
    g.runCycle = 0;
    g.bowlWidth = 52;
    g.bowlSquash = 0;
    g.bowlFlash = 0;
    g.dizzyTimer = 0;
    g.celebrateTimer = 0;
    g.pointerTargetX = null;
    g.keys = { left: false, right: false };
    g.bits = [0, 0, 0, 0, 0, 0, 0, 0];
    g.selectedBitIdx = 4; // Start on Bit 8
    g.dronePulse = 0;
    g.targets = [];
    g.powerUps = [];
    g.forgeFlights = [];
    g.sparks = [];
    g.shockwaves = [];
    g.labels = [];
    g.hypeBanner = null;
    g.targetSpawnTimer = 0.2;
    g.powerUpCooldown = 16;
    g.freezeTimer = 0;
    g.screenShake = 0;
    g.score = 0;
    g.level = 1;
    g.lives = 4;
    g.combo = 0;
    g.bestCombo = 0;
    g.cleared = 0;
    g.finished = false;

    setBowlBits([0, 0, 0, 0, 0, 0, 0, 0]);
    setSelectedBitIdx(4);
    setScore(0);
    setLevel(1);
    setLives(4);
    setCombo(0);
    setBestCombo(0);
    setCleared(0);
    setFreezeLeft(0);
    setFormulaFeedback({ text: '', tone: 'info' });
    setXpAwarded(0);
    setIsNewRecord(false);

    phaseRef.current = 'PLAYING';
    setPhase('PLAYING');
    audioEngine.playArcadePowerup();
    spawnTargetDrop();
    pushBanner(
      langRef.current === 'de'
        ? '↑/↓ BIT WÄHLEN · ENTER REINLEGEN · ←/→ FANGEN!'
        : '↑/↓ PICK BIT · ENTER FORGE · ←/→ CATCH!',
      '#38BDF8'
    );
  }, [pushBanner, spawnTargetDrop]);

  // Keyboard Controls:
  // ←/→ or A/D = Run left/right
  // ↑/↓ or W/S = Select bigger / smaller Bit-Block (1..128)
  // Enter = Forge (put in) / Extract (take out) selected Bit-Block
  // 1-8 = Instant toggle bit 128..1
  // Space = Jet-Boot Jump-Slam
  // Backspace / C / 0 = Empty bowl
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'p' || e.key === 'P') {
        if (phaseRef.current === 'PLAYING' || phaseRef.current === 'PAUSED') {
          setPhase((p) => (p === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
        }
        return;
      }
      if (phaseRef.current !== 'PLAYING') return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        gameRef.current.keys.left = true;
        gameRef.current.pointerTargetX = null;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        gameRef.current.keys.right = true;
        gameRef.current.pointerTargetX = null;
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        stepSelector('bigger');
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        stepSelector('smaller');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        forgeBitAt(gameRef.current.selectedBitIdx);
      } else if (e.key === ' ') {
        e.preventDefault();
        triggerJumpSlam();
      } else if (e.key === 'Backspace' || e.key === 'c' || e.key === 'C' || e.key === '0') {
        e.preventDefault();
        flushBowl();
      } else {
        const n = Number(e.key);
        if (Number.isInteger(n) && n >= 1 && n <= 8) {
          forgeBitAt(n - 1);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        gameRef.current.keys.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        gameRef.current.keys.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [flushBowl, forgeBitAt, stepSelector, triggerJumpSlam]);

  // Main 60-FPS Cyber-Runner & Manual Bit-Bowl Forge Renderer
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const getBowlValue = (bits: number[]) =>
      bits.reduce((acc, b, i) => acc + (b ? BIT_WEIGHTS[i] : 0), 0);

    const loop = (ts: number) => {
      const dt = Math.min(0.045, (ts - lastTs) / 1000);
      lastTs = ts;

      const g = gameRef.current;
      g.bgTime += dt;

      // Animate subtle background binary rain
      for (const col of g.matrixCols) {
        col.y += col.speed * dt * (g.combo >= 6 ? 1.65 : 1);
        if (col.y > H + 16) {
          col.y = -16;
          col.char = Math.random() < 0.5 ? '0' : '1';
        }
      }

      if (phaseRef.current === 'PLAYING') {
        // Timers
        if (g.freezeTimer > 0) g.freezeTimer = Math.max(0, g.freezeTimer - dt);
        if (g.bowlFlash > 0) g.bowlFlash = Math.max(0, g.bowlFlash - dt * 3);
        if (g.dronePulse > 0) g.dronePulse = Math.max(0, g.dronePulse - dt * 4);
        if (g.dizzyTimer > 0) g.dizzyTimer = Math.max(0, g.dizzyTimer - dt);
        if (g.celebrateTimer > 0) g.celebrateTimer = Math.max(0, g.celebrateTimer - dt);
        if (g.screenShake > 0) g.screenShake = Math.max(0, g.screenShake - dt * 28);
        g.bowlSquash *= Math.pow(0.001, dt);

        // Character Horizontal Movement (Keyboard OR smooth Pointer Tracking)
        let targetVx = 0;
        if (g.keys.left) targetVx -= RUNNER_SPEED;
        if (g.keys.right) targetVx += RUNNER_SPEED;
        if (targetVx === 0 && g.pointerTargetX !== null) {
          const diff = g.pointerTargetX - g.charX;
          if (Math.abs(diff) > 3) {
            targetVx = Math.max(-RUNNER_SPEED * 1.15, Math.min(RUNNER_SPEED * 1.15, diff * 11));
          }
        }
        g.charVx += (targetVx - g.charVx) * Math.min(1, dt * 18);
        g.charX += g.charVx * dt;

        // Smooth Bowl Width interpolation based on player-forged bits!
        const bowlVal = getBowlValue(g.bits);
        const activeCount = g.bits.filter((b) => b === 1).length;
        const desiredW = computeBowlWidth(bowlVal, activeCount);
        g.bowlWidth += (desiredW - g.bowlWidth) * Math.min(1, dt * 12);

        const halfMargin = Math.max(42, g.bowlWidth / 2 + 12);
        g.charX = Math.max(halfMargin, Math.min(W - halfMargin, g.charX));
        if (Math.abs(g.charVx) > 25) {
          g.facing = g.charVx > 0 ? 1 : -1;
          g.runCycle += dt * (Math.abs(g.charVx) * 0.042);
          if (g.charY >= FLOOR_Y - 1 && Math.random() < 0.28) {
            g.sparks.push({
              x: g.charX - g.facing * 8,
              y: FLOOR_Y,
              vx: -g.facing * (35 + Math.random() * 45),
              vy: -(18 + Math.random() * 35),
              life: 0.24,
              maxLife: 0.24,
              size: 2,
              color: '#38BDF8',
              rot: 0,
              vRot: 0,
            });
          }
        }

        // Character Jet-Boot Jump-Slam Physics
        if (g.charY < FLOOR_Y || g.charVy < 0) {
          g.charVy += GRAVITY * dt;
          g.charY += g.charVy * dt;
          if (g.charVy < 0 && Math.random() < 0.7) {
            g.sparks.push({
              x: g.charX + (Math.random() - 0.5) * 14,
              y: g.charY - 2,
              vx: (Math.random() - 0.5) * 35,
              vy: 85 + Math.random() * 60,
              life: 0.2,
              maxLife: 0.2,
              size: 2.8,
              color: '#F59E0B',
              rot: 0,
              vRot: 0,
            });
          }
          if (g.charY >= FLOOR_Y) {
            g.charY = FLOOR_Y;
            g.charVy = 0;
          }
        }

        const bowlCenterY = g.charY - 56 + g.bowlSquash;
        const bowlHalfW = g.bowlWidth / 2;

        // 1. Spawn Heavy Target Drops (1 active in Levels 1-3, up to 2 from Level 4+)
        const maxTargets = g.level >= 4 ? 2 : 1;
        g.targetSpawnTimer -= dt;
        if (g.targets.length === 0 || (g.targetSpawnTimer <= 0 && g.targets.length < maxTargets)) {
          spawnTargetDrop();
          g.targetSpawnTimer = Math.max(6.2, 10.5 - g.level * 0.6);
        }

        // 2. Restrained Tactical Power-Up Spawner (max 1 every ~18s)
        g.powerUpCooldown -= dt;
        if (g.powerUpCooldown <= 0 && g.powerUps.length === 0) {
          const kinds: BinaryDropPowerUpKind[] =
            g.lives < 4 ? ['freeze', 'autobit', 'heal'] : ['freeze', 'autobit'];
          const kind = kinds[Math.floor(Math.random() * kinds.length)];
          g.powerUps.push({
            id: g.nextId++,
            kind,
            x: 90 + Math.random() * (W - 180),
            y: -16,
            vy: 108,
            phase: 0,
          });
          g.powerUpCooldown = 19;
        }

        // 3. Update Flying Bit-Forge Projectiles
        for (let i = g.forgeFlights.length - 1; i >= 0; i--) {
          const ff = g.forgeFlights[i];
          ff.t += dt / ff.duration;
          if (ff.t >= 1) {
            g.forgeFlights.splice(i, 1);
          }
        }

        // 4. Update Power-Up Drops
        for (let i = g.powerUps.length - 1; i >= 0; i--) {
          const pu = g.powerUps[i];
          pu.phase += dt * 6;
          pu.y += pu.vy * dt;
          const caught =
            Math.abs(pu.x - g.charX) <= bowlHalfW + 18 &&
            Math.abs(pu.y - bowlCenterY) <= 24;

          if (caught) {
            const meta = BINARY_DROP_POWERUPS[pu.kind];
            if (pu.kind === 'freeze') {
              g.freezeTimer = Math.max(g.freezeTimer, meta.durationSec);
              audioEngine.playArcadeFreeze();
              pushBanner(l(meta.title), meta.color);
            } else if (pu.kind === 'autobit') {
              const lowest = [...g.targets].sort((a, b) => b.y - a.y)[0];
              if (lowest) {
                const res = applyAutoBitForge(lowest.target.value, g.bits);
                if (res.changedWeight !== null) {
                  g.bits = res.nextBits;
                  setBowlBits(res.nextBits);
                  g.bowlSquash = 9;
                  g.bowlFlash = 1;
                  const newVal = getBowlValue(res.nextBits);
                  const matched = g.targets.some((t) => t.target.value === newVal);
                  audioEngine.playArcadeBitCatch(Math.max(0, res.bitIndex), matched);
                  pushBanner(
                    `${res.added ? '+' : '−'}${res.changedWeight} AUTO-BIT!`,
                    meta.color
                  );
                } else {
                  g.score += 100;
                  audioEngine.playArcadePowerup();
                  pushBanner('AUTO-BIT BONUS +100!', meta.color);
                }
              }
            } else if (pu.kind === 'heal') {
              g.lives = Math.min(4, g.lives + 1);
              setLives(g.lives);
              audioEngine.playArcadePowerup();
              pushBanner(l(meta.title), meta.color);
            }
            spawnBurst(pu.x, bowlCenterY, meta.color, 18, true);
            g.shockwaves.push({
              x: pu.x,
              y: bowlCenterY,
              radius: 8,
              maxRadius: 82,
              life: 0.44,
              maxLife: 0.44,
              color: meta.color,
              lineWidth: 3,
            });
            g.powerUps.splice(i, 1);
          } else if (pu.y > H + 24) {
            g.powerUps.splice(i, 1);
          }
        }

        // 5. Update Heavy Target Drops & Bowl Slam-Catch Resolution!
        const dropSpeedFactor = g.freezeTimer > 0 ? 0.34 : 1;
        const liveBowlVal = getBowlValue(g.bits);
        const isAirborne = g.charY < FLOOR_Y - 12;

        for (let i = g.targets.length - 1; i >= 0; i--) {
          const blk = g.targets[i];
          blk.pulse += dt * 4.5;
          blk.y += blk.speed * dropSpeedFactor * dt;

          const hitBowlX = Math.abs(blk.x - g.charX) <= Math.max(bowlHalfW + 22, 54);
          const hitBowlY = blk.y + 24 >= bowlCenterY - 8 && blk.y - 24 <= bowlCenterY + 18;

          if (hitBowlX && hitBowlY) {
            const decomp = decomposeToBits(blk.target.value).join(' + ');
            const binStr = formatBinary8(blk.target.value);

            if (liveBowlVal === blk.target.value) {
              // PERFECTLY FORGED BOWL — SLAM CATCH!!
              const elapsedSec = (performance.now() - blk.spawnTime) / 1000;
              const speedMult = elapsedSec <= 5 ? 1.5 : 1;
              const airBonus = isAirborne ? 1.25 : 1;
              g.combo += 1;
              if (g.combo > g.bestCombo) g.bestCombo = g.combo;
              g.cleared += 1;

              const rank = getBinaryDropRank(g.combo);
              const gained = Math.round(180 * rank.multiplier * speedMult * airBonus);
              g.score += gained;

              g.bowlSquash = 14;
              g.bowlFlash = 1;
              g.celebrateTimer = 0.65;
              g.screenShake = Math.max(g.screenShake, rank.isOverdrive ? 8 : 5.5);

              // Clear bowl cleanly for the next drop
              g.bits = [0, 0, 0, 0, 0, 0, 0, 0];
              setBowlBits([0, 0, 0, 0, 0, 0, 0, 0]);

              audioEngine.playArcadeBowlCatch(g.combo);
              const burstColor = rank.isKing
                ? '#FACC15'
                : blk.target.mode === 'HEX'
                  ? '#C084FC'
                  : '#34D399';
              spawnBurst(blk.x, bowlCenterY, burstColor, 32, true);
              g.shockwaves.push(
                {
                  x: blk.x,
                  y: bowlCenterY,
                  radius: 10,
                  maxRadius: 138,
                  life: 0.55,
                  maxLife: 0.55,
                  color: burstColor,
                  lineWidth: 4,
                },
                {
                  x: blk.x,
                  y: bowlCenterY,
                  radius: 6,
                  maxRadius: 85,
                  life: 0.38,
                  maxLife: 0.38,
                  color: '#FFFFFF',
                  lineWidth: 2,
                }
              );
              g.labels.push({
                x: blk.x,
                y: bowlCenterY - 28,
                vy: -56,
                text: isAirborne
                  ? `AIR-SLAM! +${gained}`
                  : `PERFEKT! +${gained}`,
                color: burstColor,
                life: 1.05,
                maxLife: 1.05,
                scale: 1.22,
              });

              setFormulaFeedback({
                text: `✓ ${blk.target.label} = ${decomp} = ${binStr}₂`,
                tone: 'good',
              });

              // Level up every 4 catches
              const nextLvl = 1 + Math.floor(g.cleared / 4);
              if (nextLvl > g.level) {
                g.level = nextLvl;
                setLevel(nextLvl);
                audioEngine.playLevelUp();
                pushBanner(
                  nextLvl === 2
                    ? langRef.current === 'de'
                      ? 'LEVEL 2 · HEX-DROPS AKTIV!'
                      : 'LEVEL 2 · HEX DROPS ONLINE!'
                    : `LEVEL ${nextLvl}!`,
                  '#C084FC'
                );
              } else if (g.combo === 10) {
                pushBanner('BINARY KING ×3!', '#FACC15');
              } else if (g.combo === 6) {
                pushBanner('HEX OVERDRIVE ×2!', '#E879F9');
              } else if (g.combo === 3) {
                pushBanner('BYTE FORGER ×1.5!', '#38BDF8');
              }

              g.targets.splice(i, 1);
              continue;
            } else {
              // BOWL SIZE MISMATCH!
              const tooSmall = liveBowlVal < blk.target.value;
              g.lives -= 1;
              g.combo = 0;
              g.dizzyTimer = 0.7;
              g.bowlSquash = 12;
              g.screenShake = 11;
              setLives(Math.max(0, g.lives));
              setCombo(0);
              audioEngine.playArcadeShield();
              spawnBurst(blk.x, bowlCenterY, '#FB7185', 22, true);
              g.shockwaves.push({
                x: blk.x,
                y: bowlCenterY,
                radius: 8,
                maxRadius: 95,
                life: 0.45,
                maxLife: 0.45,
                color: '#FB7185',
                lineWidth: 3.5,
              });
              g.labels.push({
                x: blk.x,
                y: bowlCenterY - 26,
                vy: -44,
                text: tooSmall
                  ? langRef.current === 'de'
                    ? `SCHALE ZU KLEIN (${liveBowlVal} < ${blk.target.value})`
                    : `BOWL TOO SMALL (${liveBowlVal} < ${blk.target.value})`
                  : langRef.current === 'de'
                    ? `SCHALE ZU GROSS (${liveBowlVal} > ${blk.target.value})`
                    : `BOWL TOO BIG (${liveBowlVal} > ${blk.target.value})`,
                color: '#FB7185',
                life: 1.15,
                maxLife: 1.15,
                scale: 1.02,
              });
              setFormulaFeedback({
                text: `${langRef.current === 'de' ? 'Tipp:' : 'Formula:'} ${blk.target.label} = ${decomp} (${binStr}₂)`,
                tone: 'bad',
              });
              g.targets.splice(i, 1);
              if (g.lives <= 0) {
                finishGame();
                break;
              }
              continue;
            }
          }

          // Hit floor uncaught!
          if (blk.y + 24 >= FLOOR_Y) {
            const decomp = decomposeToBits(blk.target.value).join(' + ');
            const binStr = formatBinary8(blk.target.value);
            g.lives -= 1;
            g.combo = 0;
            g.screenShake = 10;
            setLives(Math.max(0, g.lives));
            setCombo(0);
            audioEngine.playArcadeShield();
            spawnBurst(blk.x, FLOOR_Y, '#EF4444', 20, true);
            g.shockwaves.push({
              x: blk.x,
              y: FLOOR_Y,
              radius: 8,
              maxRadius: 90,
              life: 0.42,
              maxLife: 0.42,
              color: '#EF4444',
              lineWidth: 3,
            });
            setFormulaFeedback({
              text: `${langRef.current === 'de' ? 'Verpasst!' : 'Missed!'} ${blk.target.label} = ${decomp} (${binStr}₂)`,
              tone: 'bad',
            });
            g.targets.splice(i, 1);
            if (g.lives <= 0) {
              finishGame();
              break;
            }
          }
        }

        if (phaseRef.current === 'PLAYING' && g.targets.length === 0) {
          spawnTargetDrop();
        }

        // Update VFX
        for (let i = g.sparks.length - 1; i >= 0; i--) {
          const s = g.sparks[i];
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vy += (s.shard ? 320 : 140) * dt;
          s.rot += s.vRot * dt;
          s.life -= dt;
          if (s.life <= 0) g.sparks.splice(i, 1);
        }
        for (let i = g.shockwaves.length - 1; i >= 0; i--) {
          const sw = g.shockwaves[i];
          sw.life -= dt;
          const p = 1 - Math.max(0, sw.life / sw.maxLife);
          sw.radius = sw.maxRadius * (0.14 + 0.86 * (1 - Math.pow(1 - p, 3)));
          if (sw.life <= 0) g.shockwaves.splice(i, 1);
        }
        for (let i = g.labels.length - 1; i >= 0; i--) {
          const lb = g.labels[i];
          lb.y += lb.vy * dt;
          lb.life -= dt;
          if (lb.life <= 0) g.labels.splice(i, 1);
        }
        if (g.hypeBanner) {
          g.hypeBanner.life -= dt;
          if (g.hypeBanner.life <= 0) g.hypeBanner = null;
        }

        // Throttled HUD sync
        g.uiSyncTimer += dt;
        if (g.uiSyncTimer >= 0.08) {
          g.uiSyncTimer = 0;
          setScore(g.score);
          setCombo(g.combo);
          setBestCombo(g.bestCombo);
          setCleared(g.cleared);
          setActiveTarget(g.targets[0]?.target ?? null);
          setFreezeLeft(Math.ceil(g.freezeTimer * 10) / 10);
        }
      }

      // =====================================================================
      // 60-FPS CYBER-RUNNER & SELF-FORGED BIT-BOWL RENDERER
      // =====================================================================
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
          canvas.width = W * dpr;
          canvas.height = H * dpr;
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          if (!prefersReducedMotion && g.screenShake > 0.2) {
            ctx.translate(
              (Math.random() - 0.5) * g.screenShake * 1.4,
              (Math.random() - 0.5) * g.screenShake * 1.4
            );
          }

          const rank = getBinaryDropRank(g.combo);
          const bowlVal = getBowlValue(g.bits);
          const primaryTarget =
            g.targets.length > 0 ? [...g.targets].sort((a, b) => b.y - a.y)[0] : null;
          const matchingTarget = g.targets.find((t) => t.target.value === bowlVal) ?? null;
          const isLockedOn = matchingTarget !== null && bowlVal > 0;
          const isOverload =
            !isLockedOn && primaryTarget !== null && bowlVal > primaryTarget.target.value;
          const isCryo = g.freezeTimer > 0;

          // 1. Cyber-Reactor Sky Backdrop
          const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
          if (isCryo) {
            bgGrad.addColorStop(0, '#041426');
            bgGrad.addColorStop(0.6, '#082644');
            bgGrad.addColorStop(1, '#041224');
          } else if (rank.isKing) {
            bgGrad.addColorStop(0, '#170E2E');
            bgGrad.addColorStop(0.6, '#1E123B');
            bgGrad.addColorStop(1, '#0E091E');
          } else {
            bgGrad.addColorStop(0, '#060A18');
            bgGrad.addColorStop(0.65, '#0D1530');
            bgGrad.addColorStop(1, '#070D1F');
          }
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, W, H);

          // Subtle Perspective Grid Lines
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.045)';
          ctx.lineWidth = 1;
          for (let gx = 80; gx < W; gx += 80) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, FLOOR_Y);
            ctx.stroke();
          }

          // Falling Binary Matrix Rain
          ctx.font = '700 12px ui-monospace, SFMono-Regular, monospace';
          ctx.textAlign = 'center';
          for (const col of g.matrixCols) {
            ctx.fillStyle = isCryo
              ? `rgba(125, 211, 252, ${col.alpha * 1.4})`
              : rank.isOverdrive
                ? `rgba(232, 121, 249, ${col.alpha * 1.4})`
                : `rgba(56, 189, 248, ${col.alpha})`;
            ctx.fillText(col.char, col.x, col.y);
          }

          // Neon Floor Runway
          const floorGrad = ctx.createLinearGradient(0, FLOOR_Y, 0, H);
          floorGrad.addColorStop(0, '#1E293B');
          floorGrad.addColorStop(1, '#020617');
          ctx.fillStyle = floorGrad;
          ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);

          ctx.strokeStyle = isLockedOn
            ? '#FACC15'
            : isOverload
              ? '#FB7185'
              : isCryo
                ? '#38BDF8'
                : '#6366F1';
          ctx.lineWidth = 2.5;
          ctx.shadowColor = ctx.strokeStyle;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.moveTo(0, FLOOR_Y);
          ctx.lineTo(W, FLOOR_Y);
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
          ctx.lineWidth = 1;
          for (let x = 20; x < W; x += 40) {
            ctx.beginPath();
            ctx.moveTo(x, FLOOR_Y + 4);
            ctx.lineTo(x, FLOOR_Y + 12);
            ctx.stroke();
          }

          const bowlCenterY = g.charY - 56 + g.bowlSquash;
          const bowlHalfW = g.bowlWidth / 2;

          // 2. Holographic Lock-On Tether Beam when Bowl Matches Target!
          if (matchingTarget && phaseRef.current === 'PLAYING') {
            ctx.save();
            ctx.strokeStyle = 'rgba(250, 204, 21, 0.58)';
            ctx.lineWidth = 2.8;
            ctx.setLineDash([8, 6]);
            ctx.shadowColor = '#FACC15';
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.moveTo(g.charX, bowlCenterY - 8);
            ctx.lineTo(matchingTarget.x, matchingTarget.y + 26);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          }

          // 3. Tactical Power-Up Drops
          for (const pu of g.powerUps) {
            const meta = BINARY_DROP_POWERUPS[pu.kind];
            ctx.save();
            ctx.translate(pu.x, pu.y);
            ctx.shadowColor = meta.color;
            ctx.shadowBlur = 16;
            ctx.fillStyle = meta.color;
            drawRoundedRect(ctx, -33, -12, 66, 24, 12);
            ctx.fill();
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.shadowBlur = 0;
            ctx.fillStyle = '#020617';
            ctx.font = '900 9.5px ui-monospace, SFMono-Regular, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(meta.shortTag, 0, 0.5);
            ctx.restore();
          }

          // 4. Heavy Falling Target Payload Drops (sized visually to match required bowl width!)
          for (const blk of g.targets) {
            const isHex = blk.target.mode === 'HEX';
            const isMatched = bowlVal === blk.target.value && bowlVal > 0;
            const targetNeededCount = decomposeToBits(blk.target.value).length;
            const targetGaugeW = computeBowlWidth(blk.target.value, targetNeededCount);
            const dangerRatio = Math.max(0, Math.min(1, (blk.y - 40) / (FLOOR_Y - 120)));

            ctx.save();
            // Vertical drop guide beam to floor
            ctx.strokeStyle = isMatched
              ? 'rgba(250, 204, 21, 0.28)'
              : dangerRatio > 0.72
                ? 'rgba(251, 113, 133, 0.25)'
                : 'rgba(148, 163, 184, 0.1)';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 6]);
            ctx.beginPath();
            ctx.moveTo(blk.x, blk.y + 28);
            ctx.lineTo(blk.x, FLOOR_Y);
            ctx.stroke();
            ctx.setLineDash([]);

            const primaryColor = isMatched ? '#FACC15' : isHex ? '#A855F7' : '#38BDF8';
            ctx.shadowColor = primaryColor;
            ctx.shadowBlur = isMatched ? 24 : 14;

            const boxW = Math.max(92, targetGaugeW);
            const boxH = 54;
            const bGrad = ctx.createLinearGradient(blk.x, blk.y - boxH / 2, blk.x, blk.y + boxH / 2);
            bGrad.addColorStop(0, isMatched ? '#422006' : isHex ? '#2E1065' : '#0C2A4A');
            bGrad.addColorStop(1, '#090E1E');

            drawRoundedRect(ctx, blk.x - boxW / 2, blk.y - boxH / 2, boxW, boxH, 14);
            ctx.fillStyle = bGrad;
            ctx.fill();
            ctx.strokeStyle = primaryColor;
            ctx.lineWidth = isMatched ? 3.2 : 2.2;
            ctx.stroke();

            // Corner size-fit brackets showing the exact bowl width target!
            ctx.shadowBlur = 0;
            ctx.strokeStyle = isMatched ? '#FEF08A' : 'rgba(255,255,255,0.45)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(blk.x - boxW / 2 - 5, blk.y + boxH / 2 - 8);
            ctx.lineTo(blk.x - boxW / 2 - 5, blk.y + boxH / 2 + 4);
            ctx.lineTo(blk.x - boxW / 2 + 5, blk.y + boxH / 2 + 4);
            ctx.moveTo(blk.x + boxW / 2 + 5, blk.y + boxH / 2 - 8);
            ctx.lineTo(blk.x + boxW / 2 + 5, blk.y + boxH / 2 + 4);
            ctx.lineTo(blk.x + boxW / 2 - 5, blk.y + boxH / 2 + 4);
            ctx.stroke();

            // Target Value Text
            ctx.fillStyle = '#FFFFFF';
            ctx.font = '900 21px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(blk.target.label, blk.x, blk.y - 5);

            // Subtag
            ctx.fillStyle = isMatched ? '#FDE047' : isHex ? '#D8B4FE' : '#7DD3FC';
            ctx.font = '800 9.5px ui-monospace, SFMono-Regular, monospace';
            const subTag = isMatched
              ? langRef.current === 'de'
                ? '★ FANGEN! ★'
                : '★ CATCH! ★'
              : blk.target.isIhkClassic
                ? `${blk.target.mode} · IHK`
                : blk.target.mode;
            ctx.fillText(subTag, blk.x, blk.y + 16);
            ctx.restore();
          }

          // 5. Flying Bit-Forge Projectiles (arcing between Bit-Drone and Overhead Bowl!)
          for (const ff of g.forgeFlights) {
            const p = Math.min(1, Math.max(0, ff.t));
            const ease = 1 - Math.pow(1 - p, 2);
            const fx = ff.startX + (ff.endX - ff.startX) * ease;
            const arcLift = Math.sin(p * Math.PI) * 34;
            const fy = ff.startY + (ff.endY - ff.startY) * ease - arcLift;

            ctx.save();
            ctx.translate(fx, fy);
            ctx.shadowColor = ff.color;
            ctx.shadowBlur = 14;
            ctx.fillStyle = ff.color;
            drawRoundedRect(ctx, -14, -10, 28, 20, 6);
            ctx.fill();
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1.4;
            ctx.stroke();
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#020617';
            ctx.font = '900 10px ui-monospace, SFMono-Regular, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(ff.weight), 0, 0.5);
            ctx.restore();
          }

          // 6. Shockwaves
          for (const sw of g.shockwaves) {
            const alpha = Math.max(0, sw.life / sw.maxLife);
            ctx.save();
            ctx.globalAlpha = alpha * 0.85;
            ctx.strokeStyle = sw.color;
            ctx.lineWidth = sw.lineWidth * alpha;
            ctx.shadowColor = sw.color;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // 7. THE LITTLE CYBER-RUNNER ("MÄNNCHEN") + OVERHEAD MORPHING BIT-BOWL ("SCHALE") + SHOULDER BIT-DRONE!
          ctx.save();
          const cx = g.charX;
          const cy = g.charY;
          const lean = Math.max(-0.16, Math.min(0.16, g.charVx * 0.00032));
          const legSwing = Math.abs(g.charVx) > 25 ? Math.sin(g.runCycle) * 9 : 0;
          const happyHop = g.celebrateTimer > 0 ? Math.abs(Math.sin(g.bgTime * 22)) * 6 : 0;

          // Soft neon shadow beneath feet
          ctx.fillStyle = isLockedOn
            ? 'rgba(250, 204, 21, 0.3)'
            : isOverload
              ? 'rgba(251, 113, 133, 0.25)'
              : 'rgba(56, 189, 248, 0.24)';
          ctx.beginPath();
          ctx.ellipse(cx, FLOOR_Y + 2, 20, 4.5, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.translate(cx, cy - happyHop);
          ctx.rotate(lean);

          // Animated Legs
          ctx.strokeStyle = '#94A3B8';
          ctx.lineWidth = 4.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-5, -14);
          ctx.lineTo(-7 - legSwing, -2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(5, -14);
          ctx.lineTo(7 + legSwing, -2);
          ctx.stroke();

          // Glowing Cyber-Boots
          ctx.fillStyle = isLockedOn ? '#FACC15' : '#38BDF8';
          ctx.beginPath();
          ctx.arc(-7 - legSwing, -2, 3.2, 0, Math.PI * 2);
          ctx.arc(7 + legSwing, -2, 3.2, 0, Math.PI * 2);
          ctx.fill();

          // Torso Suit
          const suitGrad = ctx.createLinearGradient(0, -34, 0, -12);
          suitGrad.addColorStop(0, isLockedOn ? '#F59E0B' : isOverload ? '#E11D48' : '#0EA5E9');
          suitGrad.addColorStop(1, '#1E293B');
          drawRoundedRect(ctx, -10, -33, 20, 21, 6);
          ctx.fillStyle = suitGrad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.4)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Chest Core Light
          ctx.fillStyle = isLockedOn ? '#FEF08A' : isOverload ? '#FDA4AF' : '#7DD3FC';
          ctx.beginPath();
          ctx.arc(0, -23, 3.2, 0, Math.PI * 2);
          ctx.fill();

          // Articulated Raised Arms Holding Up the Forged Bowl!
          const bowlLocalY = -56 + g.bowlSquash;
          const handleSpan = Math.max(18, bowlHalfW - 8);
          ctx.strokeStyle = '#CBD5E1';
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-9, -30);
          ctx.quadraticCurveTo(-handleSpan * 0.85, -37, -handleSpan, bowlLocalY + 6);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(9, -30);
          ctx.quadraticCurveTo(handleSpan * 0.85, -37, handleSpan, bowlLocalY + 6);
          ctx.stroke();

          // Cyber-Bot Helmet Head
          ctx.fillStyle = '#0F172A';
          ctx.strokeStyle = isLockedOn ? '#FACC15' : isOverload ? '#FB7185' : '#38BDF8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, -41, 10.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Expressive Visor & Eyes
          ctx.fillStyle = '#1E293B';
          drawRoundedRect(ctx, -7, -45, 14, 7.5, 3);
          ctx.fill();
          if (g.dizzyTimer > 0) {
            ctx.strokeStyle = '#FB7185';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-5, -43);
            ctx.lineTo(-2, -40);
            ctx.moveTo(-2, -43);
            ctx.lineTo(-5, -40);
            ctx.moveTo(2, -43);
            ctx.lineTo(5, -40);
            ctx.moveTo(5, -43);
            ctx.lineTo(2, -40);
            ctx.stroke();
          } else {
            const eyeShift = g.facing * 1.4;
            ctx.fillStyle = isLockedOn ? '#FACC15' : isOverload ? '#FB7185' : '#38BDF8';
            ctx.shadowColor = ctx.fillStyle;
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(-3 + eyeShift, -41.3, isLockedOn ? 2.3 : 1.8, 0, Math.PI * 2);
            ctx.arc(3 + eyeShift, -41.3, isLockedOn ? 2.3 : 1.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }

          // THE SELF-BUILT OVERHEAD MORPHING BOWL ("SCHALE")!
          const bowlRimColor = isLockedOn
            ? '#FACC15'
            : isOverload
              ? '#FB7185'
              : g.bowlFlash > 0.15
                ? '#FFFFFF'
                : bowlVal > 0
                  ? '#38BDF8'
                  : '#64748B';

          ctx.save();
          ctx.translate(0, bowlLocalY);
          ctx.shadowColor = bowlRimColor;
          ctx.shadowBlur = isLockedOn ? 24 : isOverload ? 16 : bowlVal > 0 ? 12 : 4;

          // Curved Plasma Catch-Basin
          const basinGrad = ctx.createLinearGradient(0, -6, 0, 15);
          basinGrad.addColorStop(
            0,
            isLockedOn
              ? 'rgba(250, 204, 21, 0.42)'
              : isOverload
                ? 'rgba(251, 113, 133, 0.34)'
                : 'rgba(56, 189, 248, 0.3)'
          );
          basinGrad.addColorStop(1, 'rgba(15, 23, 42, 0.94)');

          ctx.beginPath();
          ctx.moveTo(-bowlHalfW, -5);
          ctx.quadraticCurveTo(-bowlHalfW * 0.86, 14, 0, 15);
          ctx.quadraticCurveTo(bowlHalfW * 0.86, 14, bowlHalfW, -5);
          ctx.closePath();
          ctx.fillStyle = basinGrad;
          ctx.fill();
          ctx.strokeStyle = bowlRimColor;
          ctx.lineWidth = isLockedOn ? 3.2 : 2.4;
          ctx.stroke();

          // Glowing top energy rim bar
          ctx.beginPath();
          ctx.moveTo(-bowlHalfW - 3, -5);
          ctx.lineTo(bowlHalfW + 3, -5);
          ctx.strokeStyle = isLockedOn ? '#FEF08A' : isOverload ? '#FDA4AF' : '#E0F2FE';
          ctx.lineWidth = 2.6;
          ctx.stroke();

          // Labeled Glowing Bit-Chips sitting right inside your forged bowl!
          ctx.shadowBlur = 0;
          const activeWeights = BIT_WEIGHTS.filter((_, idx) => g.bits[idx] === 1);
          if (activeWeights.length > 0) {
            const spacing = Math.min(22, (g.bowlWidth - 16) / Math.max(1, activeWeights.length));
            const startX = -((activeWeights.length - 1) * spacing) / 2;
            activeWeights.forEach((w, idx) => {
              const gx = startX + idx * spacing;
              const gy = -11 + Math.sin(g.bgTime * 5.5 + idx) * 1.2;
              ctx.fillStyle = isLockedOn
                ? '#FACC15'
                : isOverload
                  ? '#FB7185'
                  : w >= 16
                    ? '#38BDF8'
                    : '#34D399';
              drawRoundedRect(ctx, gx - 8, gy - 5.5, 16, 11, 3.5);
              ctx.fill();
              ctx.fillStyle = '#020617';
              ctx.font = `900 ${w >= 100 ? 6.5 : 7.5}px ui-monospace, SFMono-Regular, monospace`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(String(w), gx, gy + 0.5);
            });
          }

          // Live Bowl Value Display centered on the bowl
          ctx.fillStyle = isLockedOn ? '#FEF08A' : isOverload ? '#FECDD3' : '#F8FAFC';
          ctx.font = '900 12.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(bowlVal > 0 ? String(bowlVal) : '0', 0, 5.5);

          // Overload warning micro-tag above bowl
          if (isOverload) {
            ctx.fillStyle = '#FDA4AF';
            ctx.font = '900 8.5px ui-monospace, SFMono-Regular, monospace';
            ctx.fillText(
              langRef.current === 'de' ? 'ZU GROSS!' : 'TOO BIG!',
              0,
              -22
            );
          }
          ctx.restore();

          // HOLOGRAPHIC BIT-FORGE DRONE hovering beside the runner (shows ↑/↓ selected bit + Enter action!)
          if (phaseRef.current === 'PLAYING') {
            const selWeight = BIT_WEIGHTS[g.selectedBitIdx];
            const selIsIn = g.bits[g.selectedBitIdx] === 1;
            const droneSide = cx > W - 125 ? -1 : cx < 125 ? 1 : g.facing;
            const dOffX = droneSide * (Math.max(40, bowlHalfW) + 28);
            const dOffY = -36 + Math.sin(g.bgTime * 4.5) * 3;
            const droneColor = selIsIn ? '#FB7185' : '#38BDF8';
            const pulseScale = 1 + g.dronePulse * 0.14;

            ctx.save();
            ctx.translate(dOffX, dOffY);
            ctx.scale(pulseScale, pulseScale);

            // Subtle dashed laser link from drone to bowl
            ctx.strokeStyle = selIsIn
              ? 'rgba(251, 113, 133, 0.38)'
              : 'rgba(56, 189, 248, 0.42)';
            ctx.lineWidth = 1.3;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(0, -10);
            ctx.lineTo(-dOffX * 0.48, bowlLocalY - dOffY);
            ctx.stroke();
            ctx.setLineDash([]);

            // Drone Hex-Card Pill
            ctx.shadowColor = droneColor;
            ctx.shadowBlur = 12;
            drawRoundedRect(ctx, -22, -16, 44, 32, 9);
            ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
            ctx.fill();
            ctx.strokeStyle = droneColor;
            ctx.lineWidth = 1.8;
            ctx.stroke();

            ctx.shadowBlur = 0;
            ctx.fillStyle = droneColor;
            ctx.font = '900 11.5px ui-monospace, SFMono-Regular, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`${selIsIn ? '−' : '+'}${selWeight}`, 0, -3.5);

            ctx.fillStyle = '#94A3B8';
            ctx.font = '800 7.5px ui-monospace, SFMono-Regular, monospace';
            ctx.fillText('↑↓ · ↵', 0, 9);
            ctx.restore();
          }

          ctx.restore(); // end character + bowl transform

          // 8. Sparks & Debris Shards
          for (const s of g.sparks) {
            const alpha = Math.max(0, s.life / s.maxLife);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(s.x, s.y);
            ctx.rotate(s.rot);
            ctx.fillStyle = s.color;
            if (s.shard) {
              ctx.fillRect(-s.size, -s.size * 0.55, s.size * 2, s.size * 1.1);
            } else {
              ctx.beginPath();
              ctx.arc(0, 0, s.size, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }

          // 9. Floating Callout Labels
          for (const lb of g.labels) {
            const alpha = Math.max(0, lb.life / lb.maxLife);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.font = `900 ${Math.round(12.5 * lb.scale)}px ui-sans-serif, system-ui, sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillStyle = '#020617';
            ctx.fillText(lb.text, lb.x + 1, lb.y + 1);
            ctx.fillStyle = lb.color;
            ctx.fillText(lb.text, lb.x, lb.y);
            ctx.restore();
          }

          // 10. Visual Arcade Hype Banner
          if (g.hypeBanner && phaseRef.current === 'PLAYING') {
            const hb = g.hypeBanner;
            const p = 1 - hb.life / hb.maxLife;
            const alpha = p < 0.14 ? p / 0.14 : hb.life < 0.35 ? hb.life / 0.35 : 1;
            const popScale = p < 0.12 ? 0.85 + (p / 0.12) * 0.2 : 1;

            ctx.save();
            ctx.translate(W / 2, 22);
            ctx.scale(popScale, popScale);
            ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
            ctx.font = '900 12px ui-sans-serif, system-ui, sans-serif';
            const tw = Math.min(W - 44, ctx.measureText(hb.text).width + 26);
            drawRoundedRect(ctx, -tw / 2, -12, tw, 24, 12);
            ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
            ctx.fill();
            ctx.strokeStyle = hb.color;
            ctx.lineWidth = 1.6;
            ctx.stroke();

            ctx.fillStyle = hb.color;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(hb.text, 0, 0.5);
            ctx.restore();
          }

          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [finishGame, l, pushBanner, spawnBurst, spawnTargetDrop]);

  const handlePointerMove = (clientX: number) => {
    if (phaseRef.current !== 'PLAYING') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * W;
    gameRef.current.pointerTargetX = relX;
  };

  const highScore = state.arcade.records['binary-drop']?.highScore ?? 0;
  const comboRank = getBinaryDropRank(combo);
  const isBowlMatched =
    activeTarget !== null && currentBowlVal === activeTarget.value && currentBowlVal > 0;
  const isBowlOverload =
    activeTarget !== null && currentBowlVal > activeTarget.value;
  const selectedWeight = BIT_WEIGHTS[selectedBitIdx];
  const selectedIsActive = bowlBits[selectedBitIdx] === 1;

  return (
    <ArcadeGameShell
      title="Binary Drop"
      subtitle={
        isDe
          ? 'Wähle Bits mit ↑/↓, schmiede sie mit Enter in deine Schale und steuere dein Männchen mit ←/→ unter den Drop!'
          : 'Select bits with ↑/↓, forge them into your bowl with Enter, and steer your runner with ←/→ under the drop!'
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
          <span className="inline-flex items-center gap-1 font-bold tabular-nums">
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            {score.toLocaleString(isDe ? 'de-DE' : 'en-US')}
          </span>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <span>Lvl {level}</span>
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
                style={{ color: comboRank.color }}
              >
                {comboRank.isKing ? <Crown className="w-3.5 h-3.5" /> : <Flame className="w-3.5 h-3.5" />}
                ×{combo}
              </span>
            </>
          )}
        </>
      }
    >
      <div className="space-y-3">
        {/* Live Target vs Forged Bowl Status Strip */}
        <div className="surface-inset rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
              {isDe ? 'ZIEL-DROP:' : 'TARGET DROP:'}{' '}
              <strong className="text-sm text-sky-600 dark:text-sky-400">
                {activeTarget ? activeTarget.label : '—'}
              </strong>
            </span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
              {isDe ? 'SCHALE:' : 'BOWL:'}{' '}
              <strong
                className={
                  isBowlMatched
                    ? 'text-sm text-amber-500'
                    : isBowlOverload
                      ? 'text-sm text-rose-500'
                      : 'text-sm text-slate-900 dark:text-white'
                }
              >
                {currentBowlVal} (0x{currentBowlVal.toString(16).toUpperCase().padStart(2, '0')})
              </strong>
            </span>
            {isBowlMatched && (
              <span className="font-mono font-extrabold text-amber-500 animate-pulse">
                ★ {isDe ? 'EXAKTE GRÖSSE — FANG IHN!' : 'EXACT SIZE — CATCH IT!'}
              </span>
            )}
            {isBowlOverload && (
              <span className="font-mono font-extrabold text-rose-500">
                ! {isDe ? 'SCHALE ZU GROSS — BIT RAUSNEHMEN' : 'BOWL TOO BIG — REMOVE A BIT'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 font-mono">
            {freezeLeft > 0 && (
              <span className="inline-flex items-center gap-1 font-bold text-sky-500">
                <Snowflake className="w-3.5 h-3.5" />
                CRYO {freezeLeft.toFixed(1)}s
              </span>
            )}
            <span className="font-bold hidden sm:inline" style={{ color: comboRank.color }}>
              {l(comboRank.label)}
            </span>
          </div>
        </div>

        {/* 60-FPS Cyber-Runner & Manual Bit-Bowl Arena */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 dark:border-white/[0.08] bg-[#060A18] shadow-xl">
          <canvas
            ref={canvasRef}
            onPointerMove={(e) => handlePointerMove(e.clientX)}
            onClick={() => {
              if (phaseRef.current === 'PLAYING') {
                forgeBitAt(gameRef.current.selectedBitIdx);
              }
            }}
            onWheel={(e) => {
              if (phaseRef.current !== 'PLAYING') return;
              e.preventDefault();
              stepSelector(e.deltaY < 0 ? 'bigger' : 'smaller');
            }}
            onTouchStart={(e) => {
              if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
            }}
            onTouchMove={(e) => {
              if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
            }}
            className="w-full h-auto block aspect-[800/460] touch-none select-none cursor-ew-resize"
            aria-label="Binary Drop Arena"
          />

          {phase !== 'PLAYING' && (
            <div className="absolute inset-0 bg-slate-950/84 backdrop-blur-xs flex items-center justify-center p-6">
              <div className="max-w-lg text-center space-y-4 text-white">
                {phase === 'TITLE' && (
                  <>
                    <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-sky-400">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>BIT-BOWL FORGER 2.0</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
                      Binary Drop
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {isDe
                        ? 'Baue dir deine hochgehaltene Schale selbst auf die exakte Größe! Wähle mit ↑ / ↓ größere oder kleinere Bits (128 bis 1), lege sie mit Enter in deine Schale und steuere dein kleines Cyber-Männchen mit ← / → unter den fallenden Drop!'
                        : 'Forge your overhead bowl to the exact target size yourself! Use ↑ / ↓ to choose bigger or smaller bits (128..1), press Enter to drop them into your bowl, and steer your little cyber-runner with ← / → to catch the falling drop!'}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-slate-300">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-white/10">
                        ← → / A D · {isDe ? 'Laufen' : 'Run'}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-white/10">
                        ↑ ↓ · {isDe ? 'Bit größer / kleiner' : 'Bit Up / Down'}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-white/10">
                        Enter · {isDe ? 'Reinlegen / Rausnehmen' : 'Add / Remove'}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-white/10">
                        Space · {isDe ? 'Sprung-Slam' : 'Jump-Slam'}
                      </span>
                    </div>
                    {highScore > 0 && (
                      <div className="text-xs font-mono text-amber-300 tabular-nums">
                        Highscore: {highScore.toLocaleString(isDe ? 'de-DE' : 'en-US')}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={startGame}
                      className="btn-accent px-8 py-3.5 rounded-2xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer shadow-lg"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{isDe ? 'Schale schmieden' : 'Start Forging'}</span>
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
                      className="btn-accent px-6 py-3 rounded-2xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>{isDe ? 'Weiter' : 'Resume'}</span>
                    </button>
                  </>
                )}

                {phase === 'GAMEOVER' && (
                  <>
                    {isNewRecord && (
                      <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-amber-300">
                        <Trophy className="w-4 h-4" />
                        <span>{isDe ? 'NEUER HIGHSCORE!' : 'NEW HIGHSCORE!'}</span>
                      </div>
                    )}
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                      {isDe ? 'Schicht beendet!' : 'Run Complete!'}
                    </h2>

                    <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto text-center">
                      <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3">
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">
                          Score
                        </div>
                        <div className="font-mono text-lg font-extrabold text-white">
                          {score.toLocaleString(isDe ? 'de-DE' : 'en-US')}
                        </div>
                      </div>
                      <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3">
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">
                          Drops
                        </div>
                        <div className="font-mono text-lg font-extrabold text-sky-300">
                          {cleared}
                        </div>
                      </div>
                      <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3">
                        <div className="text-[10px] uppercase tracking-wider text-slate-400">
                          {isDe ? 'Max Kombo' : 'Best Combo'}
                        </div>
                        <div className="font-mono text-lg font-extrabold text-amber-300">
                          {bestCombo}×
                        </div>
                      </div>
                    </div>

                    <p className="text-xs font-mono font-bold text-emerald-300">
                      +{xpAwarded} XP {isDe ? 'gesammelt' : 'earned'}
                    </p>

                    <button
                      type="button"
                      onClick={startGame}
                      className="btn-accent px-7 py-3 rounded-2xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{isDe ? 'Nochmal spielen' : 'Play Again'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Interactive Manual 8-Bit Forge Workbench (↑/↓ + Enter OR direct 1-8 / click!) */}
        <div className="surface-card rounded-2xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <Binary className="w-4 h-4 text-sky-500 shrink-0" />
              <span
                className={`font-medium truncate ${
                  formulaFeedback.tone === 'good'
                    ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                    : formulaFeedback.tone === 'bad'
                      ? 'text-rose-600 dark:text-rose-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {formulaFeedback.text ||
                  (isDe
                    ? 'Schalen-Schmiede: ↑ / ↓ Bit wählen · Enter reinlegen · 1–8 oder Klick direkt!'
                    : 'Bowl Forge: ↑ / ↓ pick bit · Enter forge/remove · 1–8 or click directly!')}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {/* Mobile/Touch Quick Runner Steer + Jump */}
              <div className="flex sm:hidden items-center gap-1">
                <button
                  type="button"
                  onPointerDown={() => {
                    gameRef.current.keys.left = true;
                  }}
                  onPointerUp={() => {
                    gameRef.current.keys.left = false;
                  }}
                  onPointerLeave={() => {
                    gameRef.current.keys.left = false;
                  }}
                  className="h-8 w-8 rounded-lg btn-secondary flex items-center justify-center"
                  aria-label="Move Left"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onPointerDown={() => {
                    gameRef.current.keys.right = true;
                  }}
                  onPointerUp={() => {
                    gameRef.current.keys.right = false;
                  }}
                  onPointerLeave={() => {
                    gameRef.current.keys.right = false;
                  }}
                  className="h-8 w-8 rounded-lg btn-secondary flex items-center justify-center"
                  aria-label="Move Right"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Tactile ↑ / ↓ / Enter Forge Controls */}
              <button
                type="button"
                disabled={phase !== 'PLAYING' || selectedBitIdx === 0}
                onClick={() => stepSelector('bigger')}
                className="btn-secondary px-2 py-1.5 rounded-lg text-xs font-mono font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                title={isDe ? 'Größeres Bit wählen (↑)' : 'Pick bigger bit (↑)'}
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{isDe ? 'Größer' : 'Bigger'}</span>
              </button>
              <button
                type="button"
                disabled={phase !== 'PLAYING' || selectedBitIdx === 7}
                onClick={() => stepSelector('smaller')}
                className="btn-secondary px-2 py-1.5 rounded-lg text-xs font-mono font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                title={isDe ? 'Kleineres Bit wählen (↓)' : 'Pick smaller bit (↓)'}
              >
                <ArrowDown className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{isDe ? 'Kleiner' : 'Smaller'}</span>
              </button>
              <button
                type="button"
                disabled={phase !== 'PLAYING'}
                onClick={() => forgeBitAt(selectedBitIdx)}
                className="btn-accent px-3 py-1.5 rounded-lg text-xs font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
                <span>
                  {selectedIsActive
                    ? isDe
                      ? `−${selectedWeight} raus`
                      : `−${selectedWeight} out`
                    : isDe
                      ? `+${selectedWeight} rein`
                      : `+${selectedWeight} in`}
                </span>
              </button>
              <button
                type="button"
                disabled={phase !== 'PLAYING'}
                onClick={triggerJumpSlam}
                className="btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                title={isDe ? 'Sprung-Slam (Space)' : 'Jump-Slam (Space)'}
              >
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden lg:inline">Slam</span>
              </button>
              <button
                type="button"
                disabled={phase !== 'PLAYING' || currentBowlVal === 0}
                onClick={flushBowl}
                className="btn-secondary px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                title={isDe ? 'Schale komplett leeren (Backspace)' : 'Flush bowl (Backspace)'}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isDe ? 'Leeren' : 'Clear'}</span>
              </button>
            </div>
          </div>

          {/* 8-Bit Interactive Forging Workbench (Shows active cursor for ↑/↓ + Enter AND 1-click toggle) */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {BIT_WEIGHTS.map((weight, idx) => {
              const on = bowlBits[idx] === 1;
              const isSelected = selectedBitIdx === idx;
              return (
                <button
                  key={weight}
                  type="button"
                  disabled={phase !== 'PLAYING'}
                  onClick={() => forgeBitAt(idx)}
                  title={
                    on
                      ? isDe
                        ? `Bit ${weight} aus der Schale nehmen [Taste ${idx + 1}]`
                        : `Remove bit ${weight} from bowl [Key ${idx + 1}]`
                      : isDe
                        ? `Bit ${weight} in die Schale legen [Taste ${idx + 1}]`
                        : `Forge bit ${weight} into bowl [Key ${idx + 1}]`
                  }
                  className={`relative min-h-[62px] p-2 rounded-xl border flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer disabled:cursor-default ${
                    on
                      ? isBowlMatched
                        ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md hover:brightness-110'
                        : isBowlOverload
                          ? 'bg-rose-500 text-white border-rose-400 shadow-sm hover:brightness-110'
                          : 'bg-[var(--accent-primary)] text-white border-[var(--accent-border)] shadow-sm hover:brightness-110'
                      : 'surface-inset text-slate-500 dark:text-slate-400 hover:border-sky-400/60 hover:text-slate-800 dark:hover:text-slate-200'
                  } ${
                    isSelected && phase === 'PLAYING'
                      ? 'ring-2 ring-sky-400 ring-offset-2 ring-offset-white dark:ring-offset-slate-950 scale-[1.03]'
                      : ''
                  }`}
                >
                  {isSelected && phase === 'PLAYING' && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0 rounded bg-sky-500 text-[9px] font-mono font-extrabold text-slate-950 leading-tight shadow-xs">
                      ↵
                    </span>
                  )}
                  <span className="font-mono text-[10px] font-bold opacity-85">{weight}</span>
                  <span className="font-mono text-lg font-extrabold leading-none">
                    {on ? '1' : '0'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </ArcadeGameShell>
  );
}
