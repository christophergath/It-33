import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Crown,
  Flame,
  Heart,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { ArcadeGameShell } from '../../components/arcade/ArcadeGameShell';
import { audioEngine } from '../../engine/audioEngine';
import {
  BREAKOUT_CAPSULES,
  BREAKOUT_CAPSULE_KINDS,
  BREAKOUT_POWER_QUIZZES,
  createBreakoutLevel,
  findEmpBlastIndices,
  getBreakoutComboRank,
  type BreakoutBrick,
  type BreakoutCapsuleKind,
  type BreakoutLevelMeta,
  type BreakoutPowerQuiz,
} from '../../engine/packetBreakoutEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';

type GamePhase = 'title' | 'playing' | 'quiz' | 'paused' | 'gameover';

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  stuckToPaddle: boolean;
  stuckOffset: number;
  trail: { x: number; y: number }[];
}

interface Capsule {
  x: number;
  y: number;
  vy: number;
  kind: BreakoutCapsuleKind;
  phase: number;
}

interface LaserShot {
  x: number;
  y: number;
  vy: number;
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
  rot: number;
  vRot: number;
  shard?: boolean;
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

interface LightningArc {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
  maxLife: number;
  color: string;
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

interface BokehDot {
  x: number;
  y: number;
  r: number;
  vy: number;
  alpha: number;
  hue: number;
}

interface HypeBanner {
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

const LOGICAL_W = 760;
const LOGICAL_H = 470;
const PADDLE_BASE_W = 114;
const PADDLE_WIDE_W = 186;
const PADDLE_H = 15;
const PADDLE_Y = LOGICAL_H - 36;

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

export function PacketBreakoutGame() {
  const { state, recordArcadeResult } = useGameStore();
  const { language, l } = useTranslation();
  const isDe = language === 'de';
  const record = state.arcade.records['packet-breakout'];

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<GamePhase>('title');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [levelMeta, setLevelMeta] = useState<BreakoutLevelMeta>(
    () => createBreakoutLevel(1, LOGICAL_W).meta
  );
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [bricksBroken, setBricksBroken] = useState(0);
  const [activePowers, setActivePowers] = useState({
    fire: 0,
    laser: 0,
    wide: 0,
    shield: 0,
    balls: 1,
  });
  const [activeQuiz, setActiveQuiz] = useState<{
    quiz: BreakoutPowerQuiz;
    kind: BreakoutCapsuleKind;
  } | null>(null);
  const [statusFeed, setStatusFeed] = useState<string | null>(null);
  const [runSummary, setRunSummary] = useState<{
    xpAwarded: number;
    isNewHighScore: boolean;
  } | null>(null);

  const phaseRef = useRef<GamePhase>('title');
  phaseRef.current = phase;

  const langRef = useRef(language);
  langRef.current = language;

  const gameRef = useRef({
    paddleX: LOGICAL_W / 2 - PADDLE_BASE_W / 2,
    paddleW: PADDLE_BASE_W,
    paddleVx: 0,
    prevPaddleX: LOGICAL_W / 2 - PADDLE_BASE_W / 2,
    paddleRecoil: 0,
    paddleFlash: 0,
    wideTimer: 0,
    fireTimer: 0,
    laserTimer: 0,
    laserCooldown: 0,
    shieldCharges: 0,
    shieldFlash: 0,
    keys: { left: false, right: false },
    balls: [] as Ball[],
    bricks: [] as BreakoutBrick[],
    capsules: [] as Capsule[],
    lasers: [] as LaserShot[],
    sparks: [] as Spark[],
    shockwaves: [] as Shockwave[],
    arcs: [] as LightningArc[],
    labels: [] as FloatingLabel[],
    bokeh: Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 97) % LOGICAL_W) + 12,
      y: ((i * 61) % LOGICAL_H) + 10,
      r: 1.4 + (i % 4) * 1.1,
      vy: 12 + (i % 5) * 6,
      alpha: 0.14 + (i % 3) * 0.09,
      hue: 195 + (i % 5) * 26,
    })) as BokehDot[],
    hypeBanner: null as HypeBanner | null,
    screenShake: 0,
    hitStop: 0,
    bgTime: 0,
    score: 0,
    lives: 3,
    level: 1,
    bricksBroken: 0,
    combo: 0,
    bestCombo: 0,
    kingAnnounced: false,
    quizCursor: 0,
    capsuleBag: [] as BreakoutCapsuleKind[],
    capsuleDropCooldown: 5,
    uiSyncTimer: 0,
    finished: false,
  });

  const triggerHype = useCallback(
    (
      event:
        | 'breakoutStart'
        | 'breakoutMulti'
        | 'breakoutFire'
        | 'breakoutLaser'
        | 'breakoutShield'
        | 'breakoutEmp'
        | 'breakoutLevel'
        | 'breakoutKing'
        | 'powerup'
        | 'streak5'
        | 'overdrive'
        | 'miss'
        | 'gameover'
        | 'highscore',
      color: string,
      _force = false
    ) => {
      const captions: Record<typeof event, { de: string; en: string }> = {
        breakoutStart: { de: 'Firewall brechen — Ball abfeuern!', en: 'Breach the firewall — launch!' },
        breakoutMulti: { de: '3× Multi-Ball Chaos!', en: '3× Multi-Ball Chaos!' },
        breakoutFire: { de: 'Plasma-Feuerball aktiv!', en: 'Plasma Fireball online!' },
        breakoutLaser: { de: 'Zwillings-Laser scharf!', en: 'Twin Lasers armed!' },
        breakoutShield: { de: 'Firewall-Boden-Schild aktiv!', en: 'Firewall Floor Shield online!' },
        breakoutEmp: { de: 'EMP Kettenreaktion! Bämm!', en: 'EMP Chain Blast! Boom!' },
        breakoutLevel: { de: 'Level geknackt! Nächste Firewall!', en: 'Level crushed! Next firewall!' },
        breakoutKing: { de: 'BREAKOUT KING ×3!', en: 'BREAKOUT KING ×3!' },
        powerup: { de: 'Mega-Paddle aktiviert!', en: 'Mega Paddle activated!' },
        streak5: { de: '5× Kombo-Serie!', en: '5× Combo Streak!' },
        overdrive: { de: 'Hyper-Flow ×2!', en: 'Hyper Flow ×2!' },
        miss: { de: 'Ball verloren — weiter gehts!', en: 'Ball lost — keep rolling!' },
        gameover: { de: 'Starke Runde!', en: 'Great run!' },
        highscore: { de: 'Neuer Highscore!', en: 'New Highscore!' },
      };
      const caption = langRef.current === 'de' ? captions[event].de : captions[event].en;
      gameRef.current.hypeBanner = {
        text: caption.toUpperCase(),
        color,
        life: 1.75,
        maxLife: 1.75,
      };
      setStatusFeed(caption);
    },
    []
  );

  const pickNextCapsuleKind = (): BreakoutCapsuleKind => {
    const g = gameRef.current;
    if (g.capsuleBag.length === 0) {
      g.capsuleBag = [...BREAKOUT_CAPSULE_KINDS].sort(() => Math.random() - 0.5);
    }
    return g.capsuleBag.pop() ?? 'multi';
  };

  const makeDockedBall = (paddleX: number, paddleW: number): Ball => ({
    x: paddleX + paddleW / 2,
    y: PADDLE_Y - 10,
    vx: 0,
    vy: 0,
    r: 7.5,
    stuckToPaddle: true,
    stuckOffset: 0,
    trail: [],
  });

  const launchStuckBalls = useCallback(() => {
    const g = gameRef.current;
    const baseSpeed = Math.min(475, 315 + (g.level - 1) * 26);
    let launchedAny = false;

    for (const ball of g.balls) {
      if (!ball.stuckToPaddle) continue;
      ball.stuckToPaddle = false;
      const tilt = Math.max(-0.55, Math.min(0.55, g.paddleVx * 0.0011 + (Math.random() - 0.5) * 0.28));
      const angle = -Math.PI / 2 + tilt;
      ball.vx = Math.cos(angle) * baseSpeed;
      ball.vy = Math.sin(angle) * baseSpeed;
      launchedAny = true;

      g.shockwaves.push({
        x: ball.x,
        y: ball.y,
        radius: 6,
        maxRadius: 46,
        life: 0.34,
        maxLife: 0.34,
        color: g.fireTimer > 0 ? '#F97316' : '#38BDF8',
        lineWidth: 2.5,
      });
    }

    if (launchedAny) {
      g.paddleRecoil = 5;
      g.paddleFlash = 1;
      audioEngine.playArcadePaddleSnap(g.combo >= 4);
    }
  }, []);

  const fireTwinLasers = useCallback(() => {
    const g = gameRef.current;
    if (g.laserTimer <= 0 || g.laserCooldown > 0) return;
    g.laserCooldown = 0.34;
    const leftX = g.paddleX + 12;
    const rightX = g.paddleX + g.paddleW - 12;
    g.lasers.push(
      { x: leftX, y: PADDLE_Y - 8, vy: -560, color: '#EC4899' },
      { x: rightX, y: PADDLE_Y - 8, vy: -560, color: '#EC4899' }
    );
    g.paddleRecoil = Math.max(g.paddleRecoil, 2.5);
    audioEngine.playArcadeLaser(1.08);
  }, []);

  const finishRun = useCallback(() => {
    const g = gameRef.current;
    if (g.finished) return;
    g.finished = true;
    phaseRef.current = 'gameover';
    setPhase('gameover');

    const xpEarned = Math.min(160, Math.max(10, Math.round(g.score / 30) + g.level * 10));
    const res = recordArcadeResult({
      gameId: 'packet-breakout',
      score: g.score,
      xpEarned,
      bestMetric: `Lvl ${g.level} · ${g.bestCombo}×`,
    });
    setRunSummary(res);
    setScore(g.score);
    setBricksBroken(g.bricksBroken);
    setBestCombo(g.bestCombo);

    if (res.isNewHighScore && g.score > 0) {
      audioEngine.playLevelUp();
      triggerHype('highscore', '#FACC15', true);
    } else {
      audioEngine.playWrong();
      triggerHype('gameover', '#FB7185', true);
    }
  }, [recordArcadeResult, triggerHype]);

  const startGame = useCallback(() => {
    const g = gameRef.current;
    const { meta, bricks } = createBreakoutLevel(1, LOGICAL_W);

    g.paddleW = PADDLE_BASE_W;
    g.paddleX = LOGICAL_W / 2 - PADDLE_BASE_W / 2;
    g.prevPaddleX = g.paddleX;
    g.paddleVx = 0;
    g.paddleRecoil = 0;
    g.paddleFlash = 0;
    g.wideTimer = 0;
    g.fireTimer = 0;
    g.laserTimer = 0;
    g.laserCooldown = 0;
    g.shieldCharges = 0;
    g.shieldFlash = 0;
    g.balls = [makeDockedBall(g.paddleX, g.paddleW)];
    g.bricks = bricks;
    g.capsules = [];
    g.lasers = [];
    g.sparks = [];
    g.shockwaves = [];
    g.arcs = [];
    g.labels = [];
    g.hypeBanner = null;
    g.screenShake = 0;
    g.hitStop = 0;
    g.score = 0;
    g.lives = 3;
    g.level = 1;
    g.bricksBroken = 0;
    g.combo = 0;
    g.bestCombo = 0;
    g.kingAnnounced = false;
    g.capsuleBag = [];
    g.capsuleDropCooldown = 5;
    g.finished = false;

    setScore(0);
    setLives(3);
    setLevel(1);
    setLevelMeta(meta);
    setCombo(0);
    setBestCombo(0);
    setBricksBroken(0);
    setActivePowers({ fire: 0, laser: 0, wide: 0, shield: 0, balls: 1 });
    setActiveQuiz(null);
    setRunSummary(null);
    phaseRef.current = 'playing';
    setPhase('playing');

    audioEngine.playClick();
    triggerHype('breakoutStart', '#38BDF8', true);
  }, [triggerHype]);

  const resolvePowerQuiz = useCallback(
    (side: 'left' | 'right') => {
      if (!activeQuiz) return;
      const g = gameRef.current;
      const isRight = side === activeQuiz.quiz.correct;
      const meta = BREAKOUT_CAPSULES[activeQuiz.kind];

      if (isRight) {
        audioEngine.playArcadePowerup();
        g.score += 120;
        setScore(g.score);

        if (activeQuiz.kind === 'multi') {
          const speed = Math.min(475, 325 + (g.level - 1) * 24);
          const anchor = g.balls[0] ?? makeDockedBall(g.paddleX, g.paddleW);
          if (anchor.stuckToPaddle) {
            anchor.stuckToPaddle = false;
            anchor.vx = 0;
            anchor.vy = -speed;
          }
          const extras: Ball[] = [-0.42, 0.42].map((offset) => ({
            x: anchor.x,
            y: anchor.y,
            vx: Math.sin(offset) * speed,
            vy: -Math.cos(offset) * speed,
            r: 7.5,
            stuckToPaddle: false,
            stuckOffset: 0,
            trail: [],
          }));
          g.balls = [...g.balls, ...extras].slice(0, 6);
          g.shockwaves.push({
            x: anchor.x,
            y: anchor.y,
            radius: 10,
            maxRadius: 95,
            life: 0.48,
            maxLife: 0.48,
            color: meta.color,
            lineWidth: 3.5,
          });
          triggerHype('breakoutMulti', meta.color, true);
        } else if (activeQuiz.kind === 'fire') {
          g.fireTimer = Math.max(g.fireTimer, 10);
          g.shockwaves.push({
            x: g.paddleX + g.paddleW / 2,
            y: PADDLE_Y,
            radius: 12,
            maxRadius: 120,
            life: 0.5,
            maxLife: 0.5,
            color: meta.color,
            lineWidth: 3.5,
          });
          triggerHype('breakoutFire', meta.color, true);
        } else if (activeQuiz.kind === 'laser') {
          g.laserTimer = Math.max(g.laserTimer, 12);
          g.laserCooldown = 0.05;
          triggerHype('breakoutLaser', meta.color, true);
        } else if (activeQuiz.kind === 'wide') {
          g.wideTimer = Math.max(g.wideTimer, 14);
          g.paddleW = PADDLE_WIDE_W;
          g.paddleX = Math.max(8, Math.min(LOGICAL_W - g.paddleW - 8, g.paddleX - 30));
          triggerHype('powerup', meta.color, true);
        } else if (activeQuiz.kind === 'shield') {
          g.shieldCharges = Math.min(3, g.shieldCharges + 2);
          g.shieldFlash = 1;
          triggerHype('breakoutShield', meta.color, true);
        }

        g.labels.push({
          x: g.paddleX + g.paddleW / 2,
          y: PADDLE_Y - 26,
          vy: -42,
          text: `${meta.shortTag} UNLOCKED! +120`,
          color: meta.color,
          life: 1.2,
          maxLife: 1.2,
          scale: 1.15,
        });
      } else {
        audioEngine.playWrong();
        // Consolation micro-boost so wrong answers never kill the vibe
        g.wideTimer = Math.max(g.wideTimer, 4.5);
        g.paddleW = Math.max(g.paddleW, 148);
        setStatusFeed(
          isDe
            ? 'Knapp vorbei! Kleiner Trost-Boost (4s) — nächste Kapsel sitzt!'
            : 'Close one! Small consolation boost (4s) — nail the next capsule!'
        );
      }

      // Enforce clean breathing room before the next capsule can spawn
      g.capsuleDropCooldown = 14;
      setActiveQuiz(null);
      phaseRef.current = 'playing';
      setPhase('playing');
    },
    [activeQuiz, isDe, triggerHype]
  );

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phaseRef.current === 'quiz') {
        if (e.key === '1' || e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
          e.preventDefault();
          resolvePowerQuiz('left');
        } else if (e.key === '2' || e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          e.preventDefault();
          resolvePowerQuiz('right');
        }
        return;
      }

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        gameRef.current.keys.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        gameRef.current.keys.right = true;
      } else if (e.key === ' ' && phaseRef.current === 'playing') {
        e.preventDefault();
        launchStuckBalls();
        fireTwinLasers();
      } else if ((e.key === 'p' || e.key === 'P') && (phaseRef.current === 'playing' || phaseRef.current === 'paused')) {
        setPhase((prev) => (prev === 'playing' ? 'paused' : 'playing'));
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
  }, [fireTwinLasers, launchStuckBalls, resolvePowerQuiz]);

  // Main 60-FPS Physics & Visuals Loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const spawnBurst = (
      x: number,
      y: number,
      color: string,
      count: number,
      withShards = true
    ) => {
      const g = gameRef.current;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 70 + Math.random() * 210;
        const life = 0.35 + Math.random() * 0.38;
        g.sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 25,
          life,
          maxLife: life,
          size: withShards && i % 3 === 0 ? 4.5 + Math.random() * 3.5 : 2 + Math.random() * 2.5,
          color,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 14,
          shard: withShards && i % 3 === 0,
        });
      }
      if (g.sparks.length > 180) {
        g.sparks.splice(0, g.sparks.length - 180);
      }
    };

    const damageBrickAt = (
      idx: number,
      damage: number,
      source: 'ball' | 'fireball' | 'laser' | 'emp'
    ) => {
      const g = gameRef.current;
      const br = g.bricks[idx];
      if (!br || !br.alive) return;

      br.hp -= damage;
      br.hitFlash = 1;
      const cx = br.x + br.w / 2;
      const cy = br.y + br.h / 2;

      if (br.hp > 0) {
        // Armored brick chipped!
        audioEngine.playArcadeMetalClank();
        spawnBurst(cx, cy, '#CBD5E1', 8, false);
        g.screenShake = Math.max(g.screenShake, 2.5);
        g.labels.push({
          x: cx,
          y: cy - 8,
          vy: -36,
          text: isDe ? 'RISS!' : 'CRACK!',
          color: '#E2E8F0',
          life: 0.55,
          maxLife: 0.55,
          scale: 0.85,
        });
        return;
      }

      // Brick destroyed!
      br.alive = false;
      g.bricksBroken += 1;
      g.combo += 1;
      if (g.combo > g.bestCombo) g.bestCombo = g.combo;

      const rank = getBreakoutComboRank(g.combo);
      const basePts = br.type === 'gold' ? 150 : br.type === 'armor' ? 95 : br.type === 'emp' ? 90 : 50;
      const gained = Math.round(basePts * rank.multiplier);
      g.score += gained;

      // Combo milestones & voice hype
      if (g.combo === 15 && !g.kingAnnounced) {
        g.kingAnnounced = true;
        triggerHype('breakoutKing', '#FACC15', true);
      } else if (g.combo === 8) {
        triggerHype('overdrive', '#E879F9');
      } else if (g.combo === 5) {
        triggerHype('streak5', '#38BDF8');
      }

      // Audio + VFX per brick type / source
      if (br.type === 'emp') {
        audioEngine.playArcadeExplosion(true);
        g.screenShake = Math.max(g.screenShake, 11);
        g.hitStop = Math.max(g.hitStop, 0.032);
        spawnBurst(cx, cy, '#22D3EE', 22, true);
        g.shockwaves.push({
          x: cx,
          y: cy,
          radius: 8,
          maxRadius: 145,
          life: 0.52,
          maxLife: 0.52,
          color: '#22D3EE',
          lineWidth: 4,
        });
        g.labels.push({
          x: cx,
          y: cy - 10,
          vy: -55,
          text: `⚡ EMP BLAST +${gained}`,
          color: '#67E8F9',
          life: 1.0,
          maxLife: 1.0,
          scale: 1.22,
        });
        triggerHype('breakoutEmp', '#22D3EE', source !== 'emp');

        // Chain-react 3×3 neighborhood!
        const neighbors = findEmpBlastIndices(g.bricks, idx);
        for (const nIdx of neighbors) {
          const nb = g.bricks[nIdx];
          if (!nb || !nb.alive) continue;
          g.arcs.push({
            x1: cx,
            y1: cy,
            x2: nb.x + nb.w / 2,
            y2: nb.y + nb.h / 2,
            life: 0.34,
            maxLife: 0.34,
            color: '#67E8F9',
          });
          damageBrickAt(nIdx, 2, 'emp');
        }
      } else if (br.type === 'gold') {
        audioEngine.playArcadePowerup();
        g.screenShake = Math.max(g.screenShake, 6.5);
        spawnBurst(cx, cy, '#FACC15', 18, true);
        g.shockwaves.push({
          x: cx,
          y: cy,
          radius: 8,
          maxRadius: 84,
          life: 0.42,
          maxLife: 0.42,
          color: '#FACC15',
          lineWidth: 3,
        });
        g.labels.push({
          x: cx,
          y: cy - 10,
          vy: -50,
          text: `★ VIP +${gained}`,
          color: '#FDE047',
          life: 0.95,
          maxLife: 0.95,
          scale: 1.15,
        });
        // Rewarding VIP capsule chance (respects cooldown + max 1 capsule at a time)
        if (g.capsules.length === 0 && g.capsuleDropCooldown <= 5 && Math.random() < 0.42) {
          g.capsules.push({
            x: cx,
            y: cy,
            vy: 140,
            kind: pickNextCapsuleKind(),
            phase: Math.random() * Math.PI * 2,
          });
          g.capsuleDropCooldown = 13;
        }
      } else {
        if (source === 'fireball') {
          audioEngine.playArcadeFireballPass();
          spawnBurst(cx, cy, '#FB923C', 13, true);
        } else {
          audioEngine.playArcadeBounce(g.combo);
          spawnBurst(cx, cy, br.color, 11, true);
        }
        g.screenShake = Math.max(g.screenShake, source === 'fireball' ? 5 : 3);
        g.shockwaves.push({
          x: cx,
          y: cy,
          radius: 6,
          maxRadius: 42,
          life: 0.28,
          maxLife: 0.28,
          color: source === 'fireball' ? '#FB923C' : br.color,
          lineWidth: 2,
        });
        g.labels.push({
          x: cx,
          y: cy - 6,
          vy: -42,
          text: `+${gained}`,
          color: rank.isFever ? rank.color : '#F8FAFC',
          life: 0.72,
          maxLife: 0.72,
          scale: rank.isFever ? 1.05 : 0.9,
        });

        // Restrained 6.5% capsule drop on direct hits (never during EMP chain blasts; max 1 active, 13s cooldown)
        if (
          source !== 'emp' &&
          g.capsules.length === 0 &&
          g.capsuleDropCooldown <= 0 &&
          Math.random() < 0.065
        ) {
          g.capsules.push({
            x: cx,
            y: cy,
            vy: 140,
            kind: pickNextCapsuleKind(),
            phase: Math.random() * Math.PI * 2,
          });
          g.capsuleDropCooldown = 13;
        }
      }
    };

    const tick = (now: number) => {
      const rawDt = Math.min(0.04, (now - lastTime) / 1000);
      lastTime = now;

      const g = gameRef.current;
      g.bgTime += rawDt;

      if (phaseRef.current === 'playing') {
        // Hit-stop micro-freeze for meaty EMP explosions
        if (g.hitStop > 0) {
          g.hitStop = Math.max(0, g.hitStop - rawDt);
        }
        const dt = g.hitStop > 0 ? rawDt * 0.15 : rawDt;

        // Power-up timers
        if (g.wideTimer > 0) {
          g.wideTimer = Math.max(0, g.wideTimer - dt);
          if (g.wideTimer === 0) {
            g.paddleW = PADDLE_BASE_W;
            g.paddleX = Math.max(8, Math.min(LOGICAL_W - g.paddleW - 8, g.paddleX));
          }
        }
        if (g.fireTimer > 0) {
          g.fireTimer = Math.max(0, g.fireTimer - dt);
        }
        if (g.laserTimer > 0) {
          g.laserTimer = Math.max(0, g.laserTimer - dt);
          g.laserCooldown = Math.max(0, g.laserCooldown - dt);
          // Auto-fire twin lasers smoothly while LASER power-up is active
          if (g.laserCooldown <= 0) {
            fireTwinLasers();
          }
        }
        if (g.paddleRecoil > 0) g.paddleRecoil = Math.max(0, g.paddleRecoil - dt * 28);
        if (g.paddleFlash > 0) g.paddleFlash = Math.max(0, g.paddleFlash - dt * 3.5);
        if (g.shieldFlash > 0) g.shieldFlash = Math.max(0, g.shieldFlash - dt * 2.8);
        if (g.screenShake > 0) g.screenShake = Math.max(0, g.screenShake - dt * 26);
        if (g.capsuleDropCooldown > 0) g.capsuleDropCooldown = Math.max(0, g.capsuleDropCooldown - dt);

        // Keyboard paddle movement
        const paddleSpeed = 540;
        if (g.keys.left) g.paddleX -= paddleSpeed * dt;
        if (g.keys.right) g.paddleX += paddleSpeed * dt;
        g.paddleX = Math.max(8, Math.min(LOGICAL_W - g.paddleW - 8, g.paddleX));
        g.paddleVx = (g.paddleX - g.prevPaddleX) / Math.max(0.001, dt);
        g.prevPaddleX = g.paddleX;

        // Ambient bokeh drift
        for (const b of g.bokeh) {
          b.y += b.vy * dt * (g.combo >= 8 ? 1.8 : 1);
          if (b.y > LOGICAL_H + 10) {
            b.y = -10;
            b.x = Math.random() * LOGICAL_W;
          }
        }

        // Update brick hit flashes
        for (const br of g.bricks) {
          if (br.hitFlash > 0) br.hitFlash = Math.max(0, br.hitFlash - dt * 5);
        }

        // Update twin laser projectiles
        for (let i = g.lasers.length - 1; i >= 0; i--) {
          const shot = g.lasers[i];
          shot.y += shot.vy * dt;
          if (shot.y < -12) {
            g.lasers.splice(i, 1);
            continue;
          }
          let hit = false;
          for (let bi = 0; bi < g.bricks.length; bi++) {
            const br = g.bricks[bi];
            if (!br.alive) continue;
            if (
              shot.x >= br.x - 3 &&
              shot.x <= br.x + br.w + 3 &&
              shot.y >= br.y &&
              shot.y <= br.y + br.h
            ) {
              damageBrickAt(bi, 1, 'laser');
              hit = true;
              break;
            }
          }
          if (hit) g.lasers.splice(i, 1);
        }

        // Update balls
        const survivingBalls: Ball[] = [];
        const isFireball = g.fireTimer > 0;

        for (const ball of g.balls) {
          if (ball.stuckToPaddle) {
            ball.x = g.paddleX + g.paddleW / 2 + ball.stuckOffset;
            ball.y = PADDLE_Y - ball.r - 2;
            ball.trail = [];
            survivingBalls.push(ball);
            continue;
          }

          ball.trail.push({ x: ball.x, y: ball.y });
          if (ball.trail.length > 12) ball.trail.shift();

          ball.x += ball.vx * dt;
          ball.y += ball.vy * dt;

          // Emit subtle fire embers during Plasma Fireball
          if (isFireball && Math.random() < 0.55) {
            g.sparks.push({
              x: ball.x + (Math.random() - 0.5) * 8,
              y: ball.y + (Math.random() - 0.5) * 8,
              vx: (Math.random() - 0.5) * 45,
              vy: (Math.random() - 0.5) * 45,
              life: 0.25,
              maxLife: 0.25,
              size: 2.5 + Math.random() * 2.5,
              color: Math.random() < 0.5 ? '#F97316' : '#FACC15',
              rot: 0,
              vRot: 0,
            });
          }

          // Walls
          if (ball.x - ball.r <= 6) {
            ball.x = 6 + ball.r;
            ball.vx = Math.abs(ball.vx);
            audioEngine.playArcadeBounce(0);
            spawnBurst(ball.x, ball.y, '#38BDF8', 4, false);
          } else if (ball.x + ball.r >= LOGICAL_W - 6) {
            ball.x = LOGICAL_W - 6 - ball.r;
            ball.vx = -Math.abs(ball.vx);
            audioEngine.playArcadeBounce(0);
            spawnBurst(ball.x, ball.y, '#38BDF8', 4, false);
          }
          if (ball.y - ball.r <= 6) {
            ball.y = 6 + ball.r;
            ball.vy = Math.abs(ball.vy);
            audioEngine.playArcadeBounce(1);
            spawnBurst(ball.x, ball.y, '#818CF8', 4, false);
          }

          // Paddle collision
          if (
            ball.vy > 0 &&
            ball.y + ball.r >= PADDLE_Y &&
            ball.y - ball.r <= PADDLE_Y + PADDLE_H + 5 &&
            ball.x >= g.paddleX - 8 &&
            ball.x <= g.paddleX + g.paddleW + 8
          ) {
            const hitRatio = (ball.x - (g.paddleX + g.paddleW / 2)) / (g.paddleW / 2);
            const clamped = Math.max(-0.92, Math.min(0.92, hitRatio));
            const speed = Math.min(520, Math.hypot(ball.vx, ball.vy) * 1.015);
            const angle = clamped * (Math.PI / 2.85);
            ball.vx = Math.sin(angle) * speed;
            ball.vy = -Math.cos(angle) * speed;
            ball.y = PADDLE_Y - ball.r - 1;
            g.paddleRecoil = 5.5;
            g.paddleFlash = 1;
            g.screenShake = Math.max(g.screenShake, 2);
            audioEngine.playArcadePaddleSnap(g.combo >= 4);
            spawnBurst(ball.x, PADDLE_Y, isFireball ? '#F97316' : '#38BDF8', 7, false);
          }

          // Brick collisions
          for (let bi = 0; bi < g.bricks.length; bi++) {
            const br = g.bricks[bi];
            if (!br.alive) continue;
            if (
              ball.x + ball.r >= br.x &&
              ball.x - ball.r <= br.x + br.w &&
              ball.y + ball.r >= br.y &&
              ball.y - ball.r <= br.y + br.h
            ) {
              const overlapLeft = ball.x + ball.r - br.x;
              const overlapRight = br.x + br.w - (ball.x - ball.r);
              const overlapTop = ball.y + ball.r - br.y;
              const overlapBottom = br.y + br.h - (ball.y - ball.r);
              const minOverlapX = Math.min(overlapLeft, overlapRight);
              const minOverlapY = Math.min(overlapTop, overlapBottom);

              // Plasma Fireball pierces straight through 1-HP bricks without bouncing!
              const shouldPierce = isFireball && br.hp <= 2;
              if (!shouldPierce) {
                if (minOverlapX < minOverlapY) {
                  ball.vx = -ball.vx;
                } else {
                  ball.vy = -ball.vy;
                }
              }

              damageBrickAt(bi, isFireball ? 2 : 1, isFireball ? 'fireball' : 'ball');
              if (!shouldPierce) break;
            }
          }

          // Bottom boundary + Firewall Floor Shield save!
          if (ball.y + ball.r >= LOGICAL_H - 6 && ball.vy > 0 && g.shieldCharges > 0) {
            ball.y = LOGICAL_H - 8 - ball.r;
            ball.vy = -Math.abs(ball.vy);
            g.shieldCharges -= 1;
            g.shieldFlash = 1;
            g.screenShake = Math.max(g.screenShake, 6);
            audioEngine.playArcadePaddleSnap(true);
            spawnBurst(ball.x, LOGICAL_H - 8, '#38BDF8', 16, false);
            g.shockwaves.push({
              x: ball.x,
              y: LOGICAL_H - 8,
              radius: 10,
              maxRadius: 95,
              life: 0.44,
              maxLife: 0.44,
              color: '#38BDF8',
              lineWidth: 3.5,
            });
            g.labels.push({
              x: ball.x,
              y: LOGICAL_H - 26,
              vy: -44,
              text: isDe ? 'FIREWALL SAVE!' : 'SHIELD SAVE!',
              color: '#38BDF8',
              life: 0.9,
              maxLife: 0.9,
              scale: 1.05,
            });
          }

          if (ball.y - ball.r <= LOGICAL_H + 14) {
            survivingBalls.push(ball);
          }
        }
        g.balls = survivingBalls;

        // Lost all balls
        if (g.balls.length === 0) {
          g.lives -= 1;
          g.combo = 0;
          g.kingAnnounced = false;
          setLives(g.lives);
          setCombo(0);
          g.screenShake = 10;

          if (g.lives <= 0) {
            finishRun();
          } else {
            audioEngine.playWrong();
            triggerHype('miss', '#FB7185');
            g.balls = [makeDockedBall(g.paddleX, g.paddleW)];
          }
        }

        // Capsules fall & catch
        for (let i = g.capsules.length - 1; i >= 0; i--) {
          const cap = g.capsules[i];
          cap.y += cap.vy * dt;
          cap.phase += dt * 6;
          const caught =
            cap.y + 13 >= PADDLE_Y &&
            cap.y - 13 <= PADDLE_Y + PADDLE_H + 4 &&
            cap.x >= g.paddleX - 18 &&
            cap.x <= g.paddleX + g.paddleW + 18;

          if (caught) {
            g.capsules.splice(i, 1);
            const quiz = BREAKOUT_POWER_QUIZZES[g.quizCursor % BREAKOUT_POWER_QUIZZES.length];
            g.quizCursor += 1;
            audioEngine.playArcadePowerup();
            setActiveQuiz({ quiz, kind: cap.kind });
            phaseRef.current = 'quiz';
            setPhase('quiz');
            break;
          } else if (cap.y > LOGICAL_H + 22) {
            g.capsules.splice(i, 1);
          }
        }

        // Level Cleared!
        if (g.bricks.length > 0 && g.bricks.every((b) => !b.alive)) {
          g.level += 1;
          g.score += 350;
          const { meta, bricks } = createBreakoutLevel(g.level, LOGICAL_W);
          g.bricks = bricks;
          g.capsules = [];
          g.lasers = [];
          g.capsuleDropCooldown = 5;
          g.balls = [makeDockedBall(g.paddleX, g.paddleW)];
          setLevel(g.level);
          setLevelMeta(meta);
          setScore(g.score);
          audioEngine.playLevelUp();
          triggerHype('breakoutLevel', '#34D399', true);
        }

        // Update particles, shockwaves, arcs, labels, banner
        for (let i = g.sparks.length - 1; i >= 0; i--) {
          const s = g.sparks[i];
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.vy += (s.shard ? 320 : 120) * dt;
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
        for (let i = g.arcs.length - 1; i >= 0; i--) {
          g.arcs[i].life -= dt;
          if (g.arcs[i].life <= 0) g.arcs.splice(i, 1);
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

        // Throttled React HUD sync (12 Hz)
        g.uiSyncTimer += rawDt;
        if (g.uiSyncTimer >= 0.08) {
          g.uiSyncTimer = 0;
          setScore(g.score);
          setCombo(g.combo);
          setBestCombo(g.bestCombo);
          setBricksBroken(g.bricksBroken);
          setActivePowers({
            fire: Math.ceil(g.fireTimer * 10) / 10,
            laser: Math.ceil(g.laserTimer * 10) / 10,
            wide: Math.ceil(g.wideTimer * 10) / 10,
            shield: g.shieldCharges,
            balls: g.balls.length,
          });
        }
      }

      // =====================================================================
      // HIGH-JUICE 60-FPS CYBER-ARCADE RENDERER
      // =====================================================================
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== LOGICAL_W * dpr || canvas.height !== LOGICAL_H * dpr) {
          canvas.width = LOGICAL_W * dpr;
          canvas.height = LOGICAL_H * dpr;
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          // Screen shake offset
          if (!prefersReducedMotion && g.screenShake > 0.2) {
            const sx = (Math.random() - 0.5) * g.screenShake * 1.5;
            const sy = (Math.random() - 0.5) * g.screenShake * 1.5;
            ctx.translate(sx, sy);
          }

          const rank = getBreakoutComboRank(g.combo);
          const isFire = g.fireTimer > 0;
          const isLaser = g.laserTimer > 0;

          // 1. Dynamic Cyber-Stage Backdrop
          const bgGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
          if (isFire) {
            bgGrad.addColorStop(0, '#1C0D12');
            bgGrad.addColorStop(0.55, '#190F22');
            bgGrad.addColorStop(1, '#120912');
          } else if (g.combo >= 15) {
            bgGrad.addColorStop(0, '#16102B');
            bgGrad.addColorStop(0.55, '#1D123A');
            bgGrad.addColorStop(1, '#0F0A1F');
          } else {
            bgGrad.addColorStop(0, '#070B1A');
            bgGrad.addColorStop(0.55, '#0D1530');
            bgGrad.addColorStop(1, '#070C1B');
          }
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

          // Scrolling neon cyber-grid
          ctx.strokeStyle = isFire
            ? 'rgba(249, 115, 22, 0.08)'
            : rank.isFever
              ? 'rgba(232, 121, 249, 0.09)'
              : 'rgba(56, 189, 248, 0.065)';
          ctx.lineWidth = 1;
          const gridScroll = (g.bgTime * (rank.isFever ? 42 : 20)) % 36;
          for (let x = 0; x <= LOGICAL_W; x += 38) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, LOGICAL_H);
            ctx.stroke();
          }
          for (let y = gridScroll; y <= LOGICAL_H; y += 36) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(LOGICAL_W, y);
            ctx.stroke();
          }

          // Floating ambient bokeh particles
          for (const b of g.bokeh) {
            ctx.fillStyle = `hsla(${isFire ? 28 : b.hue}, 90%, 68%, ${b.alpha})`;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
            ctx.fill();
          }

          // Perimeter neon frame glow
          ctx.strokeStyle = isFire
            ? 'rgba(249, 115, 22, 0.45)'
            : g.combo >= 15
              ? `hsla(${(g.bgTime * 110) % 360}, 90%, 62%, 0.55)`
              : rank.isFever
                ? 'rgba(232, 121, 249, 0.4)'
                : 'rgba(56, 189, 248, 0.22)';
          ctx.lineWidth = 3;
          ctx.strokeRect(3, 3, LOGICAL_W - 6, LOGICAL_H - 6);

          // 2. Bricks with 3D Bevel, Armor Cracks, EMP Pulse & Gold Shimmer
          for (const br of g.bricks) {
            if (!br.alive) continue;
            ctx.save();

            const isEmp = br.type === 'emp';
            const isGold = br.type === 'gold';
            const isArmor = br.type === 'armor';

            // Outer glow for special bricks
            if (isEmp || isGold || br.hitFlash > 0.1) {
              ctx.shadowColor = br.hitFlash > 0.1 ? '#FFFFFF' : br.color;
              ctx.shadowBlur = isEmp ? 10 + Math.sin(g.bgTime * 8) * 5 : 10;
            }

            // Brick gradient body
            const bGrad = ctx.createLinearGradient(br.x, br.y, br.x, br.y + br.h);
            if (br.hitFlash > 0.15) {
              bGrad.addColorStop(0, '#FFFFFF');
              bGrad.addColorStop(1, br.color);
            } else if (isArmor) {
              bGrad.addColorStop(0, br.hp >= 3 ? '#94A3B8' : '#64748B');
              bGrad.addColorStop(1, '#334155');
            } else if (isGold) {
              bGrad.addColorStop(0, '#FEF08A');
              bGrad.addColorStop(0.5, '#FACC15');
              bGrad.addColorStop(1, '#CA8A04');
            } else {
              bGrad.addColorStop(0, br.color);
              bGrad.addColorStop(1, 'rgba(15, 23, 42, 0.55)');
            }

            drawRoundedRect(ctx, br.x, br.y, br.w, br.h, 7);
            ctx.fillStyle = bGrad;
            ctx.fill();

            // Inner neon highlight bevel
            ctx.shadowBlur = 0;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
            drawRoundedRect(ctx, br.x + 2, br.y + 2, br.w - 4, 5, 3);
            ctx.fill();

            // Animated diagonal gold shimmer sweep
            if (isGold) {
              const sweep = ((g.bgTime * 90 + br.x) % (br.w + 48)) - 24;
              ctx.save();
              drawRoundedRect(ctx, br.x, br.y, br.w, br.h, 7);
              ctx.clip();
              ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
              ctx.beginPath();
              ctx.moveTo(br.x + sweep, br.y);
              ctx.lineTo(br.x + sweep + 12, br.y);
              ctx.lineTo(br.x + sweep - 2, br.y + br.h);
              ctx.lineTo(br.x + sweep - 14, br.y + br.h);
              ctx.closePath();
              ctx.fill();
              ctx.restore();
            }

            // EMP pulsing outline ring
            if (isEmp) {
              ctx.strokeStyle = `rgba(103, 232, 249, ${0.55 + Math.sin(g.bgTime * 9) * 0.35})`;
              ctx.lineWidth = 2;
              drawRoundedRect(ctx, br.x + 1, br.y + 1, br.w - 2, br.h - 2, 6);
              ctx.stroke();
            }

            // Armor steel rivets + crack lines when damaged
            if (isArmor) {
              ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
              ctx.lineWidth = 1.4;
              drawRoundedRect(ctx, br.x + 1, br.y + 1, br.w - 2, br.h - 2, 6);
              ctx.stroke();

              // HP pips on top-right
              for (let p = 0; p < br.hp; p++) {
                ctx.fillStyle = '#F8FAFC';
                ctx.beginPath();
                ctx.arc(br.x + br.w - 7 - p * 6, br.y + 6, 1.8, 0, Math.PI * 2);
                ctx.fill();
              }

              // Jagged crack overlay once damaged
              if (br.hp < br.maxHp) {
                ctx.strokeStyle = '#0F172A';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(br.x + br.w * 0.28, br.y);
                ctx.lineTo(br.x + br.w * 0.42, br.y + br.h * 0.45);
                ctx.lineTo(br.x + br.w * 0.34, br.y + br.h * 0.72);
                ctx.lineTo(br.x + br.w * 0.56, br.y + br.h);
                ctx.stroke();

                ctx.strokeStyle = 'rgba(56, 189, 248, 0.8)';
                ctx.lineWidth = 1;
                ctx.stroke();
              }
            }

            // Protocol Label
            ctx.fillStyle = isGold ? '#422006' : '#FFFFFF';
            ctx.font = '800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(br.label, br.x + br.w / 2, br.y + br.h / 2 + 0.5);
            ctx.restore();
          }

          // 3. EMP Lightning Arcs
          for (const arc of g.arcs) {
            const alpha = Math.max(0, arc.life / arc.maxLife);
            ctx.save();
            ctx.strokeStyle = arc.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 3;
            ctx.shadowColor = arc.color;
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.moveTo(arc.x1, arc.y1);
            const midX = (arc.x1 + arc.x2) / 2 + (Math.random() - 0.5) * 18;
            const midY = (arc.y1 + arc.y2) / 2 + (Math.random() - 0.5) * 18;
            ctx.lineTo(midX, midY);
            ctx.lineTo(arc.x2, arc.y2);
            ctx.stroke();
            ctx.restore();
          }

          // 4. Shockwave Rings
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

          // 5. Twin Laser Beams
          for (const shot of g.lasers) {
            ctx.save();
            ctx.shadowColor = shot.color;
            ctx.shadowBlur = 12;
            ctx.fillStyle = '#FDF2F8';
            drawRoundedRect(ctx, shot.x - 2.5, shot.y - 12, 5, 18, 2.5);
            ctx.fill();
            ctx.strokeStyle = shot.color;
            ctx.lineWidth = 1.6;
            ctx.stroke();
            ctx.restore();
          }

          // 6. Falling Power-Up Capsules (All 5 types!)
          for (const cap of g.capsules) {
            const meta = BREAKOUT_CAPSULES[cap.kind];
            const pulse = 1 + Math.sin(cap.phase) * 0.08;
            ctx.save();
            ctx.translate(cap.x, cap.y);
            ctx.scale(pulse, pulse);
            ctx.shadowColor = meta.color;
            ctx.shadowBlur = 14;
            ctx.fillStyle = meta.color;
            drawRoundedRect(ctx, -28, -11, 56, 22, 11);
            ctx.fill();

            ctx.shadowBlur = 0;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.fillStyle = '#0F172A';
            ctx.font = '900 9.5px ui-monospace, SFMono-Regular, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(meta.shortTag, 0, 0.5);
            ctx.restore();
          }

          // 7. Firewall Floor Shield Barrier
          if (g.shieldCharges > 0) {
            ctx.save();
            const shieldY = LOGICAL_H - 7;
            const pulse = 0.65 + Math.sin(g.bgTime * 7) * 0.25 + g.shieldFlash * 0.35;
            ctx.shadowColor = '#38BDF8';
            ctx.shadowBlur = 14;
            ctx.strokeStyle = `rgba(56, 189, 248, ${Math.min(1, pulse)})`;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(10, shieldY);
            ctx.lineTo(LOGICAL_W - 10, shieldY);
            ctx.stroke();

            ctx.fillStyle = '#BAE6FD';
            ctx.font = '800 9px ui-monospace, SFMono-Regular, monospace';
            ctx.textAlign = 'right';
            ctx.fillText(`FIREWALL SHIELD ×${g.shieldCharges}`, LOGICAL_W - 16, shieldY - 5);
            ctx.restore();
          }

          // 8. Articulated Cyber-Paddle with Elastic Recoil, Glow & Twin Laser Turrets
          const py = PADDLE_Y + g.paddleRecoil;
          ctx.save();
          const paddleColorA = isLaser
            ? '#EC4899'
            : g.wideTimer > 0
              ? '#10B981'
              : isFire
                ? '#F97316'
                : '#38BDF8';
          const paddleColorB = isLaser
            ? '#A855F7'
            : g.wideTimer > 0
              ? '#34D399'
              : isFire
                ? '#FACC15'
                : '#6366F1';

          const pGrad = ctx.createLinearGradient(g.paddleX, py, g.paddleX + g.paddleW, py);
          pGrad.addColorStop(0, paddleColorA);
          pGrad.addColorStop(0.5, g.paddleFlash > 0.2 ? '#FFFFFF' : '#E0F2FE');
          pGrad.addColorStop(1, paddleColorB);

          ctx.shadowColor = paddleColorA;
          ctx.shadowBlur = 16 + g.paddleFlash * 10;
          drawRoundedRect(ctx, g.paddleX, py, g.paddleW, PADDLE_H, 8);
          ctx.fillStyle = pGrad;
          ctx.fill();

          // Dark cockpit center inlay
          ctx.shadowBlur = 0;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
          drawRoundedRect(ctx, g.paddleX + 16, py + 3.5, g.paddleW - 32, PADDLE_H - 7, 4);
          ctx.fill();

          // Thruster edge glow when moving fast
          if (Math.abs(g.paddleVx) > 80) {
            const jetX = g.paddleVx > 0 ? g.paddleX - 8 : g.paddleX + g.paddleW + 2;
            ctx.fillStyle = 'rgba(56, 189, 248, 0.75)';
            ctx.fillRect(jetX, py + 4, 6, PADDLE_H - 8);
          }

          // Twin Laser Cannons mounted on paddle edges when LASER is active
          if (isLaser) {
            ctx.fillStyle = '#EC4899';
            ctx.shadowColor = '#EC4899';
            ctx.shadowBlur = 10;
            drawRoundedRect(ctx, g.paddleX + 7, py - 9, 9, 11, 3);
            ctx.fill();
            drawRoundedRect(ctx, g.paddleX + g.paddleW - 16, py - 9, 9, 11, 3);
            ctx.fill();
          }
          ctx.restore();

          // 9. Plasma Balls + Tapered Motion Trails + Docked Aim Guide
          for (const ball of g.balls) {
            // Dotted aim guide while ball is docked on paddle
            if (ball.stuckToPaddle && phaseRef.current === 'playing') {
              ctx.save();
              ctx.strokeStyle = 'rgba(125, 211, 252, 0.65)';
              ctx.lineWidth = 2;
              ctx.setLineDash([5, 6]);
              ctx.beginPath();
              ctx.moveTo(ball.x, ball.y - 8);
              ctx.lineTo(ball.x + Math.sin(g.bgTime * 2.6) * 28, ball.y - 68);
              ctx.stroke();
              ctx.setLineDash([]);

              ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
              ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(
                isDe ? 'KLICK ODER LEERTASTE ZUM ABFEUERN' : 'CLICK OR SPACE TO LAUNCH',
                ball.x,
                ball.y - 78
              );
              ctx.restore();
            }

            // Smooth glowing ribbon trail
            for (let t = 0; t < ball.trail.length; t++) {
              const pt = ball.trail[t];
              const ratio = (t + 1) / (ball.trail.length + 1);
              ctx.save();
              ctx.globalAlpha = ratio * 0.55;
              ctx.fillStyle = isFire
                ? '#F97316'
                : g.combo >= 15
                  ? `hsl(${(g.bgTime * 180 + t * 22) % 360}, 95%, 65%)`
                  : '#38BDF8';
              ctx.beginPath();
              ctx.arc(pt.x, pt.y, ball.r * ratio * 0.92, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }

            // Ball core
            ctx.save();
            const coreGlow = isFire ? '#F97316' : g.combo >= 15 ? '#FACC15' : '#38BDF8';
            ctx.shadowColor = coreGlow;
            ctx.shadowBlur = isFire ? 20 : 14;
            const bGrad = ctx.createRadialGradient(
              ball.x - 2,
              ball.y - 2,
              1,
              ball.x,
              ball.y,
              ball.r
            );
            bGrad.addColorStop(0, '#FFFFFF');
            bGrad.addColorStop(0.55, isFire ? '#FDBA74' : '#BAE6FD');
            bGrad.addColorStop(1, coreGlow);
            ctx.fillStyle = bGrad;
            ctx.beginPath();
            ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // 10. Sparks & Tumbling Debris Shards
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

          // 11. Floating Score & Combo Callout Labels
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

          // 12. Comic Arcade Voice-Announcer Hype Banner
          if (g.hypeBanner && phaseRef.current === 'playing') {
            const hb = g.hypeBanner;
            const p = 1 - hb.life / hb.maxLife;
            const alpha = p < 0.14 ? p / 0.14 : hb.life < 0.35 ? hb.life / 0.35 : 1;
            const popScale = p < 0.12 ? 0.85 + (p / 0.12) * 0.22 : 1;

            ctx.save();
            ctx.translate(LOGICAL_W / 2, 24);
            ctx.scale(popScale, popScale);
            ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
            ctx.font = '900 13px ui-sans-serif, system-ui, sans-serif';
            const tw = Math.min(LOGICAL_W - 60, ctx.measureText(hb.text).width + 28);
            drawRoundedRect(ctx, -tw / 2, -13, tw, 26, 13);
            ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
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
  }, [finishRun, fireTwinLasers, isDe, triggerHype]);

  const handlePointerMove = (clientX: number) => {
    if (phaseRef.current !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * LOGICAL_W;
    const g = gameRef.current;
    g.paddleX = Math.max(8, Math.min(LOGICAL_W - g.paddleW - 8, relX - g.paddleW / 2));
  };

  const handleStageClick = () => {
    if (phaseRef.current !== 'playing') return;
    launchStuckBalls();
    fireTwinLasers();
  };

  const comboRank = getBreakoutComboRank(combo);

  return (
    <ArcadeGameShell
      title="Packet Breakout"
      subtitle={
        isDe
          ? 'EMP-Kettenreaktionen, Plasma-Feuerball, Zwillings-Laser & IT-Power-Ups'
          : 'EMP chain blasts, Plasma Fireball, Twin Lasers & IT Power-Up Quizzes'
      }
      paused={phase === 'paused'}
      onTogglePause={
        phase === 'playing' || phase === 'paused'
          ? () => setPhase((p) => (p === 'playing' ? 'paused' : 'playing'))
          : undefined
      }
      onRestart={phase !== 'title' ? startGame : undefined}
      hud={
        <>
          <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
            <Heart className="w-3.5 h-3.5 fill-current" />
            {lives}
          </span>
          <span className="text-slate-300 dark:text-slate-600">·</span>
          <span>Lvl {level}</span>
          <span className="text-slate-300 dark:text-slate-600">·</span>
          <span className="font-bold">
            {score.toLocaleString(isDe ? 'de-DE' : 'en-US')} {isDe ? 'Pkt.' : 'pts'}
          </span>
          {(record?.highScore ?? 0) > 0 && (
            <>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span className="text-slate-500 dark:text-slate-400">
                Best {(record?.highScore ?? 0).toLocaleString(isDe ? 'de-DE' : 'en-US')}
              </span>
            </>
          )}
        </>
      }
    >
      <div className="space-y-3">
        {/* Live Stage Status & Power-Up Strip */}
        <div className="surface-inset rounded-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono font-bold text-slate-900 dark:text-white shrink-0">
              LVL {level} · {l(levelMeta.name)}
            </span>
            {combo >= 2 && (
              <span
                className="inline-flex items-center gap-1 font-mono font-bold px-2 py-0.5 rounded-md bg-slate-900/8 dark:bg-white/10"
                style={{ color: comboRank.color }}
              >
                {combo >= 15 ? <Crown className="w-3 h-3" /> : <Flame className="w-3 h-3" />}
                {combo}× · {l(comboRank.label)}
              </span>
            )}
            {statusFeed && combo < 2 && (
              <span className="text-slate-500 dark:text-slate-400 truncate hidden sm:inline">
                {statusFeed}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {activePowers.fire > 0 && (
              <span className="font-mono font-bold text-orange-600 dark:text-orange-400">
                🔥 FIRE {activePowers.fire.toFixed(1)}s
              </span>
            )}
            {activePowers.laser > 0 && (
              <span className="font-mono font-bold text-pink-600 dark:text-pink-400">
                ⚡ LASER {activePowers.laser.toFixed(1)}s
              </span>
            )}
            {activePowers.wide > 0 && (
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                ↔ WIDE {activePowers.wide.toFixed(1)}s
              </span>
            )}
            {activePowers.shield > 0 && (
              <span className="inline-flex items-center gap-1 font-mono font-bold text-sky-600 dark:text-sky-400">
                <Shield className="w-3 h-3" />×{activePowers.shield}
              </span>
            )}
            {activePowers.balls > 1 && (
              <span className="font-mono font-bold text-amber-600 dark:text-amber-400">
                ●×{activePowers.balls}
              </span>
            )}
          </div>
        </div>

        {/* 60-FPS Cyber-Arcade Canvas Stage */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 dark:border-white/[0.08] shadow-xl bg-slate-950">
          <canvas
            ref={canvasRef}
            onPointerMove={(e) => handlePointerMove(e.clientX)}
            onClick={handleStageClick}
            onTouchStart={(e) => {
              if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
              handleStageClick();
            }}
            onTouchMove={(e) => {
              if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
            }}
            className="w-full aspect-[760/470] block touch-none select-none cursor-ew-resize"
          />

          {/* Title Overlay */}
          {phase === 'title' && (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-sky-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>CYBER-ARCADE BREAKER 2.0</span>
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Packet Breakout
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 max-w-lg leading-relaxed">
                {isDe
                  ? 'Zünde ⚡ EMP-Kettenreaktionen, knacke gepanzerte Server-Blöcke und schnappe dir Kapseln für Plasma-Feuerball, Zwillings-Laser, Multi-Ball & Firewall-Schild!'
                  : 'Trigger ⚡ EMP chain blasts, shatter armored server bricks, and catch capsules for Plasma Fireball, Twin Lasers, Multi-Ball & Firewall Floor Shield!'}
              </p>

              {/* Compact 5-Power-Up Visual Legend */}
              <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg text-[11px] font-mono">
                {BREAKOUT_CAPSULE_KINDS.map((kind) => {
                  const meta = BREAKOUT_CAPSULES[kind];
                  return (
                    <span
                      key={kind}
                      className="px-2.5 py-1 rounded-lg bg-slate-900/90 border border-white/10 font-bold"
                      style={{ color: meta.color }}
                    >
                      {meta.shortTag}
                    </span>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={startGame}
                className="btn-accent px-8 py-3.5 rounded-2xl font-bold inline-flex items-center gap-2 cursor-pointer shadow-lg"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{isDe ? 'Firewall brechen' : 'Breach Firewall'}</span>
              </button>
            </div>
          )}

          {/* Power-Up Micro-Quiz Modal Overlay */}
          {phase === 'quiz' && activeQuiz && (
            <div className="absolute inset-0 bg-slate-950/84 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="surface-card rounded-3xl p-5 sm:p-6 max-w-md w-full space-y-4 text-center shadow-2xl border border-white/15">
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider"
                  style={{ color: BREAKOUT_CAPSULES[activeQuiz.kind].color }}
                >
                  <Zap className="w-4 h-4" />
                  <span>{l(BREAKOUT_CAPSULES[activeQuiz.kind].title)}</span>
                </div>
                <p className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {l(activeQuiz.quiz.prompt)}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => resolvePowerQuiz('left')}
                    className="btn-accent py-3.5 px-3 rounded-2xl font-bold text-sm cursor-pointer flex flex-col items-center gap-0.5"
                  >
                    <span className="text-[10px] opacity-75 font-mono">[1 / ←]</span>
                    <span>{activeQuiz.quiz.left}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => resolvePowerQuiz('right')}
                    className="btn-accent py-3.5 px-3 rounded-2xl font-bold text-sm cursor-pointer flex flex-col items-center gap-0.5"
                  >
                    <span className="text-[10px] opacity-75 font-mono">[2 / →]</span>
                    <span>{activeQuiz.quiz.right}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Pause Overlay */}
          {phase === 'paused' && (
            <div className="absolute inset-0 bg-slate-950/78 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center space-y-4">
              <h3 className="font-display text-2xl font-extrabold text-white">
                {isDe ? 'Pausiert' : 'Paused'}
              </h3>
              <button
                type="button"
                onClick={() => setPhase('playing')}
                className="btn-accent px-6 py-2.5 rounded-2xl font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{isDe ? 'Weiterspielen' : 'Resume'}</span>
              </button>
            </div>
          )}

          {/* Game Over Overlay */}
          {phase === 'gameover' && (
            <div className="absolute inset-0 bg-slate-950/86 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-4">
              {runSummary?.isNewHighScore && (
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-amber-300">
                  <Trophy className="w-4 h-4" />
                  <span>{isDe ? 'NEUER HIGHSCORE!' : 'NEW HIGH SCORE!'}</span>
                </div>
              )}
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                {isDe ? 'Firewall hält — starke Runde!' : 'Run Complete!'}
              </h3>

              <div className="grid grid-cols-3 gap-3 max-w-sm w-full text-center">
                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Score</div>
                  <div className="font-mono text-lg font-extrabold text-white">
                    {score.toLocaleString(isDe ? 'de-DE' : 'en-US')}
                  </div>
                </div>
                <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    {isDe ? 'Blöcke' : 'Bricks'}
                  </div>
                  <div className="font-mono text-lg font-extrabold text-sky-300">{bricksBroken}</div>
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

              {runSummary && runSummary.xpAwarded > 0 && (
                <p className="text-xs font-mono font-bold text-emerald-300">
                  +{runSummary.xpAwarded} XP {isDe ? 'gesammelt' : 'earned'}
                </p>
              )}

              <button
                type="button"
                onClick={startGame}
                className="btn-accent px-7 py-3 rounded-2xl font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isDe ? 'Nochmal brechen' : 'Play Again'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Minimal Controls Hint */}
        <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
          {isDe
            ? 'Maus / Finger oder ← → / A D zum Steuern · Klick / Leertaste startet Ball & feuert Laser · 1 / 2 für Power-Up-Quiz'
            : 'Mouse / Touch or ← → / A D to steer · Click / Space launches ball & fires lasers · 1 / 2 for Power-Up Quiz'}
        </p>
      </div>
    </ArcadeGameShell>
  );
}
