import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type {
  AccentColor,
  AppView,
  ArcadeGameId,
  ColorMode,
  ExamAttemptRecord,
  ExamSectionId,
  FachgespraechConfidence,
  Language,
  LofiStationId,
  MinigameId,
  OsiClickerSaveState,
  PersistedState,
  ProjectPlanDraft,
  ReaderFontSize,
  Settings,
  StudyTrack,
  TaskKindFilter,
  ToastNotification,
} from '../types/core';
import type { ModuleId, Question, SM2Quality } from '../types/curriculum';
import {
  createDefaultState,
  loadPersistedState,
  savePersistedState,
  validateImportJsonDetailed,
  type ImportValidationResult,
} from './persistence';
import {
  LEARNING_VIEWS,
  applyDailyActivityDelta,
  applyMinigameStatUpdate,
} from './telemetryHelpers';
import { getRankForXp } from '../config/ranks';
import { ACHIEVEMENTS } from '../config/achievements';
import { computeRackStats, findAvailableRackSlot, getHardwareById } from '../config/hardwareCatalog';
import { calculateNextSm2, createInitialSm2State, formatIsoDate } from '../engine/sm2Engine';
import { gradeIhkPoints } from '../engine/examGrader';
import { audioEngine } from '../engine/audioEngine';

export interface GameLaunchConfig {
  moduleId?: ModuleId | 'MIXED' | 'MISTAKES';
  examTrack?: StudyTrack;
  taskKind?: TaskKindFilter;
  hardcore?: boolean;
  lessonId?: string;
  scrollToSection?: string;
  examPresetId?: import('../types/games').ExamPreset['id'];
  examTab?: 'exams' | 'calculator' | 'history';
}

export interface QuestionAttemptInput {
  questionId: string;
  moduleId: ModuleId;
  isCorrect: boolean;
  responseTimeMs: number;
  comboMultiplier?: number;
  baseXp?: number;
  baseCredits?: number;
  tags?: string[];
  confidence?: 'high' | 'low';
}

interface ProgressionEffects {
  levelUpTitle?: string;
  levelUpMessage?: string;
  unlockedToasts: Array<{ title: string; message: string }>;
  playLevelUp: boolean;
}

function computeNextWithProgression(
  prev: PersistedState,
  draft: PersistedState
): { nextState: PersistedState; effects: ProgressionEffects } {
  const lang = draft.settings.language;
  const prevRank = getRankForXp(prev.profile.xp);
  const nextRank = getRankForXp(draft.profile.xp);
  const effects: ProgressionEffects = { unlockedToasts: [], playLevelUp: false };

  let updated = draft;
  if (nextRank.level > prevRank.level) {
    updated = {
      ...updated,
      profile: {
        ...updated.profile,
        level: nextRank.level,
      },
    };
    effects.playLevelUp = true;
    effects.levelUpTitle = lang === 'de' ? 'Neues Level erreicht!' : 'Level Up!';
    effects.levelUpMessage = `Level ${nextRank.level} · ${lang === 'de' ? nextRank.title.de : nextRank.title.en}`;
  }

  const newlyUnlocked: string[] = [];
  let bonusCredits = 0;
  for (const ach of ACHIEVEMENTS) {
    if (!updated.unlockedAchievements.includes(ach.id) && ach.evaluate(updated)) {
      newlyUnlocked.push(ach.id);
      bonusCredits += ach.rewardCredits;
      effects.unlockedToasts.push({
        title: lang === 'de' ? `Auszeichnung: ${ach.title.de}` : `Unlocked: ${ach.title.en}`,
        // Coins (TC) paused for now: message: `+${ach.rewardCredits} TC`,
        message: lang === 'de' ? 'Meilenstein erreicht!' : 'Milestone reached!',
      });
    }
  }

  if (newlyUnlocked.length > 0) {
    effects.playLevelUp = true;
    updated = {
      ...updated,
      unlockedAchievements: [...updated.unlockedAchievements, ...newlyUnlocked],
      profile: {
        ...updated.profile,
        credits: updated.profile.credits + bonusCredits,
      },
    };
  }

  return { nextState: updated, effects };
}

function applySingleQuestionToDraft(
  prev: PersistedState,
  params: QuestionAttemptInput,
  today: Date
): { draft: PersistedState; xpAwarded: number; creditsAwarded: number } {
  const {
    questionId,
    moduleId,
    isCorrect,
    responseTimeMs,
    comboMultiplier = 1,
    baseXp = 30,
    baseCredits = 15,
    tags = [],
    confidence,
  } = params;

  const rack = computeRackStats(prev.datacenter.installedSlots);
  const xpAwarded = isCorrect
    ? Math.round(baseXp * comboMultiplier * rack.xpMultiplier)
    : 5;
  const creditsAwarded = isCorrect
    ? Math.round(baseCredits * comboMultiplier * rack.creditMultiplier)
    : 0;

  const todayStr = formatIsoDate(today);
  const prevMod = prev.moduleStats[moduleId];
  const nextAnswered = prevMod.answered + 1;
  const nextCorrect = prevMod.correct + (isCorrect ? 1 : 0);
  const nextAvgMs =
    prevMod.answered === 0
      ? responseTimeMs
      : Math.round((prevMod.avgResponseTimeMs * prevMod.answered + responseTimeMs) / nextAnswered);
  const answeredIds = prevMod.answeredQuestionIds ?? [];
  const nextIds = answeredIds.includes(questionId) ? answeredIds : [...answeredIds, questionId];

  // Mistake Vault management: added on miss, removed after 2 consecutive correct hits
  let nextVault = [...prev.mistakeVault];
  const nextHits = { ...prev.mistakeConsecutiveHits };
  let addedToVault = false;
  let resolvedFromVault = false;

  if (!isCorrect) {
    if (!nextVault.includes(questionId)) {
      nextVault.push(questionId);
      addedToVault = true;
    }
    nextHits[questionId] = 0;
  } else if (nextVault.includes(questionId)) {
    const hits = (nextHits[questionId] ?? 0) + 1;
    if (hits >= 2) {
      nextVault = nextVault.filter((id) => id !== questionId);
      delete nextHits[questionId];
      resolvedFromVault = true;
    } else {
      nextHits[questionId] = hits;
    }
  }

  // Cognitive & Confidence Telemetry (Hypercorrection + Courage Boost)
  const prevTel = prev.learningTelemetry;
  const nextLearningTelemetry = {
    mistakesAdded: prevTel.mistakesAdded + (addedToVault ? 1 : 0),
    mistakesResolved: prevTel.mistakesResolved + (resolvedFromVault ? 1 : 0),
    highConfidenceCorrect:
      prevTel.highConfidenceCorrect + (confidence === 'high' && isCorrect ? 1 : 0),
    highConfidenceWrong:
      prevTel.highConfidenceWrong + (confidence === 'high' && !isCorrect ? 1 : 0),
    lowConfidenceCorrect:
      prevTel.lowConfidenceCorrect + (confidence === 'low' && isCorrect ? 1 : 0),
    lowConfidenceWrong:
      prevTel.lowConfidenceWrong + (confidence === 'low' && !isCorrect ? 1 : 0),
  };

  // Automatic SM-2 v2 sync for every answered question (fixes disconnected fc_ lookup)
  const existingSm2 = prev.sm2Cards[questionId] ?? createInitialSm2State(questionId, today);
  const inferredQuality: SM2Quality = !isCorrect
    ? 0
    : responseTimeMs <= 7000 && confidence !== 'low'
      ? 5
      : confidence === 'low'
        ? 3
        : 4;
  let updatedSm2 = calculateNextSm2(existingSm2, inferredQuality, today);
  // Hypercorrection effect: high-confidence wrong answer gets an extra lapse weight
  if (!isCorrect && confidence === 'high') {
    updatedSm2 = {
      ...updatedSm2,
      lapses: (updatedSm2.lapses ?? 1) + 1,
    };
  }

  // Concept-level tag accuracy tracking
  const nextConceptStats = { ...prev.conceptStats };
  for (const rawTag of tags) {
    const tag = rawTag.toLowerCase().trim();
    if (!tag || tag === 'ap1' || tag === 'ap2' || tag === 'theory' || tag === 'calc') continue;
    const cur = nextConceptStats[tag] ?? { answered: 0, correct: 0 };
    nextConceptStats[tag] = {
      answered: cur.answered + 1,
      correct: cur.correct + (isCorrect ? 1 : 0),
    };
  }

  // Daily Missions progress
  const nextMissions = prev.dailyMissions.missions.map((m) => {
    if (m.type === 'answer_questions' && isCorrect && !m.claimed) {
      return { ...m, progress: Math.min(m.target, m.progress + 1) };
    }
    return m;
  });

  const nextDailyActivity = applyDailyActivityDelta(prev.dailyActivity, today, {
    questionsAnswered: 1,
    questionsCorrect: isCorrect ? 1 : 0,
    xpEarned: xpAwarded,
  });

  const draft: PersistedState = {
    ...prev,
    profile: {
      ...prev.profile,
      xp: prev.profile.xp + xpAwarded,
      credits: prev.profile.credits + creditsAwarded,
      totalQuestionsAnswered: prev.profile.totalQuestionsAnswered + 1,
      totalCorrect: prev.profile.totalCorrect + (isCorrect ? 1 : 0),
    },
    moduleStats: {
      ...prev.moduleStats,
      [moduleId]: {
        answered: nextAnswered,
        correct: nextCorrect,
        avgResponseTimeMs: nextAvgMs,
        answeredQuestionIds: nextIds,
      },
    },
    sm2Cards: {
      ...prev.sm2Cards,
      [questionId]: updatedSm2,
    },
    conceptStats: nextConceptStats,
    mistakeVault: nextVault,
    mistakeConsecutiveHits: nextHits,
    dailyMissions: {
      ...prev.dailyMissions,
      missions: nextMissions,
    },
    activityHeatmap: {
      ...prev.activityHeatmap,
      [todayStr]: (prev.activityHeatmap[todayStr] ?? 0) + 1,
    },
    dailyActivity: nextDailyActivity,
    learningTelemetry: nextLearningTelemetry,
  };

  return { draft, xpAwarded, creditsAwarded };
}

interface ToastContextValue {
  toasts: ToastNotification[];
  pushToast: (toast: Omit<ToastNotification, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

interface GameStoreContextValue extends ToastContextValue {
  state: PersistedState;
  activeView: AppView;
  navigationRevision: number;
  setActiveView: (view: AppView) => void;
  launchConfig: GameLaunchConfig;
  launchGame: (view: AppView, config?: GameLaunchConfig) => void;

  // Progress & Gameplay Actions
  recordQuestionResult: (params: QuestionAttemptInput) => {
    xpAwarded: number;
    creditsAwarded: number;
  };
  recordExamSubmission: (params: {
    items: QuestionAttemptInput[];
    sectionId?: ExamSectionId;
    sectionPoints?: number;
    scorePct?: number;
    durationSec?: number;
    bonusXp: number;
    bonusCredits: number;
  }) => { xpAwarded: number; creditsAwarded: number };

  recordMinigameReward: (params: {
    xp: number;
    credits: number;
    gameId?: MinigameId;
    score?: number;
    durationSec?: number;
    questionsCount?: number;
    correctCount?: number;
    subnetSolved?: boolean;
    incidentSolved?: boolean;
    perfectOsi?: boolean;
    binaryScore?: number;
    examCompleted?: boolean;
    moduleId?: ModuleId;
  }) => { xpAwarded: number; creditsAwarded: number };

  recordArcadeResult: (params: {
    gameId: ArcadeGameId;
    score: number;
    xpEarned: number;
    bestMetric?: string;
  }) => { xpAwarded: number; isNewHighScore: boolean };
  saveOsiClickerState: (snapshot: OsiClickerSaveState, xpDelta?: number) => void;

  updateBestCombo: (combo: number) => void;
  rateFlashcard: (cardId: string, quality: SM2Quality) => void;
  addQuestionToFlashcards: (question: Question) => void;
  claimDailyMission: (missionId: string) => void;

  // Datacenter Actions
  buyHardware: (itemId: string) => boolean;
  installHardware: (itemId: string) => boolean;
  uninstallHardware: (uPosition: number) => void;

  // Unterricht Classroom, Case Studies, Project Studio, Exam Sections & Weekly Boss
  completeLesson: (lessonId: string, score: number, maxScore: number) => void;
  toggleLessonBookmark: (lessonId: string) => void;
  setReaderFontSize: (size: ReaderFontSize) => void;
  saveLessonNote: (lessonId: string, text: string) => void;
  toggleLessonObjective: (lessonId: string, objectiveIdx: number) => void;
  markLessonInlineSolved: (lessonId: string, activityId: string) => void;
  updateProjectPlan: (partial: Partial<ProjectPlanDraft>) => void;
  rateFachgespraechCard: (cardId: string, rating: FachgespraechConfidence) => void;
  recordExamSectionScore: (sectionId: ExamSectionId, points: number) => void;
  recordWeeklyBossResult: (weekKey: string, scorePct: number) => { xpAwarded: number; creditsAwarded: number };

  // Settings & Persistence Actions
  updateSettings: (partial: Partial<Settings>) => void;
  setLanguage: (lang: Language) => void;
  setStudyTrack: (track: StudyTrack) => void;
  setAccentColor: (color: AccentColor) => void;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
  setLofiStation: (station: LofiStationId) => void;
  setDisplayName: (name: string) => void;
  setExamTargetDate: (date: string | null) => void;
  importSaveJson: (raw: string) => boolean;
  importSaveJsonDetailed: (raw: string) => ImportValidationResult | null;
  resetAllProgress: () => void;
}

const GameStoreContext = createContext<GameStoreContextValue | null>(null);

export function GameStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadPersistedState());
  const stateRef = useRef<PersistedState>(state);
  stateRef.current = state;

  const [activeView, setActiveViewState] = useState<AppView>('dashboard');
  const [navigationRevision, setNavigationRevision] = useState(0);
  const [launchConfig, setLaunchConfig] = useState<GameLaunchConfig>({});
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const saveTimeoutRef = useRef<number | null>(null);
  const toastTimersRef = useRef<Map<string, number>>(new Map());

  // Clean up all pending toast timers on unmount
  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      for (const id of timers.values()) {
        window.clearTimeout(id);
      }
      timers.clear();
    };
  }, []);

  const dismissToast = useCallback((id: string) => {
    const timer = toastTimersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      toastTimersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastNotification, 'id'>) => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      const timer = window.setTimeout(() => {
        toastTimersRef.current.delete(id);
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
      toastTimersRef.current.set(id, timer);
    },
    []
  );

  const flushProgressionEffects = useCallback(
    (effects: ProgressionEffects) => {
      if (effects.playLevelUp) {
        audioEngine.playLevelUp();
      }
      if (effects.levelUpTitle) {
        pushToast({
          type: 'levelup',
          title: effects.levelUpTitle,
          message: effects.levelUpMessage,
        });
      }
      for (const ach of effects.unlockedToasts) {
        pushToast({
          type: 'achievement',
          title: ach.title,
          message: ach.message,
        });
      }
    },
    [pushToast]
  );

  const commitState = useCallback((next: PersistedState) => {
    stateRef.current = next;
    setState(next);
  }, []);

  // Debounced auto-save to localStorage
  useEffect(() => {
    if (saveTimeoutRef.current !== null) {
      window.clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = window.setTimeout(() => {
      savePersistedState(state);
    }, 180);

    return () => {
      if (saveTimeoutRef.current !== null) {
        window.clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [state]);

  // Sync accent color, color mode (Light / Soft Dark), theme-color meta & language
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-accent', state.settings.accentColor);
    root.classList.toggle('dark', state.settings.colorMode === 'dark');
    root.lang = state.settings.language;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        state.settings.colorMode === 'dark' ? '#131823' : '#F5F8FC'
      );
    }
  }, [state.settings.accentColor, state.settings.colorMode, state.settings.language]);

  // Sync audio engine settings
  useEffect(() => {
    audioEngine.updateSettings({
      masterVolume: state.settings.masterVolume,
      musicVolume: state.settings.musicVolume,
      sfxVolume: state.settings.sfxVolume,
      musicEnabled: state.settings.musicEnabled,
      sfxEnabled: state.settings.sfxEnabled,
      lofiStation: state.settings.lofiStation,
    });
  }, [
    state.settings.masterVolume,
    state.settings.musicVolume,
    state.settings.sfxVolume,
    state.settings.musicEnabled,
    state.settings.sfxEnabled,
    state.settings.lofiStation,
  ]);

  // Unlock AudioContext on first user interaction
  useEffect(() => {
    const handlePointer = () => {
      audioEngine.unlock();
    };
    window.addEventListener('pointerdown', handlePointer, { once: true });
    return () => window.removeEventListener('pointerdown', handlePointer);
  }, []);

  // Idle-aware active study-time tracker (counts only visible tab + interaction within 90s on learning views)
  const activeViewRef = useRef<AppView>(activeView);
  activeViewRef.current = activeView;
  const lastInteractionRef = useRef<number>(Date.now());

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const bumpInteraction = () => {
      lastInteractionRef.current = Date.now();
    };
    window.addEventListener('pointerdown', bumpInteraction, { passive: true });
    window.addEventListener('keydown', bumpInteraction, { passive: true });
    window.addEventListener('scroll', bumpInteraction, { passive: true });

    const TICK_SEC = 15;
    const IDLE_LIMIT_MS = 90_000;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if (!LEARNING_VIEWS.has(activeViewRef.current)) return;
      if (Date.now() - lastInteractionRef.current > IDLE_LIMIT_MS) return;

      const prev = stateRef.current;
      const now = new Date();
      const nextDaily = applyDailyActivityDelta(prev.dailyActivity, now, {
        studySeconds: TICK_SEC,
      });
      const totalSeconds = Object.values(nextDaily).reduce((acc, e) => acc + e.studySeconds, 0);
      const nextMinutes = Math.max(prev.profile.totalStudyMinutes, Math.floor(totalSeconds / 60));

      commitState({
        ...prev,
        profile: {
          ...prev.profile,
          totalStudyMinutes: nextMinutes,
        },
        dailyActivity: nextDaily,
      });
    }, TICK_SEC * 1000);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pointerdown', bumpInteraction);
      window.removeEventListener('keydown', bumpInteraction);
      window.removeEventListener('scroll', bumpInteraction);
    };
  }, [commitState]);

  const setActiveView = useCallback((view: AppView) => {
    setLaunchConfig({});
    setActiveViewState(view);
    setNavigationRevision((rev) => rev + 1);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const launchGame = useCallback((view: AppView, config: GameLaunchConfig = {}) => {
    audioEngine.playClick();
    setLaunchConfig(config);
    setActiveViewState(view);
    setNavigationRevision((rev) => rev + 1);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const recordQuestionResult = useCallback(
    (params: QuestionAttemptInput) => {
      const prev = stateRef.current;
      const now = new Date();
      const { draft, xpAwarded, creditsAwarded } = applySingleQuestionToDraft(prev, params, now);
      const withRapidStat: PersistedState = {
        ...draft,
        minigameStats: applyMinigameStatUpdate(draft.minigameStats, 'rapid-quiz', {
          attempts: 1,
          correct: params.isCorrect ? 1 : 0,
          score: params.isCorrect ? 100 : 0,
          durationSec: Math.round(params.responseTimeMs / 1000),
          dateStr: formatIsoDate(now),
        }),
      };
      const { nextState, effects } = computeNextWithProgression(prev, withRapidStat);
      commitState(nextState);
      flushProgressionEffects(effects);
      return { xpAwarded, creditsAwarded };
    },
    [commitState, flushProgressionEffects]
  );

  const recordExamSubmission = useCallback(
    (params: {
      items: QuestionAttemptInput[];
      sectionId?: ExamSectionId;
      sectionPoints?: number;
      scorePct?: number;
      durationSec?: number;
      bonusXp: number;
      bonusCredits: number;
    }) => {
      const prev = stateRef.current;
      const today = new Date();
      const todayStr = formatIsoDate(today);
      let draft = prev;
      let totalXp = 0;
      let totalCredits = 0;
      const moduleBreakdown: ExamAttemptRecord['moduleBreakdown'] = {};
      let correctCount = 0;

      for (const item of params.items) {
        const step = applySingleQuestionToDraft(draft, item, today);
        draft = step.draft;
        totalXp += step.xpAwarded;
        totalCredits += step.creditsAwarded;
        if (item.isCorrect) correctCount += 1;
        const curMod = moduleBreakdown[item.moduleId] ?? { answered: 0, correct: 0 };
        moduleBreakdown[item.moduleId] = {
          answered: curMod.answered + 1,
          correct: curMod.correct + (item.isCorrect ? 1 : 0),
        };
      }

      const rack = computeRackStats(draft.datacenter.installedSlots);
      const bonusXpAwarded = Math.round(params.bonusXp * rack.xpMultiplier);
      const bonusCreditsAwarded = Math.round(params.bonusCredits * rack.creditMultiplier);
      totalXp += bonusXpAwarded;
      totalCredits += bonusCreditsAwarded;

      const computedScorePct =
        typeof params.scorePct === 'number'
          ? Math.max(0, Math.min(100, Math.round(params.scorePct)))
          : typeof params.sectionPoints === 'number'
            ? Math.max(0, Math.min(100, Math.round(params.sectionPoints)))
            : params.items.length > 0
              ? Math.round((correctCount / params.items.length) * 100)
              : 0;
      const ihkGrade = gradeIhkPoints(computedScorePct);

      const nextExamScores = { ...draft.examSectionScores };
      if (params.sectionId && typeof params.sectionPoints === 'number') {
        nextExamScores[params.sectionId] = Math.max(0, Math.min(100, Math.round(params.sectionPoints)));
      }

      const examRecord: ExamAttemptRecord = {
        id: `ex_${Date.now().toString(36)}`,
        date: todayStr,
        sectionId: params.sectionId ?? 'mixed',
        scorePct: computedScorePct,
        grade: ihkGrade.grade,
        gradeInteger: ihkGrade.gradeInteger,
        passed: ihkGrade.passed,
        questionsCount: params.items.length,
        correctCount,
        durationSec: Math.max(0, Math.round(params.durationSec ?? 0)),
        moduleBreakdown,
      };

      const nextDaily = applyDailyActivityDelta(draft.dailyActivity, today, {
        gamesPlayed: 1,
        xpEarned: bonusXpAwarded,
      });

      draft = {
        ...draft,
        profile: {
          ...draft.profile,
          xp: draft.profile.xp + bonusXpAwarded,
          credits: draft.profile.credits + bonusCreditsAwarded,
          examsCompleted: draft.profile.examsCompleted + 1,
        },
        examSectionScores: nextExamScores,
        examHistory: [...draft.examHistory, examRecord].slice(-40),
        dailyActivity: nextDaily,
      };

      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      flushProgressionEffects(effects);
      return { xpAwarded: totalXp, creditsAwarded: totalCredits };
    },
    [commitState, flushProgressionEffects]
  );

  const recordMinigameReward = useCallback(
    (params: {
      xp: number;
      credits: number;
      gameId?: MinigameId;
      score?: number;
      durationSec?: number;
      questionsCount?: number;
      correctCount?: number;
      subnetSolved?: boolean;
      incidentSolved?: boolean;
      perfectOsi?: boolean;
      binaryScore?: number;
      examCompleted?: boolean;
      moduleId?: ModuleId;
    }) => {
      const prev = stateRef.current;
      const now = new Date();
      const rack = computeRackStats(prev.datacenter.installedSlots);
      const xpAwarded = Math.round(params.xp * rack.xpMultiplier);
      const creditsAwarded = Math.round(params.credits * rack.creditMultiplier);

      const todayStr = formatIsoDate(now);
      const qCount = params.questionsCount ?? 1;
      const cCount = params.correctCount ?? (params.xp > 0 ? 1 : 0);

      const nextMissions = prev.dailyMissions.missions.map((m) => {
        if (m.claimed) return m;
        if (m.type === 'solve_subnet' && params.subnetSolved) {
          return { ...m, progress: Math.min(m.target, m.progress + 1) };
        }
        if (m.type === 'solve_incident' && params.incidentSolved) {
          return { ...m, progress: Math.min(m.target, m.progress + 1) };
        }
        if (m.type === 'answer_questions' && cCount > 0) {
          return { ...m, progress: Math.min(m.target, m.progress + cCount) };
        }
        return m;
      });

      const nextModStats = { ...prev.moduleStats };
      if (params.moduleId) {
        const cur = nextModStats[params.moduleId];
        nextModStats[params.moduleId] = {
          ...cur,
          answered: cur.answered + qCount,
          correct: cur.correct + cCount,
        };
      }

      const inferredGameId: MinigameId | undefined =
        params.gameId ??
        (params.subnetSolved
          ? 'subnet-blitz'
          : params.incidentSolved
            ? 'incident-terminal'
            : typeof params.perfectOsi === 'boolean'
              ? 'osi-port'
              : typeof params.binaryScore === 'number'
                ? 'binary-hex'
                : undefined);

      const scoreValue =
        typeof params.score === 'number'
          ? params.score
          : typeof params.binaryScore === 'number'
            ? params.binaryScore
            : qCount > 0
              ? Math.round((cCount / qCount) * 100)
              : 0;

      const nextMinigameStats = inferredGameId
        ? applyMinigameStatUpdate(prev.minigameStats, inferredGameId, {
            attempts: qCount,
            correct: cCount,
            score: scoreValue,
            durationSec: params.durationSec,
            dateStr: todayStr,
          })
        : prev.minigameStats;

      const nextDaily = applyDailyActivityDelta(prev.dailyActivity, now, {
        questionsAnswered: qCount,
        questionsCorrect: cCount,
        gamesPlayed: 1,
        xpEarned: xpAwarded,
      });

      const draft: PersistedState = {
        ...prev,
        profile: {
          ...prev.profile,
          xp: prev.profile.xp + xpAwarded,
          credits: prev.profile.credits + creditsAwarded,
          totalQuestionsAnswered: prev.profile.totalQuestionsAnswered + qCount,
          totalCorrect: prev.profile.totalCorrect + cCount,
          subnetsSolved: prev.profile.subnetsSolved + (params.subnetSolved ? 1 : 0),
          incidentsSolved: prev.profile.incidentsSolved + (params.incidentSolved ? 1 : 0),
          perfectOsiRounds: prev.profile.perfectOsiRounds + (params.perfectOsi ? 1 : 0),
          binaryBestScore: Math.max(prev.profile.binaryBestScore, params.binaryScore ?? 0),
          examsCompleted: prev.profile.examsCompleted + (params.examCompleted ? 1 : 0),
        },
        moduleStats: nextModStats,
        dailyMissions: {
          ...prev.dailyMissions,
          missions: nextMissions,
        },
        activityHeatmap: {
          ...prev.activityHeatmap,
          [todayStr]: (prev.activityHeatmap[todayStr] ?? 0) + qCount,
        },
        dailyActivity: nextDaily,
        minigameStats: nextMinigameStats,
      };

      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      flushProgressionEffects(effects);
      return { xpAwarded, creditsAwarded };
    },
    [commitState, flushProgressionEffects]
  );

  const updateBestCombo = useCallback(
    (combo: number) => {
      const prev = stateRef.current;
      if (combo <= prev.profile.bestCombo) return;
      const draft: PersistedState = {
        ...prev,
        profile: {
          ...prev.profile,
          bestCombo: combo,
        },
      };
      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      flushProgressionEffects(effects);
    },
    [commitState, flushProgressionEffects]
  );

  const rateFlashcard = useCallback(
    (cardId: string, quality: SM2Quality) => {
      const prev = stateRef.current;
      const now = new Date();
      const existing = prev.sm2Cards[cardId] ?? createInitialSm2State(cardId, now);
      const updatedCard = calculateNextSm2(existing, quality, now);
      const rack = computeRackStats(prev.datacenter.installedSlots);
      const xpGain = Math.round((quality >= 3 ? 20 : 8) * rack.xpMultiplier);
      const tcGain = Math.round((quality >= 3 ? 10 : 2) * rack.creditMultiplier);
      const todayStr = formatIsoDate(now);
      const passed = quality >= 3;

      const draft: PersistedState = {
        ...prev,
        profile: {
          ...prev.profile,
          xp: prev.profile.xp + xpGain,
          credits: prev.profile.credits + tcGain,
        },
        sm2Cards: {
          ...prev.sm2Cards,
          [cardId]: updatedCard,
        },
        activityHeatmap: {
          ...prev.activityHeatmap,
          [todayStr]: (prev.activityHeatmap[todayStr] ?? 0) + 1,
        },
        dailyActivity: applyDailyActivityDelta(prev.dailyActivity, now, {
          flashcardsReviewed: 1,
          xpEarned: xpGain,
        }),
        minigameStats: applyMinigameStatUpdate(prev.minigameStats, 'flashcard-forge', {
          attempts: 1,
          correct: passed ? 1 : 0,
          score: passed ? 100 : 0,
          dateStr: todayStr,
        }),
      };

      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      flushProgressionEffects(effects);
    },
    [commitState, flushProgressionEffects]
  );

  const addQuestionToFlashcards = useCallback(
    (question: Question) => {
      const cardId = `fc_${question.id}`;
      const prev = stateRef.current;
      if (prev.sm2Cards[cardId]) return;
      const correctAnswerDe = question.correctIndices.map((i) => question.options[i]?.de).join(' / ');
      const correctAnswerEn = question.correctIndices.map((i) => question.options[i]?.en).join(' / ');
      const base = createInitialSm2State(cardId);
      commitState({
        ...prev,
        sm2Cards: {
          ...prev.sm2Cards,
          [cardId]: {
            ...base,
            moduleId: question.moduleId,
            examPart: question.examPart,
            customFront: question.prompt,
            customBack: { de: correctAnswerDe, en: correctAnswerEn },
            customTip: question.explanation,
          },
        },
      });
    },
    [commitState]
  );

  const claimDailyMission = useCallback(
    (missionId: string) => {
      const prev = stateRef.current;
      const mission = prev.dailyMissions.missions.find((m) => m.id === missionId);
      if (!mission || mission.claimed || mission.progress < mission.target) return;

      const draft: PersistedState = {
        ...prev,
        profile: {
          ...prev.profile,
          xp: prev.profile.xp + mission.rewardXp,
          credits: prev.profile.credits + mission.rewardCredits,
        },
        dailyMissions: {
          ...prev.dailyMissions,
          missions: prev.dailyMissions.missions.map((m) =>
            m.id === missionId ? { ...m, claimed: true } : m
          ),
        },
      };
      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      audioEngine.playLevelUp();
      flushProgressionEffects(effects);
    },
    [commitState, flushProgressionEffects]
  );

  const buyHardware = useCallback(
    (itemId: string): boolean => {
      const item = getHardwareById(itemId);
      if (!item) return false;
      const prev = stateRef.current;
      if (prev.datacenter.ownedItems.includes(itemId)) return false;
      if (prev.profile.credits < item.cost) return false;

      const freeSlot = findAvailableRackSlot(prev.datacenter.installedSlots, item.rackUnits);
      const nextSlots = { ...prev.datacenter.installedSlots };
      if (freeSlot !== null) {
        nextSlots[freeSlot] = itemId;
      }

      const draft: PersistedState = {
        ...prev,
        profile: {
          ...prev.profile,
          credits: prev.profile.credits - item.cost,
        },
        datacenter: {
          ownedItems: [...prev.datacenter.ownedItems, itemId],
          installedSlots: nextSlots,
        },
      };

      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      audioEngine.playRackInstall();
      const lang = prev.settings.language;
      pushToast({
        type: 'success',
        title: lang === 'de' ? `Installiert: ${item.name.de}` : `Installed: ${item.name.en}`,
        message:
          freeSlot !== null
            ? `U${freeSlot}${item.rackUnits > 1 ? `–U${freeSlot + item.rackUnits - 1}` : ''}`
            : lang === 'de'
              ? 'Im Lager gespeichert'
              : 'Stored in inventory',
      });
      flushProgressionEffects(effects);
      return true;
    },
    [commitState, flushProgressionEffects, pushToast]
  );

  const installHardware = useCallback(
    (itemId: string): boolean => {
      const item = getHardwareById(itemId);
      if (!item) return false;
      const prev = stateRef.current;
      if (!prev.datacenter.ownedItems.includes(itemId)) return false;
      if (Object.values(prev.datacenter.installedSlots).includes(itemId)) return false;
      const slot = findAvailableRackSlot(prev.datacenter.installedSlots, item.rackUnits);
      if (slot === null) return false;

      const draft: PersistedState = {
        ...prev,
        datacenter: {
          ...prev.datacenter,
          installedSlots: {
            ...prev.datacenter.installedSlots,
            [slot]: itemId,
          },
        },
      };
      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      audioEngine.playRackInstall();
      flushProgressionEffects(effects);
      return true;
    },
    [commitState, flushProgressionEffects]
  );

  const uninstallHardware = useCallback(
    (uPosition: number) => {
      audioEngine.playClick();
      const prev = stateRef.current;
      const nextSlots = { ...prev.datacenter.installedSlots };
      delete nextSlots[uPosition];
      commitState({
        ...prev,
        datacenter: {
          ...prev.datacenter,
          installedSlots: nextSlots,
        },
      });
    },
    [commitState]
  );

  const updateSettings = useCallback(
    (partial: Partial<Settings>) => {
      const prev = stateRef.current;
      commitState({
        ...prev,
        settings: {
          ...prev.settings,
          ...partial,
        },
      });
    },
    [commitState]
  );

  const setLanguage = useCallback(
    (language: Language) => {
      audioEngine.playClick();
      updateSettings({ language });
    },
    [updateSettings]
  );

  const setStudyTrack = useCallback(
    (studyTrack: StudyTrack) => {
      audioEngine.playClick();
      updateSettings({ studyTrack });
    },
    [updateSettings]
  );

  const setAccentColor = useCallback(
    (accentColor: AccentColor) => {
      audioEngine.playClick();
      updateSettings({ accentColor });
    },
    [updateSettings]
  );

  const setColorMode = useCallback(
    (colorMode: ColorMode) => {
      audioEngine.playClick();
      updateSettings({ colorMode });
    },
    [updateSettings]
  );

  const toggleColorMode = useCallback(() => {
    audioEngine.playClick();
    const next: ColorMode = stateRef.current.settings.colorMode === 'dark' ? 'light' : 'dark';
    updateSettings({ colorMode: next });
  }, [updateSettings]);

  const setLofiStation = useCallback(
    (lofiStation: LofiStationId) => {
      audioEngine.unlock();
      audioEngine.playClick();
      updateSettings({ lofiStation, musicEnabled: true });
    },
    [updateSettings]
  );

  const setDisplayName = useCallback(
    (rawName: string) => {
      const cleaned = rawName.replace(/\s+/g, ' ').trim().slice(0, 28);
      const prev = stateRef.current;
      commitState({
        ...prev,
        profile: {
          ...prev.profile,
          displayName: cleaned,
        },
      });
    },
    [commitState]
  );

  const setExamTargetDate = useCallback(
    (examTargetDate: string | null) => {
      const prev = stateRef.current;
      commitState({
        ...prev,
        profile: {
          ...prev.profile,
          examTargetDate,
        },
      });
    },
    [commitState]
  );

  const importSaveJsonDetailed = useCallback(
    (raw: string): ImportValidationResult | null => {
      const validated = validateImportJsonDetailed(raw);
      if (!validated) return null;
      commitState(validated.state);
      savePersistedState(validated.state);
      return validated;
    },
    [commitState]
  );

  const importSaveJson = useCallback(
    (raw: string): boolean => {
      return importSaveJsonDetailed(raw) !== null;
    },
    [importSaveJsonDetailed]
  );

  const completeLesson = useCallback(
    (lessonId: string, score: number, maxScore: number) => {
      const prev = stateRef.current;
      const now = new Date();
      const todayStr = formatIsoDate(now);
      const existing = prev.completedLessons[lessonId];
      const firstTime = !existing?.completed;
      const bestScore = Math.max(existing?.bestCheckScore ?? 0, score);
      const xpGain = firstTime ? 80 : 20;
      const creditGain = firstTime ? 45 : 10;

      const draft: PersistedState = {
        ...prev,
        profile: {
          ...prev.profile,
          xp: prev.profile.xp + xpGain,
          credits: prev.profile.credits + creditGain,
        },
        completedLessons: {
          ...prev.completedLessons,
          [lessonId]: {
            completed: true,
            bestCheckScore: bestScore,
            maxCheckScore: maxScore,
            completedAt: todayStr,
          },
        },
        dailyActivity: applyDailyActivityDelta(prev.dailyActivity, now, {
          lessonsCompleted: 1,
          xpEarned: xpGain,
        }),
      };
      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      flushProgressionEffects(effects);
    },
    [commitState, flushProgressionEffects]
  );

  const updateProjectPlan = useCallback(
    (partial: Partial<ProjectPlanDraft>) => {
      const prev = stateRef.current;
      commitState({
        ...prev,
        projectPlan: {
          ...prev.projectPlan,
          ...partial,
          hours: partial.hours
            ? { ...prev.projectPlan.hours, ...partial.hours }
            : prev.projectPlan.hours,
          checklist: partial.checklist
            ? { ...prev.projectPlan.checklist, ...partial.checklist }
            : prev.projectPlan.checklist,
        },
      });
    },
    [commitState]
  );

  const rateFachgespraechCard = useCallback(
    (cardId: string, rating: FachgespraechConfidence) => {
      const prev = stateRef.current;
      const isNew = !prev.fachgespraechRatings[cardId];
      const xpGain = isNew ? 25 : 8;
      const creditGain = isNew ? 15 : 5;
      const draft: PersistedState = {
        ...prev,
        profile: {
          ...prev.profile,
          xp: prev.profile.xp + xpGain,
          credits: prev.profile.credits + creditGain,
        },
        fachgespraechRatings: {
          ...prev.fachgespraechRatings,
          [cardId]: rating,
        },
      };
      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      flushProgressionEffects(effects);
    },
    [commitState, flushProgressionEffects]
  );

  const recordExamSectionScore = useCallback(
    (sectionId: ExamSectionId, points: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(points)));
      const prev = stateRef.current;
      commitState({
        ...prev,
        examSectionScores: {
          ...prev.examSectionScores,
          [sectionId]: clamped,
        },
      });
    },
    [commitState]
  );

  const recordWeeklyBossResult = useCallback(
    (weekKey: string, scorePct: number) => {
      const prev = stateRef.current;
      const now = new Date();
      const todayStr = formatIsoDate(now);
      const clamped = Math.max(0, Math.min(100, Math.round(scorePct)));
      const passed = clamped >= 60;
      const rack = computeRackStats(prev.datacenter.installedSlots);
      const xpAwarded = Math.round((passed ? 260 : 90) * rack.xpMultiplier);
      const creditsAwarded = Math.round((passed ? 180 : 45) * rack.creditMultiplier);
      const existing = prev.weeklyBossCleared[weekKey];

      const draft: PersistedState = {
        ...prev,
        profile: {
          ...prev.profile,
          xp: prev.profile.xp + xpAwarded,
          credits: prev.profile.credits + creditsAwarded,
          incidentsSolved: prev.profile.incidentsSolved + (passed ? 1 : 0),
        },
        activityHeatmap: {
          ...prev.activityHeatmap,
          [todayStr]: (prev.activityHeatmap[todayStr] ?? 0) + 5,
        },
        dailyActivity: applyDailyActivityDelta(prev.dailyActivity, now, {
          questionsAnswered: 5,
          questionsCorrect: Math.round((clamped / 100) * 5),
          gamesPlayed: 1,
          xpEarned: xpAwarded,
        }),
        minigameStats: applyMinigameStatUpdate(prev.minigameStats, 'weekly-boss', {
          attempts: 5,
          correct: Math.round((clamped / 100) * 5),
          score: clamped,
          dateStr: todayStr,
        }),
        weeklyBossCleared: {
          ...prev.weeklyBossCleared,
          [weekKey]: {
            scorePct: Math.max(existing?.scorePct ?? 0, clamped),
            completedAt: todayStr,
          },
        },
      };

      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      flushProgressionEffects(effects);
      return { xpAwarded, creditsAwarded };
    },
    [commitState, flushProgressionEffects]
  );

  const resetAllProgress = useCallback(() => {
    const fresh = createDefaultState();
    commitState(fresh);
    savePersistedState(fresh);
    setActiveView('dashboard');
  }, [commitState, setActiveView]);

  const toggleLessonBookmark = useCallback(
    (lessonId: string) => {
      const prev = stateRef.current;
      const exists = prev.lessonBookmarks.includes(lessonId);
      commitState({
        ...prev,
        lessonBookmarks: exists
          ? prev.lessonBookmarks.filter((id) => id !== lessonId)
          : [...prev.lessonBookmarks, lessonId],
      });
    },
    [commitState]
  );

  const setReaderFontSize = useCallback(
    (size: ReaderFontSize) => {
      const prev = stateRef.current;
      commitState({
        ...prev,
        readerFontSize: size,
      });
    },
    [commitState]
  );

  const saveLessonNote = useCallback(
    (lessonId: string, text: string) => {
      const prev = stateRef.current;
      const cleaned = text.slice(0, 1500);
      const nextNotes = { ...prev.lessonNotes };
      if (cleaned.trim().length === 0) {
        delete nextNotes[lessonId];
      } else {
        nextNotes[lessonId] = cleaned;
      }
      commitState({
        ...prev,
        lessonNotes: nextNotes,
      });
    },
    [commitState]
  );

  const toggleLessonObjective = useCallback(
    (lessonId: string, objectiveIdx: number) => {
      const prev = stateRef.current;
      const cur = prev.lessonObjectivesChecked[lessonId] ?? [];
      const exists = cur.includes(objectiveIdx);
      const nextList = exists
        ? cur.filter((i) => i !== objectiveIdx)
        : [...cur, objectiveIdx].sort((a, b) => a - b);
      const nextMap = { ...prev.lessonObjectivesChecked };
      if (nextList.length === 0) {
        delete nextMap[lessonId];
      } else {
        nextMap[lessonId] = nextList;
      }
      commitState({
        ...prev,
        lessonObjectivesChecked: nextMap,
      });
    },
    [commitState]
  );

  const markLessonInlineSolved = useCallback(
    (lessonId: string, activityId: string) => {
      const prev = stateRef.current;
      const cur = prev.lessonInlineSolved[lessonId] ?? [];
      if (cur.includes(activityId)) return;
      commitState({
        ...prev,
        lessonInlineSolved: {
          ...prev.lessonInlineSolved,
          [lessonId]: [...cur, activityId],
        },
      });
    },
    [commitState]
  );

  const recordArcadeResult = useCallback(
    (params: {
      gameId: ArcadeGameId;
      score: number;
      xpEarned: number;
      bestMetric?: string;
    }) => {
      const prev = stateRef.current;
      const now = new Date();
      const todayStr = formatIsoDate(now);
      const cleanScore = Math.max(0, Math.round(params.score));
      const xpAwarded = Math.max(0, Math.round(params.xpEarned));
      const existing = prev.arcade.records[params.gameId];
      const isNewHighScore = cleanScore > (existing?.highScore ?? 0);

      const nextRecord = {
        highScore: Math.max(existing?.highScore ?? 0, cleanScore),
        plays: (existing?.plays ?? 0) + 1,
        bestMetric: isNewHighScore
          ? params.bestMetric ?? existing?.bestMetric
          : existing?.bestMetric ?? params.bestMetric,
        lastPlayedDate: todayStr,
      };

      const draft: PersistedState = {
        ...prev,
        profile: {
          ...prev.profile,
          xp: prev.profile.xp + xpAwarded,
        },
        activityHeatmap: {
          ...prev.activityHeatmap,
          [todayStr]: (prev.activityHeatmap[todayStr] ?? 0) + 1,
        },
        dailyActivity: applyDailyActivityDelta(prev.dailyActivity, now, {
          gamesPlayed: 1,
          xpEarned: xpAwarded,
        }),
        arcade: {
          ...prev.arcade,
          totalXpEarned: prev.arcade.totalXpEarned + xpAwarded,
          records: {
            ...prev.arcade.records,
            [params.gameId]: nextRecord,
          },
        },
      };

      const { nextState, effects } = computeNextWithProgression(prev, draft);
      commitState(nextState);
      flushProgressionEffects(effects);
      return { xpAwarded, isNewHighScore };
    },
    [commitState, flushProgressionEffects]
  );

  const saveOsiClickerState = useCallback(
    (snapshot: OsiClickerSaveState, xpDelta = 0) => {
      const prev = stateRef.current;
      const now = new Date();
      const todayStr = formatIsoDate(now);
      const xpAwarded = Math.max(0, Math.round(xpDelta));
      const score = Math.floor(snapshot.totalBytes);
      const existing = prev.arcade.records['osi-clicker'];

      const draft: PersistedState = {
        ...prev,
        profile: {
          ...prev.profile,
          xp: prev.profile.xp + xpAwarded,
        },
        dailyActivity:
          xpAwarded > 0
            ? applyDailyActivityDelta(prev.dailyActivity, now, { xpEarned: xpAwarded })
            : prev.dailyActivity,
        arcade: {
          ...prev.arcade,
          totalXpEarned: prev.arcade.totalXpEarned + xpAwarded,
          osiClicker: snapshot,
          records: {
            ...prev.arcade.records,
            'osi-clicker': {
              highScore: Math.max(existing?.highScore ?? 0, score),
              plays: Math.max(1, existing?.plays ?? 1),
              bestMetric: `L${Math.max(...snapshot.unlockedLayers)} · ${snapshot.solvedChallenges} OSI`,
              lastPlayedDate: todayStr,
            },
          },
        },
      };

      if (xpAwarded > 0) {
        const { nextState, effects } = computeNextWithProgression(prev, draft);
        commitState(nextState);
        flushProgressionEffects(effects);
      } else {
        commitState(draft);
      }
    },
    [commitState, flushProgressionEffects]
  );

  const toastValue = useMemo<ToastContextValue>(
    () => ({ toasts, pushToast, dismissToast }),
    [toasts, pushToast, dismissToast]
  );

  const value = useMemo<GameStoreContextValue>(
    () => ({
      state,
      activeView,
      navigationRevision,
      setActiveView,
      launchConfig,
      launchGame,
      toasts,
      pushToast,
      dismissToast,
      recordQuestionResult,
      recordExamSubmission,
      recordMinigameReward,
      recordArcadeResult,
      saveOsiClickerState,
      updateBestCombo,
      rateFlashcard,
      addQuestionToFlashcards,
      claimDailyMission,
      buyHardware,
      installHardware,
      uninstallHardware,
      completeLesson,
      toggleLessonBookmark,
      setReaderFontSize,
      saveLessonNote,
      toggleLessonObjective,
      markLessonInlineSolved,
      updateProjectPlan,
      rateFachgespraechCard,
      recordExamSectionScore,
      recordWeeklyBossResult,
      updateSettings,
      setLanguage,
      setStudyTrack,
      setAccentColor,
      setColorMode,
      toggleColorMode,
      setLofiStation,
      setDisplayName,
      setExamTargetDate,
      importSaveJson,
      importSaveJsonDetailed,
      resetAllProgress,
    }),
    [
      state,
      activeView,
      navigationRevision,
      setActiveView,
      launchConfig,
      launchGame,
      toasts,
      pushToast,
      dismissToast,
      recordQuestionResult,
      recordExamSubmission,
      recordMinigameReward,
      recordArcadeResult,
      saveOsiClickerState,
      updateBestCombo,
      rateFlashcard,
      addQuestionToFlashcards,
      claimDailyMission,
      buyHardware,
      installHardware,
      uninstallHardware,
      completeLesson,
      toggleLessonBookmark,
      setReaderFontSize,
      saveLessonNote,
      toggleLessonObjective,
      markLessonInlineSolved,
      updateProjectPlan,
      rateFachgespraechCard,
      recordExamSectionScore,
      recordWeeklyBossResult,
      updateSettings,
      setLanguage,
      setStudyTrack,
      setAccentColor,
      setColorMode,
      toggleColorMode,
      setLofiStation,
      setDisplayName,
      setExamTargetDate,
      importSaveJson,
      importSaveJsonDetailed,
      resetAllProgress,
    ]
  );

  return React.createElement(
    ToastContext.Provider,
    { value: toastValue },
    React.createElement(GameStoreContext.Provider, { value }, children)
  );
}

export function useToasts(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToasts must be used inside GameStoreProvider');
  }
  return ctx;
}

export function useGameStore(): GameStoreContextValue {
  const ctx = useContext(GameStoreContext);
  if (!ctx) {
    throw new Error('useGameStore must be used inside GameStoreProvider');
  }
  return ctx;
}
