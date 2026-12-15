/**
 * Harmonious, high-contrast 7-layer OSI color system tuned for both Light & Dark themes.
 * Uses crisp 1px borders, subtle surface tints, and clear text tokens (no neon glare, no border-l-4).
 */
export interface OsiLayerTheme {
  accentHex: string;
  badgeBg: string;
  badgeText: string;
  surfaceTint: string;
  activeBorder: string;
  ringClass: string;
  barBg: string;
}

export const OSI_LAYER_THEMES: Record<number, OsiLayerTheme> = {
  7: {
    accentHex: '#6366F1', // Indigo
    badgeBg: 'bg-indigo-500/12 dark:bg-indigo-400/15',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
    surfaceTint: 'bg-indigo-50/70 dark:bg-indigo-500/[0.08]',
    activeBorder: 'border-indigo-500/55 dark:border-indigo-400/55',
    ringClass: 'ring-indigo-500/25',
    barBg: 'bg-indigo-500',
  },
  6: {
    accentHex: '#8B5CF6', // Violet
    badgeBg: 'bg-violet-500/12 dark:bg-violet-400/15',
    badgeText: 'text-violet-700 dark:text-violet-300',
    surfaceTint: 'bg-violet-50/70 dark:bg-violet-500/[0.08]',
    activeBorder: 'border-violet-500/55 dark:border-violet-400/55',
    ringClass: 'ring-violet-500/25',
    barBg: 'bg-violet-500',
  },
  5: {
    accentHex: '#EC4899', // Rose / Pink
    badgeBg: 'bg-pink-500/12 dark:bg-pink-400/15',
    badgeText: 'text-pink-700 dark:text-pink-300',
    surfaceTint: 'bg-pink-50/70 dark:bg-pink-500/[0.08]',
    activeBorder: 'border-pink-500/55 dark:border-pink-400/55',
    ringClass: 'ring-pink-500/25',
    barBg: 'bg-pink-500',
  },
  4: {
    accentHex: '#0EA5E9', // Sky
    badgeBg: 'bg-sky-500/12 dark:bg-sky-400/15',
    badgeText: 'text-sky-700 dark:text-sky-300',
    surfaceTint: 'bg-sky-50/70 dark:bg-sky-500/[0.08]',
    activeBorder: 'border-sky-500/55 dark:border-sky-400/55',
    ringClass: 'ring-sky-500/25',
    barBg: 'bg-sky-500',
  },
  3: {
    accentHex: '#10B981', // Emerald
    badgeBg: 'bg-emerald-500/12 dark:bg-emerald-400/15',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
    surfaceTint: 'bg-emerald-50/70 dark:bg-emerald-500/[0.08]',
    activeBorder: 'border-emerald-500/55 dark:border-emerald-400/55',
    ringClass: 'ring-emerald-500/25',
    barBg: 'bg-emerald-500',
  },
  2: {
    accentHex: '#F59E0B', // Amber
    badgeBg: 'bg-amber-500/12 dark:bg-amber-400/15',
    badgeText: 'text-amber-800 dark:text-amber-300',
    surfaceTint: 'bg-amber-50/70 dark:bg-amber-500/[0.08]',
    activeBorder: 'border-amber-500/55 dark:border-amber-400/55',
    ringClass: 'ring-amber-500/25',
    barBg: 'bg-amber-500',
  },
  1: {
    accentHex: '#64748B', // Slate
    badgeBg: 'bg-slate-500/12 dark:bg-slate-400/15',
    badgeText: 'text-slate-700 dark:text-slate-300',
    surfaceTint: 'bg-slate-100/80 dark:bg-slate-500/[0.10]',
    activeBorder: 'border-slate-500/55 dark:border-slate-400/55',
    ringClass: 'ring-slate-500/25',
    barBg: 'bg-slate-500',
  },
};

export function getLayerTheme(layer: number): OsiLayerTheme {
  return OSI_LAYER_THEMES[layer] ?? OSI_LAYER_THEMES[7];
}
