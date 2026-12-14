import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, Play, ShieldAlert } from 'lucide-react';
import { getQuestionById } from '../data/allQuestions';
import { filterQuestionsByTaskKind, isCalculationQuestion } from '../engine/masteryEngine';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { audioEngine } from '../engine/audioEngine';
import {
  StudioList,
  StudioPageHeader,
  StudioSegmentedTabs,
} from '../components/shared/StudioPrimitives';
import type { TaskKindFilter } from '../types/core';

export function MistakeVaultView() {
  const { state, launchGame } = useGameStore();
  const { t, l } = useTranslation();
  const [taskFilter, setTaskFilter] = useState<TaskKindFilter>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);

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
    <div className="max-w-4xl mx-auto space-y-7 pb-10">
      <StudioPageHeader
        title={t('mistakeVaultTitle')}
        subtitle={t('mistakeVaultSubtitle')}
        actions={
          visibleMistakes.length > 0 ? (
            <button
              type="button"
              onClick={() =>
                launchGame('game-rapid-quiz', { moduleId: 'MISTAKES', taskKind: taskFilter })
              }
              className="btn-accent px-4 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>
                {t('drillMistakes')} ({visibleMistakes.length})
              </span>
            </button>
          ) : undefined
        }
      />

      {mistakeQuestions.length === 0 ? (
        <div className="surface-card rounded-2xl p-10 text-center space-y-3 max-w-lg mx-auto">
          <CheckCircle2 className="w-9 h-9 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            {t('vaultEmpty')}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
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
              className="btn-accent px-5 py-2.5 rounded-xl text-xs sm:text-sm cursor-pointer"
            >
              {t('startQuiz')}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <StudioSegmentedTabs
            variant="underline"
            ariaLabel={t('taskKindLabel')}
            value={taskFilter}
            onChange={(val) => {
              audioEngine.playClick();
              setTaskFilter(val);
            }}
            items={[
              { id: 'ALL', label: t('taskAll'), count: mistakeQuestions.length },
              { id: 'THEORY', label: t('taskTheoryShort'), count: theoryCount },
              { id: 'CALCULATION', label: t('taskCalcShort'), count: calcCount },
            ]}
          />

          <StudioList>
            {visibleMistakes.map((q) => {
              const hits = state.mistakeConsecutiveHits[q.id] ?? 0;
              const isCalc = isCalculationQuestion(q);
              const isOpen = expandedId === q.id;
              return (
                <div key={q.id} className="studio-row-static">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : q.id)}
                    aria-expanded={isOpen}
                    className="w-full px-4 sm:px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[color:var(--bg-row-hover)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <div className="text-[14px] font-semibold text-slate-900 dark:text-slate-50 line-clamp-1">
                          {l(q.prompt)}
                        </div>
                        <div className="font-mono text-[11.5px] text-slate-400 dark:text-slate-500 mt-0.5 tabular-nums">
                          {q.moduleId} · {q.examPart} ·{' '}
                          {isCalc ? t('taskCalcShort') : t('taskTheoryShort')}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {hits}/2
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-12 pb-4 pt-1 text-[13.5px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
                      {l(q.explanation)}
                    </div>
                  )}
                </div>
              );
            })}
          </StudioList>
        </div>
      )}
    </div>
  );
}
