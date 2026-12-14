import type { LocalizedText, TaskKind } from './core';
import type { ExamPart, ModuleId } from './curriculum';

export type ClassroomStageId = 'einstieg' | 'ap1' | 'ap2' | 'pruefung';

export type LernfeldId =
  | 'lf1'
  | 'lf2'
  | 'lf3'
  | 'lf4'
  | 'lf5'
  | 'lf6'
  | 'lf7'
  | 'lf8'
  | 'lf9'
  | 'lf10a'
  | 'lf11a'
  | 'lf12a';

export type ClassroomSubjectId =
  | 'elektrotechnik'
  | 'it_mathe'
  | 'word'
  | 'excel'
  | 'powerpoint'
  | 'windows'
  | 'linux'
  | 'hardware'
  | 'netzwerk'
  | 'sicherheit'
  | 'datenbanken'
  | 'programmierung'
  | 'bwl_wiso'
  | 'lernpsychologie';

export type InteractiveLabType =
  | 'cidr_slider'
  | 'electro_circuit'
  | 'binary_units'
  | 'excel_sandbox'
  | 'office_inspector'
  | 'hardware_mainboard'
  | 'osi_encapsulation'
  | 'ipv6_compressor'
  | 'linux_chmod_fhs'
  | 'windows_ntfs_gpo'
  | 'raid_failure_sim'
  | 'crypto_firewall'
  | 'db_norm_algo'
  | 'biz_psych_coach'
  | 'packet_animator'
  | 'vlan_routing_sim'
  | 'code_uml_stepper'
  | 'wireshark_inspector'
  | 'attack_defense_sim';

export interface GlossaryTerm {
  term: string;
  simpleExplanation: LocalizedText;
}

export interface ReadingComparisonTable {
  caption: LocalizedText;
  headers: LocalizedText[];
  rows: LocalizedText[][];
}

export interface ReadingSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  bulletPoints?: LocalizedText[];
  formulaOrCommand?: string;
  comparisonTable?: ReadingComparisonTable;
  deepDive?: LocalizedText;
}

export interface LessonReference {
  title: LocalizedText;
  url: string;
  source: string;
  summary?: LocalizedText;
}

export interface InlineClozeItem {
  id: string;
  sentenceBefore: LocalizedText;
  sentenceAfter: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface CommonMistakeItem {
  wrongThought: LocalizedText;
  rightUnderstanding: LocalizedText;
}

export interface ClassroomMiniCheck {
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  feedback: LocalizedText;
}

export interface ClassroomLesson {
  id: string;
  order: number;
  stage: ClassroomStageId;
  lernfeld?: LernfeldId;
  subject: ClassroomSubjectId;
  moduleId: ModuleId;
  examPart: ExamPart;
  taskKind: TaskKind;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  keyTakeaway: LocalizedText;
  learningObjectives?: LocalizedText[];

  // Phase 1: Everyday analogy (kid-friendly, zero prior knowledge) + glossary
  everydayAnalogy: {
    title: LocalizedText;
    story: LocalizedText;
    simpleStory?: LocalizedText[];
    howItWorksSteps?: LocalizedText[];
    ahaMoment?: LocalizedText;
    mapping: { everyday: LocalizedText; itConcept: LocalizedText }[];
  };
  glossary: GlossaryTerm[];

  // Phase 2: Full structured textbook reading + inline active recall + IHK exam depth + external references
  readingSections: ReadingSection[];
  inlineCloze?: InlineClozeItem[];
  ihkDeepDive: {
    heading: LocalizedText;
    points: LocalizedText[];
  };
  references?: LessonReference[];

  // Phase 3: Interactive Offline Mini-Lab (1 of 19 designer-grade widgets)
  interactiveLab: {
    type: InteractiveLabType;
    preset?: string;
    prompt: LocalizedText;
  };

  // Phase 4: Common mistakes / exam traps + worked example
  commonMistakes: CommonMistakeItem[];
  workedExample: {
    title: LocalizedText;
    steps: LocalizedText[];
    result: LocalizedText;
  };

  // Phase 5: Understanding Check + Feynman self-explanation + direct bridge to practice
  miniChecks: ClassroomMiniCheck[];
  feynmanKeywords?: string[];
  nextAction: {
    label: LocalizedText;
    targetView:
      | 'game-rapid-quiz'
      | 'calc-lab'
      | 'game-incident-terminal'
      | 'project-studio'
      | 'game-exam-simulator';
  };
}
