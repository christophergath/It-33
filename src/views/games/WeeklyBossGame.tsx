import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bug,
  CheckCircle2,
  Clock,
  Flame,
  Play,
  RotateCcw,
  ShieldAlert,
  Terminal,
  Trophy,
  XCircle,
} from 'lucide-react';
import { CLI_DRILLS, TROUBLESHOOTING_SCENARIOS } from '../../data/practiceLabsData';
import { QUESTIONS_FISI_PRO_EXPANSION } from '../../data/questions_fisi_pro_expansion';
import {
  evaluateCliCommand,
  evaluateTroubleshootingAttempt,
  type CliEvaluation,
} from '../../engine/practiceLabsEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { audioEngine } from '../../engine/audioEngine';

function getCurrentIsoWeekKey(date: Date = new Date()): string {
  const temp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((temp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${temp.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function hashWeekSeed(weekKey: string): number {
  let h = 2166136261;
  for (let i = 0; i < weekKey.length; i++) {
    h ^= weekKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const TOTAL_SECONDS = 15 * 60; // 15-minute weekly boss sprint

export function WeeklyBossGame() {
  const { state, setActiveView, recordWeeklyBossResult } = useGameStore();
  const { l, language } = useTranslation();

  const weekKey = useMemo(() => getCurrentIsoWeekKey(), []);
  const seed = useMemo(() => hashWeekSeed(weekKey), [weekKey]);

  const bossPackage = useMemo(() => {
    const scenario = TROUBLESHOOTING_SCENARIOS[seed % TROUBLESHOOTING_SCENARIOS.length];
    const cli1 = CLI_DRILLS[seed % CLI_DRILLS.length];
    const cli2 = CLI_DRILLS[(seed + 3) % CLI_DRILLS.length];
    const qStart = seed % QUESTIONS_FISI_PRO_EXPANSION.length;
    const questions = [0, 1, 2].map(
      (offset) => QUESTIONS_FISI_PRO_EXPANSION[(qStart + offset) % QUESTIONS_FISI_PRO_EXPANSION.length]
    );
    return { scenario, cliDrills: [cli1, cli2], questions };
  }, [seed]);

  const [phase, setPhase] = useState<'briefing' | 'stage1' | 'stage2' | 'stage3' | 'summary'>('briefing');
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);

  // Stage 1: Troubleshooting (max 20 pts)
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [selectedFix, setSelectedFix] = useState<number | null>(null);
  const [stage1Points, setStage1Points] = useState(0);

  // Stage 2: 2 CLI Hotfixes (max 20 pts — 10 each)
  const [cliIdx, setCliIdx] = useState(0);
  const [cliInput, setCliInput] = useState('');
  const [cliEval, setCliEval] = useState<CliEvaluation | null>(null);
  const [cliPoints, setCliPoints] = useState(0);
  const [cliHintUsed, setCliHintUsed] = useState(false);

  // Stage 3: 3 Post-Mortem AP2 Questions (max 30 pts — 10 each)
  const [qIdx, setQIdx] = useState(0);
  const [qSelected, setQSelected] = useState<number | null>(null);
  const [qRevealed, setQRevealed] = useState(false);
  const [qPoints, setQPoints] = useState(0);

  const [finalResult, setFinalResult] = useState<{
    scorePct: number;
    passed: boolean;
    xpEarned: number;
    creditsEarned: number;
  } | null>(null);

  const priorClear = state.weeklyBossCleared[weekKey];

  // Countdown timer during active stages
  useEffect(() => {
    if (phase === 'briefing' || phase === 'summary') return;
    if (secondsLeft <= 0) {
      finishBoss(stage1Points + cliPoints + qPoints);
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  const finishBoss = (totalPoints: number) => {
    const maxPoints = 70;
    const scorePct = Math.round((totalPoints / maxPoints) * 100);
    const passed = scorePct >= 60;
    const rewards = recordWeeklyBossResult(weekKey, scorePct);
    setFinalResult({
      scorePct,
      passed,
      xpEarned: rewards.xpAwarded,
      creditsEarned: rewards.creditsAwarded,
    });
    if (passed) {
      audioEngine.playLevelUp();
    } else {
      audioEngine.playWrong();
    }
    setPhase('summary');
  };

  const handleStart = () => {
    audioEngine.playClick();
    setPhase('stage1');
    setSecondsLeft(TOTAL_SECONDS);
    setSelectedLine(null);
    setSelectedFix(null);
    setStage1Points(0);
    setCliIdx(0);
    setCliInput('');
    setCliEval(null);
    setCliPoints(0);
    setCliHintUsed(false);
    setQIdx(0);
    setQSelected(null);
    setQRevealed(false);
    setQPoints(0);
    setFinalResult(null);
  };

  const handleCompleteStage1 = () => {
    const res = evaluateTroubleshootingAttempt(selectedLine, selectedFix, bossPackage.scenario);
    const scaled = res.points * 2; // 0, 10, or 20
    setStage1Points(scaled);
    if (res.passed) audioEngine.playCorrect();
    else audioEngine.playWrong();
    setPhase('stage2');
  };

  const currentCli = bossPackage.cliDrills[cliIdx];

  const handleRunCli = (e: FormEvent) => {
    e.preventDefault();
    const res = evaluateCliCommand(cliInput, currentCli);
    setCliEval(res);
    if (res.passed) {
      audioEngine.playCorrect();
    } else {
      audioEngine.playWrong();
    }
  };

  const handleAdvanceCli = (skipped = false) => {
    audioEngine.playClick();
    const earned = !skipped && cliEval?.passed ? (cliHintUsed ? 7 : 10) : 0;
    const nextCliPts = cliPoints + earned;
    setCliPoints(nextCliPts);
    if (cliIdx + 1 < bossPackage.cliDrills.length) {
      setCliIdx(cliIdx + 1);
      setCliInput('');
      setCliEval(null);
      setCliHintUsed(false);
    } else {
      setPhase('stage3');
    }
  };

  const currentQ = bossPackage.questions[qIdx];

  const handleSubmitQ = () => {
    if (qSelected === null || qRevealed) return;
    const ok = currentQ.correctIndices.includes(qSelected);
    setQRevealed(true);
    if (ok) {
      audioEngine.playCorrect();
      setQPoints((p) => p + 10);
    } else {
      audioEngine.playWrong();
    }
  };

  const handleNextQ = () => {
    audioEngine.playClick();
    if (qIdx + 1 < bossPackage.questions.length) {
      setQIdx(qIdx + 1);
      setQSelected(null);
      setQRevealed(false);
    } else {
      finishBoss(stage1Points + cliPoints + qPoints);
    }
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setActiveView('game-hub')}
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {language === 'de' ? 'Zurück zum Trainings-Hub' : 'Back to Training Hub'}
        </button>

        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="text-amber-600 dark:text-amber-400 font-semibold">{weekKey}</span>
          {phase !== 'briefing' && phase !== 'summary' && (
            <span
              className={`inline-flex items-center gap-1.5 font-bold tabular-nums ${
                secondsLeft <= 120 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-slate-200'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </span>
          )}
        </div>
      </div>

      {/* BRIEFING */}
      {phase === 'briefing' && (
        <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400">
              <Flame className="w-4 h-4" />
              <span>{language === 'de' ? 'WÖCHENTLICHER INCIDENT-BOSS' : 'WEEKLY INCIDENT BOSS'} · {weekKey}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
              {language === 'de'
                ? 'P1-Großstörung: 3-Stufen-FISI-Einsatz (15 Min.)'
                : 'P1 Outage Sprint: 3-Stage FISI Boss Challenge (15 Min)'}
            </h1>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
              {language === 'de'
                ? 'Kombiniere alle FISI-Kernkompetenzen unter realistischem Zeitdruck: Zuerst isolierst du eine echte Fehlkonfiguration im Log, führst anschließend zwei CLI-Hotfixes aus und bestehst zuletzt das Post-Mortem-Prüfungsgespräch. Ab 60 % Gesamtpunktzahl ist der Wochen-Boss besiegt.'
                : 'Combine core FISI skills under realistic pressure: isolate a production misconfiguration in logs, run two CLI hotfixes, and pass the post-mortem AP2 defense. Score 60%+ to clear the weekly boss.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="surface-inset rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400">
                <Bug className="w-4 h-4" />
                <span>STAGE 1 · 20 PKT.</span>
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {language === 'de' ? 'Log- & Konfig-Triage' : 'Log & Config Triage'}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">{l(bossPackage.scenario.title)}</p>
            </div>
            <div className="surface-inset rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono text-sky-600 dark:text-cyan-400">
                <Terminal className="w-4 h-4" />
                <span>STAGE 2 · 20 PKT.</span>
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {language === 'de' ? '2× Live-CLI-Hotfix' : '2× Live CLI Hotfixes'}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Linux Bash / PowerShell / Cisco IOS ohne Vorlagen' : 'Linux Bash / PowerShell / Cisco IOS from memory'}
              </p>
            </div>
            <div className="surface-inset rounded-xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                <ShieldAlert className="w-4 h-4" />
                <span>STAGE 3 · 30 PKT.</span>
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {language === 'de' ? '3× AP2 Post-Mortem' : '3× AP2 Post-Mortem'}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Architektur, Sicherheit & Wirtschaftlichkeit' : 'Architecture, security & economics'}
              </p>
            </div>
          </div>

          {priorClear && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-mono text-emerald-800 dark:text-emerald-200 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                {language === 'de'
                  ? `Wochen-Boss ${weekKey} bereits abgeschlossen! Bestwert: ${priorClear.scorePct} %`
                  : `Weekly Boss ${weekKey} already cleared! Best score: ${priorClear.scorePct}%`}
              </span>
              <span className="tabular-nums">{priorClear.completedAt}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleStart}
            className="btn-accent px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <Flame className="w-4 h-4" />
            <span>{language === 'de' ? 'Einsatz jetzt starten' : 'Launch Boss Sprint'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* STAGE 1: TROUBLESHOOTING */}
      {phase === 'stage1' && (
        <section className="surface-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
            <span className="text-amber-600 dark:text-amber-400">STAGE 1 / 3 · LOG-TRIAGE (20 PKT.)</span>
            <span>{bossPackage.scenario.moduleId}</span>
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">{l(bossPackage.scenario.title)}</h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{l(bossPackage.scenario.ticket)}</p>

          <div className="rounded-xl border border-slate-800 bg-[#070b11] divide-y divide-slate-900 font-mono text-xs sm:text-sm">
            {bossPackage.scenario.lines.map((line, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setSelectedLine(idx);
                }}
                className={`w-full text-left px-3 py-2.5 flex items-start gap-3 cursor-pointer ${
                  selectedLine === idx
                    ? 'bg-[var(--accent-primary)]/15 text-slate-50 border-l-2 border-[var(--accent-primary)]'
                    : 'text-slate-300 hover:bg-white/[0.04]'
                }`}
              >
                <span className="w-5 text-right text-slate-500 tabular-nums shrink-0">{idx + 1}</span>
                <span className="whitespace-pre-wrap break-all">{line}</span>
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <div className="text-xs font-mono text-slate-600 dark:text-slate-400">
              {language === 'de' ? 'BEHEBUNGS-MASSNAHME WÄHLEN:' : 'SELECT REMEDIATION:'}
            </div>
            {bossPackage.scenario.fixOptions.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setSelectedFix(idx);
                }}
                className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm cursor-pointer ${
                  selectedFix === idx
                    ? 'border-[var(--accent-primary)] bg-slate-200/60 dark:bg-white/[0.06] text-slate-900 dark:text-slate-50'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <span className="font-mono text-slate-600 dark:text-slate-400 mr-2">{String.fromCharCode(65 + idx)}.</span>
                {l(opt)}
              </button>
            ))}
          </div>

          <button
            type="button"
            disabled={selectedLine === null || selectedFix === null}
            onClick={handleCompleteStage1}
            className="btn-accent px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-40 cursor-pointer"
          >
            <span>{language === 'de' ? 'Triage abschließen → Stage 2 (CLI)' : 'Lock Triage → Stage 2 (CLI)'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* STAGE 2: CLI HOTFIX */}
      {phase === 'stage2' && (
        <section className="surface-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
            <span className="text-sky-600 dark:text-cyan-400">
              STAGE 2 / 3 · CLI HOTFIX ({cliIdx + 1}/{bossPackage.cliDrills.length})
            </span>
            <span>{currentCli.env.toUpperCase()}</span>
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">{l(currentCli.title)}</h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{l(currentCli.task)}</p>

          <form
            onSubmit={handleRunCli}
            className="rounded-xl border border-slate-800 bg-[#070b11] p-3 flex items-center gap-2 font-mono text-xs sm:text-sm"
          >
            <span className="text-emerald-400 shrink-0 hidden sm:inline">{currentCli.promptPrefix}</span>
            <input
              type="text"
              value={cliInput}
              onChange={(e) => setCliInput(e.target.value)}
              placeholder={language === 'de' ? 'Hotfix-Befehl eingeben...' : 'Type hotfix command...'}
              autoComplete="off"
              spellCheck={false}
              className="flex-1 bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none"
            />
            <button
              type="submit"
              className="btn-accent px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              {language === 'de' ? 'Prüfen' : 'Run'}
            </button>
          </form>

          {cliEval && (
            <div
              className={`rounded-xl border p-4 space-y-2 ${
                cliEval.passed
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-rose-500/40 bg-rose-500/10'
              }`}
            >
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                {cliEval.passed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                )}
                <span>{l(cliEval.feedback)}</span>
              </div>
              {cliEval.simulatedOutput && (
                <pre className="text-xs font-mono text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                  {cliEval.simulatedOutput}
                </pre>
              )}
            </div>
          )}

          {cliHintUsed && (
            <div className="surface-inset rounded-xl p-3.5 text-xs text-amber-800 dark:text-amber-200">
              {l(currentCli.hint)}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            {!cliHintUsed && !cliEval?.passed && (
              <button
                type="button"
                onClick={() => setCliHintUsed(true)}
                className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                {language === 'de' ? 'Hinweis (-3 Pkt.)' : 'Hint (-3 pts)'}
              </button>
            )}
            {cliEval?.passed ? (
              <button
                type="button"
                onClick={() => handleAdvanceCli(false)}
                className="btn-accent px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>
                  {cliIdx + 1 < bossPackage.cliDrills.length
                    ? language === 'de' ? 'Nächster CLI-Hotfix' : 'Next CLI Hotfix'
                    : language === 'de' ? 'Weiter zu Stage 3 (Post-Mortem)' : 'Proceed to Stage 3'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleAdvanceCli(true)}
                className="btn-secondary px-4 py-2 rounded-xl text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
              >
                {language === 'de' ? 'Überspringen (0 Pkt.)' : 'Skip (0 pts)'}
              </button>
            )}
          </div>
        </section>
      )}

      {/* STAGE 3: POST-MORTEM QUESTIONS */}
      {phase === 'stage3' && (
        <section className="surface-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-slate-400">
            <span className="text-emerald-600 dark:text-emerald-400">
              STAGE 3 / 3 · POST-MORTEM ({qIdx + 1}/{bossPackage.questions.length})
            </span>
            <span>{currentQ.moduleId} · {currentQ.examPart}</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
            {l(currentQ.prompt)}
          </h2>

          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const isSelected = qSelected === idx;
              const isCorrect = currentQ.correctIndices.includes(idx);
              let cls = 'border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/50 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700';
              if (qRevealed) {
                if (isCorrect) cls = 'border-emerald-500/60 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100';
                else if (isSelected) cls = 'border-rose-500/60 bg-rose-500/10 text-rose-900 dark:text-rose-100';
                else cls = 'border-slate-200/70 dark:border-slate-800/50 bg-slate-100/60 dark:bg-slate-950/30 text-slate-500';
              } else if (isSelected) {
                cls = 'border-[var(--accent-primary)] bg-slate-200/60 dark:bg-white/[0.06] text-slate-900 dark:text-slate-50';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={qRevealed}
                  onClick={() => {
                    audioEngine.playClick();
                    setQSelected(idx);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span className="font-mono text-slate-600 dark:text-slate-400 mr-2">{String.fromCharCode(65 + idx)}.</span>
                  {l(opt)}
                </button>
              );
            })}
          </div>

          {qRevealed && (
            <div className="surface-inset rounded-xl p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {l(currentQ.explanation)}
            </div>
          )}

          {!qRevealed ? (
            <button
              type="button"
              disabled={qSelected === null}
              onClick={handleSubmitQ}
              className="btn-accent px-5 py-2.5 rounded-xl text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              {language === 'de' ? 'Antwort einloggen' : 'Lock Answer'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextQ}
              className="btn-accent px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>
                {qIdx + 1 < bossPackage.questions.length
                  ? language === 'de' ? 'Nächste Frage' : 'Next Question'
                  : language === 'de' ? 'Einsatz abschließen & auswerten' : 'Finish Boss Sprint'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </section>
      )}

      {/* SUMMARY */}
      {phase === 'summary' && finalResult && (
        <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono">
                {finalResult.passed ? (
                  <Trophy className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                )}
                <span className={finalResult.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                  {finalResult.passed
                    ? language === 'de' ? 'WOCHEN-BOSS BESIEGT!' : 'WEEKLY BOSS CLEARED!'
                    : language === 'de' ? 'UNTER 60 % — NOCHMAL ANGREIFEN' : 'BELOW 60% — RETRY RECOMMENDED'}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {finalResult.scorePct} % ({stage1Points + cliPoints + qPoints} / 70 Pkt.)
              </h2>
            </div>

            <div className="text-right font-mono text-sm">
              <div className="text-emerald-600 dark:text-emerald-400 font-bold">+{finalResult.xpEarned} XP</div>
              {/* Coins (TC) paused for now:
              <div className="text-amber-600 dark:text-amber-400 font-bold">+{finalResult.creditsEarned} TC</div>
              */}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="surface-inset rounded-xl p-4">
              <div className="text-slate-600 dark:text-slate-400">STAGE 1 · TRIAGE</div>
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">{stage1Points} / 20</div>
            </div>
            <div className="surface-inset rounded-xl p-4">
              <div className="text-slate-600 dark:text-slate-400">STAGE 2 · CLI HOTFIX</div>
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">{cliPoints} / 20</div>
            </div>
            <div className="surface-inset rounded-xl p-4">
              <div className="text-slate-600 dark:text-slate-400">STAGE 3 · POST-MORTEM</div>
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">{qPoints} / 30</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleStart}
              className="btn-accent px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {language === 'de' ? 'Erneut antreten' : 'Retry Sprint'}
            </button>
            <button
              type="button"
              onClick={() => setActiveView('dashboard')}
              className="btn-secondary px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
            >
              {language === 'de' ? 'Zur Übersicht' : 'Back to Dashboard'}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
