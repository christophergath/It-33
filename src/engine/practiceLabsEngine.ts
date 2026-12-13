import type { LocalizedText } from '../types/core';
import type { ModuleId } from '../types/curriculum';

// ============================================================================
// 1. Troubleshooting Inspector (Log / Config Fault Hunting)
// ============================================================================

export interface TroubleshootingScenario {
  id: string;
  moduleId: ModuleId;
  examPart: 'AP1' | 'AP2' | 'AP1/AP2';
  title: LocalizedText;
  ticket: LocalizedText;
  artifactTitle: string;
  lines: string[];
  faultLineIndex: number; // 0-based index into lines
  fixOptions: LocalizedText[];
  correctFixIndex: number;
  explanation: LocalizedText;
  relatedLessonId?: string;
}

export interface TroubleshootingGrade {
  points: number;
  maxPoints: number;
  lineCorrect: boolean;
  fixCorrect: boolean;
  passed: boolean;
}

export function evaluateTroubleshootingAttempt(
  selectedLine: number | null,
  selectedFixIndex: number | null,
  scenario: TroubleshootingScenario
): TroubleshootingGrade {
  const lineCorrect = selectedLine === scenario.faultLineIndex;
  const fixCorrect = selectedFixIndex === scenario.correctFixIndex;
  const points = (lineCorrect ? 5 : 0) + (fixCorrect ? 5 : 0);
  return {
    points,
    maxPoints: 10,
    lineCorrect,
    fixCorrect,
    passed: lineCorrect && fixCorrect,
  };
}

// ============================================================================
// 2. CLI Command Trainer (Deterministic Offline Bash / PowerShell / Cisco Parser)
// ============================================================================

export type CliEnvironment = 'linux' | 'powershell' | 'cisco';

export interface CliPattern {
  /** Base command aliases (lowercased), e.g. ['ss'] or ['copy', 'wr', 'write'] */
  commands: string[];
  /** Each inner group is an OR-list of acceptable tokens/flags; every outer group must match */
  requiredGroups: string[][];
  /** Optional individual short-flag characters that must be present in any `-xyz` cluster (e.g. ['t','l','n']) */
  requiredShortFlags?: string[];
}

export interface CliDrill {
  id: string;
  env: CliEnvironment;
  moduleId: ModuleId;
  promptPrefix: string;
  title: LocalizedText;
  task: LocalizedText;
  hint: LocalizedText;
  patterns: CliPattern[];
  canonicalCommand: string;
  simulatedOutput: string;
  explanation: LocalizedText;
  relatedLessonId?: string;
}

export interface CliEvaluation {
  passed: boolean;
  normalizedInput: string;
  simulatedOutput: string;
  feedback: LocalizedText;
}

function tokenizeCommand(raw: string): string[] {
  let cleaned = raw.trim();
  // Strip common prompt prefixes if learner pasted them
  cleaned = cleaned.replace(/^(\$|#|PS\s*[^>]*>|Switch\([^)]*\)#|Router\([^)]*\)#)\s*/i, '');
  // Strip optional leading sudo for Linux drills
  cleaned = cleaned.replace(/^sudo\s+/i, '');

  const tokens: string[] = [];
  const regex = /"([^"]*)"|'([^']*)'|(\S+)/g;
  let match: RegExpExecArray | null = regex.exec(cleaned);
  while (match !== null) {
    const token = match[1] ?? match[2] ?? match[3] ?? '';
    if (token) tokens.push(token);
    match = regex.exec(cleaned);
  }
  return tokens;
}

function collectShortFlags(tokens: string[]): Set<string> {
  const flags = new Set<string>();
  for (const tok of tokens) {
    if (tok.startsWith('-') && !tok.startsWith('--') && tok.length >= 2) {
      // Ignore PowerShell named params like -Port or -LockedOut (handled as full tokens)
      const body = tok.slice(1);
      if (/^[a-z0-9]+$/.test(body)) {
        for (const ch of body) {
          flags.add(ch);
        }
      }
    }
  }
  return flags;
}

function matchesPattern(tokens: string[], pattern: CliPattern): boolean {
  if (tokens.length === 0) return false;
  const lowerTokens = tokens.map((t) => t.toLowerCase());
  const first = lowerTokens[0];
  if (!pattern.commands.includes(first)) return false;

  const rest = lowerTokens.slice(1);
  const tokenSet = new Set(rest);
  const shortFlags = collectShortFlags(tokens.slice(1));

  if (pattern.requiredShortFlags && pattern.requiredShortFlags.length > 0) {
    for (const needed of pattern.requiredShortFlags) {
      if (!shortFlags.has(needed.toLowerCase())) {
        return false;
      }
    }
  }

  for (const group of pattern.requiredGroups) {
    const satisfied = group.some((candidate) => {
      const lc = candidate.toLowerCase();
      if (tokenSet.has(lc)) return true;
      // Allow flag=value or trailing slash tolerance
      return rest.some((tok) => tok === lc || tok.replace(/\/+$/, '') === lc);
    });
    if (!satisfied) return false;
  }

  return true;
}

export function evaluateCliCommand(input: string, drill: CliDrill): CliEvaluation {
  const tokens = tokenizeCommand(input);
  const normalizedInput = tokens.join(' ');

  if (tokens.length === 0) {
    return {
      passed: false,
      normalizedInput: '',
      simulatedOutput: '',
      feedback: {
        de: 'Bitte gib zuerst einen Befehl in die Konsole ein.',
        en: 'Please enter a command in the console first.',
      },
    };
  }

  const matched = drill.patterns.some((pattern) => matchesPattern(tokens, pattern));

  if (matched) {
    return {
      passed: true,
      normalizedInput,
      simulatedOutput: drill.simulatedOutput,
      feedback: {
        de: 'Befehl korrekt erkannt und erfolgreich ausgeführt!',
        en: 'Command parsed and executed successfully!',
      },
    };
  }

  // Provide constructive offline syntax feedback
  const expectedCmds = Array.from(new Set(drill.patterns.flatMap((p) => p.commands)));
  const first = tokens[0].toLowerCase();
  if (!expectedCmds.includes(first)) {
    return {
      passed: false,
      normalizedInput,
      simulatedOutput: `bash/cli: '${tokens[0]}' — unexpected command for this task.`,
      feedback: {
        de: `Das Basis-Kommando „${tokens[0]}“ passt nicht zu dieser Aufgabe. Tipp: Prüfe den Hinweis oder verwende das passende System-Tool (${expectedCmds.slice(0, 2).join(' / ')}).`,
        en: `The base command "${tokens[0]}" does not fit this task. Check the hint or use ${expectedCmds.slice(0, 2).join(' / ')}.`,
      },
    };
  }

  return {
    passed: false,
    normalizedInput,
    simulatedOutput: `Syntax incomplete for '${tokens[0]}'. Missing required option(s) or target argument.`,
    feedback: {
      de: `Guter Ansatz mit „${tokens[0]}“! Es fehlen noch entscheidende Parameter, Flags oder das richtige Zielobjekt.`,
      en: `Good start with "${tokens[0]}"! One or more required flags or target arguments are missing.`,
    },
  };
}

// ============================================================================
// 3. Semi-Open IHK Operator Rubric Evaluator (100% Deterministic, Zero AI)
// ============================================================================

export type IhkOperatorType = 'Nennen' | 'Erläutern' | 'Begründen' | 'Vergleichen';

export interface RubricCriterion {
  id: string;
  label: LocalizedText;
  maxPoints: number;
  /** Any keyword match in normalized lowercase text flags this criterion as detected */
  keywords: string[];
}

export interface OperatorRubricTask {
  id: string;
  moduleId: ModuleId;
  examPart: 'AP1' | 'AP2' | 'AP1/AP2';
  operator: IhkOperatorType;
  title: LocalizedText;
  prompt: LocalizedText;
  criteria: RubricCriterion[];
  modelAnswer: LocalizedText;
  relatedLessonId?: string;
}

export interface RubricEvaluation {
  criteriaHits: {
    id: string;
    detected: boolean;
    matchedKeywords: string[];
    maxPoints: number;
  }[];
  detectedPoints: number;
  maxPoints: number;
}

function normalizeGermanText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9\-/.\s]/g, ' ');
}

export function evaluateRubricKeywords(
  answerText: string,
  task: OperatorRubricTask
): RubricEvaluation {
  const normalized = normalizeGermanText(answerText);
  const rawLower = answerText.toLowerCase();

  let detectedPoints = 0;
  let maxPoints = 0;

  const criteriaHits = task.criteria.map((criterion) => {
    maxPoints += criterion.maxPoints;
    const matchedKeywords = criterion.keywords.filter((kw) => {
      const normKw = normalizeGermanText(kw).trim();
      const rawKw = kw.toLowerCase().trim();
      return (normKw.length > 0 && normalized.includes(normKw)) || rawLower.includes(rawKw);
    });
    const detected = matchedKeywords.length > 0;
    if (detected) detectedPoints += criterion.maxPoints;
    return {
      id: criterion.id,
      detected,
      matchedKeywords,
      maxPoints: criterion.maxPoints,
    };
  });

  return {
    criteriaHits,
    detectedPoints,
    maxPoints,
  };
}

// ============================================================================
// 4. Interactive PAP / Algorithm Variable Dry-Run Trace Table
// ============================================================================

export interface PapTraceTask {
  id: string;
  moduleId: ModuleId;
  title: LocalizedText;
  description: LocalizedText;
  pseudocode: string[];
  columns: string[];
  expectedRows: Record<string, string>[];
  explanation: LocalizedText;
}

export interface PapTraceGrade {
  cellResults: Record<string, boolean>[];
  correctCells: number;
  totalCells: number;
  points: number;
  maxPoints: number;
  passed: boolean;
}

export function gradePapTraceTable(
  userRows: Record<string, string>[],
  task: PapTraceTask
): PapTraceGrade {
  let correctCells = 0;
  const totalCells = task.expectedRows.length * task.columns.length;

  const cellResults = task.expectedRows.map((expectedRow, rowIdx) => {
    const userRow = userRows[rowIdx] ?? {};
    const rowRes: Record<string, boolean> = {};
    for (const col of task.columns) {
      const actual = (userRow[col] ?? '').trim().toLowerCase();
      const expected = (expectedRow[col] ?? '').trim().toLowerCase();
      const ok = actual === expected;
      if (ok) correctCells += 1;
      rowRes[col] = ok;
    }
    return rowRes;
  });

  const maxPoints = 10;
  const points = totalCells > 0 ? Math.round((correctCells / totalCells) * maxPoints) : 0;

  return {
    cellResults,
    correctCells,
    totalCells,
    points,
    maxPoints,
    passed: points >= 7,
  };
}
