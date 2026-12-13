import type { AccentColor, LocalizedText } from '../types/core';
import type { HardwareTier } from '../types/datacenter';

export const NOC_PALETTE = {
  base: '#F5F8FC',
  surface: '#FFFFFF',
  elevated: '#F1F5FA',
  border: '#E2E8F0',
  borderHover: '#CBD5E1',
  cyan: '#0284C7',
  emerald: '#16A34A',
  amber: '#D97706',
  crimson: '#E11D48',
  violet: '#7C3AED',
  slateMuted: '#64748B',
} as const;

export interface ThemeDefinition {
  id: AccentColor;
  label: LocalizedText;
  vibe: LocalizedText;
  hex: string;
  darkHex: string;
  secondaryHex: string;
  canvasHex: string;
  darkCanvasHex: string;
  surfaceHex: string;
  text: string;
  bg: string;
  border: string;
  softBg: string;
}

export const THEME_LIST: ThemeDefinition[] = [
  {
    id: 'obsidian',
    label: { de: 'Morgenhimmel', en: 'Morning Sky' },
    vibe: { de: 'Klares Ozeanblau & sanftes Mint', en: 'Clear Sky Blue & Soft Mint' },
    hex: '#0284C7',
    darkHex: '#38BDF8',
    secondaryHex: '#34D399',
    canvasHex: '#F4F8FC',
    darkCanvasHex: '#131926',
    surfaceHex: '#FFFFFF',
    text: 'text-sky-600 dark:text-sky-400',
    bg: 'bg-sky-500',
    border: 'border-sky-500/40',
    softBg: 'bg-sky-500/10',
  },
  {
    id: 'emerald',
    label: { de: 'Eukalyptus', en: 'Eucalyptus' },
    vibe: { de: 'Frisches Waldgrün & Salbei', en: 'Fresh Leaf Green & Sage' },
    hex: '#16A34A',
    darkHex: '#4ADE80',
    secondaryHex: '#38BDF8',
    canvasHex: '#F3FAF6',
    darkCanvasHex: '#121D1A',
    surfaceHex: '#FFFFFF',
    text: 'text-emerald-600 dark:text-emerald-400',
    bg: 'bg-emerald-500',
    border: 'border-emerald-500/40',
    softBg: 'bg-emerald-500/10',
  },
  {
    id: 'sakura',
    label: { de: 'Kirschblüte', en: 'Cherry Blossom' },
    vibe: { de: 'Zartes Rosé & warmes Apricot', en: 'Soft Blossom Pink & Apricot' },
    hex: '#DB2777',
    darkHex: '#F472B6',
    secondaryHex: '#FBBF24',
    canvasHex: '#FDF6F9',
    darkCanvasHex: '#1D1521',
    surfaceHex: '#FFFFFF',
    text: 'text-pink-600 dark:text-pink-400',
    bg: 'bg-pink-500',
    border: 'border-pink-400/40',
    softBg: 'bg-pink-500/10',
  },
  {
    id: 'solaris',
    label: { de: 'Honigsonne', en: 'Honey Sun' },
    vibe: { de: 'Warmes Sonnengold & Bernstein', en: 'Warm Honey Gold & Amber' },
    hex: '#D97706',
    darkHex: '#FBBF24',
    secondaryHex: '#FB923C',
    canvasHex: '#FCF9F2',
    darkCanvasHex: '#1D1812',
    surfaceHex: '#FFFFFF',
    text: 'text-amber-600 dark:text-amber-400',
    bg: 'bg-amber-500',
    border: 'border-amber-500/40',
    softBg: 'bg-amber-500/10',
  },
  {
    id: 'nordic',
    label: { de: 'Fjord-Ruhe', en: 'Nordic Fjord' },
    vibe: { de: 'Skandinavisches Blau & Klarheit', en: 'Nordic Calm Blue & Clarity' },
    hex: '#2563EB',
    darkHex: '#60A5FA',
    secondaryHex: '#2DD4BF',
    canvasHex: '#F4F7FC',
    darkCanvasHex: '#131926',
    surfaceHex: '#FFFFFF',
    text: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-500',
    border: 'border-blue-400/40',
    softBg: 'bg-blue-500/10',
  },
  {
    id: 'amethyst',
    label: { de: 'Lavendel', en: 'Lavender' },
    vibe: { de: 'Sanftes Flieder & ruhige Kreativität', en: 'Gentle Lavender & Calm Focus' },
    hex: '#7C3AED',
    darkHex: '#A78BFA',
    secondaryHex: '#F472B6',
    canvasHex: '#F8F6FD',
    darkCanvasHex: '#171525',
    surfaceHex: '#FFFFFF',
    text: 'text-violet-600 dark:text-violet-400',
    bg: 'bg-violet-500',
    border: 'border-violet-400/40',
    softBg: 'bg-violet-500/10',
  },
  {
    id: 'gta6',
    label: { de: 'Koralle & Pfirsich', en: 'Coral & Peach' },
    vibe: { de: 'Sonniger Pfirsich & warmes Korallenrot', en: 'Sunny Peach & Warm Coral' },
    hex: '#EA580C',
    darkHex: '#FB923C',
    secondaryHex: '#FB7185',
    canvasHex: '#FDF7F4',
    darkCanvasHex: '#1D151B',
    surfaceHex: '#FFFFFF',
    text: 'text-orange-600 dark:text-orange-400',
    bg: 'bg-orange-500',
    border: 'border-orange-500/40',
    softBg: 'bg-orange-500/10',
  },
  {
    id: 'crimson',
    label: { de: 'Beeren-Mut', en: 'Berry Cheer' },
    vibe: { de: 'Freundliches Himbeerrot & Rosé', en: 'Friendly Berry Red & Rose' },
    hex: '#E11D48',
    darkHex: '#FB7185',
    secondaryHex: '#FB923C',
    canvasHex: '#FDF5F6',
    darkCanvasHex: '#1D1418',
    surfaceHex: '#FFFFFF',
    text: 'text-rose-600 dark:text-rose-400',
    bg: 'bg-rose-500',
    border: 'border-rose-500/40',
    softBg: 'bg-rose-500/10',
  },
  {
    id: 'cyberpunk',
    label: { de: 'Zitronenfrische', en: 'Citrus Breeze' },
    vibe: { de: 'Sonnengelbe Frische & Himmelblau', en: 'Zesty Lemon & Sky Blue' },
    hex: '#CA8A04',
    darkHex: '#FACC15',
    secondaryHex: '#38BDF8',
    canvasHex: '#FCFAF2',
    darkCanvasHex: '#191A22',
    surfaceHex: '#FFFFFF',
    text: 'text-yellow-700 dark:text-yellow-300',
    bg: 'bg-yellow-500',
    border: 'border-yellow-500/40',
    softBg: 'bg-yellow-500/10',
  },
  {
    id: 'matrix',
    label: { de: 'Matcha-Fokus', en: 'Matcha Focus' },
    vibe: { de: 'Cremiges Matcha & entspanntes Grün', en: 'Creamy Matcha & Calm Green' },
    hex: '#4D7C0F',
    darkHex: '#A3E635',
    secondaryHex: '#34D399',
    canvasHex: '#F5FAF4',
    darkCanvasHex: '#141C16',
    surfaceHex: '#FFFFFF',
    text: 'text-lime-700 dark:text-lime-400',
    bg: 'bg-lime-600',
    border: 'border-lime-500/40',
    softBg: 'bg-lime-500/10',
  },
  {
    id: 'neon',
    label: { de: 'Lagune', en: 'Lagoon' },
    vibe: { de: 'Klares Türkis & sanftes Flieder', en: 'Clear Lagoon Teal & Lilac' },
    hex: '#0D9488',
    darkHex: '#2DD4BF',
    secondaryHex: '#A78BFA',
    canvasHex: '#F3FAFA',
    darkCanvasHex: '#111D21',
    surfaceHex: '#FFFFFF',
    text: 'text-teal-600 dark:text-teal-400',
    bg: 'bg-teal-500',
    border: 'border-teal-400/40',
    softBg: 'bg-teal-500/10',
  },
  {
    id: 'stealth',
    label: { de: 'Stein & Papier', en: 'Stone & Paper' },
    vibe: { de: 'Minimalistisches Schiefer & Warmweiß', en: 'Minimal Slate & Warm Paper' },
    hex: '#334155',
    darkHex: '#CBD5E1',
    secondaryHex: '#94A3B8',
    canvasHex: '#F7F7F6',
    darkCanvasHex: '#17181D',
    surfaceHex: '#FFFFFF',
    text: 'text-slate-700 dark:text-slate-200',
    bg: 'bg-slate-600',
    border: 'border-slate-400/40',
    softBg: 'bg-slate-500/10',
  },
];

export const ACCENT_TOKENS: Record<AccentColor, ThemeDefinition> = THEME_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<AccentColor, ThemeDefinition>
);

export function normalizeThemeId(raw: unknown): AccentColor {
  if (typeof raw !== 'string') return 'obsidian';
  if (raw === 'cyan') return 'obsidian';
  if (raw === 'amber') return 'solaris';
  if (raw === 'violet') return 'amethyst';
  if (raw in ACCENT_TOKENS) return raw as AccentColor;
  return 'obsidian';
}

export const TIER_COLORS: Record<HardwareTier, { label: { de: string; en: string }; color: string }> = {
  1: { label: { de: 'Tier 1 · Home Lab', en: 'Tier 1 · Home Lab' }, color: 'text-slate-600 dark:text-slate-300' },
  2: { label: { de: 'Tier 2 · KMU-Rack', en: 'Tier 2 · SMB Rack' }, color: 'text-sky-600 dark:text-cyan-400' },
  3: { label: { de: 'Tier 3 · Enterprise', en: 'Tier 3 · Enterprise' }, color: 'text-emerald-600 dark:text-emerald-400' },
  4: { label: { de: 'Tier 4 · Hyperscale', en: 'Tier 4 · Hyperscale' }, color: 'text-amber-600 dark:text-amber-400' },
};
