import {
  FIREWALL_SCENARIOS,
  IHK_SQL_DB,
  NUTZWERT_EXAM_SCENARIOS,
  SQL_CASE_TASKS,
  VLSM_SCENARIOS,
} from '../data/caseStudies';
import {
  EXAM_SHORT_TEXT_TASKS,
  EXAM_SITUATIONS_BY_PRESET,
} from '../data/examRichTasks';
import {
  gradeCpmSubmission,
  gradeNutzwertSubmission,
  gradeSqlQuery,
  gradeVlsmSubmission,
  solveVlsmPlan,
  traceFirewallPacket,
} from './caseStudyEngines';
import {
  buildExamQuestionPool,
  gradeIhkPoints,
  scoreExamQuestionPartialCredit,
} from './examGrader';
import {
  pickWithAntiRepeat,
  type ExamPresetRecentMemory,
} from './examAntiRepeat';
import { generateNumericTaskFromTemplate } from './examNumericGenerator';
import { shuffleQuestionOptions } from './quizRandomizer';
import type { LocalizedText } from '../types/core';
import type { ModuleId, Question } from '../types/curriculum';
import type { ExamPreset, ExamTimingMode } from '../types/games';
import type {
  ExamAnswerMap,
  ExamBlueprint,
  ExamChoiceTask,
  ExamEvaluationSummary,
  ExamNumericTaskSpec,
  ExamShortTextTaskSpec,
  ExamTask,
  ExamTaskAnswer,
  ExamTaskGradeResult,
  ExamTaskKind,
} from '../types/examSimulator';

export interface BuildExamBlueprintOptions {
  recent?: ExamPresetRecentMemory;
  rng?: () => number;
}

/* ============================================================================
 * 1. PARSING & GRADING UTILITIES
 * ============================================================================ */

/**
 * Parses German or English decimal numbers (e.g. "15.180,50", "171,8", "171.8", "102 Min.").
 * When expectedValue is provided, disambiguates 3-decimal dot notation (e.g. "1.350" vs "2.400").
 */
export function parseGermanNumber(raw: string, expectedValue?: number): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  // Strip currency/unit suffixes and spaces
  const cleaned = trimmed
    .replace(/[€$%a-zA-ZäöüÄÖÜß/]+/g, '')
    .replace(/\s+/g, '')
    .trim();
  if (!cleaned) return null;

  let normalized = cleaned;
  const hasComma = cleaned.includes(',');
  const hasDot = cleaned.includes('.');

  if (hasComma && hasDot) {
    // e.g. "15.180,50" -> German thousand dot + decimal comma
    if (cleaned.lastIndexOf(',') > cleaned.lastIndexOf('.')) {
      normalized = cleaned.replace(/\./g, '').replace(',', '.');
    } else {
      // e.g. "15,180.50"
      normalized = cleaned.replace(/,/g, '');
    }
  } else if (hasComma) {
    // German decimal comma e.g. "171,8" or "1,35"
    normalized = cleaned.replace(',', '.');
  } else if (hasDot) {
    // Distinguish thousand separator "15.180" from decimal "171.8" or "1.350"
    const parts = cleaned.split('.');
    if (parts.length === 2 && parts[1].length === 3 && parts[0].length >= 1 && parts[0] !== '0') {
      const treatAsDecimal =
        expectedValue !== undefined && Math.abs(expectedValue) < 100 && parts[0].replace('-', '').length <= 2;
      if (!treatAsDecimal) {
        normalized = cleaned.replace('.', '');
      }
    }
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export function getPresetDurationMinutes(
  preset: ExamPreset,
  timingMode: ExamTimingMode
): number {
  if (timingMode === 'relaxed') return 0;
  if (timingMode === 'compact') {
    return preset.compactDurationMinutes ?? Math.max(15, Math.round(preset.durationMinutes / 2));
  }
  return preset.officialDurationMinutes ?? preset.durationMinutes;
}

export function isTaskAnswered(task: ExamTask, answer: ExamTaskAnswer | undefined): boolean {
  if (!answer) return false;
  switch (answer.kind) {
    case 'choice':
      return answer.selectedIndices.length > 0;
    case 'numeric':
      return answer.rawValue.trim().length > 0;
    case 'short-text':
      return answer.text.trim().length >= 8;
    case 'case-vlsm':
      return Object.values(answer.rows).some(
        (r) =>
          r.networkId.trim().length > 0 ||
          r.prefix.trim().length > 0 ||
          r.broadcast.trim().length > 0
      );
    case 'case-sql':
      return answer.sql.trim().length > 10;
    case 'case-cpm':
      return (
        Object.values(answer.inputs).some(
          (inp) =>
            inp.faz.trim().length > 0 ||
            inp.fez.trim().length > 0 ||
            inp.saz.trim().length > 0 ||
            inp.gp.trim().length > 0
        ) || answer.criticalPathIds.length > 0
      );
    case 'case-firewall':
      return answer.rules.length > 0;
    case 'case-nutzwert':
      return (
        Object.values(answer.input.rows).some(
          (r) => r.weightedA.trim().length > 0 || r.weightedB.trim().length > 0
        ) ||
        answer.input.totalA.trim().length > 0 ||
        answer.input.totalB.trim().length > 0 ||
        answer.input.selectedWinner !== null
      );
  }
}

export function gradeNumericTask(
  spec: ExamNumericTaskSpec,
  rawInput: string,
  maxPoints: number
): {
  earnedPoints: number;
  status: 'full' | 'partial' | 'wrong';
  parsedValue: number | null;
} {
  const parsed = parseGermanNumber(rawInput, spec.expectedValue);
  if (parsed === null) {
    return { earnedPoints: 0, status: 'wrong', parsedValue: null };
  }
  const diff = Math.abs(parsed - spec.expectedValue);
  if (diff <= spec.tolerance) {
    return { earnedPoints: maxPoints, status: 'full', parsedValue: parsed };
  }
  // Partial credit (half points) for close rounding / 3% proximity
  const nearTolerance = Math.max(spec.tolerance * 2.5, Math.abs(spec.expectedValue) * 0.03);
  if (diff <= nearTolerance && maxPoints >= 2) {
    return {
      earnedPoints: Math.round((maxPoints / 2) * 2) / 2,
      status: 'partial',
      parsedValue: parsed,
    };
  }
  return { earnedPoints: 0, status: 'wrong', parsedValue: parsed };
}

function normalizeGermanText(input: string): string {
  return input
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .trim();
}

function matchesRubricKeyword(normalizedText: string, keyword: string): boolean {
  const normKw = normalizeGermanText(keyword);
  if (!normKw) return false;
  if (normKw.length <= 4 && /^[a-z0-9]+$/i.test(normKw)) {
    const escaped = normKw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i').test(normalizedText);
  }
  return normalizedText.includes(normKw);
}

export function gradeShortTextTask(
  spec: ExamShortTextTaskSpec,
  rawText: string,
  maxPoints: number
): {
  earnedPoints: number;
  status: 'full' | 'partial' | 'wrong';
  criteriaResults: Array<{
    label: LocalizedText;
    hit: boolean;
    earned: number;
    max: number;
  }>;
} {
  const norm = normalizeGermanText(rawText);
  const wordCount = norm.split(/\s+/).filter((w) => w.length >= 2).length;
  const eligible = norm.length >= 10 && wordCount >= 3;
  const totalRubricMax = spec.criteria.reduce((sum, c) => sum + c.points, 0) || 1;
  let rubricEarned = 0;

  const criteriaResults = spec.criteria.map((criterion) => {
    const hit =
      eligible &&
      criterion.keywords.some((kw) => matchesRubricKeyword(norm, kw));
    const earned = hit ? criterion.points : 0;
    rubricEarned += earned;
    return {
      label: criterion.label,
      hit,
      earned,
      max: criterion.points,
    };
  });

  const ratio = rubricEarned / totalRubricMax;
  const scaled = Math.round(ratio * maxPoints * 2) / 2;
  const earnedPoints = Math.min(maxPoints, Math.max(0, scaled));
  const status: 'full' | 'partial' | 'wrong' =
    earnedPoints >= maxPoints
      ? 'full'
      : earnedPoints > 0
        ? 'partial'
        : 'wrong';

  return { earnedPoints, status, criteriaResults };
}

/* ============================================================================
 * 2. 100-POINT EXAM BLUEPRINT BUILDER (HANDLUNGSSITUATIONEN + FULL MIX)
 * ============================================================================ */

function pickByIds<T extends { id: string }>(pool: T[], ids: string[]): T[] {
  const byId = new Map(pool.map((item) => [item.id, item]));
  return ids.map((id) => byId.get(id)).filter((x): x is T => Boolean(x));
}

function chooseChoiceQuestions(
  allQuestions: Question[],
  preset: ExamPreset,
  count: number,
  preferredModules: ModuleId[] | undefined,
  usedIds: Set<string>,
  recentChoiceIds: readonly string[],
  rng: () => number
): Question[] {
  const available = buildExamQuestionPool(allQuestions, preset).filter(
    (q) => !usedIds.has(q.id)
  );
  const picked: Question[] = [];

  // 1) Prefer preferred modules + unseen first (via anti-repeat)
  if (preferredModules && preferredModules.length > 0) {
    const modPool = available.filter((q) => preferredModules.includes(q.moduleId));
    const { picked: modPicked } = pickWithAntiRepeat(
      modPool,
      count,
      recentChoiceIds,
      (q) => q.id,
      rng
    );
    for (const q of modPicked) {
      picked.push(q);
      usedIds.add(q.id);
    }
  }

  // 2) Fill any remaining slots from the rest of the preset pool with anti-repeat
  if (picked.length < count) {
    const restPool = available.filter((q) => !usedIds.has(q.id));
    const { picked: restPicked } = pickWithAntiRepeat(
      restPool,
      count - picked.length,
      recentChoiceIds,
      (q) => q.id,
      rng
    );
    for (const q of restPicked) {
      picked.push(q);
      usedIds.add(q.id);
    }
  }

  return picked;
}

/**
 * Adjusts choice-task point weights so the entire blueprint sums to EXACTLY 100 IHK points.
 */
function normalizeBlueprintTo100Points(tasks: ExamTask[]): ExamTask[] {
  const fixedSum = tasks
    .filter((t) => t.kind !== 'choice')
    .reduce((acc, t) => acc + t.points, 0);
  const choiceTasks = tasks.filter((t): t is ExamChoiceTask => t.kind === 'choice');
  const remaining = Math.max(0, 100 - fixedSum);

  if (choiceTasks.length === 0) {
    return tasks;
  }

  const basePerChoice = Math.floor(remaining / choiceTasks.length);
  let remainder = remaining - basePerChoice * choiceTasks.length;

  const choicePointMap = new Map<string, number>();
  // Give multi-select questions priority for extra points (authentic IHK weighting)
  const prioritized = [...choiceTasks].sort((a, b) => {
    const am = a.question.type === 'multi' ? 1 : 0;
    const bm = b.question.type === 'multi' ? 1 : 0;
    return bm - am;
  });

  for (const ct of prioritized) {
    const bonus = remainder > 0 ? 1 : 0;
    if (remainder > 0) remainder -= 1;
    choicePointMap.set(ct.id, Math.max(1, basePerChoice + bonus));
  }

  // Final safety pass so sum is mathematically guaranteed to equal 100
  const adjusted = tasks.map((t) =>
    t.kind === 'choice' ? { ...t, points: choicePointMap.get(t.id) ?? t.points } : t
  );
  let total = adjusted.reduce((acc, t) => acc + t.points, 0);
  let idx = adjusted.length - 1;
  while (total !== 100 && idx >= 0) {
    const diff = 100 - total;
    if (adjusted[idx].points + diff >= 1) {
      adjusted[idx] = { ...adjusted[idx], points: adjusted[idx].points + diff };
      total = 100;
    }
    idx -= 1;
  }
  return adjusted;
}

export function buildExamBlueprint(
  preset: ExamPreset,
  timingMode: ExamTimingMode,
  allowFormulaSheet: boolean,
  allQuestions: Question[],
  options?: BuildExamBlueprintOptions
): ExamBlueprint {
  const rng = options?.rng ?? Math.random;
  const recent = options?.recent;
  const recentChoices = recent?.choiceIds ?? [];
  const recentNumeric = recent?.numericIds ?? [];
  const recentShortTexts = recent?.shortTextIds ?? [];
  const recentCases = recent?.caseIds ?? [];

  const baseSituations = EXAM_SITUATIONS_BY_PRESET[preset.id];
  const situations = baseSituations.map((s) => ({
    ...s,
    specs: s.specs.map((sp) => ({ ...sp })),
  }));
  const isCompact = timingMode === 'compact' || preset.id === 'quick';

  const usedQuestionIds = new Set<string>();
  const usedNumericIds = new Set<string>();
  const usedShortTextIds = new Set<string>();
  const pickedChoiceIds: string[] = [];
  const pickedNumericIds: string[] = [];
  const pickedShortTextIds: string[] = [];
  const pickedCaseIds: string[] = [];

  const rawTasks: ExamTask[] = [];

  const pushChoiceBatch = (
    situationId: string,
    count: number,
    modules: ModuleId[]
  ) => {
    const qs = chooseChoiceQuestions(
      allQuestions,
      preset,
      count,
      modules,
      usedQuestionIds,
      recentChoices,
      rng
    );
    for (const q of qs) {
      pickedChoiceIds.push(q.id);
      const shuffledQuestion = shuffleQuestionOptions(q, rng);
      rawTasks.push({
        id: `t_choice_${q.id}`,
        situationId,
        taskNumber: '',
        kind: 'choice',
        moduleId: q.moduleId,
        examPart: q.examPart,
        points: 3,
        question: shuffledQuestion,
      });
    }
  };

  const pickNumericFromPool = (
    situationId: string,
    candidateIds: string[],
    count: number,
    pointsPerTask: number[]
  ) => {
    const eligible = candidateIds.filter((id) => !usedNumericIds.has(id));
    const { picked } = pickWithAntiRepeat(
      eligible,
      count,
      recentNumeric,
      (id) => id,
      rng
    );
    picked.forEach((templateId, idx) => {
      const spec = generateNumericTaskFromTemplate(templateId, rng);
      if (!spec) return;
      usedNumericIds.add(templateId);
      pickedNumericIds.push(templateId);
      rawTasks.push({
        id: `t_${spec.id}`,
        situationId,
        taskNumber: '',
        kind: 'numeric',
        moduleId: spec.moduleId,
        examPart: spec.examPart,
        lessonId: spec.lessonId,
        points: pointsPerTask[idx] ?? pointsPerTask[pointsPerTask.length - 1] ?? 6,
        spec,
      });
    });
  };

  const pickShortTextFromPool = (
    situationId: string,
    candidateIds: string[],
    count: number,
    pointsPerTask: number[]
  ) => {
    const pool = pickByIds(EXAM_SHORT_TEXT_TASKS, candidateIds).filter(
      (s) => !usedShortTextIds.has(s.id)
    );
    const { picked } = pickWithAntiRepeat(
      pool,
      count,
      recentShortTexts,
      (s) => s.id,
      rng
    );
    picked.forEach((spec, idx) => {
      usedShortTextIds.add(spec.id);
      pickedShortTextIds.push(spec.id);
      rawTasks.push({
        id: `t_${spec.id}`,
        situationId,
        taskNumber: '',
        kind: 'short-text',
        moduleId: spec.moduleId,
        examPart: spec.examPart,
        lessonId: spec.lessonId,
        points: pointsPerTask[idx] ?? pointsPerTask[pointsPerTask.length - 1] ?? 8,
        spec,
      });
    });
  };

  const pickCaseScenario = <T extends { id: string }>(pool: readonly T[]): T => {
    const { picked } = pickWithAntiRepeat(pool, 1, recentCases, (s) => s.id, rng);
    const chosen = picked[0] ?? pool[0];
    pickedCaseIds.push(chosen.id);
    return chosen;
  };

  if (preset.id === 'ap1') {
    // HS 1: Arbeitsplatz, Stromabsicherung, Energie & Bezugskalkulation
    pushChoiceBatch('hs_ap1_1', isCompact ? 3 : 5, ['M2', 'M8']);
    pickNumericFromPool(
      'hs_ap1_1',
      ['num_ap1_power_socket', 'num_ap1_procurement', 'num_ap1_switch_power'],
      2,
      [5, 7]
    );
    // HS 2: Grundnetzwerk, Datenschutz & Software-Logik (Schreibtischtest)
    pushChoiceBatch('hs_ap1_2', isCompact ? 3 : 5, ['M1', 'M6', 'M7']);
    pickNumericFromPool(
      'hs_ap1_2',
      ['num_ap1_transfer', 'num_ap1_algo_trace', 'num_ap1_image_storage'],
      isCompact ? 1 : 2,
      [6, 6]
    );
    pickShortTextFromPool(
      'hs_ap1_2',
      ['txt_ap1_dsgvo', 'txt_ap1_dhcp', 'txt_ap1_arp_dns', 'txt_ap1_ergo_greenit', 'txt_ap1_usv_types'],
      isCompact ? 1 : 2,
      [8, 6]
    );
    // HS 3: Angebotsvergleich, Nutzwertanalyse & Wirtschaftlichkeit (AO 2020)
    pushChoiceBatch('hs_ap1_3', isCompact ? 2 : 4, ['M8', 'M3', 'M7']);
    pickNumericFromPool(
      'hs_ap1_3',
      ['num_ap1_afa', 'num_ap1_switch_power', 'num_ap1_procurement'],
      1,
      [6]
    );
    pickShortTextFromPool(
      'hs_ap1_3',
      ['txt_ap1_specs', 'txt_ap1_werk_dienst', 'txt_ap1_uml_usecase'],
      1,
      [8]
    );
    const nwaScenario = pickCaseScenario(NUTZWERT_EXAM_SCENARIOS);
    rawTasks.push({
      id: 't_case_nutzwert_ap1',
      situationId: 'hs_ap1_3',
      taskNumber: '',
      kind: 'case-nutzwert',
      moduleId: 'M8',
      examPart: 'AP1',
      lessonId: 'les_s1_bwl_procurement',
      points: 12,
      scenario: nwaScenario,
    });
  } else if (preset.id === 'ap2_part1') {
    const vlsmScenario = pickCaseScenario(VLSM_SCENARIOS);
    // Keep HS 1 header spec dynamically synced with the chosen VLSM network!
    if (situations[0]?.specs[0]) {
      situations[0].specs[0] = {
        label: { de: 'IPv4-Basisnetz', en: 'IPv4 Base' },
        value: `${vlsmScenario.baseNetwork}/${vlsmScenario.baseCidr}`,
      };
    }

    // HS 1: Netzwerkdesign, IPv4 VLSM & IPv6 Subnetzplanung
    pushChoiceBatch('hs_ap2p1_1', isCompact ? 3 : 5, ['M1']);
    pickNumericFromPool(
      'hs_ap2p1_1',
      ['num_ap2p1_subnet_hosts', 'num_ap2p1_ipv6_subnets'],
      isCompact ? 1 : 2,
      [5, 5]
    );
    pickShortTextFromPool(
      'hs_ap2p1_1',
      ['txt_ap2p1_vlan', 'txt_ap2p1_ipv6_slaac', 'txt_ap2p1_ha_spof'],
      1,
      [8]
    );
    rawTasks.push({
      id: 't_case_vlsm_ap2p1',
      situationId: 'hs_ap2p1_1',
      taskNumber: '',
      kind: 'case-vlsm',
      moduleId: 'M1',
      examPart: 'AP2',
      lessonId: 'les_m1_vlsm_ipv6',
      points: 14,
      scenario: vlsmScenario,
    });
    // HS 2: Storage, RAID, Backup & USV
    pushChoiceBatch('hs_ap2p1_2', isCompact ? 3 : 4, ['M5']);
    pickNumericFromPool(
      'hs_ap2p1_2',
      ['num_ap2p1_raid5', 'num_ap2p1_raid6', 'num_ap2p1_raid10', 'num_ap2p1_ups', 'num_ap2p1_backup'],
      isCompact ? 2 : 3,
      [5, 7, 5]
    );
    pickShortTextFromPool(
      'hs_ap2p1_2',
      ['txt_ap2p1_backup_321', 'txt_ap2p1_san_nas'],
      1,
      [8]
    );
    // HS 3: Server, AD, Virtualisierung & Cloud
    pushChoiceBatch('hs_ap2p1_3', isCompact ? 3 : 5, ['M3', 'M4']);
    if (!isCompact) {
      pickNumericFromPool('hs_ap2p1_3', ['num_ap2p1_pue'], 1, [5]);
    }
    pickShortTextFromPool(
      'hs_ap2p1_3',
      ['txt_ap2p1_virt_container', 'txt_ap2p1_ad_gpo', 'txt_ap2p1_iac_ansible'],
      1,
      [8]
    );
  } else if (preset.id === 'ap2_part2') {
    const fwScenario = pickCaseScenario(FIREWALL_SCENARIOS);
    const sqlTask = pickCaseScenario(SQL_CASE_TASKS);

    // HS 1: Perimetersicherheit, Firewall ACL Case & PKI/Security
    pushChoiceBatch('hs_ap2p2_1', isCompact ? 3 : 5, ['M6']);
    pickShortTextFromPool(
      'hs_ap2p2_1',
      ['txt_ap2p2_dmz', 'txt_ap2p2_pki', 'txt_ap2p2_zero_trust', 'txt_ap2p2_bsi_schutzbedarf', 'txt_ap2p2_ransomware_ir'],
      isCompact ? 1 : 2,
      [8, 8]
    );
    rawTasks.push({
      id: 't_case_fw_ap2p2',
      situationId: 'hs_ap2p2_1',
      taskNumber: '',
      kind: 'case-firewall',
      moduleId: 'M6',
      examPart: 'AP2',
      lessonId: 'les_m6_firewall_dmz',
      points: 14,
      scenario: fwScenario,
    });
    // HS 2: Datenbanken, 3NF/ACID & SQL Case
    pushChoiceBatch('hs_ap2p2_2', isCompact ? 3 : 4, ['M7']);
    pickShortTextFromPool(
      'hs_ap2p2_2',
      ['txt_ap2p2_3nf', 'txt_ap2p2_acid_sqli', 'txt_ap2p2_itil_incident_problem'],
      1,
      [8]
    );
    rawTasks.push({
      id: 't_case_sql_ap2p2',
      situationId: 'hs_ap2p2_2',
      taskNumber: '',
      kind: 'case-sql',
      moduleId: 'M7',
      examPart: 'AP2',
      lessonId: 'les_s2_sql_practice',
      points: 12,
      sqlTask,
    });
    // HS 3: SLA, MSS, SIEM, MTBF & Betrieb
    pushChoiceBatch('hs_ap2p2_3', isCompact ? 3 : 5, ['M3', 'M1', 'M6']);
    pickNumericFromPool(
      'hs_ap2p2_3',
      ['num_ap2p2_sla', 'num_ap2p2_mss', 'num_ap2p2_siem', 'num_ap2p2_mtbf'],
      isCompact ? 2 : 3,
      [8, 6, 8]
    );
  } else if (preset.id === 'ap2_wiso') {
    // HS 1: Ausbildungs-, Arbeits- & Betriebsverfassungsrecht (reines WiSo)
    pushChoiceBatch('hs_wiso_1', isCompact ? 4 : 6, ['M8']);
    pickShortTextFromPool(
      'hs_wiso_1',
      ['txt_wiso_bbig', 'txt_wiso_betrvg', 'txt_wiso_kschg', 'txt_wiso_tarif_streik'],
      isCompact ? 1 : 2,
      [8, 8]
    );
    // HS 2: Gehaltsabrechnung, Sozialversicherung, USt & Rechtsformen
    pushChoiceBatch('hs_wiso_2', isCompact ? 4 : 6, ['M8']);
    pickNumericFromPool(
      'hs_wiso_2',
      ['num_wiso_brutto_netto_sv', 'num_wiso_kalk', 'num_wiso_ust_zahllast'],
      isCompact ? 1 : 2,
      [8, 7]
    );
    pickShortTextFromPool(
      'hs_wiso_2',
      ['txt_wiso_gmbh_ohg', 'txt_wiso_prokura_hv'],
      1,
      [8]
    );
    // HS 3: Kaufvertrag, Leistungsstörungen & Wirtschaftlichkeit
    pushChoiceBatch('hs_wiso_3', isCompact ? 3 : 6, ['M8']);
    pickNumericFromPool(
      'hs_wiso_3',
      ['num_wiso_amort', 'num_wiso_breakeven', 'num_wiso_ust_zahllast'],
      isCompact ? 1 : 2,
      [6, 7]
    );
    pickShortTextFromPool(
      'hs_wiso_3',
      ['txt_wiso_kaufvertrag_mangel', 'txt_wiso_lieferverzug', 'txt_wiso_hgb_ruegepflicht'],
      1,
      [8]
    );
  } else if (preset.id === 'ap2_sys') {
    const vlsmScenario = pickCaseScenario(VLSM_SCENARIOS);
    const fwScenario = pickCaseScenario(FIREWALL_SCENARIOS);
    const sqlTask = pickCaseScenario(SQL_CASE_TASKS);

    // HS 1: Netzwerk + VLSM Case
    pushChoiceBatch('hs_sys_1', isCompact ? 3 : 4, ['M1']);
    pickShortTextFromPool(
      'hs_sys_1',
      ['txt_ap2p1_vlan', 'txt_ap2p1_ipv6_slaac', 'txt_ap2p1_ha_spof'],
      1,
      [8]
    );
    rawTasks.push({
      id: 't_case_vlsm_sys',
      situationId: 'hs_sys_1',
      taskNumber: '',
      kind: 'case-vlsm',
      moduleId: 'M1',
      examPart: 'AP2',
      lessonId: 'les_m1_vlsm_ipv6',
      points: 12,
      scenario: vlsmScenario,
    });
    // HS 2: DMZ Firewall Case + Security/PKI
    pushChoiceBatch('hs_sys_2', isCompact ? 3 : 4, ['M6']);
    pickShortTextFromPool(
      'hs_sys_2',
      ['txt_ap2p2_pki', 'txt_ap2p2_dmz', 'txt_ap2p2_zero_trust', 'txt_ap2p2_ransomware_ir'],
      1,
      [8]
    );
    rawTasks.push({
      id: 't_case_fw_sys',
      situationId: 'hs_sys_2',
      taskNumber: '',
      kind: 'case-firewall',
      moduleId: 'M6',
      examPart: 'AP2',
      lessonId: 'les_m6_firewall_dmz',
      points: 12,
      scenario: fwScenario,
    });
    // HS 3: SQL Case
    pushChoiceBatch('hs_sys_3', isCompact ? 2 : 3, ['M7']);
    rawTasks.push({
      id: 't_case_sql_sys',
      situationId: 'hs_sys_3',
      taskNumber: '',
      kind: 'case-sql',
      moduleId: 'M7',
      examPart: 'AP2',
      lessonId: 'les_s2_sql_practice',
      points: 10,
      sqlTask,
    });
    // HS 4: Storage, USV, SLA
    pushChoiceBatch('hs_sys_4', isCompact ? 3 : 4, ['M3', 'M4', 'M5']);
    pickNumericFromPool(
      'hs_sys_4',
      ['num_ap2p1_raid10', 'num_ap2p1_raid6', 'num_ap2p1_ups', 'num_ap2p2_sla', 'num_ap2p2_mtbf', 'num_ap2p1_backup'],
      3,
      [6, 6, 6]
    );
    if (!isCompact) {
      pickShortTextFromPool(
        'hs_sys_4',
        ['txt_ap2p1_backup_321', 'txt_ap2p1_san_nas', 'txt_ap2p1_iac_ansible'],
        1,
        [8]
      );
    }
  } else {
    // quick: 15-minute diagnostic across all modules
    pushChoiceBatch('hs_quick_1', 5, ['M1', 'M2', 'M3', 'M4', 'M5']);
    pickNumericFromPool(
      'hs_quick_1',
      ['num_ap2p1_subnet_hosts', 'num_ap2p1_raid5', 'num_ap1_power_socket', 'num_ap1_transfer', 'num_ap2p2_sla', 'num_wiso_amort'],
      2,
      [10, 10]
    );
    pushChoiceBatch('hs_quick_2', 5, ['M6', 'M7', 'M8']);
    pickShortTextFromPool(
      'hs_quick_2',
      ['txt_ap2p2_dmz', 'txt_ap1_dsgvo', 'txt_ap2p1_vlan', 'txt_ap2p2_3nf', 'txt_wiso_kaufvertrag_mangel'],
      1,
      [14]
    );
  }

  // Assign official IHK numbering ("1.1", "1.2", "2.1", ...) grouped by situation order
  const situationOrder = new Map(situations.map((s, idx) => [s.id, idx + 1]));
  const ordered = [...rawTasks].sort(
    (a, b) => (situationOrder.get(a.situationId) ?? 99) - (situationOrder.get(b.situationId) ?? 99)
  );
  const perSitCounter: Record<string, number> = {};
  const numbered = ordered.map((task) => {
    const sitNum = situationOrder.get(task.situationId) ?? 1;
    perSitCounter[task.situationId] = (perSitCounter[task.situationId] ?? 0) + 1;
    return {
      ...task,
      taskNumber: `${sitNum}.${perSitCounter[task.situationId]}`,
    };
  });

  const normalized = normalizeBlueprintTo100Points(numbered);
  const totalPoints = normalized.reduce((sum, t) => sum + t.points, 0);

  return {
    id: `bp_${preset.id}_${Date.now().toString(36)}`,
    preset,
    timingMode,
    durationMinutes: getPresetDurationMinutes(preset, timingMode),
    allowFormulaSheet: timingMode === 'official' ? false : allowFormulaSheet,
    situations,
    tasks: normalized,
    totalPoints,
    sourceSelection: {
      choiceIds: pickedChoiceIds,
      numericIds: pickedNumericIds,
      shortTextIds: pickedShortTextIds,
      caseIds: pickedCaseIds,
    },
  };
}

/* ============================================================================
 * 3. UNIFIED DETERMINISTIC GRADER FOR ALL 7 TASK FORMATS
 * ============================================================================ */

function scaleCasePoints(rawEarned: number, rawMax: number, taskMaxPoints: number): {
  earnedPoints: number;
  status: 'full' | 'partial' | 'wrong';
} {
  if (rawMax <= 0 || rawEarned <= 0) {
    return { earnedPoints: 0, status: 'wrong' };
  }
  const ratio = rawEarned / rawMax;
  const scaled = Math.min(taskMaxPoints, Math.round(ratio * taskMaxPoints * 2) / 2);
  if (rawEarned >= rawMax) {
    return { earnedPoints: taskMaxPoints, status: 'full' };
  }
  return {
    earnedPoints: scaled,
    status: scaled > 0 ? 'partial' : 'wrong',
  };
}

export function gradeExamTask(
  task: ExamTask,
  answer: ExamTaskAnswer | undefined
): ExamTaskGradeResult {
  if (task.kind === 'choice') {
    const picked = answer?.kind === 'choice' ? answer.selectedIndices : [];
    const baseScore = scoreExamQuestionPartialCredit(task.question, picked);
    const { earnedPoints, status } =
      baseScore.status === 'full'
        ? { earnedPoints: task.points, status: 'full' as const }
        : baseScore.status === 'partial'
          ? {
              earnedPoints: Math.min(
                task.points - 0.5,
                Math.max(0.5, Math.round((baseScore.earnedPoints / baseScore.maxPoints) * task.points * 2) / 2)
              ),
              status: 'partial' as const,
            }
          : { earnedPoints: 0, status: 'wrong' as const };

    const userDe =
      picked.length > 0
        ? picked.map((i) => task.question.options[i]?.de ?? `#${i + 1}`).join(' · ')
        : 'Keine Antwort gewählt';
    const userEn =
      picked.length > 0
        ? picked.map((i) => task.question.options[i]?.en ?? `#${i + 1}`).join(' · ')
        : 'No answer selected';

    return {
      taskId: task.id,
      taskNumber: task.taskNumber,
      situationId: task.situationId,
      kind: task.kind,
      moduleId: task.moduleId,
      examPart: task.examPart,
      lessonId: task.lessonId,
      title: task.question.prompt,
      earnedPoints,
      maxPoints: task.points,
      status,
      userDisplay: { de: userDe, en: userEn },
      correctDisplay: {
        de: task.question.correctIndices.map((i) => task.question.options[i].de).join(' · '),
        en: task.question.correctIndices.map((i) => task.question.options[i].en).join(' · '),
      },
      explanation: task.question.explanation,
    };
  }

  if (task.kind === 'numeric') {
    const rawValue = answer?.kind === 'numeric' ? answer.rawValue : '';
    const graded = gradeNumericTask(task.spec, rawValue, task.points);
    const formattedExpected =
      task.spec.decimalPlaces !== undefined && task.spec.decimalPlaces > 0
        ? task.spec.expectedValue.toFixed(task.spec.decimalPlaces).replace('.', ',')
        : String(task.spec.expectedValue);

    return {
      taskId: task.id,
      taskNumber: task.taskNumber,
      situationId: task.situationId,
      kind: task.kind,
      moduleId: task.moduleId,
      examPart: task.examPart,
      lessonId: task.lessonId,
      title: task.spec.title,
      earnedPoints: graded.earnedPoints,
      maxPoints: task.points,
      status: graded.status,
      userDisplay: {
        de: rawValue.trim() ? `${rawValue.trim()} ${task.spec.unit}` : 'Keine Eingabe',
        en: rawValue.trim() ? `${rawValue.trim()} ${task.spec.unit}` : 'No input',
      },
      correctDisplay: {
        de: `${formattedExpected} ${task.spec.unit}`,
        en: `${task.spec.expectedValue} ${task.spec.unit}`,
      },
      explanation: task.spec.formulaHint,
      workedSteps: task.spec.workedSteps,
    };
  }

  if (task.kind === 'short-text') {
    const text = answer?.kind === 'short-text' ? answer.text : '';
    const graded = gradeShortTextTask(task.spec, text, task.points);
    return {
      taskId: task.id,
      taskNumber: task.taskNumber,
      situationId: task.situationId,
      kind: task.kind,
      moduleId: task.moduleId,
      examPart: task.examPart,
      lessonId: task.lessonId,
      title: task.spec.title,
      earnedPoints: graded.earnedPoints,
      maxPoints: task.points,
      status: graded.status,
      userDisplay: {
        de: text.trim() || 'Keine Antwort eingetragen',
        en: text.trim() || 'No written answer',
      },
      correctDisplay: task.spec.modelAnswer,
      explanation: {
        de: `IHK-Operator: „${task.spec.operator.de}“ — Bewertung anhand von ${task.spec.criteria.length} fachlichen Kriterien.`,
        en: `IHK Operator: "${task.spec.operator.en}" — graded against ${task.spec.criteria.length} rubric criteria.`,
      },
      criteriaResults: graded.criteriaResults,
    };
  }

  if (task.kind === 'case-vlsm') {
    const solved = solveVlsmPlan(task.scenario.baseNetwork, task.scenario.requirements);
    const rows = answer?.kind === 'case-vlsm' ? answer.rows : {};
    const res = gradeVlsmSubmission(solved, rows);
    const { earnedPoints, status } = scaleCasePoints(res.points, res.maxPoints, task.points);
    const expectedLines = solved
      .map((s) => `${s.name.de}: ${s.networkId}/${s.prefix} (${s.firstHost} – ${s.lastHost}, BC ${s.broadcast})`)
      .join(' | ');

    return {
      taskId: task.id,
      taskNumber: task.taskNumber,
      situationId: task.situationId,
      kind: task.kind,
      moduleId: task.moduleId,
      examPart: task.examPart,
      lessonId: task.lessonId,
      title: task.scenario.title,
      earnedPoints,
      maxPoints: task.points,
      status,
      userDisplay: {
        de: `${res.points} von ${res.maxPoints} Tabellenfeldern exakt richtig`,
        en: `${res.points} of ${res.maxPoints} subnet cells exact`,
      },
      correctDisplay: { de: expectedLines, en: expectedLines },
      explanation: task.scenario.briefing,
    };
  }

  if (task.kind === 'case-sql') {
    const sql = answer?.kind === 'case-sql' ? answer.sql : '';
    const res = gradeSqlQuery(
      sql,
      task.sqlTask.expectedSql,
      IHK_SQL_DB,
      task.sqlTask.requiredClauses
    );
    const { earnedPoints, status } = scaleCasePoints(res.points, res.maxPoints, task.points);

    return {
      taskId: task.id,
      taskNumber: task.taskNumber,
      situationId: task.situationId,
      kind: task.kind,
      moduleId: task.moduleId,
      examPart: task.examPart,
      lessonId: task.lessonId,
      title: task.sqlTask.title,
      earnedPoints,
      maxPoints: task.points,
      status,
      userDisplay: {
        de: sql.trim() || 'Keine SQL-Abfrage eingegeben',
        en: sql.trim() || 'No SQL query entered',
      },
      correctDisplay: {
        de: task.sqlTask.expectedSql,
        en: task.sqlTask.expectedSql,
      },
      explanation: res.hints[0] ?? task.sqlTask.prompt,
      criteriaResults: res.clauseBreakdown.map((c) => ({
        label: c.label,
        hit: c.ok,
        earned: c.earned,
        max: c.max,
      })),
    };
  }

  if (task.kind === 'case-cpm') {
    const inputs = answer?.kind === 'case-cpm' ? answer.inputs : {};
    const critIds = answer?.kind === 'case-cpm' ? answer.criticalPathIds : [];
    const res = gradeCpmSubmission(
      task.scenario.nodes,
      inputs,
      critIds,
      task.editableNodeIds
    );
    const { earnedPoints, status } = scaleCasePoints(res.points, res.maxPoints, task.points);

    return {
      taskId: task.id,
      taskNumber: task.taskNumber,
      situationId: task.situationId,
      kind: task.kind,
      moduleId: task.moduleId,
      examPart: task.examPart,
      lessonId: task.lessonId,
      title: task.scenario.title,
      earnedPoints,
      maxPoints: task.points,
      status,
      userDisplay: {
        de: `${res.points}/${res.maxPoints} Netzplan-Teilpunkte · Kritischer Pfad: ${critIds.length > 0 ? critIds.join(' → ') : 'nicht markiert'}`,
        en: `${res.points}/${res.maxPoints} CPM points · Critical path: ${critIds.length > 0 ? critIds.join(' → ') : 'not selected'}`,
      },
      correctDisplay: {
        de: `Projektdauer: ${res.projectDuration} ${task.scenario.unitLabel.de} · Kritischer Pfad: ${res.criticalPath.join(' → ')}`,
        en: `Project duration: ${res.projectDuration} ${task.scenario.unitLabel.en} · Critical path: ${res.criticalPath.join(' → ')}`,
      },
      explanation: res.feedback[0] ?? task.scenario.briefing,
    };
  }

  if (task.kind === 'case-nutzwert') {
    const emptyInput = { rows: {}, totalA: '', totalB: '', selectedWinner: null as 'A' | 'B' | null };
    const input = answer?.kind === 'case-nutzwert' ? answer.input : emptyInput;
    const res = gradeNutzwertSubmission(task.scenario.criteria, input);
    const { earnedPoints, status } = scaleCasePoints(res.points, res.maxPoints, task.points);
    const fmtDe = (v: number) => v.toFixed(1).replace('.', ',');
    const winnerName =
      res.solved.winner === 'A'
        ? task.scenario.vendorA
        : res.solved.winner === 'B'
          ? task.scenario.vendorB
          : 'Gleichstand';
    const userWinnerLabel =
      input.selectedWinner === 'A'
        ? task.scenario.vendorA
        : input.selectedWinner === 'B'
          ? task.scenario.vendorB
          : 'keine Auswahl';

    const criteriaResults = [
      ...res.solved.rows.map((row) => {
        const chk = res.rowChecks[row.id] ?? { weightedA: false, weightedB: false };
        const rowEarned = (chk.weightedA ? 1 : 0) + (chk.weightedB ? 1 : 0);
        return {
          label: {
            de: `${row.label.de} (${row.weightPercent} %): A = ${fmtDe(row.weightedA)}, B = ${fmtDe(row.weightedB)}`,
            en: `${row.label.en} (${row.weightPercent}%): A = ${row.weightedA.toFixed(1)}, B = ${row.weightedB.toFixed(1)}`,
          },
          hit: rowEarned === 2,
          earned: rowEarned,
          max: 2,
        };
      }),
      {
        label: {
          de: `Gesamtnutzwerte: ${task.scenario.vendorA} = ${fmtDe(res.solved.totalA)} · ${task.scenario.vendorB} = ${fmtDe(res.solved.totalB)}`,
          en: `Totals: ${task.scenario.vendorA} = ${res.solved.totalA.toFixed(1)} · ${task.scenario.vendorB} = ${res.solved.totalB.toFixed(1)}`,
        },
        hit: res.totalACorrect && res.totalBCorrect,
        earned: (res.totalACorrect ? 1 : 0) + (res.totalBCorrect ? 1 : 0),
        max: 2,
      },
      {
        label: {
          de: `Vergabeentscheidung: ${winnerName}`,
          en: `Award Decision: ${winnerName}`,
        },
        hit: res.winnerCorrect,
        earned: res.winnerCorrect ? 2 : 0,
        max: 2,
      },
    ];

    return {
      taskId: task.id,
      taskNumber: task.taskNumber,
      situationId: task.situationId,
      kind: task.kind,
      moduleId: task.moduleId,
      examPart: task.examPart,
      lessonId: task.lessonId,
      title: task.scenario.title,
      earnedPoints,
      maxPoints: task.points,
      status,
      userDisplay: {
        de: `${res.points}/${res.maxPoints} Teilpunkte · Gewählt: ${userWinnerLabel}`,
        en: `${res.points}/${res.maxPoints} raw pts · Selected: ${userWinnerLabel}`,
      },
      correctDisplay: {
        de: `${task.scenario.vendorA}: ${fmtDe(res.solved.totalA)} Pkt. vs. ${task.scenario.vendorB}: ${fmtDe(res.solved.totalB)} Pkt. → Zuschlag: ${winnerName}`,
        en: `${task.scenario.vendorA}: ${res.solved.totalA.toFixed(1)} pts vs. ${task.scenario.vendorB}: ${res.solved.totalB.toFixed(1)} pts → Winner: ${winnerName}`,
      },
      explanation: task.scenario.decisionNote,
      criteriaResults,
    };
  }

  // case-firewall
  const rules = answer?.kind === 'case-firewall' ? answer.rules : [];
  let passedPackets = 0;
  const totalPackets = task.scenario.testPackets.length;
  const criteriaResults = task.scenario.testPackets.map((pkt) => {
    const trace = traceFirewallPacket(rules, pkt);
    const ok = rules.length > 0 && trace.action === pkt.expectedAction;
    if (ok) passedPackets += 1;
    return {
      label: {
        de: `${pkt.src} → ${pkt.dst} (${pkt.proto}/${pkt.port}): erwartet ${pkt.expectedAction}`,
        en: `${pkt.src} → ${pkt.dst} (${pkt.proto}/${pkt.port}): expected ${pkt.expectedAction}`,
      },
      hit: ok,
      earned: ok ? 1 : 0,
      max: 1,
    };
  });

  const { earnedPoints, status } =
    rules.length === 0
      ? { earnedPoints: 0, status: 'wrong' as const }
      : scaleCasePoints(passedPackets, totalPackets, task.points);
  return {
    taskId: task.id,
    taskNumber: task.taskNumber,
    situationId: task.situationId,
    kind: task.kind,
    moduleId: task.moduleId,
    examPart: task.examPart,
    lessonId: task.lessonId,
    title: task.scenario.title,
    earnedPoints,
    maxPoints: task.points,
    status,
    userDisplay: {
      de: `${rules.length} Regel(n) erstellt · ${passedPackets}/${totalPackets} Testpakete bestanden`,
      en: `${rules.length} rule(s) configured · ${passedPackets}/${totalPackets} test packets passed`,
    },
    correctDisplay: task.scenario.modelRulesSummary,
    explanation: task.scenario.briefing,
    criteriaResults,
  };
}

export function evaluateExamBlueprint(
  blueprint: ExamBlueprint,
  answers: ExamAnswerMap
): ExamEvaluationSummary {
  const taskResults = blueprint.tasks.map((task) => gradeExamTask(task, answers[task.id]));
  const earnedPoints = Math.round(taskResults.reduce((s, r) => s + r.earnedPoints, 0) * 10) / 10;
  const maxPoints = taskResults.reduce((s, r) => s + r.maxPoints, 0) || 100;
  const points100 = Math.max(0, Math.min(100, Math.round((earnedPoints / maxPoints) * 100)));
  const grade = gradeIhkPoints(points100);

  let fullCount = 0;
  let partialCount = 0;
  let wrongCount = 0;
  for (const r of taskResults) {
    if (r.status === 'full') fullCount += 1;
    else if (r.status === 'partial') partialCount += 1;
    else wrongCount += 1;
  }

  const bySituation = blueprint.situations.map((situation) => {
    const items = taskResults.filter((r) => r.situationId === situation.id);
    const earned = Math.round(items.reduce((s, r) => s + r.earnedPoints, 0) * 10) / 10;
    const max = items.reduce((s, r) => s + r.maxPoints, 0);
    return {
      situation,
      earned,
      max,
      pct: max > 0 ? Math.round((earned / max) * 100) : 0,
      taskCount: items.length,
    };
  });

  const kindMap = new Map<ExamTaskKind, { earned: number; max: number; taskCount: number }>();
  const modMap = new Map<ModuleId, { earned: number; max: number; taskCount: number }>();

  for (const r of taskResults) {
    const kStat = kindMap.get(r.kind) ?? { earned: 0, max: 0, taskCount: 0 };
    kStat.earned = Math.round((kStat.earned + r.earnedPoints) * 10) / 10;
    kStat.max += r.maxPoints;
    kStat.taskCount += 1;
    kindMap.set(r.kind, kStat);

    const mStat = modMap.get(r.moduleId) ?? { earned: 0, max: 0, taskCount: 0 };
    mStat.earned = Math.round((mStat.earned + r.earnedPoints) * 10) / 10;
    mStat.max += r.maxPoints;
    mStat.taskCount += 1;
    modMap.set(r.moduleId, mStat);
  }

  const byKind = Array.from(kindMap.entries()).map(([kind, st]) => ({
    kind,
    earned: st.earned,
    max: st.max,
    pct: st.max > 0 ? Math.round((st.earned / st.max) * 100) : 0,
    taskCount: st.taskCount,
  }));

  const byModule = Array.from(modMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([moduleId, st]) => ({
      moduleId,
      earned: st.earned,
      max: st.max,
      pct: st.max > 0 ? Math.round((st.earned / st.max) * 100) : 0,
      taskCount: st.taskCount,
    }));

  return {
    earnedPoints,
    maxPoints,
    points100,
    grade,
    fullCount,
    partialCount,
    wrongCount,
    bySituation,
    byKind,
    byModule,
    taskResults,
  };
}
