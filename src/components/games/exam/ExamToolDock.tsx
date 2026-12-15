import { useMemo, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Flag,
  Grid2x2,
  Lock,
  NotebookPen,
  Search,
  Trash2,
} from 'lucide-react';
import { CHEAT_SHEETS } from '../../../data/cheatSheets';
import { isTaskAnswered } from '../../../engine/examBlueprintEngine';
import { audioEngine } from '../../../engine/audioEngine';
import { PocketCalculator } from '../../shared/PocketCalculator';
import type { LocalizedText } from '../../../types/core';
import type { ExamAnswerMap, ExamBlueprint } from '../../../types/examSimulator';

export type ExamDockTab = 'navigator' | 'calculator' | 'scratchpad' | 'formulas';

interface ExamToolDockProps {
  language: 'de' | 'en';
  blueprint: ExamBlueprint;
  currentIdx: number;
  answers: ExamAnswerMap;
  flaggedIds: string[];
  scratchpad: string;
  activeTab: ExamDockTab;
  localize: (t: LocalizedText) => string;
  onChangeTab: (tab: ExamDockTab) => void;
  onJumpToTask: (idx: number) => void;
  onChangeScratchpad: (text: string) => void;
}

const FORMULA_SHEET_IDS = new Set([
  'cs_formulas',
  'cs_formulas_extended',
  'cs_binary_powers_units',
  'cs_cidr',
  'cs_raid',
  'cs_osi',
  'cs_ports',
]);

export function ExamToolDock({
  language,
  blueprint,
  currentIdx,
  answers,
  flaggedIds,
  scratchpad,
  activeTab,
  localize,
  onChangeTab,
  onJumpToTask,
  onChangeScratchpad,
}: ExamToolDockProps) {
  const [formulaQuery, setFormulaQuery] = useState('');

  const formulaSections = useMemo(() => {
    const selected = CHEAT_SHEETS.filter((s) => FORMULA_SHEET_IDS.has(s.id));
    const base = selected.length > 0 ? selected : CHEAT_SHEETS.slice(0, 4);
    const q = formulaQuery.trim().toLowerCase();
    if (!q) return base;
    return base
      .map((sec) => ({
        ...sec,
        rows: sec.rows.filter((r) => r.some((cell) => cell.toLowerCase().includes(q))),
      }))
      .filter((sec) => sec.rows.length > 0);
  }, [formulaQuery]);

  const tabs: Array<{
    id: ExamDockTab;
    label: string;
    icon: typeof Grid2x2;
    locked?: boolean;
  }> = [
    {
      id: 'navigator',
      label: language === 'de' ? 'Navigator' : 'Navigator',
      icon: Grid2x2,
    },
    {
      id: 'calculator',
      label: language === 'de' ? 'Rechner' : 'Calc',
      icon: Calculator,
    },
    {
      id: 'scratchpad',
      label: language === 'de' ? 'Notizen' : 'Notes',
      icon: NotebookPen,
    },
    {
      id: 'formulas',
      label: language === 'de' ? 'Formeln' : 'Formulas',
      icon: blueprint.allowFormulaSheet ? BookOpen : Lock,
      locked: !blueprint.allowFormulaSheet,
    },
  ];

  const taskIndexMap = useMemo(
    () => new Map(blueprint.tasks.map((t, idx) => [t.id, idx])),
    [blueprint.tasks]
  );

  return (
    <div className="surface-card rounded-2xl overflow-hidden flex flex-col max-h-[calc(100vh-116px)]">
      {/* Compact Toolbelt Tab Strip */}
      <div className="grid grid-cols-4 border-b border-slate-200/80 dark:border-white/[0.08] shrink-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`dock-tab-${tab.id}`}
              onClick={() => {
                audioEngine.playClick();
                onChangeTab(tab.id);
              }}
              className={`py-3 px-1.5 flex flex-col items-center justify-center gap-1 text-[11px] font-semibold border-b-2 transition-colors cursor-pointer ${
                active
                  ? 'text-slate-900 dark:text-slate-50 border-[color:var(--accent-primary)]'
                  : 'text-slate-500 dark:text-slate-400 border-transparent hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Icon
                className="w-4 h-4 shrink-0"
                style={active ? { color: 'var(--accent-primary)' } : undefined}
              />
              <span className="truncate max-w-full">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tool Body */}
      <div className="p-4 overflow-y-auto overscroll-contain flex-1">
        {activeTab === 'navigator' && (
          <div className="space-y-4">
            {blueprint.situations.map((sit) => {
              const sitTasks = blueprint.tasks.filter((t) => t.situationId === sit.id);
              if (sitTasks.length === 0) return null;
              return (
                <div key={sit.id} className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {sit.code}
                    </span>
                    <span className="truncate">{localize(sit.title)}</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {sitTasks.map((task) => {
                      const idx = taskIndexMap.get(task.id) ?? 0;
                      const answered = isTaskAnswered(task, answers[task.id]);
                      const flagged = flaggedIds.includes(task.id);
                      const isCurrent = idx === currentIdx;
                      const isSpecial = task.kind !== 'choice';

                      return (
                        <button
                          key={task.id}
                          type="button"
                          onClick={() => {
                            audioEngine.playClick();
                            onJumpToTask(idx);
                          }}
                          title={`${task.taskNumber} · ${task.points} Pkt.`}
                          className={`relative h-9 rounded-lg font-mono text-xs font-semibold border transition-colors tabular-nums cursor-pointer flex items-center justify-center ${
                            isCurrent
                              ? 'btn-accent border-transparent'
                              : flagged
                                ? 'bg-amber-500/15 text-amber-800 dark:text-amber-200 border-amber-500/50'
                                : answered
                                  ? 'bg-emerald-500/12 text-emerald-800 dark:text-emerald-300 border-emerald-500/35'
                                  : 'surface-inset text-slate-600 dark:text-slate-400 border-slate-200/80 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.2]'
                          }`}
                        >
                          <span>{task.taskNumber}</span>
                          {flagged && (
                            <Flag className="w-2.5 h-2.5 absolute top-0.5 right-0.5 text-amber-500" />
                          )}
                          {isSpecial && !flagged && (
                            <span
                              className="text-[8px] absolute bottom-0.5 right-1 opacity-70"
                              aria-hidden="true"
                            >
                              ★
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Quiet Dual-Coded Legend */}
            <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.08] grid grid-cols-2 gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <span>■ {language === 'de' ? 'Grün = Bearbeitet' : 'Green = Answered'}</span>
              <span>⚑ {language === 'de' ? 'Markiert' : 'Flagged'}</span>
              <span>★ {language === 'de' ? 'Rechnen / Case / Text' : 'Math / Case / Essay'}</span>
              <span>□ {language === 'de' ? 'Offen' : 'Unanswered'}</span>
            </div>
          </div>
        )}

        {activeTab === 'calculator' && (
          <div className="space-y-2">
            <PocketCalculator className="w-full shadow-none border-0 p-0 bg-transparent" />
          </div>
        )}

        {activeTab === 'scratchpad' && (
          <div className="space-y-3 h-full flex flex-col">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>
                {language === 'de'
                  ? 'Digitales Schmierblatt (bleibt während der Prüfung erhalten)'
                  : 'Digital scratchpad (persists across all questions)'}
              </span>
              {scratchpad.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onChangeScratchpad('');
                  }}
                  className="inline-flex items-center gap-1 text-rose-500 hover:underline cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{language === 'de' ? 'Leeren' : 'Clear'}</span>
                </button>
              )}
            </div>
            <textarea
              rows={14}
              value={scratchpad}
              onChange={(e) => onChangeScratchpad(e.target.value)}
              placeholder={
                language === 'de'
                  ? 'Nebenrechnungen, IP-Blöcke (/25 = 128, /26 = 64…), Stichpunkte…'
                  : 'Scratch math, subnet blocks (/25 = 128, /26 = 64…), quick notes…'
              }
              aria-label={language === 'de' ? 'Digitales Schmierblatt' : 'Digital scratchpad'}
              className="w-full flex-1 p-3.5 rounded-xl surface-inset border border-slate-200/90 dark:border-white/[0.1] font-mono text-xs text-slate-900 dark:text-slate-100 leading-relaxed focus:outline-none focus:border-[color:var(--accent-primary)] resize-none"
            />
          </div>
        )}

        {activeTab === 'formulas' && (
          <div className="space-y-3">
            {!blueprint.allowFormulaSheet ? (
              <div className="py-8 px-4 text-center space-y-2.5">
                <Lock className="w-6 h-6 mx-auto text-slate-400" />
                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'de'
                    ? 'Im Echtzeit-Modus gesperrt'
                    : 'Locked in Official Mode'}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {language === 'de'
                    ? 'Für realistische IHK-Prüfungsbedingungen ist die Formelsammlung im strengen Echtzeit-Modus deaktiviert. Im Kompakt- oder Übungsmodus kannst du sie im Briefing aktivieren.'
                    : 'To preserve real IHK exam standards, the formula sheet is disabled in official timed mode. You can enable it in Compact or Untimed modes.'}
                </p>
              </div>
            ) : (
              <>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={formulaQuery}
                    onChange={(e) => setFormulaQuery(e.target.value)}
                    placeholder={
                      language === 'de' ? 'Formel suchen (z. B. USV, RAID, SLA)…' : 'Search formula…'
                    }
                    className="w-full pl-8 pr-3 py-2 rounded-xl surface-inset border border-slate-200/90 dark:border-white/[0.1] text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[color:var(--accent-primary)]"
                  />
                </div>
                <div className="space-y-4">
                  {formulaSections.map((sec) => (
                    <div key={sec.id} className="space-y-1.5">
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                        {localize(sec.title)}
                      </div>
                      <div className="divide-y divide-slate-200/70 dark:divide-white/[0.06] surface-inset rounded-xl border border-slate-200/80 dark:border-white/[0.06]">
                        {sec.rows.map((row, rIdx) => (
                          <div key={rIdx} className="p-2.5 space-y-0.5 text-[11px]">
                            <div className="font-semibold text-slate-800 dark:text-slate-200">
                              {row[0]}
                            </div>
                            <div
                              className="font-mono font-semibold"
                              style={{ color: 'var(--accent-primary)' }}
                            >
                              {row[1]}
                            </div>
                            {row[2] && (
                              <div className="text-slate-500 dark:text-slate-400">{row[2]}</div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
