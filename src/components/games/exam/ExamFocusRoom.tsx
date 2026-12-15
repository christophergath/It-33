import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Flag,
  PanelRight,
  Send,
  TimerOff,
  X,
} from 'lucide-react';
import { isTaskAnswered } from '../../../engine/examBlueprintEngine';
import { audioEngine } from '../../../engine/audioEngine';
import { RichTechText } from '../../shared/RichTechText';
import {
  CpmExamRenderer,
  FirewallExamRenderer,
  NutzwertExamRenderer,
  SqlExamRenderer,
  VlsmExamRenderer,
} from './ExamCaseRenderers';
import { ExamToolDock, type ExamDockTab } from './ExamToolDock';
import type { LocalizedText } from '../../../types/core';
import type {
  ExamAnswerMap,
  ExamBlueprint,
  ExamTaskAnswer,
  ExamTaskKind,
} from '../../../types/examSimulator';

interface ExamFocusRoomProps {
  language: 'de' | 'en';
  blueprint: ExamBlueprint;
  answers: ExamAnswerMap;
  flaggedIds: string[];
  secondsLeft: number;
  localize: (t: LocalizedText) => string;
  onUpdateAnswer: (taskId: string, answer: ExamTaskAnswer) => void;
  onToggleFlag: (taskId: string) => void;
  onSubmitExam: () => void;
  onAbortExam: () => void;
}

const KIND_LABELS: Record<ExamTaskKind, LocalizedText> = {
  choice: { de: 'Auswahlaufgabe', en: 'Choice Task' },
  numeric: { de: 'Rechen- & Eingabefeld', en: 'Quantitative Calculation' },
  'short-text': { de: 'IHK-Kurztext (Operator)', en: 'Short Written Answer' },
  'case-vlsm': { de: 'Praxis-Case · VLSM-Planung', en: 'Practical Case · VLSM Plan' },
  'case-sql': { de: 'Praxis-Case · SQL-Abfrage', en: 'Practical Case · SQL Query' },
  'case-cpm': { de: 'Praxis-Case · CPM-Netzplan', en: 'Practical Case · CPM Diagram' },
  'case-firewall': { de: 'Praxis-Case · Firewall-ACL', en: 'Practical Case · Firewall ACL' },
  'case-nutzwert': { de: 'Praxis-Case · Nutzwertanalyse', en: 'Practical Case · Weighted Scoring' },
};

export function ExamFocusRoom({
  language,
  blueprint,
  answers,
  flaggedIds,
  secondsLeft,
  localize,
  onUpdateAnswer,
  onToggleFlag,
  onSubmitExam,
  onAbortExam,
}: ExamFocusRoomProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [dockTab, setDockTab] = useState<ExamDockTab>('navigator');
  const [mobileDockOpen, setMobileDockOpen] = useState(false);
  const [situationOpen, setSituationOpen] = useState(true);
  const [scratchpad, setScratchpad] = useState('');
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [confirmAbortOpen, setConfirmAbortOpen] = useState(false);

  const task = blueprint.tasks[currentIdx];
  const situation = useMemo(
    () => blueprint.situations.find((s) => s.id === task?.situationId) ?? blueprint.situations[0],
    [blueprint.situations, task?.situationId]
  );

  const answeredCount = useMemo(
    () => blueprint.tasks.filter((t) => isTaskAnswered(t, answers[t.id])).length,
    [answers, blueprint.tasks]
  );
  const unansweredTasks = useMemo(
    () =>
      blueprint.tasks
        .map((t, idx) => ({ task: t, idx }))
        .filter(({ task: t }) => !isTaskAnswered(t, answers[t.id])),
    [answers, blueprint.tasks]
  );

  // Keyboard shortcuts (ignored while typing inside input/textarea/select)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (confirmSubmitOpen || confirmAbortOpen) {
        if (e.key === 'Escape') {
          setConfirmSubmitOpen(false);
          setConfirmAbortOpen(false);
        }
        return;
      }
      if (e.key === 'ArrowRight' && currentIdx + 1 < blueprint.tasks.length) {
        setCurrentIdx((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && currentIdx > 0) {
        setCurrentIdx((i) => i - 1);
      } else if ((e.key === 'f' || e.key === 'F') && task) {
        onToggleFlag(task.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    blueprint.tasks.length,
    confirmAbortOpen,
    confirmSubmitOpen,
    currentIdx,
    onToggleFlag,
    task,
  ]);

  if (!task) return null;

  const isFlagged = flaggedIds.includes(task.id);
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTimer = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const isCriticalTime = blueprint.timingMode !== 'relaxed' && secondsLeft < 180;
  const isWarnTime = blueprint.timingMode !== 'relaxed' && secondsLeft < 600 && !isCriticalTime;

  const currentAnswer = answers[task.id];

  const handleToggleChoice = (optIdx: number) => {
    if (task.kind !== 'choice') return;
    audioEngine.playClick();
    const prev = currentAnswer?.kind === 'choice' ? currentAnswer.selectedIndices : [];
    const next =
      task.question.type === 'single'
        ? [optIdx]
        : prev.includes(optIdx)
          ? prev.filter((x) => x !== optIdx)
          : [...prev, optIdx];
    onUpdateAnswer(task.id, { kind: 'choice', selectedIndices: next });
  };

  return (
    <div
      data-testid="exam-focus-room"
      className="fixed inset-0 z-50 app-canvas text-ink flex flex-col overflow-hidden"
    >
      {/* Distraction-Free Top Exam Bar */}
      <header className="h-16 px-4 sm:px-6 border-b border-slate-200/90 dark:border-white/[0.09] chrome-topbar flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setConfirmAbortOpen(true);
            }}
            aria-label={language === 'de' ? 'Prüfung verlassen' : 'Exit exam'}
            className="h-9 w-9 rounded-xl border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <div className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-50 truncate">
              {localize(blueprint.preset.shortTitle ?? blueprint.preset.title)}
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums truncate">
              {situation.code} · {answeredCount}/{blueprint.tasks.length}{' '}
              {language === 'de' ? 'bearbeitet' : 'answered'} · 100{' '}
              {language === 'de' ? 'Punkte' : 'Pts'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          {/* Timer Display */}
          {blueprint.timingMode === 'relaxed' ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <TimerOff className="w-4 h-4" />
              <span className="hidden sm:inline">
                {language === 'de' ? 'Ohne Zeitdruck' : 'Untimed'}
              </span>
            </span>
          ) : (
            <span
              data-testid="exam-timer"
              className={`inline-flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums ${
                isCriticalTime
                  ? 'text-rose-600 dark:text-rose-400'
                  : isWarnTime
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formattedTimer}</span>
            </span>
          )}

          {/* Mobile Tool Dock Toggle */}
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setMobileDockOpen(true);
            }}
            className="lg:hidden h-9 px-3 rounded-xl border border-slate-200 dark:border-white/[0.12] text-xs font-semibold inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <PanelRight className="w-4 h-4" />
            <span>{language === 'de' ? 'Werkzeuge' : 'Tools'}</span>
          </button>

          {/* Primary Submit Exam Action */}
          <button
            type="button"
            data-testid="submit-exam-btn"
            onClick={() => {
              audioEngine.playClick();
              setConfirmSubmitOpen(true);
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'Prüfung abgeben' : 'Submit Exam'}</span>
          </button>
        </div>
      </header>

      {/* Main Two-Zone Focus Workspace */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Zone (~70%): Handlungssituation + Active Task */}
          <div className="lg:col-span-8 space-y-5">
            {/* Collapsible Handlungssituation Banner */}
            <section className="surface-card rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setSituationOpen((v) => !v)}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-slate-100/50 dark:hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Building2
                    className="w-4 h-4 shrink-0"
                    style={{ color: 'var(--accent-primary)' }}
                  />
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-bold mr-2" style={{ color: 'var(--accent-primary)' }}>
                      {situation.code}
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {situation.company} — {localize(situation.title)}
                    </span>
                  </div>
                </div>
                {situationOpen ? (
                  <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>

              {situationOpen && (
                <div className="px-5 pb-4 pt-1 border-t border-slate-200/70 dark:border-white/[0.06] space-y-3">
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed prose-readable">
                    {localize(situation.briefing)}
                  </p>
                  {situation.specs.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                      {situation.specs.map((spec, sIdx) => (
                        <div key={sIdx} className="space-y-0.5">
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {localize(spec.label)}
                          </div>
                          <div className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Active Task Card */}
            <section className="surface-card rounded-2xl p-5 sm:p-7 space-y-6">
              {/* Task Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  <span
                    className="font-bold"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {language === 'de' ? 'Aufgabe' : 'Task'} {task.taskNumber}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{localize(KIND_LABELS[task.kind])}</span>
                  <span aria-hidden="true">·</span>
                  <span>{task.moduleId}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {task.points} {language === 'de' ? 'Punkte' : 'Points'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onToggleFlag(task.id);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    isFlagged
                      ? 'bg-amber-500/15 border-amber-500/50 text-amber-800 dark:text-amber-300'
                      : 'surface-inset text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>
                    {isFlagged
                      ? language === 'de'
                        ? 'Markiert'
                        : 'Flagged'
                      : language === 'de'
                        ? 'Markieren (F)'
                        : 'Flag (F)'}
                  </span>
                </button>
              </div>

              {/* RENDER BY TASK KIND */}
              {task.kind === 'choice' && (
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {task.question.type === 'multi'
                        ? language === 'de'
                          ? 'Mehrfachauswahl — alle zutreffenden Aussagen ankreuzen (Teilpunkte aktiv)'
                          : 'Multi-select — select all that apply (partial credit active)'
                        : language === 'de'
                          ? 'Einfachauswahl — genau eine Antwort ist richtig'
                          : 'Single choice — select exactly one answer'}
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
                      <RichTechText text={localize(task.question.prompt)} />
                    </h2>
                  </div>

                  {task.question.codeSnippet && (
                    <pre
                      className="p-4 rounded-xl surface-inset font-mono text-xs overflow-x-auto border border-slate-200/80 dark:border-white/[0.08]"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {task.question.codeSnippet}
                    </pre>
                  )}

                  <div className="space-y-2.5">
                    {task.question.options.map((opt, oIdx) => {
                      const picked =
                        currentAnswer?.kind === 'choice' ? currentAnswer.selectedIndices : [];
                      const isSel = picked.includes(oIdx);
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleToggleChoice(oIdx)}
                          className={`w-full flex items-start gap-3.5 p-4 rounded-xl border text-left text-sm sm:text-[15px] leading-relaxed transition-all cursor-pointer ${
                            isSel
                              ? 'bg-[color:var(--accent-soft)] border-[color:var(--accent-border)] text-slate-900 dark:text-slate-50 font-medium'
                              : 'surface-inset text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border ${
                              isSel
                                ? 'border-transparent'
                                : 'bg-white dark:bg-slate-900/50 border-slate-200 dark:border-white/[0.12] text-slate-500'
                            }`}
                            style={
                              isSel
                                ? {
                                    backgroundColor: 'var(--accent-primary)',
                                    color: 'var(--accent-ink)',
                                  }
                                : undefined
                            }
                          >
                            {oIdx + 1}
                          </span>
                          <span>
                            <RichTechText text={localize(opt)} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {task.kind === 'numeric' && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
                      {localize(task.spec.title)}
                    </h2>
                    <p className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed prose-readable">
                      <RichTechText text={localize(task.spec.prompt)} />
                    </p>
                  </div>

                  <div className="surface-inset rounded-xl p-5 border border-slate-200/80 dark:border-white/[0.08] space-y-3">
                    <label
                      htmlFor={`num-input-${task.id}`}
                      className="block text-xs font-mono font-bold text-slate-600 dark:text-slate-400"
                    >
                      {language === 'de' ? 'Endergebnis eintragen:' : 'Enter final result:'}
                    </label>
                    <div className="flex items-center gap-3 max-w-sm">
                      <input
                        id={`num-input-${task.id}`}
                        type="text"
                        inputMode="decimal"
                        value={currentAnswer?.kind === 'numeric' ? currentAnswer.rawValue : ''}
                        onChange={(e) =>
                          onUpdateAnswer(task.id, {
                            kind: 'numeric',
                            rawValue: e.target.value,
                          })
                        }
                        placeholder={language === 'de' ? 'z. B. 171,8' : 'e.g. 171.8'}
                        className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-300 dark:border-white/[0.15] font-mono text-base font-bold text-slate-900 dark:text-slate-50 tabular-nums focus:outline-none focus:border-[color:var(--accent-primary)]"
                      />
                      <span className="font-mono text-sm font-bold text-slate-600 dark:text-slate-300 shrink-0">
                        {task.spec.unit}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {language === 'de'
                        ? 'Komma oder Punkt werden akzeptiert. Nutze rechts den FISI-Taschenrechner & das Schmierblatt.'
                        : 'Comma or decimal dot accepted. Use the FISI calculator & scratchpad on the right.'}
                    </p>
                  </div>
                </div>
              )}

              {task.kind === 'short-text' && (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="text-xs font-mono font-bold" style={{ color: 'var(--accent-primary)' }}>
                      IHK-Operator: {localize(task.spec.operator)}
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
                      {localize(task.spec.title)}
                    </h2>
                    <p className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed prose-readable">
                      <RichTechText text={localize(task.spec.prompt)} />
                    </p>
                  </div>

                  <div className="space-y-2">
                    <textarea
                      rows={6}
                      value={currentAnswer?.kind === 'short-text' ? currentAnswer.text : ''}
                      onChange={(e) =>
                        onUpdateAnswer(task.id, {
                          kind: 'short-text',
                          text: e.target.value,
                        })
                      }
                      placeholder={
                        language === 'de'
                          ? 'Formuliere deine Antwort präzise mit den entscheidenden Fachbegriffen (wie auf dem IHK-Antwortbogen)…'
                          : 'Write a concise answer using exact technical terms (as on an official IHK exam sheet)…'
                      }
                      className="w-full p-4 rounded-xl surface-inset border border-slate-200/90 dark:border-white/[0.12] text-sm text-slate-900 dark:text-slate-100 leading-relaxed focus:outline-none focus:border-[color:var(--accent-primary)]"
                    />
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                      <span>
                        {language === 'de'
                          ? `Bewertung nach ${task.spec.criteria.length} fachlichen Kriterien (Teilpunkte möglich)`
                          : `Graded across ${task.spec.criteria.length} rubric criteria (partial credit enabled)`}
                      </span>
                      <span>
                        {(currentAnswer?.kind === 'short-text' ? currentAnswer.text : '')
                          .trim()
                          .split(/\s+/)
                          .filter(Boolean).length}{' '}
                        {language === 'de' ? 'Wörter' : 'words'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {task.kind === 'case-vlsm' && (
                <div className="space-y-4">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                    {localize(task.scenario.title)}
                  </h2>
                  <VlsmExamRenderer
                    task={task}
                    rows={currentAnswer?.kind === 'case-vlsm' ? currentAnswer.rows : {}}
                    language={language}
                    localize={localize}
                    onChange={(nextRows) =>
                      onUpdateAnswer(task.id, { kind: 'case-vlsm', rows: nextRows })
                    }
                  />
                </div>
              )}

              {task.kind === 'case-sql' && (
                <div className="space-y-4">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                    {localize(task.sqlTask.title)}
                  </h2>
                  <SqlExamRenderer
                    task={task}
                    sql={
                      currentAnswer?.kind === 'case-sql'
                        ? currentAnswer.sql
                        : task.sqlTask.starterSql
                    }
                    language={language}
                    localize={localize}
                    onChange={(nextSql) =>
                      onUpdateAnswer(task.id, { kind: 'case-sql', sql: nextSql })
                    }
                  />
                </div>
              )}

              {task.kind === 'case-cpm' && (
                <div className="space-y-4">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                    {localize(task.scenario.title)}
                  </h2>
                  <CpmExamRenderer
                    task={task}
                    inputs={currentAnswer?.kind === 'case-cpm' ? currentAnswer.inputs : {}}
                    criticalPathIds={
                      currentAnswer?.kind === 'case-cpm' ? currentAnswer.criticalPathIds : []
                    }
                    language={language}
                    localize={localize}
                    onChange={(nextInputs, nextCrit) =>
                      onUpdateAnswer(task.id, {
                        kind: 'case-cpm',
                        inputs: nextInputs,
                        criticalPathIds: nextCrit,
                      })
                    }
                  />
                </div>
              )}

              {task.kind === 'case-firewall' && (
                <div className="space-y-4">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                    {localize(task.scenario.title)}
                  </h2>
                  <FirewallExamRenderer
                    task={task}
                    rules={currentAnswer?.kind === 'case-firewall' ? currentAnswer.rules : []}
                    language={language}
                    localize={localize}
                    onChange={(nextRules) =>
                      onUpdateAnswer(task.id, { kind: 'case-firewall', rules: nextRules })
                    }
                  />
                </div>
              )}

              {task.kind === 'case-nutzwert' && (
                <div className="space-y-4">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                    {localize(task.scenario.title)}
                  </h2>
                  <NutzwertExamRenderer
                    task={task}
                    input={
                      currentAnswer?.kind === 'case-nutzwert'
                        ? currentAnswer.input
                        : { rows: {}, totalA: '', totalB: '', selectedWinner: null }
                    }
                    language={language}
                    localize={localize}
                    onChange={(nextInput) =>
                      onUpdateAnswer(task.id, { kind: 'case-nutzwert', input: nextInput })
                    }
                  />
                </div>
              )}

              {/* Bottom Task Navigation */}
              <div className="flex items-center justify-between pt-5 border-t border-slate-200/80 dark:border-white/[0.08]">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => {
                    audioEngine.playClick();
                    setCurrentIdx((i) => Math.max(0, i - 1));
                  }}
                  className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{language === 'de' ? 'Zurück' : 'Previous'}</span>
                </button>

                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {currentIdx + 1} / {blueprint.tasks.length}
                </span>

                {currentIdx + 1 < blueprint.tasks.length ? (
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setCurrentIdx((i) => i + 1);
                    }}
                    className="btn-accent px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{language === 'de' ? 'Nächste Aufgabe' : 'Next Task'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setConfirmSubmitOpen(true);
                    }}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{language === 'de' ? 'Abgabe prüfen' : 'Review & Submit'}</span>
                  </button>
                )}
              </div>
            </section>
          </div>

          {/* Right Zone (~30% Desktop): Persistent Tool Dock */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-6">
            <ExamToolDock
              language={language}
              blueprint={blueprint}
              currentIdx={currentIdx}
              answers={answers}
              flaggedIds={flaggedIds}
              scratchpad={scratchpad}
              activeTab={dockTab}
              localize={localize}
              onChangeTab={setDockTab}
              onJumpToTask={(idx) => setCurrentIdx(idx)}
              onChangeScratchpad={setScratchpad}
            />
          </aside>
        </div>
      </div>

      {/* Mobile Tool Dock Slide-Over */}
      {mobileDockOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setMobileDockOpen(false)}
          />
          <div className="relative w-[min(360px,90vw)] h-full chrome-sidebar p-4 flex flex-col gap-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'de' ? 'Prüfungs-Werkzeuge' : 'Exam Tools'}
              </span>
              <button
                type="button"
                onClick={() => setMobileDockOpen(false)}
                className="h-9 w-9 rounded-xl border border-slate-200 dark:border-white/[0.1] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <ExamToolDock
                language={language}
                blueprint={blueprint}
                currentIdx={currentIdx}
                answers={answers}
                flaggedIds={flaggedIds}
                scratchpad={scratchpad}
                activeTab={dockTab}
                localize={localize}
                onChangeTab={setDockTab}
                onJumpToTask={(idx) => {
                  setCurrentIdx(idx);
                  setMobileDockOpen(false);
                }}
                onChangeScratchpad={setScratchpad}
              />
            </div>
          </div>
        </div>
      )}

      {/* Pre-Submit Warning & Confirmation Dialog */}
      {confirmSubmitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          data-testid="exam-submit-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs"
        >
          <div className="surface-card rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="space-y-1.5">
              <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-50">
                {language === 'de' ? 'Prüfung jetzt abgeben?' : 'Submit exam now?'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {language === 'de'
                  ? 'Nach der Abgabe wird dein 100-Punkte-IHK-Gutachten erstellt und im Verlauf gespeichert.'
                  : 'After submission your 100-point IHK audit report will be generated and saved.'}
              </p>
            </div>

            <div className="surface-inset rounded-xl p-4 space-y-2 text-xs font-mono tabular-nums">
              <div className="flex justify-between">
                <span className="text-slate-500">{language === 'de' ? 'Bearbeitet' : 'Answered'}</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  {answeredCount} / {blueprint.tasks.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{language === 'de' ? 'Offen' : 'Unanswered'}</span>
                <span
                  className={`font-bold ${
                    unansweredTasks.length > 0
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {unansweredTasks.length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{language === 'de' ? 'Markiert' : 'Flagged'}</span>
                <span className="font-bold text-amber-600 dark:text-amber-400">
                  {flaggedIds.length}
                </span>
              </div>
            </div>

            {unansweredTasks.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>
                    {language === 'de'
                      ? 'Offene Aufgaben (Klick zum Zurückspringen):'
                      : 'Unanswered tasks (click to jump back):'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                  {unansweredTasks.map(({ task: ut, idx }) => (
                    <button
                      key={ut.id}
                      type="button"
                      onClick={() => {
                        setCurrentIdx(idx);
                        setConfirmSubmitOpen(false);
                      }}
                      className="px-2.5 py-1 rounded-lg surface-inset border border-amber-500/40 font-mono text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 cursor-pointer"
                    >
                      {ut.taskNumber} ({ut.points} Pkt.)
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="btn-secondary px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
              >
                {language === 'de' ? 'Weiter bearbeiten' : 'Keep working'}
              </button>
              <button
                type="button"
                data-testid="confirm-submit-exam-btn"
                onClick={() => {
                  setConfirmSubmitOpen(false);
                  onSubmitExam();
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
              >
                {language === 'de' ? 'Endgültig abgeben' : 'Confirm Submit'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Abort Confirmation Dialog */}
      {confirmAbortOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs"
        >
          <div className="surface-card rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de' ? 'Prüfung abbrechen?' : 'Abort exam?'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'de'
                ? 'Alle bisherigen Eingaben dieses Durchlaufs gehen ohne Wertung verloren.'
                : 'All answers from this run will be discarded without grading.'}
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmAbortOpen(false)}
                className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                {language === 'de' ? 'Zurück zur Prüfung' : 'Stay in exam'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmAbortOpen(false);
                  onAbortExam();
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white cursor-pointer"
              >
                {language === 'de' ? 'Abbrechen' : 'Exit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
