import { useCallback, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Layers,
  RotateCcw,
  SearchCheck,
  Shuffle,
  Target,
  Zap,
} from 'lucide-react';
import { OSI_PORT_MATRIX } from '../../data/osiPortMatrix';
import { filterOsiEntries } from '../../engine/osiPortEngine';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { StudyBuddyMascot } from '../shared/StudyBuddyMascot';
import { OsiMatrixBoard, type OsiRoundCompletePayload } from './OsiMatrixBoard';
import { OsiDetectiveBoard } from './OsiDetectiveBoard';
import { OsiTowerSorterBoard } from './OsiTowerSorterBoard';
import { OsiQuickCheckBoard } from './OsiQuickCheckBoard';
import type { OsiFocusFilter, OsiTrainingMode } from '../../types/games';

export function OsiTrainingArena() {
  const { recordMinigameReward } = useGameStore();
  const { language } = useTranslation();

  const [mode, setMode] = useState<OsiTrainingMode>('matrix');
  const [focus, setFocus] = useState<OsiFocusFilter>('all');
  const [roundKey, setRoundKey] = useState(0);
  const [priorityIds, setPriorityIds] = useState<string[] | undefined>(undefined);
  const [summary, setSummary] = useState<OsiRoundCompletePayload | null>(null);
  const [lastReward, setLastReward] = useState<{ xp: number; credits: number } | null>(null);

  const focusCounts = useMemo(
    () => ({
      all: filterOsiEntries(OSI_PORT_MATRIX, 'all').length,
      'ihk-core': filterOsiEntries(OSI_PORT_MATRIX, 'ihk-core').length,
      'security-pairs': filterOsiEntries(OSI_PORT_MATRIX, 'security-pairs').length,
      'infra-l1-l4': filterOsiEntries(OSI_PORT_MATRIX, 'infra-l1-l4').length,
      'ports-only': filterOsiEntries(OSI_PORT_MATRIX, 'ports-only').length,
    }),
    []
  );

  const handleModeChange = (nextMode: OsiTrainingMode) => {
    audioEngine.playClick();
    setMode(nextMode);
    setSummary(null);
    setPriorityIds(undefined);
    setRoundKey((k) => k + 1);
  };

  const handleFocusChange = (nextFocus: OsiFocusFilter) => {
    audioEngine.playClick();
    setFocus(nextFocus);
    setSummary(null);
    setPriorityIds(undefined);
    setRoundKey((k) => k + 1);
  };

  const handleRoundComplete = useCallback(
    (payload: OsiRoundCompletePayload) => {
      const accuracy = Math.round(
        (payload.correctFirstTry / Math.max(1, payload.total)) * 100
      );
      const perfect = payload.mistakes === 0;
      const xp = 80 + payload.correctFirstTry * 10 + (perfect ? 45 : 0);
      const credits = 40 + (perfect ? 30 : 0);

      recordMinigameReward({
        gameId: 'osi-port',
        score: accuracy,
        durationSec: 0,
        xp,
        credits,
        perfectOsi: perfect,
        moduleId: 'M1',
        questionsCount: payload.total,
        correctCount: Math.max(1, payload.correctFirstTry),
      });

      setLastReward({ xp, credits });
      setSummary(payload);
    },
    [recordMinigameReward]
  );

  const startNextRound = () => {
    audioEngine.playClick();
    setPriorityIds(undefined);
    setSummary(null);
    setRoundKey((k) => k + 1);
  };

  const retryWeakItems = () => {
    if (!summary || summary.weakIds.length === 0) return;
    audioEngine.playClick();
    setPriorityIds(summary.weakIds);
    setSummary(null);
    setRoundKey((k) => k + 1);
  };

  const modeItems: {
    id: OsiTrainingMode;
    label: string;
    desc: string;
    icon: typeof Shuffle;
  }[] = [
    {
      id: 'matrix',
      label: language === 'de' ? 'Zufalls-Matrix' : 'Random Matrix',
      desc:
        language === 'de'
          ? '5 wechselnde Zuordnungs-Achsen'
          : '5 rotating matching axes',
      icon: Shuffle,
    },
    {
      id: 'profile',
      label: language === 'de' ? 'Steckbrief-Lücken' : 'Profile Detective',
      desc:
        language === 'de'
          ? 'Aus 1–2 Hinweisen den Rest schließen'
          : 'Deduce missing fields from clues',
      icon: SearchCheck,
    },
    {
      id: 'tower',
      label: language === 'de' ? 'OSI-Turm-Sortierer' : 'OSI Tower Sorter',
      desc:
        language === 'de'
          ? 'Protokolle, Geräte & PDUs in L1–L7'
          : 'Sort protocols, devices & PDUs',
      icon: Layers,
    },
    {
      id: 'quick',
      label: language === 'de' ? 'Schnell-Check' : 'Quick Check',
      desc:
        language === 'de'
          ? '10 bunte Zufallskarten ohne Timer'
          : '10 mixed cards, zero timer',
      icon: Zap,
    },
  ];

  const focusOptions: { id: OsiFocusFilter; label: string; count: number }[] = [
    { id: 'all', label: language === 'de' ? 'Alle' : 'All', count: focusCounts.all },
    { id: 'ihk-core', label: language === 'de' ? 'IHK-Kern' : 'IHK Core', count: focusCounts['ihk-core'] },
    {
      id: 'security-pairs',
      label: language === 'de' ? 'Sicherheitspaare' : 'Security Pairs',
      count: focusCounts['security-pairs'],
    },
    {
      id: 'infra-l1-l4',
      label: language === 'de' ? 'L1–L4 Infrastruktur' : 'L1–L4 Infra',
      count: focusCounts['infra-l1-l4'],
    },
    {
      id: 'ports-only',
      label: language === 'de' ? 'Nur Ports' : 'Ports Only',
      count: focusCounts['ports-only'],
    },
  ];

  return (
    <div className="space-y-5">
      {/* Mode Selector Grid (4 crisp cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {modeItems.map((item) => {
          const Icon = item.icon;
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleModeChange(item.id)}
              className={`rounded-2xl border p-4 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60 ${
                active
                  ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] ring-2 ring-sky-500/20'
                  : 'surface-card hover:border-slate-300 dark:hover:border-white/[0.18]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'surface-inset text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                  {item.label}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-snug">
                {item.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Topic Focus Strip (Zero Timer Notice + Focus Filter) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
            {language === 'de' ? 'Themen-Fokus:' : 'Topic focus:'}
          </span>
          {focusOptions.map((opt) => {
            const active = focus === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleFocusChange(opt.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'surface-card text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{opt.label}</span>
                <span className="font-mono text-[11px] opacity-65 tabular-nums">
                  {opt.count}
                </span>
              </button>
            );
          })}
        </div>

        {priorityIds && priorityIds.length > 0 && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
            <Target className="w-3.5 h-3.5" />
            <span>
              {language === 'de'
                ? 'Schwachstellen-Runde aktiv'
                : 'Weak-spot retry active'}
            </span>
          </span>
        )}
      </div>

      {/* Active Game Board OR End-of-Round Summary */}
      {summary ? (
        <div className="surface-card rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <StudyBuddyMascot
                size={76}
                mood={summary.mistakes === 0 ? 'celebrate' : 'happy'}
              />
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50">
                {summary.mistakes === 0
                  ? language === 'de'
                    ? 'Fehlerfreie Runde!'
                    : 'Flawless Round!'
                  : language === 'de'
                    ? 'Runde abgeschlossen!'
                    : 'Round Complete!'}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {language === 'de'
                  ? 'Ganz ohne Zeitdruck geübt — dein OSI- & Port-Wissen wächst.'
                  : 'Practiced calmly with zero timer pressure — great progress.'}
              </p>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="surface-inset rounded-2xl p-3.5 text-center">
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'Trefferquote' : 'Accuracy'}
              </div>
              <div className="font-mono text-xl font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400 mt-0.5">
                {Math.round(
                  (summary.correctFirstTry / Math.max(1, summary.total)) * 100
                )}
                %
              </div>
            </div>
            <div className="surface-inset rounded-2xl p-3.5 text-center">
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'Auf Anhieb' : 'First Try'}
              </div>
              <div className="font-mono text-xl font-extrabold tabular-nums text-slate-900 dark:text-slate-50 mt-0.5">
                {summary.correctFirstTry}/{summary.total}
              </div>
            </div>
            <div className="surface-inset rounded-2xl p-3.5 text-center">
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {language === 'de' ? 'Belohnung' : 'Reward'}
              </div>
              <div className="font-mono text-xl font-extrabold tabular-nums text-sky-600 dark:text-sky-400 mt-0.5">
                +{lastReward?.xp ?? 0} XP
              </div>
            </div>
          </div>

          {/* Weak Items Review */}
          {summary.weakLabels.length > 0 ? (
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {language === 'de'
                  ? 'Knifflige Kandidaten zum Merken:'
                  : 'Tricky items to review:'}
              </div>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {summary.weakLabels.map((item, idx) => (
                  <div
                    key={`${item.id}_${idx}`}
                    className="surface-inset rounded-xl p-3 text-xs space-y-0.5"
                  >
                    <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
                      {item.label}
                    </div>
                    <div className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-3.5 flex items-center justify-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>
                {language === 'de'
                  ? 'Alle Aufgaben saßen auf Anhieb — top IHK-Reife!'
                  : 'Every single item mastered on the first try!'}
              </span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            {summary.weakIds.length > 0 && (
              <button
                type="button"
                onClick={retryWeakItems}
                className="btn-secondary px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Target className="w-4 h-4 text-amber-500" />
                <span>
                  {language === 'de'
                    ? 'Schwachstellen wiederholen'
                    : 'Retry Weak Spots'}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={startNextRound}
              className="btn-accent px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>
                {language === 'de' ? 'Nächste Zufallsrunde' : 'Next Random Round'}
              </span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {mode === 'matrix' && (
            <OsiMatrixBoard
              focus={focus}
              priorityIds={priorityIds}
              roundKey={roundKey}
              onComplete={handleRoundComplete}
            />
          )}
          {mode === 'profile' && (
            <OsiDetectiveBoard
              focus={focus}
              priorityIds={priorityIds}
              roundKey={roundKey}
              onComplete={handleRoundComplete}
            />
          )}
          {mode === 'tower' && (
            <OsiTowerSorterBoard
              focus={focus}
              priorityIds={priorityIds}
              roundKey={roundKey}
              onComplete={handleRoundComplete}
            />
          )}
          {mode === 'quick' && (
            <OsiQuickCheckBoard
              focus={focus}
              priorityIds={priorityIds}
              roundKey={roundKey}
              onComplete={handleRoundComplete}
            />
          )}
        </>
      )}
    </div>
  );
}
