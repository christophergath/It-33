import type {
  AnalyticsTimeframe,
  AppView,
  ExamAttemptRecord,
  ExamSectionId,
  LocalizedText,
  MinigameId,
  PersistedState,
  TimeOfDaySlot,
} from '../types/core';
import type { ClassroomLesson, ClassroomSubjectId } from '../types/classroom';
import type { ModuleId, Question } from '../types/curriculum';
import {
  computeAllModuleMastery,
  computeConceptWeaknesses,
  computeTrackReadiness,
  getWeakestModules,
  type ConceptWeakness,
  type ModuleMasteryMetrics,
} from './masteryEngine';
import { evaluateIhkOverallPass, gradeIhkPoints } from './examGrader';
import { addDaysToDate, formatIsoDate, isCardDue, isLeechCard } from './sm2Engine';
import { MODULES } from '../data/modules';
import type { GameLaunchConfig } from '../store/useGameStore';

export interface DailySeriesPoint {
  date: string;
  label: string;
  studyMinutes: number;
  questionsAnswered: number;
  questionsCorrect: number;
  accuracyPct: number;
  xpEarned: number;
  activityCount: number;
}

export interface TimeOfDaySummary {
  slot: TimeOfDaySlot;
  label: LocalizedText;
  hoursRange: string;
  studyMinutes: number;
  questionsAnswered: number;
  questionsCorrect: number;
  accuracyPct: number;
}

export interface WeekdaySummary {
  dayIndex: number; // 0 = Mon .. 6 = Sun
  label: LocalizedText;
  studyMinutes: number;
  activityCount: number;
  activeDays: number;
}

export interface TimeframeAnalytics {
  timeframe: AnalyticsTimeframe;
  studySeconds: number;
  studyMinutes: number;
  questionsAnswered: number;
  questionsCorrect: number;
  accuracyPct: number;
  flashcardsReviewed: number;
  lessonsCompleted: number;
  gamesPlayed: number;
  xpEarned: number;
  activeDays: number;
  totalDaysInWindow: number;
  consistencyPct: number;
  avgMinutesPerActiveDay: number;
  dailySeries: DailySeriesPoint[];
  heatmapDays: Array<{ date: string; count: number; studyMinutes: number; xpEarned: number }>;
  timeOfDay: TimeOfDaySummary[];
  bestTimeOfDay: TimeOfDaySummary | null;
  weekdays: WeekdaySummary[];
  bestWeekday: WeekdaySummary | null;
}

export interface IhkAreaForecast {
  sectionId: ExamSectionId;
  label: LocalizedText;
  weightPct: number;
  points: number;
  grade: number;
  gradeInteger: number;
  passed: boolean;
  source: 'exam' | 'estimated';
  isSperrfach?: boolean;
}

export interface IhkForecastSummary {
  weightedPoints: number;
  grade: number;
  gradeInteger: number;
  gradeLabel: LocalizedText;
  passed: boolean;
  sperrfachFailed: boolean;
  reasons: LocalizedText[];
  confidence: 'low' | 'medium' | 'high';
  areas: IhkAreaForecast[];
  pointsToPass: number;
  pointsToNextGrade: number;
  nextGradeTargetLabel: LocalizedText | null;
  examTrendDelta: number | null;
}

export interface MemoryHealthSummary {
  totalCards: number;
  newCount: number;
  learningCount: number;
  consolidatingCount: number;
  masteredCount: number;
  dueTodayCount: number;
  leechCount: number;
  avgEaseFactor: number;
  retentionScorePct: number;
  upcomingDue7Days: Array<{ date: string; dayOffset: number; count: number }>;
  activeMistakes: number;
  mistakesResolved: number;
  mistakesAdded: number;
  recoveryRatePct: number;
  confidenceStats: {
    highCorrect: number;
    highWrong: number;
    lowCorrect: number;
    lowWrong: number;
    calibrationPct: number | null;
  };
}

export interface SubjectProgressItem {
  subjectId: ClassroomSubjectId;
  completed: number;
  total: number;
  percent: number;
  avgCheckPct: number | null;
  nextLessonId: string | null;
}

export interface MinigameOverviewItem {
  gameId: MinigameId;
  title: LocalizedText;
  targetView: AppView;
  sessions: number;
  accuracyPct: number | null;
  bestScore: number;
  bestUnit: LocalizedText;
  lastPlayedDate: string | null;
  trend: 'up' | 'steady' | 'down' | 'new';
  recentScores: number[];
}

export interface CoachInsight {
  id: string;
  tone: 'celebrate' | 'growth' | 'focus' | 'rhythm';
  category: LocalizedText;
  title: LocalizedText;
  observation: LocalizedText;
  whyItHelps: LocalizedText;
  ctaLabel: LocalizedText;
  targetView: AppView;
  launchConfig?: GameLaunchConfig;
}

const TIME_OF_DAY_META: Array<{ slot: TimeOfDaySlot; label: LocalizedText; hoursRange: string }> = [
  { slot: 'morning', label: { de: 'Morgen', en: 'Morning' }, hoursRange: '05–11' },
  { slot: 'afternoon', label: { de: 'Nachmittag', en: 'Afternoon' }, hoursRange: '12–16' },
  { slot: 'evening', label: { de: 'Abend', en: 'Evening' }, hoursRange: '17–21' },
  { slot: 'night', label: { de: 'Spät', en: 'Late' }, hoursRange: '22–04' },
];

const WEEKDAY_LABELS: LocalizedText[] = [
  { de: 'Mo', en: 'Mon' },
  { de: 'Di', en: 'Tue' },
  { de: 'Mi', en: 'Wed' },
  { de: 'Do', en: 'Thu' },
  { de: 'Fr', en: 'Fri' },
  { de: 'Sa', en: 'Sat' },
  { de: 'So', en: 'Sun' },
];

function getIsoWeekdayIndex(date: Date): number {
  const jsDay = date.getDay(); // 0=Sun..6=Sat
  return jsDay === 0 ? 6 : jsDay - 1;
}

export function formatDurationCompact(totalSeconds: number, lang: 'de' | 'en'): string {
  const mins = Math.round(totalSeconds / 60);
  if (mins <= 0) return lang === 'de' ? '0 Min.' : '0 min';
  if (mins < 60) return lang === 'de' ? `${mins} Min.` : `${mins} min`;
  const h = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem > 0 ? `${h}h ${rem}m` : `${h}h`;
}

export function computeTimeframeAnalytics(
  state: PersistedState,
  timeframe: AnalyticsTimeframe,
  today: Date = new Date()
): TimeframeAnalytics {
  const windowDays = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : 42;
  const chartDays = timeframe === '7d' ? 7 : timeframe === '30d' ? 14 : 30;

  const dateKeysInWindow: string[] = [];
  for (let i = windowDays - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i, 12, 0, 0);
    dateKeysInWindow.push(formatIsoDate(d));
  }

  const allKeys = Array.from(
    new Set([...Object.keys(state.dailyActivity), ...Object.keys(state.activityHeatmap)])
  ).sort();

  const keysToAggregate = timeframe === 'all' ? allKeys : dateKeysInWindow;

  let studySeconds = 0;
  let questionsAnswered = 0;
  let questionsCorrect = 0;
  let flashcardsReviewed = 0;
  let lessonsCompleted = 0;
  let gamesPlayed = 0;
  let xpEarned = 0;
  let activeDays = 0;

  const slotTotals: Record<
    TimeOfDaySlot,
    { studySeconds: number; questionsAnswered: number; questionsCorrect: number }
  > = {
    morning: { studySeconds: 0, questionsAnswered: 0, questionsCorrect: 0 },
    afternoon: { studySeconds: 0, questionsAnswered: 0, questionsCorrect: 0 },
    evening: { studySeconds: 0, questionsAnswered: 0, questionsCorrect: 0 },
    night: { studySeconds: 0, questionsAnswered: 0, questionsCorrect: 0 },
  };

  const weekdayTotals = WEEKDAY_LABELS.map((label, dayIndex) => ({
    dayIndex,
    label,
    studySeconds: 0,
    activityCount: 0,
    activeDays: 0,
  }));

  for (const key of keysToAggregate) {
    const entry = state.dailyActivity[key];
    const heatCount = state.activityHeatmap[key] ?? 0;
    const dayQuestions = entry ? Math.max(entry.questionsAnswered, heatCount) : heatCount;
    const dayActivity = entry
      ? dayQuestions + entry.flashcardsReviewed + entry.lessonsCompleted * 3 + entry.gamesPlayed
      : heatCount;

    if (entry) {
      studySeconds += entry.studySeconds;
      questionsAnswered += entry.questionsAnswered;
      questionsCorrect += entry.questionsCorrect;
      flashcardsReviewed += entry.flashcardsReviewed;
      lessonsCompleted += entry.lessonsCompleted;
      gamesPlayed += entry.gamesPlayed;
      xpEarned += entry.xpEarned;

      for (const meta of TIME_OF_DAY_META) {
        const b = entry.timeOfDay[meta.slot];
        if (!b) continue;
        slotTotals[meta.slot].studySeconds += b.studySeconds;
        slotTotals[meta.slot].questionsAnswered += b.questionsAnswered;
        slotTotals[meta.slot].questionsCorrect += b.questionsCorrect;
      }
    } else if (heatCount > 0) {
      questionsAnswered += heatCount;
    }

    if (dayActivity > 0 || (entry && entry.studySeconds >= 30)) {
      activeDays += 1;
      const parts = key.split('-').map(Number);
      if (parts.length === 3) {
        const dt = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
        if (!Number.isNaN(dt.getTime())) {
          const wd = getIsoWeekdayIndex(dt);
          weekdayTotals[wd].studySeconds += entry?.studySeconds ?? 0;
          weekdayTotals[wd].activityCount += dayActivity;
          weekdayTotals[wd].activeDays += 1;
        }
      }
    }
  }

  // Fallback for 'all' timeframe so total accuracy/study minutes match profile totals seamlessly
  if (timeframe === 'all') {
    if (state.profile.totalQuestionsAnswered > questionsAnswered) {
      questionsAnswered = state.profile.totalQuestionsAnswered;
      questionsCorrect = state.profile.totalCorrect;
    }
    if (state.profile.totalStudyMinutes * 60 > studySeconds) {
      studySeconds = state.profile.totalStudyMinutes * 60;
    }
  }

  const accuracyPct =
    questionsAnswered > 0 ? Math.min(100, Math.round((questionsCorrect / questionsAnswered) * 100)) : 0;

  const effectiveTotalDays =
    timeframe === 'all' ? Math.max(activeDays, Math.min(30, allKeys.length || 1)) : windowDays;
  const consistencyPct =
    effectiveTotalDays > 0 ? Math.min(100, Math.round((activeDays / effectiveTotalDays) * 100)) : 0;

  const studyMinutes = Math.round(studySeconds / 60);
  const avgMinutesPerActiveDay = activeDays > 0 ? Math.round(studyMinutes / activeDays) : 0;

  // Build daily series for bar chart
  const dailySeries: DailySeriesPoint[] = [];
  for (let i = chartDays - 1; i >= 0; i--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i, 12, 0, 0);
    const iso = formatIsoDate(d);
    const entry = state.dailyActivity[iso];
    const heat = state.activityHeatmap[iso] ?? 0;
    const qAns = entry?.questionsAnswered ?? heat;
    const qCor = entry?.questionsCorrect ?? 0;
    const actCount = entry
      ? Math.max(heat, entry.questionsAnswered) + entry.flashcardsReviewed + entry.lessonsCompleted * 2
      : heat;
    dailySeries.push({
      date: iso,
      label: `${d.getDate()}.${d.getMonth() + 1}.`,
      studyMinutes: entry ? Math.round(entry.studySeconds / 60) : 0,
      questionsAnswered: qAns,
      questionsCorrect: qCor,
      accuracyPct: qAns > 0 ? Math.round((qCor / qAns) * 100) : 0,
      xpEarned: entry?.xpEarned ?? 0,
      activityCount: actCount,
    });
  }

  // Build heatmap days (7d -> 7, 30d -> 30, all -> 42 = 6 full weeks)
  const heatmapDays = dateKeysInWindow.map((iso) => {
    const entry = state.dailyActivity[iso];
    const heat = state.activityHeatmap[iso] ?? 0;
    const count = entry
      ? Math.max(heat, entry.questionsAnswered + entry.flashcardsReviewed + entry.lessonsCompleted * 2)
      : heat;
    return {
      date: iso,
      count,
      studyMinutes: entry ? Math.round(entry.studySeconds / 60) : 0,
      xpEarned: entry?.xpEarned ?? 0,
    };
  });

  const timeOfDay: TimeOfDaySummary[] = TIME_OF_DAY_META.map((meta) => {
    const t = slotTotals[meta.slot];
    return {
      slot: meta.slot,
      label: meta.label,
      hoursRange: meta.hoursRange,
      studyMinutes: Math.round(t.studySeconds / 60),
      questionsAnswered: t.questionsAnswered,
      questionsCorrect: t.questionsCorrect,
      accuracyPct:
        t.questionsAnswered > 0 ? Math.round((t.questionsCorrect / t.questionsAnswered) * 100) : 0,
    };
  });

  const activeTimeSlots = timeOfDay.filter((s) => s.studyMinutes > 0 || s.questionsAnswered >= 3);
  const bestTimeOfDay =
    activeTimeSlots.length > 0
      ? [...activeTimeSlots].sort(
          (a, b) =>
            b.accuracyPct * 0.5 +
            b.studyMinutes * 2 +
            b.questionsAnswered -
            (a.accuracyPct * 0.5 + a.studyMinutes * 2 + a.questionsAnswered)
        )[0]
      : null;

  const weekdays: WeekdaySummary[] = weekdayTotals.map((w) => ({
    dayIndex: w.dayIndex,
    label: w.label,
    studyMinutes: Math.round(w.studySeconds / 60),
    activityCount: w.activityCount,
    activeDays: w.activeDays,
  }));

  const activeWeekdays = weekdays.filter((w) => w.activityCount > 0 || w.studyMinutes > 0);
  const bestWeekday =
    activeWeekdays.length > 0
      ? [...activeWeekdays].sort(
          (a, b) => b.activityCount + b.studyMinutes - (a.activityCount + a.studyMinutes)
        )[0]
      : null;

  return {
    timeframe,
    studySeconds,
    studyMinutes,
    questionsAnswered,
    questionsCorrect,
    accuracyPct,
    flashcardsReviewed,
    lessonsCompleted,
    gamesPlayed,
    xpEarned,
    activeDays,
    totalDaysInWindow: effectiveTotalDays,
    consistencyPct,
    avgMinutesPerActiveDay,
    dailySeries,
    heatmapDays,
    timeOfDay,
    bestTimeOfDay,
    weekdays,
    bestWeekday,
  };
}

export function computeIhkForecast(
  state: PersistedState,
  allQuestions: Question[]
): IhkForecastSummary {
  const allMetrics = computeAllModuleMastery(state.moduleStats, allQuestions, 'ALL');
  const byMod = new Map(allMetrics.map((m) => [m.moduleId, m]));
  const avgMods = (ids: ModuleId[]) => {
    const list = ids.map((id) => byMod.get(id)?.masteryPct ?? 0);
    return Math.round(list.reduce((a, b) => a + b, 0) / Math.max(1, list.length));
  };

  const ap1Est = computeTrackReadiness(state.moduleStats, allQuestions, 'AP1').readinessPct;
  const ap2Part1Est = avgMods(['M1', 'M2', 'M3', 'M4']);
  const ap2Part2Est = avgMods(['M5', 'M6', 'M7']);
  const wisoEst = byMod.get('M8')?.masteryPct ?? 0;

  // Estimate Project readiness from checklist + Fachgespräch ratings + AP2 average
  const checklistValues = Object.values(state.projectPlan.checklist);
  const checklistPct =
    checklistValues.length > 0
      ? Math.round((checklistValues.filter(Boolean).length / checklistValues.length) * 100)
      : 0;
  const fgValues = Object.values(state.fachgespraechRatings);
  const fgPct =
    fgValues.length > 0
      ? Math.round(
          fgValues.reduce(
            (acc, r) => acc + (r === 'solid' ? 92 : r === 'review' ? 68 : 40),
            0
          ) / fgValues.length
        )
      : null;
  const ap2TechAvg = Math.round((ap2Part1Est + ap2Part2Est) / 2);
  const projectEst =
    fgPct !== null
      ? Math.round(checklistPct * 0.35 + fgPct * 0.4 + ap2TechAvg * 0.25)
      : Math.round(checklistPct * 0.45 + ap2TechAvg * 0.55);

  const saved = state.examSectionScores;
  const scores: Record<ExamSectionId, number> = {
    ap1: typeof saved.ap1 === 'number' ? saved.ap1 : ap1Est,
    ap2_part1: typeof saved.ap2_part1 === 'number' ? saved.ap2_part1 : ap2Part1Est,
    ap2_part2: typeof saved.ap2_part2 === 'number' ? saved.ap2_part2 : ap2Part2Est,
    ap2_wiso: typeof saved.ap2_wiso === 'number' ? saved.ap2_wiso : wisoEst,
    ap2_project: typeof saved.ap2_project === 'number' ? saved.ap2_project : projectEst,
  };

  const overall = evaluateIhkOverallPass(scores);

  const areaSpecs: Array<{
    sectionId: ExamSectionId;
    label: LocalizedText;
    weightPct: number;
    isSperrfach?: boolean;
  }> = [
    {
      sectionId: 'ap1',
      label: { de: 'AP1 · IT-Arbeitsplatz', en: 'AP1 · IT Workplace' },
      weightPct: 20,
    },
    {
      sectionId: 'ap2_part1',
      label: { de: 'AP2 · Planen & Umsetzen', en: 'AP2 · Planning & Build' },
      weightPct: 10,
    },
    {
      sectionId: 'ap2_part2',
      label: { de: 'AP2 · Betrieb & Security', en: 'AP2 · Ops & Security' },
      weightPct: 10,
    },
    {
      sectionId: 'ap2_wiso',
      label: { de: 'AP2 · WiSo & Recht', en: 'AP2 · Business & Law' },
      weightPct: 10,
    },
    {
      sectionId: 'ap2_project',
      label: { de: 'AP2 · Projekt & Fachgespräch', en: 'AP2 · Capstone & Oral' },
      weightPct: 50,
      isSperrfach: true,
    },
  ];

  const areas: IhkAreaForecast[] = areaSpecs.map((spec) => {
    const pts = scores[spec.sectionId];
    const g = gradeIhkPoints(pts);
    return {
      sectionId: spec.sectionId,
      label: spec.label,
      weightPct: spec.weightPct,
      points: pts,
      grade: g.grade,
      gradeInteger: g.gradeInteger,
      passed: g.passed,
      source: typeof saved[spec.sectionId] === 'number' ? 'exam' : 'estimated',
      isSperrfach: spec.isSperrfach,
    };
  });

  const savedCount = Object.keys(saved).length;
  const totalQ = state.profile.totalQuestionsAnswered;
  const confidence: 'low' | 'medium' | 'high' =
    savedCount >= 3 || (totalQ >= 80 && state.profile.examsCompleted >= 2)
      ? 'high'
      : totalQ >= 20 || savedCount >= 1
        ? 'medium'
        : 'low';

  const thresholds: Array<{ min: number; label: LocalizedText }> = [
    { min: 50, label: { de: 'Note 4 (Ausreichend)', en: 'Grade 4 (Sufficient)' } },
    { min: 67, label: { de: 'Note 3 (Befriedigend)', en: 'Grade 3 (Satisfactory)' } },
    { min: 81, label: { de: 'Note 2 (Gut)', en: 'Grade 2 (Good)' } },
    { min: 92, label: { de: 'Note 1 (Sehr gut)', en: 'Grade 1 (Very Good)' } },
  ];
  const nextThreshold = thresholds.find((th) => th.min > overall.weightedPoints) ?? null;

  let examTrendDelta: number | null = null;
  if (state.examHistory.length >= 2) {
    const recent = state.examHistory[state.examHistory.length - 1];
    const previous = state.examHistory[state.examHistory.length - 2];
    examTrendDelta = recent.scorePct - previous.scorePct;
  }

  return {
    weightedPoints: overall.weightedPoints,
    grade: overall.grade.grade,
    gradeInteger: overall.grade.gradeInteger,
    gradeLabel: overall.grade.label,
    passed: overall.passed,
    sperrfachFailed: overall.sperrfachFailed,
    reasons: overall.reasons,
    confidence,
    areas,
    pointsToPass: Math.max(0, 50 - overall.weightedPoints),
    pointsToNextGrade: nextThreshold ? nextThreshold.min - overall.weightedPoints : 0,
    nextGradeTargetLabel: nextThreshold ? nextThreshold.label : null,
    examTrendDelta,
  };
}

export function computeMemoryHealth(
  state: PersistedState,
  today: Date = new Date()
): MemoryHealthSummary {
  const cards = Object.values(state.sm2Cards);
  let newCount = 0;
  let learningCount = 0;
  let consolidatingCount = 0;
  let masteredCount = 0;
  let dueTodayCount = 0;
  let leechCount = 0;
  let easeSum = 0;
  let reviewedCardsCount = 0;

  for (const card of cards) {
    const reviewed = card.repetitions > 0 || Boolean(card.lastReviewedDate);
    if (!reviewed) {
      newCount += 1;
    } else if (card.interval >= 14) {
      masteredCount += 1;
    } else if (card.interval > 2) {
      consolidatingCount += 1;
    } else {
      learningCount += 1;
    }

    if (reviewed) {
      reviewedCardsCount += 1;
      easeSum += card.easeFactor;
      if (isCardDue(card, today)) dueTodayCount += 1;
    }
    if (isLeechCard(card)) leechCount += 1;
  }

  const avgEaseFactor =
    reviewedCardsCount > 0 ? Number((easeSum / reviewedCardsCount).toFixed(2)) : 2.5;
  const retentionScorePct =
    reviewedCardsCount > 0
      ? Math.round(((masteredCount + consolidatingCount * 0.7 + learningCount * 0.3) / reviewedCardsCount) * 100)
      : 0;

  const upcomingDue7Days = Array.from({ length: 7 }, (_, dayOffset) => {
    const targetIso = addDaysToDate(today, dayOffset);
    const count = cards.filter((c) => {
      const reviewed = c.repetitions > 0 || Boolean(c.lastReviewedDate);
      if (!reviewed) return false;
      if (dayOffset === 0) return c.nextReviewDate <= targetIso;
      return c.nextReviewDate === targetIso;
    }).length;
    return { date: targetIso, dayOffset, count };
  });

  const activeMistakes = state.mistakeVault.length;
  const mistakesResolved = state.learningTelemetry.mistakesResolved;
  const mistakesAdded = Math.max(state.learningTelemetry.mistakesAdded, activeMistakes + mistakesResolved);
  const recoveryDenom = activeMistakes + mistakesResolved;
  const recoveryRatePct =
    recoveryDenom > 0 ? Math.round((mistakesResolved / recoveryDenom) * 100) : 100;

  const { highConfidenceCorrect, highConfidenceWrong, lowConfidenceCorrect, lowConfidenceWrong } =
    state.learningTelemetry;
  const totalConfTagged =
    highConfidenceCorrect + highConfidenceWrong + lowConfidenceCorrect + lowConfidenceWrong;
  const calibrationPct =
    totalConfTagged >= 4
      ? Math.round(((highConfidenceCorrect + lowConfidenceWrong) / totalConfTagged) * 100)
      : null;

  return {
    totalCards: cards.length,
    newCount,
    learningCount,
    consolidatingCount,
    masteredCount,
    dueTodayCount,
    leechCount,
    avgEaseFactor,
    retentionScorePct,
    upcomingDue7Days,
    activeMistakes,
    mistakesResolved,
    mistakesAdded,
    recoveryRatePct,
    confidenceStats: {
      highCorrect: highConfidenceCorrect,
      highWrong: highConfidenceWrong,
      lowCorrect: lowConfidenceCorrect,
      lowWrong: lowConfidenceWrong,
      calibrationPct,
    },
  };
}

export function computeClassroomSubjectProgress(
  state: PersistedState,
  lessons: ClassroomLesson[]
): SubjectProgressItem[] {
  const bySubject = new Map<ClassroomSubjectId, ClassroomLesson[]>();
  for (const lesson of lessons) {
    const list = bySubject.get(lesson.subject) ?? [];
    list.push(lesson);
    bySubject.set(lesson.subject, list);
  }

  const results: SubjectProgressItem[] = [];
  for (const [subjectId, list] of bySubject.entries()) {
    const sorted = [...list].sort((a, b) => a.order - b.order);
    let completed = 0;
    let checkPctSum = 0;
    let checkCount = 0;
    let nextLessonId: string | null = null;

    for (const lesson of sorted) {
      const prog = state.completedLessons[lesson.id];
      if (prog?.completed) {
        completed += 1;
        if (prog.maxCheckScore > 0) {
          checkPctSum += Math.round((prog.bestCheckScore / prog.maxCheckScore) * 100);
          checkCount += 1;
        }
      } else if (!nextLessonId) {
        nextLessonId = lesson.id;
      }
    }

    results.push({
      subjectId,
      completed,
      total: sorted.length,
      percent: sorted.length > 0 ? Math.round((completed / sorted.length) * 100) : 0,
      avgCheckPct: checkCount > 0 ? Math.round(checkPctSum / checkCount) : null,
      nextLessonId: nextLessonId ?? sorted[0]?.id ?? null,
    });
  }

  return results.sort((a, b) => b.percent - a.percent || b.total - a.total);
}

const MINIGAME_META: Array<{
  gameId: MinigameId;
  title: LocalizedText;
  targetView: AppView;
  bestUnit: LocalizedText;
}> = [
  {
    gameId: 'rapid-quiz',
    title: { de: 'Schnellquiz', en: 'Rapid Quiz' },
    targetView: 'game-rapid-quiz',
    bestUnit: { de: '% Treffer', en: '% Acc' },
  },
  {
    gameId: 'subnet-blitz',
    title: { de: 'Subnetting Studio', en: 'Subnetting Studio' },
    targetView: 'game-subnet-blitz',
    bestUnit: { de: 'gelöst', en: 'solved' },
  },
  {
    gameId: 'osi-port',
    title: { de: 'OSI & Ports', en: 'OSI & Ports' },
    targetView: 'game-osi-port',
    bestUnit: { de: '% Genauigkeit', en: '% Accuracy' },
  },
  {
    gameId: 'raid-architect',
    title: { de: 'RAID & USV-Architekt', en: 'RAID & UPS Architect' },
    targetView: 'game-raid-architect',
    bestUnit: { de: '% Treffer', en: '% Hit' },
  },
  {
    gameId: 'incident-terminal',
    title: { de: 'Incident Terminal', en: 'Incident Terminal' },
    targetView: 'game-incident-terminal',
    bestUnit: { de: 'Tickets', en: 'tickets' },
  },
  {
    gameId: 'binary-hex',
    title: { de: 'Binär & Hex Trainer', en: 'Binary & Hex Trainer' },
    targetView: 'game-binary-hex',
    bestUnit: { de: 'Gelöst', en: 'solved' },
  },
  {
    gameId: 'flashcard-forge',
    title: { de: 'Karteikarten (SM-2)', en: 'Flashcards (SM-2)' },
    targetView: 'game-flashcard-forge',
    bestUnit: { de: 'Karten', en: 'cards' },
  },
  {
    gameId: 'weekly-boss',
    title: { de: 'Wochen-Boss', en: 'Weekly Boss' },
    targetView: 'game-weekly-boss',
    bestUnit: { de: '% Score', en: '% score' },
  },
];

function computeTrend(scores: number[]): 'up' | 'steady' | 'down' | 'new' {
  if (scores.length < 4) return 'new';
  const mid = Math.floor(scores.length / 2);
  const firstAvg = scores.slice(0, mid).reduce((a, b) => a + b, 0) / mid;
  const secondAvg = scores.slice(mid).reduce((a, b) => a + b, 0) / (scores.length - mid);
  if (secondAvg - firstAvg >= 6) return 'up';
  if (firstAvg - secondAvg >= 6) return 'down';
  return 'steady';
}

export function computeMinigameOverview(state: PersistedState): MinigameOverviewItem[] {
  return MINIGAME_META.map((meta) => {
    const rec = state.minigameStats[meta.gameId];
    let sessions = rec?.sessions ?? 0;
    let bestScore = rec?.bestScore ?? 0;
    const accuracyPct =
      rec && rec.totalAttempts > 0
        ? Math.min(100, Math.round((rec.totalCorrect / rec.totalAttempts) * 100))
        : null;

    // Preserve legacy counters when minigameStats hasn't been populated yet
    if (meta.gameId === 'subnet-blitz') {
      sessions = Math.max(sessions, state.profile.subnetsSolved);
      bestScore = Math.max(bestScore, state.profile.subnetsSolved);
    } else if (meta.gameId === 'incident-terminal') {
      sessions = Math.max(sessions, state.profile.incidentsSolved);
      bestScore = Math.max(bestScore, state.profile.incidentsSolved);
    } else if (meta.gameId === 'binary-hex') {
      bestScore = Math.max(bestScore, state.profile.binaryBestScore);
      if (bestScore > 0 && sessions === 0) sessions = 1;
    } else if (meta.gameId === 'osi-port' && state.profile.perfectOsiRounds > 0 && sessions === 0) {
      sessions = state.profile.perfectOsiRounds;
      bestScore = 100;
    } else if (meta.gameId === 'weekly-boss') {
      const bossRuns = Object.values(state.weeklyBossCleared);
      if (bossRuns.length > sessions) sessions = bossRuns.length;
      const bossMax = bossRuns.reduce((m, r) => Math.max(m, r.scorePct), 0);
      bestScore = Math.max(bestScore, bossMax);
    } else if (meta.gameId === 'flashcard-forge') {
      const reviewedCount = Object.values(state.sm2Cards).filter(
        (c) => c.repetitions > 0 || Boolean(c.lastReviewedDate)
      ).length;
      bestScore = Math.max(bestScore, reviewedCount);
      if (reviewedCount > 0 && sessions === 0) sessions = reviewedCount;
    }

    return {
      gameId: meta.gameId,
      title: meta.title,
      targetView: meta.targetView,
      sessions,
      accuracyPct,
      bestScore,
      bestUnit: meta.bestUnit,
      lastPlayedDate: rec?.lastPlayedDate ?? null,
      trend: rec ? computeTrend(rec.recentScores) : 'new',
      recentScores: rec?.recentScores ?? [],
    };
  });
}

export function generatePsychologyCoach(
  state: PersistedState,
  ihkForecast: IhkForecastSummary,
  memory: MemoryHealthSummary,
  timeframeStats: TimeframeAnalytics,
  moduleMetrics: ModuleMasteryMetrics[],
  conceptWeaknesses: ConceptWeakness[]
): CoachInsight[] {
  const insights: CoachInsight[] = [];

  // 1. Celebrate real strength (Growth Mindset anchor)
  const answeredModules = moduleMetrics.filter((m) => m.answered >= 3);
  const strongest =
    answeredModules.length > 0
      ? [...answeredModules].sort((a, b) => b.masteryPct - a.masteryPct)[0]
      : null;

  if (memory.mistakesResolved >= 3) {
    insights.push({
      id: 'coach_recovery',
      tone: 'celebrate',
      category: { de: 'Stärke & Fortschritt', en: 'Strength & Growth' },
      title: {
        de: `Du hast bereits ${memory.mistakesResolved} Fehler erfolgreich gemeistert`,
        en: `You already turned ${memory.mistakesResolved} mistakes into strengths`,
      },
      observation: {
        de: `${memory.recoveryRatePct} % deiner früheren Stolpersteine hast du zweimal hintereinander sicher gelöst — genau so entsteht stabiles Langzeitwissen.`,
        en: `You cleared ${memory.recoveryRatePct}% of past stumbling blocks twice in a row — that is how durable long-term memory forms.`,
      },
      whyItHelps: {
        de: 'Aktives Korrigieren von Fehlern verankert Konzepte nachweislich tiefer als bloßes Wiederlesen.',
        en: 'Actively correcting mistakes anchors concepts far deeper than passive rereading.',
      },
      ctaLabel: { de: 'Fehler-Tresor ansehen', en: 'Open Mistake Vault' },
      targetView: 'mistake-vault',
    });
  } else if (strongest) {
    const mod = MODULES.find((m) => m.id === strongest.moduleId)!;
    insights.push({
      id: 'coach_strength',
      tone: 'celebrate',
      category: { de: 'Deine Stärke', en: 'Your Strength' },
      title: {
        de: `${mod.code} ${mod.shortName.de} sitzt schon richtig gut (${strongest.masteryPct} %)`,
        en: `${mod.code} ${mod.shortName.en} is already looking strong (${strongest.masteryPct}%)`,
      },
      observation: {
        de: `Mit ${strongest.accuracyPct} % Trefferquote bei ${strongest.answered} Fragen hast du dir hier ein verlässliches Fundament aufgebaut.`,
        en: `With ${strongest.accuracyPct}% accuracy across ${strongest.answered} questions, you built a solid foundation here.`,
      },
      whyItHelps: {
        de: 'Sichere Themen geben dir in der IHK-Prüfung Ruhe und Zeitpuffer für knifflige Aufgaben.',
        en: 'Reliable topics give you calm momentum and spare time during the real exam.',
      },
      ctaLabel: { de: 'Kurz warmhalten', en: 'Keep It Sharp' },
      targetView: 'game-rapid-quiz',
      launchConfig: { moduleId: strongest.moduleId },
    });
  } else {
    insights.push({
      id: 'coach_welcome',
      tone: 'celebrate',
      category: { de: 'Perfekter Start', en: 'Great Starting Point' },
      title: {
        de: 'Schon 10 Minuten bringen deine persönliche Analyse zum Leuchten',
        en: 'Just 10 minutes bring your personal diagnostics to life',
      },
      observation: {
        de: 'Sobald du ein kurzes Schnellquiz oder eine Lektion absolvierst, erkennt dein Coach Stärken, Tempo, beste Tageszeit und deine IHK-Notenprognose.',
        en: 'Once you finish a short Rapid Quiz or lesson, your coach unlocks strengths, pace, peak study window, and IHK grade forecast.',
      },
      whyItHelps: {
        de: 'Kurze, regelmäßige Einheiten (10–15 Min.) schlagen stundenlanges Pauken vor der Prüfung um Längen.',
        en: 'Short, regular 10–15 min sessions consistently beat last-minute cramming.',
      },
      ctaLabel: { de: 'Erstes 5-Min.-Quiz starten', en: 'Start First 5-Min Quiz' },
      targetView: 'game-rapid-quiz',
      launchConfig: { moduleId: 'MIXED' },
    });
  }

  // 2. Highest-leverage growth opportunity (IHK Exam impact)
  const weakest = getWeakestModules(moduleMetrics, 1)[0];
  const topConceptGap = conceptWeaknesses.find((c) => c.answered >= 2 && c.accuracyPct < 70);

  if (topConceptGap) {
    insights.push({
      id: 'coach_concept_growth',
      tone: 'growth',
      category: { de: 'Größtes Wachstumspotenzial', en: 'Highest Growth Potential' },
      title: {
        de: `Thema „${topConceptGap.tag.toUpperCase()}“ hat den größten schnellen Hebel`,
        en: `Topic "${topConceptGap.tag.toUpperCase()}" offers your quickest score boost`,
      },
      observation: {
        de: `Aktuell ${topConceptGap.accuracyPct} % Treffer (${topConceptGap.correct}/${topConceptGap.answered}). Ein kurzer Blick in die passende Lektion dreht dieses Thema am schnellsten.`,
        en: `Currently ${topConceptGap.accuracyPct}% (${topConceptGap.correct}/${topConceptGap.answered}). One short lesson walkthrough turns this topic around fastest.`,
      },
      whyItHelps: {
        de: 'Erst verstehen, dann abfragen: 5 Minuten Konzept-Klarheit sparen dir später dutzende Wiederholungen.',
        en: 'Understand before drilling: 5 minutes of clarity saves dozens of frustrated retries.',
      },
      ctaLabel: { de: 'Passende Lektion öffnen', en: 'Open Matching Lesson' },
      targetView: 'lessons',
      launchConfig: { lessonId: topConceptGap.recommendedLessonId },
    });
  } else if (weakest) {
    const mod = MODULES.find((m) => m.id === weakest.moduleId)!;
    insights.push({
      id: 'coach_module_growth',
      tone: 'growth',
      category: { de: 'Wachstumspotenzial', en: 'Growth Opportunity' },
      title: {
        de: `${mod.code} ${mod.shortName.de} bringt deiner IHK-Prognose am meisten Plus`,
        en: `${mod.code} ${mod.shortName.en} unlocks the biggest boost to your forecast`,
      },
      observation: {
        de: `Hier stehst du bei ${weakest.masteryPct} % (${weakest.coveragePct} % Themenabdeckung). Schon eine kurze Runde hebt dein Gesamtergebnis spürbar.`,
        en: `Currently at ${weakest.masteryPct}% mastery (${weakest.coveragePct}% topic coverage). Even one short round noticeably lifts your overall score.`,
      },
      whyItHelps: {
        de: 'Ausgeglichene Module schützen dich vor der IHK-Sperrfach-Regel (< 50 Punkte).',
        en: 'Balanced modules protect you from falling below the 50-point IHK threshold.',
      },
      ctaLabel: { de: `${mod.code} jetzt üben`, en: `Practice ${mod.code} Now` },
      targetView: 'game-rapid-quiz',
      launchConfig: { moduleId: weakest.moduleId },
    });
  }

  // 3. Memory window / Spaced Repetition or Confidence Calibration
  if (memory.dueTodayCount >= 3 || memory.leechCount > 0) {
    insights.push({
      id: 'coach_memory',
      tone: 'focus',
      category: { de: 'Gedächtnis-Fenster', en: 'Memory Window' },
      title: {
        de:
          memory.dueTodayCount > 0
            ? `${memory.dueTodayCount} Karteikarten sind heute im optimalen Abruf-Fenster`
            : `${memory.leechCount} hartnäckige Karte(n) verdienen eine frische Eselsbrücke`,
        en:
          memory.dueTodayCount > 0
            ? `${memory.dueTodayCount} flashcards hit their optimal recall window today`
            : `${memory.leechCount} tricky card(s) are ready for a fresh mental hook`,
      },
      observation: {
        de: `Dein Langzeit-Speicher hält aktuell ${memory.masteredCount} gefestigte Karten (${memory.retentionScorePct} % Stabilität).`,
        en: `Your long-term bank currently holds ${memory.masteredCount} mastered cards (${memory.retentionScorePct}% stability).`,
      },
      whyItHelps: {
        de: 'Abruf genau kurz vor dem Vergessen (Testing Effect) verdoppelt die Behaltensdauer.',
        en: 'Recalling right before forgetting (Testing Effect) doubles retention duration.',
      },
      ctaLabel: { de: 'Karteikarten starten', en: 'Review Flashcards' },
      targetView: 'game-flashcard-forge',
    });
  } else if (memory.confidenceStats.lowCorrect >= 3) {
    insights.push({
      id: 'coach_courage',
      tone: 'celebrate',
      category: { de: 'Selbstvertrauen', en: 'Confidence Insight' },
      title: {
        de: 'Du weißt mehr, als du dir selbst zutraust!',
        en: 'You know more than you give yourself credit for!',
      },
      observation: {
        de: `${memory.confidenceStats.lowCorrect} Mal warst du dir unsicher — und lagst trotzdem goldrichtig. Vertraue deinem IT-Bauchgefühl etwas mehr.`,
        en: `${memory.confidenceStats.lowCorrect} times you felt unsure — and still got the right answer. Trust your IT intuition a bit more.`,
      },
      whyItHelps: {
        de: 'Wer eigene Treffer anerkennt, bleibt in der Prüfung ruhiger und verschlimmbessert weniger Antworten.',
        en: 'Recognizing your real competence keeps you calmer and prevents second-guessing right answers.',
      },
      ctaLabel: { de: 'Prüfungs-Check wagen', en: 'Try an Exam Check' },
      targetView: 'game-exam-simulator',
    });
  } else if (memory.confidenceStats.highWrong >= 2) {
    insights.push({
      id: 'coach_hypercorrection',
      tone: 'focus',
      category: { de: 'Aha-Moment nutzen', en: 'Hypercorrection Insight' },
      title: {
        de: `${memory.confidenceStats.highWrong} „Sicher getippt, doch anders“-Fälle entdeckt`,
        en: `${memory.confidenceStats.highWrong} high-confidence surprises detected`,
      },
      observation: {
        de: 'Einige Fragen wirkten vertraut, hatten aber typische IHK-Fangformulierungen. Genau diese Korrekturen merkt sich das Gehirn am allerbesten!',
        en: 'A few questions looked familiar but hid classic IHK phrasing traps. Good news: your brain remembers these corrections best!',
      },
      whyItHelps: {
        de: 'Der psychologische Hypercorrection-Effekt macht genau solche Aha-Momente extrem langlebig.',
        en: 'The Hypercorrection Effect turns surprising mistakes into unusually durable memories.',
      },
      ctaLabel: { de: 'Fehler-Tresor prüfen', en: 'Review Mistake Vault' },
      targetView: 'mistake-vault',
    });
  }

  // 4. Rhythm or Exam Readiness next milestone
  if (timeframeStats.bestTimeOfDay && timeframeStats.studyMinutes >= 5) {
    const best = timeframeStats.bestTimeOfDay;
    insights.push({
      id: 'coach_rhythm',
      tone: 'rhythm',
      category: { de: 'Dein Lernrhythmus', en: 'Your Study Rhythm' },
      title: {
        de: `Deine goldene Lernzeit: ${best.label.de} (${best.hoursRange} Uhr)`,
        en: `Your golden study window: ${best.label.en} (${best.hoursRange})`,
      },
      observation: {
        de:
          best.questionsAnswered > 0
            ? `In diesem Zeitfenster erreichst du ${best.accuracyPct} % Trefferquote und bleibst am entspanntesten im Flow.`
            : `In diesem Zeitfenster sammelst du bisher die meiste aktive Lernzeit (${best.studyMinutes} Min.).`,
        en:
          best.questionsAnswered > 0
            ? `During this window you hit ${best.accuracyPct}% accuracy and stay in flow most naturally.`
            : `You log most of your active study time during this window (${best.studyMinutes} min).`,
      },
      whyItHelps: {
        de: 'Anspruchsvolle Rechen- oder Prüfungsaufgaben lassen sich in deinem Fokus-Fenster leichter meistern.',
        en: 'Tackle calculation labs or mock exams in your personal peak window for effortless focus.',
      },
      ctaLabel: { de: 'Prüfungssimulator öffnen', en: 'Open Exam Simulator' },
      targetView: 'game-exam-simulator',
    });
  } else if (ihkForecast.pointsToNextGrade > 0 && ihkForecast.nextGradeTargetLabel) {
    insights.push({
      id: 'coach_next_grade',
      tone: 'rhythm',
      category: { de: 'Nächstes IHK-Ziel', en: 'Next IHK Milestone' },
      title: {
        de: `Nur noch +${ihkForecast.pointsToNextGrade} Punkte bis ${ihkForecast.nextGradeTargetLabel.de}`,
        en: `Only +${ihkForecast.pointsToNextGrade} points to reach ${ihkForecast.nextGradeTargetLabel.en}`,
      },
      observation: {
        de: `Deine aktuelle Prognose liegt bei ${ihkForecast.weightedPoints} Punkten (Note ${ihkForecast.grade.toFixed(1).replace('.', ',')}). Eine Prüfungssimulation macht deinen Stand noch genauer.`,
        en: `Your current forecast sits at ${ihkForecast.weightedPoints} pts (Grade ${ihkForecast.grade.toFixed(1)}). A mock exam sharpens this estimate further.`,
      },
      whyItHelps: {
        de: 'Echte IHK-Prüfungsbedingungen trainieren Zeitgefühl und Teilpunkte-Strategie.',
        en: 'Authentic IHK conditions train pacing and partial-credit strategy.',
      },
      ctaLabel: { de: 'Prüfung simulieren', en: 'Run Mock Exam' },
      targetView: 'game-exam-simulator',
    });
  }

  return insights.slice(0, 4);
}

export function getExamSectionLabel(sectionId: ExamAttemptRecord['sectionId']): LocalizedText {
  switch (sectionId) {
    case 'ap1':
      return { de: 'IHK AP1', en: 'IHK AP1' };
    case 'ap2_part1':
      return { de: 'AP2 Teil 1', en: 'AP2 Part 1' };
    case 'ap2_part2':
      return { de: 'AP2 Teil 2', en: 'AP2 Part 2' };
    case 'ap2_wiso':
      return { de: 'AP2 WiSo', en: 'AP2 WiSo' };
    case 'ap2_project':
      return { de: 'AP2 Projekt', en: 'AP2 Project' };
    default:
      return { de: 'Kombi-Check', en: 'Mixed Exam' };
  }
}
