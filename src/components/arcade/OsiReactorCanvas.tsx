import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { OSI_GENERATORS } from '../../engine/osiClickerEngine';

export type ReactorHitKind = 'normal' | 'crit' | 'mega' | 'drone' | 'golden';

export interface OsiReactorHandle {
  triggerBurst: (
    normX: number,
    normY: number,
    label: string,
    kind: ReactorHitKind
  ) => void;
  triggerDroneZap: (label: string, kind: 'drone' | 'crit') => void;
}

interface OsiReactorCanvasProps {
  unlockedLayers: number[];
  generators: Record<number, number>;
  overdriveSec: number;
  comboTierIndex: 0 | 1 | 2 | 3;
  droneCount: number; // 0, 1 (Mk.I), or 3 (Mk.II)
  goldenActive: boolean;
  goldenSlowdown: boolean;
  isDe: boolean;
  onCoreClick: (normX: number, normY: number) => void;
  onCatchGolden: () => void;
  onGoldenExpired: () => void;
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

interface DroneBeam {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  life: number;
  maxLife: number;
  color: string;
}

interface GoldenCometState {
  active: boolean;
  progress: number; // 0..1 across flight arc
  durationSec: number;
  startYFrac: number;
  endYFrac: number;
  dir: 1 | -1;
  x: number;
  y: number;
}

export const OsiReactorCanvas = forwardRef<OsiReactorHandle, OsiReactorCanvasProps>(
  function OsiReactorCanvas(
    {
      unlockedLayers,
      generators,
      overdriveSec,
      comboTierIndex,
      droneCount,
      goldenActive,
      goldenSlowdown,
      isDe,
      onCoreClick,
      onCatchGolden,
      onGoldenExpired,
    },
    ref
  ) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);

    // Keep latest props in refs so the 60-FPS rAF loop never restarts on state ticks
    const propsRef = useRef({
      unlockedLayers,
      generators,
      overdriveSec,
      comboTierIndex,
      droneCount,
      goldenActive,
      goldenSlowdown,
      isDe,
      onCoreClick,
      onCatchGolden,
      onGoldenExpired,
    });
    propsRef.current = {
      unlockedLayers,
      generators,
      overdriveSec,
      comboTierIndex,
      droneCount,
      goldenActive,
      goldenSlowdown,
      isDe,
      onCoreClick,
      onCatchGolden,
      onGoldenExpired,
    };

    const sparksRef = useRef<Spark[]>([]);
    const shockwavesRef = useRef<Shockwave[]>([]);
    const labelsRef = useRef<FloatingLabel[]>([]);
    const beamsRef = useRef<DroneBeam[]>([]);
    const coreScaleRef = useRef(1);
    const coreScaleVelRef = useRef(0);
    const coreFlashRef = useRef(0);
    const shakeRef = useRef(0);
    const sizeRef = useRef({ w: 380, h: 360 });
    const droneAngleRef = useRef(0);
    const goldenRef = useRef<GoldenCometState>({
      active: false,
      progress: 0,
      durationSec: 11,
      startYFrac: 0.25,
      endYFrac: 0.72,
      dir: 1,
      x: -100,
      y: -100,
    });
    const reducedMotionRef = useRef(false);

    // Activate or deactivate the flying Golden Packet comet when prop toggles
    useEffect(() => {
      if (goldenActive && !goldenRef.current.active) {
        const dir: 1 | -1 = Math.random() < 0.5 ? 1 : -1;
        goldenRef.current = {
          active: true,
          progress: 0,
          durationSec: goldenSlowdown ? 14.5 : 10.5,
          startYFrac: 0.16 + Math.random() * 0.25,
          endYFrac: 0.58 + Math.random() * 0.24,
          dir,
          x: dir === 1 ? -40 : sizeRef.current.w + 40,
          y: sizeRef.current.h * 0.25,
        };
      } else if (!goldenActive && goldenRef.current.active) {
        goldenRef.current.active = false;
      }
    }, [goldenActive, goldenSlowdown]);

    const pushBurst = (
      px: number,
      py: number,
      label: string,
      kind: ReactorHitKind
    ) => {
      const reduced = reducedMotionRef.current;

      // Elastic squash & bounce velocity on the core
      if (kind !== 'drone') {
        coreScaleRef.current = kind === 'mega' ? 0.8 : kind === 'crit' ? 0.84 : 0.89;
        coreScaleVelRef.current = kind === 'mega' ? 3.8 : kind === 'crit' ? 3.1 : 2.3;
        coreFlashRef.current = kind === 'mega' ? 1 : kind === 'crit' ? 0.8 : 0.45;
      } else {
        coreScaleRef.current = Math.min(coreScaleRef.current, 0.96);
        coreScaleVelRef.current = Math.max(coreScaleVelRef.current, 1.1);
      }

      if (!reduced) {
        if (kind === 'mega') shakeRef.current = 11;
        else if (kind === 'crit' || kind === 'golden') shakeRef.current = 6.5;
        else if (kind === 'normal' && propsRef.current.comboTierIndex >= 3) shakeRef.current = 2.5;
      }

      // Shockwaves
      const waveColor =
        kind === 'mega'
          ? '#C084FC'
          : kind === 'crit' || kind === 'golden'
            ? '#FACC15'
            : kind === 'drone'
              ? '#FB923C'
              : propsRef.current.overdriveSec > 0
                ? '#F59E0B'
                : '#38BDF8';

      shockwavesRef.current.push({
        x: px,
        y: py,
        radius: kind === 'drone' ? 14 : 26,
        maxRadius: kind === 'mega' ? 185 : kind === 'crit' || kind === 'golden' ? 148 : 96,
        life: 0,
        maxLife: kind === 'mega' ? 0.55 : 0.42,
        color: waveColor,
        lineWidth: kind === 'mega' ? 4 : kind === 'crit' ? 3 : 2,
      });

      if (kind === 'mega' || kind === 'golden') {
        shockwavesRef.current.push({
          x: px,
          y: py,
          radius: 12,
          maxRadius: 120,
          life: 0,
          maxLife: 0.34,
          color: '#FFFFFF',
          lineWidth: 2.5,
        });
      }

      // Sparks & flying 0/1 bit shards (strictly capped at 120 total for 60 FPS)
      const count = reduced
        ? 4
        : kind === 'mega'
          ? 28
          : kind === 'golden'
            ? 24
            : kind === 'crit'
              ? 18
              : kind === 'drone'
                ? 5
                : 9;
      const palette =
        kind === 'mega'
          ? ['#E879F9', '#C084FC', '#FDE047', '#FFFFFF']
          : kind === 'crit' || kind === 'golden'
            ? ['#FDE047', '#F59E0B', '#FEF08A', '#FFFFFF']
            : kind === 'drone'
              ? ['#FB923C', '#FDBA74']
              : ['#38BDF8', '#7DD3FC', '#34D399', '#FFFFFF'];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed =
          (kind === 'mega' ? 160 : kind === 'crit' ? 130 : 85) + Math.random() * 140;
        sparksRef.current.push({
          x: px,
          y: py,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 35,
          life: 0,
          maxLife: 0.45 + Math.random() * 0.38,
          size: (kind === 'mega' ? 4.2 : 3.2) + Math.random() * 2.2,
          color: palette[i % palette.length],
          glyph: Math.random() < 0.42 ? (Math.random() < 0.5 ? '0' : '1') : undefined,
        });
      }
      if (sparksRef.current.length > 120) {
        sparksRef.current.splice(0, sparksRef.current.length - 120);
      }

      // Floating damage/byte readout
      labelsRef.current.push({
        x: px + (Math.random() - 0.5) * 26,
        y: py - 12,
        vy: kind === 'mega' ? -92 : kind === 'crit' ? -78 : -62,
        text: label,
        life: 0,
        maxLife: kind === 'mega' ? 1.15 : kind === 'crit' ? 0.95 : 0.78,
        color:
          kind === 'mega'
            ? '#E879F9'
            : kind === 'crit' || kind === 'golden'
              ? '#FDE047'
              : kind === 'drone'
                ? '#FDBA74'
                : '#F8FAFC',
        scale: kind === 'mega' ? 1.38 : kind === 'crit' || kind === 'golden' ? 1.18 : kind === 'drone' ? 0.85 : 1,
        bold: kind !== 'drone',
      });
      if (labelsRef.current.length > 26) {
        labelsRef.current.splice(0, labelsRef.current.length - 26);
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
        const cy = h / 2;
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
        });
        pushBurst(cx + (Math.random() - 0.5) * 28, cy + (Math.random() - 0.5) * 20, label, kind);
      },
    }));

    // Main 60-FPS animation loop
    useEffect(() => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
      reducedMotionRef.current = Boolean(mq?.matches);

      const updateSize = () => {
        const rect = container.getBoundingClientRect();
        const w = Math.max(260, Math.floor(rect.width));
        const h = Math.max(300, Math.floor(rect.height));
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
        const isOverdrive = p.overdriveSec > 0;
        const isFever = p.comboTierIndex >= 3;
        const speedMult = isOverdrive ? 2.4 : isFever ? 1.8 : 1 + p.comboTierIndex * 0.2;

        // Spring physics for elastic core scale
        const stiffness = 170;
        const damping = 13;
        const force = (1 - coreScaleRef.current) * stiffness;
        coreScaleVelRef.current += (force - coreScaleVelRef.current * damping) * dt;
        coreScaleRef.current += coreScaleVelRef.current * dt;
        coreFlashRef.current = Math.max(0, coreFlashRef.current - dt * 2.8);
        shakeRef.current = Math.max(0, shakeRef.current - dt * 34);

        const shakeX = !reduced && shakeRef.current > 0.2 ? (Math.random() - 0.5) * shakeRef.current : 0;
        const shakeY = !reduced && shakeRef.current > 0.2 ? (Math.random() - 0.5) * shakeRef.current : 0;

        ctx.save();
        ctx.clearRect(0, 0, w, h);

        // Deep Observatory Reactor Background
        const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 18, w / 2, h / 2, Math.max(w, h) * 0.72);
        if (isOverdrive) {
          bgGrad.addColorStop(0, '#2C1B05');
          bgGrad.addColorStop(0.55, '#13111C');
          bgGrad.addColorStop(1, '#080B14');
        } else if (isFever) {
          bgGrad.addColorStop(0, '#1E1136');
          bgGrad.addColorStop(0.55, '#0F1526');
          bgGrad.addColorStop(1, '#080B14');
        } else {
          bgGrad.addColorStop(0, '#0F223A');
          bgGrad.addColorStop(0.58, '#0B1322');
          bgGrad.addColorStop(1, '#070B14');
        }
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Subtle technical radial radar crosshair
        ctx.translate(shakeX, shakeY);
        const cx = w / 2;
        const cy = h / 2;
        const maxRadius = Math.min(w, h) * 0.44;
        const coreRadius = Math.max(44, Math.min(60, maxRadius * 0.35));

        ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - maxRadius * 1.06, cy);
        ctx.lineTo(cx + maxRadius * 1.06, cy);
        ctx.moveTo(cx, cy - maxRadius * 1.06);
        ctx.lineTo(cx, cy + maxRadius * 1.06);
        ctx.stroke();

        // 7 Concentric Counter-Rotating OSI Layer Rings
        const ringSpacing = (maxRadius - coreRadius - 12) / 7;
        const unlockedSet = new Set(p.unlockedLayers);
        const highestUnlocked = Math.max(1, ...p.unlockedLayers);

        OSI_GENERATORS.forEach((gen, idx) => {
          const r = coreRadius + 14 + idx * ringSpacing;
          const unlocked = unlockedSet.has(gen.layer);
          const owned = p.generators[gen.layer] ?? 0;
          const dir = idx % 2 === 0 ? 1 : -1;
          const baseSpeed = (0.28 + (7 - idx) * 0.05) * (reduced ? 0.2 : speedMult);
          const angleOffset = elapsed * baseSpeed * dir;

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angleOffset);

          // Ring track
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          if (unlocked) {
            ctx.strokeStyle = isOverdrive ? 'rgba(250, 204, 21, 0.36)' : `${gen.color}66`;
            ctx.lineWidth = owned > 0 ? 2 : 1.3;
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
            const nodeCount = Math.min(12, Math.max(1, Math.ceil(Math.sqrt(owned) * 2)));
            const nodeColor = isOverdrive ? '#FDE047' : gen.color;
            for (let n = 0; n < nodeCount; n++) {
              const a = (n * Math.PI * 2) / nodeCount;
              const nx = Math.cos(a) * r;
              const ny = Math.sin(a) * r;

              // Short glowing trail arc
              ctx.beginPath();
              ctx.arc(0, 0, r, a - 0.14 * dir, a, dir < 0);
              ctx.strokeStyle = nodeColor;
              ctx.lineWidth = 2.4;
              ctx.stroke();

              // Node core
              ctx.beginPath();
              ctx.arc(nx, ny, 3.1, 0, Math.PI * 2);
              ctx.fillStyle = '#FFFFFF';
              ctx.fill();
              ctx.beginPath();
              ctx.arc(nx, ny, 5.2, 0, Math.PI * 2);
              ctx.fillStyle = `${nodeColor}55`;
              ctx.fill();
            }
          }

          ctx.restore();
        });

        // Electric Inter-Layer Energy Arcs during Fever or Overdrive
        if ((isOverdrive || isFever) && !reduced && p.unlockedLayers.length >= 2) {
          const arcCount = isOverdrive ? 4 : 2;
          for (let i = 0; i < arcCount; i++) {
            const seed = Math.floor(elapsed * 16) + i * 31;
            const angle = ((seed * 1.618) % 1) * Math.PI * 2;
            const r1 = coreRadius + 10;
            const r2 = coreRadius + 14 + (highestUnlocked - 1) * ringSpacing;
            const midR = (r1 + r2) * 0.5;
            const jitter = Math.sin(seed * 7.3) * 0.24;

            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
            ctx.lineTo(
              cx + Math.cos(angle + jitter) * midR,
              cy + Math.sin(angle + jitter) * midR
            );
            ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
            ctx.strokeStyle = isOverdrive
              ? 'rgba(253, 224, 71, 0.55)'
              : 'rgba(192, 132, 252, 0.45)';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
        }

        // Orbiting Fips Auto-Clicker Drones
        if (p.droneCount > 0) {
          droneAngleRef.current += dt * (reduced ? 0.35 : 1.15);
          const orbitR = Math.min(w, h) * 0.34;
          for (let d = 0; d < p.droneCount; d++) {
            const a = droneAngleRef.current + (d * Math.PI * 2) / p.droneCount;
            const dx = cx + Math.cos(a) * orbitR;
            const dy = cy + Math.sin(a) * orbitR;

            ctx.save();
            ctx.translate(dx, dy);
            ctx.beginPath();
            ctx.arc(0, 0, 10, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(249, 115, 22, 0.28)';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
            ctx.fillStyle = '#FB923C';
            ctx.fill();
            ctx.strokeStyle = '#FFF7ED';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();
          }
        }

        // Drone Laser Beams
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
          ctx.lineTo(b.toX, b.toY);
          ctx.strokeStyle = b.color;
          ctx.lineWidth = 2.6;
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
          ctx.globalAlpha = (1 - t) * 0.85;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, curR, 0, Math.PI * 2);
          ctx.strokeStyle = sw.color;
          ctx.lineWidth = sw.lineWidth * (1 - t * 0.5);
          ctx.stroke();
          ctx.restore();
        }

        // Central Elastic OSI Core
        const idlePulse = reduced ? 1 : 1 + Math.sin(elapsed * (isOverdrive ? 7 : 3.2)) * 0.018;
        const s = coreScaleRef.current * idlePulse;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(s, s);

        // Outer Ambient Halo
        const halo = ctx.createRadialGradient(0, 0, coreRadius * 0.5, 0, 0, coreRadius * 1.55);
        if (isOverdrive) {
          halo.addColorStop(0, 'rgba(250, 204, 21, 0.58)');
          halo.addColorStop(1, 'rgba(250, 204, 21, 0)');
        } else if (isFever) {
          halo.addColorStop(0, 'rgba(192, 132, 252, 0.55)');
          halo.addColorStop(1, 'rgba(192, 132, 252, 0)');
        } else {
          halo.addColorStop(0, 'rgba(56, 189, 248, 0.45)');
          halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
        }
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, coreRadius * 1.55, 0, Math.PI * 2);
        ctx.fill();

        // Main Tactile Core Sphere
        const coreGrad = ctx.createRadialGradient(
          -coreRadius * 0.28,
          -coreRadius * 0.28,
          coreRadius * 0.1,
          0,
          0,
          coreRadius
        );
        if (isOverdrive) {
          coreGrad.addColorStop(0, '#FEF08A');
          coreGrad.addColorStop(0.45, '#F59E0B');
          coreGrad.addColorStop(1, '#92400E');
        } else if (isFever) {
          coreGrad.addColorStop(0, '#F0ABFC');
          coreGrad.addColorStop(0.5, '#9333EA');
          coreGrad.addColorStop(1, '#3B0764');
        } else {
          coreGrad.addColorStop(0, '#7DD3FC');
          coreGrad.addColorStop(0.5, '#0284C7');
          coreGrad.addColorStop(1, '#0F172A');
        }

        ctx.beginPath();
        ctx.arc(0, 0, coreRadius, 0, Math.PI * 2);
        ctx.fillStyle = coreGrad;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = isOverdrive
          ? 'rgba(254, 240, 138, 0.85)'
          : isFever
            ? 'rgba(232, 121, 249, 0.8)'
            : 'rgba(186, 230, 253, 0.7)';
        ctx.stroke();

        // Inner Hexagon Tech Emblem
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const ha = (Math.PI / 3) * k - Math.PI / 6;
          const hx = Math.cos(ha) * (coreRadius * 0.74);
          const hy = Math.sin(ha) * (coreRadius * 0.74);
          if (k === 0) ctx.moveTo(hx, hy);
          else ctx.lineTo(hx, hy);
        }
        ctx.closePath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Click Hit Flash Overlay
        if (coreFlashRef.current > 0.01) {
          ctx.beginPath();
          ctx.arc(0, 0, coreRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${coreFlashRef.current * 0.42})`;
          ctx.fill();
        }

        // Crisp Center Text inside Core
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '800 15px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('OSI CORE', 0, -6);
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillText(`L1–L${highestUnlocked}`, 0, 12);

        ctx.restore();

        // Physics Sparks & Bit Shards
        for (let i = sparksRef.current.length - 1; i >= 0; i--) {
          const sp = sparksRef.current[i];
          sp.life += dt;
          if (sp.life >= sp.maxLife) {
            sparksRef.current.splice(i, 1);
            continue;
          }
          sp.vy += 260 * dt; // Gravity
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

        // Flying Golden Packet Comet (Catchable!)
        const gold = goldenRef.current;
        if (gold.active) {
          gold.progress += dt / gold.durationSec;
          if (gold.progress >= 1) {
            gold.active = false;
            p.onGoldenExpired();
          } else {
            const t = gold.progress;
            const startX = gold.dir === 1 ? -28 : w + 28;
            const endX = gold.dir === 1 ? w + 28 : -28;
            const gx = startX + (endX - startX) * t;
            const baseLineY = h * (gold.startYFrac + (gold.endYFrac - gold.startYFrac) * t);
            const gy = baseLineY + Math.sin(t * Math.PI * 2.5) * 28;
            gold.x = gx;
            gold.y = gy;

            // Golden Comet Tail
            const tailGrad = ctx.createLinearGradient(
              gx,
              gy,
              gx - gold.dir * 68,
              gy
            );
            tailGrad.addColorStop(0, 'rgba(250, 204, 21, 0.85)');
            tailGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
            ctx.beginPath();
            ctx.moveTo(gx, gy - 8);
            ctx.lineTo(gx - gold.dir * 68, gy);
            ctx.lineTo(gx, gy + 8);
            ctx.closePath();
            ctx.fillStyle = tailGrad;
            ctx.fill();

            // Pulsing Catch Ring
            const pulseR = 23 + Math.sin(elapsed * 10) * 3.5;
            ctx.beginPath();
            ctx.arc(gx, gy, pulseR, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Golden Hexagon Packet Body
            ctx.save();
            ctx.translate(gx, gy);
            ctx.rotate(elapsed * 2.6 * gold.dir);
            ctx.beginPath();
            for (let k = 0; k < 6; k++) {
              const a = (Math.PI / 3) * k;
              const px = Math.cos(a) * 16;
              const py = Math.sin(a) * 16;
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fillStyle = '#FACC15';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#FEF9C3';
            ctx.stroke();
            ctx.restore();

            ctx.fillStyle = '#0F172A';
            ctx.font = '800 10px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('×7', gx, gy + 0.5);

            // Catch prompt tag above comet
            ctx.fillStyle = '#FEF08A';
            ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(p.isDe ? 'FANG MICH!' : 'CATCH ME!', gx, gy - 30);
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
          ctx.strokeStyle = 'rgba(7, 11, 20, 0.85)';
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

      // Priority 1: Check Golden Packet Comet hit (generous 44px touch radius)
      const gold = goldenRef.current;
      if (gold.active) {
        const dist = Math.hypot(x - gold.x, y - gold.y);
        if (dist <= 44) {
          gold.active = false;
          pushBurst(
            gold.x,
            gold.y,
            propsRef.current.isDe ? 'GOLD-PAKET!' : 'GOLDEN PACKET!',
            'golden'
          );
          propsRef.current.onCatchGolden();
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
        propsRef.current.onCoreClick(0.5, 0.5);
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
        className="relative w-full h-[330px] sm:h-[370px] rounded-2xl overflow-hidden select-none cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--accent-primary)] border border-slate-800/80"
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
