import type { LocalizedText, StudyTrack, TaskKindFilter } from '../types/core';
import type { ModuleId, ModuleStat, Question, SM2State } from '../types/curriculum';
import {
  buildInterleavedQueue,
  filterQuestionsByTaskKind,
  filterQuestionsByTrack,
  shuffleArray,
} from './masteryEngine';

export type QuizSelectionMode = 'random' | 'adaptive';

/**
 * Returns a fresh copy of `question` whose options have been Fisher-Yates shuffled,
 * with `correctIndices` and `distractorFeedback` accurately remapped to the new positions.
 */
export function shuffleQuestionOptions(
  question: Question,
  rng: () => number = Math.random
): Question {
  const n = question.options.length;
  if (n <= 1) return question;

  const order = shuffleArray(
    Array.from({ length: n }, (_, i) => i),
    rng
  );

  // oldToNew[oldIdx] = newIdx
  const oldToNew = new Map<number, number>();
  order.forEach((oldIdx, newIdx) => {
    oldToNew.set(oldIdx, newIdx);
  });

  const shuffledOptions = order.map((oldIdx) => question.options[oldIdx]);
  const shuffledCorrectIndices = question.correctIndices
    .map((oldIdx) => oldToNew.get(oldIdx) ?? oldIdx)
    .sort((a, b) => a - b);

  let shuffledFeedback: Record<number, LocalizedText> | undefined;
  if (question.distractorFeedback) {
    shuffledFeedback = {};
    for (const [rawKey, text] of Object.entries(question.distractorFeedback)) {
      const oldIdx = Number(rawKey);
      const newIdx = oldToNew.get(oldIdx);
      if (newIdx !== undefined) {
        shuffledFeedback[newIdx] = text;
      }
    }
  }

  return {
    ...question,
    options: shuffledOptions,
    correctIndices: shuffledCorrectIndices,
    distractorFeedback: shuffledFeedback,
  };
}

/**
 * True Random Anti-Repeat Deck:
 * Draws uniformly at random from unseen questions first; only wraps around to
 * previously seen questions once the entire eligible pool has been exhausted.
 * Shuffles answer options on every single question.
 */
export function buildTrueRandomQueue(
  eligiblePool: Question[],
  count: number,
  recentIds: string[] = [],
  rng: () => number = Math.random
): { queue: Question[]; nextRecentIds: string[] } {
  if (eligiblePool.length === 0 || count <= 0) {
    return { queue: [], nextRecentIds: [] };
  }

  const targetCount = Math.min(count, eligiblePool.length);
  const recentSet = new Set(recentIds);
  const unseen = shuffleArray(
    eligiblePool.filter((q) => !recentSet.has(q.id)),
    rng
  );
  const seen = shuffleArray(
    eligiblePool.filter((q) => recentSet.has(q.id)),
    rng
  );

  const picked: Question[] = [];
  let wrapped = false;

  for (const q of unseen) {
    if (picked.length >= targetCount) break;
    picked.push(q);
  }

  if (picked.length < targetCount) {
    wrapped = true;
    const pickedIds = new Set(picked.map((q) => q.id));
    for (const q of seen) {
      if (picked.length >= targetCount) break;
      if (!pickedIds.has(q.id)) {
        picked.push(q);
        pickedIds.add(q.id);
      }
    }
  }

  const shuffledQueue = shuffleArray(picked, rng).map((q) => shuffleQuestionOptions(q, rng));
  const pickedIdsList = shuffledQueue.map((q) => q.id);
  const nextRecentIds = wrapped
    ? pickedIdsList
    : Array.from(new Set([...recentIds, ...pickedIdsList]));

  return { queue: shuffledQueue, nextRecentIds };
}

/**
 * Unified Rapid Quiz queue builder supporting both True Random (default)
 * and Adaptive Weaknesses Focus mode, with anti-repeat deck memory and per-question option shuffling.
 */
export function buildRapidQuizSessionQueue(params: {
  allQuestions: Question[];
  scope: 'MIXED' | 'MISTAKES' | ModuleId;
  selectionMode: QuizSelectionMode;
  track: StudyTrack;
  taskKind: TaskKindFilter;
  queueSize: number;
  moduleStats: Record<ModuleId, ModuleStat>;
  mistakeVault: string[];
  sm2Cards: Record<string, SM2State>;
  recentIds?: string[];
  rng?: () => number;
}): { queue: Question[]; nextRecentIds: string[] } {
  const {
    allQuestions,
    scope,
    selectionMode,
    track,
    taskKind,
    queueSize,
    moduleStats,
    mistakeVault,
    sm2Cards,
    recentIds = [],
    rng = Math.random,
  } = params;

  const filterWithFallback = (source: Question[]): Question[] => {
    const trackScoped = filterQuestionsByTrack(source, track);
    const bothScoped = filterQuestionsByTaskKind(trackScoped, taskKind);
    if (bothScoped.length > 0) return bothScoped;
    const kindOnly = filterQuestionsByTaskKind(source, taskKind);
    if (kindOnly.length > 0) return kindOnly;
    if (trackScoped.length > 0) return trackScoped;
    return source;
  };

  if (scope === 'MISTAKES') {
    const vaultAll = allQuestions.filter((q) => mistakeVault.includes(q.id));
    const pool = filterWithFallback(vaultAll.length > 0 ? vaultAll : allQuestions);
    return buildTrueRandomQueue(pool, queueSize, recentIds, rng);
  }

  if (scope !== 'MIXED') {
    const modAll = allQuestions.filter((q) => q.moduleId === scope);
    const pool = filterWithFallback(modAll);
    return buildTrueRandomQueue(pool, queueSize, recentIds, rng);
  }

  // MIXED scope: True Random (default) vs Adaptive Weaknesses Focus
  if (selectionMode === 'random') {
    const pool = filterWithFallback(allQuestions);
    return buildTrueRandomQueue(pool, queueSize, recentIds, rng);
  }

  // Adaptive mode: prefer unseen questions if enough remain, then apply option shuffling
  const recentSet = new Set(recentIds);
  const unseenAll = allQuestions.filter((q) => !recentSet.has(q.id));
  const sourcePool = unseenAll.length >= queueSize ? unseenAll : allQuestions;
  const wrapped = unseenAll.length < queueSize;

  const rawQueue = buildInterleavedQueue(
    sourcePool,
    moduleStats,
    mistakeVault,
    sm2Cards,
    queueSize,
    rng,
    track,
    taskKind
  );

  const shuffledQueue = rawQueue.map((q) => shuffleQuestionOptions(q, rng));
  const pickedIds = shuffledQueue.map((q) => q.id);
  const nextRecentIds = wrapped
    ? pickedIds
    : Array.from(new Set([...recentIds, ...pickedIds]));

  return { queue: shuffledQueue, nextRecentIds };
}

export interface PsychometricBiasStats {
  totalSingleChoice: number;
  longestIsCorrectDe: number;
  longestIsCorrectRateDe: number;
  longestIsCorrectEn: number;
  longestIsCorrectRateEn: number;
  extremeLengthGapDe: number;
  extremeLengthGapRateDe: number;
  extremeLengthGapEn: number;
  extremeLengthGapRateEn: number;
}

/**
 * Audits a question bank for the classic "longest answer is correct" test-wiseness bias.
 */
export function computeOptionLengthBiasStats(questions: Question[]): PsychometricBiasStats {
  let totalSingleChoice = 0;
  let longestIsCorrectDe = 0;
  let longestIsCorrectEn = 0;
  let extremeLengthGapDe = 0;
  let extremeLengthGapEn = 0;

  for (const q of questions) {
    if (q.type !== 'single' || q.options.length < 3) continue;
    totalSingleChoice += 1;
    const ci = q.correctIndices[0];
    const lensDe = q.options.map((o) => o.de.trim().length);
    const lensEn = q.options.map((o) => o.en.trim().length);

    const maxDe = Math.max(...lensDe);
    const maxEn = Math.max(...lensEn);
    if (lensDe[ci] === maxDe) longestIsCorrectDe += 1;
    if (lensEn[ci] === maxEn) longestIsCorrectEn += 1;

    const avgWrongDe =
      lensDe.filter((_, idx) => idx !== ci).reduce((a, b) => a + b, 0) / (lensDe.length - 1);
    const avgWrongEn =
      lensEn.filter((_, idx) => idx !== ci).reduce((a, b) => a + b, 0) / (lensEn.length - 1);

    if (lensDe[ci] > avgWrongDe * 1.35) extremeLengthGapDe += 1;
    if (lensEn[ci] > avgWrongEn * 1.35) extremeLengthGapEn += 1;
  }

  return {
    totalSingleChoice,
    longestIsCorrectDe,
    longestIsCorrectRateDe: totalSingleChoice > 0 ? longestIsCorrectDe / totalSingleChoice : 0,
    longestIsCorrectEn,
    longestIsCorrectRateEn: totalSingleChoice > 0 ? longestIsCorrectEn / totalSingleChoice : 0,
    extremeLengthGapDe,
    extremeLengthGapRateDe: totalSingleChoice > 0 ? extremeLengthGapDe / totalSingleChoice : 0,
    extremeLengthGapEn,
    extremeLengthGapRateEn: totalSingleChoice > 0 ? extremeLengthGapEn / totalSingleChoice : 0,
  };
}
