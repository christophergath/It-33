import type { RankDefinition } from '../types/core';

export const RANKS: RankDefinition[] = [
  { level: 1, code: 'L01', minXp: 0, title: { de: 'Kabel-Rekrut', en: 'Cable Monkey' } },
  { level: 2, code: 'L02', minXp: 350, title: { de: 'Patchfeld-Anwärter', en: 'Patch Panel Apprentice' } },
  { level: 3, code: 'L03', minXp: 900, title: { de: 'Helpdesk-Spezialist', en: 'Helpdesk Specialist' } },
  { level: 4, code: 'L04', minXp: 1800, title: { de: 'Junior SysAdmin', en: 'Junior SysAdmin' } },
  { level: 5, code: 'L05', minXp: 3200, title: { de: 'System-Operator', en: 'Systems Operator' } },
  { level: 6, code: 'L06', minXp: 5200, title: { de: 'Linux-Administrator', en: 'Linux Administrator' } },
  { level: 7, code: 'L07', minXp: 8000, title: { de: 'Infrastruktur-Ingenieur', en: 'Infrastructure Engineer' } },
  { level: 8, code: 'L08', minXp: 12000, title: { de: 'Netzwerk-Architekt', en: 'Network Architect' } },
  { level: 9, code: 'L09', minXp: 17500, title: { de: 'Security-Kommandant', en: 'Security Commander' } },
  { level: 10, code: 'L10', minXp: 25000, title: { de: 'Rechenzentrums-Lead', en: 'Datacenter Lead' } },
  { level: 11, code: 'L11', minXp: 36000, title: { de: 'Senior Enterprise-Architekt', en: 'Senior Enterprise Architect' } },
  { level: 12, code: 'L12', minXp: 50000, title: { de: 'Principal NOC Commander', en: 'Principal NOC Commander' } },
];

export function getRankForXp(xp: number): RankDefinition {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (xp >= rank.minXp) {
      current = rank;
    } else {
      break;
    }
  }
  return current;
}

export function getNextRank(xp: number): RankDefinition | null {
  for (const rank of RANKS) {
    if (xp < rank.minXp) {
      return rank;
    }
  }
  return null;
}

export function getXpProgressInRank(xp: number): { current: number; required: number; percent: number } {
  const rank = getRankForXp(xp);
  const next = getNextRank(xp);
  if (!next) {
    return { current: xp - rank.minXp, required: 1, percent: 100 };
  }
  const span = next.minXp - rank.minXp;
  const progress = xp - rank.minXp;
  return {
    current: progress,
    required: span,
    percent: Math.min(100, Math.max(0, Math.round((progress / span) * 100))),
  };
}
