import type {
  AppView,
  DailyActivityEntry,
  MinigameId,
  MinigameStatRecord,
  TimeOfDaySlot,
} from '../types/core';
import { formatIsoDate } from '../engine/sm2Engine';
import { createEmptyDailyActivity } from './persistence';

export const LEARNING_VIEWS = new Set<AppView>([
  'lessons',
  'calc-lab',
  'project-studio',
  'mistake-vault',
  'cheat-sheets',
  'game-rapid-quiz',
  'game-subnet-blitz',
  'game-osi-port',
  'game-raid-architect',
  'game-incident-terminal',
  'game-flashcard-forge',
  'game-binary-hex',
  'game-exam-simulator',
  'game-weekly-boss',
]);

export function getTimeOfDaySlot(date: Date = new Date()): TimeOfDaySlot {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 22) return 'evening';
  return 'night';
}

export interface DailyActivityDelta {
  studySeconds?: number;
  questionsAnswered?: number;
  questionsCorrect?: number;
  flashcardsReviewed?: number;
  lessonsCompleted?: number;
  gamesPlayed?: number;
  xpEarned?: number;
}

export function applyDailyActivityDelta(
  prevMap: Record<string, DailyActivityEntry>,
  date: Date,
  delta: DailyActivityDelta
): Record<string, DailyActivityEntry> {
  const dateKey = formatIsoDate(date);
  const slot = getTimeOfDaySlot(date);
  const existing = prevMap[dateKey] ?? createEmptyDailyActivity();
  const prevBucket = existing.timeOfDay[slot];

  const studySec = delta.studySeconds ?? 0;
  const qAns = delta.questionsAnswered ?? 0;
  const qCor = delta.questionsCorrect ?? 0;

  const updated: DailyActivityEntry = {
    studySeconds: Math.min(86_400, existing.studySeconds + studySec),
    questionsAnswered: existing.questionsAnswered + qAns,
    questionsCorrect: existing.questionsCorrect + qCor,
    flashcardsReviewed: existing.flashcardsReviewed + (delta.flashcardsReviewed ?? 0),
    lessonsCompleted: existing.lessonsCompleted + (delta.lessonsCompleted ?? 0),
    gamesPlayed: existing.gamesPlayed + (delta.gamesPlayed ?? 0),
    xpEarned: existing.xpEarned + (delta.xpEarned ?? 0),
    timeOfDay: {
      ...existing.timeOfDay,
      [slot]: {
        studySeconds: Math.min(86_400, prevBucket.studySeconds + studySec),
        questionsAnswered: prevBucket.questionsAnswered + qAns,
        questionsCorrect: prevBucket.questionsCorrect + qCor,
      },
    },
  };

  return {
    ...prevMap,
    [dateKey]: updated,
  };
}

export function applyMinigameStatUpdate(
  prevStats: Partial<Record<MinigameId, MinigameStatRecord>>,
  gameId: MinigameId,
  update: {
    attempts: number;
    correct: number;
    score: number;
    durationSec?: number;
    dateStr: string;
  }
): Partial<Record<MinigameId, MinigameStatRecord>> {
  const prev = prevStats[gameId];
  const score = Math.max(0, Math.round(update.score));
  const recentScores = [...(prev?.recentScores ?? []), score].slice(-20);

  return {
    ...prevStats,
    [gameId]: {
      sessions: (prev?.sessions ?? 0) + 1,
      totalAttempts: (prev?.totalAttempts ?? 0) + Math.max(0, update.attempts),
      totalCorrect: (prev?.totalCorrect ?? 0) + Math.max(0, update.correct),
      bestScore: Math.max(prev?.bestScore ?? 0, score),
      lastScore: score,
      totalDurationSec: (prev?.totalDurationSec ?? 0) + Math.max(0, Math.round(update.durationSec ?? 0)),
      lastPlayedDate: update.dateStr,
      recentScores,
    },
  };
}
