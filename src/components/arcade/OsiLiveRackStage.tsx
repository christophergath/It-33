import { useEffect, useRef } from 'react';
import {
  canUnlockOsiLayer,
  computeOsiLayerBps,
  getEffectiveRunBytes,
  OSI_GENERATORS,
} from '../../engine/osiClickerEngine';
import { formatBytesCompact } from '../../engine/arcadeCatalog';
import type { OsiClickerSaveState } from '../../types/core';

interface OsiLiveRackStageProps {
  sim: OsiClickerSaveState;
  activeBpsMultiplier: number;
  overdriveSec: number;
  clickstormSec: number;
  hotspotLayer: number | null;
  recentPurchaseLayer: number | null;
  isDe: boolean;
  onClaimHotspot: (layer: number) => void;
  onUnlockLayerRequest: (layer: number) => void;
}

interface BayBurst {
  layer: number;
  x: number;
  life: number;
  maxLife: number;
  color: string;
}

const LAYER_DESCENDING = [...OSI_GENERATORS].sort((a, b) => b.layer - a.layer);

export function OsiLiveRackStage({
  sim,
  activeBpsMultiplier,
  overdriveSec,
  clickstormSec,
  hotspotLayer,
  recentPurchaseLayer,
  isDe,
  onClaimHotspot,
  onUnlockLayerRequest,
}: OsiLiveRackStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const burstsRef = useRef<BayBurst[]>([]);
  const reducedMotionRef = useRef(false);
  const sizeRef = useRef({ w: 460, h: 486 });

  const propsRef = useRef({
    sim,
    activeBpsMultiplier,
    overdriveSec,
    clickstormSec,
    hotspotLayer,
    isDe,
    onClaimHotspot,
    onUnlockLayerRequest,
  });
  propsRef.current = {
    sim,
    activeBpsMultiplier,
    overdriveSec,
    clickstormSec,
    hotspotLayer,
    isDe,
    onClaimHotspot,
    onUnlockLayerRequest,
  };

  // Trigger a luminous flash wave inside the bay whenever a generator is bought
  useEffect(() => {
    if (!recentPurchaseLayer) return;
    const gen = OSI_GENERATORS.find((g) => g.layer === recentPurchaseLayer);
    burstsRef.current.push({
      layer: recentPurchaseLayer,
      x: sizeRef.current.w * 0.5,
      life: 0,
      maxLife: 0.55,
      color: gen?.color ?? '#38BDF8',
    });
  }, [recentPurchaseLayer]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = Boolean(mq?.matches);

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(280, Math.floor(rect.width));
      const h = Math.max(460, Math.floor(rect.height));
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
      const upSet = new Set(p.sim.purchasedUpgrades ?? []);
      const unlockedSet = new Set(p.sim.unlockedLayers);
      const runBytes = getEffectiveRunBytes(p.sim);
      const isOverdrive = p.overdriveSec > 0;
      const isClickstorm = p.clickstormSec > 0;

      ctx.clearRect(0, 0, w, h);

      // Rack Cabinet Obsidian Background
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#070B14');
      bg.addColorStop(0.5, '#0B1222');
      bg.addColorStop(1, '#060911');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Left & Right 19-inch Metallic Mounting Rails with screw holes
      const railW = 14;
      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 0, railW, h);
      ctx.fillRect(w - railW, 0, railW, h);
      ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
      for (let sy = 10; sy < h - 6; sy += 14) {
        ctx.fillRect(4, sy, 5, 3);
        ctx.fillRect(w - 9, sy, 5, 3);
      }

      const padX = railW + 8;
      const innerW = w - padX * 2;
      const gapY = 6;
      const topPad = 8;
      const bayH = (h - topPad * 2 - gapY * 6) / 7;

      // Update active bursts
      for (let i = burstsRef.current.length - 1; i >= 0; i--) {
        burstsRef.current[i].life += dt;
        if (burstsRef.current[i].life >= burstsRef.current[i].maxLife) {
          burstsRef.current.splice(i, 1);
        }
      }

      LAYER_DESCENDING.forEach((gen, rowIdx) => {
        const y = topPad + rowIdx * (bayH + gapY);
        const unlocked = unlockedSet.has(gen.layer);
        const owned = p.sim.generators[gen.layer] ?? 0;
        const readyToUnlock = !unlocked && canUnlockOsiLayer(p.sim, gen.layer);
        const isHotspot = unlocked && p.hotspotLayer === gen.layer;
        const layerBps = computeOsiLayerBps(p.sim, gen.layer) * p.activeBpsMultiplier;

        // Tier upgrade visual flags per layer
        const hasTier1 =
          (gen.layer === 1 && upSet.has('up_l1_zipties')) ||
          (gen.layer === 2 && upSet.has('up_l2_stp')) ||
          (gen.layer === 3 && upSet.has('up_l3_ospf')) ||
          (gen.layer === 4 && upSet.has('up_l4_synack')) ||
          (gen.layer === 5 && upSet.has('up_l5_checkpoint')) ||
          (gen.layer === 6 && upSet.has('up_l6_aes_ni')) ||
          (gen.layer === 7 && upSet.has('up_l7_dns_speed'));
        const hasTier2 =
          (gen.layer === 1 && upSet.has('up_l1_fiber')) ||
          (gen.layer === 2 && upSet.has('up_l2_jumbo')) ||
          (gen.layer === 3 && upSet.has('up_l3_ipv6')) ||
          (gen.layer === 4 && upSet.has('up_l4_quic')) ||
          (gen.layer === 5 && upSet.has('up_l5_rpc_immortal')) ||
          (gen.layer === 6 && upSet.has('up_l6_brotli')) ||
          (gen.layer === 7 && upSet.has('up_l7_k8s'));
        const hasTier3 =
          (gen.layer === 1 && upSet.has('up_l1_laser_backbone')) ||
          (gen.layer === 2 && upSet.has('up_l2_mlag_fabric')) ||
          (gen.layer === 3 && upSet.has('up_l3_anycast_grid')) ||
          (gen.layer === 4 && upSet.has('up_l4_mptcp_turbo')) ||
          (gen.layer === 5 && upSet.has('up_l5_zero_drop_mesh')) ||
          (gen.layer === 6 && upSet.has('up_l6_quantum_pqc')) ||
          (gen.layer === 7 && upSet.has('up_l7_edge_singularity'));

        const activeAccent = isClickstorm
          ? '#E879F9'
          : isOverdrive
            ? '#FACC15'
            : gen.color;

        // Bay Chassis Frame
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(padX, y, innerW, bayH, 10);
        if (unlocked) {
          const bayGrad = ctx.createLinearGradient(padX, y, padX + innerW, y + bayH);
          bayGrad.addColorStop(0, owned > 0 ? 'rgba(15, 23, 42, 0.96)' : 'rgba(15, 23, 42, 0.72)');
          bayGrad.addColorStop(1, owned > 0 ? `${activeAccent}1D` : 'rgba(15, 23, 42, 0.6)');
          ctx.fillStyle = bayGrad;
        } else {
          ctx.fillStyle = readyToUnlock ? 'rgba(14, 165, 233, 0.14)' : 'rgba(15, 23, 42, 0.48)';
        }
        ctx.fill();

        ctx.lineWidth = isHotspot || readyToUnlock ? 1.8 : 1;
        ctx.strokeStyle = isHotspot
          ? '#FACC15'
          : readyToUnlock
            ? '#38BDF8'
            : unlocked && owned > 0
              ? `${activeAccent}66`
              : 'rgba(148, 163, 184, 0.14)';
        ctx.stroke();

        // Clip inside bay for streams & modules
        ctx.clip();

        // Left Layer Tag Column
        const badgeW = 42;
        ctx.fillStyle = unlocked ? `${activeAccent}28` : 'rgba(51, 65, 85, 0.35)';
        ctx.fillRect(padX, y, badgeW, bayH);

        ctx.fillStyle = unlocked ? activeAccent : '#64748B';
        ctx.font = '800 13px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`L${gen.layer}`, padX + badgeW / 2, y + bayH * 0.42);

        // Owned count sub-label
        ctx.fillStyle = unlocked ? 'rgba(226, 232, 240, 0.85)' : 'rgba(148, 163, 184, 0.5)';
        ctx.font = '700 9.5px "JetBrains Mono", monospace';
        ctx.fillText(unlocked ? `×${owned}` : 'LOCK', padX + badgeW / 2, y + bayH * 0.73);

        const stageX = padX + badgeW + 8;
        const stageW = innerW - badgeW - 14;

        if (!unlocked) {
          // Locked Bay Door Pattern + Unlock Progress Bar
          const pct =
            gen.unlockRequirementBytes > 0
              ? Math.min(1, runBytes / gen.unlockRequirementBytes)
              : 1;

          ctx.fillStyle = readyToUnlock ? '#7DD3FC' : 'rgba(148, 163, 184, 0.72)';
          ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            readyToUnlock
              ? p.isDe
                ? `${gen.name.de} — Klicken zum OSI-Quiz!`
                : `${gen.name.en} — Click for OSI Quiz!`
              : `${p.isDe ? gen.name.de : gen.name.en}`,
            stageX,
            y + bayH * 0.36
          );

          // Progress track
          const barY = y + bayH * 0.66;
          const barW = Math.max(80, stageW - 64);
          ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
          ctx.beginPath();
          ctx.roundRect(stageX, barY, barW, 5, 3);
          ctx.fill();

          ctx.fillStyle = readyToUnlock ? '#38BDF8' : `${gen.color}99`;
          ctx.beginPath();
          ctx.roundRect(stageX, barY, Math.max(4, barW * pct), 5, 3);
          ctx.fill();

          ctx.fillStyle = readyToUnlock ? '#38BDF8' : 'rgba(148, 163, 184, 0.65)';
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          ctx.fillText(
            readyToUnlock ? 'UNLOCK' : `${Math.round(pct * 100)}%`,
            stageX + stageW,
            barY + 2.5
          );
        } else {
          // Unlocked Bay Header: Layer Name + Live BPS
          ctx.fillStyle = 'rgba(241, 245, 249, 0.92)';
          ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(p.isDe ? gen.name.de : gen.name.en, stageX, y + 6);

          ctx.fillStyle = owned > 0 ? '#34D399' : 'rgba(148, 163, 184, 0.55)';
          ctx.font = '700 10.5px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          ctx.fillText(
            owned > 0 ? `${formatBytesCompact(layerBps)}/s` : p.isDe ? 'Standby' : 'Standby',
            stageX + stageW,
            y + 6
          );

          // Animated Horizontal Data Bus Track (shows Tier 2 / Tier 3 upgrade evolution!)
          const busY = y + bayH * 0.56;
          ctx.strokeStyle = hasTier3
            ? `${activeAccent}AA`
            : hasTier2
              ? `${activeAccent}66`
              : 'rgba(148, 163, 184, 0.16)';
          ctx.lineWidth = hasTier3 ? 2.4 : hasTier2 ? 1.8 : 1;
          ctx.beginPath();
          ctx.moveTo(stageX, busY);
          ctx.lineTo(stageX + stageW, busY);
          ctx.stroke();

          if (owned > 0) {
            // Physical Hardware Blades / Modules (grows with owned count, max 16 crisp slots)
            const unitCount = Math.min(16, owned);
            const slotGap = 4;
            const slotW = Math.min(20, Math.max(10, (stageW - slotGap * 15) / 16));
            const bladeY = y + bayH * 0.42;
            const bladeH = Math.max(18, bayH * 0.44);

            for (let u = 0; u < unitCount; u++) {
              const bx = stageX + u * (slotW + slotGap);
              // Server blade body
              ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
              ctx.strokeStyle = hasTier1 ? `${activeAccent}AA` : `${activeAccent}55`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.roundRect(bx, bladeY, slotW, bladeH, 3);
              ctx.fill();
              ctx.stroke();

              // Blinking Activity LED inside each blade
              const blink =
                reduced ||
                Math.sin(elapsed * (3.5 + gen.layer * 0.5) + u * 1.7 + gen.layer) > -0.25;
              ctx.fillStyle = blink ? activeAccent : 'rgba(71, 85, 105, 0.5)';
              ctx.beginPath();
              ctx.arc(bx + slotW / 2, bladeY + 5, 2.1, 0, Math.PI * 2);
              ctx.fill();

              // Rack vent lines
              ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
              ctx.fillRect(bx + 2.5, bladeY + bladeH - 6, slotW - 5, 1.5);
              ctx.fillRect(bx + 2.5, bladeY + bladeH - 3.5, slotW - 5, 1.5);
            }

            // Live Flowing Data Packets across the Bay
            const streamSpeed =
              (reduced ? 22 : 68 + gen.layer * 14) *
              (isOverdrive || isClickstorm ? 1.9 : 1) *
              (hasTier3 ? 1.45 : hasTier2 ? 1.2 : 1);
            const packetCount = Math.min(8, Math.max(2, Math.ceil(Math.sqrt(owned) * 1.4)));
            const packetLen =
              gen.layer === 2 && hasTier2
                ? 18 // Jumbo Frames!
                : gen.layer === 1 && (hasTier2 || hasTier3)
                  ? 24 // Fiber laser beam!
                  : hasTier3
                    ? 14
                    : 8;

            for (let k = 0; k < packetCount; k++) {
              const offset = ((elapsed * streamSpeed + (k * stageW) / packetCount) % stageW);
              const px = stageX + offset;

              ctx.save();
              ctx.fillStyle = hasTier3 ? '#FFFFFF' : activeAccent;
              if (gen.layer === 7 && hasTier2) {
                // Floating K8s hexagonal pod
                ctx.beginPath();
                ctx.arc(px, busY - 4 + Math.sin(elapsed * 4 + k) * 3, 3.6, 0, Math.PI * 2);
                ctx.fill();
              } else if (gen.layer === 6 && hasTier1) {
                // Encrypted crypto diamond glyph
                ctx.translate(px, busY);
                ctx.rotate(Math.PI / 4);
                ctx.fillRect(-3, -3, 6, 6);
              } else {
                // Glowing data packet / laser pulse
                ctx.beginPath();
                ctx.roundRect(px - packetLen / 2, busY - 2, packetLen, 4, 2);
                ctx.fill();
              }
              ctx.restore();
            }
          }

          // Clickable Rack Hotspot Energy Spike!
          if (isHotspot) {
            const hx = stageX + stageW * 0.74;
            const hy = y + bayH * 0.56;
            const pulse = 1 + Math.sin(elapsed * 9) * 0.14;

            ctx.save();
            ctx.translate(hx, hy);
            ctx.scale(pulse, pulse);

            ctx.beginPath();
            ctx.roundRect(-54, -12, 108, 24, 12);
            ctx.fillStyle = 'rgba(250, 204, 21, 0.94)';
            ctx.fill();
            ctx.strokeStyle = '#FEF9C3';
            ctx.lineWidth = 1.6;
            ctx.stroke();

            ctx.fillStyle = '#0F172A';
            ctx.font = '800 10px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(p.isDe ? 'SPIKE · KLICK!' : 'SPIKE · CLICK!', 0, 0.5);
            ctx.restore();
          }
        }

        // Purchase / Claim Flash Burst inside Bay
        for (const b of burstsRef.current) {
          if (b.layer !== gen.layer) continue;
          const t = b.life / b.maxLife;
          ctx.fillStyle = b.color;
          ctx.globalAlpha = (1 - t) * 0.32;
          ctx.fillRect(padX, y, innerW, bayH);
          ctx.globalAlpha = 1;
        }

        ctx.restore();
      });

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
    const y = e.clientY - rect.top;
    const rowIdx = Math.floor((y / Math.max(1, rect.height)) * 7);
    const clampedIdx = Math.max(0, Math.min(6, rowIdx));
    const gen = LAYER_DESCENDING[clampedIdx];
    if (!gen) return;

    const p = propsRef.current;
    const unlocked = p.sim.unlockedLayers.includes(gen.layer);

    if (unlocked && p.hotspotLayer === gen.layer) {
      burstsRef.current.push({
        layer: gen.layer,
        x: e.clientX - rect.left,
        life: 0,
        maxLife: 0.55,
        color: '#FACC15',
      });
      p.onClaimHotspot(gen.layer);
      return;
    }

    if (!unlocked && canUnlockOsiLayer(p.sim, gen.layer)) {
      p.onUnlockLayerRequest(gen.layer);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[488px] rounded-2xl overflow-hidden border border-slate-800/90 select-none"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        className="block w-full h-full cursor-pointer touch-manipulation"
        aria-label={
          isDe
            ? 'Live 7-Schichten-OSI-Serverrack: klicke auf leuchtende Daten-Spikes oder freischaltbare Layer'
            : 'Live 7-Layer OSI Server Rack: click glowing data spikes or unlockable layers'
        }
      />
    </div>
  );
}
