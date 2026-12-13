import type { SM2Quality, SM2State } from '../types/curriculum';

export const LEECH_LAPSE_THRESHOLD = 4;

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseLocalIsoDate(iso: string): Date | null {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
  if (Number.isNaN(dt.getTime())) return null;
  return dt;
}

export function daysBetweenIsoDates(dateA: string, dateB: string): number {
  const a = parseLocalIsoDate(dateA);
  const b = parseLocalIsoDate(dateB);
  if (!a || !b) return 0;
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}

export function addDaysToDate(baseDate: Date, days: number): string {
  const next = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + days, 12, 0, 0);
  return formatIsoDate(next);
}

export function createInitialSm2State(id: string, today: Date = new Date()): SM2State {
  return {
    id,
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    lapses: 0,
    requeueInSession: false,
    nextReviewDate: formatIsoDate(today),
  };
}

/**
 * SuperMemo-2 v2 Spaced Repetition Algorithm
 * quality: 0 = Again (intra-session relearning + lapse++), 3 = Hard, 4 = Good, 5 = Easy
 */
export function calculateNextSm2(
  prev: SM2State,
  quality: SM2Quality,
  today: Date = new Date()
): SM2State {
  let { easeFactor, interval, repetitions } = prev;
  let lapses = prev.lapses ?? 0;
  let requeueInSession = false;

  if (quality < 3) {
    repetitions = 0;
    lapses += 1;
    interval = 0; // Due immediately for intra-session relearning
    requeueInSession = true;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
  } else {
    if (repetitions === 0) {
      interval = quality === 5 ? 4 : 1;
    } else if (repetitions === 1) {
      interval = quality === 5 ? 10 : quality === 4 ? 6 : 3;
    } else {
      const modifier = quality === 3 ? 0.8 : quality === 5 ? 1.3 : 1.0;
      interval = Math.max(1, Math.round(interval * easeFactor * modifier));
    }
    repetitions += 1;
    const delta = 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02);
    easeFactor = Math.max(1.3, Number((easeFactor + delta).toFixed(2)));
  }

  return {
    ...prev,
    easeFactor,
    interval,
    repetitions,
    lapses,
    requeueInSession,
    lastReviewedDate: formatIsoDate(today),
    nextReviewDate: addDaysToDate(today, interval),
  };
}

export function isLeechCard(card: SM2State): boolean {
  return (card.lapses ?? 0) >= LEECH_LAPSE_THRESHOLD;
}

export function previewSm2Intervals(
  card: SM2State,
  today: Date = new Date()
): Record<SM2Quality, number> {
  return {
    0: calculateNextSm2(card, 0, today).interval,
    3: calculateNextSm2(card, 3, today).interval,
    4: calculateNextSm2(card, 4, today).interval,
    5: calculateNextSm2(card, 5, today).interval,
  };
}

export function isCardDue(card: SM2State, today: Date = new Date()): boolean {
  const todayStr = formatIsoDate(today);
  return card.nextReviewDate <= todayStr;
}
