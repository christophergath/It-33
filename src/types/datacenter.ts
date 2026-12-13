import type { LocalizedText } from './core';

export type HardwareCategory = 'network' | 'compute' | 'storage' | 'power' | 'cooling' | 'security';

export type HardwareTier = 1 | 2 | 3 | 4;

export interface HardwareItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  category: HardwareCategory;
  tier: HardwareTier;
  rackUnits: 1 | 2 | 3 | 4;
  cost: number; // Tech Credits
  powerDrawWatts: number;
  coolingCapacityWatts: number; // positive for cooling units
  xpBonusPct: number; // e.g., 5 = +5% XP
  creditBonusPct: number; // e.g., 5 = +5% Tech Credits
  extraSeconds: number; // extra time in timed modes
  streakFreezeCapacity: number; // UPS streak freeze protection
  ledColor: 'emerald' | 'cyan' | 'amber' | 'violet';
  portCount?: number;
}

export interface RackSlot {
  uPosition: number; // 1 to 24 (bottom to top)
  itemId: string | null;
  isOrigin: boolean; // true if this U is the start of a multi-U device
}

export interface RackStats {
  usedUnits: number;
  totalUnits: number;
  totalPowerWatts: number;
  totalCoolingWatts: number;
  xpMultiplier: number; // 1.0 + sum(xpBonusPct)/100
  creditMultiplier: number; // 1.0 + sum(creditBonusPct)/100
  extraSeconds: number;
  streakFreezeCapacity: number;
  installedCount: number;
}
