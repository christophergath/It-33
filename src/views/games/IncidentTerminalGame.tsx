import { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Terminal, XCircle } from 'lucide-react';
import { CLI_INCIDENTS } from '../../data/cliIncidents';
import { examPartMatchesTrack } from '../../engine/masteryEngine';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { RichTechText } from '../../components/shared/RichTechText';
import type { StudyTrack } from '../../types/core';

export function IncidentTerminalGame() {
  const { state, setActiveView, recordMinigameReward } = useGameStore();
  const { t, l, language } = useTranslation();

  const [trackFilter, setTrackFilter] = useState<StudyTrack>(state.settings.studyTrack);
  const [incidentIdx, setIncidentIdx] = useState(0);
  const [executedCmds, setExecutedCmds] = useState<string[]>([]);
  const [selectedCause, setSelectedCause] = useState<number | null>(null);
  const [selectedFix, setSelectedFix] = useState<number | null>(null);
  const [resolved, setResolved] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const filteredIncidents = useMemo(() => {
    const matches = CLI_INCIDENTS.filter((inc) => examPartMatchesTrack(inc.examPart, trackFilter));
    return matches.length > 0 ? matches : CLI_INCIDENTS;
  }, [trackFilter]);

  const incident = filteredIncidents[incidentIdx % filteredIncidents.length];

  const runCommand = (cmd: string) => {
    audioEngine.playClick();
    if (!executedCmds.includes(cmd)) {
      setExecutedCmds((prev) => [...prev, cmd]);
    }
  };

  const handleCloseTicket = () => {
    if (selectedCause === null || selectedFix === null || resolved) return;
    const ok =
      selectedCause === incident.correctRootCauseIndex &&
      selectedFix === incident.correctFixCommandIndex;

    setResolved(true);
    setIsSuccess(ok);

    if (ok) {
      audioEngine.playCorrect();
      recordMinigameReward({
        gameId: 'incident-terminal',
        score: 100,
        xp: 90,
        credits: 55,
        incidentSolved: true,
        moduleId: incident.moduleId,
        questionsCount: 1,
        correctCount: 1,
      });
    } else {
      audioEngine.playWrong();
      recordMinigameReward({
        gameId: 'incident-terminal',
        score: 0,
        xp: 15,
        credits: 0,
        moduleId: incident.moduleId,
        questionsCount: 1,
        correctCount: 0,
      });
    }
  };

  const loadIncident = (nextIndex: number) => {
    audioEngine.playClick();
    setIncidentIdx(nextIndex);
    setExecutedCmds([]);
    setSelectedCause(null);
    setSelectedFix(null);
    setResolved(false);
    setIsSuccess(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setActiveView('game-hub')}
          className="inline-flex items-center gap-2 min-h-[40px] lg:min-h-0 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToHub')}
        </button>

        <div className="flex flex-wrap items-center gap-4">
          <div className="segmented-rail inline-flex items-center p-0.5 rounded-lg">
            {(['ALL', 'AP1', 'AP2'] as StudyTrack[]).map((tr) => {
              const active = trackFilter === tr;
              return (
                <button
                  key={tr}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setTrackFilter(tr);
                    loadIncident(0);
                  }}
                  className={`px-3 py-1.5 lg:px-2.5 lg:py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? `segmented-btn-active ${
                          tr === 'AP1'
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : tr === 'AP2'
                              ? 'text-sky-700 dark:text-cyan-300'
                              : 'text-slate-900 dark:text-slate-100'
                        }`
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tr === 'ALL' ? t('trackAll') : tr}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
            <span>
              {t('ticketQueue')}: {(incidentIdx % filteredIncidents.length) + 1} / {filteredIncidents.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-600 dark:text-amber-400 font-semibold">{incident.severity}</span>
            <span aria-hidden="true">·</span>
            <span>{incident.ticketNumber}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: NOC Terminal Emulator (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Ticket Brief */}
          <div className="surface-card rounded-3xl p-5">
            <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <span>{incident.ticketNumber} · {incident.hostname}</span>
              <span className="flex items-center gap-2">
                <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                  {incident.moduleId}
                </span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    incident.examPart === 'AP1'
                      ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                      : incident.examPart === 'AP2'
                        ? 'text-sky-600 dark:text-cyan-400 font-semibold'
                        : 'text-slate-700 dark:text-slate-300'
                  }
                >
                  {incident.examPart}
                </span>
              </span>
            </div>
            <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50 mt-1.5">
              {l(incident.title)}
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 mt-1.5 leading-[1.65]">
              <RichTechText text={l(incident.ticketDescription)} />
            </p>
          </div>

          {/* Interactive Diagnostic Commands */}
          <div className="surface-card rounded-2xl p-4 space-y-3">
            <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              {t('diagnosticCommands')}
            </div>
            <div className="flex flex-wrap gap-2">
              {incident.commands.map((item) => {
                const ran = executedCmds.includes(item.command);
                return (
                  <button
                    key={item.command}
                    type="button"
                    onClick={() => runCommand(item.command)}
                    className={`min-h-[40px] lg:min-h-0 px-3 py-2 lg:py-1.5 rounded-xl border font-mono text-xs text-left transition-colors cursor-pointer ${
                      ran
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent-primary)] font-semibold'
                        : 'surface-inset text-slate-800 dark:text-slate-200 hover:border-[var(--accent-border)]'
                    }`}
                  >
                    $ {item.command}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Authentic Dark NOC Terminal Output */}
          <div className="rounded-2xl border border-slate-800/90 overflow-hidden shadow-lg bg-[#111725]">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-700/60 text-xs font-mono text-slate-300 bg-[#1A2234]">
              <span className="inline-flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                root@{incident.hostname}:~#
              </span>
              <span className="text-slate-400">ssh · tty1</span>
            </div>

            <div className="p-4 font-mono text-xs space-y-4 min-h-[260px] max-h-[420px] overflow-y-auto">
              {executedCmds.length === 0 ? (
                <div className="text-slate-400">
                  root@{incident.hostname}:~# <span className="text-emerald-400">_</span>
                  <div className="mt-2 text-slate-400 font-sans text-xs">
                    {language === 'de'
                      ? 'Wähle oben einen Diagnose-Befehl aus, um Systemlogs und Netzwerkstatus zu prüfen.'
                      : 'Click a diagnostic command above to inspect system logs and network state.'}
                  </div>
                </div>
              ) : (
                executedCmds.map((cmd) => {
                  const entry = incident.commands.find((c) => c.command === cmd);
                  if (!entry) return null;
                  return (
                    <div key={cmd} className="space-y-1">
                      <div className="text-emerald-400">
                        root@{incident.hostname}:~# <span className="text-slate-100">{entry.command}</span>
                      </div>
                      <pre
                        className={`whitespace-pre-wrap leading-relaxed pl-2 ${
                          entry.isKeyClue ? 'text-amber-200' : 'text-slate-300'
                        }`}
                      >
                        {entry.output}
                      </pre>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right: Root Cause & Remediation Panel (5 cols) */}
        <div className="lg:col-span-5 surface-card rounded-3xl p-5 space-y-5">
          {/* Root Cause */}
          <div className="space-y-2.5">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {t('rootCausePrompt')}
            </div>
            {incident.rootCauseOptions.map((opt, idx) => {
              const isSelected = selectedCause === idx;
              const isCorrect = idx === incident.correctRootCauseIndex;
              let cls =
                'surface-inset text-slate-800 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]';
              if (resolved) {
                if (isCorrect) {
                  cls =
                    'bg-emerald-500/12 border-emerald-500/60 text-emerald-900 dark:text-emerald-100';
                } else if (isSelected) {
                  cls = 'bg-rose-500/12 border-rose-500/60 text-rose-900 dark:text-rose-100';
                }
              } else if (isSelected) {
                cls =
                  'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={resolved}
                  onClick={() => {
                    audioEngine.playClick();
                    setSelectedCause(idx);
                  }}
                  className={`w-full p-3.5 rounded-xl border text-left text-[13px] leading-[1.6] transition-all cursor-pointer ${cls}`}
                >
                  <RichTechText text={l(opt)} />
                </button>
              );
            })}
          </div>

          {/* Corrective Command */}
          <div className="space-y-2.5 pt-3 border-t border-slate-200/80 dark:border-white/[0.06]">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {t('fixCommandPrompt')}
            </div>
            {incident.fixCommandOptions.map((cmd, idx) => {
              const isSelected = selectedFix === idx;
              const isCorrect = idx === incident.correctFixCommandIndex;
              let cls =
                'surface-inset text-slate-800 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]';
              if (resolved) {
                if (isCorrect) {
                  cls =
                    'bg-emerald-500/12 border-emerald-500/60 text-emerald-900 dark:text-emerald-100';
                } else if (isSelected) {
                  cls = 'bg-rose-500/12 border-rose-500/60 text-rose-900 dark:text-rose-100';
                }
              } else if (isSelected) {
                cls =
                  'bg-[var(--accent-soft)] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={resolved}
                  onClick={() => {
                    audioEngine.playClick();
                    setSelectedFix(idx);
                  }}
                  className={`w-full p-3.5 rounded-xl border text-left font-mono text-xs break-words transition-all cursor-pointer ${cls}`}
                >
                  # {cmd}
                </button>
              );
            })}
          </div>

          {resolved && (
            <div
              className={`p-3.5 rounded-2xl border text-xs leading-relaxed ${
                isSuccess
                  ? 'bg-emerald-500/10 border-emerald-500/45 text-emerald-900 dark:text-emerald-100'
                  : 'bg-rose-500/10 border-rose-500/45 text-rose-900 dark:text-rose-100'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold mb-1">
                {isSuccess ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                )}
                <span>{isSuccess ? t('correct') : t('incorrect')}</span>
              </div>
              <p className="text-slate-700 dark:text-slate-200 leading-[1.65]">
                <RichTechText text={l(incident.explanation)} />
              </p>
            </div>
          )}

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-2">
            <button
              type="button"
              onClick={() => loadIncident((incidentIdx + 1) % filteredIncidents.length)}
              className="btn-secondary w-full sm:w-auto min-h-[44px] sm:min-h-0 px-3.5 py-2 rounded-xl text-xs cursor-pointer"
            >
              {t('nextIncident')}
            </button>

            {!resolved && (
              <button
                type="button"
                disabled={selectedCause === null || selectedFix === null}
                onClick={handleCloseTicket}
                className="btn-accent w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 rounded-xl text-xs cursor-pointer"
              >
                {t('closeTicket')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
