import {
  CPM_SCENARIOS,
  FIREWALL_SCENARIOS,
  IHK_SQL_DB,
  SQL_CASE_TASKS,
  VLSM_SCENARIOS,
} from '../data/caseStudies';
import {
  EXAM_NUMERIC_TASKS,
  EXAM_SHORT_TEXT_TASKS,
  EXAM_SITUATIONS_BY_PRESET,
} from '../data/examRichTasks';
import {
  gradeCpmSubmission,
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
import { shuffleArray } from './masteryEngine';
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

/* ============================================================================
 * 1. PARSING & GRADING UTILITIES
 * ============================================================================ */

/**
 * Parses German or English decimal numbers (e.g. "15.180,50", "171,8", "171.8", "102 Min.").
 */
export function parseGermanNumber(raw: string): number | null {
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
    // Distinguish thousand separator "15.180" from decimal "171.8" or "17.28"
    const parts = cleaned.split('.');
    if (parts.length === 2 && parts[1].length === 3 && parts[0].length >= 1 && parts[0] !== '0') {
      normalized = cleaned.replace('.', '');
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
  const parsed = parseGermanNumber(rawInput);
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
  const norm = rawText.toLowerCase().trim();
  const totalRubricMax = spec.criteria.reduce((sum, c) => sum + c.points, 0) || 1;
  let rubricEarned = 0;

  const criteriaResults = spec.criteria.map((criterion) => {
    const hit =
      norm.length >= 10 &&
      criterion.keywords.some((kw) => norm.includes(kw.toLowerCase()));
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
  preferredModules?: ModuleId[],
  usedIds?: Set<string>
): Question[] {
  const used = usedIds ?? new Set<string>();
  const basePool = shuffleArray(buildExamQuestionPool(allQuestions, preset)).filter(
    (q) => !used.has(q.id)
  );
  const picked: Question[] = [];

  if (preferredModules && preferredModules.length > 0) {
    for (const q of basePool) {
      if (picked.length >= count) break;
      if (preferredModules.includes(q.moduleId)) {
        picked.push(q);
        used.add(q.id);
      }
    }
  }
  for (const q of basePool) {
    if (picked.length >= count) break;
    if (!used.has(q.id)) {
      picked.push(q);
      used.add(q.id);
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
  allQuestions: Question[]
): ExamBlueprint {
  const situations = EXAM_SITUATIONS_BY_PRESET[preset.id];
  const isCompact = timingMode === 'compact' || preset.id === 'quick';
  const usedQuestionIds = new Set<string>();
  const rawTasks: ExamTask[] = [];

  const pushChoiceBatch = (
    situationId: string,
    count: number,
    modules: ModuleId[]
  ) => {
    const qs = chooseChoiceQuestions(allQuestions, preset, count, modules, usedQuestionIds);
    for (const q of qs) {
      rawTasks.push({
        id: `t_choice_${q.id}`,
        situationId,
        taskNumber: '',
        kind: 'choice',
        moduleId: q.moduleId,
        examPart: q.examPart,
        points: 3,
        question: q,
      });
    }
  };

  const pushNumeric = (situationId: string, spec: ExamNumericTaskSpec, points: number) => {
    rawTasks.push({
      id: `t_${spec.id}`,
      situationId,
      taskNumber: '',
      kind: 'numeric',
      moduleId: spec.moduleId,
      examPart: spec.examPart,
      lessonId: spec.lessonId,
      points,
      spec,
    });
  };

  const pushShortText = (situationId: string, spec: ExamShortTextTaskSpec, points: number) => {
    rawTasks.push({
      id: `t_${spec.id}`,
      situationId,
      taskNumber: '',
      kind: 'short-text',
      moduleId: spec.moduleId,
      examPart: spec.examPart,
      lessonId: spec.lessonId,
      points,
      spec,
    });
  };

  if (preset.id === 'ap1') {
    const nums = pickByIds(EXAM_NUMERIC_TASKS, [
      'num_ap1_power_socket',
      'num_ap1_procurement',
      'num_ap1_transfer',
      'num_ap1_switch_power',
      'num_ap1_afa',
    ]);
    const texts = pickByIds(EXAM_SHORT_TEXT_TASKS, [
      'txt_ap1_dsgvo',
      'txt_ap1_dhcp',
      'txt_ap1_specs',
    ]);
    // HS 1: Arbeitsplatz & Kalkulation
    pushChoiceBatch('hs_ap1_1', isCompact ? 3 : 5, ['M2', 'M8']);
    if (nums[0]) pushNumeric('hs_ap1_1', nums[0], 6);
    if (nums[1]) pushNumeric('hs_ap1_1', nums[1], 8);
    // HS 2: Grundnetzwerk & DSGVO
    pushChoiceBatch('hs_ap1_2', isCompact ? 3 : 5, ['M1', 'M6']);
    if (nums[2]) pushNumeric('hs_ap1_2', nums[2], 8);
    if (!isCompact && nums[3]) pushNumeric('hs_ap1_2', nums[3], 6);
    if (texts[0]) pushShortText('hs_ap1_2', texts[0], 8);
    if (!isCompact && texts[1]) pushShortText('hs_ap1_2', texts[1], 8);
    // HS 3: Projekt, CPM & Wirtschaftlichkeit
    pushChoiceBatch('hs_ap1_3', isCompact ? 2 : 4, ['M8', 'M3', 'M7']);
    if (nums[4]) pushNumeric('hs_ap1_3', nums[4], 6);
    if (texts[2]) pushShortText('hs_ap1_3', texts[2], 8);
    rawTasks.push({
      id: 't_case_cpm_ap1',
      situationId: 'hs_ap1_3',
      taskNumber: '',
      kind: 'case-cpm',
      moduleId: 'M8',
      examPart: 'AP1',
      lessonId: 'les_m8_cpm_wiso',
      points: 12,
      scenario: CPM_SCENARIOS[0],
      editableNodeIds: ['B', 'C', 'D', 'E'],
    });
  } else if (preset.id === 'ap2_part1') {
    const nums = pickByIds(EXAM_NUMERIC_TASKS, [
      'num_ap2p1_subnet_hosts',
      'num_ap2p1_raid5',
      'num_ap2p1_ups',
      'num_ap2p1_backup',
      'num_ap2p1_pue',
    ]);
    const texts = pickByIds(EXAM_SHORT_TEXT_TASKS, [
      'txt_ap2p1_vlan',
      'txt_ap2p1_backup_321',
      'txt_ap2p1_virt_container',
    ]);
    // HS 1: Netzwerkdesign & VLSM Case
    pushChoiceBatch('hs_ap2p1_1', isCompact ? 3 : 5, ['M1']);
    if (nums[0]) pushNumeric('hs_ap2p1_1', nums[0], 6);
    if (texts[0]) pushShortText('hs_ap2p1_1', texts[0], 8);
    rawTasks.push({
      id: 't_case_vlsm_ap2p1',
      situationId: 'hs_ap2p1_1',
      taskNumber: '',
      kind: 'case-vlsm',
      moduleId: 'M1',
      examPart: 'AP2',
      lessonId: 'les_m1_vlsm_ipv6',
      points: 14,
      scenario: VLSM_SCENARIOS[0],
    });
    // HS 2: Storage, RAID, Backup & USV
    pushChoiceBatch('hs_ap2p1_2', isCompact ? 3 : 4, ['M5']);
    if (nums[1]) pushNumeric('hs_ap2p1_2', nums[1], 6);
    if (nums[2]) pushNumeric('hs_ap2p1_2', nums[2], 8);
    if (!isCompact && nums[3]) pushNumeric('hs_ap2p1_2', nums[3], 6);
    if (texts[1]) pushShortText('hs_ap2p1_2', texts[1], 8);
    // HS 3: Server, AD, Virtualisierung & Cloud
    pushChoiceBatch('hs_ap2p1_3', isCompact ? 3 : 5, ['M3', 'M4']);
    if (!isCompact && nums[4]) pushNumeric('hs_ap2p1_3', nums[4], 6);
    if (texts[2]) pushShortText('hs_ap2p1_3', texts[2], 8);
  } else if (preset.id === 'ap2_part2') {
    const nums = pickByIds(EXAM_NUMERIC_TASKS, [
      'num_ap2p2_sla',
      'num_ap2p2_mss',
      'num_ap2p2_siem',
    ]);
    const texts = pickByIds(EXAM_SHORT_TEXT_TASKS, [
      'txt_ap2p2_dmz',
      'txt_ap2p2_pki',
      'txt_ap2p2_3nf',
    ]);
    // HS 1: Perimetersicherheit, Firewall ACL Case & PKI
    pushChoiceBatch('hs_ap2p2_1', isCompact ? 3 : 5, ['M6']);
    if (texts[0]) pushShortText('hs_ap2p2_1', texts[0], 8);
    if (!isCompact && texts[1]) pushShortText('hs_ap2p2_1', texts[1], 8);
    rawTasks.push({
      id: 't_case_fw_ap2p2',
      situationId: 'hs_ap2p2_1',
      taskNumber: '',
      kind: 'case-firewall',
      moduleId: 'M6',
      examPart: 'AP2',
      lessonId: 'les_m6_firewall_dmz',
      points: 14,
      scenario: FIREWALL_SCENARIOS[0],
    });
    // HS 2: Datenbanken, 3NF & SQL Case
    pushChoiceBatch('hs_ap2p2_2', isCompact ? 3 : 4, ['M7']);
    if (texts[2]) pushShortText('hs_ap2p2_2', texts[2], 8);
    rawTasks.push({
      id: 't_case_sql_ap2p2',
      situationId: 'hs_ap2p2_2',
      taskNumber: '',
      kind: 'case-sql',
      moduleId: 'M7',
      examPart: 'AP2',
      lessonId: 'les_s2_sql_practice',
      points: 12,
      sqlTask: SQL_CASE_TASKS[isCompact ? 1 : 2],
    });
    // HS 3: SLA, MSS, SIEM & Betrieb
    pushChoiceBatch('hs_ap2p2_3', isCompact ? 3 : 5, ['M3', 'M1', 'M6']);
    if (nums[0]) pushNumeric('hs_ap2p2_3', nums[0], 8);
    if (nums[1]) pushNumeric('hs_ap2p2_3', nums[1], 6);
    if (!isCompact && nums[2]) pushNumeric('hs_ap2p2_3', nums[2], 8);
  } else if (preset.id === 'ap2_wiso') {
    const nums = pickByIds(EXAM_NUMERIC_TASKS, [
      'num_wiso_kalk',
      'num_wiso_amort',
      'num_wiso_breakeven',
    ]);
    const texts = pickByIds(EXAM_SHORT_TEXT_TASKS, [
      'txt_wiso_bbig',
      'txt_wiso_betrvg',
      'txt_wiso_gmbh_ohg',
    ]);
    // HS 1: Arbeits- & Ausbildungsrecht
    pushChoiceBatch('hs_wiso_1', isCompact ? 4 : 6, ['M8']);
    if (texts[0]) pushShortText('hs_wiso_1', texts[0], 8);
    if (!isCompact && texts[1]) pushShortText('hs_wiso_1', texts[1], 8);
    // HS 2: Wirtschaftlichkeit & Rechtsformen
    pushChoiceBatch('hs_wiso_2', isCompact ? 3 : 5, ['M8']);
    if (nums[0]) pushNumeric('hs_wiso_2', nums[0], 8);
    if (nums[1]) pushNumeric('hs_wiso_2', nums[1], 6);
    if (!isCompact && nums[2]) pushNumeric('hs_wiso_2', nums[2], 8);
    if (texts[2]) pushShortText('hs_wiso_2', texts[2], 8);
    // HS 3: Projektsteuerung CPM & DSGVO
    pushChoiceBatch('hs_wiso_3', isCompact ? 3 : 4, ['M6', 'M8']);
    rawTasks.push({
      id: 't_case_cpm_wiso',
      situationId: 'hs_wiso_3',
      taskNumber: '',
      kind: 'case-cpm',
      moduleId: 'M8',
      examPart: 'AP2',
      lessonId: 'les_m8_cpm_wiso',
      points: 12,
      scenario: CPM_SCENARIOS[1],
      editableNodeIds: ['B', 'C', 'D', 'E'],
    });
  } else if (preset.id === 'ap2_sys') {
    const nums = pickByIds(EXAM_NUMERIC_TASKS, [
      'num_ap2p1_raid10',
      'num_ap2p1_ups',
      'num_ap2p2_sla',
    ]);
    const texts = pickByIds(EXAM_SHORT_TEXT_TASKS, [
      'txt_ap2p1_vlan',
      'txt_ap2p2_pki',
      'txt_ap2p1_backup_321',
    ]);
    // HS 1: Netzwerk + VLSM Case
    pushChoiceBatch('hs_sys_1', isCompact ? 3 : 4, ['M1']);
    if (texts[0]) pushShortText('hs_sys_1', texts[0], 8);
    rawTasks.push({
      id: 't_case_vlsm_sys',
      situationId: 'hs_sys_1',
      taskNumber: '',
      kind: 'case-vlsm',
      moduleId: 'M1',
      examPart: 'AP2',
      lessonId: 'les_m1_vlsm_ipv6',
      points: 12,
      scenario: VLSM_SCENARIOS[1],
    });
    // HS 2: DMZ Firewall Case + PKI
    pushChoiceBatch('hs_sys_2', isCompact ? 3 : 4, ['M6']);
    if (texts[1]) pushShortText('hs_sys_2', texts[1], 8);
    rawTasks.push({
      id: 't_case_fw_sys',
      situationId: 'hs_sys_2',
      taskNumber: '',
      kind: 'case-firewall',
      moduleId: 'M6',
      examPart: 'AP2',
      lessonId: 'les_m6_firewall_dmz',
      points: 12,
      scenario: FIREWALL_SCENARIOS[0],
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
      sqlTask: SQL_CASE_TASKS[3],
    });
    // HS 4: Storage, USV, SLA
    pushChoiceBatch('hs_sys_4', isCompact ? 3 : 4, ['M3', 'M4', 'M5']);
    if (nums[0]) pushNumeric('hs_sys_4', nums[0], 6);
    if (nums[1]) pushNumeric('hs_sys_4', nums[1], 6);
    if (nums[2]) pushNumeric('hs_sys_4', nums[2], 6);
    if (!isCompact && texts[2]) pushShortText('hs_sys_4', texts[2], 8);
  } else {
    // quick: 15-minute diagnostic across all modules
    const nums = pickByIds(EXAM_NUMERIC_TASKS, [
      'num_ap2p1_subnet_hosts',
      'num_ap2p1_raid5',
    ]);
    const texts = pickByIds(EXAM_SHORT_TEXT_TASKS, ['txt_ap2p2_dmz']);
    pushChoiceBatch('hs_quick_1', 5, ['M1', 'M2', 'M3', 'M4', 'M5']);
    if (nums[0]) pushNumeric('hs_quick_1', nums[0], 10);
    if (nums[1]) pushNumeric('hs_quick_1', nums[1], 10);
    pushChoiceBatch('hs_quick_2', 5, ['M6', 'M7', 'M8']);
    if (texts[0]) pushShortText('hs_quick_2', texts[0], 14);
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
    correctDisplay: {
      de: 'ALLOW INTERNET→DMZ TCP/443 · ALLOW DMZ→LAN TCP/5432 · ALLOW MGMT→DMZ TCP/22 (+ Implicit DENY ANY)',
      en: 'ALLOW INTERNET→DMZ TCP/443 · ALLOW DMZ→LAN TCP/5432 · ALLOW MGMT→DMZ TCP/22 (+ Implicit DENY ANY)',
    },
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
