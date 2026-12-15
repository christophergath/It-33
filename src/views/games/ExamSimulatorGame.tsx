import { useCallback, useEffect, useRef, useState } from 'react';
import { ALL_QUESTIONS } from '../../data/allQuestions';
import { EXAM_PRESETS } from '../../engine/examGrader';
import {
  buildExamBlueprint,
  evaluateExamBlueprint,
} from '../../engine/examBlueprintEngine';
import {
  getPresetPoolFreshnessStats,
  loadExamAntiRepeatStore,
  recordExamAntiRepeatUsage,
  resetPresetAntiRepeat,
  type ExamAntiRepeatStore,
} from '../../engine/examAntiRepeat';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { ExamBriefingView } from '../../components/games/exam/ExamBriefingView';
import { ExamFocusRoom } from '../../components/games/exam/ExamFocusRoom';
import { ExamHubView, type ExamHubTab } from '../../components/games/exam/ExamHubView';
import { ExamPassCalculator } from '../../components/games/exam/ExamPassCalculator';
import { ExamResultsReport } from '../../components/games/exam/ExamResultsReport';
import type { ExamSectionId } from '../../types/core';
import type { ExamPreset, ExamTimingMode } from '../../types/games';
import type {
  ExamAnswerMap,
  ExamBlueprint,
  ExamEvaluationSummary,
  ExamTaskAnswer,
} from '../../types/examSimulator';

type ExamPhase = 'hub' | 'briefing' | 'running' | 'report';

function findPresetById(id?: ExamPreset['id']): ExamPreset | undefined {
  if (!id) return undefined;
  return EXAM_PRESETS.find((p) => p.id === id);
}

export function ExamSimulatorGame() {
  const {
    state,
    launchConfig,
    navigationRevision,
    launchGame,
    recordExamSubmission,
  } = useGameStore();
  const { t, l, language } = useTranslation();

  const initialPreset = findPresetById(launchConfig.examPresetId);
  const [phase, setPhase] = useState<ExamPhase>(() => (initialPreset ? 'briefing' : 'hub'));
  const [hubTab, setHubTab] = useState<ExamHubTab>(() => launchConfig.examTab ?? 'exams');
  const [selectedPreset, setSelectedPreset] = useState<ExamPreset>(
    () => initialPreset ?? EXAM_PRESETS[0]
  );
  const [timingMode, setTimingMode] = useState<ExamTimingMode>('official');
  const [allowFormulaSheet, setAllowFormulaSheet] = useState(false);
  const [antiRepeatStore, setAntiRepeatStore] = useState<ExamAntiRepeatStore>(() =>
    loadExamAntiRepeatStore()
  );

  const [blueprint, setBlueprint] = useState<ExamBlueprint | null>(null);
  const [answers, setAnswers] = useState<ExamAnswerMap>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [evaluation, setEvaluation] = useState<ExamEvaluationSummary | null>(null);

  const startedAtRef = useRef<number>(Date.now());
  const submittedRef = useRef<boolean>(false);
  const lastNavRevRef = useRef<number>(navigationRevision);

  const [calcScores, setCalcScores] = useState<Record<ExamSectionId, number>>(() => ({
    ap1: state.examSectionScores.ap1 ?? 72,
    ap2_part1: state.examSectionScores.ap2_part1 ?? 68,
    ap2_part2: state.examSectionScores.ap2_part2 ?? 65,
    ap2_wiso: state.examSectionScores.ap2_wiso ?? 74,
    ap2_project: state.examSectionScores.ap2_project ?? 82,
  }));

  useEffect(() => {
    setCalcScores((prev) => ({
      ap1: state.examSectionScores.ap1 ?? prev.ap1,
      ap2_part1: state.examSectionScores.ap2_part1 ?? prev.ap2_part1,
      ap2_part2: state.examSectionScores.ap2_part2 ?? prev.ap2_part2,
      ap2_wiso: state.examSectionScores.ap2_wiso ?? prev.ap2_wiso,
      ap2_project: state.examSectionScores.ap2_project ?? prev.ap2_project,
    }));
  }, [state.examSectionScores]);

  // Sync direct Sidebar dropdown navigation if component stays mounted
  useEffect(() => {
    if (navigationRevision === lastNavRevRef.current) return;
    lastNavRevRef.current = navigationRevision;
    const directPreset = findPresetById(launchConfig.examPresetId);
    if (directPreset) {
      setSelectedPreset(directPreset);
      setPhase('briefing');
    } else {
      setHubTab(launchConfig.examTab ?? 'exams');
      setPhase('hub');
    }
  }, [launchConfig.examPresetId, launchConfig.examTab, navigationRevision]);

  const handleSelectPreset = (preset: ExamPreset) => {
    setSelectedPreset(preset);
    if (preset.id === 'quick' && timingMode === 'compact') {
      setTimingMode('official');
    }
    setPhase('briefing');
  };

  const handleChangeTimingMode = (mode: ExamTimingMode) => {
    setTimingMode(mode);
    if (mode === 'official') {
      setAllowFormulaSheet(false);
    }
  };

  const handleStartExam = () => {
    const bp = buildExamBlueprint(
      selectedPreset,
      timingMode,
      timingMode === 'official' ? false : allowFormulaSheet,
      ALL_QUESTIONS,
      { recent: antiRepeatStore[selectedPreset.id] }
    );
    if (bp.sourceSelection) {
      const stats = getPresetPoolFreshnessStats(
        selectedPreset,
        ALL_QUESTIONS,
        antiRepeatStore[selectedPreset.id]
      );
      setAntiRepeatStore((prev) =>
        recordExamAntiRepeatUsage(prev, selectedPreset.id, bp.sourceSelection!, stats.choiceTotal)
      );
    }
    submittedRef.current = false;
    startedAtRef.current = Date.now();
    setBlueprint(bp);
    setAnswers({});
    setFlaggedIds([]);
    setEvaluation(null);
    setElapsedSeconds(0);
    setSecondsLeft(bp.durationMinutes * 60);
    setPhase('running');
  };

  const handleResetAntiRepeat = () => {
    setAntiRepeatStore((prev) => resetPresetAntiRepeat(prev, selectedPreset.id));
  };

  const handleUpdateAnswer = useCallback((taskId: string, answer: ExamTaskAnswer) => {
    setAnswers((prev) => ({ ...prev, [taskId]: answer }));
  }, []);

  const handleToggleFlag = useCallback((taskId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  }, []);

  const handleSubmitExam = useCallback(() => {
    if (!blueprint || submittedRef.current) return;
    submittedRef.current = true;

    const evalSummary = evaluateExamBlueprint(blueprint, answers);
    const computedElapsed = Math.max(
      5,
      Math.round((Date.now() - startedAtRef.current) / 1000)
    );

    // Feed real choice questions into SM-2 & Mistake Vault without polluting vault with synthetic task IDs
    const choiceItems = blueprint.tasks
      .filter((task) => task.kind === 'choice')
      .map((task) => {
        const res = evalSummary.taskResults.find((r) => r.taskId === task.id);
        const isFull = res?.status === 'full';
        const isPartial = res?.status === 'partial';
        return {
          questionId: task.question.id,
          moduleId: task.moduleId,
          isCorrect: Boolean(isFull),
          responseTimeMs: 4500,
          baseXp: isFull ? 16 : isPartial ? 8 : 0,
          baseCredits: isFull ? 8 : isPartial ? 4 : 0,
          tags: task.question.tags,
        };
      });

    const nonChoiceEarned = evalSummary.taskResults
      .filter((r) => r.kind !== 'choice')
      .reduce((sum, r) => sum + r.earnedPoints, 0);

    recordExamSubmission({
      items: choiceItems,
      sectionId: blueprint.preset.sectionId,
      sectionPoints: blueprint.preset.sectionId ? evalSummary.points100 : undefined,
      scorePct: evalSummary.points100,
      durationSec: computedElapsed,
      bonusXp: (evalSummary.grade.passed ? 240 : 80) + Math.round(nonChoiceEarned * 3),
      bonusCredits: (evalSummary.grade.passed ? 160 : 40) + Math.round(nonChoiceEarned * 2),
    });

    setElapsedSeconds(computedElapsed);
    setEvaluation(evalSummary);
    if (evalSummary.grade.passed) audioEngine.playLevelUp();
    else audioEngine.playWrong();
    setPhase('report');
  }, [answers, blueprint, recordExamSubmission]);

  // Strict countdown effect when timingMode !== 'relaxed'
  useEffect(() => {
    if (phase !== 'running' || !blueprint || blueprint.timingMode === 'relaxed') return;
    if (secondsLeft <= 0) {
      handleSubmitExam();
      return;
    }
    const timerId = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timerId);
  }, [blueprint, handleSubmitExam, phase, secondsLeft]);

  const passCalculator = (
    <ExamPassCalculator
      language={language}
      calcScores={calcScores}
      savedSectionScores={state.examSectionScores}
      labels={{
        title: t('examPassCalculator'),
        passed: t('passed'),
        failed: t('failed'),
      }}
      localize={l}
      onChangeScore={(sectionId, value) =>
        setCalcScores((prev) => ({ ...prev, [sectionId]: value }))
      }
    />
  );

  if (phase === 'hub') {
    return (
      <ExamHubView
        language={language}
        activeTab={hubTab}
        onChangeTab={setHubTab}
        savedSectionScores={state.examSectionScores}
        examHistory={state.examHistory}
        passCalculator={passCalculator}
        localize={l}
        onSelectPreset={handleSelectPreset}
      />
    );
  }

  if (phase === 'briefing') {
    const savedScore = selectedPreset.sectionId
      ? state.examSectionScores[selectedPreset.sectionId]
      : undefined;
    const freshnessStats = getPresetPoolFreshnessStats(
      selectedPreset,
      ALL_QUESTIONS,
      antiRepeatStore[selectedPreset.id]
    );

    return (
      <ExamBriefingView
        language={language}
        preset={selectedPreset}
        timingMode={timingMode}
        allowFormulaSheet={allowFormulaSheet}
        savedScore={savedScore}
        freshnessStats={freshnessStats}
        localize={l}
        onChangeTimingMode={handleChangeTimingMode}
        onToggleFormulaSheet={setAllowFormulaSheet}
        onResetAntiRepeat={handleResetAntiRepeat}
        onBack={() => setPhase('hub')}
        onStart={handleStartExam}
      />
    );
  }

  if (phase === 'running' && blueprint) {
    return (
      <ExamFocusRoom
        language={language}
        blueprint={blueprint}
        answers={answers}
        flaggedIds={flaggedIds}
        secondsLeft={secondsLeft}
        localize={l}
        onUpdateAnswer={handleUpdateAnswer}
        onToggleFlag={handleToggleFlag}
        onSubmitExam={handleSubmitExam}
        onAbortExam={() => {
          setBlueprint(null);
          setPhase('briefing');
        }}
      />
    );
  }

  if (phase === 'report' && blueprint && evaluation) {
    return (
      <ExamResultsReport
        language={language}
        blueprint={blueprint}
        evaluation={evaluation}
        elapsedSeconds={elapsedSeconds}
        flaggedIds={flaggedIds}
        passCalculator={passCalculator}
        localize={l}
        onOpenLesson={(lessonId) => launchGame('lessons', { lessonId })}
        onBackToHub={() => {
          setHubTab('exams');
          setPhase('hub');
        }}
        onRetryPreset={() => setPhase('briefing')}
      />
    );
  }

  return null;
}
