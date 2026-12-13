import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookMarked,
  BookOpenText,
  CheckCircle2,
  Clock,
  Lightbulb,
  Sliders,
  Sparkles,
  Type,
} from 'lucide-react';
import {
  CLASSROOM_LERNFELD_MAP,
  CLASSROOM_LESSONS,
  CLASSROOM_STAGE_MAP,
  CLASSROOM_SUBJECT_MAP,
} from '../data/classroomLessons';
import type { ClassroomLesson } from '../types/classroom';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { RichTechText } from '../components/shared/RichTechText';
import { LessonCatalog } from '../components/classroom/LessonCatalog';
import { LessonPhaseContent, type LessonPhase } from '../components/classroom/LessonPhaseContent';
import { getLessonTopicIcon } from '../components/classroom/lessonIcons';

const PHASES: LessonPhase[] = ['concept', 'reading', 'lab', 'example', 'check'];

export function MicroLessonsView() {
  const {
    state,
    launchConfig,
    completeLesson,
    toggleLessonBookmark,
    saveLessonNote,
    toggleLessonObjective,
    markLessonInlineSolved,
    setReaderFontSize,
    setActiveView,
    launchGame,
  } = useGameStore();
  const { t, l, language } = useTranslation();

  const [activeLessonId, setActiveLessonId] = useState<string | null>(
    () => launchConfig.lessonId ?? null
  );
  const [phase, setPhase] = useState<LessonPhase>('concept');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [openDeepDives, setOpenDeepDives] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (launchConfig.lessonId) {
      setActiveLessonId(launchConfig.lessonId);
      setPhase('concept');
      setAnswers({});
      setSubmitted(false);
      setOpenDeepDives({});
    }
  }, [launchConfig.lessonId]);

  const activeLesson: ClassroomLesson | null = useMemo(
    () => CLASSROOM_LESSONS.find((les) => les.id === activeLessonId) ?? null,
    [activeLessonId]
  );

  const openLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setPhase('concept');
    setAnswers({});
    setSubmitted(false);
    setOpenDeepDives({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!activeLesson) {
    return (
      <LessonCatalog
        language={language}
        completedLessons={state.completedLessons}
        lessonBookmarks={state.lessonBookmarks}
        lessonNotes={state.lessonNotes}
        labels={{
          lessonsTitle: t('lessonsTitle'),
          lessonsSubtitle: t('lessonsSubtitle'),
          lessonCompleted: t('lessonCompleted'),
          lessonStart: t('lessonStart'),
        }}
        localize={l}
        onOpenLesson={openLesson}
        onToggleBookmark={toggleLessonBookmark}
      />
    );
  }

  const isLargeFont = state.readerFontSize === 'large';
  const bodyTextClass = isLargeFont
    ? 'text-base sm:text-[18px] leading-[1.82]'
    : 'text-[15px] sm:text-[16px] leading-[1.72]';

  const currentPhaseIdx = PHASES.indexOf(phase);
  const stageMeta = CLASSROOM_STAGE_MAP[activeLesson.stage];
  const subjectMeta = CLASSROOM_SUBJECT_MAP[activeLesson.subject];
  const lernfeldMeta = activeLesson.lernfeld ? CLASSROOM_LERNFELD_MAP[activeLesson.lernfeld] : null;
  const isBookmarked = state.lessonBookmarks.includes(activeLesson.id);
  const isCompleted = Boolean(state.completedLessons[activeLesson.id]?.completed);
  const activeTopicIcon = getLessonTopicIcon(activeLesson);
  const ActiveTopicIcon = activeTopicIcon.icon;

  const currentLessonIndex = CLASSROOM_LESSONS.findIndex((x) => x.id === activeLesson.id);
  const nextLesson =
    currentLessonIndex >= 0 && currentLessonIndex < CLASSROOM_LESSONS.length - 1
      ? CLASSROOM_LESSONS[currentLessonIndex + 1]
      : null;

  const phaseMeta: { id: LessonPhase; label: string; icon: typeof Lightbulb }[] = [
    { id: 'concept', label: t('lessonStepConcept'), icon: Lightbulb },
    { id: 'reading', label: t('lessonStepReading'), icon: BookOpenText },
    { id: 'lab', label: t('lessonStepLab'), icon: Sliders },
    { id: 'example', label: t('lessonStepExample'), icon: AlertTriangle },
    { id: 'check', label: t('lessonStepCheck'), icon: CheckCircle2 },
  ];

  const goToPhase = (nextPhase: LessonPhase) => {
    setPhase(nextPhase);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitChecks = () => {
    setSubmitted(true);
    const earned = activeLesson.miniChecks.filter((c, idx) => answers[idx] === c.correctIndex).length;
    completeLesson(activeLesson.id, earned, activeLesson.miniChecks.length);
  };

  const handleLaunchNextAction = () => {
    const { targetView } = activeLesson.nextAction;
    if (targetView === 'game-rapid-quiz') {
      launchGame('game-rapid-quiz', {
        moduleId: activeLesson.moduleId,
        examTrack: 'ALL',
        taskKind: activeLesson.taskKind === 'calculation' ? 'CALCULATION' : 'THEORY',
      });
      return;
    }
    if (targetView === 'game-incident-terminal' || targetView === 'game-exam-simulator') {
      launchGame(targetView, { moduleId: activeLesson.moduleId, examTrack: 'ALL' });
      return;
    }
    setActiveView(targetView);
  };

  return (
    <div className="space-y-6 pb-10" data-testid="classroom-lesson-reader">
      {/* Top Utility Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          data-testid="lesson-back-btn"
          onClick={() => setActiveLessonId(null)}
          className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Alle Unterrichtseinheiten' : 'All Classroom Lessons'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="segmented-rail inline-flex items-center rounded-xl p-1"
            role="group"
            aria-label={language === 'de' ? 'Schriftgröße' : 'Text size'}
          >
            <button
              type="button"
              data-testid="font-normal-btn"
              onClick={() => setReaderFontSize('normal')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1 cursor-pointer transition-colors ${
                !isLargeFont
                  ? 'segmented-btn-active'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Type className="w-3 h-3" />
              <span>Normal</span>
            </button>
            <button
              type="button"
              data-testid="font-large-btn"
              onClick={() => setReaderFontSize('large')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                isLargeFont
                  ? 'segmented-btn-active'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span>{language === 'de' ? 'Groß' : 'Large'}</span>
            </button>
          </div>

          <button
            type="button"
            data-testid="lesson-bookmark-btn"
            onClick={() => toggleLessonBookmark(activeLesson.id)}
            className={`px-3 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              isBookmarked ? 'btn-accent' : 'btn-secondary'
            }`}
          >
            {isBookmarked ? <BookMarked className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
            <span>
              {isBookmarked
                ? language === 'de'
                  ? 'Gemerkt'
                  : 'Bookmarked'
                : language === 'de'
                  ? 'Merken'
                  : 'Bookmark'}
            </span>
          </button>
        </div>
      </div>

      {/* Lesson Hero + 5-Phase Stepper */}
      <section className="surface-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
              #{String(activeLesson.order).padStart(2, '0')}
            </span>
            <span>·</span>
            <span>{l(stageMeta.badge)}</span>
            {lernfeldMeta && (
              <>
                <span>·</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {lernfeldMeta.code}
                </span>
              </>
            )}
            <span>·</span>
            <span>{l(subjectMeta.label)}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3 h-3" />
              {activeLesson.estimatedMinutes} min
            </span>
          </div>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t('lessonCompleted')}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 flex items-start gap-4">
            <div
              className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 mt-0.5 ${activeTopicIcon.badgeClass}`}
              aria-hidden="true"
            >
              <ActiveTopicIcon className="w-6 h-6" />
            </div>
            <div className="space-y-2 min-w-0">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
                {l(activeLesson.title)}
              </h1>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {l(activeLesson.subtitle)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 surface-inset rounded-2xl p-4 border border-slate-200/80 dark:border-white/[0.1] space-y-1.5">
            <div
              className="inline-flex items-center gap-1.5 text-[11px] font-bold"
              style={{ color: 'var(--accent-primary)' }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'de' ? 'Merksatz für die Prüfung' : 'Key Exam Takeaway'}</span>
            </div>
            <p
              className={`font-medium text-slate-800 dark:text-slate-100 prose-readable ${
                isLargeFont ? 'text-base leading-[1.72]' : 'text-sm leading-[1.65]'
              }`}
            >
              <RichTechText text={l(activeLesson.keyTakeaway)} />
            </p>
          </div>
        </div>

        <div
          className="segmented-rail flex overflow-x-auto no-scrollbar snap-x gap-1.5 p-1.5 rounded-2xl sm:grid sm:grid-cols-5"
          role="tablist"
          aria-label={language === 'de' ? 'Unterrichtsphasen' : 'Lesson phases'}
        >
          {phaseMeta.map((step) => {
            const Icon = step.icon;
            const isActive = phase === step.id;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`phase-tab-${step.id}`}
                onClick={() => goToPhase(step.id)}
                className={`shrink-0 sm:shrink snap-start min-h-[40px] sm:min-h-0 px-3.5 sm:px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-all ${
                  isActive
                    ? 'segmented-btn-active'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-200/50 dark:hover:bg-white/[0.04]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{step.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Phase Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeLesson.id}-${phase}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="space-y-5"
        >
          <LessonPhaseContent
            lesson={activeLesson}
            nextLesson={nextLesson}
            phase={phase}
            language={language}
            isLargeFont={isLargeFont}
            bodyTextClass={bodyTextClass}
            checkedObjectives={state.lessonObjectivesChecked[activeLesson.id] ?? []}
            solvedInlineIds={state.lessonInlineSolved[activeLesson.id] ?? []}
            lessonNoteText={state.lessonNotes[activeLesson.id] ?? ''}
            openDeepDives={openDeepDives}
            answers={answers}
            submitted={submitted}
            localize={l}
            onToggleObjective={(idx) => toggleLessonObjective(activeLesson.id, idx)}
            onMarkInlineSolved={(id) => markLessonInlineSolved(activeLesson.id, id)}
            onToggleDeepDive={(idx) =>
              setOpenDeepDives((prev) => ({ ...prev, [idx]: !prev[idx] }))
            }
            onSelectAnswer={(qIdx, oIdx) => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
            onSubmitChecks={handleSubmitChecks}
            onRetryChecks={() => {
              setAnswers({});
              setSubmitted(false);
            }}
            onSaveNote={(val) => saveLessonNote(activeLesson.id, val)}
            onLaunchNextAction={handleLaunchNextAction}
            onOpenLesson={openLesson}
          />
        </motion.div>
      </AnimatePresence>

      {/* Bottom Prev / Next Controls */}
      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          disabled={currentPhaseIdx === 0}
          onClick={() => goToPhase(PHASES[currentPhaseIdx - 1])}
          className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Vorherige Phase' : 'Previous Phase'}</span>
        </button>

        {currentPhaseIdx < PHASES.length - 1 ? (
          <button
            type="button"
            data-testid="lesson-next-phase-btn"
            onClick={() => goToPhase(PHASES[currentPhaseIdx + 1])}
            className="btn-accent px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>
              {language === 'de' ? 'Weiter:' : 'Next:'} {phaseMeta[currentPhaseIdx + 1].label}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setActiveLessonId(null)}
            className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{language === 'de' ? 'Zur Unterrichts-Übersicht' : 'Back to Catalog'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
