import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Clock, Flag, TimerOff } from 'lucide-react';
import { ALL_QUESTIONS } from '../../data/allQuestions';
import {
  buildExamQuestionPool,
  EXAM_PRESETS,
  gradeIhkPoints,
  scoreExamQuestionPartialCredit,
} from '../../engine/examGrader';
import { shuffleArray } from '../../engine/masteryEngine';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { ExamPassCalculator } from '../../components/games/exam/ExamPassCalculator';
import { ExamResultsReport } from '../../components/games/exam/ExamResultsReport';
import type { ExamSectionId } from '../../types/core';
import type { Question } from '../../types/curriculum';
import type { ExamPreset } from '../../types/games';

export function ExamSimulatorGame() {
  const { state, setActiveView, recordExamSubmission } = useGameStore();
  const { t, l, language } = useTranslation();

  const [phase, setPhase] = useState<'select' | 'running' | 'report'>('select');
  const [examMode, setExamMode] = useState<'relaxed' | 'timed'>('relaxed');
  const [preset, setPreset] = useState<ExamPreset>(EXAM_PRESETS[0]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(900);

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

  const startExam = (chosen: ExamPreset) => {
    audioEngine.playClick();
    const shuffled = shuffleArray(buildExamQuestionPool(ALL_QUESTIONS, chosen));
    setPreset(chosen);
    setQuestions(shuffled.slice(0, Math.min(chosen.questionCount, shuffled.length)));
    setCurrentIdx(0);
    setAnswers({});
    setFlaggedIds([]);
    setSecondsLeft(chosen.durationMinutes * 60);
    setPhase('running');
  };

  const finishExam = useCallback(() => {
    let earnedPts = 0;
    let maxPts = 0;

    const batchItems = questions.map((q) => {
      const res = scoreExamQuestionPartialCredit(q, answers[q.id] ?? []);
      earnedPts += res.earnedPoints;
      maxPts += res.maxPoints;
      return {
        questionId: q.id,
        moduleId: q.moduleId,
        isCorrect: res.status === 'full',
        responseTimeMs: 4000,
        baseXp: res.status === 'full' ? 15 : res.status === 'partial' ? 8 : 0,
        baseCredits: res.status === 'full' ? 8 : res.status === 'partial' ? 4 : 0,
        tags: q.tags,
      };
    });

    const points = maxPts > 0 ? Math.round((earnedPts / maxPts) * 100) : 0;
    const grade = gradeIhkPoints(points);

    const elapsedSec = Math.max(10, preset.durationMinutes * 60 - secondsLeft);
    recordExamSubmission({
      items: batchItems,
      sectionId: preset.sectionId,
      sectionPoints: preset.sectionId ? points : undefined,
      scorePct: points,
      durationSec: elapsedSec,
      bonusXp: grade.passed ? 200 : 60,
      bonusCredits: grade.passed ? 150 : 30,
    });

    if (grade.passed) audioEngine.playLevelUp();
    else audioEngine.playWrong();
    setPhase('report');
  }, [answers, preset.durationMinutes, preset.sectionId, questions, recordExamSubmission, secondsLeft]);

  useEffect(() => {
    if (phase !== 'running' || examMode === 'relaxed') return;
    if (secondsLeft <= 0) {
      finishExam();
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [examMode, finishExam, phase, secondsLeft]);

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

  if (phase === 'select') {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveView('game-hub')}
            className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backToHub')}
          </button>
        </div>

        <div className="surface-card rounded-2xl p-6 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                {t('modeExamSimulator')}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                {language === 'de'
                  ? 'Realistische IHK-Prüfungssimulation mit Teilpunkte-Wertung bei Mehrfachauswahl und AO-2020-Bestehensrechner.'
                  : 'Realistic IHK exam simulator with partial-credit multi-select grading and AO 2020 overall pass calculator.'}
              </p>
            </div>

            <div className="segmented-rail p-1 rounded-xl inline-flex items-center gap-1 self-start">
              <button
                type="button"
                data-testid="exam-mode-relaxed"
                onClick={() => {
                  audioEngine.playClick();
                  setExamMode('relaxed');
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  examMode === 'relaxed'
                    ? 'segmented-btn-active'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <TimerOff className="w-3.5 h-3.5" />
                <span>{t('examModeRelaxed')}</span>
              </button>
              <button
                type="button"
                data-testid="exam-mode-timed"
                onClick={() => {
                  audioEngine.playClick();
                  setExamMode('timed');
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                  examMode === 'timed'
                    ? 'segmented-btn-active'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{t('examModeTimed')}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXAM_PRESETS.map((p) => {
              const poolCount = buildExamQuestionPool(ALL_QUESTIONS, p).length;
              const savedPts = p.sectionId ? state.examSectionScores[p.sectionId] : undefined;
              const isAp1 = p.examPart === 'AP1';

              return (
                <div
                  key={p.id}
                  className="surface-inset rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-slate-300 dark:hover:border-white/[0.15] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono">
                      <span
                        className="font-semibold"
                        style={{ color: isAp1 ? '#10B981' : 'var(--accent-primary)' }}
                      >
                        {p.examPart === 'AP1/AP2' ? 'AP1 & AP2' : `IHK ${p.examPart}`} · {l(p.weightLabel)}
                      </span>
                      <span className="text-slate-500 tabular-nums shrink-0">
                        {p.questionCount}Q · {examMode === 'relaxed' ? '∞' : `${p.durationMinutes}m`}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 mt-2">
                      {l(p.title)}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{l(p.subtitle)}</p>
                    <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 tabular-nums">
                      <span>
                        Pool: {poolCount} · {p.modules.join(', ')}
                      </span>
                      {savedPts !== undefined && (
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold shrink-0">
                          {savedPts} Pkt.
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    data-testid={`start-exam-${p.id}`}
                    onClick={() => startExam(p)}
                    className="btn-accent w-full py-2.5 rounded-xl text-xs whitespace-nowrap cursor-pointer"
                  >
                    {t('startExam')}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {passCalculator}
      </div>
    );
  }

  if (phase === 'report') {
    return (
      <ExamResultsReport
        language={language}
        preset={preset}
        examMode={examMode}
        questions={questions}
        answers={answers}
        passCalculator={passCalculator}
        labels={{
          examModeRelaxed: t('examModeRelaxed'),
          examModeTimed: t('examModeTimed'),
          examResults: t('examResults'),
          passed: t('passed'),
          failed: t('failed'),
          ihkPoints: t('ihkPoints'),
          ihkGrade: t('ihkGrade'),
          partialCreditLabel: t('partialCreditLabel'),
          moduleBreakdown: t('moduleBreakdown'),
          backToHub: t('backToHub'),
          playAgain: t('playAgain'),
          missedQuestions: t('missedQuestions'),
        }}
        localize={l}
        onBackToHub={() => setActiveView('game-hub')}
        onPlayAgain={() => setPhase('select')}
      />
    );
  }

  const q = questions[currentIdx];
  if (!q) return null;
  const picked = answers[q.id] ?? [];
  const isFlagged = flaggedIds.includes(q.id);
  const formattedTimer = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;

  const toggleAnswer = (optIdx: number) => {
    audioEngine.playClick();
    setAnswers((prev) => {
      const cur = prev[q.id] ?? [];
      if (q.type === 'single') return { ...prev, [q.id]: [optIdx] };
      const next = cur.includes(optIdx) ? cur.filter((x) => x !== optIdx) : [...cur, optIdx];
      return { ...prev, [q.id]: next };
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{l(preset.title)}</div>

        <div className="flex items-center gap-4">
          {examMode === 'relaxed' ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <TimerOff className="w-4 h-4" />
              <span>{t('examModeRelaxed')}</span>
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums"
              style={{ color: secondsLeft < 120 ? '#FB7185' : 'var(--accent-primary)' }}
            >
              <Clock className="w-4 h-4" />
              {formattedTimer}
            </span>
          )}
          <button
            type="button"
            data-testid="submit-exam-btn"
            onClick={finishExam}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 whitespace-nowrap cursor-pointer"
          >
            {t('submitExam')}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 p-3.5 rounded-2xl surface-card">
        {questions.map((item, idx) => {
          const answered = (answers[item.id]?.length ?? 0) > 0;
          const flagged = flaggedIds.includes(item.id);
          const active = idx === currentIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIdx(idx)}
              className={`w-8 h-8 rounded-lg font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                active
                  ? 'btn-accent border-transparent'
                  : flagged
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/50'
                    : answered
                      ? 'bg-slate-200/60 dark:bg-white/[0.08] text-slate-900 dark:text-slate-100 border-slate-200/80 dark:border-white/[0.15]'
                      : 'surface-inset text-slate-500 hover:border-slate-300 dark:hover:border-white/[0.15]'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span className="font-mono">
            #{currentIdx + 1} · {q.moduleId} · {q.examPart} ·{' '}
            {q.type === 'multi'
              ? `${t('selectAllApply')} (${language === 'de' ? 'Teilpunkte aktiv' : 'Partial credit'})`
              : t('singleChoice')}
          </span>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setFlaggedIds((prev) =>
                prev.includes(q.id) ? prev.filter((x) => x !== q.id) : [...prev, q.id]
              );
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs transition-colors cursor-pointer ${
              isFlagged
                ? 'bg-amber-500/15 border-amber-500/50 text-amber-700 dark:text-amber-300'
                : 'surface-inset text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            {isFlagged ? t('flagged') : t('flagQuestion')}
          </button>
        </div>

        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50 leading-snug">
          {l(q.prompt)}
        </h2>

        {q.codeSnippet && (
          <pre
            className="p-4 rounded-xl surface-inset font-mono text-xs overflow-x-auto"
            style={{ color: 'var(--accent-primary)' }}
          >
            {q.codeSnippet}
          </pre>
        )}

        <div className="space-y-2.5">
          {q.options.map((opt, idx) => {
            const isSel = picked.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleAnswer(idx)}
                className={`w-full flex items-start gap-3 p-4 rounded-xl border text-left text-sm transition-all cursor-pointer ${
                  isSel
                    ? 'bg-slate-200/60 dark:bg-white/[0.08] text-slate-900 dark:text-slate-50'
                    : 'surface-inset text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.16]'
                }`}
                style={isSel ? { borderColor: 'var(--accent-primary)' } : undefined}
              >
                <span className="w-6 h-6 rounded-md bg-slate-200/60 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/[0.1] font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{l(opt)}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-200/80 dark:border-white/[0.07]">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            className="btn-secondary px-4 py-2 rounded-xl text-xs disabled:opacity-40 cursor-pointer"
          >
            {language === 'de' ? 'Zurück' : 'Prev'}
          </button>
          <button
            type="button"
            onClick={() => {
              if (currentIdx + 1 < questions.length) setCurrentIdx((i) => i + 1);
              else finishExam();
            }}
            className="btn-accent px-5 py-2 rounded-xl text-xs cursor-pointer"
          >
            {currentIdx + 1 < questions.length ? t('nextQuestion') : t('submitExam')}
          </button>
        </div>
      </div>
    </div>
  );
}
