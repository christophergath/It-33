import {
  FIREWALL_SCENARIOS,
  NUTZWERT_EXAM_SCENARIOS,
  SQL_CASE_TASKS,
  VLSM_SCENARIOS,
} from '../data/caseStudies';
import { buildExamQuestionPool } from './examGrader';
import type { Question } from '../types/curriculum';
import type { ExamPreset } from '../types/games';

export interface ExamPresetRecentMemory {
  choiceIds: string[];
  numericIds: string[];
  shortTextIds: string[];
  caseIds: string[];
}

export type ExamAntiRepeatStore = Partial<Record<ExamPreset['id'], ExamPresetRecentMemory>>;

export interface PresetPoolFreshnessStats {
  choiceTotal: number;
  choiceUnseen: number;
  choiceSeen: number;
  numericPoolSize: number;
  shortTextPoolSize: number;
  caseVariantCount: number;
  hasHistory: boolean;
}

const STORAGE_KEY = 'it33_exam_anti_repeat_v1';

export function createEmptyRecentMemory(): ExamPresetRecentMemory {
  return {
    choiceIds: [],
    numericIds: [],
    shortTextIds: [],
    caseIds: [],
  };
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Picks `count` items from `pool`, strongly prioritizing items not present in `recentIds`.
 * When the unseen pool is exhausted, it draws remaining needed items from shuffled seen items
 * and wraps the memory cleanly so the next exam avoids what was just drawn.
 */
export function pickWithAntiRepeat<T>(
  pool: readonly T[],
  count: number,
  recentIds: readonly string[],
  getId: (item: T) => string,
  rng: () => number = Math.random
): { picked: T[]; nextRecentIds: string[] } {
  if (count <= 0 || pool.length === 0) {
    return { picked: [], nextRecentIds: [...recentIds] };
  }

  const recentSet = new Set(recentIds);
  const unseen = shuffleWithRng(
    pool.filter((item) => !recentSet.has(getId(item))),
    rng
  );
  const seen = shuffleWithRng(
    pool.filter((item) => recentSet.has(getId(item))),
    rng
  );

  const picked: T[] = [];
  const pickedIds = new Set<string>();

  for (const item of unseen) {
    if (picked.length >= count) break;
    const id = getId(item);
    if (!pickedIds.has(id)) {
      picked.push(item);
      pickedIds.add(id);
    }
  }

  const wrapped = picked.length < count;
  if (wrapped) {
    for (const item of seen) {
      if (picked.length >= count) break;
      const id = getId(item);
      if (!pickedIds.has(id)) {
        picked.push(item);
        pickedIds.add(id);
      }
    }
  }

  const justPickedList = picked.map(getId);
  if (wrapped) {
    return { picked, nextRecentIds: justPickedList };
  }

  const combined = Array.from(new Set([...recentIds, ...justPickedList]));
  const nextRecentIds = combined.length >= pool.length ? justPickedList : combined;
  return { picked, nextRecentIds };
}

function mergeCategoryMemory(
  prev: readonly string[] | undefined,
  used: readonly string[],
  poolSize: number
): string[] {
  if (used.length === 0) return prev ? [...prev] : [];
  const merged = Array.from(new Set([...(prev ?? []), ...used]));
  if (poolSize > 0 && merged.length >= poolSize) {
    return Array.from(new Set(used));
  }
  return merged;
}

export const PRESET_POOL_SIZES: Record<
  ExamPreset['id'],
  { numeric: number; shortText: number; cases: number }
> = {
  ap1: {
    numeric: 7,
    shortText: 8,
    cases: NUTZWERT_EXAM_SCENARIOS.length,
  },
  ap2_part1: {
    numeric: 8,
    shortText: 8,
    cases: VLSM_SCENARIOS.length,
  },
  ap2_part2: {
    numeric: 4,
    shortText: 8,
    cases: FIREWALL_SCENARIOS.length + SQL_CASE_TASKS.length,
  },
  ap2_wiso: {
    numeric: 5,
    shortText: 9,
    cases: 0,
  },
  ap2_sys: {
    numeric: 6,
    shortText: 10,
    cases: VLSM_SCENARIOS.length + FIREWALL_SCENARIOS.length + SQL_CASE_TASKS.length,
  },
  quick: {
    numeric: 6,
    shortText: 5,
    cases: 0,
  },
};

export function mergePresetRecentMemory(
  prev: ExamPresetRecentMemory | undefined,
  used: ExamPresetRecentMemory,
  choicePoolSize: number,
  presetId: ExamPreset['id']
): ExamPresetRecentMemory {
  const sizes = PRESET_POOL_SIZES[presetId];
  return {
    choiceIds: mergeCategoryMemory(prev?.choiceIds, used.choiceIds, choicePoolSize),
    numericIds: mergeCategoryMemory(prev?.numericIds, used.numericIds, sizes.numeric),
    shortTextIds: mergeCategoryMemory(prev?.shortTextIds, used.shortTextIds, sizes.shortText),
    caseIds: mergeCategoryMemory(prev?.caseIds, used.caseIds, Math.max(1, sizes.cases)),
  };
}

export function loadExamAntiRepeatStore(): ExamAntiRepeatStore {
  if (typeof window === 'undefined' || !window.localStorage) {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as ExamAntiRepeatStore;
  } catch {
    return {};
  }
}

export function saveExamAntiRepeatStore(store: ExamAntiRepeatStore): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function recordExamAntiRepeatUsage(
  store: ExamAntiRepeatStore,
  presetId: ExamPreset['id'],
  used: ExamPresetRecentMemory,
  choicePoolSize: number
): ExamAntiRepeatStore {
  const next: ExamAntiRepeatStore = {
    ...store,
    [presetId]: mergePresetRecentMemory(store[presetId], used, choicePoolSize, presetId),
  };
  saveExamAntiRepeatStore(next);
  return next;
}

export function resetPresetAntiRepeat(
  store: ExamAntiRepeatStore,
  presetId: ExamPreset['id']
): ExamAntiRepeatStore {
  const next: ExamAntiRepeatStore = { ...store };
  delete next[presetId];
  saveExamAntiRepeatStore(next);
  return next;
}

export function getPresetPoolFreshnessStats(
  preset: ExamPreset,
  allQuestions: Question[],
  recent?: ExamPresetRecentMemory
): PresetPoolFreshnessStats {
  const choicePool = buildExamQuestionPool(allQuestions, preset);
  const validChoiceIds = new Set(choicePool.map((q) => q.id));
  const seenCount = (recent?.choiceIds ?? []).filter((id) => validChoiceIds.has(id)).length;
  const choiceTotal = choicePool.length;
  const choiceUnseen = Math.max(0, choiceTotal - seenCount);
  const sizes = PRESET_POOL_SIZES[preset.id];
  const hasHistory =
    seenCount > 0 ||
    (recent?.numericIds?.length ?? 0) > 0 ||
    (recent?.shortTextIds?.length ?? 0) > 0 ||
    (recent?.caseIds?.length ?? 0) > 0;

  return {
    choiceTotal,
    choiceUnseen,
    choiceSeen: seenCount,
    numericPoolSize: sizes.numeric,
    shortTextPoolSize: sizes.shortText,
    caseVariantCount: sizes.cases,
    hasHistory,
  };
}
