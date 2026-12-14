import type { LocalizedText } from '../types/core';

export const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1] as const;
export type BitWeight = (typeof BIT_WEIGHTS)[number];

export type BinaryDropPowerUpKind = 'freeze' | 'autobit' | 'heal';

export interface BinaryDropTarget {
  value: number;
  mode: 'DEC' | 'HEX';
  label: string;
  isIhkClassic?: boolean;
}

export interface BinaryDropPowerUpMeta {
  kind: BinaryDropPowerUpKind;
  shortTag: string;
  title: LocalizedText;
  color: string;
  durationSec: number;
}

export const BINARY_DROP_POWERUPS: Record<BinaryDropPowerUpKind, BinaryDropPowerUpMeta> = {
  freeze: {
    kind: 'freeze',
    shortTag: 'CRYO',
    title: { de: 'Cryo-Zeitlupe (6s)', en: 'Cryo Slow-Mo (6s)' },
    color: '#38BDF8',
    durationSec: 6,
  },
  autobit: {
    kind: 'autobit',
    shortTag: 'AUTO-BIT',
    title: { de: 'Auto-Bit Schmiede!', en: 'Auto-Bit Forge!' },
    color: '#A855F7',
    durationSec: 0,
  },
  heal: {
    kind: 'heal',
    shortTag: '+1 ♥',
    title: { de: 'Schalen-Reparatur (+1 Leben)', en: 'Bowl Repair (+1 Life)' },
    color: '#FB7185',
    durationSec: 0,
  },
};

const IHK_CLASSIC_OCTETS = new Set([
  128, 192, 224, 240, 248, 252, 254, 255, 127, 172, 10, 42, 85, 170,
]);

export function generateBinaryDropTarget(
  level: number,
  rng: () => number = Math.random
): BinaryDropTarget {
  // Level 1: crisp 2-bit sums (fast & intuitive to build with ↑/↓ + Enter)
  const level1Values = [
    3, 5, 6, 9, 10, 12, 17, 18, 20, 24, 33, 34, 36, 40, 48, 65, 66, 68, 72, 80, 96, 129, 130, 132,
    136, 144, 160, 192,
  ];
  // Level 2: 2–3 bit sums + classic IHK subnet octets
  const level2Values = [
    7, 11, 13, 14, 15, 21, 22, 26, 28, 42, 50, 56, 74, 84, 98, 100, 112, 128, 140, 168, 192, 200,
    224, 240,
  ];
  // Level 3+: IHK octets + full 8-bit mastery (1..255)
  const ihkOctets = [42, 85, 100, 127, 128, 170, 172, 192, 224, 240, 248, 252, 254, 255];

  let value: number;
  if (level <= 1) {
    value = level1Values[Math.floor(rng() * level1Values.length)];
  } else if (level === 2) {
    value = level2Values[Math.floor(rng() * level2Values.length)];
  } else if (rng() < 0.42) {
    value = ihkOctets[Math.floor(rng() * ihkOctets.length)];
  } else {
    value = 1 + Math.floor(rng() * 255);
  }

  const useHex = level >= 2 && rng() < 0.4;
  return {
    value,
    mode: useHex ? 'HEX' : 'DEC',
    label: useHex ? `0x${value.toString(16).toUpperCase().padStart(2, '0')}` : String(value),
    isIhkClassic: IHK_CLASSIC_OCTETS.has(value),
  };
}

/**
 * Decomposes an 8-bit integer (0..255) into its active power-of-2 bit weights.
 */
export function decomposeToBits(value: number): BitWeight[] {
  const safe = Math.max(0, Math.min(255, Math.floor(value)));
  return BIT_WEIGHTS.filter((w) => (safe & w) !== 0);
}

/**
 * Formats an 8-bit integer into nibble-grouped binary text (e.g. 42 -> "0010 1010").
 */
export function formatBinary8(value: number): string {
  const safe = Math.max(0, Math.min(255, Math.floor(value)));
  const raw = safe.toString(2).padStart(8, '0');
  return `${raw.slice(0, 4)} ${raw.slice(4)}`;
}

/**
 * Returns the bit weights still needed in the player's bowl to match targetValue.
 */
export function getMissingBitWeights(
  targetValue: number,
  bowlBits: readonly number[]
): BitWeight[] {
  const needed = decomposeToBits(targetValue);
  return needed.filter((w) => {
    const idx = BIT_WEIGHTS.indexOf(w);
    return idx >= 0 && bowlBits[idx] !== 1;
  });
}

/**
 * Steps the Forge Bit Selector index (0 = 128 .. 7 = 1).
 * 'bigger' (ArrowUp) moves toward 128; 'smaller' (ArrowDown) moves toward 1.
 */
export function stepSelectedBitIndex(
  currentIdx: number,
  direction: 'bigger' | 'smaller'
): number {
  const clamped = Math.max(0, Math.min(7, Math.floor(currentIdx)));
  if (direction === 'bigger') {
    return Math.max(0, clamped - 1);
  }
  return Math.min(7, clamped + 1);
}

/**
 * Pure helper to forge (add) or extract (remove) a specific bit slot in the bowl.
 */
export function toggleBitAt(
  bits: readonly number[],
  bitIdx: number
): { nextBits: number[]; added: boolean; weight: BitWeight } {
  const safeIdx = Math.max(0, Math.min(7, Math.floor(bitIdx)));
  const nextBits = [...bits];
  const added = nextBits[safeIdx] !== 1;
  nextBits[safeIdx] = added ? 1 : 0;
  return {
    nextBits,
    added,
    weight: BIT_WEIGHTS[safeIdx],
  };
}

/**
 * Auto-Bit Power-Up helper: forges the largest still-missing bit for the target drop
 * (or strips an extraneous wrong bit if all needed bits are already inside).
 */
export function applyAutoBitForge(
  targetValue: number,
  bits: readonly number[]
): { nextBits: number[]; changedWeight: BitWeight | null; bitIndex: number; added: boolean } {
  const missing = getMissingBitWeights(targetValue, bits);
  if (missing.length > 0) {
    const w = missing[0];
    const idx = BIT_WEIGHTS.indexOf(w);
    const nextBits = [...bits];
    nextBits[idx] = 1;
    return { nextBits, changedWeight: w, bitIndex: idx, added: true };
  }
  // If no missing bits, remove an extraneous bit that doesn't belong to target
  const neededSet = new Set(decomposeToBits(targetValue));
  for (let i = 0; i < BIT_WEIGHTS.length; i++) {
    if (bits[i] === 1 && !neededSet.has(BIT_WEIGHTS[i])) {
      const nextBits = [...bits];
      nextBits[i] = 0;
      return { nextBits, changedWeight: BIT_WEIGHTS[i], bitIndex: i, added: false };
    }
  }
  return { nextBits: [...bits], changedWeight: null, bitIndex: -1, added: false };
}

/**
 * Computes the visual width of the character's overhead forging bowl (52px empty -> 142px full).
 */
export function computeBowlWidth(bowlValue: number, activeBitCount: number): number {
  const valRatio = Math.max(0, Math.min(1, bowlValue / 255));
  const countRatio = Math.max(0, Math.min(1, activeBitCount / 6));
  const blended = valRatio * 0.55 + countRatio * 0.45;
  return Math.round(52 + blended * 90);
}

export interface BinaryDropRank {
  label: LocalizedText;
  multiplier: number;
  isOverdrive: boolean;
  isKing: boolean;
  color: string;
}

export function getBinaryDropRank(combo: number): BinaryDropRank {
  if (combo >= 10) {
    return {
      label: { de: 'BINARY KING ×3', en: 'BINARY KING ×3' },
      multiplier: 3,
      isOverdrive: true,
      isKing: true,
      color: '#FACC15',
    };
  }
  if (combo >= 6) {
    return {
      label: { de: 'HEX OVERDRIVE ×2', en: 'HEX OVERDRIVE ×2' },
      multiplier: 2,
      isOverdrive: true,
      isKing: false,
      color: '#E879F9',
    };
  }
  if (combo >= 3) {
    return {
      label: { de: 'BYTE FORGER ×1.5', en: 'BYTE FORGER ×1.5' },
      multiplier: 1.5,
      isOverdrive: false,
      isKing: false,
      color: '#38BDF8',
    };
  }
  return {
    label: { de: 'BIT RUNNER ×1', en: 'BIT RUNNER ×1' },
    multiplier: 1,
    isOverdrive: false,
    isKing: false,
    color: '#94A3B8',
  };
}
