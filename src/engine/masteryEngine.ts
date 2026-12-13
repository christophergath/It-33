import type { ConceptStat, LocalizedText, PersistedState, StudyTrack, TaskKind, TaskKindFilter } from '../types/core';
import type { ExamPart, ModuleId, ModuleStat, Question, SM2State } from '../types/curriculum';
import { daysBetweenIsoDates, formatIsoDate, isCardDue, isLeechCard } from './sm2Engine';

export const ALL_MODULE_IDS: ModuleId[] = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'];

/**
 * Curated set of IHK calculation / math-heavy questions across M1–M8.
 * Audited individually so conceptual theory questions are never mixed into the Math Lab.
 */
export const CALCULATION_QUESTION_IDS = new Set<string>([
  // M1: Subnetting, CIDR hosts, broadcast, subnets
  'm1_q3',
  'm1_q11',
  'm1_q15',
  'm1_q23',
  'm1_q24',
  // M2: Bandwidth, transfer time, UPS/Watt/kWh, PUE, GiB/MiB
  'm2_q3',
  'm2_q5',
  'm2_q8',
  'm2_q11',
  'm2_q13',
  'm2_q20',
  'm2_q21',
  'm2_q22',
  // M3: chmod octal bitmask calculation
  'm3_q1',
  // M5: RAID net capacity, backup chains, availability SLA
  'm5_q1',
  'm5_q8',
  'm5_q11',
  'm5_q16',
  'm5_q21',
  'm5_q22',
  // M7: Pseudocode / algorithm arithmetic tracing
  'm7_q6',
  'm7_q8',
  'm7_q15',
  // M8: AfA depreciation, break-even, Nutzwertanalyse, ROI, TCO
  'm8_q2',
  'm8_q3',
  'm8_q7',
  'm8_q11',
  'm8_q22',
  'm8_q23',
]);

export function getQuestionTaskKind(question: Question): TaskKind {
  if (question.taskKind) return question.taskKind;
  return CALCULATION_QUESTION_IDS.has(question.id) ? 'calculation' : 'theory';
}

export function isCalculationQuestion(question: Question): boolean {
  return getQuestionTaskKind(question) === 'calculation';
}

export function questionMatchesTaskKind(question: Question, filter: TaskKindFilter): boolean {
  if (filter === 'ALL') return true;
  const kind = getQuestionTaskKind(question);
  return filter === 'CALCULATION' ? kind === 'calculation' : kind === 'theory';
}

export function filterQuestionsByTaskKind(questions: Question[], filter: TaskKindFilter): Question[] {
  if (filter === 'ALL') return questions;
  return questions.filter((q) => questionMatchesTaskKind(q, filter));
}

export interface ModuleMasteryMetrics {
  moduleId: ModuleId;
  accuracyPct: number;
  coveragePct: number;
  masteryPct: number;
  answered: number;
  correct: number;
  totalQuestions: number;
  ap1Count: number;
  ap2Count: number;
  theoryCount: number;
  calcCount: number;
}

export interface TrackReadinessMetrics {
  track: StudyTrack;
  totalQuestions: number;
  uniqueAnswered: number;
  coveragePct: number;
  accuracyPct: number;
  readinessPct: number;
}

/**
 * Determines whether an item tagged with `examPart` belongs to the selected study track.
 * - 'ALL': matches everything
 * - 'AP1': matches 'AP1' and 'AP1/AP2'
 * - 'AP2': matches 'AP2' and 'AP1/AP2'
 */
export function examPartMatchesTrack(examPart: ExamPart | undefined, track: StudyTrack): boolean {
  if (track === 'ALL' || !examPart) return true;
  if (track === 'AP1') return examPart === 'AP1' || examPart === 'AP1/AP2';
  return examPart === 'AP2' || examPart === 'AP1/AP2';
}

export function filterQuestionsByTrack(questions: Question[], track: StudyTrack): Question[] {
  if (track === 'ALL') return questions;
  return questions.filter((q) => examPartMatchesTrack(q.examPart, track));
}

/**
 * Weighted Module Mastery Formula:
 * Mastery % = (Accuracy % * 0.6) + (Coverage % * 0.4)
 */
export function computeModuleMastery(
  moduleId: ModuleId,
  stat: ModuleStat | undefined,
  totalModuleQuestions: number,
  moduleQuestions?: Question[],
  track: StudyTrack = 'ALL'
): ModuleMasteryMetrics {
  const answered = stat?.answered ?? 0;
  const correct = stat?.correct ?? 0;

  let filteredTotal = totalModuleQuestions;
  let uniqueAnswered = stat?.answeredQuestionIds?.length ?? Math.min(answered, totalModuleQuestions);
  let ap1Count = 0;
  let ap2Count = 0;
  let theoryCount = 0;
  let calcCount = 0;

  if (moduleQuestions) {
    ap1Count = moduleQuestions.filter((q) => examPartMatchesTrack(q.examPart, 'AP1')).length;
    ap2Count = moduleQuestions.filter((q) => examPartMatchesTrack(q.examPart, 'AP2')).length;
    const trackQuestions = filterQuestionsByTrack(moduleQuestions, track);
    filteredTotal = trackQuestions.length;
    calcCount = trackQuestions.filter((q) => isCalculationQuestion(q)).length;
    theoryCount = filteredTotal - calcCount;
    const trackIds = new Set(trackQuestions.map((q) => q.id));
    if (stat?.answeredQuestionIds) {
      uniqueAnswered = stat.answeredQuestionIds.filter((id) => trackIds.has(id)).length;
    } else {
      uniqueAnswered = Math.min(answered, filteredTotal);
    }
  }

  const accuracyPct = answered > 0 ? Math.min(100, Math.round((correct / answered) * 100)) : 0;
  const coveragePct =
    filteredTotal > 0
      ? Math.min(100, Math.round((Math.min(uniqueAnswered, filteredTotal) / filteredTotal) * 100))
      : 0;
  const masteryPct = Math.round(accuracyPct * 0.6 + coveragePct * 0.4);

  return {
    moduleId,
    accuracyPct,
    coveragePct,
    masteryPct,
    answered,
    correct,
    totalQuestions: filteredTotal,
    ap1Count,
    ap2Count,
    theoryCount,
    calcCount,
  };
}

export function computeAllModuleMastery(
  moduleStats: Record<ModuleId, ModuleStat>,
  allQuestions: Question[],
  track: StudyTrack = 'ALL'
): ModuleMasteryMetrics[] {
  return ALL_MODULE_IDS.map((moduleId) => {
    const modQuestions = allQuestions.filter((q) => q.moduleId === moduleId);
    return computeModuleMastery(moduleId, moduleStats[moduleId], modQuestions.length, modQuestions, track);
  });
}

export function computeOverallReadiness(metrics: ModuleMasteryMetrics[]): number {
  const active = metrics.filter((m) => m.totalQuestions > 0);
  if (active.length === 0) return 0;
  const sum = active.reduce((acc, m) => acc + m.masteryPct, 0);
  return Math.round(sum / active.length);
}

/**
 * Computes readiness specifically for AP1, AP2, or ALL.
 * Uses track-filtered unique question coverage (40%) + track-weighted module accuracy (60%).
 */
export function computeTrackReadiness(
  moduleStats: Record<ModuleId, ModuleStat>,
  allQuestions: Question[],
  track: StudyTrack
): TrackReadinessMetrics {
  const trackQuestions = filterQuestionsByTrack(allQuestions, track);
  const totalQuestions = trackQuestions.length;

  let uniqueAnswered = 0;
  let weightedAccuracySum = 0;
  let weightedModulesCount = 0;

  for (const modId of ALL_MODULE_IDS) {
    const modTrackQs = trackQuestions.filter((q) => q.moduleId === modId);
    if (modTrackQs.length === 0) continue;

    const stat = moduleStats[modId];
    const modTrackIds = new Set(modTrackQs.map((q) => q.id));
    const answeredInTrack = (stat?.answeredQuestionIds ?? []).filter((id) => modTrackIds.has(id)).length;
    uniqueAnswered += answeredInTrack;

    if (stat && stat.answered > 0) {
      const modAcc = Math.min(100, (stat.correct / stat.answered) * 100);
      weightedAccuracySum += modAcc * modTrackQs.length;
      weightedModulesCount += modTrackQs.length;
    }
  }

  const coveragePct = totalQuestions > 0 ? Math.min(100, Math.round((uniqueAnswered / totalQuestions) * 100)) : 0;
  const accuracyPct = weightedModulesCount > 0 ? Math.round(weightedAccuracySum / weightedModulesCount) : 0;
  const readinessPct = Math.round(accuracyPct * 0.6 + coveragePct * 0.4);

  return {
    track,
    totalQuestions,
    uniqueAnswered,
    coveragePct,
    accuracyPct,
    readinessPct,
  };
}

export function getWeakestModules(metrics: ModuleMasteryMetrics[], count = 2): ModuleMasteryMetrics[] {
  return [...metrics]
    .filter((m) => m.totalQuestions > 0)
    .sort((a, b) => a.masteryPct - b.masteryPct || a.answered - b.answered)
    .slice(0, count);
}

export function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Maps any question to its best-matching Unterricht classroom lesson ID so
 * mistakes and Leech cards can jump straight to the right guided explanation.
 */
const MODULE_DEFAULT_LESSON: Record<ModuleId, string> = {
  M1: 'les_m1_vlsm_ipv6',
  M2: 'les_m2_bandwidth_units',
  M3: 'les_m3_linux_permissions',
  M4: 'les_m4_virtualization_containers',
  M5: 'les_m5_raid_backup',
  M6: 'les_m6_firewall_dmz',
  M7: 'les_m7_sql_normalization',
  M8: 'les_m8_cpm_wiso',
};

const TAG_TO_LESSON: Record<string, string> = {
  dns: 'les_m6_dns_email_security',
  dnssec: 'les_m6_dns_email_security',
  spf: 'les_m6_dns_email_security',
  dkim: 'les_m6_dns_email_security',
  dmarc: 'les_m6_dns_email_security',
  mx: 'les_m6_dns_email_security',
  osi: 'les_m1_osi_tcp',
  tcp: 'les_m1_osi_tcp',
  vlsm: 'les_m1_vlsm_ipv6',
  ipv6: 'les_m1_vlsm_ipv6',
  subnet: 'les_m1_vlsm_ipv6',
  chmod: 'les_m3_linux_permissions',
  linux: 'les_m3_linux_permissions',
  raid: 'les_m5_raid_backup',
  backup: 'les_m5_raid_backup',
  ha: 'les_m5_raid_backup',
  pki: 'les_m6_crypto_pki',
  tls: 'les_m6_crypto_pki',
  dsgvo: 'les_m6_firewall_dmz',
  sql: 'les_m7_sql_normalization',
  cpm: 'les_m8_cpm_wiso',
  wiso: 'les_m8_cpm_wiso',
};

export function getRelatedLessonIdForQuestion(question: Question): string {
  if (question.relatedLessonId) return question.relatedLessonId;
  for (const tag of question.tags) {
    const match = TAG_TO_LESSON[tag.toLowerCase()];
    if (match) return match;
  }
  return MODULE_DEFAULT_LESSON[question.moduleId];
}

export interface ConceptWeakness {
  tag: string;
  answered: number;
  correct: number;
  accuracyPct: number;
  questionCount: number;
  recommendedLessonId: string;
}

export function computeConceptWeaknesses(
  conceptStats: Record<string, ConceptStat>,
  allQuestions: Question[]
): ConceptWeakness[] {
  const tagMeta = new Map<string, { count: number; lessonId: string }>();
  for (const q of allQuestions) {
    for (const rawTag of q.tags) {
      const tag = rawTag.toLowerCase();
      if (tag === 'ap1' || tag === 'ap2' || tag === 'theory' || tag === 'calc') continue;
      const cur = tagMeta.get(tag);
      if (cur) {
        cur.count += 1;
      } else {
        tagMeta.set(tag, { count: 1, lessonId: getRelatedLessonIdForQuestion(q) });
      }
    }
  }

  const rows: ConceptWeakness[] = [];
  for (const [tag, stat] of Object.entries(conceptStats)) {
    if (stat.answered <= 0) continue;
    const meta = tagMeta.get(tag);
    const accuracyPct = Math.round((stat.correct / stat.answered) * 100);
    rows.push({
      tag,
      answered: stat.answered,
      correct: stat.correct,
      accuracyPct,
      questionCount: meta?.count ?? stat.answered,
      recommendedLessonId: meta?.lessonId ?? TAG_TO_LESSON[tag] ?? 'les_m1_osi_tcp',
    });
  }

  return rows.sort((a, b) => a.accuracyPct - b.accuracyPct || b.answered - a.answered);
}

export interface DailyStudyPlanItem {
  id: string;
  minutes: number;
  priority: 'high' | 'medium' | 'normal';
  title: LocalizedText;
  detail: LocalizedText;
  targetView:
    | 'game-flashcard-forge'
    | 'game-rapid-quiz'
    | 'lessons'
    | 'game-incident-terminal'
    | 'game-weekly-boss';
  launchConfig?: {
    moduleId?: ModuleId | 'MIXED' | 'MISTAKES';
    lessonId?: string;
  };
}

export interface DailyStudyPlan {
  daysUntilExam: number | null;
  totalMinutes: number;
  dueSm2Count: number;
  leechCount: number;
  items: DailyStudyPlanItem[];
}

export function generateDailyStudyPlan(
  state: PersistedState,
  allQuestions: Question[],
  today: Date = new Date()
): DailyStudyPlan {
  const todayStr = formatIsoDate(today);
  const daysUntilExam = state.profile.examTargetDate
    ? Math.max(0, daysBetweenIsoDates(todayStr, state.profile.examTargetDate))
    : null;

  const dueCards = Object.values(state.sm2Cards).filter((c) => isCardDue(c, today));
  const leechCards = Object.values(state.sm2Cards).filter((c) => isLeechCard(c));
  const metrics = computeAllModuleMastery(state.moduleStats, allQuestions, state.settings.studyTrack);
  const weakest = getWeakestModules(metrics, 1)[0];

  const items: DailyStudyPlanItem[] = [];

  if (dueCards.length > 0) {
    const count = Math.min(dueCards.length, 10);
    items.push({
      id: 'plan_sm2',
      minutes: Math.max(4, Math.ceil(count * 0.6)),
      priority: 'high',
      title: {
        de: `${count} fällige SM-2-Wiederholungen abrufen`,
        en: `Review ${count} due SM-2 cards`,
      },
      detail: {
        de: 'Optimaler Zeitpunkt kurz vor dem Vergessen (Spaced Repetition).',
        en: 'Optimal spaced-repetition interval right before forgetting.',
      },
      targetView: 'game-flashcard-forge',
    });
  }

  if (leechCards.length > 0 || state.mistakeVault.length >= 3) {
    const firstMistake = allQuestions.find(
      (q) => state.mistakeVault.includes(q.id) || leechCards.some((c) => c.id === q.id || c.id === `fc_${q.id}`)
    );
    const lessonId = firstMistake ? getRelatedLessonIdForQuestion(firstMistake) : 'les_m6_dns_email_security';
    items.push({
      id: 'plan_leech',
      minutes: 6,
      priority: 'high',
      title: {
        de:
          leechCards.length > 0
            ? `${leechCards.length} Hartnäckige Lücke(n) im Unterricht schließen`
            : `${state.mistakeVault.length} Fehlerkarten gezielt nacharbeiten`,
        en:
          leechCards.length > 0
            ? `Close ${leechCards.length} persistent Leech gap(s) in Classroom`
            : `Clear ${state.mistakeVault.length} Mistake Vault items`,
      },
      detail: {
        de: 'Verständnis vor sturem Auswendiglernen – direkt in die passende Lektion springen.',
        en: 'Fix underlying concepts first before drilling again.',
      },
      targetView: leechCards.length > 0 ? 'lessons' : 'game-rapid-quiz',
      launchConfig: leechCards.length > 0 ? { lessonId } : { moduleId: 'MISTAKES' },
    });
  }

  if (weakest) {
    items.push({
      id: 'plan_weak_mod',
      minutes: 8,
      priority: 'medium',
      title: {
        de: `Schwächstes Modul ${weakest.moduleId} gezielt trainieren (${weakest.masteryPct}%)`,
        en: `Drill weakest module ${weakest.moduleId} (${weakest.masteryPct}%)`,
      },
      detail: {
        de: 'Adaptive Runde mit Active Recall und Fehlkonzept-Erklärung.',
        en: 'Adaptive quiz with active recall and misconception feedback.',
      },
      targetView: 'game-rapid-quiz',
      launchConfig: { moduleId: weakest.moduleId },
    });
  }

  items.push({
    id: 'plan_practice',
    minutes: daysUntilExam !== null && daysUntilExam <= 30 ? 12 : 8,
    priority: 'normal',
    title: {
      de:
        daysUntilExam !== null && daysUntilExam <= 30
          ? 'Praxis-Check: Störungsticket im Incident Terminal lösen'
          : '1 Praxis-Ticket im Incident Terminal bearbeiten',
      en:
        daysUntilExam !== null && daysUntilExam <= 30
          ? 'Exam Crunch: Solve an Incident Terminal ticket'
          : 'Solve 1 hands-on Incident Terminal ticket',
    },
    detail: {
      de: 'Linux- & Netzwerk-Fehlersuche per Diagnose-CLI auf echtem AP2-Niveau.',
      en: 'Linux & network troubleshooting via diagnostic CLI at authentic AP2 level.',
    },
    targetView: 'game-incident-terminal',
  });

  const totalMinutes = items.reduce((acc, i) => acc + i.minutes, 0);

  return {
    daysUntilExam,
    totalMinutes,
    dueSm2Count: dueCards.length,
    leechCount: leechCards.length,
    items,
  };
}

/**
 * Smart Interleaving Queue:
 * - 50% from the user's 2 lowest-mastery modules
 * - 30% from Mistake Vault / due SM-2 cards (matches BOTH direct q.id and legacy fc_q.id!)
 * - 20% from higher-mastery modules for retention
 * Respects optional StudyTrack ('ALL' | 'AP1' | 'AP2') and TaskKindFilter ('ALL' | 'THEORY' | 'CALCULATION').
 */
export function buildInterleavedQueue(
  allQuestions: Question[],
  moduleStats: Record<ModuleId, ModuleStat>,
  mistakeVault: string[],
  sm2Cards: Record<string, SM2State>,
  queueSize = 10,
  rng: () => number = Math.random,
  track: StudyTrack = 'ALL',
  taskKindFilter: TaskKindFilter = 'ALL'
): Question[] {
  const trackScoped = filterQuestionsByTrack(allQuestions, track);
  const kindScoped = filterQuestionsByTaskKind(trackScoped, taskKindFilter);
  const candidatePool =
    kindScoped.length > 0
      ? kindScoped
      : filterQuestionsByTaskKind(allQuestions, taskKindFilter).length > 0
      ? filterQuestionsByTaskKind(allQuestions, taskKindFilter)
      : trackScoped.length > 0
      ? trackScoped
      : allQuestions;

  const metrics = computeAllModuleMastery(moduleStats, candidatePool, track).filter((m) => m.totalQuestions > 0);
  const sorted = [...metrics].sort((a, b) => a.masteryPct - b.masteryPct);
  const weakestIds = new Set(sorted.slice(0, 2).map((m) => m.moduleId));
  const strongestIds = new Set(sorted.slice(-3).map((m) => m.moduleId));

  const dueCardIds = new Set(
    Object.values(sm2Cards)
      .filter((c) => isCardDue(c))
      .map((c) => c.id)
  );
  const mistakeSet = new Set(mistakeVault);

  const weakPool = shuffleArray(
    candidatePool.filter((q) => weakestIds.has(q.moduleId)),
    rng
  );
  const reviewPool = shuffleArray(
    candidatePool.filter((q) => mistakeSet.has(q.id) || dueCardIds.has(q.id) || dueCardIds.has(`fc_${q.id}`)),
    rng
  );
  const retentionPool = shuffleArray(
    candidatePool.filter((q) => strongestIds.has(q.moduleId)),
    rng
  );
  const fallbackPool = shuffleArray(candidatePool, rng);

  const targetWeak = Math.round(queueSize * 0.5);
  const targetReview = Math.round(queueSize * 0.3);
  const targetRetention = Math.max(0, queueSize - targetWeak - targetReview);

  const selected: Question[] = [];
  const usedIds = new Set<string>();

  const takeFrom = (pool: Question[], limit: number) => {
    let taken = 0;
    for (const q of pool) {
      if (taken >= limit || selected.length >= queueSize) break;
      if (!usedIds.has(q.id)) {
        selected.push(q);
        usedIds.add(q.id);
        taken++;
      }
    }
  };

  takeFrom(weakPool, targetWeak);
  takeFrom(reviewPool, targetReview);
  takeFrom(retentionPool, targetRetention);
  takeFrom(fallbackPool, queueSize - selected.length);

  return shuffleArray(selected, rng);
}
