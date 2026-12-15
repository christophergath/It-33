import type { ExamSectionId, LocalizedText } from '../types/core';
import type { Question } from '../types/curriculum';
import type { ExamPreset, IhkGradeResult, IhkOverallPassResult } from '../types/games';
import { examPartMatchesTrack } from './masteryEngine';

export const EXAM_PRESETS: ExamPreset[] = [
  {
    id: 'ap1',
    examPart: 'AP1',
    sectionId: 'ap1',
    isOfficialSection: true,
    shortTitle: {
      de: 'AP1 · IT-Arbeitsplatz',
      en: 'AP1 · IT Workstation',
    },
    title: {
      de: 'IHK AP1 · Einrichten eines IT-gestützten Arbeitsplatzes',
      en: 'IHK AP1 · Setting Up an IT-Supported Workstation',
    },
    subtitle: {
      de: 'Hardware, Strom/Datenraten, Grundnetzwerk, DSGVO, Algorithmik & Nutzwertanalyse',
      en: 'Hardware, power/transfer math, core networking, GDPR, algorithms & weighted scoring',
    },
    weightLabel: { de: '20 %', en: '20%' },
    questionCount: 24,
    durationMinutes: 90,
    officialDurationMinutes: 90,
    compactDurationMinutes: 45,
    modules: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'],
    embeddedCaseTasks: 1,
  },
  {
    id: 'ap2_part1',
    examPart: 'AP2',
    sectionId: 'ap2_part1',
    isOfficialSection: true,
    shortTitle: {
      de: 'AP2 Teil 1 · Planen & Umsetzen',
      en: 'AP2 Part 1 · Planning',
    },
    title: {
      de: 'IHK AP2 Teil 1 · Planen & Umsetzen eines Projektes (FISI)',
      en: 'IHK AP2 Part 1 · Planning & Implementing an IT Project',
    },
    subtitle: {
      de: 'VLSM, IPv6, VLAN/Routing, Server/AD/Linux, Cloud, RAID, Backup & USV',
      en: 'VLSM, IPv6, VLAN/routing, Server/AD/Linux, cloud, RAID, backup & UPS',
    },
    weightLabel: { de: '10 %', en: '10%' },
    questionCount: 24,
    durationMinutes: 90,
    officialDurationMinutes: 90,
    compactDurationMinutes: 45,
    modules: ['M1', 'M3', 'M4', 'M5'],
    embeddedCaseTasks: 1,
  },
  {
    id: 'ap2_part2',
    examPart: 'AP2',
    sectionId: 'ap2_part2',
    isOfficialSection: true,
    shortTitle: {
      de: 'AP2 Teil 2 · Konzeption & Admin',
      en: 'AP2 Part 2 · Architecture',
    },
    title: {
      de: 'IHK AP2 Teil 2 · Konzeption & Administration von IT-Systemen',
      en: 'IHK AP2 Part 2 · Design & Administration of IT Systems',
    },
    subtitle: {
      de: 'DMZ-Firewall, PKI/TLS, BSI-Grundschutz, 3NF, SQL (JOIN/GROUP BY) & SIEM/SLA',
      en: 'DMZ firewall, PKI/TLS, BSI security, 3NF, SQL (JOIN/GROUP BY) & SIEM/SLA',
    },
    weightLabel: { de: '10 %', en: '10%' },
    questionCount: 24,
    durationMinutes: 90,
    officialDurationMinutes: 90,
    compactDurationMinutes: 45,
    modules: ['M6', 'M7', 'M3', 'M1'],
    embeddedCaseTasks: 2,
  },
  {
    id: 'ap2_wiso',
    examPart: 'AP2',
    sectionId: 'ap2_wiso',
    isOfficialSection: true,
    shortTitle: {
      de: 'AP2 Teil 3 · WiSo & Recht',
      en: 'AP2 Part 3 · WiSo & Law',
    },
    title: {
      de: 'IHK AP2 Teil 3 · Wirtschafts- und Sozialkunde (WiSo)',
      en: 'IHK AP2 Part 3 · Economics, Labor Law & Social Studies (WiSo)',
    },
    subtitle: {
      de: 'BBiG, BGB-Arbeits-/Kaufrecht, BetrVG, Lohn/Sozialversicherung, Rechtsformen & Markt',
      en: 'BBiG, labor & commercial law, Works Council, payroll/social insurance, legal forms & markets',
    },
    weightLabel: { de: '10 %', en: '10%' },
    questionCount: 20,
    durationMinutes: 60,
    officialDurationMinutes: 60,
    compactDurationMinutes: 30,
    modules: ['M8'],
    embeddedCaseTasks: 0,
  },
  {
    id: 'ap2_sys',
    examPart: 'AP2',
    sectionId: 'ap2_part1',
    isOfficialSection: false,
    shortTitle: {
      de: 'AP2 Gesamt-Mix (T1 + T2)',
      en: 'AP2 Combined (P1 + P2)',
    },
    title: {
      de: 'IHK AP2 Gesamt-Simulation (Teil 1 + Teil 2)',
      en: 'IHK AP2 Combined Mock (Parts 1 & 2)',
    },
    subtitle: {
      de: 'Vollständige technische Belastungsprobe mit VLSM, Firewall & SQL',
      en: 'Full technical endurance mock with VLSM, Firewall & SQL cases',
    },
    weightLabel: { de: 'Teil 1 & 2', en: 'Parts 1 & 2' },
    questionCount: 32,
    durationMinutes: 90,
    officialDurationMinutes: 90,
    compactDurationMinutes: 50,
    modules: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7'],
    embeddedCaseTasks: 3,
  },
  {
    id: 'quick',
    examPart: 'AP1/AP2',
    isOfficialSection: false,
    shortTitle: {
      de: 'FISI Quick-Check',
      en: 'FISI Quick Check',
    },
    title: {
      de: 'FISI Quick-Check (AP1 & AP2 Diagnose)',
      en: 'FISI Quick Check (AP1 & AP2 Diagnostic)',
    },
    subtitle: {
      de: 'Kompakter 15-Minuten-Härtetest quer durch alle 8 Kernmodule',
      en: 'Compact 15-minute diagnostic sprint across all 8 core modules',
    },
    weightLabel: { de: '15 Min.', en: '15 min' },
    questionCount: 15,
    durationMinutes: 15,
    officialDurationMinutes: 15,
    compactDurationMinutes: 15,
    modules: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8'],
    embeddedCaseTasks: 0,
  },
];

const NON_WISO_TECH_PM_TAGS = new Set([
  'netzplan',
  'cpm',
  'free float',
  'gantt',
  'scrum',
  'agile',
  'smart',
  'magic triangle',
  'sla',
  'availability',
  'itil',
  'monitoring',
  'lastenheft',
  'pflichtenheft',
]);

function isAuthenticWisoQuestion(q: Question): boolean {
  if (q.moduleId !== 'M8') return false;
  const lowerTags = (q.tags ?? []).map((t) => t.toLowerCase());
  if (lowerTags.some((t) => NON_WISO_TECH_PM_TAGS.has(t))) return false;
  return true;
}

/**
 * Selects exam-accurate question pool strictly matching preset examPart (AP1 vs AP2) and modules.
 * For AP2 WiSo, excludes technical PM/CPM/ITIL/SLA questions so only genuine WiSo topics appear.
 */
export function buildExamQuestionPool(allQuestions: Question[], preset: ExamPreset): Question[] {
  const track = preset.examPart === 'AP1' ? 'AP1' : preset.examPart === 'AP2' ? 'AP2' : 'ALL';
  const strictMatches = allQuestions.filter((q) => {
    if (!preset.modules.includes(q.moduleId)) return false;
    if (!examPartMatchesTrack(q.examPart, track)) return false;
    if (preset.id === 'ap2_wiso') return isAuthenticWisoQuestion(q);
    return true;
  });
  if (strictMatches.length >= preset.questionCount) {
    return strictMatches;
  }
  const relaxedMatches = allQuestions.filter((q) => {
    if (!preset.modules.includes(q.moduleId)) return false;
    if (preset.id === 'ap2_wiso') return examPartMatchesTrack(q.examPart, track);
    return true;
  });
  return relaxedMatches.length > 0 ? relaxedMatches : allQuestions;
}

export interface QuestionPartialScore {
  earnedPoints: number;
  maxPoints: number;
  status: 'full' | 'partial' | 'wrong';
}

/**
 * Realistic IHK partial-credit scoring (2 points per question):
 * - Single-choice: 2 pts exact match, else 0.
 * - Multi-select: proportional credit based on (correctPicks - wrongPicks) / expected.length,
 *   rounded to nearest 0.5 pt, clamped to [0, 2]. Full 2 pts only on exact match.
 */
export function scoreExamQuestionPartialCredit(
  q: Question,
  pickedIndices: number[]
): QuestionPartialScore {
  const maxPoints = 2;
  const picked = Array.from(new Set(pickedIndices)).sort((a, b) => a - b);
  const expected = Array.from(new Set(q.correctIndices)).sort((a, b) => a - b);

  const exactMatch =
    picked.length === expected.length && expected.every((v, idx) => v === picked[idx]);
  if (exactMatch) {
    return { earnedPoints: maxPoints, maxPoints, status: 'full' };
  }

  if (q.type !== 'multi' || expected.length <= 1 || picked.length === 0) {
    return { earnedPoints: 0, maxPoints, status: 'wrong' };
  }

  const expectedSet = new Set(expected);
  let hits = 0;
  let wrongPicks = 0;
  for (const idx of picked) {
    if (expectedSet.has(idx)) hits += 1;
    else wrongPicks += 1;
  }

  const netRatio = Math.max(0, (hits - wrongPicks) / expected.length);
  // Round to 0.5 steps, cap strictly below maxPoints (1.5 max for partial)
  const rawEarned = Math.round(netRatio * maxPoints * 2) / 2;
  const earnedPoints = Math.min(maxPoints - 0.5, Math.max(0, rawEarned));
  return {
    earnedPoints,
    maxPoints,
    status: earnedPoints > 0 ? 'partial' : 'wrong',
  };
}

/**
 * Official IHK 100-Point Grading Scale (IHK-Notenschlüssel):
 * 92–100: Note 1 (sehr gut)
 * 81–91:  Note 2 (gut)
 * 67–80:  Note 3 (befriedigend)
 * 50–66:  Note 4 (ausreichend)
 * 30–49:  Note 5 (mangelhaft)
 *  0–29:  Note 6 (ungenügend)
 */
export function gradeIhkPoints(rawPoints: number): IhkGradeResult {
  const points = Math.max(0, Math.min(100, Math.round(rawPoints)));

  if (points >= 92) {
    const decimal = Number((1.0 + ((100 - points) / 8) * 0.4).toFixed(1));
    return {
      points,
      grade: decimal,
      gradeInteger: 1,
      passed: true,
      label: { de: 'Sehr gut', en: 'Very Good' },
    };
  }
  if (points >= 81) {
    const decimal = Number((1.5 + ((91 - points) / 10) * 0.9).toFixed(1));
    return {
      points,
      grade: decimal,
      gradeInteger: 2,
      passed: true,
      label: { de: 'Gut', en: 'Good' },
    };
  }
  if (points >= 67) {
    const decimal = Number((2.5 + ((80 - points) / 13) * 0.9).toFixed(1));
    return {
      points,
      grade: decimal,
      gradeInteger: 3,
      passed: true,
      label: { de: 'Befriedigend', en: 'Satisfactory' },
    };
  }
  if (points >= 50) {
    const decimal = Number((3.5 + ((66 - points) / 16) * 0.9).toFixed(1));
    return {
      points,
      grade: decimal,
      gradeInteger: 4,
      passed: true,
      label: { de: 'Ausreichend', en: 'Sufficient' },
    };
  }
  if (points >= 30) {
    const decimal = Number((4.5 + ((49 - points) / 19) * 0.9).toFixed(1));
    return {
      points,
      grade: decimal,
      gradeInteger: 5,
      passed: false,
      label: { de: 'Mangelhaft', en: 'Deficient' },
    };
  }
  return {
    points,
    grade: 6.0,
    gradeInteger: 6,
    passed: false,
    label: { de: 'Ungenügend', en: 'Insufficient' },
  };
}

/**
 * Official German IHK FISI AO 2020 Pass/Fail Evaluation (§ 17 AusbV):
 * - Weights: AP1 (20%), AP2 Part 1 (10%), AP2 Part 2 (10%), AP2 WiSo (10%), AP2 Project (50%)
 * - Passing conditions:
 *   1. Overall weighted score >= 50
 *   2. AP2 Project (50%) >= 50 (Sperrfach)
 *   3. At least 3 of the 4 AP2 areas >= 50 (so max 1 deficient area in AP2)
 *   4. No AP2 area < 30 points ("ungenügend" = immediate fail)
 */
export function evaluateIhkOverallPass(
  scores: Record<ExamSectionId, number>
): IhkOverallPassResult {
  const ap1 = Math.max(0, Math.min(100, scores.ap1));
  const p1 = Math.max(0, Math.min(100, scores.ap2_part1));
  const p2 = Math.max(0, Math.min(100, scores.ap2_part2));
  const wiso = Math.max(0, Math.min(100, scores.ap2_wiso));
  const proj = Math.max(0, Math.min(100, scores.ap2_project));

  const weightedPoints = Math.round(
    ap1 * 0.2 + p1 * 0.1 + p2 * 0.1 + wiso * 0.1 + proj * 0.5
  );
  const grade = gradeIhkPoints(weightedPoints);

  const ap2Areas = [p1, p2, wiso, proj];
  const insufficientCount = ap2Areas.filter((v) => v < 50).length;
  const unsatisfactoryCount = ap2Areas.filter((v) => v < 30).length;
  const sperrfachFailed = proj < 50;

  const reasons: LocalizedText[] = [];
  if (weightedPoints < 50) {
    reasons.push({
      de: `Gesamtergebnis unter 50 Punkten (${weightedPoints} Pkt.).`,
      en: `Overall weighted score below 50 points (${weightedPoints} pts).`,
    });
  }
  if (sperrfachFailed) {
    reasons.push({
      de: `Sperrfach Projektarbeit nicht bestanden (${proj} Pkt. < 50 Pkt. Pflichtgrenze).`,
      en: `Capstone Project Sperrfach failed (${proj} pts < 50 pt threshold).`,
    });
  }
  if (unsatisfactoryCount > 0) {
    reasons.push({
      de: `Mindestens ein AP2-Prüfungsbereich ist „ungenügend" (< 30 Punkte) — sofortiges Nichtbestehen.`,
      en: `At least one AP2 area is below 30 points (Note 6) — automatic fail under AO 2020.`,
    });
  }
  if (insufficientCount > 1) {
    reasons.push({
      de: `${insufficientCount} AP2-Bereiche unter 50 Punkten (maximal 1 mangelhafter schriftlicher Bereich erlaubt).`,
      en: `${insufficientCount} AP2 areas below 50 points (at most 1 written area between 30–49 is allowed).`,
    });
  }

  const passed =
    weightedPoints >= 50 &&
    !sperrfachFailed &&
    unsatisfactoryCount === 0 &&
    insufficientCount <= 1;

  // Mündliche Ergänzungsprüfung (15 min) can rescue if Project >= 50, no Note 6, and written area(s) caused failure
  const writtenDeficient = [p1, p2, wiso].filter((v) => v >= 30 && v < 50).length;
  const oralSupplementPossible =
    !passed && !sperrfachFailed && unsatisfactoryCount === 0 && writtenDeficient >= 1 && writtenDeficient <= 2;

  if (passed) {
    reasons.push({
      de: `Alle AO-2020-Bestehenskriterien erfüllt — Abschlussprüfung bestanden (${weightedPoints} Punkte, Note ${grade.grade.toFixed(1)})!`,
      en: `All AO 2020 passing requirements satisfied — Exam passed (${weightedPoints} pts, Grade ${grade.grade.toFixed(1)})!`,
    });
  }

  return {
    weightedPoints,
    grade,
    passed,
    sperrfachFailed,
    insufficientCount,
    unsatisfactoryCount,
    oralSupplementPossible,
    reasons,
  };
}
