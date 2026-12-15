import { useMemo, useState } from 'react';
import {
  Activity,
  Bot,
  Cable,
  CheckCircle2,
  Cloud,
  Coffee,
  Cpu,
  Flame,
  Gauge,
  Keyboard,
  Lock,
  Network,
  Radar,
  Radio,
  Server,
  Shield,
  Snowflake,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  OSI_UPGRADES,
  type OsiUpgradeCategory,
  type OsiUpgradeDef,
} from '../../engine/osiClickerEngine';
import { formatBytesCompact } from '../../engine/arcadeCatalog';
import { StudioSegmentedTabs } from '../shared/StudioPrimitives';
import type { LocalizedText } from '../../types/core';

interface OsiPowerUpDockProps {
  bytes: number;
  available: OsiUpgradeDef[];
  upcoming: OsiUpgradeDef[];
  owned: OsiUpgradeDef[];
  isDe: boolean;
  l: (t: LocalizedText) => string;
  onBuyUpgrade: (up: OsiUpgradeDef) => void;
}

function getUpgradeIcon(up: OsiUpgradeDef) {
  if (up.id === 'up_cherry_mx') return Keyboard;
  if (up.id === 'up_espresso_iv' || up.id === 'up_caffeine_fever') return Coffee;
  if (up.id === 'up_rgb_patch') return Sparkles;
  if (up.id === 'up_rubber_duck') return Sparkles;
  if (up.id === 'up_liquid_metal' || up.id === 'up_rack_liquid_cool') return Snowflake;
  if (up.id === 'up_foot_pedal') return Gauge;
  if (up.id === 'up_plasma_capacitor') return Flame;
  if (up.id === 'up_fips_drone_1' || up.id === 'up_fips_drone_2') return Bot;
  if (up.id === 'up_golden_radar') return Radar;
  if (up.id === 'up_dual_wan') return Network;
  if (up.id === 'up_admin_mate') return Zap;
  if (up.id === 'up_zero_downtime' || up.id === 'up_skill_hotfix_turbo') return Wrench;
  if (up.id === 'up_layer8_shield') return Shield;
  if (up.id === 'up_skill_burst_overvolt') return Zap;
  if (up.id === 'up_skill_storm_barrage') return Activity;
  if (up.layerTarget === 1) return Cable;
  if (up.layerTarget === 2) return Server;
  if (up.layerTarget === 3) return Network;
  if (up.layerTarget === 4) return Radio;
  if (up.layerTarget === 5) return Activity;
  if (up.layerTarget === 6) return Shield;
  if (up.layerTarget === 7) return Cloud;
  return Cpu;
}

export function OsiPowerUpDock({
  bytes,
  available,
  upcoming,
  owned,
  isDe,
  l,
  onBuyUpgrade,
}: OsiPowerUpDockProps) {
  const [filter, setFilter] = useState<'all' | OsiUpgradeCategory>('all');
  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const [showOwned, setShowOwned] = useState(false);

  const filteredAvailable = useMemo(
    () => (filter === 'all' ? available : available.filter((u) => u.category === filter)),
    [available, filter]
  );

  const affordableCount = useMemo(
    () => available.filter((u) => bytes >= u.cost).length,
    [available, bytes]
  );

  const inspectedUpgrade = useMemo(() => {
    if (inspectedId) {
      const match = filteredAvailable.find((u) => u.id === inspectedId);
      if (match) return match;
    }
    return filteredAvailable[0] ?? null;
  }, [filteredAvailable, inspectedId]);

  const nextUpcoming = useMemo(() => {
    const list = filter === 'all' ? upcoming : upcoming.filter((u) => u.category === filter);
    return list[0] ?? null;
  }, [upcoming, filter]);

  return (
    <div className="surface-card rounded-2xl p-4 space-y-3">
      {/* Header & Clean Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-50 flex items-baseline gap-2">
            <span>{isDe ? 'Power-Up-Dock' : 'Power-Up Dock'}</span>
            <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
              {owned.length}/{OSI_UPGRADES.length}
              {affordableCount > 0 && (
                <span className="text-emerald-600 dark:text-emerald-400">
                  {' '}· {affordableCount} {isDe ? 'bereit' : 'ready'}
                </span>
              )}
            </span>
          </div>
        </div>

        <StudioSegmentedTabs
          variant="rail"
          ariaLabel={isDe ? 'Power-Up-Filter' : 'Power-Up Filter'}
          value={filter}
          onChange={setFilter}
          items={[
            { id: 'all', label: isDe ? 'Alle' : 'All' },
            { id: 'click', label: isDe ? 'Klick' : 'Click' },
            { id: 'layer', label: 'L1–7' },
            { id: 'skill', label: 'Skill' },
            { id: 'synergy', label: 'Syn' },
          ]}
        />
      </div>

      {/* Tactile Icon Tile Grid */}
      {filteredAvailable.length === 0 ? (
        <div className="rounded-xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 px-3.5 py-3 text-xs text-slate-600 dark:text-slate-300">
          {owned.length === OSI_UPGRADES.length
            ? isDe
              ? 'Alle 40 IT-Power-Ups installiert — absolutes Hyperscale-Rechenzentrum!'
              : 'All 40 IT Power-Ups installed — maximum Hyperscale Datacenter!'
            : nextUpcoming
              ? isDe
                ? `Nächstes Upgrade: ${l(nextUpcoming.name)} (${
                    nextUpcoming.minLayerOwned && nextUpcoming.layerTarget
                      ? `${nextUpcoming.minLayerOwned}× L${nextUpcoming.layerTarget}`
                      : nextUpcoming.minTotalBytes
                        ? formatBytesCompact(nextUpcoming.minTotalBytes)
                        : `${nextUpcoming.minTotalClicks} Klicks`
                  })`
                : `Next upgrade: ${l(nextUpcoming.name)} (${
                    nextUpcoming.minLayerOwned && nextUpcoming.layerTarget
                      ? `${nextUpcoming.minLayerOwned}× L${nextUpcoming.layerTarget}`
                      : nextUpcoming.minTotalBytes
                        ? formatBytesCompact(nextUpcoming.minTotalBytes)
                        : `${nextUpcoming.minTotalClicks} clicks`
                  })`
              : isDe
                ? 'Klicke weiter oder baue 5 / 15 / 30 Stück eines Layers aus, um neue Upgrades freizulegen.'
                : 'Keep clicking or build 5 / 15 / 30 of a layer to unlock new upgrades.'}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
            {filteredAvailable.slice(0, 12).map((up) => {
              const Icon = getUpgradeIcon(up);
              const canAfford = bytes >= up.cost;
              const isSelected = inspectedUpgrade?.id === up.id;

              return (
                <button
                  key={up.id}
                  type="button"
                  onMouseEnter={() => setInspectedId(up.id)}
                  onFocus={() => setInspectedId(up.id)}
                  onClick={() => {
                    setInspectedId(up.id);
                    if (canAfford) {
                      onBuyUpgrade(up);
                    }
                  }}
                  title={`${l(up.name)} — ${l(up.effectText)} (${formatBytesCompact(up.cost)})`}
                  className={`relative flex flex-col items-center justify-center rounded-xl min-h-[52px] p-1.5 border transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    canAfford
                      ? 'bg-slate-900 dark:bg-slate-950 text-white hover:-translate-y-0.5 active:scale-95'
                      : 'bg-slate-100/80 dark:bg-slate-900/50 text-slate-400 dark:text-slate-500 opacity-70 hover:opacity-100'
                  } ${isSelected ? 'ring-2 ring-[var(--accent-primary)]' : ''}`}
                  style={{
                    borderColor: canAfford ? up.accent : undefined,
                    boxShadow: canAfford ? `0 0 14px -3px ${up.accent}88` : undefined,
                  }}
                >
                  <Icon
                    className="w-4 h-4 shrink-0"
                    style={{ color: canAfford ? up.accent : undefined }}
                  />
                  <span className="mt-1 font-mono text-[9.5px] font-bold leading-none tabular-nums truncate max-w-full">
                    {up.layerTarget ? `L${up.layerTarget}` : formatBytesCompact(up.cost)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Stable Hover / Tap Inspector Strip (Zero Layout Shift) */}
          {inspectedUpgrade && (
            <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 px-3.5 py-2.5 flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex flex-wrap items-baseline gap-x-2 text-xs">
                  <span className="font-display font-bold text-slate-900 dark:text-slate-50 truncate">
                    {l(inspectedUpgrade.name)}
                  </span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    {l(inspectedUpgrade.effectText)}
                  </span>
                </div>
                <p className="text-[11px] italic text-slate-500 dark:text-slate-400 truncate">
                  „{l(inspectedUpgrade.joke)}“
                </p>
              </div>

              <button
                type="button"
                disabled={bytes < inspectedUpgrade.cost}
                onClick={() => onBuyUpgrade(inspectedUpgrade)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold font-mono tabular-nums shrink-0 whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  bytes >= inspectedUpgrade.cost ? 'btn-accent' : 'btn-secondary'
                }`}
              >
                {formatBytesCompact(inspectedUpgrade.cost)}
              </button>
            </div>
          )}
        </>
      )}

      {/* Next Unlock Teaser + Collapsible Owned Archive */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
        {nextUpcoming ? (
          <span className="inline-flex items-center gap-1.5 truncate max-w-[65%]">
            <Lock className="w-3 h-3 shrink-0" />
            <span className="truncate">
              {isDe ? 'Bald:' : 'Soon:'} {l(nextUpcoming.name)}
            </span>
          </span>
        ) : (
          <span />
        )}

        {owned.length > 0 && (
          <button
            type="button"
            onClick={() => setShowOwned((v) => !v)}
            className="font-semibold hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer whitespace-nowrap shrink-0"
          >
            {showOwned
              ? isDe
                ? `▾ Archiv (${owned.length})`
                : `▾ Owned (${owned.length})`
              : isDe
                ? `▸ Gekauft (${owned.length})`
                : `▸ Owned (${owned.length})`}
          </button>
        )}
      </div>

      {showOwned && owned.length > 0 && (
        <div className="max-h-40 overflow-y-auto divide-y divide-slate-200/70 dark:divide-slate-800/80 border-t border-slate-200/70 dark:border-slate-800/80 pt-1">
          {owned.map((up) => (
            <div
              key={up.id}
              className="py-1.5 flex items-center justify-between gap-2 text-[11px]"
            >
              <div className="min-w-0 truncate">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {l(up.name)}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {' '}· {l(up.effectText)}
                </span>
              </div>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
