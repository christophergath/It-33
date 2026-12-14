import type { GlossaryTerm, LessonReference, ReadingSection } from '../../types/classroom';

export interface TextbookExpansion {
  extraReadingSections: ReadingSection[];
  extraGlossary?: GlossaryTerm[];
  references: LessonReference[];
}
