import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Clock,
  Crown,
  Flame,
  Heart,
  Network,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  SNAKE_ARENA_SECTORS,
  SNAKE_GRID_COLS,
  SNAKE_GRID_ROWS,
  SNAKE_POWERUPS,
  SNAKE_POWERUP_KINDS,
  SUBNET_SNAKE_CHALLENGES,
  getSectorForSolvedCount,
  getSubnetSnakeRank,
  pickSubnetSnakeChallenge,
  type GridPt,
  type SnakeArenaSector,
  type SnakePowerUpKind,
  type SubnetSnakeCategory,
  type SubnetSnakeChallenge,
} from '../../engine/subnetSnakeEngine';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { ArcadeGameShell } from '../../components/arcade/ArcadeGameShell';

type Phase = 'TITLE' | 'PLAYING' | 'PAUSED' | 'GAMEOVER';
type Dir = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

interface OrbEntity {
  x: number;
  y: number;
  label: string;
  isCorrect: boolean;
  phase: number;
}

interface PowerUpEntity {
  x: number;
  y: number;
  kind: SnakePowerUpKind;
  ttl: number;
  maxTtl: number;
  phase: number;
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

interface DataPulse {
  horizontal: boolean;
  track: number;
  pos: number;
  speed: number;
  length: number;
  color: string;
}

interface HypeBanner {
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

const COLS = SNAKE_GRID_COLS;
const ROWS = SNAKE_GRID_ROWS;
const CELL = 34;
const W = COLS * CELL; // 816
const H = ROWS * CELL; // 476

const CATEGORY_BADGES: Record<SubnetSnakeCategory, { label: string; color: string }> = {
  hosts: { label: 'HOSTS', color: '#38BDF8' },
  mask: { label: 'MASKE', color: '#A855F7' },
  vlsm: { label: 'VLSM', color: '#F59E0B' },
  ipv4_calc: { label: 'IPv4', color: '#10B981' },
  ipv6: { label: 'IPv6', color: '#EC4899' },
};

function shuffleList<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function isOppositeDir(a: Dir, b: Dir): boolean {
  return (
    (a === 'UP' && b === 'DOWN') ||
    (a === 'DOWN' && b === 'UP') ||
    (a === 'LEFT' && b === 'RIGHT') ||
    (a === 'RIGHT' && b === 'LEFT')
  );
}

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

function buildBlockedSet(
  snake: GridPt[],
  sector: SnakeArenaSector,
  extra?: GridPt[]
): Set<string> {
  const blocked = new Set<string>();
  for (const s of snake) blocked.add(`${s.x},${s.y}`);
  for (const w of sector.walls) blocked.add(`${w.x},${w.y}`);
  if (sector.portal) {
    blocked.add(`${sector.portal.a.x},${sector.portal.a.y}`);
    blocked.add(`${sector.portal.b.x},${sector.portal.b.y}`);
  }
  if (extra) {
    for (const p of extra) blocked.add(`${p.x},${p.y}`);
  }
  return blocked;
}

function buildOrbsForChallenge(
  challenge: SubnetSnakeChallenge,
  snake: GridPt[],
  sector: SnakeArenaSector,
  powerUp: PowerUpEntity | null
): OrbEntity[] {
  const blocked = buildBlockedSet(
    snake,
    sector,
    powerUp ? [{ x: powerUp.x, y: powerUp.y }] : undefined
  );
  const head = snake[0] ?? { x: 8, y: 7 };

  const labels = shuffleList([
    { label: challenge.correct, isCorrect: true },
    ...challenge.distractors.map((d) => ({ label: d, isCorrect: false })),
  ]);

  const orbs: OrbEntity[] = [];
  for (const item of labels) {
    let x = 2;
    let y = 2;
    let placed = false;

    for (let attempt = 0; attempt < 180; attempt++) {
      const cx = 1 + Math.floor(Math.random() * (COLS - 2));
      const cy = 1 + Math.floor(Math.random() * (ROWS - 2));
      const key = `${cx},${cy}`;
      const tooCloseToHead = Math.abs(cx - head.x) <= 2 && Math.abs(cy - head.y) <= 2;
      const tooCloseToOrb = orbs.some((o) => Math.abs(o.x - cx) <= 3 && Math.abs(o.y - cy) <= 1);
      if (!blocked.has(key) && !tooCloseToHead && !tooCloseToOrb) {
        x = cx;
        y = cy;
        blocked.add(key);
        placed = true;
        break;
      }
    }

    if (!placed) {
      // Fallback scan for any free cell
      for (let cy = 1; cy < ROWS - 1 && !placed; cy++) {
        for (let cx = 1; cx < COLS - 1 && !placed; cx++) {
          const key = `${cx},${cy}`;
          if (!blocked.has(key)) {
            x = cx;
            y = cy;
            blocked.add(key);
            placed = true;
          }
        }
      }
    }

    orbs.push({
      x,
      y,
      label: item.label,
      isCorrect: item.isCorrect,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return orbs;
}

export function SubnetSnakeGame() {
  const { state, recordArcadeResult } = useGameStore();
  const { l, language } = useTranslation();
  const isDe = language === 'de';

  const [phase, setPhase] = useState<Phase>('TITLE');
  const [score, setScore] = useState(0);
  const [solved, setSolved] = useState(0);
  const [lives, setLives] = useState(3);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [sector, setSector] = useState<SnakeArenaSector>(SNAKE_ARENA_SECTORS[0]);
  const [challenge, setChallenge] = useState<SubnetSnakeChallenge>(SUBNET_SNAKE_CHALLENGES[0]);
  const [feedback, setFeedback] = useState<{ text: string; tone: 'info' | 'good' | 'bad' }>({
    text: '',
    tone: 'info',
  });
  const [activePowers, setActivePowers] = useState({
    ghost: 0,
    slow: 0,
    x2: 0,
    boost: false,
  });
  const [xpAwarded, setXpAwarded] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const phaseRef = useRef<Phase>(phase);
  phaseRef.current = phase;
  const langRef = useRef(language);
  langRef.current = language;

  const gameRef = useRef({
    snake: [
      { x: 8, y: 7 },
      { x: 7, y: 7 },
      { x: 6, y: 7 },
      { x: 5, y: 7 },
    ] as GridPt[],
    prevSnake: [
      { x: 8, y: 7 },
      { x: 7, y: 7 },
      { x: 6, y: 7 },
      { x: 5, y: 7 },
    ] as GridPt[],
    dir: 'RIGHT' as Dir,
    dirQueue: [] as Dir[],
    boostHeld: false,
    stepAccum: 0,
    orbs: [] as OrbEntity[],
    powerUp: null as PowerUpEntity | null,
    powerUpCooldown: 10,
    ghostTimer: 0,
    slowTimer: 0,
    x2Timer: 0,
    sectorGraceTimer: 0,
    portalCooldown: 0,
    sector: SNAKE_ARENA_SECTORS[0] as SnakeArenaSector,
    challenge: SUBNET_SNAKE_CHALLENGES[0] as SubnetSnakeChallenge,
    sparks: [] as Spark[],
    shockwaves: [] as Shockwave[],
    labels: [] as FloatingLabel[],
    pulses: Array.from({ length: 14 }, (_, i) => ({
      horizontal: i % 2 === 0,
      track: i % 2 === 0 ? (i * 3) % ROWS : (i * 5) % COLS,
      pos: ((i * 73) % (i % 2 === 0 ? W : H)),
      speed: 75 + (i % 5) * 32,
      length: 48 + (i % 3) * 26,
      color: i % 3 === 0 ? '#38BDF8' : i % 3 === 1 ? '#A855F7' : '#22D3EE',
    })) as DataPulse[],
    hypeBanner: null as HypeBanner | null,
    gridFlash: 0,
    gridFlashColor: '#38BDF8',
    screenShake: 0,
    bgTime: 0,
    uiSyncTimer: 0,
    score: 0,
    solved: 0,
    lives: 3,
    combo: 0,
    bestCombo: 0,
    finished: false,
  });

  const pushBanner = useCallback((text: string, color: string) => {
    gameRef.current.hypeBanner = {
      text: text.toUpperCase(),
      color,
      life: 1.7,
      maxLife: 1.7,
    };
  }, []);

  const spawnBurst = useCallback(
    (x: number, y: number, color: string, count: number, withShards = true) => {
      const g = gameRef.current;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 60 + Math.random() * 195;
        const life = 0.35 + Math.random() * 0.4;
        g.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life,
          maxLife: life,
          size: withShards && i % 3 === 0 ? 4.5 + Math.random() * 3 : 2.2 + Math.random() * 2.4,
          color,
          shard: withShards && i % 3 === 0,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 14,
        });
      }
      if (g.sparks.length > 180) {
        g.sparks.splice(0, g.sparks.length - 180);
      }
    },
    []
  );

  const loadNextChallenge = useCallback(() => {
    const g = gameRef.current;
    const next = pickSubnetSnakeChallenge(g.solved, g.challenge.id);
    g.challenge = next;
    setChallenge(next);
    g.orbs = buildOrbsForChallenge(next, g.snake, g.sector, g.powerUp);
  }, []);

  const finishGame = useCallback(() => {
    const g = gameRef.current;
    if (g.finished) return;
    g.finished = true;
    phaseRef.current = 'GAMEOVER';
    setPhase('GAMEOVER');

    const xp = Math.min(200, Math.max(15, Math.round(g.score / 22) + g.solved * 4));
    const res = recordArcadeResult({
      gameId: 'subnet-snake',
      score: g.score,
      xpEarned: xp,
      bestMetric: `${g.solved} CIDR · ${g.bestCombo}×`,
    });
    setScore(g.score);
    setSolved(g.solved);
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
    const startSnake: GridPt[] = [
      { x: 8, y: 7 },
      { x: 7, y: 7 },
      { x: 6, y: 7 },
      { x: 5, y: 7 },
    ];
    g.snake = startSnake.map((p) => ({ ...p }));
    g.prevSnake = startSnake.map((p) => ({ ...p }));
    g.dir = 'RIGHT';
    g.dirQueue = [];
    g.boostHeld = false;
    g.stepAccum = 0;
    g.powerUp = null;
    g.powerUpCooldown = 11;
    g.ghostTimer = 0;
    g.slowTimer = 0;
    g.x2Timer = 0;
    g.sectorGraceTimer = 0;
    g.portalCooldown = 0;
    g.sector = SNAKE_ARENA_SECTORS[0];
    g.sparks = [];
    g.shockwaves = [];
    g.labels = [];
    g.hypeBanner = null;
    g.gridFlash = 0;
    g.screenShake = 0;
    g.score = 0;
    g.solved = 0;
    g.lives = 3;
    g.combo = 0;
    g.bestCombo = 0;
    g.finished = false;

    const first = pickSubnetSnakeChallenge(0);
    g.challenge = first;
    g.orbs = buildOrbsForChallenge(first, g.snake, g.sector, null);

    setScore(0);
    setSolved(0);
    setLives(3);
    setCombo(0);
    setBestCombo(0);
    setSector(SNAKE_ARENA_SECTORS[0]);
    setChallenge(first);
    setActivePowers({ ghost: 0, slow: 0, x2: 0, boost: false });
    setFeedback({ text: '', tone: 'info' });
    setXpAwarded(0);
    setIsNewRecord(false);

    audioEngine.playArcadePowerup();
    pushBanner(
      langRef.current === 'de' ? 'SEKTOR 1 · LAN BACKBONE' : 'SECTOR 1 · LAN BACKBONE',
      '#38BDF8'
    );
    phaseRef.current = 'PLAYING';
    setPhase('PLAYING');
  }, [pushBanner]);

  const queueDirection = useCallback((d: Dir) => {
    const g = gameRef.current;
    const referenceDir = g.dirQueue.length > 0 ? g.dirQueue[g.dirQueue.length - 1] : g.dir;
    if (d === referenceDir || isOppositeDir(d, referenceDir)) return;
    if (g.dirQueue.length < 2) {
      g.dirQueue.push(d);
      audioEngine.playArcadeSwitch(2);
    }
  }, []);

  // Keyboard controls (WASD / Arrows + Shift/Space Turbo Boost + P Pause)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'p' || e.key === 'P') {
        if (phaseRef.current === 'PLAYING' || phaseRef.current === 'PAUSED') {
          setPhase((p) => (p === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
        }
        return;
      }
      if (phaseRef.current !== 'PLAYING') return;

      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        queueDirection('UP');
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        queueDirection('DOWN');
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        queueDirection('LEFT');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        queueDirection('RIGHT');
      } else if (e.key === 'Shift' || e.key === ' ') {
        e.preventDefault();
        gameRef.current.boostHeld = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Shift' || e.key === ' ') {
        gameRef.current.boostHeld = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [queueDirection]);

  // 60-FPS Sub-Cell Interpolated Physics + Cyber-Neon Renderer
  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const spawnTacticalPowerUp = () => {
      const g = gameRef.current;
      const blocked = buildBlockedSet(
        g.snake,
        g.sector,
        g.orbs.map((o) => ({ x: o.x, y: o.y }))
      );
      const head = g.snake[0];
      for (let attempt = 0; attempt < 90; attempt++) {
        const cx = 1 + Math.floor(Math.random() * (COLS - 2));
        const cy = 1 + Math.floor(Math.random() * (ROWS - 2));
        const key = `${cx},${cy}`;
        if (!blocked.has(key) && (Math.abs(cx - head.x) > 3 || Math.abs(cy - head.y) > 3)) {
          // Only offer tail trim if snake is actually >= 8 segments long
          const pool =
            g.snake.length >= 8
              ? SNAKE_POWERUP_KINDS
              : SNAKE_POWERUP_KINDS.filter((k) => k !== 'trim');
          const kind = pool[Math.floor(Math.random() * pool.length)];
          g.powerUp = {
            x: cx,
            y: cy,
            kind,
            ttl: 14,
            maxTtl: 14,
            phase: 0,
          };
          g.shockwaves.push({
            x: cx * CELL + CELL / 2,
            y: cy * CELL + CELL / 2,
            radius: 4,
            maxRadius: 48,
            life: 0.4,
            maxLife: 0.4,
            color: SNAKE_POWERUPS[kind].color,
            lineWidth: 2.5,
          });
          return;
        }
      }
    };

    const tick = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      const g = gameRef.current;
      g.bgTime += dt;

      // Animate ambient circuit board pulses even on Title screen
      for (const p of g.pulses) {
        const speedMult = g.combo >= 6 ? 1.8 : g.boostHeld ? 1.5 : 1;
        p.pos += p.speed * dt * speedMult;
        const limit = p.horizontal ? W + p.length : H + p.length;
        if (p.pos > limit) {
          p.pos = -p.length;
          p.track = Math.floor(Math.random() * (p.horizontal ? ROWS : COLS));
        }
      }

      if (phaseRef.current === 'PLAYING') {
        // Timers
        if (g.ghostTimer > 0) g.ghostTimer = Math.max(0, g.ghostTimer - dt);
        if (g.slowTimer > 0) g.slowTimer = Math.max(0, g.slowTimer - dt);
        if (g.x2Timer > 0) g.x2Timer = Math.max(0, g.x2Timer - dt);
        if (g.sectorGraceTimer > 0) g.sectorGraceTimer = Math.max(0, g.sectorGraceTimer - dt);
        if (g.portalCooldown > 0) g.portalCooldown = Math.max(0, g.portalCooldown - dt);
        if (g.gridFlash > 0) g.gridFlash = Math.max(0, g.gridFlash - dt * 2.4);
        if (g.screenShake > 0) g.screenShake = Math.max(0, g.screenShake - dt * 28);

        // Power-Up lifecycle (restrained — 1 every ~18s, expires after 14s)
        if (g.powerUp) {
          g.powerUp.ttl -= dt;
          g.powerUp.phase += dt * 5;
          if (g.powerUp.ttl <= 0) {
            g.powerUp = null;
            g.powerUpCooldown = 14;
          }
        } else {
          g.powerUpCooldown -= dt;
          if (g.powerUpCooldown <= 0) {
            spawnTacticalPowerUp();
            g.powerUpCooldown = 18;
          }
        }

        // Dynamic step speed: scales gently with solved count, modified by Slow-Mo & Turbo Boost
        let baseStep = Math.max(0.098, 0.178 - g.solved * 0.0032);
        if (g.slowTimer > 0) baseStep *= 1.48;
        if (g.boostHeld) baseStep *= 0.66;

        // Emit subtle nitro exhaust while boosting
        if (g.boostHeld && g.snake.length > 0 && Math.random() < 0.65) {
          const tail = g.snake[g.snake.length - 1];
          g.sparks.push({
            x: tail.x * CELL + CELL / 2 + (Math.random() - 0.5) * 10,
            y: tail.y * CELL + CELL / 2 + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 40,
            vy: (Math.random() - 0.5) * 40,
            life: 0.28,
            maxLife: 0.28,
            size: 2.5 + Math.random() * 2,
            color: g.combo >= 10 ? '#FACC15' : '#38BDF8',
            rot: 0,
            vRot: 0,
          });
        }

        g.stepAccum += dt;
        while (g.stepAccum >= baseStep) {
          g.stepAccum -= baseStep;
          g.prevSnake = g.snake.map((p) => ({ ...p }));

          if (g.dirQueue.length > 0) {
            const nextDir = g.dirQueue.shift()!;
            if (!isOppositeDir(nextDir, g.dir)) {
              g.dir = nextDir;
            }
          }

          const head = g.snake[0];
          let nx =
            (head.x + (g.dir === 'RIGHT' ? 1 : g.dir === 'LEFT' ? -1 : 0) + COLS) % COLS;
          let ny =
            (head.y + (g.dir === 'DOWN' ? 1 : g.dir === 'UP' ? -1 : 0) + ROWS) % ROWS;

          // NAT Wormhole Portal Teleportation!
          const portal = g.sector.portal;
          if (portal && g.portalCooldown <= 0) {
            if (nx === portal.a.x && ny === portal.a.y) {
              const inX = nx * CELL + CELL / 2;
              const inY = ny * CELL + CELL / 2;
              nx = portal.b.x;
              ny = portal.b.y;
              g.portalCooldown = 0.45;
              audioEngine.playArcadePortalWarp();
              spawnBurst(inX, inY, portal.colorA, 14, false);
              spawnBurst(nx * CELL + CELL / 2, ny * CELL + CELL / 2, portal.colorB, 16, false);
              g.shockwaves.push(
                { x: inX, y: inY, radius: 6, maxRadius: 60, life: 0.42, maxLife: 0.42, color: portal.colorA, lineWidth: 3 },
                { x: nx * CELL + CELL / 2, y: ny * CELL + CELL / 2, radius: 6, maxRadius: 68, life: 0.46, maxLife: 0.46, color: portal.colorB, lineWidth: 3.5 }
              );
              g.labels.push({
                x: nx * CELL + CELL / 2,
                y: ny * CELL,
                vy: -42,
                text: 'NAT WARP!',
                color: portal.colorB,
                life: 0.75,
                maxLife: 0.75,
                scale: 1,
              });
            } else if (nx === portal.b.x && ny === portal.b.y) {
              const inX = nx * CELL + CELL / 2;
              const inY = ny * CELL + CELL / 2;
              nx = portal.a.x;
              ny = portal.a.y;
              g.portalCooldown = 0.45;
              audioEngine.playArcadePortalWarp();
              spawnBurst(inX, inY, portal.colorB, 14, false);
              spawnBurst(nx * CELL + CELL / 2, ny * CELL + CELL / 2, portal.colorA, 16, false);
              g.shockwaves.push(
                { x: inX, y: inY, radius: 6, maxRadius: 60, life: 0.42, maxLife: 0.42, color: portal.colorB, lineWidth: 3 },
                { x: nx * CELL + CELL / 2, y: ny * CELL + CELL / 2, radius: 6, maxRadius: 68, life: 0.46, maxLife: 0.46, color: portal.colorA, lineWidth: 3.5 }
              );
              g.labels.push({
                x: nx * CELL + CELL / 2,
                y: ny * CELL,
                vy: -42,
                text: 'NAT WARP!',
                color: portal.colorA,
                life: 0.75,
                maxLife: 0.75,
                scale: 1,
              });
            }
          }

          const isGhost = g.ghostTimer > 0 || g.sectorGraceTimer > 0;

          // Firewall obstacle collision (phaseable during VPN Ghost or sector transition grace!)
          const hitWall =
            !isGhost && g.sector.walls.some((w) => w.x === nx && w.y === ny);

          // Self-collision (phaseable during VPN Ghost!)
          const hitSelf =
            !isGhost && g.snake.slice(0, -1).some((seg) => seg.x === nx && seg.y === ny);

          if (hitWall || hitSelf) {
            const cx = nx * CELL + CELL / 2;
            const cy = ny * CELL + CELL / 2;
            g.combo = 0;
            g.lives -= 1;
            setCombo(0);
            setLives(Math.max(0, g.lives));
            g.screenShake = 11;
            g.gridFlash = 0.85;
            g.gridFlashColor = '#FB7185';
            spawnBurst(cx, cy, '#FB7185', 22, true);
            g.shockwaves.push({
              x: cx,
              y: cy,
              radius: 8,
              maxRadius: 90,
              life: 0.45,
              maxLife: 0.45,
              color: '#FB7185',
              lineWidth: 3.5,
            });
            audioEngine.playArcadeShield();

            if (g.lives <= 0) {
              finishGame();
              break;
            } else {
              // Grant brief ghost phase recovery so player isn't trapped in a wall
              g.ghostTimer = Math.max(g.ghostTimer, 2.2);
              g.snake = [{ x: nx, y: ny }, ...g.snake.slice(0, -1)];
              pushBanner(
                langRef.current === 'de'
                  ? hitWall
                    ? 'FIREWALL-KOLLISION! −1 LEBEN'
                    : 'SELBST-KOLLISION! −1 LEBEN'
                  : hitWall
                    ? 'FIREWALL HIT! −1 LIFE'
                    : 'SELF HIT! −1 LIFE',
                '#FB7185'
              );
              continue;
            }
          }

          const newHead: GridPt = { x: nx, y: ny };

          // Check Tactical Power-Up pickup
          if (g.powerUp && g.powerUp.x === nx && g.powerUp.y === ny) {
            const picked = g.powerUp;
            const meta = SNAKE_POWERUPS[picked.kind];
            const px = nx * CELL + CELL / 2;
            const py = ny * CELL + CELL / 2;
            g.powerUp = null;
            g.powerUpCooldown = 18;
            audioEngine.playArcadePowerup();
            spawnBurst(px, py, meta.color, 20, true);
            g.shockwaves.push({
              x: px,
              y: py,
              radius: 8,
              maxRadius: 95,
              life: 0.5,
              maxLife: 0.5,
              color: meta.color,
              lineWidth: 3.5,
            });

            if (picked.kind === 'ghost') {
              g.ghostTimer = Math.max(g.ghostTimer, meta.durationSec);
            } else if (picked.kind === 'slow') {
              g.slowTimer = Math.max(g.slowTimer, meta.durationSec);
            } else if (picked.kind === 'x2') {
              g.x2Timer = Math.max(g.x2Timer, meta.durationSec);
            } else if (picked.kind === 'trim') {
              const cutCount = Math.min(4, Math.max(0, g.snake.length - 4));
              const trimmed = g.snake.slice(g.snake.length - cutCount);
              g.snake = g.snake.slice(0, g.snake.length - cutCount);
              g.prevSnake = g.prevSnake.slice(0, g.snake.length);
              for (const seg of trimmed) {
                spawnBurst(seg.x * CELL + CELL / 2, seg.y * CELL + CELL / 2, meta.color, 8, true);
              }
              g.score += 150;
            }

            pushBanner(l(meta.title), meta.color);
            g.labels.push({
              x: px,
              y: py - 12,
              vy: -48,
              text: `${meta.shortTag} AKTIV!`,
              color: meta.color,
              life: 1.0,
              maxLife: 1.0,
              scale: 1.15,
            });
          }

          // Check Answer Orb collision
          const hitOrb = g.orbs.find((o) => o.x === nx && o.y === ny);

          if (hitOrb) {
            const ox = nx * CELL + CELL / 2;
            const oy = ny * CELL + CELL / 2;

            if (hitOrb.isCorrect) {
              g.snake = [newHead, ...g.snake];
              g.combo += 1;
              if (g.combo > g.bestCombo) g.bestCombo = g.combo;
              g.solved += 1;

              const rank = getSubnetSnakeRank(g.combo);
              const boostBonus = g.boostHeld ? 1.25 : 1;
              const x2Mult = g.x2Timer > 0 ? 2 : 1;
              const gained = Math.round(110 * rank.multiplier * boostBonus * x2Mult);
              g.score += gained;

              audioEngine.playArcadeSnakeEat(g.combo);
              const burstColor = rank.isKing ? '#FACC15' : rank.isOverdrive ? '#E879F9' : '#34D399';
              spawnBurst(ox, oy, burstColor, 26, true);
              g.shockwaves.push({
                x: ox,
                y: oy,
                radius: 8,
                maxRadius: 120,
                life: 0.52,
                maxLife: 0.52,
                color: burstColor,
                lineWidth: 4,
              });
              g.gridFlash = 0.65;
              g.gridFlashColor = burstColor;
              g.screenShake = Math.max(g.screenShake, rank.isOverdrive ? 6.5 : 4);

              g.labels.push({
                x: ox,
                y: oy - 10,
                vy: -54,
                text: `+${gained}${g.boostHeld ? ' NITRO!' : ''}`,
                color: burstColor,
                life: 0.95,
                maxLife: 0.95,
                scale: rank.isOverdrive ? 1.22 : 1.05,
              });

              setFeedback({
                text: `✓ ${g.challenge.correct} — ${l(g.challenge.explain)}`,
                tone: 'good',
              });

              // Milestone rank banners
              if (g.combo === 10) {
                pushBanner('SUBNET KING ×3!', '#FACC15');
                audioEngine.playLevelUp();
              } else if (g.combo === 6) {
                pushBanner('VLSM OVERDRIVE ×2!', '#E879F9');
              } else if (g.combo === 3) {
                pushBanner('CIDR SURFER ×1.5!', '#38BDF8');
              }

              // Check Sector Transition every 5 solved CIDR challenges!
              const nextSector = getSectorForSolvedCount(g.solved);
              if (nextSector.index !== g.sector.index) {
                g.sector = nextSector;
                g.sectorGraceTimer = 2.8;
                setSector(nextSector);
                audioEngine.playLevelUp();
                pushBanner(
                  `${langRef.current === 'de' ? 'SEKTOR' : 'SECTOR'} ${nextSector.index} · ${l(nextSector.name)}`,
                  nextSector.accent
                );
              }

              loadNextChallenge();
            } else {
              // Wrong orb eaten
              g.snake = [newHead, ...g.snake.slice(0, -1)];
              g.orbs = g.orbs.filter((o) => o !== hitOrb);
              g.combo = 0;
              g.lives -= 1;
              setCombo(0);
              setLives(Math.max(0, g.lives));

              audioEngine.playArcadeShield();
              spawnBurst(ox, oy, '#FB7185', 18, true);
              g.shockwaves.push({
                x: ox,
                y: oy,
                radius: 6,
                maxRadius: 85,
                life: 0.42,
                maxLife: 0.42,
                color: '#FB7185',
                lineWidth: 3.5,
              });
              g.gridFlash = 0.8;
              g.gridFlashColor = '#FB7185';
              g.screenShake = 9;

              g.labels.push({
                x: ox,
                y: oy - 10,
                vy: -42,
                text: isDe ? 'FALSCHER ORB!' : 'WRONG ORB!',
                color: '#FB7185',
                life: 0.85,
                maxLife: 0.85,
                scale: 1.05,
              });

              setFeedback({
                text: `${isDe ? 'Falsch!' : 'Miss!'} ${isDe ? 'Tipp:' : 'Hint:'} ${l(g.challenge.explain)}`,
                tone: 'bad',
              });

              if (g.lives <= 0) {
                finishGame();
                break;
              }
            }
          } else {
            g.snake = [newHead, ...g.snake.slice(0, -1)];
          }
        }

        // Update particles, shockwaves, labels, hype banner
        for (let i = g.sparks.length - 1; i >= 0; i--) {
          const s = g.sparks[i];
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vx *= 0.96;
          s.vy *= 0.96;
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
          setSolved(g.solved);
          setCombo(g.combo);
          setBestCombo(g.bestCombo);
          setActivePowers({
            ghost: Math.ceil(g.ghostTimer * 10) / 10,
            slow: Math.ceil(g.slowTimer * 10) / 10,
            x2: Math.ceil(g.x2Timer * 10) / 10,
            boost: g.boostHeld,
          });
        }
      }

      // =====================================================================
      // 60-FPS CYBER-NEON PCB & INTERPOLATED SERPENT RENDERER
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

          // Screen shake
          if (!prefersReducedMotion && g.screenShake > 0.2) {
            ctx.translate(
              (Math.random() - 0.5) * g.screenShake * 1.4,
              (Math.random() - 0.5) * g.screenShake * 1.4
            );
          }

          const rank = getSubnetSnakeRank(g.combo);
          const isGhost = g.ghostTimer > 0 || g.sectorGraceTimer > 0;
          const isSlow = g.slowTimer > 0;

          // 1. Deep Cyber-Circuit Backdrop
          const bgGrad = ctx.createLinearGradient(0, 0, W, H);
          if (isSlow) {
            bgGrad.addColorStop(0, '#041A16');
            bgGrad.addColorStop(0.5, '#07241D');
            bgGrad.addColorStop(1, '#041312');
          } else if (rank.isKing) {
            bgGrad.addColorStop(0, '#160F29');
            bgGrad.addColorStop(0.5, '#1B1136');
            bgGrad.addColorStop(1, '#0B0A1F');
          } else {
            bgGrad.addColorStop(0, '#050A18');
            bgGrad.addColorStop(0.5, '#0B132B');
            bgGrad.addColorStop(1, '#050916');
          }
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, W, H);

          // Subtle PCB Grid + Sector Accent Tint
          ctx.strokeStyle =
            g.gridFlash > 0.05
              ? `${g.gridFlashColor}33`
              : rank.isOverdrive
                ? 'rgba(232, 121, 249, 0.09)'
                : 'rgba(56, 189, 248, 0.065)';
          ctx.lineWidth = 1;
          for (let x = 0; x <= COLS; x++) {
            ctx.beginPath();
            ctx.moveTo(x * CELL, 0);
            ctx.lineTo(x * CELL, H);
            ctx.stroke();
          }
          for (let y = 0; y <= ROWS; y++) {
            ctx.beginPath();
            ctx.moveTo(0, y * CELL);
            ctx.lineTo(W, y * CELL);
            ctx.stroke();
          }

          // Animated Circuit-Board Data Pulses racing across grid tracks
          for (const p of g.pulses) {
            ctx.save();
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = rank.isOverdrive ? 0.34 : 0.18;
            ctx.lineWidth = 2;
            ctx.beginPath();
            if (p.horizontal) {
              const y = p.track * CELL;
              ctx.moveTo(p.pos - p.length, y);
              ctx.lineTo(p.pos, y);
            } else {
              const x = p.track * CELL;
              ctx.moveTo(x, p.pos - p.length);
              ctx.lineTo(x, p.pos);
            }
            ctx.stroke();
            ctx.restore();
          }

          // Perimeter Neon Wrap-Around Frame
          ctx.strokeStyle = rank.isKing
            ? `hsla(${(g.bgTime * 110) % 360}, 92%, 62%, 0.65)`
            : g.sector.accent;
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 3;
          ctx.strokeRect(2, 2, W - 4, H - 4);
          ctx.globalAlpha = 1;

          // 2. Firewall Obstacles (Sectors 2–4)
          for (const wall of g.sector.walls) {
            const wx = wall.x * CELL + 2;
            const wy = wall.y * CELL + 2;
            const ws = CELL - 4;
            ctx.save();
            ctx.globalAlpha = isGhost ? 0.35 : 0.95;
            ctx.shadowColor = '#F43F5E';
            ctx.shadowBlur = isGhost ? 4 : 12;
            const wGrad = ctx.createLinearGradient(wx, wy, wx, wy + ws);
            wGrad.addColorStop(0, '#FB7185');
            wGrad.addColorStop(0.5, '#E11D48');
            wGrad.addColorStop(1, '#881337');
            drawRoundedRect(ctx, wx, wy, ws, ws, 6);
            ctx.fillStyle = wGrad;
            ctx.fill();

            ctx.shadowBlur = 0;
            ctx.strokeStyle = 'rgba(255, 228, 230, 0.55)';
            ctx.lineWidth = 1.2;
            ctx.stroke();

            // Inner laser hazard cross
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
            ctx.beginPath();
            ctx.moveTo(wx + 7, wy + 7);
            ctx.lineTo(wx + ws - 7, wy + ws - 7);
            ctx.moveTo(wx + ws - 7, wy + 7);
            ctx.lineTo(wx + 7, wy + ws - 7);
            ctx.stroke();
            ctx.restore();
          }

          // 3. Spinning NAT Wormhole Portals
          if (g.sector.portal) {
            const drawPortal = (pt: GridPt, color: string, spinDir: number) => {
              const cx = pt.x * CELL + CELL / 2;
              const cy = pt.y * CELL + CELL / 2;
              ctx.save();
              ctx.translate(cx, cy);
              ctx.shadowColor = color;
              ctx.shadowBlur = 16;

              // Outer swirling dashed vortex ring
              ctx.rotate(g.bgTime * 2.8 * spinDir);
              ctx.strokeStyle = color;
              ctx.lineWidth = 2.6;
              ctx.setLineDash([7, 5]);
              ctx.beginPath();
              ctx.arc(0, 0, 14, 0, Math.PI * 2);
              ctx.stroke();
              ctx.setLineDash([]);

              // Inner counter-rotating core ring
              ctx.rotate(-g.bgTime * 5.2 * spinDir);
              ctx.strokeStyle = '#FFFFFF';
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.arc(0, 0, 8, 0, Math.PI * 1.45);
              ctx.stroke();

              // Glowing vortex center
              const pGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 11);
              pGrad.addColorStop(0, '#FFFFFF');
              pGrad.addColorStop(0.5, color);
              pGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
              ctx.fillStyle = pGrad;
              ctx.beginPath();
              ctx.arc(0, 0, 11, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            };

            drawPortal(g.sector.portal.a, g.sector.portal.colorA, 1);
            drawPortal(g.sector.portal.b, g.sector.portal.colorB, -1);
          }

          // 4. Tactical Power-Up Token (with live countdown ring)
          if (g.powerUp) {
            const pu = g.powerUp;
            const meta = SNAKE_POWERUPS[pu.kind];
            const cx = pu.x * CELL + CELL / 2;
            const cy = pu.y * CELL + CELL / 2 + Math.sin(g.bgTime * 5) * 2.5;
            const frac = Math.max(0, pu.ttl / pu.maxTtl);

            ctx.save();
            ctx.translate(cx, cy);
            ctx.shadowColor = meta.color;
            ctx.shadowBlur = 16;

            // Countdown arc
            ctx.strokeStyle = meta.color;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.arc(0, 0, 16, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
            ctx.stroke();

            // Hexagon/badge core
            ctx.fillStyle = '#0F172A';
            ctx.beginPath();
            ctx.arc(0, 0, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1.2;
            ctx.stroke();

            ctx.shadowBlur = 0;
            ctx.fillStyle = meta.color;
            ctx.font = '900 8.5px ui-monospace, SFMono-Regular, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(meta.shortTag, 0, 0.5);
            ctx.restore();
          }

          // 5. Holographic CIDR Answer Orbs
          const headPt = g.snake[0] ?? { x: 8, y: 7 };
          for (const orb of g.orbs) {
            const cx = orb.x * CELL + CELL / 2;
            const cy = orb.y * CELL + CELL / 2 + Math.sin(g.bgTime * 4 + orb.phase) * 2.2;
            const dist = Math.hypot(orb.x - headPt.x, orb.y - headPt.y);
            const nearBoost = dist <= 3.5 ? 1 : 0;

            ctx.save();
            // Orbital radar ring around orb
            ctx.strokeStyle = nearBoost ? 'rgba(250, 204, 21, 0.7)' : 'rgba(245, 158, 11, 0.28)';
            ctx.lineWidth = nearBoost ? 2 : 1.3;
            ctx.beginPath();
            ctx.arc(
              cx,
              cy,
              19 + Math.sin(g.bgTime * 5 + orb.phase) * 2.5,
              g.bgTime * 2 + orb.phase,
              g.bgTime * 2 + orb.phase + Math.PI * 1.4
            );
            ctx.stroke();

            // Glowing Hologram Pill
            const pillW = Math.max(48, orb.label.length * 8.2 + 16);
            const pillH = 26;
            ctx.shadowColor = nearBoost ? '#FACC15' : '#F59E0B';
            ctx.shadowBlur = nearBoost ? 18 : 11;

            const oGrad = ctx.createLinearGradient(cx, cy - pillH / 2, cx, cy + pillH / 2);
            oGrad.addColorStop(0, '#1E293B');
            oGrad.addColorStop(1, '#0F172A');
            drawRoundedRect(ctx, cx - pillW / 2, cy - pillH / 2, pillW, pillH, 9);
            ctx.fillStyle = oGrad;
            ctx.fill();

            ctx.strokeStyle = nearBoost ? '#FDE047' : '#F59E0B';
            ctx.lineWidth = nearBoost ? 2.4 : 1.8;
            ctx.stroke();

            // Top glass shine
            ctx.shadowBlur = 0;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
            drawRoundedRect(ctx, cx - pillW / 2 + 3, cy - pillH / 2 + 2, pillW - 6, 6, 4);
            ctx.fill();

            ctx.fillStyle = '#FEF3C7';
            ctx.font = '800 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(orb.label, cx, cy + 0.5);
            ctx.restore();
          }

          // 6. Shockwave Rings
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

          // 7. Smooth 60-FPS Sub-Cell Interpolated Cyber-Serpent!
          let currentStepSec = Math.max(0.098, 0.178 - g.solved * 0.0032);
          if (g.slowTimer > 0) currentStepSec *= 1.48;
          if (g.boostHeld) currentStepSec *= 0.66;
          const interp =
            phaseRef.current === 'PLAYING'
              ? Math.max(0, Math.min(1, g.stepAccum / currentStepSec))
              : 1;

          const renderPts: { x: number; y: number }[] = g.snake.map((seg, idx) => {
            const prev = g.prevSnake[Math.min(idx, g.prevSnake.length - 1)] ?? seg;
            const dx = seg.x - prev.x;
            const dy = seg.y - prev.y;
            // Skip interpolation on wrap-around edge or NAT portal jump
            if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
              return { x: seg.x * CELL + CELL / 2, y: seg.y * CELL + CELL / 2 };
            }
            return {
              x: (prev.x + dx * interp) * CELL + CELL / 2,
              y: (prev.y + dy * interp) * CELL + CELL / 2,
            };
          });

          // Draw segments tail-to-head so the head sits cleanly on top
          for (let i = renderPts.length - 1; i >= 0; i--) {
            const pt = renderPts[i];
            const ratio = 1 - i / Math.max(1, renderPts.length);
            const isHead = i === 0;
            const radius = isHead ? 13.5 : 8.5 + ratio * 4;

            ctx.save();
            if (isGhost) {
              ctx.globalAlpha = 0.55 + Math.sin(g.bgTime * 14) * 0.2;
            }

            let segColor: string;
            if (rank.isKing) {
              segColor = `hsl(${(g.bgTime * 150 + i * 16) % 360}, 92%, 58%)`;
            } else if (isGhost) {
              segColor = '#22D3EE';
            } else if (g.x2Timer > 0) {
              segColor = i % 2 === 0 ? '#FACC15' : '#F97316';
            } else if (rank.isOverdrive) {
              segColor = i % 2 === 0 ? '#E879F9' : '#A855F7';
            } else if (isSlow) {
              segColor = i % 2 === 0 ? '#34D399' : '#059669';
            } else {
              segColor = isHead ? '#7DD3FC' : i % 2 === 0 ? '#38BDF8' : '#0284C7';
            }

            // Connect consecutive segments when adjacent (no wrap jump)
            if (i > 0) {
              const nextPt = renderPts[i - 1];
              if (Math.hypot(nextPt.x - pt.x, nextPt.y - pt.y) < CELL * 1.6) {
                ctx.strokeStyle = segColor;
                ctx.lineWidth = radius * 1.7;
                ctx.lineCap = 'round';
                ctx.shadowColor = segColor;
                ctx.shadowBlur = g.boostHeld || rank.isOverdrive ? 14 : 7;
                ctx.beginPath();
                ctx.moveTo(pt.x, pt.y);
                ctx.lineTo(nextPt.x, nextPt.y);
                ctx.stroke();
              }
            }

            // Segment node core
            ctx.shadowColor = segColor;
            ctx.shadowBlur = isHead ? 18 : 8;
            ctx.fillStyle = segColor;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
            ctx.fill();

            // Inner neon spine highlight
            ctx.shadowBlur = 0;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, radius * 0.42, 0, Math.PI * 2);
            ctx.fill();

            // Cyber-Serpent Directional Head Visor & Glowing Eyes
            if (isHead) {
              let angle = 0;
              if (g.dir === 'DOWN') angle = Math.PI / 2;
              else if (g.dir === 'LEFT') angle = Math.PI;
              else if (g.dir === 'UP') angle = -Math.PI / 2;

              ctx.translate(pt.x, pt.y);
              ctx.rotate(angle);

              // Sleek directional visor stripe
              ctx.fillStyle = '#0F172A';
              drawRoundedRect(ctx, 1, -8, 9, 16, 4);
              ctx.fill();

              // Glowing cyan/gold cyber-eyes
              ctx.fillStyle = rank.isKing ? '#FACC15' : '#FFFFFF';
              ctx.shadowColor = '#FFFFFF';
              ctx.shadowBlur = 8;
              ctx.beginPath();
              ctx.arc(6, -4.2, 2.3, 0, Math.PI * 2);
              ctx.arc(6, 4.2, 2.3, 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.restore();
          }

          // 8. Sparks & Tumbling Debris Shards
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

          // 9. Floating Score Popups
          for (const lb of g.labels) {
            const alpha = Math.max(0, lb.life / lb.maxLife);
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.font = `900 ${Math.round(13 * lb.scale)}px ui-sans-serif, system-ui, sans-serif`;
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
            ctx.translate(W / 2, 24);
            ctx.scale(popScale, popScale);
            ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
            ctx.font = '900 13px ui-sans-serif, system-ui, sans-serif';
            const tw = Math.min(W - 60, ctx.measureText(hb.text).width + 28);
            drawRoundedRect(ctx, -tw / 2, -13, tw, 26, 13);
            ctx.fillStyle = 'rgba(2, 6, 23, 0.84)';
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

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [finishGame, isDe, l, loadNextChallenge, pushBanner, spawnBurst]);

  // Touch swipe controls directly on the canvas
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const start = touchStartRef.current;
    const t = e.touches[0];
    if (!start || !t || phaseRef.current !== 'PLAYING') return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.hypot(dx, dy) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      queueDirection(dx > 0 ? 'RIGHT' : 'LEFT');
    } else {
      queueDirection(dy > 0 ? 'DOWN' : 'UP');
    }
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const highScore = state.arcade.records['subnet-snake']?.highScore ?? 0;
  const comboRank = getSubnetSnakeRank(combo);
  const catBadge = CATEGORY_BADGES[challenge.category];

  return (
    <ArcadeGameShell
      title="Subnet Snake"
      subtitle={
        isDe
          ? '60-FPS Cyber-Serpent, 40 IHK CIDR/IPv6-Aufgaben, NAT-Wurmloch-Portale & Taktik-Power-Ups'
          : '60-FPS Cyber-Serpent, 40 IHK CIDR/IPv6 challenges, NAT Wormhole Portals & tactical power-ups'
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
          <span className="tabular-nums">{solved} CIDR</span>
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
        {/* Live Target Prompt & Sector / Power-Up Header */}
        <div className="surface-card rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="px-2 py-0.5 rounded-md font-mono text-[11px] font-extrabold uppercase tracking-wider shrink-0 bg-slate-900/8 dark:bg-white/10"
              style={{ color: catBadge.color }}
            >
              {catBadge.label}
            </span>
            <div className="font-display text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-50 leading-snug">
              {l(challenge.prompt)}
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap text-xs font-mono">
            <span className="font-bold" style={{ color: sector.accent }}>
              S{sector.index} · {l(sector.name)}
            </span>
            {activePowers.ghost > 0 && (
              <span className="inline-flex items-center gap-1 font-bold text-cyan-500">
                <Shield className="w-3.5 h-3.5" />
                VPN {activePowers.ghost.toFixed(1)}s
              </span>
            )}
            {activePowers.slow > 0 && (
              <span className="inline-flex items-center gap-1 font-bold text-emerald-500">
                <Clock className="w-3.5 h-3.5" />
                SLOW {activePowers.slow.toFixed(1)}s
              </span>
            )}
            {activePowers.x2 > 0 && (
              <span className="inline-flex items-center gap-1 font-bold text-amber-500">
                <Zap className="w-3.5 h-3.5" />
                ×2 {activePowers.x2.toFixed(1)}s
              </span>
            )}
            {activePowers.boost && (
              <span className="font-bold text-sky-500">⚡ NITRO</span>
            )}
          </div>
        </div>

        {/* Larger 24×14 60-FPS Cyber-Neon Arena */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 dark:border-white/[0.08] bg-[#050A18] shadow-xl">
          <canvas
            ref={canvasRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            className="w-full h-auto block aspect-[24/14] touch-none select-none"
            aria-label="Subnet Snake Arena"
          />

          {phase !== 'PLAYING' && (
            <div className="absolute inset-0 bg-slate-950/82 backdrop-blur-xs flex items-center justify-center p-6">
              <div className="max-w-lg text-center space-y-4 text-white">
                {phase === 'TITLE' && (
                  <>
                    <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-sky-400">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>CYBER-NEON ROUTING RUNNER 2.0</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
                      Subnet Snake
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {isDe
                        ? 'Meistere 40 IHK-Subnetting-, VLSM- & IPv6-Aufgaben in 4 dynamischen Sektoren mit 🌀 NAT-Wurmloch-Portalen, Firewall-Schotten und Fiber-Optic Nitro-Boost (Shift / Leertaste)!'
                        : 'Master 40 IHK Subnetting, VLSM & IPv6 challenges across 4 dynamic sectors with 🌀 NAT Wormhole Portals, firewall bulkheads, and Fiber-Optic Nitro Boost (Shift / Space)!'}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono">
                      {SNAKE_POWERUP_KINDS.map((kind) => {
                        const meta = SNAKE_POWERUPS[kind];
                        return (
                          <span
                            key={kind}
                            className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-white/10 font-bold"
                            style={{ color: meta.color }}
                          >
                            {meta.shortTag} · {l(meta.title).split(' ')[0]}
                          </span>
                        );
                      })}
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
                      <span>{isDe ? 'Routing starten' : 'Start Routing'}</span>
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
                      {isDe ? 'Routing-Runde beendet' : 'Run Complete'}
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
                          CIDR
                        </div>
                        <div className="font-mono text-lg font-extrabold text-sky-300">
                          {solved}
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
                      <span>{isDe ? 'Nochmal routen' : 'Play Again'}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Learning Explainer Bar + Nitro & Touch D-Pad */}
        <div className="surface-card rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex-1 space-y-1 text-left w-full">
            <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Network className="w-3.5 h-3.5" />
              <span>
                {feedback.tone === 'good'
                  ? isDe
                    ? 'Gelöst — Merkregel'
                    : 'Solved — Formula'
                  : feedback.tone === 'bad'
                    ? isDe
                      ? 'Lern-Hinweis'
                      : 'Learning Hint'
                    : isDe
                      ? 'Steuerung & Lern-Tipp'
                      : 'Controls & Tip'}
              </span>
            </div>
            <p
              className={`text-xs sm:text-sm font-medium leading-relaxed ${
                feedback.tone === 'good'
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : feedback.tone === 'bad'
                    ? 'text-rose-700 dark:text-rose-300'
                    : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {feedback.text ||
                (isDe
                  ? 'WASD / Pfeiltasten oder Wischen zum Steuern · Shift / Leertaste für +25% Nitro-Boost · Alle 5 Treffer wechselt der Sektor!'
                  : 'WASD / Arrows or Swipe to steer · Hold Shift / Space for +25% Nitro Boost · New arena sector unlocks every 5 hits!')}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Hold-to-Nitro button for touch / mouse players */}
            <button
              type="button"
              onPointerDown={() => {
                gameRef.current.boostHeld = true;
              }}
              onPointerUp={() => {
                gameRef.current.boostHeld = false;
              }}
              onPointerLeave={() => {
                gameRef.current.boostHeld = false;
              }}
              className="h-12 px-3.5 rounded-xl btn-secondary text-xs font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer select-none"
              title={isDe ? 'Gedrückt halten für Nitro-Boost' : 'Hold for Nitro Boost'}
            >
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>NITRO</span>
            </button>

            <div className="grid grid-cols-3 gap-1.5 w-32" aria-label="Touch D-Pad">
              <div />
              <button
                type="button"
                onClick={() => queueDirection('UP')}
                aria-label="Up"
                className="h-10 rounded-xl btn-secondary flex items-center justify-center cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <div />
              <button
                type="button"
                onClick={() => queueDirection('LEFT')}
                aria-label="Left"
                className="h-10 rounded-xl btn-secondary flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => queueDirection('DOWN')}
                aria-label="Down"
                className="h-10 rounded-xl btn-secondary flex items-center justify-center cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => queueDirection('RIGHT')}
                aria-label="Right"
                className="h-10 rounded-xl btn-secondary flex items-center justify-center cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </ArcadeGameShell>
  );
}
