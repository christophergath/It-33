import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Calculator, CheckCircle2, Play, ShieldAlert } from 'lucide-react';
import { getQuestionById } from '../data/allQuestions';
import { filterQuestionsByTaskKind, isCalculationQuestion } from '../engine/masteryEngine';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { audioEngine } from '../engine/audioEngine';
import { SPRING_TACTILE } from '../config/motion';
import { MotionGrid, MotionItem } from '../components/shared/MotionPrimitives';
import type { TaskKindFilter } from '../types/core';

export function MistakeVaultView() {
  const { state, launchGame } = useGameStore();
  const { t, l } = useTranslation();
  const [taskFilter, setTaskFilter] = useState<TaskKindFilter>('ALL');

  const mistakeQuestions = useMemo(
    () =>
      state.mistakeVault
        .map((id) => getQuestionById(id))
        .filter((q): q is NonNullable<typeof q> => Boolean(q)),
    [state.mistakeVault]
  );

  const visibleMistakes = useMemo(
    () => filterQuestionsByTaskKind(mistakeQuestions, taskFilter),
    [mistakeQuestions, taskFilter]
  );

  const theoryCount = useMemo(
    () => filterQuestionsByTaskKind(mistakeQuestions, 'THEORY').length,
    [mistakeQuestions]
  );
  const calcCount = useMemo(
    () => filterQuestionsByTaskKind(mistakeQuestions, 'CALCULATION').length,
    [mistakeQuestions]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {t('mistakeVaultTitle')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
            {t('mistakeVaultSubtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {mistakeQuestions.length > 0 && (
            <div
              className="segmented-rail inline-flex items-center p-1 rounded-xl"
              role="group"
              aria-label={t('taskKindLabel')}
            >
              {(
                [
                  {
                    id: 'ALL' as TaskKindFilter,
                    label: t('taskAll'),
                    count: mistakeQuestions.length,
                    cls: 'text-slate-900 dark:text-slate-100',
                  },
                  {
                    id: 'THEORY' as TaskKindFilter,
                    label: t('taskTheoryShort'),
                    count: theoryCount,
                    cls: 'text-emerald-700 dark:text-emerald-300',
                  },
                  {
                    id: 'CALCULATION' as TaskKindFilter,
                    label: t('taskCalcShort'),
                    count: calcCount,
                    cls: 'text-amber-700 dark:text-amber-300',
                  },
                ]
              ).map((opt) => {
                const active = taskFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setTaskFilter(opt.id);
                    }}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? opt.cls
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="vault-kind-pill"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 rounded-lg segmented-btn-active"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{opt.label}</span>
                      <span className="font-mono text-[10px] opacity-75 tabular-nums">{opt.count}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {visibleMistakes.length > 0 && (
            <button
              type="button"
              onClick={() =>
                launchGame('game-rapid-quiz', { moduleId: 'MISTAKES', taskKind: taskFilter })
              }
              className="btn-accent px-5 py-2.5 rounded-xl text-sm inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Play className="w-4 h-4" />
              {t('drillMistakes')} ({visibleMistakes.length})
            </button>
          )}
        </div>
      </div>

      {mistakeQuestions.length === 0 ? (
        <div className="surface-card rounded-3xl p-10 text-center space-y-3 max-w-xl mx-auto">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {t('vaultEmpty')}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {t('vaultEmptyDesc')}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() =>
                launchGame('game-rapid-quiz', {
                  moduleId: 'MIXED',
                  examTrack: state.settings.studyTrack,
                  taskKind: 'THEORY',
                })
              }
              className="btn-accent px-5 py-2.5 rounded-xl text-sm cursor-pointer"
            >
              {t('startQuiz')}
            </button>
          </div>
        </div>
      ) : (
        <MotionGrid key={taskFilter} className="space-y-3">
          {visibleMistakes.map((q) => {
            const hits = state.mistakeConsecutiveHits[q.id] ?? 0;
            const isCalc = isCalculationQuestion(q);
            return (
              <MotionItem key={q.id}>
                <article className="surface-card rounded-2xl p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      {q.moduleId} ·{' '}
                      <span
                        className={
                          q.examPart === 'AP1'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : q.examPart === 'AP2'
                              ? 'text-sky-600 dark:text-cyan-400'
                              : 'text-slate-700 dark:text-slate-300'
                        }
                      >
                        {q.examPart}
                      </span>
                      <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                        ·
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-sans font-semibold ${
                          isCalc
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {isCalc ? (
                          <Calculator className="w-3 h-3" />
                        ) : (
                          <BookOpen className="w-3 h-3" />
                        )}
                        {isCalc ? t('taskCalcShort') : t('taskTheoryShort')}
                      </span>
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {t('hitsToClear')}: {hits} / 2
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{l(q.prompt)}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {l(q.explanation)}
                  </p>
                </article>
              </MotionItem>
            );
          })}
        </MotionGrid>
      )}
    </div>
  );
}
