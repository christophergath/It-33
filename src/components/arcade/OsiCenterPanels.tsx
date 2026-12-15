import {
  CheckCircle2,
  Cpu,
  Droplets,
  Lock,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  canPurchasePrestigeNode,
  canTriggerOverclock,
  computePendingOverclockCores,
  getEffectiveRunBytes,
  hasPrestigeNode,
  OSI_CLICKER_ACHIEVEMENTS,
  OSI_PRESTIGE_NODES,
  type OsiPrestigeBranch,
} from '../../engine/osiClickerEngine';
import { formatBytesCompact } from '../../engine/arcadeCatalog';
import type { LocalizedText, OsiClickerSaveState } from '../../types/core';

interface OsiAchievementsPanelProps {
  sim: OsiClickerSaveState;
  coolantMult: number;
  coolantFillPct: number;
  isDe: boolean;
  l: (t: LocalizedText) => string;
}

export function OsiAchievementsPanel({
  sim,
  coolantMult,
  coolantFillPct,
  isDe,
  l,
}: OsiAchievementsPanelProps) {
  const unlockedSet = new Set(sim.unlockedAchievements ?? []);
  const unlockedCount = unlockedSet.size;
  const bonusPct = Math.round((coolantMult - 1) * 100);

  return (
    <div className="surface-card rounded-2xl p-4 space-y-4">
      {/* Coolant Multiplier Telemetry Header */}
      <div className="rounded-xl bg-slate-950 text-slate-100 border border-cyan-500/30 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="font-display text-sm font-bold">
              {isDe ? 'Kühlmittel-Multiplikator' : 'Coolant Multiplier'}
            </span>
          </div>
          <span className="font-mono text-sm font-extrabold text-cyan-300 tabular-nums">
            ×{coolantMult.toFixed(2)} (+{bonusPct}%)
          </span>
        </div>

        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-300"
            style={{ width: `${coolantFillPct}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
          <span>
            {unlockedCount}/{OSI_CLICKER_ACHIEVEMENTS.length}{' '}
            {isDe ? 'Meilensteine freigeschaltet' : 'milestones unlocked'}
          </span>
          <span>
            {isDe
              ? 'Jeder Erfolg hebt deinen Reaktor-Pegel & BPS!'
              : 'Every milestone raises reactor coolant & BPS!'}
          </span>
        </div>
      </div>

      {/* 18 Achievements Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[360px] overflow-y-auto pr-0.5">
        {OSI_CLICKER_ACHIEVEMENTS.map((ach) => {
          const unlocked = unlockedSet.has(ach.id);
          return (
            <div
              key={ach.id}
              className={`rounded-xl px-3 py-2.5 border flex items-start justify-between gap-2.5 transition-colors ${
                unlocked
                  ? 'bg-slate-900/95 text-slate-50 border-slate-700'
                  : 'bg-slate-100/70 dark:bg-slate-900/40 text-slate-500 dark:text-slate-400 border-slate-200/80 dark:border-slate-800/80 opacity-80'
              }`}
              style={{
                borderColor: unlocked ? `${ach.accent}66` : undefined,
              }}
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <Trophy
                    className="w-3.5 h-3.5 shrink-0"
                    style={{ color: unlocked ? ach.accent : undefined }}
                  />
                  <span className="font-display text-xs font-bold truncate">
                    {l(ach.name)}
                  </span>
                </div>
                <p className="text-[11px] opacity-80 leading-snug">
                  {l(ach.requirement)}
                </p>
              </div>
              {unlocked ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <Lock className="w-3.5 h-3.5 opacity-50 shrink-0 mt-0.5" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface OsiPrestigeTreePanelProps {
  sim: OsiClickerSaveState;
  isDe: boolean;
  l: (t: LocalizedText) => string;
  onTriggerOverclock: () => void;
  onBuyPrestigeNode: (nodeId: string) => void;
}

const BRANCH_META: Record<OsiPrestigeBranch, { de: string; en: string }> = {
  headstart: { de: 'Start-Turbo', en: 'Headstart' },
  power: { de: 'Kern-Power', en: 'Core Power' },
  automation: { de: 'Automatisierung', en: 'Automation' },
};

export function OsiPrestigeTreePanel({
  sim,
  isDe,
  l,
  onTriggerOverclock,
  onBuyPrestigeNode,
}: OsiPrestigeTreePanelProps) {
  const ready = canTriggerOverclock(sim);
  const pendingCores = computePendingOverclockCores(sim);
  const currentCores = sim.overclockCores ?? 0;
  const runBytes = getEffectiveRunBytes(sim);
  const ocProgressPct = Math.min(100, Math.round((runBytes / 400_000) * 100));
  const stepPct = hasPrestigeNode(sim, 'oc_hyper_architect') ? 100 : 50;

  return (
    <div className="surface-card rounded-2xl p-4 space-y-4">
      {/* Prestige Ascend Action Header */}
      <div className="rounded-xl bg-slate-950 text-slate-100 border border-amber-500/35 p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 font-display text-sm font-extrabold">
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
              <span>
                {isDe
                  ? `Overclock Stufe ${sim.overclockLevel}`
                  : `Overclock Tier ${sim.overclockLevel}`}
              </span>
              <span className="font-mono text-xs text-amber-300 tabular-nums">
                · ×{(1 + sim.overclockLevel * (stepPct / 100)).toFixed(1)}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
              {isDe
                ? `Verfügbare Kerne: ${currentCores} · Erfolge & Skillbaum bleiben dauerhaft erhalten`
                : `Available Cores: ${currentCores} · Achievements & Skill Tree stay permanently`}
            </p>
          </div>

          <button
            type="button"
            disabled={!ready}
            onClick={onTriggerOverclock}
            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
              ready ? 'btn-accent' : 'btn-secondary'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {ready
                ? isDe
                  ? `Overclock (+${pendingCores} Kerne)`
                  : `Overclock (+${pendingCores} Cores)`
                : isDe
                  ? `Ziel: 400 KB / L7 (${ocProgressPct}%)`
                  : `Goal: 400 KB / L7 (${ocProgressPct}%)`}
            </span>
          </button>
        </div>

        {!ready && (
          <div className="space-y-1">
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-amber-400 transition-all"
                style={{ width: `${ocProgressPct}%` }}
              />
            </div>
            <div className="flex justify-between font-mono text-[10px] text-slate-400 tabular-nums">
              <span>{formatBytesCompact(runBytes)}</span>
              <span>400.0 KB {isDe ? 'oder Layer 7' : 'or Layer 7'}</span>
            </div>
          </div>
        )}
      </div>

      {/* 3-Branch Skill Tree */}
      <div className="space-y-3 max-h-[340px] overflow-y-auto pr-0.5">
        {(['headstart', 'power', 'automation'] as OsiPrestigeBranch[]).map((branch) => {
          const nodes = OSI_PRESTIGE_NODES.filter((n) => n.branch === branch);
          return (
            <div key={branch} className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 px-0.5">
                {l(BRANCH_META[branch])}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {nodes.map((node) => {
                  const owned = hasPrestigeNode(sim, node.id);
                  const canBuy = canPurchasePrestigeNode(sim, node.id);
                  const missingReq = node.requires && !hasPrestigeNode(sim, node.requires);

                  return (
                    <div
                      key={node.id}
                      className={`rounded-xl p-3 border flex flex-col justify-between gap-2 ${
                        owned
                          ? 'bg-slate-900 text-slate-50 border-emerald-500/45'
                          : canBuy
                            ? 'bg-slate-900/95 text-slate-100 border-amber-400/60'
                            : 'bg-slate-100/75 dark:bg-slate-900/45 text-slate-600 dark:text-slate-300 border-slate-200/80 dark:border-slate-800'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold flex items-center gap-1.5">
                            <Cpu
                              className="w-3.5 h-3.5 shrink-0"
                              style={{ color: owned ? '#34D399' : node.accent }}
                            />
                            {l(node.name)}
                          </span>
                          {owned && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                        </div>
                        <p className="text-[11px] opacity-85 leading-snug">
                          {l(node.effect)}
                        </p>
                      </div>

                      {!owned && (
                        <button
                          type="button"
                          disabled={!canBuy}
                          onClick={() => onBuyPrestigeNode(node.id)}
                          className={`w-full min-h-[34px] px-2.5 py-1.5 rounded-lg text-[11px] font-bold font-mono tabular-nums cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                            canBuy ? 'btn-accent' : 'btn-secondary'
                          }`}
                        >
                          {missingReq
                            ? isDe
                              ? 'Vorherigen Knoten nötig'
                              : 'Requires previous node'
                            : `${node.costCores} ${isDe ? (node.costCores === 1 ? 'Kern' : 'Kerne') : node.costCores === 1 ? 'Core' : 'Cores'}`}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
