import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import {
  OSI_GENERATORS,
  type OsiSpecialCometKind,
} from '../../engine/osiClickerEngine';

export type ReactorHitKind = 'normal' | 'crit' | 'mega' | 'drone' | 'golden' | 'skill';

export interface OsiReactorHandle {
  triggerBurst: (
    normX: number,
    normY: number,
    label: string,
    kind: ReactorHitKind
  ) => void;
  triggerDroneZap: (label: string, kind: 'drone' | 'crit') => void;
  triggerSkillBolt: (label: string, color: string, isCrit?: boolean) => void;
  triggerUpgradePulse: (color: string, label: string) => void;
}

interface OsiReactorCanvasProps {
  unlockedLayers: number[];
  generators: Record<number, number>;
  purchasedUpgrades: string[];
  overdriveSec: number;
  clickstormSec: number;
  burstSec: number;
  comboTierIndex: 0 | 1 | 2 | 3;
  droneCount: number;
  coolantFillPct: number;
  coolantMult: number;
  activeComet: OsiSpecialCometKind | null;
  goldenSlowdown: boolean;
  isDe: boolean;
  onCoreClick: (normX: number, normY: number) => void;
  onCatchComet: (kind: OsiSpecialCometKind) => void;
  onCometExpired: () => void;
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
  glyph?: '0' | '1';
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
  life: number;
  maxLife: number;
  color: string;
  scale: number;
  bold: boolean;
}

interface EnergyBeam {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  life: number;
  maxLife: number;
  color: string;
  jagged?: boolean;
  width: number;
}

interface CometState {
  active: boolean;
  kind: OsiSpecialCometKind;
  progress: number;
  durationSec: number;
  startYFrac: number;
  endYFrac: number;
  dir: 1 | -1;
  x: number;
  y: number;
}

const COMET_VISUALS: Record<
  OsiSpecialCometKind,
  {
    primary: string;
    glow: string;
    stroke: string;
    tagDe: string;
    tagEn: string;
    badge: string;
  }
> = {
  golden: {
    primary: '#FACC15',
    glow: 'rgba(250, 204, 21, 0.85)',
    stroke: '#FEF9C3',
    tagDe: '×7 OVERDRIVE!',
    tagEn: '×7 OVERDRIVE!',
    badge: '×7',
  },
  clickstorm: {
    primary: '#E879F9',
    glow: 'rgba(232, 121, 249, 0.88)',
    stroke: '#FAE8FF',
    tagDe: '×25 KLICKSTURM!',
    tagEn: '×25 CLICKSTORM!',
    badge: '×25',
  },
  jackpot: {
    primary: '#10B981',
    glow: 'rgba(16, 185, 129, 0.88)',
    stroke: '#D1FAE5',
    tagDe: 'BYTE-JACKPOT!',
    tagEn: 'BYTE JACKPOT!',
    badge: '$$$',
  },
  glitch: {
    primary: '#F43F5E',
    glow: 'rgba(244, 63, 94, 0.88)',
    stroke: '#FFE4E6',
    tagDe: 'HOTFIX ×2!',
    tagEn: 'HOTFIX ×2!',
    badge: 'FIX',
  },
};

export const OsiReactorCanvas = forwardRef<OsiReactorHandle, OsiReactorCanvasProps>(
  function OsiReactorCanvas(
    {
      unlockedLayers,
      generators,
      purchasedUpgrades,
      overdriveSec,
      clickstormSec,
      burstSec,
      comboTierIndex,
      droneCount,
      coolantFillPct,
      coolantMult,
      activeComet,
      goldenSlowdown,
      isDe,
      onCoreClick,
      onCatchComet,
      onCometExpired,
    },
    ref
  ) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);

    const propsRef = useRef({
      unlockedLayers,
      generators,
      purchasedUpgrades,
      overdriveSec,
      clickstormSec,
      burstSec,
      comboTierIndex,
      droneCount,
      coolantFillPct,
      coolantMult,
      activeComet,
      goldenSlowdown,
      isDe,
      onCoreClick,
      onCatchComet,
      onCometExpired,
    });
    propsRef.current = {
      unlockedLayers,
      generators,
      purchasedUpgrades,
      overdriveSec,
      clickstormSec,
      burstSec,
      comboTierIndex,
      droneCount,
      coolantFillPct,
      coolantMult,
      activeComet,
      goldenSlowdown,
      isDe,
      onCoreClick,
      onCatchComet,
      onCometExpired,
    };

    const sparksRef = useRef<Spark[]>([]);
    const shockwavesRef = useRef<Shockwave[]>([]);
    const labelsRef = useRef<FloatingLabel[]>([]);
    const beamsRef = useRef<EnergyBeam[]>([]);
    const coreScaleRef = useRef(1);
    const coreScaleVelRef = useRef(0);
    const coreFlashRef = useRef(0);
    const shakeRef = useRef(0);
    const duckBounceRef = useRef(0);
    const sizeRef = useRef({ w: 380, h: 410 });
    const droneAngleRef = useRef(0);
    const cometRef = useRef<CometState>({
      active: false,
      kind: 'golden',
      progress: 0,
      durationSec: 11,
      startYFrac: 0.25,
      endYFrac: 0.7,
      dir: 1,
      x: -100,
      y: -100,
    });
    const reducedMotionRef = useRef(false);

    // Sync active special comet prop into smooth canvas flight trajectory
    useEffect(() => {
      if (activeComet && (!cometRef.current.active || cometRef.current.kind !== activeComet)) {
        const dir: 1 | -1 = Math.random() < 0.5 ? 1 : -1;
        cometRef.current = {
          active: true,
          kind: activeComet,
          progress: 0,
          durationSec: goldenSlowdown ? 14.5 : 10.5,
          startYFrac: 0.14 + Math.random() * 0.24,
          endYFrac: 0.52 + Math.random() * 0.24,
          dir,
          x: dir === 1 ? -40 : sizeRef.current.w + 40,
          y: sizeRef.current.h * 0.24,
        };
      } else if (!activeComet && cometRef.current.active) {
        cometRef.current.active = false;
      }
    }, [activeComet, goldenSlowdown]);

    const pushBurst = (
      px: number,
      py: number,
      label: string,
      kind: ReactorHitKind
    ) => {
      const reduced = reducedMotionRef.current;

      if (kind !== 'drone') {
        coreScaleRef.current =
          kind === 'mega' ? 0.78 : kind === 'crit' || kind === 'skill' ? 0.83 : 0.89;
        coreScaleVelRef.current =
          kind === 'mega' ? 4.2 : kind === 'crit' || kind === 'skill' ? 3.3 : 2.4;
        coreFlashRef.current =
          kind === 'mega' ? 1 : kind === 'crit' || kind === 'skill' ? 0.82 : 0.45;
      } else {
        coreScaleRef.current = Math.min(coreScaleRef.current, 0.96);
        coreScaleVelRef.current = Math.max(coreScaleVelRef.current, 1.15);
      }

      if (kind === 'crit' || kind === 'mega') {
        duckBounceRef.current = 1;
      }

      if (!reduced) {
        if (kind === 'mega') shakeRef.current = 12;
        else if (kind === 'crit' || kind === 'golden' || kind === 'skill') shakeRef.current = 6.5;
        else if (kind === 'normal' && propsRef.current.comboTierIndex >= 3) shakeRef.current = 2.6;
      }

      const waveColor =
        kind === 'mega'
          ? '#E879F9'
          : kind === 'crit' || kind === 'golden'
            ? '#FACC15'
            : kind === 'skill'
              ? '#38BDF8'
              : kind === 'drone'
                ? '#FB923C'
                : propsRef.current.clickstormSec > 0
                  ? '#E879F9'
                  : propsRef.current.overdriveSec > 0
                    ? '#F59E0B'
                    : '#38BDF8';

      shockwavesRef.current.push({
        x: px,
        y: py,
        radius: kind === 'drone' ? 14 : 26,
        maxRadius:
          kind === 'mega'
            ? 195
            : kind === 'crit' || kind === 'golden' || kind === 'skill'
              ? 155
              : 102,
        life: 0,
        maxLife: kind === 'mega' ? 0.56 : 0.42,
        color: waveColor,
        lineWidth: kind === 'mega' ? 4 : kind === 'crit' || kind === 'skill' ? 3 : 2,
      });

      if (kind === 'mega' || kind === 'golden' || kind === 'skill') {
        shockwavesRef.current.push({
          x: px,
          y: py,
          radius: 10,
          maxRadius: 126,
          life: 0,
          maxLife: 0.34,
          color: '#FFFFFF',
          lineWidth: 2.2,
        });
      }

      const count = reduced
        ? 4
        : kind === 'mega'
          ? 30
          : kind === 'golden' || kind === 'skill'
            ? 22
            : kind === 'crit'
              ? 18
              : kind === 'drone'
                ? 5
                : 10;

      const palette =
        kind === 'mega'
          ? ['#E879F9', '#C084FC', '#FDE047', '#FFFFFF']
          : kind === 'crit' || kind === 'golden'
            ? ['#FDE047', '#F59E0B', '#FEF08A', '#FFFFFF']
            : kind === 'skill'
              ? ['#38BDF8', '#E879F9', '#22D3EE', '#FFFFFF']
              : kind === 'drone'
                ? ['#FB923C', '#FDBA74']
                : ['#38BDF8', '#7DD3FC', '#34D399', '#FFFFFF'];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed =
          (kind === 'mega' ? 175 : kind === 'crit' || kind === 'skill' ? 135 : 90) +
          Math.random() * 145;
        sparksRef.current.push({
          x: px,
          y: py,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 35,
          life: 0,
          maxLife: 0.44 + Math.random() * 0.36,
          size: (kind === 'mega' ? 4.4 : 3.2) + Math.random() * 2.2,
          color: palette[i % palette.length],
          glyph: Math.random() < 0.42 ? (Math.random() < 0.5 ? '0' : '1') : undefined,
        });
      }
      if (sparksRef.current.length > 140) {
        sparksRef.current.splice(0, sparksRef.current.length - 140);
      }

      labelsRef.current.push({
        x: px + (Math.random() - 0.5) * 28,
        y: py - 14,
        vy: kind === 'mega' ? -96 : kind === 'crit' || kind === 'skill' ? -80 : -64,
        text: label,
        life: 0,
        maxLife: kind === 'mega' ? 1.15 : kind === 'crit' || kind === 'skill' ? 0.95 : 0.78,
        color:
          kind === 'mega'
            ? '#E879F9'
            : kind === 'crit' || kind === 'golden'
              ? '#FDE047'
              : kind === 'skill'
                ? '#67E8F9'
                : kind === 'drone'
                  ? '#FDBA74'
                  : '#F8FAFC',
        scale:
          kind === 'mega'
            ? 1.38
            : kind === 'crit' || kind === 'golden' || kind === 'skill'
              ? 1.18
              : kind === 'drone'
                ? 0.85
                : 1,
        bold: kind !== 'drone',
      });
      if (labelsRef.current.length > 28) {
        labelsRef.current.splice(0, labelsRef.current.length - 28);
      }
    };

    useImperativeHandle(ref, () => ({
      triggerBurst(normX, normY, label, kind) {
        const { w, h } = sizeRef.current;
        pushBurst(normX * w, normY * h, label, kind);
      },
      triggerDroneZap(label, kind) {
        const { w, h } = sizeRef.current;
        const cx = w / 2;
        const cy = h * 0.47;
        const orbitR = Math.min(w, h) * 0.34;
        const droneIdx = Math.floor(Math.random() * Math.max(1, propsRef.current.droneCount));
        const angle =
          droneAngleRef.current + (droneIdx * Math.PI * 2) / Math.max(1, propsRef.current.droneCount);
        const fx = cx + Math.cos(angle) * orbitR;
        const fy = cy + Math.sin(angle) * orbitR;

        beamsRef.current.push({
          fromX: fx,
          fromY: fy,
          toX: cx + (Math.random() - 0.5) * 18,
          toY: cy + (Math.random() - 0.5) * 18,
          life: 0,
          maxLife: 0.22,
          color: kind === 'crit' ? '#FDE047' : '#FB923C',
          width: 2.6,
        });
        pushBurst(cx + (Math.random() - 0.5) * 28, cy + (Math.random() - 0.5) * 20, label, kind);
      },
      triggerSkillBolt(label, color, isCrit = false) {
        const { w, h } = sizeRef.current;
        const cx = w / 2;
        const cy = h * 0.47;
        const edgeAngle = Math.random() * Math.PI * 2;
        const dist = Math.max(w, h) * 0.52;
        const fx = cx + Math.cos(edgeAngle) * dist;
        const fy = cy + Math.sin(edgeAngle) * dist;
        const tx = cx + (Math.random() - 0.5) * 26;
        const ty = cy + (Math.random() - 0.5) * 26;

        beamsRef.current.push({
          fromX: fx,
          fromY: fy,
          toX: tx,
          toY: ty,
          life: 0,
          maxLife: 0.3,
          color,
          jagged: true,
          width: isCrit ? 3.4 : 2.6,
        });
        pushBurst(tx, ty, label, isCrit ? 'mega' : 'skill');
      },
      triggerUpgradePulse(color, label) {
        const { w, h } = sizeRef.current;
        const cx = w / 2;
        const cy = h * 0.47;
        shockwavesRef.current.push({
          x: cx,
          y: cy,
          radius: 30,
          maxRadius: Math.min(w, h) * 0.48,
          life: 0,
          maxLife: 0.62,
          color,
          lineWidth: 4.2,
        });
        pushBurst(cx, cy - 10, label, 'golden');
      },
    }));

    // Main 60-FPS Sci-Fi Reactor animation loop
    useEffect(() => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
      reducedMotionRef.current = Boolean(mq?.matches);

      const updateSize = () => {
        const rect = container.getBoundingClientRect();
        const w = Math.max(260, Math.floor(rect.width));
        const h = Math.max(330, Math.floor(rect.height));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        sizeRef.current = { w, h };
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      updateSize();
      const ro = new ResizeObserver(updateSize);
      ro.observe(container);

      let rafId = 0;
      let lastTime = performance.now();
      let elapsed = 0;

      const draw = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        elapsed += dt;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          rafId = window.requestAnimationFrame(draw);
          return;
        }

        const { w, h } = sizeRef.current;
        const p = propsRef.current;
        const reduced = reducedMotionRef.current;
        const upSet = new Set(p.purchasedUpgrades);

        const isOverdrive = p.overdriveSec > 0;
        const isClickstorm = p.clickstormSec > 0;
        const isBurst = p.burstSec > 0;
        const isFever = p.comboTierIndex >= 3;

        const hasRgb = upSet.has('up_rgb_patch');
        const hasDuck = upSet.has('up_rubber_duck');
        const hasLiquidMetal = upSet.has('up_liquid_metal');
        const hasShield = upSet.has('up_layer8_shield');
        const hasCaffeine = upSet.has('up_espresso_iv') || upSet.has('up_caffeine_fever');
        const hasPlasmaCap = upSet.has('up_plasma_capacitor');
        const hasCryoCool = upSet.has('up_rack_liquid_cool');

        const speedMult = isClickstorm
          ? 3.1
          : isOverdrive
            ? 2.5
            : isBurst
              ? 2.2
              : isFever
                ? 1.85
                : 1 + p.comboTierIndex * 0.22;

        // Elastic spring core physics
        const stiffness = 175;
        const damping = 13;
        const force = (1 - coreScaleRef.current) * stiffness;
        coreScaleVelRef.current += (force - coreScaleVelRef.current * damping) * dt;
        coreScaleRef.current += coreScaleVelRef.current * dt;
        coreFlashRef.current = Math.max(0, coreFlashRef.current - dt * 2.8);
        shakeRef.current = Math.max(0, shakeRef.current - dt * 34);
        duckBounceRef.current = Math.max(0, duckBounceRef.current - dt * 3.5);

        const shakeX = !reduced && shakeRef.current > 0.2 ? (Math.random() - 0.5) * shakeRef.current : 0;
        const shakeY = !reduced && shakeRef.current > 0.2 ? (Math.random() - 0.5) * shakeRef.current : 0;

        ctx.save();
        ctx.clearRect(0, 0, w, h);

        // Deep Sci-Fi Plasma Observatory Background
        const cx = w / 2;
        const cy = h * 0.47;
        const bgGrad = ctx.createRadialGradient(cx, cy, 18, cx, cy, Math.max(w, h) * 0.78);
        if (isClickstorm) {
          bgGrad.addColorStop(0, '#3B0764');
          bgGrad.addColorStop(0.5, '#190C2E');
          bgGrad.addColorStop(1, '#070912');
        } else if (isOverdrive) {
          bgGrad.addColorStop(0, '#331F04');
          bgGrad.addColorStop(0.52, '#14111D');
          bgGrad.addColorStop(1, '#070A13');
        } else if (isBurst) {
          bgGrad.addColorStop(0, '#0C3554');
          bgGrad.addColorStop(0.54, '#0B162B');
          bgGrad.addColorStop(1, '#070B14');
        } else if (isFever) {
          bgGrad.addColorStop(0, '#241242');
          bgGrad.addColorStop(0.55, '#0F1526');
          bgGrad.addColorStop(1, '#070B14');
        } else {
          bgGrad.addColorStop(0, '#0F2744');
          bgGrad.addColorStop(0.58, '#0A1324');
          bgGrad.addColorStop(1, '#060A13');
        }
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Subtle Sci-Fi Technical Grid Background
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.045)';
        ctx.lineWidth = 1;
        const gridStep = 28;
        ctx.beginPath();
        for (let gx = (w % gridStep) / 2; gx < w; gx += gridStep) {
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
        }
        for (let gy = (h % gridStep) / 2; gy < h; gy += gridStep) {
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
        }
        ctx.stroke();

        // Rising Glowing Coolant Liquid Wave at Chamber Bottom (driven by Achievements)
        if (p.coolantFillPct > 0) {
          const waveHeight = h * (0.06 + (p.coolantFillPct / 100) * 0.22);
          const baseY = h - waveHeight;
          const waveColorTop = hasCryoCool
            ? 'rgba(34, 211, 238, 0.34)'
            : 'rgba(14, 165, 233, 0.24)';
          const waveColorBot = hasCryoCool
            ? 'rgba(6, 182, 212, 0.52)'
            : 'rgba(14, 116, 144, 0.42)';

          const liqGrad = ctx.createLinearGradient(0, baseY - 8, 0, h);
          liqGrad.addColorStop(0, waveColorTop);
          liqGrad.addColorStop(1, waveColorBot);

          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let lx = 0; lx <= w; lx += 8) {
            const waveY =
              baseY +
              Math.sin(lx * 0.025 + elapsed * (reduced ? 0.5 : 2.4)) * 4.5 +
              Math.cos(lx * 0.045 - elapsed * (reduced ? 0.3 : 1.7)) * 2.5;
            ctx.lineTo(lx, waveY);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fillStyle = liqGrad;
          ctx.fill();

          // Luminous coolant meniscus line
          ctx.beginPath();
          for (let lx = 0; lx <= w; lx += 8) {
            const waveY =
              baseY +
              Math.sin(lx * 0.025 + elapsed * (reduced ? 0.5 : 2.4)) * 4.5 +
              Math.cos(lx * 0.045 - elapsed * (reduced ? 0.3 : 1.7)) * 2.5;
            if (lx === 0) ctx.moveTo(lx, waveY);
            else ctx.lineTo(lx, waveY);
          }
          ctx.strokeStyle = hasCryoCool
            ? 'rgba(103, 232, 249, 0.8)'
            : 'rgba(56, 189, 248, 0.55)';
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Coolant telemetry readout tucked cleanly at bottom-right
          ctx.fillStyle = 'rgba(186, 230, 253, 0.85)';
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'bottom';
          ctx.fillText(
            `${p.isDe ? 'KÜHLMITTEL' : 'COOLANT'} ×${p.coolantMult.toFixed(2)}`,
            w - 10,
            h - 7
          );
        }

        ctx.translate(shakeX, shakeY);
        const maxRadius = Math.min(w, h) * 0.43;
        const coreRadius = Math.max(46, Math.min(62, maxRadius * 0.36));

        // Radar crosshair
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - maxRadius * 1.08, cy);
        ctx.lineTo(cx + maxRadius * 1.08, cy);
        ctx.moveTo(cx, cy - maxRadius * 1.08);
        ctx.lineTo(cx, cy + maxRadius * 1.08);
        ctx.stroke();

        // Layer-8 Force Field (visual upgrade: up_layer8_shield)
        if (hasShield) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(elapsed * (reduced ? 0.08 : 0.28));
          const shieldR = maxRadius + 8;
          ctx.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (Math.PI / 3) * k;
            const hx = Math.cos(a) * shieldR;
            const hy = Math.sin(a) * shieldR;
            if (k === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.strokeStyle = 'rgba(139, 92, 246, 0.58)';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([12, 6]);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = 'rgba(139, 92, 246, 0.05)';
          ctx.fill();
          ctx.restore();
        }

        // 7 Concentric Counter-Rotating OSI Layer Rings
        const ringSpacing = (maxRadius - coreRadius - 12) / 7;
        const unlockedSet = new Set(p.unlockedLayers);
        const highestUnlocked = Math.max(1, ...p.unlockedLayers);

        OSI_GENERATORS.forEach((gen, idx) => {
          const r = coreRadius + 15 + idx * ringSpacing;
          const unlocked = unlockedSet.has(gen.layer);
          const owned = p.generators[gen.layer] ?? 0;
          const dir = idx % 2 === 0 ? 1 : -1;
          const baseSpeed = (0.28 + (7 - idx) * 0.055) * (reduced ? 0.2 : speedMult);
          const angleOffset = elapsed * baseSpeed * dir;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angleOffset);

          // Ring track
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          if (unlocked) {
            ctx.strokeStyle = isClickstorm
              ? 'rgba(232, 121, 249, 0.44)'
              : isOverdrive
                ? 'rgba(250, 204, 21, 0.42)'
                : `${gen.color}77`;
            ctx.lineWidth = owned > 0 ? 2.2 : 1.4;
            ctx.setLineDash([14 + idx * 3, 6]);
          } else {
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
            ctx.lineWidth = 1;
            ctx.setLineDash([4, 7]);
          }
          ctx.stroke();
          ctx.setLineDash([]);

          // Orbiting Packet Nodes representing owned generators on this layer
          if (unlocked && owned > 0) {
            const nodeCount = Math.min(14, Math.max(1, Math.ceil(Math.sqrt(owned) * 2.1)));
            const nodeColor = isClickstorm ? '#F0ABFC' : isOverdrive ? '#FDE047' : gen.color;
            for (let n = 0; n < nodeCount; n++) {
              const a = (n * Math.PI * 2) / nodeCount;
              const nx = Math.cos(a) * r;
              const ny = Math.sin(a) * r;

              ctx.beginPath();
              ctx.arc(0, 0, r, a - 0.18 * dir, a, dir < 0);
              ctx.strokeStyle = nodeColor;
              ctx.lineWidth = 2.6;
              ctx.stroke();

              ctx.beginPath();
              ctx.arc(nx, ny, 3.1, 0, Math.PI * 2);
              ctx.fillStyle = '#FFFFFF';
              ctx.fill();
              ctx.beginPath();
              ctx.arc(nx, ny, 5.6, 0, Math.PI * 2);
              ctx.fillStyle = `${nodeColor}66`;
              ctx.fill();
            }
          }

          ctx.restore();
        });

        // RGB Gaming Patch Cable Prismatic Orbit (visual upgrade: up_rgb_patch)
        if (hasRgb) {
          const rgbR = coreRadius + 7;
          const segs = 12;
          for (let i = 0; i < segs; i++) {
            const a0 = elapsed * (reduced ? 0.4 : 2.1) + (i * Math.PI * 2) / segs;
            const a1 = a0 + (Math.PI * 2) / segs - 0.08;
            const hue = (i * 30 + elapsed * 130) % 360;
            ctx.beginPath();
            ctx.arc(cx, cy, rgbR, a0, a1);
            ctx.strokeStyle = `hsla(${hue}, 92%, 64%, 0.9)`;
            ctx.lineWidth = 3;
            ctx.stroke();
          }
        }

        // Electric Inter-Layer Energy Arcs during Overdrive / Clickstorm / Burst / Fever / Plasma Capacitor
        if (
          (isOverdrive || isClickstorm || isBurst || isFever || hasPlasmaCap) &&
          !reduced &&
          p.unlockedLayers.length >= 2
        ) {
          const arcCount = isClickstorm ? 5 : isOverdrive || isBurst ? 4 : 2;
          for (let i = 0; i < arcCount; i++) {
            const seed = Math.floor(elapsed * 18) + i * 31;
            const angle = ((seed * 1.618) % 1) * Math.PI * 2;
            const r1 = coreRadius + 10;
            const r2 = coreRadius + 15 + (highestUnlocked - 1) * ringSpacing;
            const midR = (r1 + r2) * 0.5;
            const jitter = Math.sin(seed * 7.3) * 0.25;

            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
            ctx.lineTo(
              cx + Math.cos(angle + jitter) * midR,
              cy + Math.sin(angle + jitter) * midR
            );
            ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
            ctx.strokeStyle = isClickstorm
              ? 'rgba(240, 171, 252, 0.72)'
              : isOverdrive
                ? 'rgba(253, 224, 71, 0.65)'
                : isBurst
                  ? 'rgba(56, 189, 248, 0.72)'
                  : 'rgba(192, 132, 252, 0.5)';
            ctx.lineWidth = 1.8;
            ctx.stroke();
          }
        }

        // Orbiting Senior Admin Golden Cyber-Duck (visual upgrade: up_rubber_duck)
        if (hasDuck) {
          const duckAngle = -elapsed * (reduced ? 0.25 : 0.85) + 0.9;
          const duckR = coreRadius + ringSpacing * 2.2 + 12;
          const dx = cx + Math.cos(duckAngle) * duckR;
          const dy = cy + Math.sin(duckAngle) * duckR;
          const dScale = 1 + duckBounceRef.current * 0.35;

          ctx.save();
          ctx.translate(dx, dy);
          ctx.scale(dScale, dScale);

          // Halo
          ctx.beginPath();
          ctx.arc(0, 0, 14, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(250, 204, 21, 0.24)';
          ctx.fill();

          // Body
          ctx.beginPath();
          ctx.ellipse(0, 3, 8.5, 6, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#FACC15';
          ctx.fill();
          // Head
          ctx.beginPath();
          ctx.arc(3.5, -3.5, 4.8, 0, Math.PI * 2);
          ctx.fillStyle = '#FDE047';
          ctx.fill();
          // Beak
          ctx.beginPath();
          ctx.moveTo(7.5, -4);
          ctx.lineTo(12, -2.5);
          ctx.lineTo(7.5, -1);
          ctx.closePath();
          ctx.fillStyle = '#F97316';
          ctx.fill();
          // Cyber visor
          ctx.fillStyle = '#0EA5E9';
          ctx.fillRect(3.2, -5.2, 4.2, 1.8);
          ctx.restore();
        }

        // Orbiting Fips Auto-Clicker Drones (Mk.I = 1, Mk.II = 3)
        if (p.droneCount > 0) {
          droneAngleRef.current += dt * (reduced ? 0.35 : 1.25);
          const orbitR = Math.min(w, h) * 0.34;
          for (let d = 0; d < p.droneCount; d++) {
            const a = droneAngleRef.current + (d * Math.PI * 2) / p.droneCount;
            const dx = cx + Math.cos(a) * orbitR;
            const dy = cy + Math.sin(a) * orbitR;

            ctx.save();
            ctx.translate(dx, dy);
            ctx.rotate(a + Math.PI / 2);
            // Outer thruster aura
            ctx.beginPath();
            ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(249, 115, 22, 0.28)';
            ctx.fill();
            // Sleek chevron satellite body
            ctx.beginPath();
            ctx.moveTo(0, -7.5);
            ctx.lineTo(6.5, 5.5);
            ctx.lineTo(0, 2.5);
            ctx.lineTo(-6.5, 5.5);
            ctx.closePath();
            ctx.fillStyle = '#FB923C';
            ctx.fill();
            ctx.strokeStyle = '#FFF7ED';
            ctx.lineWidth = 1.4;
            ctx.stroke();
            ctx.restore();
          }
        }

        // Drone Laser Beams & Jagged Skill Lightning Bolts
        for (let i = beamsRef.current.length - 1; i >= 0; i--) {
          const b = beamsRef.current[i];
          b.life += dt;
          if (b.life >= b.maxLife) {
            beamsRef.current.splice(i, 1);
            continue;
          }
          const alpha = 1 - b.life / b.maxLife;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.moveTo(b.fromX, b.fromY);
          if (b.jagged) {
            const steps = 5;
            for (let s = 1; s < steps; s++) {
              const t = s / steps;
              const jx = b.fromX + (b.toX - b.fromX) * t + (Math.random() - 0.5) * 22;
              const jy = b.fromY + (b.toY - b.fromY) * t + (Math.random() - 0.5) * 22;
              ctx.lineTo(jx, jy);
            }
          }
          ctx.lineTo(b.toX, b.toY);
          ctx.strokeStyle = b.color;
          ctx.lineWidth = b.width;
          ctx.stroke();
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = Math.max(1, b.width * 0.4);
          ctx.stroke();
          ctx.restore();
        }

        // Expanding Shockwaves
        for (let i = shockwavesRef.current.length - 1; i >= 0; i--) {
          const sw = shockwavesRef.current[i];
          sw.life += dt;
          if (sw.life >= sw.maxLife) {
            shockwavesRef.current.splice(i, 1);
            continue;
          }
          const t = sw.life / sw.maxLife;
          const ease = 1 - Math.pow(1 - t, 3);
          const curR = sw.radius + (sw.maxRadius - sw.radius) * ease;
          ctx.save();
          ctx.globalAlpha = (1 - t) * 0.88;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, curR, 0, Math.PI * 2);
          ctx.strokeStyle = sw.color;
          ctx.lineWidth = sw.lineWidth * (1 - t * 0.5);
          ctx.stroke();
          ctx.restore();
        }

        // Central Elastic Sci-Fi Plasma OSI Core
        const idlePulse = reduced
          ? 1
          : 1 + Math.sin(elapsed * (isClickstorm || isOverdrive ? 8 : 3.4)) * 0.022;
        const s = coreScaleRef.current * idlePulse;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(s, s);

        // Outer Ambient Plasma Halo
        const halo = ctx.createRadialGradient(0, 0, coreRadius * 0.45, 0, 0, coreRadius * 1.68);
        if (isClickstorm) {
          halo.addColorStop(0, 'rgba(232, 121, 249, 0.72)');
          halo.addColorStop(1, 'rgba(232, 121, 249, 0)');
        } else if (isOverdrive) {
          halo.addColorStop(0, 'rgba(250, 204, 21, 0.68)');
          halo.addColorStop(1, 'rgba(250, 204, 21, 0)');
        } else if (isBurst) {
          halo.addColorStop(0, 'rgba(34, 211, 238, 0.7)');
          halo.addColorStop(1, 'rgba(34, 211, 238, 0)');
        } else if (hasCaffeine) {
          halo.addColorStop(0, 'rgba(245, 158, 11, 0.52)');
          halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
        } else {
          halo.addColorStop(0, 'rgba(56, 189, 248, 0.52)');
          halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
        }
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, coreRadius * 1.68, 0, Math.PI * 2);
        ctx.fill();

        // Main Tactile Core Sphere
        const coreGrad = ctx.createRadialGradient(
          -coreRadius * 0.28,
          -coreRadius * 0.28,
          coreRadius * 0.08,
          0,
          0,
          coreRadius
        );
        if (isClickstorm) {
          coreGrad.addColorStop(0, '#FDF4FF');
          coreGrad.addColorStop(0.45, '#D946EF');
          coreGrad.addColorStop(1, '#4A044E');
        } else if (isOverdrive) {
          coreGrad.addColorStop(0, '#FEF08A');
          coreGrad.addColorStop(0.45, '#F59E0B');
          coreGrad.addColorStop(1, '#78350F');
        } else if (isBurst) {
          coreGrad.addColorStop(0, '#CFFAFE');
          coreGrad.addColorStop(0.48, '#06B6D4');
          coreGrad.addColorStop(1, '#083344');
        } else if (hasLiquidMetal) {
          coreGrad.addColorStop(0, '#F8FAFC');
          coreGrad.addColorStop(0.42, '#38BDF8');
          coreGrad.addColorStop(0.75, '#4F46E5');
          coreGrad.addColorStop(1, '#0F172A');
        } else if (isFever) {
          coreGrad.addColorStop(0, '#F0ABFC');
          coreGrad.addColorStop(0.5, '#9333EA');
          coreGrad.addColorStop(1, '#3B0764');
        } else {
          coreGrad.addColorStop(0, '#BAE6FD');
          coreGrad.addColorStop(0.48, '#0284C7');
          coreGrad.addColorStop(1, '#0B1329');
        }

        ctx.beginPath();
        ctx.arc(0, 0, coreRadius, 0, Math.PI * 2);
        ctx.fillStyle = coreGrad;
        ctx.fill();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = isClickstorm
          ? '#F5D0FE'
          : isOverdrive
            ? '#FEF08A'
            : hasLiquidMetal
              ? '#E0F2FE'
              : 'rgba(186, 230, 253, 0.8)';
        ctx.stroke();

        // Counter-rotating Inner Hexagon Tech Emblem
        ctx.save();
        ctx.rotate(-elapsed * (reduced ? 0.1 : 0.65));
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const ha = (Math.PI / 3) * k - Math.PI / 6;
          const hx = Math.cos(ha) * (coreRadius * 0.76);
          const hy = Math.sin(ha) * (coreRadius * 0.76);
          if (k === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        // Click Hit Flash Overlay
        if (coreFlashRef.current > 0.01) {
          ctx.beginPath();
          ctx.arc(0, 0, coreRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${coreFlashRef.current * 0.48})`;
          ctx.fill();
        }

        // Crisp Center Core Label
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '800 15px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText(isClickstorm ? '×25 STORM' : 'OSI CORE', 0, -6);
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.fillText(`L1–L${highestUnlocked}`, 0, 12);

        ctx.restore();

        // Physics Sparks & Binary Shards
        for (let i = sparksRef.current.length - 1; i >= 0; i--) {
          const sp = sparksRef.current[i];
          sp.life += dt;
          if (sp.life >= sp.maxLife) {
            sparksRef.current.splice(i, 1);
            continue;
          }
          sp.vy += 260 * dt;
          sp.vx *= 0.98;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;

          const alpha = 1 - sp.life / sp.maxLife;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = sp.color;
          if (sp.glyph) {
            ctx.font = `700 ${Math.round(sp.size * 3.1)}px "JetBrains Mono", monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sp.glyph, sp.x, sp.y);
          } else {
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.size * (0.4 + alpha * 0.6), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Flying Special Packet Comet (4 distinct visual archetypes!)
        const comet = cometRef.current;
        if (comet.active) {
          comet.progress += dt / comet.durationSec;
          if (comet.progress >= 1) {
            comet.active = false;
            p.onCometExpired();
          } else {
            const vis = COMET_VISUALS[comet.kind];
            const t = comet.progress;
            const startX = comet.dir === 1 ? -30 : w + 30;
            const endX = comet.dir === 1 ? w + 30 : -30;
            const gx = startX + (endX - startX) * t;
            const baseLineY = h * (comet.startYFrac + (comet.endYFrac - comet.startYFrac) * t);
            const gy = baseLineY + Math.sin(t * Math.PI * 2.6) * 28;
            comet.x = gx;
            comet.y = gy;

            // Radiant Comet Tail
            const tailGrad = ctx.createLinearGradient(gx, gy, gx - comet.dir * 74, gy);
            tailGrad.addColorStop(0, vis.glow);
            tailGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.beginPath();
            ctx.moveTo(gx, gy - 9);
            ctx.lineTo(gx - comet.dir * 74, gy);
            ctx.lineTo(gx, gy + 9);
            ctx.closePath();
            ctx.fillStyle = tailGrad;
            ctx.fill();

            // Pulsing Catch Ring
            const pulseR = 24 + Math.sin(elapsed * 11) * 3.8;
            ctx.beginPath();
            ctx.arc(gx, gy, pulseR, 0, Math.PI * 2);
            ctx.strokeStyle = vis.glow;
            ctx.lineWidth = 2.2;
            ctx.stroke();

            // Packet Geometric Body (Hexagon / Star / Cube / Diamond)
            ctx.save();
            ctx.translate(gx, gy);
            ctx.rotate(elapsed * 2.8 * comet.dir);
            ctx.beginPath();
            const sides =
              comet.kind === 'jackpot' ? 4 : comet.kind === 'glitch' ? 4 : comet.kind === 'clickstorm' ? 8 : 6;
            const rad = comet.kind === 'clickstorm' ? 17 : 16;
            for (let k = 0; k < sides; k++) {
              const a = ((Math.PI * 2) / sides) * k;
              const rMod = comet.kind === 'clickstorm' && k % 2 === 1 ? rad * 0.72 : rad;
              const px = Math.cos(a) * rMod;
              const py = Math.sin(a) * rMod;
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fillStyle = vis.primary;
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = vis.stroke;
            ctx.stroke();
            ctx.restore();

            ctx.fillStyle = '#070B14';
            ctx.font = '800 9.5px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(vis.badge, gx, gy + 0.5);

            ctx.fillStyle = vis.stroke;
            ctx.font = '800 10.5px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(p.isDe ? vis.tagDe : vis.tagEn, gx, gy - 31);
          }
        }

        // Floating Byte & Crit Labels
        for (let i = labelsRef.current.length - 1; i >= 0; i--) {
          const lb = labelsRef.current[i];
          lb.life += dt;
          if (lb.life >= lb.maxLife) {
            labelsRef.current.splice(i, 1);
            continue;
          }
          const t = lb.life / lb.maxLife;
          lb.y += lb.vy * (1 - t * 0.55) * dt;

          const popScale = t < 0.14 ? 0.75 + (t / 0.14) * 0.35 : 1.05 - t * 0.12;
          const alpha = t > 0.65 ? 1 - (t - 0.65) / 0.35 : 1;

          ctx.save();
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.translate(lb.x, lb.y);
          ctx.scale(lb.scale * popScale, lb.scale * popScale);
          ctx.font = `${lb.bold ? '800' : '600'} 15px "JetBrains Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = 'rgba(7, 11, 20, 0.88)';
          ctx.strokeText(lb.text, 0, 0);
          ctx.fillStyle = lb.color;
          ctx.fillText(lb.text, 0, 0);
          ctx.restore();
        }

        ctx.restore();
        rafId = window.requestAnimationFrame(draw);
      };

      rafId = window.requestAnimationFrame(draw);
      return () => {
        window.cancelAnimationFrame(rafId);
        ro.disconnect();
      };
    }, []);

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Priority 1: Catch Flying Special Packet Comet (generous 48px touch radius)
      const comet = cometRef.current;
      if (comet.active) {
        const dist = Math.hypot(x - comet.x, y - comet.y);
        if (dist <= 48) {
          const caughtKind = comet.kind;
          comet.active = false;
          const vis = COMET_VISUALS[caughtKind];
          pushBurst(
            comet.x,
            comet.y,
            propsRef.current.isDe ? vis.tagDe : vis.tagEn,
            caughtKind === 'clickstorm' ? 'mega' : 'golden'
          );
          propsRef.current.onCatchComet(caughtKind);
          return;
        }
      }

      // Priority 2: Core Reactor Click
      const normX = Math.max(0.08, Math.min(0.92, x / Math.max(1, rect.width)));
      const normY = Math.max(0.08, Math.min(0.92, y / Math.max(1, rect.height)));
      propsRef.current.onCoreClick(normX, normY);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        propsRef.current.onCoreClick(0.5, 0.47);
      }
    };

    return (
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={
          isDe
            ? 'OSI-Reaktor klicken oder Leertaste drücken für Bytes'
            : 'Click OSI Reactor or press Space for Bytes'
        }
        className="relative w-full h-[350px] sm:h-[400px] rounded-2xl overflow-hidden select-none cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--accent-primary)] border border-slate-800/90"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          className="block w-full h-full touch-manipulation"
        />
      </div>
    );
  }
);
