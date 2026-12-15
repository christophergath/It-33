import type { LocalizedText } from './core';
import type { ExamPart, ModuleId, Question } from './curriculum';
import type { ExamPreset, ExamTimingMode, IhkGradeResult } from './games';
import type {
  CpmCaseScenario,
  FirewallCaseScenario,
  NutzwertExamScenario,
  SqlCaseTask,
  VlsmCaseScenario,
} from '../data/caseStudies';
import type {
  CpmUserNodeInput,
  FirewallRule,
  NutzwertUserInput,
  VlsmUserRow,
} from '../engine/caseStudyEngines';

export type ExamTaskKind =
  | 'choice'
  | 'numeric'
  | 'short-text'
  | 'case-vlsm'
  | 'case-sql'
  | 'case-cpm'
  | 'case-firewall'
  | 'case-nutzwert';

export interface ExamHandlungssituation {
  id: string;
  code: string; // e.g. 'HS 1'
  company: string;
  title: LocalizedText;
  briefing: LocalizedText;
  specs: Array<{ label: LocalizedText; value: string }>;
}

export interface ExamNumericTaskSpec {
  id: string;
  examPart: ExamPart;
  moduleId: ModuleId;
  lessonId?: string;
  title: LocalizedText;
  prompt: LocalizedText;
  unit: string;
  expectedValue: number;
  tolerance: number; // absolute tolerance (e.g. 0.5)
  decimalPlaces?: number;
  formulaHint: LocalizedText;
  workedSteps: LocalizedText[];
}

export interface ShortTextRubricCriterion {
  id: string;
  label: LocalizedText;
  keywords: string[]; // case-insensitive substrings / stems (any hit counts)
  points: number;
}

export interface ExamShortTextTaskSpec {
  id: string;
  examPart: ExamPart;
  moduleId: ModuleId;
  lessonId?: string;
  operator: LocalizedText; // e.g. "Erläutern Sie" / "Begründen Sie"
  title: LocalizedText;
  prompt: LocalizedText;
  criteria: ShortTextRubricCriterion[];
  modelAnswer: LocalizedText;
}

export interface ExamTaskBase {
  id: string;
  situationId: string;
  taskNumber: string; // e.g. "1.1", "2.3"
  kind: ExamTaskKind;
  moduleId: ModuleId;
  examPart: ExamPart;
  lessonId?: string;
  points: number; // exact IHK points toward 100-pt total
}

export interface ExamChoiceTask extends ExamTaskBase {
  kind: 'choice';
  question: Question;
}

export interface ExamNumericTask extends ExamTaskBase {
  kind: 'numeric';
  spec: ExamNumericTaskSpec;
}

export interface ExamShortTextTask extends ExamTaskBase {
  kind: 'short-text';
  spec: ExamShortTextTaskSpec;
}

export interface ExamVlsmCaseTask extends ExamTaskBase {
  kind: 'case-vlsm';
  scenario: VlsmCaseScenario;
}

export interface ExamSqlCaseTask extends ExamTaskBase {
  kind: 'case-sql';
  sqlTask: SqlCaseTask;
}

export interface ExamCpmCaseTask extends ExamTaskBase {
  kind: 'case-cpm';
  scenario: CpmCaseScenario;
  editableNodeIds: string[];
}

export interface ExamFirewallCaseTask extends ExamTaskBase {
  kind: 'case-firewall';
  scenario: FirewallCaseScenario;
}

export interface ExamNutzwertCaseTask extends ExamTaskBase {
  kind: 'case-nutzwert';
  scenario: NutzwertExamScenario;
}

export type ExamTask =
  | ExamChoiceTask
  | ExamNumericTask
  | ExamShortTextTask
  | ExamVlsmCaseTask
  | ExamSqlCaseTask
  | ExamCpmCaseTask
  | ExamFirewallCaseTask
  | ExamNutzwertCaseTask;

export interface ExamBlueprint {
  id: string;
  preset: ExamPreset;
  timingMode: ExamTimingMode;
  durationMinutes: number;
  allowFormulaSheet: boolean;
  situations: ExamHandlungssituation[];
  tasks: ExamTask[];
  totalPoints: number;
  sourceSelection?: {
    choiceIds: string[];
    numericIds: string[];
    shortTextIds: string[];
    caseIds: string[];
  };
}

export type ExamTaskAnswer =
  | { kind: 'choice'; selectedIndices: number[] }
  | { kind: 'numeric'; rawValue: string }
  | { kind: 'short-text'; text: string }
  | { kind: 'case-vlsm'; rows: Record<string, VlsmUserRow> }
  | { kind: 'case-sql'; sql: string }
  | {
      kind: 'case-cpm';
      inputs: Record<string, CpmUserNodeInput>;
      criticalPathIds: string[];
    }
  | { kind: 'case-firewall'; rules: FirewallRule[] }
  | { kind: 'case-nutzwert'; input: NutzwertUserInput };

export type ExamAnswerMap = Record<string, ExamTaskAnswer>;

export interface ExamTaskGradeResult {
  taskId: string;
  taskNumber: string;
  situationId: string;
  kind: ExamTaskKind;
  moduleId: ModuleId;
  examPart: ExamPart;
  lessonId?: string;
  title: LocalizedText;
  earnedPoints: number;
  maxPoints: number;
  status: 'full' | 'partial' | 'wrong';
  userDisplay: LocalizedText;
  correctDisplay: LocalizedText;
  explanation: LocalizedText;
  workedSteps?: LocalizedText[];
  criteriaResults?: Array<{
    label: LocalizedText;
    hit: boolean;
    earned: number;
    max: number;
  }>;
}

export interface ExamEvaluationSummary {
  earnedPoints: number;
  maxPoints: number;
  points100: number;
  grade: IhkGradeResult;
  fullCount: number;
  partialCount: number;
  wrongCount: number;
  bySituation: Array<{
    situation: ExamHandlungssituation;
    earned: number;
    max: number;
    pct: number;
    taskCount: number;
  }>;
  byKind: Array<{
    kind: ExamTaskKind;
    earned: number;
    max: number;
    pct: number;
    taskCount: number;
  }>;
  byModule: Array<{
    moduleId: ModuleId;
    earned: number;
    max: number;
    pct: number;
    taskCount: number;
  }>;
  taskResults: ExamTaskGradeResult[];
}
