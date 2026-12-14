import {
  AlertTriangle,
  ArrowRight,
  BookOpenText,
  Calculator,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GraduationCap,
  Library,
  Lightbulb,
  ListChecks,
  Sparkles,
  Square,
  XCircle,
} from 'lucide-react';
import type { ClassroomLesson } from '../../types/classroom';
import type { LocalizedText } from '../../types/core';
import { InteractiveLabHost } from './labs/InteractiveLabHost';
import {
  FeynmanNotesCard,
  GlossaryMatchDrill,
  InlineClozeCard,
} from './LessonInteractiveBlocks';
import { RichTechText } from '../shared/RichTechText';

export type LessonPhase = 'concept' | 'reading' | 'lab' | 'example' | 'check';

interface LessonPhaseContentProps {
  lesson: ClassroomLesson;
  nextLesson: ClassroomLesson | null;
  phase: LessonPhase;
  language: 'de' | 'en';
  isLargeFont: boolean;
  bodyTextClass: string;
  checkedObjectives: number[];
  solvedInlineIds: string[];
  lessonNoteText: string;
  openDeepDives: Record<number, boolean>;
  answers: Record<number, number>;
  submitted: boolean;
  localize: (text: LocalizedText) => string;
  onToggleObjective: (idx: number) => void;
  onMarkInlineSolved: (id: string) => void;
  onToggleDeepDive: (idx: number) => void;
  onSelectAnswer: (qIdx: number, oIdx: number) => void;
  onSubmitChecks: () => void;
  onRetryChecks: () => void;
  onSaveNote: (text: string) => void;
  onLaunchNextAction: () => void;
  onOpenLesson: (lessonId: string) => void;
}

export function LessonPhaseContent({
  lesson,
  nextLesson,
  phase,
  language,
  isLargeFont,
  bodyTextClass,
  checkedObjectives,
  solvedInlineIds,
  lessonNoteText,
  openDeepDives,
  answers,
  submitted,
  localize,
  onToggleObjective,
  onMarkInlineSolved,
  onToggleDeepDive,
  onSelectAnswer,
  onSubmitChecks,
  onRetryChecks,
  onSaveNote,
  onLaunchNextAction,
  onOpenLesson,
}: LessonPhaseContentProps) {
  if (phase === 'concept') {
    const hasObjectives = Boolean(lesson.learningObjectives && lesson.learningObjectives.length > 0);
    const storyParagraphs =
      lesson.everydayAnalogy.simpleStory && lesson.everydayAnalogy.simpleStory.length > 0
        ? lesson.everydayAnalogy.simpleStory
        : [lesson.everydayAnalogy.story];
    const howItWorksSteps = lesson.everydayAnalogy.howItWorksSteps ?? [];
    const ahaMoment = lesson.everydayAnalogy.ahaMoment;

    return (
      <>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <section
            className={`surface-card rounded-2xl p-5 sm:p-7 space-y-6 ${
              hasObjectives ? 'xl:col-span-8' : 'xl:col-span-12'
            }`}
          >
            <div className="space-y-1.5">
              <div
                className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider"
                style={{ color: 'var(--accent-primary)' }}
              >
                <Lightbulb className="w-4 h-4" />
                <span>
                  {language === 'de'
                    ? 'Phase 1 · Kinderleicht erklärt (ohne Vorwissen)'
                    : 'Phase 1 · Explained Simply (No Prior Knowledge)'}
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                {localize(lesson.everydayAnalogy.title)}
              </h2>
            </div>

            <div className="space-y-3.5">
              {storyParagraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className={`text-slate-800 dark:text-slate-200 prose-readable leading-relaxed ${bodyTextClass}`}
                >
                  <RichTechText text={localize(paragraph)} />
                </p>
              ))}
            </div>

            {howItWorksSteps.length > 0 && (
              <div className="surface-inset rounded-xl p-4 sm:p-5 border border-slate-200/80 dark:border-white/[0.06] space-y-3.5">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  {language === 'de'
                    ? 'So klappt es Schritt für Schritt'
                    : 'How It Works Step by Step'}
                </div>
                <ol className="space-y-3">
                  {howItWorksSteps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-3">
                      <span
                        className="w-6 h-6 rounded-lg shrink-0 mt-0.5 flex items-center justify-center text-xs font-mono font-bold tabular-nums border"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent-primary)',
                          borderColor: 'var(--accent-border)',
                        }}
                      >
                        {sIdx + 1}
                      </span>
                      <span
                        className={`text-slate-800 dark:text-slate-200 leading-relaxed ${bodyTextClass}`}
                      >
                        <RichTechText text={localize(step)} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="surface-inset rounded-xl overflow-hidden border border-slate-200/80 dark:border-white/[0.06]">
              <div className="grid grid-cols-1 sm:grid-cols-2 px-4 py-2.5 text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400 border-b border-slate-200/80 dark:border-white/[0.06]">
                <span>{language === 'de' ? 'Im Alltag kennst du…' : 'In everyday life…'}</span>
                <span>{language === 'de' ? 'In der IT heißt das…' : 'In IT this is…'}</span>
              </div>
              <div className="divide-y divide-slate-200/80 dark:divide-white/[0.05]">
                {lesson.everydayAnalogy.mapping.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-4 px-4 py-3 text-sm leading-relaxed"
                  >
                    <span className="text-slate-700 dark:text-slate-300">{localize(row.everyday)}</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100 flex items-start gap-2">
                      <ArrowRight
                        className="w-4 h-4 shrink-0 mt-0.5 hidden sm:inline"
                        style={{ color: 'var(--accent-primary)' }}
                      />
                      <span>
                        <RichTechText text={localize(row.itConcept)} />
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {ahaMoment && (
              <div className="rounded-xl p-4 sm:p-5 border border-emerald-500/30 bg-emerald-500/[0.08] dark:bg-emerald-500/[0.11] space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>
                    {language === 'de'
                      ? 'Aha!-Merksatz (in einem Satz)'
                      : 'Aha! Takeaway (In One Sentence)'}
                  </span>
                </div>
                <p
                  className={`font-semibold text-slate-900 dark:text-slate-100 leading-relaxed ${bodyTextClass}`}
                >
                  {localize(ahaMoment)}
                </p>
              </div>
            )}
          </section>

          {hasObjectives && lesson.learningObjectives && (
            <section
              className="xl:col-span-4 xl:sticky xl:top-24 surface-card rounded-2xl p-5 sm:p-6 space-y-4"
              data-testid="lesson-objectives-card"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  <ListChecks className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                  <span>{language === 'de' ? 'Lernziele zum Abhaken' : 'Learning Objectives'}</span>
                </div>
                <span className="text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                  {checkedObjectives.length}/{lesson.learningObjectives.length}
                </span>
              </div>

              <div className="space-y-2">
                {lesson.learningObjectives.map((obj, idx) => {
                  const isChecked = checkedObjectives.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      data-testid={`objective-item-${idx}`}
                      onClick={() => onToggleObjective(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-start gap-3 transition-colors cursor-pointer border ${
                        isChecked
                          ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100'
                          : 'surface-inset border-slate-200/80 dark:border-white/[0.06] text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/20'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-600 dark:text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs sm:text-sm leading-relaxed ${isChecked ? 'line-through opacity-80' : ''}`}>
                        <RichTechText text={localize(obj)} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        <section className="surface-card rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            <BookOpenText className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <span>
              {language === 'de'
                ? 'Wichtige Fachbegriffe einfach übersetzt'
                : 'Key Terms in Plain Language'}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {lesson.glossary.map((item) => (
              <div key={item.term} className="surface-inset rounded-xl p-4 space-y-1.5 border border-slate-200/80 dark:border-white/[0.06]">
                <div className="font-mono text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                  {item.term}
                </div>
                <p className={`text-slate-700 dark:text-slate-300 ${isLargeFont ? 'text-base leading-[1.72]' : 'text-sm leading-[1.68]'}`}>
                  <RichTechText text={localize(item.simpleExplanation)} />
                </p>
              </div>
            ))}
          </div>

          <GlossaryMatchDrill
            key={`drill-${lesson.id}`}
            lessonId={lesson.id}
            glossary={lesson.glossary}
            alreadySolved={solvedInlineIds.includes('glossary_match')}
            onSolved={() => onMarkInlineSolved('glossary_match')}
          />
        </section>
      </>
    );
  }

  if (phase === 'reading') {
    const scrollTo = (id: string) =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    return (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:hidden flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {lesson.readingSections.map((section, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollTo(`chapter-section-${idx}`)}
              className="shrink-0 min-h-[38px] px-3 py-1.5 rounded-xl surface-card text-xs font-medium text-slate-800 dark:text-slate-200 hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <span
                className="font-mono text-[11px] font-bold tabular-nums"
                style={{ color: 'var(--accent-primary)' }}
              >
                2.{idx + 1}
              </span>
              <span className="max-w-[160px] truncate">{localize(section.heading)}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollTo('chapter-ihk-focus')}
            className="shrink-0 min-h-[38px] px-3 py-1.5 rounded-xl border border-amber-400/30 bg-amber-500/10 text-xs font-semibold text-amber-700 dark:text-amber-300 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <GraduationCap className="w-3.5 h-3.5 shrink-0" />
            <span>{language === 'de' ? 'IHK-Fokus' : 'IHK Focus'}</span>
          </button>
          {lesson.references && lesson.references.length > 0 && (
            <button
              type="button"
              onClick={() => scrollTo('chapter-references')}
              className="shrink-0 min-h-[38px] px-3 py-1.5 rounded-xl surface-card text-xs font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Library className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
              <span>{language === 'de' ? 'Quellen & Wiki' : 'Sources & Wiki'}</span>
            </button>
          )}
        </div>

        <div className="xl:col-span-8 space-y-6">
          <section className="surface-card rounded-2xl p-4 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/80 dark:border-white/[0.07]">
              <div
                className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider"
                style={{ color: 'var(--accent-primary)' }}
              >
                <BookOpenText className="w-4 h-4" />
                <span>
                  {language === 'de'
                    ? 'Phase 2 · Ausführliches Fachkapitel (Schulbuch-Tiefe)'
                    : 'Phase 2 · Structured Textbook Chapter'}
                </span>
              </div>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                {lesson.readingSections.length} {language === 'de' ? 'Abschnitte' : 'Sections'}
                {lesson.references && lesson.references.length > 0
                  ? ` · ${lesson.references.length} ${language === 'de' ? 'Quellen' : 'Sources'}`
                  : ''}{' '}
                · ~{lesson.estimatedMinutes} min
              </span>
            </div>

            <div className="divide-y divide-slate-200/80 dark:divide-white/[0.06]">
              {lesson.readingSections.map((section, idx) => (
                <article
                  key={idx}
                  id={`chapter-section-${idx}`}
                  className="scroll-mt-24 py-7 first:pt-1 last:pb-0 space-y-4"
                >
                  <h2 className="font-display text-lg sm:text-[21px] font-bold text-slate-900 dark:text-slate-100 flex items-baseline gap-2.5">
                    <span
                      className="font-mono text-xs font-bold tabular-nums shrink-0"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      2.{idx + 1}
                    </span>
                    <span>{localize(section.heading)}</span>
                  </h2>

                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className={`text-slate-800 dark:text-slate-200 prose-readable ${bodyTextClass}`}>
                      <RichTechText text={localize(para)} />
                    </p>
                  ))}

                  {section.bulletPoints && section.bulletPoints.length > 0 && (
                    <ul className="space-y-2.5 pt-1 prose-readable">
                      {section.bulletPoints.map((bp, bIdx) => (
                        <li key={bIdx} className={`flex items-start gap-3 text-slate-800 dark:text-slate-200 ${bodyTextClass}`}>
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                            style={{ backgroundColor: 'var(--accent-primary)' }}
                          />
                          <span>
                            <RichTechText text={localize(bp)} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.formulaOrCommand && (
                    <pre className="surface-inset rounded-xl p-4 font-mono text-xs sm:text-[13.5px] leading-relaxed text-slate-900 dark:text-slate-100 overflow-x-auto whitespace-pre-wrap border border-slate-200/80 dark:border-white/[0.08]">
                      {section.formulaOrCommand}
                    </pre>
                  )}

                  {section.comparisonTable && (
                    <div className="surface-inset rounded-xl border border-slate-200/80 dark:border-white/[0.08] overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-white/[0.08] text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                        {localize(section.comparisonTable.caption)}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs sm:text-[13.5px] leading-relaxed">
                          <thead>
                            <tr className="border-b border-slate-200/80 dark:border-white/[0.08] text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
                              {section.comparisonTable.headers.map((header, hIdx) => (
                                <th key={hIdx} className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                                  {localize(header)}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06] tabular-nums">
                            {section.comparisonTable.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="hover:bg-slate-200/40 dark:hover:bg-white/[0.025] transition-colors"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-3.5 py-2.5 align-top ${
                                      cIdx === 0
                                        ? 'font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap'
                                        : 'text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    <RichTechText text={localize(cell)} />
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {section.deepDive && (
                    <div className="rounded-xl border border-slate-200/80 dark:border-white/[0.08] overflow-hidden">
                      <button
                        type="button"
                        data-testid={`section-deepdive-toggle-${idx}`}
                        onClick={() => onToggleDeepDive(idx)}
                        className="w-full surface-inset px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-mono font-semibold text-slate-800 dark:text-slate-200 hover:text-white cursor-pointer transition-colors"
                      >
                        <span className="inline-flex items-center gap-2">
                          <GraduationCap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          <span>
                            {language === 'de'
                              ? 'IHK-Tiefgang & Prüfungsdetail anzeigen'
                              : 'Show IHK Deep-Dive & Exam Detail'}
                          </span>
                        </span>
                        {openDeepDives[idx] ? (
                          <ChevronUp className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                        )}
                      </button>
                      {openDeepDives[idx] && (
                        <div className="px-4 py-3.5 bg-amber-500/[0.06] border-t border-amber-400/15 text-slate-800 dark:text-slate-200 text-sm leading-[1.72] prose-readable">
                          <RichTechText text={localize(section.deepDive)} />
                        </div>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>

          {lesson.inlineCloze && lesson.inlineCloze.length > 0 && (
            <div className="space-y-4">
              {lesson.inlineCloze.map((clozeItem) => (
                <InlineClozeCard
                  key={`${lesson.id}-${clozeItem.id}`}
                  item={clozeItem}
                  alreadySolved={solvedInlineIds.includes(clozeItem.id)}
                  onSolved={onMarkInlineSolved}
                  bodyTextClass={bodyTextClass}
                />
              ))}
            </div>
          )}
        </div>

        <aside className="xl:col-span-4 xl:sticky xl:top-24 space-y-5">
          <section
            id="chapter-ihk-focus"
            className="scroll-mt-20 surface-card rounded-2xl p-5 sm:p-6 space-y-4 border border-amber-400/25"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>{localize(lesson.ihkDeepDive.heading)}</span>
            </div>
            <ul className="space-y-3">
              {lesson.ihkDeepDive.points.map((pt, idx) => (
                <li
                  key={idx}
                  className={`flex items-start gap-2.5 text-slate-800 dark:text-slate-200 ${
                    isLargeFont ? 'text-[15px] leading-[1.7]' : 'text-sm leading-[1.65]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
                  <span>
                    <RichTechText text={localize(pt)} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {lesson.readingSections.length > 1 && (
            <nav
              aria-label={language === 'de' ? 'Kapitel-Übersicht' : 'Chapter outline'}
              className="surface-card rounded-2xl p-5 space-y-3"
            >
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Kapitel in dieser Stunde' : 'Sections in this chapter'}
              </div>
              <ol className="space-y-1">
                {lesson.readingSections.map((section, idx) => (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => scrollTo(`chapter-section-${idx}`)}
                      className="w-full text-left px-2.5 py-2 rounded-lg text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-slate-50 hover:bg-slate-200/70 dark:hover:bg-white/[0.05] transition-colors flex items-baseline gap-2.5 cursor-pointer"
                    >
                      <span
                        className="font-mono text-[11px] font-bold tabular-nums shrink-0"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        2.{idx + 1}
                      </span>
                      <span className="leading-snug">{localize(section.heading)}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {lesson.references && lesson.references.length > 0 && (
            <section
              id="chapter-references"
              data-testid="lesson-references-card"
              className="scroll-mt-24 surface-card rounded-2xl p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  <Library className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                  <span>
                    {language === 'de' ? 'Weiterführende Quellen & Wikipedia' : 'Further Reading & Wikipedia'}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {lesson.references.length}
                </span>
              </div>
              <ul className="divide-y divide-slate-200/80 dark:divide-white/[0.06]">
                {lesson.references.map((ref) => (
                  <li key={ref.url} className="py-2.5 first:pt-0 last:pb-0">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block space-y-1 rounded-lg -mx-2 px-2 py-1 hover:bg-slate-200/60 dark:hover:bg-white/[0.04] transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs sm:text-[13px] font-semibold text-slate-900 dark:text-slate-100 group-hover:underline leading-snug">
                          {localize(ref.title)}
                        </span>
                        <ExternalLink
                          className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {ref.source}
                      </div>
                      {ref.summary && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {localize(ref.summary)}
                        </p>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {lesson.glossary.length > 0 && (
            <section className="surface-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {language === 'de' ? 'Fachbegriffe auf einen Blick' : 'Quick Glossary'}
                </span>
                <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {lesson.glossary.length}
                </span>
              </div>
              <dl className="divide-y divide-slate-200/80 dark:divide-white/[0.06]">
                {lesson.glossary.map((item) => (
                  <div key={item.term} className="py-2.5 first:pt-0 last:pb-0 space-y-0.5">
                    <dt className="font-mono text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                      {item.term}
                    </dt>
                    <dd className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      <RichTechText text={localize(item.simpleExplanation)} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </aside>
      </div>
    );
  }

  if (phase === 'lab') {
    return (
      <InteractiveLabHost
        labType={lesson.interactiveLab.type}
        preset={lesson.interactiveLab.preset}
        prompt={lesson.interactiveLab.prompt}
      />
    );
  }

  if (phase === 'example') {
    return (
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <section className="xl:col-span-7 surface-card rounded-2xl p-5 sm:p-7 space-y-5">
          <div className="space-y-1">
            <div
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider"
              style={{ color: 'var(--accent-primary)' }}
            >
              <Calculator className="w-4 h-4" />
              <span>
                {language === 'de' ? 'Schritt-für-Schritt Praxisbeispiel' : 'Step-by-Step Worked Example'}
              </span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              {localize(lesson.workedExample.title)}
            </h2>
          </div>

          <ol className="space-y-3">
            {lesson.workedExample.steps.map((stepText, idx) => (
              <li key={idx} className="surface-inset rounded-xl p-4 flex items-start gap-3.5">
                <span
                  className="w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 bg-slate-200/60 dark:bg-white/[0.06] tabular-nums"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  {idx + 1}
                </span>
                <span className={`text-slate-800 dark:text-slate-200 prose-readable ${bodyTextClass}`}>
                  <RichTechText text={localize(stepText)} />
                </span>
              </li>
            ))}
          </ol>

          <div className="rounded-xl p-4 border border-emerald-400/25 bg-emerald-500/10 space-y-1">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              {language === 'de' ? 'Ergebnis / Fazit' : 'Final Result'}
            </div>
            <p className={`font-semibold text-emerald-900 dark:text-emerald-100 prose-readable ${bodyTextClass}`}>
              <RichTechText text={localize(lesson.workedExample.result)} />
            </p>
          </div>
        </section>

        <section className="xl:col-span-5 xl:sticky xl:top-24 surface-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              {language === 'de' ? 'Typische Denkfehler & IHK-Fallen' : 'Common Myths & IHK Traps'}
            </span>
          </div>

          <div className="space-y-4">
            {lesson.commonMistakes.map((mistake, idx) => (
              <div
                key={idx}
                className="space-y-2 pb-4 border-b border-slate-200/80 dark:border-white/[0.06] last:border-b-0 last:pb-0"
              >
                <div className="space-y-1 rounded-xl p-3.5 border border-rose-500/25 bg-rose-500/[0.05]">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>{language === 'de' ? 'Falsch gedacht' : 'Common Myth'}</span>
                  </div>
                  <p className={`text-slate-700 dark:text-slate-300 ${isLargeFont ? 'text-base leading-[1.7]' : 'text-sm leading-[1.62]'}`}>
                    <RichTechText text={localize(mistake.wrongThought)} />
                  </p>
                </div>

                <div className="space-y-1 rounded-xl p-3.5 border border-emerald-500/25 bg-emerald-500/[0.05]">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{language === 'de' ? 'Richtig verstanden' : 'Right Understanding'}</span>
                  </div>
                  <p className={`text-slate-900 dark:text-slate-100 ${isLargeFont ? 'text-base leading-[1.7]' : 'text-sm leading-[1.62]'}`}>
                    <RichTechText text={localize(mistake.rightUnderstanding)} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Phase 5: Understanding Check + Feynman Notes
  const allAnswered = lesson.miniChecks.every((_, idx) => answers[idx] !== undefined);
  const correctCount = lesson.miniChecks.filter((c, idx) => answers[idx] === c.correctIndex).length;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <section className="xl:col-span-7 surface-card rounded-2xl p-5 sm:p-7 space-y-6">
        <div className="space-y-1">
          <div
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider"
            style={{ color: 'var(--accent-primary)' }}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {language === 'de'
                ? 'Phase 5 · Verständnis-Check (ohne Zeitdruck)'
                : 'Phase 5 · Understanding Check (No Timer)'}
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {language === 'de'
              ? 'Teste kurz aus dem Kopf, ob die wichtigsten Punkte sitzen — danach wartet direkt das passende Übungsmodul!'
              : 'Verify the core ideas from memory — then jump straight into matching practice!'}
          </p>
        </div>

        <div className="space-y-5">
          {lesson.miniChecks.map((check, qIdx) => {
            const selected = answers[qIdx];
            const isCorrect = selected === check.correctIndex;
            return (
              <div key={qIdx} className="surface-inset rounded-xl p-4 sm:p-5 space-y-3">
                <div className={`font-semibold text-slate-900 dark:text-slate-100 ${bodyTextClass}`}>
                  {qIdx + 1}. <RichTechText text={localize(check.question)} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {check.options.map((opt, oIdx) => {
                    const isPicked = selected === oIdx;
                    const isRightOpt = oIdx === check.correctIndex;
                    let btnStyle = 'btn-secondary text-left';
                    if (submitted) {
                      if (isRightOpt) {
                        btnStyle = 'border border-emerald-400/50 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100 text-left';
                      } else if (isPicked && !isRightOpt) {
                        btnStyle = 'border border-rose-400/50 bg-rose-500/15 text-rose-900 dark:text-rose-100 text-left';
                      }
                    } else if (isPicked) {
                      btnStyle = 'btn-accent text-left';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => onSelectAnswer(qIdx, oIdx)}
                        className={`px-3.5 py-2.5 rounded-xl text-sm font-medium leading-snug transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
                      >
                        <RichTechText text={localize(opt)} />
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`rounded-lg p-3.5 text-sm leading-relaxed flex items-start gap-2 ${
                      isCorrect
                        ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-200 border border-emerald-400/20'
                        : 'bg-amber-500/10 text-amber-800 dark:text-amber-200 border border-amber-400/20'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    )}
                    <span>
                      <RichTechText text={localize(check.feedback)} />
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!submitted ? (
          <button
            type="button"
            data-testid="lesson-submit-check-btn"
            disabled={!allAnswered}
            onClick={onSubmitChecks}
            className="btn-accent px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {language === 'de'
                ? 'Antworten prüfen & Unterricht abschließen (+XP)'
                : 'Check Answers & Complete Lesson (+XP)'}
            </span>
          </button>
        ) : (
          <div className="surface-inset rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display font-bold text-base text-slate-900 dark:text-slate-100">
                {correctCount === lesson.miniChecks.length
                  ? language === 'de'
                    ? 'Stark gemacht! Alle Verständnisfragen richtig gelöst (+XP gutgeschrieben).'
                    : 'Awesome! All understanding checks solved (+XP awarded).'
                  : language === 'de'
                    ? `${correctCount} von ${lesson.miniChecks.length} richtig — Unterricht abgeschlossen! Schau dir das Feedback in Ruhe an.`
                    : `${correctCount} of ${lesson.miniChecks.length} correct — lesson completed! Review the feedback calmly.`}
              </div>
              <button
                type="button"
                onClick={onRetryChecks}
                className="btn-secondary px-3 py-1.5 rounded-lg text-xs cursor-pointer"
              >
                {language === 'de' ? 'Check wiederholen' : 'Retry Check'}
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onLaunchNextAction}
                className="btn-accent px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{localize(lesson.nextAction.label)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {nextLesson && (
                <button
                  type="button"
                  onClick={() => onOpenLesson(nextLesson.id)}
                  className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>
                    {language === 'de' ? 'Nächste Stunde:' : 'Next Lesson:'} #
                    {String(nextLesson.order).padStart(2, '0')} {localize(nextLesson.title)}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      <div className="xl:col-span-5 xl:sticky xl:top-24">
        <FeynmanNotesCard
          lessonId={lesson.id}
          value={lessonNoteText}
          keywords={lesson.feynmanKeywords ?? []}
          onChange={onSaveNote}
        />
      </div>
    </div>
  );
}
