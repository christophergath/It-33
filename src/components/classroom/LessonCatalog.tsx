import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookMarked,
  CheckCircle2,
  FilePenLine,
  GraduationCap,
  Layers,
  Search,
  Sliders,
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
import { getLessonTopicIcon, getSubjectIcon } from './lessonIcons';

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
  const [stageFilter, setStageFilter] = useState<ClassroomStageId | 'ALL'>('einstieg');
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
        ...lesson.glossary.map((g) => `${g.term} ${g.simpleExplanation.de} ${g.simpleExplanation.en}`),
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

  return (
    <div className="space-y-6 pb-8" data-testid="classroom-catalog-view">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {labels.lessonsTitle}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">{labels.lessonsSubtitle}</p>
        </div>

        <div className="surface-card rounded-2xl px-4 py-3 flex items-center gap-4 self-start md:self-auto">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {language === 'de' ? 'Unterrichts-Fortschritt' : 'Classroom Progress'}
            </div>
            <div className="font-mono text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {completedCount} / {CLASSROOM_LESSONS.length}
            </div>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {language === 'de' ? 'Mitmach-Labore' : 'Hands-On Labs'}
            </div>
            <div
              className="font-mono text-lg font-bold tabular-nums"
              style={{ color: 'var(--accent-primary)' }}
            >
              19
            </div>
          </div>
        </div>
      </header>

      {/* Dual Catalog Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="segmented-rail inline-flex items-center rounded-2xl p-1"
          role="tablist"
          aria-label={language === 'de' ? 'Katalog-Ansicht' : 'Catalog view'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={catalogMode === 'stages'}
            data-testid="catalog-mode-stages"
            onClick={() => setCatalogMode('stages')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              catalogMode === 'stages'
                ? 'segmented-btn-active'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'Stufen (0–3) & Fächer' : 'Stages (0–3) & Subjects'}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={catalogMode === 'lernfelder'}
            data-testid="catalog-mode-lernfelder"
            onClick={() => setCatalogMode('lernfelder')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              catalogMode === 'lernfelder'
                ? 'segmented-btn-active'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>
              {language === 'de' ? 'IHK-Lernfelder (LF1–LF12a)' : 'IHK Learning Fields (LF1–LF12a)'}
            </span>
          </button>
        </div>

        <span className="text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
          {filteredLessons.length} / {CLASSROOM_LESSONS.length}{' '}
          {language === 'de' ? 'Unterrichtseinheiten angezeigt' : 'lessons shown'}
        </span>
      </div>

      {/* Stage Cards or Lernfeld Cards */}
      {catalogMode === 'stages' ? (
        <section
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5"
          aria-label={language === 'de' ? 'Lernstufen' : 'Learning stages'}
        >
          {CLASSROOM_STAGES.map((stage) => {
            const isSelected = stageFilter === stage.id;
            const prog = stageProgress[stage.id];
            const pct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;

            return (
              <button
                key={stage.id}
                type="button"
                data-testid={`stage-card-${stage.id}`}
                onClick={() => handleStageSelect(isSelected ? 'ALL' : stage.id)}
                className={`rounded-2xl p-4 text-left flex flex-col justify-between gap-3 cursor-pointer transition-all ${
                  isSelected ? 'surface-card ring-2' : 'surface-card-interactive'
                }`}
                style={isSelected ? { boxShadow: '0 0 0 2px var(--accent-primary)' } : undefined}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span
                      className="font-bold uppercase tracking-wider"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {localize(stage.badge)}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">{localize(stage.levelHint)}</span>
                  </div>
                  <div className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {localize(stage.title)}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {localize(stage.subtitle)}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                    <span>
                      {prog.done}/{prog.total} {language === 'de' ? 'Stunden' : 'lessons'}
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-200/60 dark:bg-white/[0.07] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: 'var(--accent-primary)' }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      ) : (
        <section
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
          aria-label={language === 'de' ? 'IHK Lernfelder LF1 bis LF12a' : 'IHK Learning Fields LF1 to LF12a'}
          data-testid="lernfeld-grid"
        >
          {CLASSROOM_LERNFELDER.map((lf) => {
            const isSelected = lernfeldFilter === lf.id;
            const prog = lernfeldProgress[lf.id];
            const pct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;

            return (
              <button
                key={lf.id}
                type="button"
                data-testid={`lernfeld-card-${lf.id}`}
                onClick={() => handleLernfeldSelect(isSelected ? 'ALL' : lf.id)}
                className={`rounded-2xl p-3.5 text-left flex flex-col justify-between gap-2.5 cursor-pointer transition-all ${
                  isSelected ? 'surface-card ring-2' : 'surface-card-interactive'
                }`}
                style={isSelected ? { boxShadow: '0 0 0 2px var(--accent-primary)' } : undefined}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span
                      className="font-bold tracking-wider"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {lf.code} · {lf.year}. {language === 'de' ? 'LJ' : 'Yr'}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">{localize(lf.examHint)}</span>
                  </div>
                  <div className="font-display text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {localize(lf.title)}
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {localize(lf.summary)}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                    <span>
                      {prog.done}/{prog.total} {language === 'de' ? 'Stunden' : 'lessons'}
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-200/60 dark:bg-white/[0.07] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: 'var(--accent-primary)' }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      )}

      {/* Search + Bookmarks + Subject Filter Bar */}
      <section className="surface-card rounded-2xl p-4 space-y-3.5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-600 dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="classroom-search-input"
              placeholder={
                language === 'de'
                  ? 'Thema, Lernfeld (z. B. LF9), Begriff oder eigene Notiz suchen…'
                  : 'Search topic, learning field (e.g. LF9), term, or personal note…'
              }
              className="w-full surface-inset rounded-xl pl-10 pr-9 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 border border-slate-200/80 dark:border-white/[0.07] focus:outline-none focus:border-white/25"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="stage-all-btn"
              onClick={() =>
                catalogMode === 'stages' ? handleStageSelect('ALL') : handleLernfeldSelect('ALL')
              }
              className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                (catalogMode === 'stages' && stageFilter === 'ALL') ||
                (catalogMode === 'lernfelder' && lernfeldFilter === 'ALL')
                  ? 'btn-accent'
                  : 'btn-secondary'
              }`}
            >
              {language === 'de' ? `Alle ${CLASSROOM_LESSONS.length}` : `All ${CLASSROOM_LESSONS.length}`}
            </button>

            <button
              type="button"
              data-testid="bookmarks-filter-btn"
              onClick={() => setBookmarksOnly((v) => !v)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                bookmarksOnly ? 'btn-accent' : 'btn-secondary'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>
                {language === 'de' ? 'Lesezeichen' : 'Bookmarks'} ({lessonBookmarks.length})
              </span>
            </button>
          </div>
        </div>

        <div className="flex overflow-x-auto no-scrollbar lg:flex-wrap items-center gap-1.5 pt-2 pb-0.5 lg:pb-0 border-t border-slate-200/80 dark:border-white/[0.06]">
          <button
            type="button"
            onClick={() => setSubjectFilter('ALL')}
            className={`shrink-0 min-h-[38px] lg:min-h-0 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              subjectFilter === 'ALL'
                ? 'segmented-btn-active'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]'
            }`}
          >
            {language === 'de' ? 'Alle Fächer' : 'All Subjects'}
          </button>

          {availableSubjects.map((subj) => {
            const active = subjectFilter === subj.id;
            const subjIconMeta = getSubjectIcon(subj.id);
            const SubjIcon = subjIconMeta.icon;
            return (
              <button
                key={subj.id}
                type="button"
                data-testid={`subject-filter-${subj.id}`}
                onClick={() => setSubjectFilter(active ? 'ALL' : subj.id)}
                className={`shrink-0 min-h-[38px] lg:min-h-0 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  active
                    ? 'segmented-btn-active'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-white/[0.04]'
                }`}
              >
                <SubjIcon
                  className={`w-3.5 h-3.5 shrink-0 ${active ? '' : subjIconMeta.iconColorClass}`}
                  aria-hidden="true"
                />
                <span>{localize(subj.label)}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lesson Grid */}
      {filteredLessons.length === 0 ? (
        <div className="surface-card rounded-2xl p-8 text-center space-y-3">
          <p className="text-sm text-slate-700 dark:text-slate-300">
            {language === 'de'
              ? 'Keine Unterrichtseinheit passt aktuell zu deinen Filtern.'
              : 'No classroom lessons match your current filters.'}
          </p>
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
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLessons.map((lesson) => {
            const done = Boolean(completedLessons[lesson.id]?.completed);
            const saved = lessonBookmarks.includes(lesson.id);
            const hasNote = Boolean((lessonNotes[lesson.id] ?? '').trim().length > 0);
            const stageMeta = CLASSROOM_STAGE_MAP[lesson.stage];
            const subjMeta = CLASSROOM_SUBJECT_MAP[lesson.subject];
            const lfMeta = lesson.lernfeld ? CLASSROOM_LERNFELD_MAP[lesson.lernfeld] : null;
            const topicIcon = getLessonTopicIcon(lesson);
            const TopicIcon = topicIcon.icon;

            return (
              <div
                key={lesson.id}
                data-testid={`lesson-card-${lesson.id}`}
                className="surface-card-interactive rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-600 dark:text-slate-400">
                      <span
                        className="font-bold tabular-nums"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {String(lesson.order).padStart(2, '0')}
                      </span>
                      <span>·</span>
                      <span>{localize(stageMeta.badge)}</span>
                      {lfMeta && (
                        <>
                          <span>·</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">{lfMeta.code}</span>
                        </>
                      )}
                      <span>·</span>
                      <span className="text-slate-700 dark:text-slate-300">{localize(subjMeta.label)}</span>
                      <span>·</span>
                      <span className="tabular-nums">{lesson.estimatedMinutes} min</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {hasNote && (
                        <FilePenLine
                          className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300"
                          aria-label={language === 'de' ? 'Persönliche Notiz vorhanden' : 'Personal note saved'}
                        />
                      )}
                      {done && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                          aria-label={labels.lessonCompleted}
                        />
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBookmark(lesson.id);
                        }}
                        aria-label={language === 'de' ? 'Lesezeichen umschalten' : 'Toggle bookmark'}
                        className="p-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-white/[0.06] cursor-pointer transition-colors"
                      >
                        {saved ? (
                          <BookMarked className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className="text-left flex items-start gap-3.5 w-full cursor-pointer group"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105 ${topicIcon.badgeClass}`}
                      aria-hidden="true"
                    >
                      <TopicIcon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 min-w-0 flex-1">
                      <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:underline decoration-slate-400/50 dark:decoration-white/30 underline-offset-4 leading-snug">
                        {localize(lesson.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {localize(lesson.subtitle)}
                      </p>
                    </div>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200/80 dark:border-white/[0.06]">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-600 dark:text-slate-400">
                    <Sliders className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                    <span>
                      {language === 'de' ? '5 Phasen · Mitmach-Labor' : '5 Phases · Hands-On Lab'}
                    </span>
                  </span>

                  <button
                    type="button"
                    data-testid={`open-lesson-${lesson.id}`}
                    onClick={() => onOpenLesson(lesson.id)}
                    className="btn-accent px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{labels.lessonStart}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
