import type { LocalizedText, TaskKind } from './core';

export type ModuleId = 'M1' | 'M2' | 'M3' | 'M4' | 'M5' | 'M6' | 'M7' | 'M8';

export type ExamPart = 'AP1' | 'AP2' | 'AP1/AP2';

export interface ModuleMetadata {
  id: ModuleId;
  code: string;
  name: LocalizedText;
  shortName: LocalizedText;
  description: LocalizedText;
  examPart: ExamPart;
  examWeight: number; // percentage weight in IHK exams
  icon: string;
  topics: LocalizedText[];
}

export type QuestionType = 'single' | 'multi';

export interface Question {
  id: string;
  moduleId: ModuleId;
  examPart: ExamPart;
  taskKind?: TaskKind;
  difficulty: 1 | 2 | 3;
  type: QuestionType;
  prompt: LocalizedText;
  codeSnippet?: string;
  options: LocalizedText[];
  correctIndices: number[];
  explanation: LocalizedText;
  distractorFeedback?: Record<number, LocalizedText>;
  relatedLessonId?: string;
  tags: string[];
}

export type FlashcardDeckId =
  | 'ports'
  | 'osi'
  | 'ip_cidr'
  | 'cli_sql'
  | 'infra_sec'
  | 'wiso_ihk'
  | 'custom';

export type FlashcardDirection = 'normal' | 'reverse' | 'mixed';

export interface Flashcard {
  id: string;
  deckId?: FlashcardDeckId;
  moduleId: ModuleId;
  examPart: ExamPart;
  front: LocalizedText;
  back: LocalizedText;
  reverseFront?: LocalizedText;
  reverseBack?: LocalizedText;
  examTip: LocalizedText;
  sourceQuestionId?: string;
}

export interface SM2State {
  id: string;
  easeFactor: number; // Default 2.5, min 1.3
  interval: number;   // Days
  repetitions: number;
  nextReviewDate: string; // YYYY-MM-DD
  lapses?: number; // Failed recall count for Leech detection (>= 4)
  requeueInSession?: boolean; // Intra-session relearning flag
  lastReviewedDate?: string; // YYYY-MM-DD
  customFront?: LocalizedText;
  customBack?: LocalizedText;
  customTip?: LocalizedText;
  moduleId?: ModuleId;
  examPart?: ExamPart;
}

export type SM2Quality = 0 | 3 | 4 | 5; // 0 = Again, 3 = Hard, 4 = Good, 5 = Easy

export interface ModuleStat {
  answered: number;
  correct: number;
  avgResponseTimeMs: number;
  answeredQuestionIds?: string[];
}
