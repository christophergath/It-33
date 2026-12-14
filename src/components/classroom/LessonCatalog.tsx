import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookMarked,
  CheckCircle2,
  ChevronRight,
  FilePenLine,
  Search,
  X,
} from 'lucide-react';
import {
  CLASSROOM_LERNFELDER,
  CLASSROOM_LERNFELD_MAP,
  CLASSROOM_LESSONS,
  CLASSROOM_STAGES,
  CLASSROOM_STAGE_MAP,
  CLASSROOM_SUBJECTS,
  CLASSROOM_SUBJECT_MAP,
} from '../../data/classroomLessons';
import type {
  ClassroomStageId,
  ClassroomSubjectId,
  LernfeldId,
} from '../../types/classroom';
import type { LessonProgress, LocalizedText } from '../../types/core';
import { StudioPageHeader, StudioSegmentedTabs } from '../shared/StudioPrimitives';

type CatalogBrowseMode = 'stages' | 'lernfelder';

interface LessonCatalogProps {
  language: 'de' | 'en';
  completedLessons: Record<string, LessonProgress>;
  lessonBookmarks: string[];
  lessonNotes: Record<string, string>;
  labels: {
    lessonsTitle: string;
    lessonsSubtitle: string;
    lessonCompleted: string;
    lessonStart: string;
  };
  localize: (text: LocalizedText) => string;
  onOpenLesson: (lessonId: string) => void;
  onToggleBookmark: (lessonId: string) => void;
}

export function LessonCatalog({
  language,
  completedLessons,
  lessonBookmarks,
  lessonNotes,
  labels,
  localize,
  onOpenLesson,
  onToggleBookmark,
}: LessonCatalogProps) {
  const [catalogMode, setCatalogMode] = useState<CatalogBrowseMode>('stages');
  const [stageFilter, setStageFilter] = useState<ClassroomStageId | 'ALL'>('ALL');
  const [lernfeldFilter, setLernfeldFilter] = useState<LernfeldId | 'ALL'>('ALL');
  const [subjectFilter, setSubjectFilter] = useState<ClassroomSubjectId | 'ALL'>('ALL');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const completedCount = useMemo(
    () => Object.values(completedLessons).filter((entry) => entry.completed).length,
    [completedLessons]
  );

  const stageProgress = useMemo(() => {
    const map: Record<ClassroomStageId, { done: number; total: number }> = {
      einstieg: { done: 0, total: 0 },
      ap1: { done: 0, total: 0 },
      ap2: { done: 0, total: 0 },
      pruefung: { done: 0, total: 0 },
    };
    for (const lesson of CLASSROOM_LESSONS) {
      map[lesson.stage].total += 1;
      if (completedLessons[lesson.id]?.completed) map[lesson.stage].done += 1;
    }
    return map;
  }, [completedLessons]);

  const lernfeldProgress = useMemo(() => {
    const map = {} as Record<LernfeldId, { done: number; total: number }>;
    for (const lf of CLASSROOM_LERNFELDER) map[lf.id] = { done: 0, total: 0 };
    for (const lesson of CLASSROOM_LESSONS) {
      if (!lesson.lernfeld) continue;
      map[lesson.lernfeld].total += 1;
      if (completedLessons[lesson.id]?.completed) map[lesson.lernfeld].done += 1;
    }
    return map;
  }, [completedLessons]);

  const availableSubjects = useMemo(() => {
    const set = new Set<ClassroomSubjectId>();
    for (const lesson of CLASSROOM_LESSONS) {
      if (catalogMode === 'stages') {
        if (stageFilter === 'ALL' || lesson.stage === stageFilter) set.add(lesson.subject);
      } else if (lernfeldFilter === 'ALL' || lesson.lernfeld === lernfeldFilter) {
        set.add(lesson.subject);
      }
    }
    return CLASSROOM_SUBJECTS.filter((s) => set.has(s.id));
  }, [catalogMode, stageFilter, lernfeldFilter]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CLASSROOM_LESSONS.filter((lesson) => {
      if (catalogMode === 'stages') {
        if (stageFilter !== 'ALL' && lesson.stage !== stageFilter) return false;
      } else if (lernfeldFilter !== 'ALL' && lesson.lernfeld !== lernfeldFilter) {
        return false;
      }
      if (subjectFilter !== 'ALL' && lesson.subject !== subjectFilter) return false;
      if (bookmarksOnly && !lessonBookmarks.includes(lesson.id)) return false;
      if (!q) return true;
      const lfMeta = lesson.lernfeld ? CLASSROOM_LERNFELD_MAP[lesson.lernfeld] : null;
      const haystack = [
        lesson.title.de,
        lesson.title.en,
        lesson.subtitle.de,
        lesson.subtitle.en,
        lesson.keyTakeaway.de,
        lesson.keyTakeaway.en,
        lfMeta ? `${lfMeta.code} ${lfMeta.title.de} ${lfMeta.title.en}` : '',
        lessonNotes[lesson.id] ?? '',
        ...lesson.glossary.map(
          (g) => `${g.term} ${g.simpleExplanation.de} ${g.simpleExplanation.en}`
        ),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [
    catalogMode,
    stageFilter,
    lernfeldFilter,
    subjectFilter,
    bookmarksOnly,
    searchQuery,
    lessonBookmarks,
    lessonNotes,
  ]);

  const handleStageSelect = (nextStage: ClassroomStageId | 'ALL') => {
    setStageFilter(nextStage);
    setSubjectFilter('ALL');
  };

  const handleLernfeldSelect = (nextLf: LernfeldId | 'ALL') => {
    setLernfeldFilter(nextLf);
    setSubjectFilter('ALL');
  };

  const activeStageMeta = stageFilter !== 'ALL' ? CLASSROOM_STAGE_MAP[stageFilter] : null;
  const activeLernfeldMeta = lernfeldFilter !== 'ALL' ? CLASSROOM_LERNFELD_MAP[lernfeldFilter] : null;

  const hasActiveFilters =
    searchQuery.trim().length > 0 || subjectFilter !== 'ALL' || bookmarksOnly;

  return (
    <div className="max-w-5xl mx-auto space-y-7 pb-10" data-testid="classroom-catalog-view">
      {/* Open Editorial Header */}
      <StudioPageHeader
        title={labels.lessonsTitle}
        subtitle={
          language === 'de'
            ? `${CLASSROOM_LESSONS.length} Lektionen von Einstieg bis AP2 — kompakt nach Stufen oder Lernfeldern.`
            : `${CLASSROOM_LESSONS.length} lessons from foundations to AP2 — organized by stage or learning field.`
        }
        meta={
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <strong className="text-slate-900 dark:text-slate-100">{completedCount}</strong> /{' '}
            {CLASSROOM_LESSONS.length} {language === 'de' ? 'erledigt' : 'done'}
          </span>
        }
        actions={
          <StudioSegmentedTabs
            ariaLabel={language === 'de' ? 'Katalog-Ansicht' : 'Catalog view'}
            value={catalogMode}
            onChange={setCatalogMode}
            items={[
              {
                id: 'stages',
                label: language === 'de' ? 'Stufen' : 'Stages',
                testId: 'catalog-mode-stages',
              },
              {
                id: 'lernfelder',
                label: 'LF1–LF12a',
                testId: 'catalog-mode-lernfelder',
              },
            ]}
          />
        }
      />

      {/* Stage Underline Tabs OR Compact Lernfeld Strip */}
      {catalogMode === 'stages' ? (
        <div className="space-y-3">
          <StudioSegmentedTabs
            variant="underline"
            ariaLabel={language === 'de' ? 'Lernstufen' : 'Learning stages'}
            value={stageFilter}
            onChange={handleStageSelect}
            items={[
              {
                id: 'ALL',
                label: language === 'de' ? 'Alle' : 'All',
                count: CLASSROOM_LESSONS.length,
                testId: 'stage-all-btn',
              },
              ...CLASSROOM_STAGES.map((stage) => ({
                id: stage.id as ClassroomStageId | 'ALL',
                label: `${localize(stage.badge)} · ${localize(stage.title).split(':')[0]}`,
                count: `${stageProgress[stage.id].done}/${stageProgress[stage.id].total}`,
                testId: `stage-card-${stage.id}`,
              })),
            ]}
          />
          {activeStageMeta && (
            <p className="text-[13px] text-slate-500 dark:text-slate-400">
              {localize(activeStageMeta.subtitle)}
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-3" data-testid="lernfeld-grid">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              data-testid="stage-all-btn"
              onClick={() => handleLernfeldSelect('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                lernfeldFilter === 'ALL'
                  ? 'btn-accent'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-white/[0.06]'
              }`}
            >
              {language === 'de' ? 'Alle' : 'All'} ({CLASSROOM_LESSONS.length})
            </button>
            {CLASSROOM_LERNFELDER.map((lf) => {
              const selected = lernfeldFilter === lf.id;
              const prog = lernfeldProgress[lf.id];
              return (
                <button
                  key={lf.id}
                  type="button"
                  data-testid={`lernfeld-card-${lf.id}`}
                  onClick={() => handleLernfeldSelect(selected ? 'ALL' : lf.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer tabular-nums ${
                    selected
                      ? 'btn-accent'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-white/[0.06]'
                  }`}
                >
                  {lf.code}
                  <span className="ml-1 opacity-65 text-[10.5px]">
                    {prog.done}/{prog.total}
                  </span>
                </button>
              );
            })}
          </div>
          {activeLernfeldMeta && (
            <p className="text-[13px] text-slate-500 dark:text-slate-400">
              <strong className="text-slate-800 dark:text-slate-200 font-semibold">
                {activeLernfeldMeta.code} — {localize(activeLernfeldMeta.title)}:
              </strong>{' '}
              {localize(activeLernfeldMeta.summary)}
            </p>
          )}
        </div>
      )}

      {/* Calm Single-Line Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="classroom-search-input"
            placeholder={
              language === 'de'
                ? 'Thema, Lernfeld (z. B. LF9) oder Begriff suchen…'
                : 'Search topic, learning field (e.g. LF9), or term…'
            }
            className="w-full surface-card rounded-xl pl-10 pr-9 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[color:var(--accent-border)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <select
            aria-label={language === 'de' ? 'Fach filtern' : 'Filter subject'}
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as ClassroomSubjectId | 'ALL')}
            className="surface-card rounded-xl px-3 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[color:var(--accent-border)] cursor-pointer max-w-[190px]"
          >
            <option value="ALL">{language === 'de' ? 'Alle Fächer' : 'All Subjects'}</option>
            {availableSubjects.map((subj) => (
              <option key={subj.id} value={subj.id}>
                {localize(subj.label)}
              </option>
            ))}
          </select>

          <button
            type="button"
            data-testid="bookmarks-filter-btn"
            onClick={() => setBookmarksOnly((v) => !v)}
            className={`px-3 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              bookmarksOnly ? 'btn-accent' : 'btn-secondary'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{language === 'de' ? 'Gemerkt' : 'Saved'}</span>
            <span className="font-mono tabular-nums">({lessonBookmarks.length})</span>
          </button>
        </div>
      </div>

      {/* Airy Editorial Studio Lesson List */}
      {filteredLessons.length === 0 ? (
        <div className="surface-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {language === 'de'
              ? 'Keine Lektion passt zu deinen aktuellen Filtern.'
              : 'No lessons match your current filters.'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setStageFilter('ALL');
                setLernfeldFilter('ALL');
                setSubjectFilter('ALL');
                setBookmarksOnly(false);
                setSearchQuery('');
              }}
              className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              {language === 'de' ? 'Filter zurücksetzen' : 'Reset filters'}
            </button>
          )}
        </div>
      ) : (
        <section className="studio-list" aria-label={labels.lessonsTitle}>
          {filteredLessons.map((lesson) => {
            const done = Boolean(completedLessons[lesson.id]?.completed);
            const saved = lessonBookmarks.includes(lesson.id);
            const hasNote = Boolean((lessonNotes[lesson.id] ?? '').trim().length > 0);
            const subjMeta = CLASSROOM_SUBJECT_MAP[lesson.subject];
            const lfMeta = lesson.lernfeld ? CLASSROOM_LERNFELD_MAP[lesson.lernfeld] : null;

            return (
              <div
                key={lesson.id}
                data-testid={`lesson-card-${lesson.id}`}
                className="studio-row group flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4"
              >
                <button
                  type="button"
                  data-testid={`open-lesson-${lesson.id}`}
                  onClick={() => onOpenLesson(lesson.id)}
                  className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 rounded-lg"
                >
                  {/* Number / Completed Indicator */}
                  <span className="w-7 shrink-0 flex items-center justify-center">
                    {done ? (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                        aria-label={labels.lessonCompleted}
                      />
                    ) : (
                      <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500 tabular-nums">
                        {String(lesson.order).padStart(2, '0')}
                      </span>
                    )}
                  </span>

                  {/* Title + Max 1-Line Subtitle */}
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14.5px] font-semibold text-slate-900 dark:text-slate-50 group-hover:text-[color:var(--accent-primary)] transition-colors truncate">
                      {localize(lesson.title)}
                    </span>
                    <span className="block text-[12.5px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                      {localize(lesson.subtitle)}
                    </span>
                  </span>

                  {/* Quiet Right Metadata */}
                  <span className="hidden md:flex items-center gap-2 font-mono text-[11.5px] text-slate-400 dark:text-slate-500 tabular-nums whitespace-nowrap shrink-0 pl-2">
                    {lfMeta && (
                      <span className="text-slate-600 dark:text-slate-300 font-medium">
                        {lfMeta.code}
                      </span>
                    )}
                    {lfMeta && <span aria-hidden="true">·</span>}
                    <span className="max-w-[120px] truncate">{localize(subjMeta.label)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lesson.estimatedMinutes}m</span>
                  </span>
                </button>

                {/* Subtle Note / Bookmark / Arrow */}
                <div className="flex items-center gap-1 shrink-0">
                  {hasNote && (
                    <FilePenLine
                      className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 mr-1"
                      aria-label={
                        language === 'de' ? 'Persönliche Notiz vorhanden' : 'Personal note saved'
                      }
                    />
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(lesson.id);
                    }}
                    aria-label={language === 'de' ? 'Lesezeichen umschalten' : 'Toggle bookmark'}
                    className="p-2 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-200/60 dark:hover:bg-white/[0.06] cursor-pointer transition-colors"
                  >
                    {saved ? (
                      <BookMarked
                        className="w-4 h-4"
                        style={{ color: 'var(--accent-primary)' }}
                      />
                    ) : (
                      <Bookmark className="w-4 h-4" />
                    )}
                  </button>
                  <ChevronRight
                    className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-hover:translate-x-0.5 transition-all pointer-events-none shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
