import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  Check,
  Copy,
  Delete,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { evaluateMathExpression } from '../../engine/mathEval';
import { audioEngine } from '../../engine/audioEngine';
import { SPRING_TACTILE } from '../../config/motion';
import { StudyBuddyMascot, type BuddyMood } from '../shared/StudyBuddyMascot';

export type StudioSurfaceMode = 'practice' | 'sandbox';
export type StudioScaffoldMode = 'learn' | 'exam';

export const ROUND_LENGTH = 5;

interface StudioHeaderProps {
  title: string;
  subtitle: string;
  language: 'de' | 'en';
  backLabel: string;
  onBack: () => void;
  surfaceMode: StudioSurfaceMode;
  onSurfaceModeChange: (mode: StudioSurfaceMode) => void;
  scaffoldMode: StudioScaffoldMode;
  onScaffoldModeChange: (mode: StudioScaffoldMode) => void;
  sandboxLabel: { de: string; en: string };
  roundCompleted: number; // 0..ROUND_LENGTH
  roundTotal?: number;
  streak: number;
  mascotMood: BuddyMood;
  mascotMessage?: string;
}

export function StudioHeader({
  title,
  subtitle,
  language,
  backLabel,
  onBack,
  surfaceMode,
  onSurfaceModeChange,
  scaffoldMode,
  onScaffoldModeChange,
  sandboxLabel,
  roundCompleted,
  roundTotal = ROUND_LENGTH,
  streak,
  mascotMood,
  mascotMessage,
}: StudioHeaderProps) {
  const progressPct = Math.min(100, Math.round((roundCompleted / roundTotal) * 100));

  return (
    <div className="space-y-4">
      {/* Top row: Back + Mode Switches */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            onBack();
          }}
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {backLabel}
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {/* Practice <-> Sandbox */}
          <div className="segmented-rail inline-flex items-center gap-1 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onSurfaceModeChange('practice');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                surfaceMode === 'practice'
                  ? 'segmented-btn-active'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{language === 'de' ? 'Training' : 'Practice'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onSurfaceModeChange('sandbox');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                surfaceMode === 'sandbox'
                  ? 'segmented-btn-active'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>{language === 'de' ? sandboxLabel.de : sandboxLabel.en}</span>
            </button>
          </div>

          {/* Learn <-> Exam Mode (only in Practice mode) */}
          {surfaceMode === 'practice' && (
            <div className="segmented-rail inline-flex items-center gap-1 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onScaffoldModeChange('learn');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                  scaffoldMode === 'learn'
                    ? 'segmented-btn-active'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{language === 'de' ? 'Lern-Modus' : 'Learn Mode'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onScaffoldModeChange('exam');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                  scaffoldMode === 'exam'
                    ? 'segmented-btn-active'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{language === 'de' ? 'Prüfungs-Modus' : 'Exam Mode'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Studio Title + 5-Step Progress Strip */}
      <div className="surface-card rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <StudyBuddyMascot mood={mascotMood} size={46} className="shrink-0" />
          <div className="min-w-0">
            <h1 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight truncate">
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 truncate">
              {mascotMessage || subtitle}
            </p>
          </div>
        </div>

        {surfaceMode === 'practice' && (
          <div className="flex flex-col sm:items-end gap-1.5 shrink-0 min-w-[200px]">
            <div className="flex items-center justify-between sm:justify-end gap-3 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
              <span>
                {language === 'de' ? 'Runde' : 'Round'}{' '}
                <strong className="text-slate-900 dark:text-slate-100">
                  {Math.min(roundCompleted, roundTotal)}/{roundTotal}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {language === 'de' ? 'Serie' : 'Streak'}{' '}
                <strong className="text-amber-600 dark:text-amber-400">{streak}</strong>
              </span>
            </div>

            <div className="w-full sm:w-52 h-2.5 rounded-full bg-slate-200/80 dark:bg-white/[0.08] overflow-hidden p-0.5">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: 'var(--accent-primary)' }}
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={SPRING_TACTILE}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface StudioRoundSummaryProps {
  title: string;
  language: 'de' | 'en';
  solvedFirstTry: number;
  solvedTotal: number;
  roundTotal: number;
  xpEarned: number;
  bestStreak: number;
  scaffoldMode: StudioScaffoldMode;
  backLabel: string;
  onBack: () => void;
  onNextRound: () => void;
  onSwitchToExam?: () => void;
  highlightNote?: string;
}

export function StudioRoundSummary({
  title,
  language,
  solvedFirstTry,
  solvedTotal,
  roundTotal,
  xpEarned,
  bestStreak,
  scaffoldMode,
  backLabel,
  onBack,
  onNextRound,
  onSwitchToExam,
  highlightNote,
}: StudioRoundSummaryProps) {
  const accuracyPct = roundTotal > 0 ? Math.round((solvedTotal / roundTotal) * 100) : 0;
  const mood: BuddyMood = accuracyPct >= 80 ? 'celebrate' : accuracyPct >= 60 ? 'proud' : 'happy';

  const encouragement =
    accuracyPct >= 80
      ? language === 'de'
        ? 'Richtig stark! Die Muster sitzen schon richtig sicher.'
        : 'Awesome work! Those patterns are really clicking.'
      : accuracyPct >= 60
        ? language === 'de'
          ? 'Guter Fortschritt! Jeder eigene Korrekturschritt verankert das Wissen nachhaltig.'
          : 'Great progress! Every correction step strengthens long-term retention.'
        : language === 'de'
          ? 'Starker Einsatz! Nutze gern den Lern-Modus oder den Sandkasten, um das Prinzip visuell zu festigen.'
          : 'Great effort! Try Learn Mode or the Sandbox to build intuition visually.';

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <button
        type="button"
        onClick={() => {
          audioEngine.playClick();
          onBack();
        }}
        className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        {backLabel}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="surface-card p-6 sm:p-8 rounded-3xl space-y-6"
      >
        <div className="flex items-center gap-4">
          <StudyBuddyMascot size={68} mood={mood} className="shrink-0" />
          <div className="space-y-1">
            <div
              className="text-xs font-semibold"
              style={{ color: 'var(--accent-primary)' }}
            >
              {title} · {scaffoldMode === 'exam' ? (language === 'de' ? 'Prüfungs-Modus' : 'Exam Mode') : (language === 'de' ? 'Lern-Modus' : 'Learn Mode')}
            </div>
            <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50">
              {language === 'de' ? '5er-Runde abgeschlossen!' : '5-Task Round Complete!'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {encouragement}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-slate-200/80 dark:border-white/[0.08]">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Gelöst' : 'Solved'}
            </div>
            <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums mt-1">
              {solvedTotal}/{roundTotal}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Direkt richtig' : 'First Try'}
            </div>
            <div className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums mt-1">
              {solvedFirstTry}/{roundTotal}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Beste Serie' : 'Best Streak'}
            </div>
            <div className="font-display text-2xl font-extrabold text-amber-600 dark:text-amber-400 tabular-nums mt-1">
              {bestStreak}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Verdiente XP' : 'XP Earned'}
            </div>
            <div
              className="font-display text-2xl font-extrabold tabular-nums mt-1"
              style={{ color: 'var(--accent-primary)' }}
            >
              +{xpEarned} XP
            </div>
          </div>
        </div>

        {highlightNote && (
          <div className="surface-inset rounded-2xl p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>{highlightNote}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onBack();
            }}
            className="btn-secondary px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
          >
            {backLabel}
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {scaffoldMode === 'learn' && accuracyPct >= 80 && onSwitchToExam && (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onSwitchToExam();
                }}
                className="btn-secondary px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{language === 'de' ? 'Im Prüfungs-Modus testen' : 'Try Exam Mode'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                onNextRound();
              }}
              className="btn-accent px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{language === 'de' ? 'Weitere 5 Aufgaben' : 'Next 5 Tasks'}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface HintStep {
  title: string;
  body: string;
}

interface HintLadderCardProps {
  language: 'de' | 'en';
  steps: HintStep[];
  revealedLevel: number; // 0..steps.length
  onRevealNext: () => void;
  onClose?: () => void;
}

export function HintLadderCard({
  language,
  steps,
  revealedLevel,
  onRevealNext,
  onClose,
}: HintLadderCardProps) {
  if (revealedLevel <= 0) return null;
  const visible = steps.slice(0, revealedLevel);
  const hasMore = revealedLevel < steps.length;

  return (
    <div className="surface-inset rounded-2xl p-4 sm:p-5 space-y-3 border border-amber-500/25">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
          <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
          <span>
            {language === 'de'
              ? `Tipp-Leiter (${revealedLevel}/${steps.length})`
              : `Hint Ladder (${revealedLevel}/${steps.length})`}
          </span>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'de' ? 'Tipps schließen' : 'Close hints'}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="space-y-2.5">
        {visible.map((step, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white/70 dark:bg-slate-900/45 border border-slate-200/70 dark:border-white/[0.06] px-3.5 py-2.5 space-y-0.5"
          >
            <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
              {language === 'de' ? `Stufe ${idx + 1}` : `Step ${idx + 1}`} · {step.title}
            </div>
            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-mono leading-relaxed">
              {step.body}
            </div>
          </div>
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            onRevealNext();
          }}
          className="text-xs font-semibold hover:underline cursor-pointer"
          style={{ color: 'var(--accent-primary)' }}
        >
          {language === 'de'
            ? `Nächste Tipp-Stufe aufdecken (${revealedLevel + 1}/${steps.length}) →`
            : `Reveal next hint step (${revealedLevel + 1}/${steps.length}) →`}
        </button>
      )}
    </div>
  );
}

interface MiniCalculatorDrawerProps {
  language: 'de' | 'en';
  quickPresets?: Array<{ label: string; expr: string }>;
  onClose?: () => void;
}

export function MiniCalculatorDrawer({
  language,
  quickPresets = [],
  onClose,
}: MiniCalculatorDrawerProps) {
  const [expr, setExpr] = useState('');
  const [history, setHistory] = useState<Array<{ expr: string; result: string }>>([]);
  const [copied, setCopied] = useState(false);

  const liveValue = expr.trim() ? evaluateMathExpression(expr) : null;

  const formatNum = (n: number) => {
    if (Number.isInteger(n)) return String(n);
    return Number(n.toFixed(4)).toString();
  };

  const appendToken = (token: string) => {
    audioEngine.playClick();
    setExpr((prev) => prev + token);
  };

  const commitEval = () => {
    if (liveValue === null) return;
    audioEngine.playClick();
    const formatted = formatNum(liveValue);
    setHistory((prev) => [{ expr: expr.trim(), result: formatted }, ...prev].slice(0, 3));
    setExpr(formatted);
  };

  const handleCopy = () => {
    if (liveValue === null) return;
    const text = formatNum(liveValue);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    audioEngine.playClick();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const padKeys = [
    '7', '8', '9', '÷',
    '4', '5', '6', '×',
    '1', '2', '3', '-',
    '0', '.', '^', '+',
  ];

  return (
    <div className="surface-inset rounded-2xl p-4 space-y-3 border border-slate-200/80 dark:border-white/[0.08]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
          <Calculator className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          <span>{language === 'de' ? 'FISI Mini-Taschenrechner' : 'FISI Mini Calculator'}</span>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={language === 'de' ? 'Rechner schließen' : 'Close calculator'}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Quick Formula Chips */}
      {quickPresets.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {quickPresets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setExpr(p.expr);
              }}
              className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:border-[color:var(--accent-border)] transition-colors cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {/* Expression Input + Live Result */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <input
          type="text"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              commitEval();
            }
          }}
          placeholder={language === 'de' ? 'z. B. 2^6 - 2 oder (600*0.8)/400*60' : 'e.g. 2^6 - 2 or (600*0.8)/400*60'}
          className="flex-1 px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-950/60 border border-slate-200/80 dark:border-white/[0.08] font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/60"
        />

        <div className="flex items-center gap-1.5">
          <div className="min-w-[92px] px-3 py-2 rounded-xl bg-white/70 dark:bg-slate-900/50 border border-slate-200/70 dark:border-white/[0.06] font-mono text-sm font-bold text-right tabular-nums text-slate-900 dark:text-slate-100">
            {liveValue !== null ? `= ${formatNum(liveValue)}` : '—'}
          </div>
          {liveValue !== null && (
            <button
              type="button"
              onClick={handleCopy}
              title={language === 'de' ? 'Ergebnis kopieren' : 'Copy result'}
              className="p-2 rounded-xl btn-secondary cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Compact Tactile Keypad + History */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3 items-start">
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
          {padKeys.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => appendToken(k)}
              className="py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/[0.08] font-mono text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-[color:var(--accent-border)] cursor-pointer"
            >
              {k}
            </button>
          ))}
          <button
            type="button"
            onClick={() => appendToken('(')}
            className="py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/[0.08] font-mono text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            (
          </button>
          <button
            type="button"
            onClick={() => appendToken(')')}
            className="py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/[0.08] font-mono text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            )
          </button>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setExpr((prev) => prev.slice(0, -1));
            }}
            aria-label="Backspace"
            className="py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/[0.08] flex items-center justify-center text-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <Delete className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setExpr('');
            }}
            className="py-1.5 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/[0.08] font-mono text-xs font-bold text-rose-600 dark:text-rose-400 cursor-pointer"
          >
            C
          </button>
          <button
            type="button"
            onClick={commitEval}
            className="col-span-2 py-1.5 rounded-lg btn-accent font-mono text-xs font-bold cursor-pointer"
          >
            =
          </button>
        </div>

        {history.length > 0 && (
          <div className="md:w-44 space-y-1 text-[11px] font-mono text-slate-600 dark:text-slate-400">
            <div className="font-sans font-semibold text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Verlauf' : 'History'}
            </div>
            {history.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setExpr(item.result)}
                className="w-full text-left truncate px-2 py-1 rounded-lg hover:bg-white/70 dark:hover:bg-slate-900/60 cursor-pointer tabular-nums"
              >
                {item.expr} = <strong className="text-slate-900 dark:text-slate-100">{item.result}</strong>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
