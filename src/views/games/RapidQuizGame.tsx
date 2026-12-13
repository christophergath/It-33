import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  BookmarkPlus,
  BookOpen,
  Brain,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  Flame,
  GraduationCap,
  Shuffle,
  Target,
  XCircle,
} from 'lucide-react';
import { ALL_QUESTIONS, getQuestionsByModule } from '../../data/allQuestions';
import {
  filterQuestionsByTaskKind,
  filterQuestionsByTrack,
  getRelatedLessonIdForQuestion,
  isCalculationQuestion,
} from '../../engine/masteryEngine';
import {
  buildRapidQuizSessionQueue,
  shuffleQuestionOptions,
  type QuizSelectionMode,
} from '../../engine/quizRandomizer';
import { isLeechCard } from '../../engine/sm2Engine';
import { computeRackStats } from '../../config/hardwareCatalog';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { KeyboardHint } from '../../components/shared/KeyboardHint';
import { PocketCalculator } from '../../components/shared/PocketCalculator';
import { RichTechText } from '../../components/shared/RichTechText';
import { StudyBuddyMascot, type BuddyMood } from '../../components/shared/StudyBuddyMascot';
import {
  QuizSetupScreen,
  type QuizRoundSize,
  type QuizScope,
} from '../../components/games/quiz/QuizSetupScreen';
import { QuizSummaryScreen } from '../../components/games/quiz/QuizSummaryScreen';
import { EASE_SMOOTH, SPRING_TACTILE } from '../../config/motion';
import type { StudyTrack, TaskKindFilter } from '../../types/core';
import type { Question } from '../../types/curriculum';

const RECENT_DECK_STORAGE_KEY = 'it33_rapid_quiz_recent_ids_v1';

function readRecentDeckIds(): string[] {
  try {
    const raw = window.sessionStorage.getItem(RECENT_DECK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function persistRecentDeckIds(ids: string[]): void {
  try {
    window.sessionStorage.setItem(RECENT_DECK_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors in private contexts
  }
}

function getComboMultiplier(combo: number): number {
  if (combo >= 8) return 3.0;
  if (combo >= 5) return 2.0;
  if (combo >= 3) return 1.5;
  return 1.0;
}

export function RapidQuizGame() {
  const {
    state,
    launchConfig,
    setActiveView,
    launchGame,
    recordQuestionResult,
    updateBestCombo,
    addQuestionToFlashcards,
  } = useGameStore();
  const { t, l, language } = useTranslation();
  const isDe = language === 'de';

  const rackStats = useMemo(
    () => computeRackStats(state.datacenter.installedSlots),
    [state.datacenter.installedSlots]
  );

  const initialTrack: StudyTrack = launchConfig.examTrack ?? state.settings.studyTrack;
  const initialTaskKind: TaskKindFilter = launchConfig.taskKind ?? 'ALL';
  const initialScope: QuizScope = launchConfig.moduleId ?? 'MIXED';

  const [quizTrack, setQuizTrack] = useState<StudyTrack>(initialTrack);
  const [taskKind, setTaskKind] = useState<TaskKindFilter>(initialTaskKind);
  const [scope, setScope] = useState<QuizScope>(initialScope);
  const [selectionMode, setSelectionMode] = useState<QuizSelectionMode>('random');
  const [roundSize, setRoundSize] = useState<QuizRoundSize>(12);
  const [hardcore, setHardcore] = useState<boolean>(Boolean(launchConfig.hardcore));
  const [recallMode, setRecallMode] = useState(false);
  const [optionsVisible, setOptionsVisible] = useState(true);
  const [confidence, setConfidence] = useState<'high' | 'low'>('high');
  const [requeuedCount, setRequeuedCount] = useState(0);
  const [phase, setPhase] = useState<'setup' | 'playing' | 'summary'>(
    launchConfig.moduleId || launchConfig.taskKind ? 'playing' : 'setup'
  );
  const [showCalculator, setShowCalculator] = useState(initialTaskKind === 'CALCULATION');

  const recentIdsRef = useRef<string[]>(readRecentDeckIds());
  const [recentDeckCount, setRecentDeckCount] = useState<number>(recentIdsRef.current.length);

  const buildQueue = useCallback(
    (
      selectedScope: QuizScope,
      mode: QuizSelectionMode,
      track: StudyTrack,
      kind: TaskKindFilter,
      size: QuizRoundSize
    ): Question[] => {
      const { queue: built, nextRecentIds } = buildRapidQuizSessionQueue({
        allQuestions: ALL_QUESTIONS,
        scope: selectedScope,
        selectionMode: mode,
        track,
        taskKind: kind,
        queueSize: size,
        moduleStats: state.moduleStats,
        mistakeVault: state.mistakeVault,
        sm2Cards: state.sm2Cards,
        recentIds: recentIdsRef.current,
      });
      recentIdsRef.current = nextRecentIds;
      persistRecentDeckIds(nextRecentIds);
      setRecentDeckCount(nextRecentIds.length);
      return built;
    },
    [state.mistakeVault, state.moduleStats, state.sm2Cards]
  );

  const [queue, setQueue] = useState<Question[]>(() => {
    const { queue: built, nextRecentIds } = buildRapidQuizSessionQueue({
      allQuestions: ALL_QUESTIONS,
      scope: initialScope,
      selectionMode: 'random',
      track: initialTrack,
      taskKind: initialTaskKind,
      queueSize: 12,
      moduleStats: state.moduleStats,
      mistakeVault: state.mistakeVault,
      sm2Cards: state.sm2Cards,
      recentIds: recentIdsRef.current,
    });
    if (launchConfig.moduleId || launchConfig.taskKind) {
      recentIdsRef.current = nextRecentIds;
      persistRecentDeckIds(nextRecentIds);
    }
    return built;
  });

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(true);
  const [combo, setCombo] = useState(0);
  const [sessionBestCombo, setSessionBestCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [sessionCredits, setSessionCredits] = useState(0);
  const [highConfTotal, setHighConfTotal] = useState(0);
  const [highConfCorrect, setHighConfCorrect] = useState(0);
  const [lowConfTotal, setLowConfTotal] = useState(0);
  const [lowConfCorrect, setLowConfCorrect] = useState(0);
  const [savedFlashcardIds, setSavedFlashcardIds] = useState<Record<string, boolean>>({});
  const [requeuedIds, setRequeuedIds] = useState<Record<string, boolean>>({});
  const questionStartRef = useRef<number>(Date.now());

  const hardcoreSeconds = 15 + rackStats.extraSeconds;
  const [timeLeft, setTimeLeft] = useState(hardcoreSeconds);
  const currentQuestion = queue[currentIdx];

  const unseenPoolCount = useMemo(() => {
    const recentSet = new Set(recentIdsRef.current);
    const base =
      scope === 'MISTAKES'
        ? ALL_QUESTIONS.filter((q) => state.mistakeVault.includes(q.id))
        : scope === 'MIXED'
          ? ALL_QUESTIONS
          : getQuestionsByModule(scope);
    const filtered = filterQuestionsByTaskKind(filterQuestionsByTrack(base, quizTrack), taskKind);
    const pool = filtered.length > 0 ? filtered : base;
    const fresh = pool.filter((q) => !recentSet.has(q.id)).length;
    return fresh > 0 ? fresh : pool.length;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, quizTrack, taskKind, state.mistakeVault, recentDeckCount]);

  const startSession = useCallback(
    (
      nextScope: QuizScope,
      nextMode: QuizSelectionMode,
      isHardcore: boolean,
      nextTrack: StudyTrack = quizTrack,
      nextKind: TaskKindFilter = taskKind,
      nextSize: QuizRoundSize = roundSize
    ) => {
      audioEngine.playClick();
      setScope(nextScope);
      setSelectionMode(nextMode);
      setHardcore(isHardcore);
      setQuizTrack(nextTrack);
      setTaskKind(nextKind);
      setRoundSize(nextSize);
      setQueue(buildQueue(nextScope, nextMode, nextTrack, nextKind, nextSize));
      setCurrentIdx(0);
      setSelectedIndices([]);
      setRevealed(false);
      setIsCurrentCorrect(false);
      setOptionsVisible(!recallMode);
      setConfidence('high');
      setRequeuedIds({});
      setRequeuedCount(0);
      setCombo(0);
      setSessionBestCombo(0);
      setCorrectCount(0);
      setSessionXp(0);
      setSessionCredits(0);
      setHighConfTotal(0);
      setHighConfCorrect(0);
      setLowConfTotal(0);
      setLowConfCorrect(0);
      setShowCalculator(nextKind === 'CALCULATION');
      setTimeLeft(15 + rackStats.extraSeconds);
      questionStartRef.current = Date.now();
      setPhase('playing');
    },
    [buildQueue, quizTrack, rackStats.extraSeconds, recallMode, roundSize, taskKind]
  );

  const evaluateAnswer = useCallback(
    (picked: number[]) => {
      if (!currentQuestion || revealed) return;
      const expected = [...currentQuestion.correctIndices].sort((a, b) => a - b);
      const actual = [...picked].sort((a, b) => a - b);
      const correct =
        expected.length === actual.length && expected.every((val, i) => val === actual[i]);

      const nextCombo = correct ? combo + 1 : 0;
      const mult = getComboMultiplier(nextCombo);
      const elapsed = Math.max(400, Date.now() - questionStartRef.current);

      const { xpAwarded, creditsAwarded } = recordQuestionResult({
        questionId: currentQuestion.id,
        moduleId: currentQuestion.moduleId,
        isCorrect: correct,
        responseTimeMs: elapsed,
        comboMultiplier: hardcore ? mult * 1.25 : mult,
        tags: currentQuestion.tags,
        confidence,
      });

      if (confidence === 'high') {
        setHighConfTotal((n) => n + 1);
        if (correct) setHighConfCorrect((n) => n + 1);
      } else {
        setLowConfTotal((n) => n + 1);
        if (correct) setLowConfCorrect((n) => n + 1);
      }

      if (correct) {
        audioEngine.playCorrect();
        setCorrectCount((c) => c + 1);
        setSessionBestCombo((best) => Math.max(best, nextCombo));
        updateBestCombo(nextCombo);
      } else {
        audioEngine.playWrong();
        const maxQueueLength = roundSize + 6;
        if (!requeuedIds[currentQuestion.id] && queue.length < maxQueueLength) {
          setRequeuedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
          setRequeuedCount((c) => c + 1);
          // Re-shuffle answer options on the re-queued copy so position memorization cannot cheat learning
          const reshuffledRetry = shuffleQuestionOptions(currentQuestion);
          setQueue((prev) => {
            const insertAt = Math.min(prev.length, currentIdx + 3);
            const copy = [...prev];
            copy.splice(insertAt, 0, reshuffledRetry);
            return copy;
          });
        }
      }

      setCombo(nextCombo);
      setSessionXp((x) => x + xpAwarded);
      setSessionCredits((c) => c + creditsAwarded);
      setIsCurrentCorrect(correct);
      setRevealed(true);
      setShowExplanation(true);
    },
    [
      combo,
      confidence,
      currentIdx,
      currentQuestion,
      hardcore,
      queue.length,
      recordQuestionResult,
      requeuedIds,
      revealed,
      roundSize,
      updateBestCombo,
    ]
  );

  useEffect(() => {
    if (phase !== 'playing' || !hardcore || revealed) return;
    if (timeLeft <= 0) {
      evaluateAnswer(selectedIndices);
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((tVal) => tVal - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [evaluateAnswer, hardcore, phase, revealed, selectedIndices, timeLeft]);

  const toggleOption = useCallback(
    (idx: number) => {
      if (!currentQuestion || revealed) return;
      audioEngine.playClick();
      if (currentQuestion.type === 'single') {
        setSelectedIndices([idx]);
      } else {
        setSelectedIndices((prev) =>
          prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
        );
      }
    },
    [currentQuestion, revealed]
  );

  const handleNext = useCallback(() => {
    audioEngine.playClick();
    if (currentIdx + 1 >= queue.length) {
      setPhase('summary');
      return;
    }
    setCurrentIdx((i) => i + 1);
    setSelectedIndices([]);
    setRevealed(false);
    setIsCurrentCorrect(false);
    setOptionsVisible(!recallMode);
    setConfidence('high');
    setTimeLeft(hardcoreSeconds);
    questionStartRef.current = Date.now();
  }, [currentIdx, hardcoreSeconds, queue.length, recallMode]);

  useEffect(() => {
    if (!state.settings.keyboardShortcuts || phase !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (currentQuestion && optionsVisible && idx < currentQuestion.options.length) {
          toggleOption(idx);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (!revealed && !optionsVisible) {
          audioEngine.playClick();
          setOptionsVisible(true);
        } else if (!revealed && selectedIndices.length > 0) {
          evaluateAnswer(selectedIndices);
        } else if (revealed) {
          handleNext();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    currentQuestion,
    evaluateAnswer,
    handleNext,
    optionsVisible,
    phase,
    revealed,
    selectedIndices,
    state.settings.keyboardShortcuts,
    toggleOption,
  ]);

  const goBack = () => setActiveView(taskKind === 'CALCULATION' ? 'calc-lab' : 'game-hub');

  if (phase === 'setup') {
    return (
      <QuizSetupScreen
        language={language}
        quizTrack={quizTrack}
        taskKind={taskKind}
        scope={scope}
        selectionMode={selectionMode}
        roundSize={roundSize}
        mistakeVaultCount={state.mistakeVault.length}
        unseenPoolCount={unseenPoolCount}
        recallMode={recallMode}
        hardcore={hardcore}
        hardcoreSeconds={hardcoreSeconds}
        labels={{
          backToHub: t('backToHub'),
          modeRapidQuiz: t('modeRapidQuiz'),
          modeRapidQuizDesc: t('modeRapidQuizDesc'),
          trackAll: t('trackAll'),
          taskKindLabel: t('taskKindLabel'),
          taskTheory: t('taskTheory'),
          taskAll: t('taskAll'),
          taskCalc: t('taskCalc'),
          quizModeModule: t('quizModeModule'),
          questionsCount: t('questionsCount'),
          quizModeMixed: t('quizModeMixed'),
          quizModeHardcore: t('quizModeHardcore'),
          startQuiz: t('startQuiz'),
        }}
        localize={l}
        onBack={goBack}
        onChangeTrack={setQuizTrack}
        onChangeTaskKind={setTaskKind}
        onChangeScope={setScope}
        onChangeSelectionMode={setSelectionMode}
        onChangeRoundSize={setRoundSize}
        onChangeRecallMode={setRecallMode}
        onChangeHardcore={setHardcore}
        onStart={() =>
          startSession(scope, selectionMode, hardcore, quizTrack, taskKind, roundSize)
        }
      />
    );
  }

  if (phase === 'summary') {
    return (
      <QuizSummaryScreen
        language={language}
        quizTrack={quizTrack}
        taskKind={taskKind}
        selectionMode={selectionMode}
        correctCount={correctCount}
        totalQuestions={queue.length}
        bestCombo={sessionBestCombo}
        sessionXp={sessionXp}
        sessionCredits={sessionCredits}
        highConfTotal={highConfTotal}
        highConfCorrect={highConfCorrect}
        lowConfTotal={lowConfTotal}
        lowConfCorrect={lowConfCorrect}
        labels={{
          sessionComplete: t('sessionComplete'),
          modeRapidQuiz: t('modeRapidQuiz'),
          taskCalc: t('taskCalc'),
          taskTheory: t('taskTheory'),
          taskAll: t('taskAll'),
          accuracy: t('accuracy'),
          xpEarned: t('xpEarned'),
          creditsEarned: t('creditsEarned'),
          backToHub: t('backToHub'),
          playAgain: t('playAgain'),
        }}
        onBack={goBack}
        onOpenSetup={() => {
          audioEngine.playClick();
          setPhase('setup');
        }}
        onPlayAgain={() =>
          startSession(scope, selectionMode, hardcore, quizTrack, taskKind, roundSize)
        }
      />
    );
  }

  if (!currentQuestion) return null;

  const currentMult = getComboMultiplier(combo);
  const currentIsCalc = isCalculationQuestion(currentQuestion);
  const alreadyCard =
    Boolean(state.sm2Cards[`fc_${currentQuestion.id}`]) ||
    Boolean(savedFlashcardIds[currentQuestion.id]);

  const fipsMood: BuddyMood = revealed
    ? isCurrentCorrect
      ? combo >= 3
        ? 'celebrate'
        : 'proud'
      : 'calm'
    : 'happy';

  const fipsHint = revealed
    ? isCurrentCorrect
      ? combo >= 3
        ? isDe
          ? `Klasse Serie (${combo}×)! Weiter im Flow.`
          : `Awesome streak (${combo}×)! Keep the flow.`
        : isDe
          ? 'Sauber gelöst! Genau so prüft die IHK.'
          : 'Cleanly solved! Right on IHK exam level.'
      : isDe
        ? 'Kein Stress — kurz verstehen, in 3 Fragen sitzt es!'
        : 'No worries — understand it now, nail it in 3 items!'
    : !optionsVisible
      ? isDe
        ? 'Erst kurz im Kopf lösen — das stärkt dein Langzeitgedächtnis.'
        : 'Retrieve from memory first — boosts long-term retention.'
      : selectionMode === 'random'
        ? isDe
          ? 'Echter Zufalls-Mix · Antworten 1–4 neu gemischt.'
          : 'True Random Mix · Options 1–4 freshly shuffled.'
        : isDe
          ? 'Schwächen-Fokus · Gezielt auf deine Lernlücken abgestimmt.'
          : 'Weaknesses Focus · Tailored to your priority gaps.';

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {/* Calm Studio HUD Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setPhase('setup');
            }}
            className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isDe ? 'Setup' : 'Setup'}
          </button>

          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
            |
          </span>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
            {selectionMode === 'random' ? (
              <Shuffle className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            ) : (
              <Target className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            )}
            {selectionMode === 'random'
              ? isDe
                ? 'Zufalls-Mix'
                : 'Random Mix'
              : isDe
                ? 'Schwächen-Fokus'
                : 'Weaknesses'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setRecallMode((prev) => {
                const next = !prev;
                if (!revealed) setOptionsVisible(!next);
                return next;
              });
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-sans font-semibold inline-flex items-center gap-1.5 cursor-pointer border transition-colors ${
              recallMode
                ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50'
                : 'btn-secondary'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>{isDe ? 'Aktiver Abruf' : 'Active Recall'}</span>
          </button>

          {currentIsCalc && (
            <button
              type="button"
              onClick={() => setShowCalculator((v) => !v)}
              data-testid="quiz-toggle-calc"
              className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-sans font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>{showCalculator ? t('hideCalculator') : t('openCalculator')}</span>
            </button>
          )}

          {quizTrack !== 'ALL' && (
            <span
              className={
                quizTrack === 'AP1'
                  ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                  : 'text-sky-600 dark:text-cyan-400 font-semibold'
              }
            >
              IHK {quizTrack}
            </span>
          )}

          <span className="text-slate-700 dark:text-slate-300 tabular-nums font-semibold">
            {currentIdx + 1} / {queue.length}
            {requeuedCount > 0 ? ` (+${requeuedCount})` : ''}
          </span>

          <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 tabular-nums font-semibold">
            <Flame className="w-3.5 h-3.5" />
            {combo} ({currentMult.toFixed(1)}×)
          </span>

          {hardcore && (
            <span
              className={`inline-flex items-center gap-1 tabular-nums ${
                timeLeft <= 5
                  ? 'text-rose-600 dark:text-rose-400 font-bold'
                  : 'text-sky-600 dark:text-cyan-400 font-semibold'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {timeLeft}s
            </span>
          )}
        </div>
      </div>

      {/* Smooth Studio Progress Bar */}
      <div className="h-2 w-full bg-slate-200/70 dark:bg-white/[0.07] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          initial={false}
          animate={{ width: `${((currentIdx + (revealed ? 1 : 0)) / queue.length) * 100}%` }}
          transition={{ duration: 0.35, ease: EASE_SMOOTH }}
          style={{ backgroundColor: 'var(--accent-primary)' }}
        />
      </div>

      {/* Fips Companion Whisper Strip */}
      <div className="flex items-center gap-3 px-1">
        <StudyBuddyMascot size={38} mood={fipsMood} className="shrink-0" />
        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 leading-snug">
          {fipsHint}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-start gap-5">
        <div className="flex-1 w-full min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentQuestion.id}_${currentIdx}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE_SMOOTH }}
              className="surface-card rounded-3xl p-6 sm:p-7 space-y-5"
            >
              {/* Question Metadata Line */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex flex-wrap items-center gap-2 font-mono">
                  <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {currentQuestion.moduleId}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      currentQuestion.examPart === 'AP1'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : currentQuestion.examPart === 'AP2'
                          ? 'text-sky-600 dark:text-cyan-400'
                          : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    {currentQuestion.examPart}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`inline-flex items-center gap-1 font-sans font-semibold ${
                      currentIsCalc
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {currentIsCalc ? (
                      <Calculator className="w-3.5 h-3.5" />
                    ) : (
                      <BookOpen className="w-3.5 h-3.5" />
                    )}
                    {currentIsCalc ? t('taskCalcShort') : t('taskTheoryShort')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-500">{currentQuestion.tags.join(' / ')}</span>
                </div>
                <span className="text-slate-500 dark:text-slate-400">
                  {currentQuestion.type === 'multi' ? t('selectAllApply') : t('singleChoice')}
                </span>
              </div>

              <h2 className="font-display text-lg sm:text-[20px] font-bold text-slate-900 dark:text-slate-50 leading-snug">
                <RichTechText text={l(currentQuestion.prompt)} />
              </h2>

              {currentQuestion.codeSnippet && (
                <pre className="p-4 rounded-2xl surface-inset font-mono text-xs text-sky-800 dark:text-cyan-200 overflow-x-auto leading-relaxed">
                  {currentQuestion.codeSnippet}
                </pre>
              )}

              {!optionsVisible && !revealed ? (
                <div className="surface-inset rounded-2xl p-6 text-center space-y-3 border border-[var(--accent-border)]">
                  <Brain
                    className="w-6 h-6 mx-auto"
                    style={{ color: 'var(--accent-primary)' }}
                  />
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {isDe
                      ? 'Aktiver Abruf: Formuliere deine Lösung zuerst selbst im Kopf'
                      : 'Active Recall: Retrieve the answer from memory first'}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                    {isDe
                      ? 'Aktiver Abruf ohne vorgegebene Antworten verankert Fachwissen deutlich nachhaltiger als reines Wiedererkennen.'
                      : 'Retrieving before seeing options builds stronger long-term memory than passive recognition.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setOptionsVisible(true);
                    }}
                    className="btn-accent px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {isDe ? 'Antwortoptionen einblenden' : 'Reveal Answer Options'}
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = selectedIndices.includes(idx);
                    const isCorrectOption = currentQuestion.correctIndices.includes(idx);

                    let style =
                      'surface-inset text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]';
                    if (revealed) {
                      if (isCorrectOption) {
                        style =
                          'bg-emerald-500/12 border-emerald-500/60 text-emerald-950 dark:text-emerald-100';
                      } else if (isSelected && !isCorrectOption) {
                        style =
                          'bg-rose-500/12 border-rose-500/60 text-rose-950 dark:text-rose-100';
                      } else {
                        style = 'surface-inset text-slate-500 opacity-65';
                      }
                    } else if (isSelected) {
                      style =
                        'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50';
                    }

                    const animateFeedback =
                      revealed && isSelected && !isCorrectOption
                        ? { x: [0, -5, 5, -3, 3, 0] }
                        : revealed && isCorrectOption
                          ? { scale: [1, 1.01, 1] }
                          : { x: 0, scale: 1 };

                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        disabled={revealed}
                        onClick={() => toggleOption(idx)}
                        animate={animateFeedback}
                        transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                        whileTap={revealed ? undefined : { scale: 0.992 }}
                        className={`w-full min-h-[54px] flex items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl border text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${style}`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`inline-flex items-center justify-center w-6 h-6 rounded-lg font-mono text-xs font-semibold shrink-0 mt-0.5 border ${
                              isSelected && !revealed
                                ? 'bg-[var(--accent-primary)] text-white border-transparent'
                                : 'bg-slate-200/60 dark:bg-white/[0.06] border-slate-200/80 dark:border-white/[0.1] text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {idx + 1}
                          </span>
                          <span className="leading-[1.6]">
                            <RichTechText text={l(opt)} />
                          </span>
                        </div>
                        {revealed && isCorrectOption && (
                          <motion.span
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={SPRING_TACTILE}
                          >
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          </motion.span>
                        )}
                        {revealed && isSelected && !isCorrectOption && (
                          <motion.span
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={SPRING_TACTILE}
                          >
                            <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                          </motion.span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              )}

              {/* Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  {!revealed && optionsVisible ? (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-500">
                        {isDe ? 'Gefühl:' : 'Confidence:'}
                      </span>
                      <div className="segmented-rail inline-flex p-0.5 rounded-xl">
                        <button
                          type="button"
                          onClick={() => setConfidence('high')}
                          className={`px-3 py-1.5 lg:px-2.5 lg:py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                            confidence === 'high'
                              ? 'segmented-btn-active text-emerald-700 dark:text-emerald-300'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                          }`}
                        >
                          {isDe ? 'Sicher' : 'Sure'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfidence('low')}
                          className={`px-3 py-1.5 lg:px-2.5 lg:py-1 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                            confidence === 'low'
                              ? 'segmented-btn-active text-amber-700 dark:text-amber-300'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                          }`}
                        >
                          {isDe ? 'Geraten' : 'Unsure'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <KeyboardHint keys="1–4" />
                      <KeyboardHint keys="Enter" />
                    </div>
                  )}
                </div>

                <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  {revealed && (
                    <button
                      type="button"
                      disabled={alreadyCard}
                      onClick={() => {
                        addQuestionToFlashcards(currentQuestion);
                        setSavedFlashcardIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
                      }}
                      className={`min-h-[42px] sm:min-h-0 px-3.5 py-2 rounded-xl text-xs font-medium border inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                        alreadyCard
                          ? 'surface-inset text-emerald-600 dark:text-emerald-400'
                          : 'btn-secondary'
                      }`}
                    >
                      {alreadyCard ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <BookmarkPlus className="w-3.5 h-3.5" />
                      )}
                      {alreadyCard ? t('addedToFlashcards') : t('addToFlashcards')}
                    </button>
                  )}

                  {!revealed ? (
                    <button
                      type="button"
                      disabled={selectedIndices.length === 0 || !optionsVisible}
                      onClick={() => evaluateAnswer(selectedIndices)}
                      className="btn-accent min-h-[46px] sm:min-h-0 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      {t('submitAnswer')}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="btn-accent min-h-[46px] sm:min-h-0 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      {currentIdx + 1 >= queue.length ? t('finishSession') : t('nextQuestion')}
                    </button>
                  )}
                </div>
              </div>

              {/* Technical Explanation */}
              <AnimatePresence>
                {revealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                    className="pt-4 border-t border-slate-200/80 dark:border-white/[0.07] space-y-3"
                  >
                    <button
                      type="button"
                      onClick={() => setShowExplanation((v) => !v)}
                      aria-expanded={showExplanation}
                      className="w-full flex items-center justify-between text-sm font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        {isCurrentCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                        )}
                        <span>
                          {isCurrentCorrect ? t('correct') : t('incorrect')} · {t('explanation')}
                        </span>
                      </span>
                      {showExplanation ? (
                        <ChevronUp className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                      )}
                    </button>

                    {showExplanation && (
                      <div className="space-y-3">
                        {!isCurrentCorrect &&
                          selectedIndices.some((i) => currentQuestion.distractorFeedback?.[i]) && (
                            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-900 dark:text-amber-100 leading-relaxed space-y-1">
                              <div className="font-semibold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                                <AlertTriangle className="w-3.5 h-3.5" />
                                {isDe ? 'Fehlkonzept-Analyse' : 'Misconception Check'}
                              </div>
                              {selectedIndices
                                .filter((i) => currentQuestion.distractorFeedback?.[i])
                                .map((i) => (
                                  <p key={i}>
                                    <RichTechText text={l(currentQuestion.distractorFeedback![i])} />
                                  </p>
                                ))}
                            </div>
                          )}

                        {!isCurrentCorrect && (
                          <div className="text-xs text-slate-600 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
                            <span>
                              {confidence === 'high'
                                ? isDe
                                  ? 'Hypercorrection-Effekt erkannt: Du warst dir sicher — diese Frage kommt in 3 Aufgaben neu gemischt zurück.'
                                  : 'Hypercorrection boost: High-confidence miss — re-queued with shuffled options in 3 items.'
                                : isDe
                                  ? 'Zur Festigung wird diese Frage in dieser Runde mit neu gemischten Antworten wiederholt.'
                                  : 'Re-queued later in this round with freshly shuffled options.'}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                launchGame('lessons', {
                                  lessonId: getRelatedLessonIdForQuestion(currentQuestion),
                                })
                              }
                              className="btn-secondary px-3 py-1.5 rounded-xl text-xs inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                            >
                              <GraduationCap className="w-3.5 h-3.5" />
                              {isDe ? 'Im Unterricht verstehen' : 'Review in Classroom'}
                            </button>
                          </div>
                        )}

                        {state.sm2Cards[currentQuestion.id] &&
                          isLeechCard(state.sm2Cards[currentQuestion.id]) && (
                            <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-800 dark:text-rose-200 flex items-center justify-between gap-3">
                              <span>
                                {isDe
                                  ? 'Hartnäckige Lernlücke (4+ Fehlversuche): Öffne erst die Erklär-Lektion statt nur zu raten.'
                                  : 'Persistent gap (4+ lapses): Review the guided lesson before drilling again.'}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  launchGame('lessons', {
                                    lessonId: getRelatedLessonIdForQuestion(currentQuestion),
                                  })
                                }
                                className="text-rose-800 dark:text-rose-200 underline font-semibold whitespace-nowrap cursor-pointer"
                              >
                                {isDe ? 'Lektion öffnen' : 'Open Lesson'}
                              </button>
                            </div>
                          )}

                        <p className="prose-readable text-[14.5px]">
                          <RichTechText text={l(currentQuestion.explanation)} />
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {showCalculator && (
            <div className="w-full lg:w-80 shrink-0">
              <PocketCalculator onClose={() => setShowCalculator(false)} className="max-w-none" />
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
