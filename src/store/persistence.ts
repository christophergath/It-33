import type {
  ArcadeGameId,
  ArcadeGameRecord,
  ArcadeState,
  ConceptStat,
  DailyActivityEntry,
  DailyMission,
  ExamAttemptRecord,
  ExamSectionId,
  LearningTelemetry,
  MinigameId,
  MinigameStatRecord,
  OsiClickerSaveState,
  PersistedState,
  ProjectPlanDraft,
  TimeOfDaySlot,
  WeeklyBossRecord,
} from '../types/core';
import type { ModuleId, ModuleStat, SM2State } from '../types/curriculum';
import { ALL_MODULE_IDS } from '../engine/masteryEngine';
import { ALL_ARCADE_GAME_IDS, createDefaultOsiClickerState } from '../engine/arcadeCatalog';
import {
  VALID_OSI_ACHIEVEMENT_IDS,
  VALID_OSI_PRESTIGE_NODE_IDS,
  VALID_OSI_UPGRADE_IDS,
} from '../engine/osiClickerEngine';
import { CORE_FLASHCARDS } from '../data/allQuestions';
import { createInitialSm2State, daysBetweenIsoDates, formatIsoDate } from '../engine/sm2Engine';
import { computeRackStats } from '../config/hardwareCatalog';
import { normalizeThemeId } from '../config/theme';
import { normalizeLofiStationId } from '../engine/audioEngine';
import { sanitizeDisplayName } from '../engine/greetingEngine';
import { computeDeterministicHashHex } from '../engine/classroomLabEngines';

export const STORAGE_KEY = 'sysadmin_command_v2';
export const CURRENT_SCHEMA_VERSION = 6;
export const MAX_IMPORT_JSON_BYTES = 512 * 1024; // 512 KB safety cap

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_PROJECT_DOMAINS = new Set<ProjectPlanDraft['domain']>([
  'network',
  'virtualization',
  'security',
  'storage',
  'automation',
  'workplace',
]);
const ALLOWED_EXAM_SECTIONS = new Set<ExamSectionId>([
  'ap1',
  'ap2_part1',
  'ap2_part2',
  'ap2_wiso',
  'ap2_project',
]);
const ALLOWED_MINIGAME_IDS = new Set<MinigameId>([
  'rapid-quiz',
  'subnet-blitz',
  'osi-port',
  'raid-architect',
  'incident-terminal',
  'binary-hex',
  'flashcard-forge',
  'weekly-boss',
]);
const TIME_OF_DAY_SLOTS: TimeOfDaySlot[] = ['morning', 'afternoon', 'evening', 'night'];

export function createEmptyDailyActivity(): DailyActivityEntry {
  return {
    studySeconds: 0,
    questionsAnswered: 0,
    questionsCorrect: 0,
    flashcardsReviewed: 0,
    lessonsCompleted: 0,
    gamesPlayed: 0,
    xpEarned: 0,
    timeOfDay: {
      morning: { studySeconds: 0, questionsAnswered: 0, questionsCorrect: 0 },
      afternoon: { studySeconds: 0, questionsAnswered: 0, questionsCorrect: 0 },
      evening: { studySeconds: 0, questionsAnswered: 0, questionsCorrect: 0 },
      night: { studySeconds: 0, questionsAnswered: 0, questionsCorrect: 0 },
    },
  };
}

export function createDefaultLearningTelemetry(): LearningTelemetry {
  return {
    mistakesAdded: 0,
    mistakesResolved: 0,
    highConfidenceCorrect: 0,
    highConfidenceWrong: 0,
    lowConfidenceCorrect: 0,
    lowConfidenceWrong: 0,
  };
}

export function createDefaultArcadeState(): ArcadeState {
  return {
    records: {},
    osiClicker: createDefaultOsiClickerState(),
    totalXpEarned: 0,
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function clampInt(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function clampFloat(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function sanitizeIsoDate(value: unknown, fallback: string): string {
  if (typeof value !== 'string' || !ISO_DATE_RE.test(value)) return fallback;
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return value;
}

function sanitizeNumberMap(
  raw: unknown,
  min: number,
  max: number,
  maxEntries = 1000
): Record<string, number> {
  const out: Record<string, number> = Object.create(null);
  if (!isPlainRecord(raw)) return {};
  let count = 0;
  for (const [k, v] of Object.entries(raw)) {
    if (count >= maxEntries) break;
    if (FORBIDDEN_KEYS.has(k) || k.length > 80) continue;
    const n = Number(v);
    if (!Number.isFinite(n)) continue;
    out[k] = Math.min(max, Math.max(min, Math.round(n)));
    count += 1;
  }
  return { ...out };
}

function sanitizeStringArray(raw: unknown, maxLen = 500, maxItemLen = 80): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (out.length >= maxLen) break;
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed || trimmed.length > maxItemLen || FORBIDDEN_KEYS.has(trimmed) || seen.has(trimmed)) {
      continue;
    }
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out;
}

function sanitizeInstalledSlots(raw: unknown, fallback: Record<number, string>): Record<number, string> {
  if (!isPlainRecord(raw)) return { ...fallback };
  const out: Record<number, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (FORBIDDEN_KEYS.has(k)) continue;
    const slot = Number(k);
    if (!Number.isInteger(slot) || slot < 1 || slot > 42) continue;
    if (typeof v !== 'string' || !v.trim() || v.length > 64) continue;
    out[slot] = v.trim();
  }
  return out;
}

function sanitizeSm2Cards(
  raw: unknown,
  defaults: Record<string, SM2State>,
  todayStr: string
): Record<string, SM2State> {
  const out: Record<string, SM2State> = { ...defaults };
  if (!isPlainRecord(raw)) return out;
  let count = 0;
  for (const [k, v] of Object.entries(raw)) {
    if (count >= 1000) break;
    if (FORBIDDEN_KEYS.has(k) || k.length > 80 || !isPlainRecord(v)) continue;
    // Drop retired built-in core cards cleanly while keeping user-created custom cards
    if (k.startsWith('fc_core_') && !(k in defaults) && !isPlainRecord(v.customFront)) {
      continue;
    }
    const card: SM2State = {
      id: typeof v.id === 'string' && v.id.length <= 80 ? v.id : k,
      easeFactor: clampFloat(v.easeFactor, 2.5, 1.3, 5.0),
      interval: clampInt(v.interval, 0, 0, 3650),
      repetitions: clampInt(v.repetitions, 0, 0, 10000),
      lapses: clampInt(v.lapses, 0, 0, 10000),
      requeueInSession: Boolean(v.requeueInSession),
      lastReviewedDate: typeof v.lastReviewedDate === 'string' ? sanitizeIsoDate(v.lastReviewedDate, todayStr) : undefined,
      nextReviewDate: sanitizeIsoDate(v.nextReviewDate, todayStr),
    };
    if (isPlainRecord(v.customFront) && typeof v.customFront.de === 'string' && typeof v.customFront.en === 'string') {
      card.customFront = { de: v.customFront.de.slice(0, 400), en: v.customFront.en.slice(0, 400) };
    }
    if (isPlainRecord(v.customBack) && typeof v.customBack.de === 'string' && typeof v.customBack.en === 'string') {
      card.customBack = { de: v.customBack.de.slice(0, 800), en: v.customBack.en.slice(0, 800) };
    }
    if (isPlainRecord(v.customTip) && typeof v.customTip.de === 'string' && typeof v.customTip.en === 'string') {
      card.customTip = { de: v.customTip.de.slice(0, 400), en: v.customTip.en.slice(0, 400) };
    }
    if (typeof v.moduleId === 'string' && (ALL_MODULE_IDS as readonly string[]).includes(v.moduleId)) {
      card.moduleId = v.moduleId as ModuleId;
    }
    if (v.examPart === 'AP1' || v.examPart === 'AP2' || v.examPart === 'AP1/AP2') {
      card.examPart = v.examPart;
    }
    out[k] = card;
    count += 1;
  }
  return out;
}

export function createDefaultProjectPlan(): ProjectPlanDraft {
  return {
    title: '',
    companyContext: '',
    domain: 'network',
    hours: {
      analyse: 5,
      planung: 8,
      realisierung: 16,
      test: 5,
      doku: 6,
    },
    checklist: {
      istAnalyse: false,
      sollKonzept: false,
      alternativen: false,
      nutzwertanalyse: false,
      wirtschaftlichkeit: false,
      datenschutzSecurity: false,
      testprotokoll: false,
      uebergabeDoku: false,
    },
  };
}

export function createDailyMissions(dateStr: string): DailyMission[] {
  return [
    {
      id: `dm_q_${dateStr}`,
      type: 'answer_questions',
      title: {
        de: '5 FISI-Fragen korrekt beantworten',
        en: 'Answer 5 FISI questions correctly',
      },
      target: 5,
      progress: 0,
      claimed: false,
      rewardCredits: 120,
      rewardXp: 150,
    },
    {
      id: `dm_sub_${dateStr}`,
      type: 'solve_subnet',
      title: {
        de: '2 Subnetting-Aufgaben lösen',
        en: 'Solve 2 Subnetting Studio problems',
      },
      target: 2,
      progress: 0,
      claimed: false,
      rewardCredits: 140,
      rewardXp: 180,
    },
    {
      id: `dm_inc_${dateStr}`,
      type: 'solve_incident',
      title: {
        de: '1 Störungsticket im Incident Terminal lösen',
        en: 'Resolve 1 outage ticket in Incident Terminal',
      },
      target: 1,
      progress: 0,
      claimed: false,
      rewardCredits: 160,
      rewardXp: 200,
    },
  ];
}

export function createDefaultState(today: Date = new Date()): PersistedState {
  const todayStr = formatIsoDate(today);

  const moduleStats = {} as Record<ModuleId, ModuleStat>;
  for (const id of ALL_MODULE_IDS) {
    moduleStats[id] = {
      answered: 0,
      correct: 0,
      avgResponseTimeMs: 0,
      answeredQuestionIds: [],
    };
  }

  const sm2Cards: Record<string, SM2State> = {};
  for (const fc of CORE_FLASHCARDS) {
    sm2Cards[fc.id] = createInitialSm2State(fc.id, today);
  }

  // Default exam date 90 days ahead for helpful countdown visualization
  const defaultExam = new Date(today.getTime());
  defaultExam.setDate(defaultExam.getDate() + 90);

  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    profile: {
      displayName: '',
      xp: 0,
      level: 1,
      credits: 320,
      streakDays: 1,
      lastActiveDate: todayStr,
      totalQuestionsAnswered: 0,
      totalCorrect: 0,
      totalStudyMinutes: 0,
      examTargetDate: formatIsoDate(defaultExam),
      streakFreezesUsed: 0,
      bestCombo: 0,
      examsCompleted: 0,
      incidentsSolved: 0,
      subnetsSolved: 0,
      binaryBestScore: 0,
      perfectOsiRounds: 0,
    },
    sm2Cards,
    moduleStats,
    mistakeVault: [],
    mistakeConsecutiveHits: {},
    datacenter: {
      ownedItems: ['hw_patch_panel'],
      installedSlots: { 24: 'hw_patch_panel' },
    },
    dailyMissions: {
      date: todayStr,
      missions: createDailyMissions(todayStr),
    },
    unlockedAchievements: [],
    activityHeatmap: {},
    settings: {
      language: 'de',
      studyTrack: 'ALL',
      masterVolume: 0.7,
      musicVolume: 0.45,
      sfxVolume: 0.75,
      musicEnabled: false,
      sfxEnabled: true,
      lofiStation: 'midnight-rhodes',
      keyboardShortcuts: true,
      accentColor: 'obsidian',
      colorMode: 'light',
    },
    completedLessons: {},
    caseStudyScores: {},
    projectPlan: createDefaultProjectPlan(),
    fachgespraechRatings: {},
    examSectionScores: {},
    lessonBookmarks: [],
    readerFontSize: 'normal',
    conceptStats: {},
    weeklyBossCleared: {},
    lessonNotes: {},
    lessonObjectivesChecked: {},
    lessonInlineSolved: {},
    dailyActivity: {},
    examHistory: [],
    minigameStats: {},
    learningTelemetry: createDefaultLearningTelemetry(),
    arcade: createDefaultArcadeState(),
  };
}

function daysBetween(dateA: string, dateB: string): number {
  return daysBetweenIsoDates(dateA, dateB);
}

export function normalizeLoadedState(raw: unknown, today: Date = new Date()): PersistedState {
  const fallback = createDefaultState(today);
  if (!isPlainRecord(raw)) return fallback;
  const candidate = raw as Partial<PersistedState>;

  const todayStr = formatIsoDate(today);
  const mergedModuleStats = { ...fallback.moduleStats };
  if (isPlainRecord(candidate.moduleStats)) {
    for (const id of ALL_MODULE_IDS) {
      const modRaw = (candidate.moduleStats as Record<string, unknown>)[id];
      if (isPlainRecord(modRaw)) {
        const answered = clampInt(modRaw.answered, 0, 0, 1_000_000);
        const correct = clampInt(modRaw.correct, 0, 0, answered);
        mergedModuleStats[id] = {
          answered,
          correct,
          avgResponseTimeMs: clampInt(modRaw.avgResponseTimeMs, 0, 0, 600_000),
          answeredQuestionIds: sanitizeStringArray(modRaw.answeredQuestionIds, 500, 80),
        };
      }
    }
  }

  const rawProfile: Record<string, unknown> = isPlainRecord(candidate.profile) ? candidate.profile : {};
  const totalQuestionsAnswered = clampInt(rawProfile.totalQuestionsAnswered, fallback.profile.totalQuestionsAnswered, 0, 10_000_000);
  const examTargetDateFallback = fallback.profile.examTargetDate ?? todayStr;
  const mergedProfile = {
    displayName: typeof rawProfile.displayName === 'string' ? sanitizeDisplayName(rawProfile.displayName) : '',
    xp: clampInt(rawProfile.xp, fallback.profile.xp, 0, 100_000_000),
    level: clampInt(rawProfile.level, fallback.profile.level, 1, 999),
    credits: clampInt(rawProfile.credits, fallback.profile.credits, 0, 100_000_000),
    streakDays: clampInt(rawProfile.streakDays, fallback.profile.streakDays, 0, 10_000),
    lastActiveDate: sanitizeIsoDate(rawProfile.lastActiveDate, fallback.profile.lastActiveDate),
    totalQuestionsAnswered,
    totalCorrect: clampInt(rawProfile.totalCorrect, fallback.profile.totalCorrect, 0, totalQuestionsAnswered),
    totalStudyMinutes: clampInt(rawProfile.totalStudyMinutes, fallback.profile.totalStudyMinutes, 0, 10_000_000),
    examTargetDate:
      rawProfile.examTargetDate === null
        ? null
        : sanitizeIsoDate(rawProfile.examTargetDate, examTargetDateFallback),
    streakFreezesUsed: clampInt(rawProfile.streakFreezesUsed, fallback.profile.streakFreezesUsed, 0, 10_000),
    bestCombo: clampInt(rawProfile.bestCombo, fallback.profile.bestCombo, 0, 10_000),
    examsCompleted: clampInt(rawProfile.examsCompleted, fallback.profile.examsCompleted, 0, 100_000),
    incidentsSolved: clampInt(rawProfile.incidentsSolved, fallback.profile.incidentsSolved, 0, 100_000),
    subnetsSolved: clampInt(rawProfile.subnetsSolved, fallback.profile.subnetsSolved, 0, 100_000),
    binaryBestScore: clampInt(rawProfile.binaryBestScore, fallback.profile.binaryBestScore, 0, 1_000_000),
    perfectOsiRounds: clampInt(rawProfile.perfectOsiRounds, fallback.profile.perfectOsiRounds, 0, 100_000),
  };

  const mergedDatacenter = {
    ownedItems: Array.isArray(candidate.datacenter?.ownedItems)
      ? sanitizeStringArray(candidate.datacenter.ownedItems, 100, 64)
      : fallback.datacenter.ownedItems,
    installedSlots: sanitizeInstalledSlots(
      candidate.datacenter?.installedSlots,
      fallback.datacenter.installedSlots
    ),
  };

  // Update streak with UPS Streak Freeze protection
  const gap = daysBetween(mergedProfile.lastActiveDate, todayStr);
  if (gap === 1) {
    mergedProfile.streakDays += 1;
    mergedProfile.lastActiveDate = todayStr;
  } else if (gap > 1) {
    const rackStats = computeRackStats(mergedDatacenter.installedSlots);
    const missedDays = gap - 1;
    if (missedDays <= rackStats.streakFreezeCapacity) {
      mergedProfile.streakFreezesUsed += missedDays;
      mergedProfile.lastActiveDate = todayStr;
    } else {
      mergedProfile.streakDays = 1;
      mergedProfile.lastActiveDate = todayStr;
    }
  }

  const mergedMissions =
    candidate.dailyMissions?.date === todayStr && Array.isArray(candidate.dailyMissions.missions)
      ? {
          date: todayStr,
          missions: candidate.dailyMissions.missions.slice(0, 10).map((m, idx) => {
            const def = createDailyMissions(todayStr)[idx] ?? createDailyMissions(todayStr)[0];
            if (!isPlainRecord(m)) return def;
            const target = clampInt(m.target, def.target, 1, 100);
            return {
              ...def,
              progress: clampInt(m.progress, 0, 0, target),
              claimed: Boolean(m.claimed),
            };
          }),
        }
      : { date: todayStr, missions: createDailyMissions(todayStr) };

  const mergedSm2 = sanitizeSm2Cards(candidate.sm2Cards, fallback.sm2Cards, todayStr);

  const rawSettings: Record<string, unknown> = isPlainRecord(candidate.settings) ? candidate.settings : {};
  const studyTrack =
    rawSettings.studyTrack === 'AP1'
      ? ('AP1' as const)
      : rawSettings.studyTrack === 'AP2'
        ? ('AP2' as const)
        : ('ALL' as const);
  const mergedSettings = {
    language: rawSettings.language === 'en' ? ('en' as const) : ('de' as const),
    studyTrack,
    masterVolume: clampFloat(rawSettings.masterVolume, fallback.settings.masterVolume, 0, 1),
    musicVolume: clampFloat(rawSettings.musicVolume, fallback.settings.musicVolume, 0, 1),
    sfxVolume: clampFloat(rawSettings.sfxVolume, fallback.settings.sfxVolume, 0, 1),
    musicEnabled:
      typeof rawSettings.musicEnabled === 'boolean'
        ? rawSettings.musicEnabled
        : fallback.settings.musicEnabled,
    sfxEnabled:
      typeof rawSettings.sfxEnabled === 'boolean'
        ? rawSettings.sfxEnabled
        : fallback.settings.sfxEnabled,
    lofiStation: normalizeLofiStationId(rawSettings.lofiStation),
    keyboardShortcuts:
      typeof rawSettings.keyboardShortcuts === 'boolean'
        ? rawSettings.keyboardShortcuts
        : fallback.settings.keyboardShortcuts,
    accentColor: normalizeThemeId(rawSettings.accentColor),
    colorMode: rawSettings.colorMode === 'dark' ? ('dark' as const) : ('light' as const),
  };

  const completedLessons: PersistedState['completedLessons'] = {};
  if (isPlainRecord(candidate.completedLessons)) {
    for (const [k, v] of Object.entries(candidate.completedLessons)) {
      if (FORBIDDEN_KEYS.has(k) || k.length > 80 || !isPlainRecord(v)) continue;
      const maxCheckScore = clampInt(v.maxCheckScore, 1, 1, 100);
      completedLessons[k] = {
        completed: Boolean(v.completed ?? true),
        bestCheckScore: clampInt(v.bestCheckScore, 0, 0, maxCheckScore),
        maxCheckScore,
        completedAt: sanitizeIsoDate(v.completedAt, todayStr),
      };
    }
  }

  const caseStudyScores: PersistedState['caseStudyScores'] = {};
  if (isPlainRecord(candidate.caseStudyScores)) {
    for (const [k, v] of Object.entries(candidate.caseStudyScores)) {
      if (FORBIDDEN_KEYS.has(k) || k.length > 80 || !isPlainRecord(v)) continue;
      const maxPoints = clampInt(v.maxPoints, 1, 1, 1000);
      caseStudyScores[k] = {
        bestPoints: clampInt(v.bestPoints, 0, 0, maxPoints),
        maxPoints,
        attempts: clampInt(v.attempts, 1, 0, 100_000),
        lastPlayedDate: sanitizeIsoDate(v.lastPlayedDate, todayStr),
      };
    }
  }

  const fachgespraechRatings: PersistedState['fachgespraechRatings'] = {};
  if (isPlainRecord(candidate.fachgespraechRatings)) {
    for (const [k, v] of Object.entries(candidate.fachgespraechRatings)) {
      if (FORBIDDEN_KEYS.has(k) || k.length > 80) continue;
      if (v === 'solid' || v === 'review' || v === 'gap') {
        fachgespraechRatings[k] = v;
      }
    }
  }

  const examSectionScores: PersistedState['examSectionScores'] = {};
  if (isPlainRecord(candidate.examSectionScores)) {
    for (const [k, v] of Object.entries(candidate.examSectionScores)) {
      if (!ALLOWED_EXAM_SECTIONS.has(k as ExamSectionId)) continue;
      const n = Number(v);
      if (Number.isFinite(n)) {
        examSectionScores[k as ExamSectionId] = Math.min(100, Math.max(0, Math.round(n)));
      }
    }
  }

  const rawPlan: Record<string, unknown> | null = isPlainRecord(candidate.projectPlan)
    ? candidate.projectPlan
    : null;
  const rawHours: Record<string, unknown> = rawPlan && isPlainRecord(rawPlan.hours) ? rawPlan.hours : {};
  const rawChecklist: Record<string, unknown> =
    rawPlan && isPlainRecord(rawPlan.checklist) ? rawPlan.checklist : {};
  const sanitizedChecklist: Record<string, boolean> = { ...fallback.projectPlan.checklist };
  for (const [k, v] of Object.entries(rawChecklist)) {
    if (FORBIDDEN_KEYS.has(k) || k.length > 64) continue;
    sanitizedChecklist[k] = Boolean(v);
  }

  const mergedProjectPlan: ProjectPlanDraft = rawPlan
    ? {
        title: typeof rawPlan.title === 'string' ? rawPlan.title.slice(0, 200) : '',
        companyContext:
          typeof rawPlan.companyContext === 'string' ? rawPlan.companyContext.slice(0, 400) : '',
        domain:
          typeof rawPlan.domain === 'string' &&
          ALLOWED_PROJECT_DOMAINS.has(rawPlan.domain as ProjectPlanDraft['domain'])
            ? (rawPlan.domain as ProjectPlanDraft['domain'])
            : fallback.projectPlan.domain,
        hours: {
          analyse: clampInt(rawHours.analyse, fallback.projectPlan.hours.analyse, 0, 100),
          planung: clampInt(rawHours.planung, fallback.projectPlan.hours.planung, 0, 100),
          realisierung: clampInt(rawHours.realisierung, fallback.projectPlan.hours.realisierung, 0, 100),
          test: clampInt(rawHours.test, fallback.projectPlan.hours.test, 0, 100),
          doku: clampInt(rawHours.doku, fallback.projectPlan.hours.doku, 0, 100),
        },
        checklist: sanitizedChecklist,
      }
    : fallback.projectPlan;

  const conceptStats: Record<string, ConceptStat> = {};
  if (isPlainRecord(candidate.conceptStats)) {
    let count = 0;
    for (const [k, v] of Object.entries(candidate.conceptStats)) {
      if (count >= 400) break;
      if (FORBIDDEN_KEYS.has(k) || k.length > 60 || !isPlainRecord(v)) continue;
      const answered = clampInt(v.answered, 0, 0, 1_000_000);
      const correct = clampInt(v.correct, 0, 0, answered);
      conceptStats[k] = { answered, correct };
      count += 1;
    }
  }

  const weeklyBossCleared: Record<string, WeeklyBossRecord> = {};
  if (isPlainRecord(candidate.weeklyBossCleared)) {
    let count = 0;
    for (const [k, v] of Object.entries(candidate.weeklyBossCleared)) {
      if (count >= 200) break;
      if (FORBIDDEN_KEYS.has(k) || k.length > 40 || !isPlainRecord(v)) continue;
      weeklyBossCleared[k] = {
        scorePct: clampInt(v.scorePct, 0, 0, 100),
        completedAt: sanitizeIsoDate(v.completedAt, todayStr),
      };
      count += 1;
    }
  }

  const lessonNotes: Record<string, string> = {};
  if (isPlainRecord(candidate.lessonNotes)) {
    let count = 0;
    for (const [k, v] of Object.entries(candidate.lessonNotes)) {
      if (count >= 200) break;
      if (FORBIDDEN_KEYS.has(k) || k.length > 80 || typeof v !== 'string') continue;
      const trimmed = v.slice(0, 1500);
      if (trimmed.length > 0) {
        lessonNotes[k] = trimmed;
        count += 1;
      }
    }
  }

  const lessonObjectivesChecked: Record<string, number[]> = {};
  if (isPlainRecord(candidate.lessonObjectivesChecked)) {
    let count = 0;
    for (const [k, v] of Object.entries(candidate.lessonObjectivesChecked)) {
      if (count >= 200) break;
      if (FORBIDDEN_KEYS.has(k) || k.length > 80 || !Array.isArray(v)) continue;
      const indices = Array.from(
        new Set(
          v
            .map((x) => Number(x))
            .filter((n) => Number.isInteger(n) && n >= 0 && n <= 20)
        )
      ).sort((a, b) => a - b);
      if (indices.length > 0) {
        lessonObjectivesChecked[k] = indices;
        count += 1;
      }
    }
  }

  const lessonInlineSolved: Record<string, string[]> = {};
  if (isPlainRecord(candidate.lessonInlineSolved)) {
    let count = 0;
    for (const [k, v] of Object.entries(candidate.lessonInlineSolved)) {
      if (count >= 200) break;
      if (FORBIDDEN_KEYS.has(k) || k.length > 80) continue;
      const solved = sanitizeStringArray(v, 30, 80);
      if (solved.length > 0) {
        lessonInlineSolved[k] = solved;
        count += 1;
      }
    }
  }

  const sanitizedHeatmap = sanitizeNumberMap(candidate.activityHeatmap, 0, 10_000, 1500);

  // Schema v5: dailyActivity (with lossless backfill from legacy activityHeatmap)
  const dailyActivity: Record<string, DailyActivityEntry> = {};
  if (isPlainRecord(candidate.dailyActivity)) {
    const entries = Object.entries(candidate.dailyActivity)
      .filter(([k]) => ISO_DATE_RE.test(k) && !FORBIDDEN_KEYS.has(k))
      .sort(([a], [b]) => b.localeCompare(a))
      .slice(0, 365);

    for (const [dateKey, rawEntry] of entries) {
      if (!isPlainRecord(rawEntry)) continue;
      const base = createEmptyDailyActivity();
      const qAns = clampInt(rawEntry.questionsAnswered, 0, 0, 100_000);
      base.studySeconds = clampInt(rawEntry.studySeconds, 0, 0, 86_400);
      base.questionsAnswered = qAns;
      base.questionsCorrect = clampInt(rawEntry.questionsCorrect, 0, 0, qAns);
      base.flashcardsReviewed = clampInt(rawEntry.flashcardsReviewed, 0, 0, 100_000);
      base.lessonsCompleted = clampInt(rawEntry.lessonsCompleted, 0, 0, 500);
      base.gamesPlayed = clampInt(rawEntry.gamesPlayed, 0, 0, 10_000);
      base.xpEarned = clampInt(rawEntry.xpEarned, 0, 0, 1_000_000);
      if (isPlainRecord(rawEntry.timeOfDay)) {
        for (const slot of TIME_OF_DAY_SLOTS) {
          const b = rawEntry.timeOfDay[slot];
          if (isPlainRecord(b)) {
            const bAns = clampInt(b.questionsAnswered, 0, 0, 100_000);
            base.timeOfDay[slot] = {
              studySeconds: clampInt(b.studySeconds, 0, 0, 86_400),
              questionsAnswered: bAns,
              questionsCorrect: clampInt(b.questionsCorrect, 0, 0, bAns),
            };
          }
        }
      }
      dailyActivity[dateKey] = base;
    }
  } else {
    // Backfill legacy heatmap entries so existing learners retain historical activity
    for (const [dateKey, count] of Object.entries(sanitizedHeatmap)) {
      if (!ISO_DATE_RE.test(dateKey) || count <= 0) continue;
      const entry = createEmptyDailyActivity();
      entry.questionsAnswered = count;
      dailyActivity[dateKey] = entry;
    }
  }

  // Schema v5: examHistory (capped at last 40 attempts)
  const examHistory: ExamAttemptRecord[] = [];
  if (Array.isArray(candidate.examHistory)) {
    for (const rawItem of candidate.examHistory.slice(-40)) {
      if (!isPlainRecord(rawItem)) continue;
      const sec =
        typeof rawItem.sectionId === 'string' &&
        (rawItem.sectionId === 'mixed' || ALLOWED_EXAM_SECTIONS.has(rawItem.sectionId as ExamSectionId))
          ? (rawItem.sectionId as ExamSectionId | 'mixed')
          : 'mixed';
      const questionsCount = clampInt(rawItem.questionsCount, 0, 0, 500);
      const correctCount = clampInt(rawItem.correctCount, 0, 0, questionsCount);
      const moduleBreakdown: ExamAttemptRecord['moduleBreakdown'] = {};
      if (isPlainRecord(rawItem.moduleBreakdown)) {
        for (const modId of ALL_MODULE_IDS) {
          const mb = rawItem.moduleBreakdown[modId];
          if (isPlainRecord(mb)) {
            const ans = clampInt(mb.answered, 0, 0, 500);
            const cor = clampInt(mb.correct, 0, 0, ans);
            if (ans > 0) moduleBreakdown[modId] = { answered: ans, correct: cor };
          }
        }
      }
      examHistory.push({
        id:
          typeof rawItem.id === 'string' && rawItem.id.length <= 64
            ? rawItem.id
            : `ex_${examHistory.length + 1}`,
        date: sanitizeIsoDate(rawItem.date, todayStr),
        sectionId: sec,
        scorePct: clampInt(rawItem.scorePct, 0, 0, 100),
        grade: clampFloat(rawItem.grade, 6.0, 1.0, 6.0),
        gradeInteger: clampInt(rawItem.gradeInteger, 6, 1, 6),
        passed: Boolean(rawItem.passed),
        questionsCount,
        correctCount,
        durationSec: clampInt(rawItem.durationSec, 0, 0, 86_400),
        moduleBreakdown,
      });
    }
  }

  // Schema v5: minigameStats
  const minigameStats: Partial<Record<MinigameId, MinigameStatRecord>> = {};
  if (isPlainRecord(candidate.minigameStats)) {
    for (const [key, rawStat] of Object.entries(candidate.minigameStats)) {
      if (!ALLOWED_MINIGAME_IDS.has(key as MinigameId) || !isPlainRecord(rawStat)) continue;
      const totalAttempts = clampInt(rawStat.totalAttempts, 0, 0, 1_000_000);
      const totalCorrect = clampInt(rawStat.totalCorrect, 0, 0, totalAttempts);
      const recentScores = Array.isArray(rawStat.recentScores)
        ? rawStat.recentScores
            .slice(-20)
            .map((v) => clampInt(v, 0, 0, 100_000))
        : [];
      minigameStats[key as MinigameId] = {
        sessions: clampInt(rawStat.sessions, 0, 0, 1_000_000),
        totalAttempts,
        totalCorrect,
        bestScore: clampInt(rawStat.bestScore, 0, 0, 1_000_000),
        lastScore: clampInt(rawStat.lastScore, 0, 0, 1_000_000),
        totalDurationSec: clampInt(rawStat.totalDurationSec, 0, 0, 10_000_000),
        lastPlayedDate: sanitizeIsoDate(rawStat.lastPlayedDate, todayStr),
        recentScores,
      };
    }
  }

  // Schema v5: learningTelemetry
  const rawTel: Record<string, unknown> = isPlainRecord(candidate.learningTelemetry)
    ? candidate.learningTelemetry
    : {};
  const learningTelemetry: LearningTelemetry = {
    mistakesAdded: clampInt(rawTel.mistakesAdded, 0, 0, 10_000_000),
    mistakesResolved: clampInt(rawTel.mistakesResolved, 0, 0, 10_000_000),
    highConfidenceCorrect: clampInt(rawTel.highConfidenceCorrect, 0, 0, 10_000_000),
    highConfidenceWrong: clampInt(rawTel.highConfidenceWrong, 0, 0, 10_000_000),
    lowConfidenceCorrect: clampInt(rawTel.lowConfidenceCorrect, 0, 0, 10_000_000),
    lowConfidenceWrong: clampInt(rawTel.lowConfidenceWrong, 0, 0, 10_000_000),
  };

  // Schema v6: Games Arcade records + OSI Cookie Clicker persistent save
  const arcade: ArcadeState = createDefaultArcadeState();
  if (isPlainRecord(candidate.arcade)) {
    arcade.totalXpEarned = clampInt(candidate.arcade.totalXpEarned, 0, 0, 100_000_000);
    if (isPlainRecord(candidate.arcade.records)) {
      const allowedArcade = new Set<ArcadeGameId>(ALL_ARCADE_GAME_IDS);
      for (const [key, rawRec] of Object.entries(candidate.arcade.records)) {
        if (!allowedArcade.has(key as ArcadeGameId) || !isPlainRecord(rawRec)) continue;
        const rec: ArcadeGameRecord = {
          highScore: clampInt(rawRec.highScore, 0, 0, 1_000_000_000),
          plays: clampInt(rawRec.plays, 0, 0, 1_000_000),
          lastPlayedDate:
            typeof rawRec.lastPlayedDate === 'string'
              ? sanitizeIsoDate(rawRec.lastPlayedDate, todayStr)
              : undefined,
        };
        if (typeof rawRec.bestMetric === 'string' && rawRec.bestMetric.trim().length > 0) {
          rec.bestMetric = rawRec.bestMetric.trim().slice(0, 48);
        }
        arcade.records[key as ArcadeGameId] = rec;
      }
    }
    if (isPlainRecord(candidate.arcade.osiClicker)) {
      const rawOsi = candidate.arcade.osiClicker;
      const gens: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
      if (isPlainRecord(rawOsi.generators)) {
        const rawGens = rawOsi.generators as Record<string, unknown>;
        for (let layer = 1; layer <= 7; layer++) {
          gens[layer] = clampInt(rawGens[String(layer)], 0, 0, 9999);
        }
      }
      const unlockedSet = new Set<number>([1]);
      if (Array.isArray(rawOsi.unlockedLayers)) {
        for (const item of rawOsi.unlockedLayers) {
          const n = Number(item);
          if (Number.isInteger(n) && n >= 1 && n <= 7) unlockedSet.add(n);
        }
      }
      const totalBytes = clampFloat(rawOsi.totalBytes, 0, 0, 1e21);
      const overclockLevel = clampInt(rawOsi.overclockLevel, 0, 0, 1000);
      const fallbackRunBytes = overclockLevel > 0 ? 0 : totalBytes;
      const osiState: OsiClickerSaveState = {
        bytes: clampFloat(rawOsi.bytes, 0, 0, 1e21),
        totalBytes,
        runBytes: clampFloat(rawOsi.runBytes, fallbackRunBytes, 0, 1e21),
        totalClicks: clampInt(rawOsi.totalClicks, 0, 0, 100_000_000),
        generators: gens,
        unlockedLayers: Array.from(unlockedSet).sort((a, b) => a - b),
        solvedChallenges: clampInt(rawOsi.solvedChallenges, 0, 0, 1_000_000),
        overclockLevel,
        overclockCores: clampInt(rawOsi.overclockCores, 0, 0, 1_000_000),
        prestigeNodes: sanitizeStringArray(rawOsi.prestigeNodes, 40, 64).filter((id) =>
          VALID_OSI_PRESTIGE_NODE_IDS.has(id)
        ),
        purchasedUpgrades: sanitizeStringArray(rawOsi.purchasedUpgrades, 120, 64).filter((id) =>
          VALID_OSI_UPGRADE_IDS.has(id)
        ),
        unlockedAchievements: sanitizeStringArray(rawOsi.unlockedAchievements, 60, 64).filter((id) =>
          VALID_OSI_ACHIEVEMENT_IDS.has(id)
        ),
        incidentsResolved: clampInt(rawOsi.incidentsResolved, 0, 0, 1_000_000),
        bestCombo: clampInt(rawOsi.bestCombo, 0, 0, 100_000),
        totalCrits: clampInt(rawOsi.totalCrits, 0, 0, 100_000_000),
        goldenCaught: clampInt(rawOsi.goldenCaught, 0, 0, 1_000_000),
        skillsUsed: clampInt(rawOsi.skillsUsed, 0, 0, 1_000_000),
        lastSavedAt: clampInt(rawOsi.lastSavedAt, 0, 0, 9_999_999_999_999),
      };
      arcade.osiClicker = osiState;
    }
  }

  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    profile: mergedProfile,
    sm2Cards: mergedSm2,
    moduleStats: mergedModuleStats,
    mistakeVault: sanitizeStringArray(candidate.mistakeVault, 500, 80),
    mistakeConsecutiveHits: sanitizeNumberMap(candidate.mistakeConsecutiveHits, 0, 10, 500),
    datacenter: mergedDatacenter,
    dailyMissions: mergedMissions,
    unlockedAchievements: sanitizeStringArray(candidate.unlockedAchievements, 200, 80),
    activityHeatmap: sanitizedHeatmap,
    settings: mergedSettings,
    completedLessons,
    caseStudyScores,
    projectPlan: mergedProjectPlan,
    fachgespraechRatings,
    examSectionScores,
    lessonBookmarks: sanitizeStringArray(candidate.lessonBookmarks, 200, 80),
    readerFontSize: candidate.readerFontSize === 'large' ? 'large' : 'normal',
    conceptStats,
    weeklyBossCleared,
    lessonNotes,
    lessonObjectivesChecked,
    lessonInlineSolved,
    dailyActivity,
    examHistory,
    minigameStats,
    learningTelemetry,
    arcade,
  };
}

export function loadPersistedState(): PersistedState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    return normalizeLoadedState(JSON.parse(raw));
  } catch {
    return createDefaultState();
  }
}

export function savePersistedState(state: PersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export interface SignedSaveEnvelope {
  format: 'lernzentrale-it33-backup';
  exportedAt: string;
  checksum: string;
  payload: PersistedState;
}

export function computeStateChecksum(state: PersistedState): string {
  const canonical = JSON.stringify(state);
  const h1 = computeDeterministicHashHex(canonical);
  const h2 = computeDeterministicHashHex(`${canonical.length}:${h1}:it33`);
  return `${h1}${h2}`;
}

export function createSignedSaveJson(state: PersistedState): string {
  const envelope: SignedSaveEnvelope = {
    format: 'lernzentrale-it33-backup',
    exportedAt: new Date().toISOString(),
    checksum: computeStateChecksum(state),
    payload: state,
  };
  return JSON.stringify(envelope, null, 2);
}

export interface ImportValidationResult {
  state: PersistedState;
  integrity: 'verified' | 'legacy' | 'tampered';
}

export function validateImportJsonDetailed(jsonText: string): ImportValidationResult | null {
  if (typeof jsonText !== 'string' || jsonText.length === 0 || jsonText.length > MAX_IMPORT_JSON_BYTES) {
    return null;
  }
  try {
    const parsed = JSON.parse(jsonText);
    if (!isPlainRecord(parsed)) return null;

    // Signed envelope format
    if (parsed.format === 'lernzentrale-it33-backup' && isPlainRecord(parsed.payload)) {
      const payload = parsed.payload;
      if (
        typeof payload.schemaVersion !== 'number' ||
        !Number.isFinite(payload.schemaVersion) ||
        !isPlainRecord(payload.profile) ||
        !isPlainRecord(payload.settings)
      ) {
        return null;
      }
      const expectedChecksum = computeStateChecksum(payload as unknown as PersistedState);
      const providedChecksum = typeof parsed.checksum === 'string' ? parsed.checksum : '';
      const integrity = providedChecksum === expectedChecksum ? 'verified' : 'tampered';
      return { state: normalizeLoadedState(payload), integrity };
    }

    // Legacy raw state JSON format
    if (
      typeof parsed.schemaVersion !== 'number' ||
      !Number.isFinite(parsed.schemaVersion) ||
      !isPlainRecord(parsed.profile) ||
      !isPlainRecord(parsed.settings)
    ) {
      return null;
    }
    return { state: normalizeLoadedState(parsed), integrity: 'legacy' };
  } catch {
    return null;
  }
}

export function validateImportJson(jsonText: string): PersistedState | null {
  const detailed = validateImportJsonDetailed(jsonText);
  return detailed ? detailed.state : null;
}
