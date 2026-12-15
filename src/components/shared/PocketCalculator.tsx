import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Check, Copy, Delete, History, Trash2, X } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { audioEngine } from '../../engine/audioEngine';
import { evaluateMathExpression } from '../../engine/mathEval';
import { EASE_SMOOTH } from '../../config/motion';

interface CalcHistoryEntry {
  id: number;
  expr: string;
  result: string;
}

function formatCalcResult(val: number): string {
  if (Math.abs(val) >= 1e12) return val.toExponential(4);
  return String(val);
}

function formatCalcDisplay(val: number, language: 'de' | 'en'): string {
  const raw = formatCalcResult(val);
  return language === 'de' ? raw.replace('.', ',') : raw;
}

interface PocketCalculatorProps {
  onClose?: () => void;
  className?: string;
}

export function PocketCalculator({ onClose, className = '' }: PocketCalculatorProps) {
  const { language } = useTranslation();
  const [expr, setExpr] = useState('');
  const [lastFormula, setLastFormula] = useState<string>('');
  const [lastAnswer, setLastAnswer] = useState<string>('');
  const [historyEntries, setHistoryEntries] = useState<CalcHistoryEntry[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  const pushHistory = (formula: string, formattedResult: string) => {
    setLastFormula(`${formula} =`);
    setLastAnswer(formattedResult);
    setHistoryEntries((prev) => [
      { id: Date.now() + Math.floor(Math.random() * 1000), expr: formula, result: formattedResult },
      ...prev.slice(0, 11),
    ]);
  };

  const append = (token: string) => {
    audioEngine.playClick();
    setError(false);
    setExpr((prev) => (prev.length < 96 ? prev + token : prev));
  };

  const clear = () => {
    audioEngine.playClick();
    setExpr('');
    setLastFormula('');
    setError(false);
  };

  const backspace = () => {
    audioEngine.playClick();
    setError(false);
    setExpr((prev) => prev.slice(0, -1));
  };

  const evaluate = () => {
    if (!expr.trim()) return;
    const res = evaluateMathExpression(expr);
    if (res === null) {
      audioEngine.playWrong();
      setError(true);
      return;
    }
    audioEngine.playClick();
    setError(false);
    const out = formatCalcDisplay(res, language);
    pushHistory(expr.trim(), out);
    setExpr(out);
  };

  const applyImmediateFormula = (labelSuffix: string, compute: (current: number) => number | null, fallbackToken: string) => {
    audioEngine.playClick();
    setError(false);
    const trimmed = expr.trim();
    if (!trimmed) {
      if (fallbackToken) setExpr(fallbackToken);
      return;
    }
    const current = evaluateMathExpression(trimmed);
    if (current === null) {
      if (fallbackToken) {
        setExpr((prev) => (prev.length < 90 ? prev + fallbackToken : prev));
      } else {
        audioEngine.playWrong();
        setError(true);
      }
      return;
    }
    const nextVal = compute(current);
    if (nextVal === null || !Number.isFinite(nextVal)) {
      audioEngine.playWrong();
      setError(true);
      return;
    }
    const rounded = Math.round(nextVal * 1_000_000) / 1_000_000;
    const out = formatCalcDisplay(Object.is(rounded, -0) ? 0 : rounded, language);
    pushHistory(`${trimmed}${labelSuffix}`, out);
    setExpr(out);
  };

  const applyPow2 = () => {
    audioEngine.playClick();
    setError(false);
    if (!expr.trim()) {
      setExpr('2^');
      return;
    }
    const current = evaluateMathExpression(expr);
    if (current !== null && Number.isInteger(current) && current >= 0 && current <= 32) {
      const val = Math.pow(2, current);
      const out = formatCalcDisplay(val, language);
      pushHistory(`2^${current}`, out);
      setExpr(out);
    } else {
      setExpr((prev) => `${prev}2^`);
    }
  };

  const applySquare = () => {
    applyImmediateFormula('²', (v) => v * v, '²');
  };

  const applySqrt = () => {
    audioEngine.playClick();
    setError(false);
    const trimmed = expr.trim();
    if (!trimmed) {
      setExpr('√(');
      return;
    }
    const current = evaluateMathExpression(trimmed);
    if (current !== null) {
      if (current < 0) {
        audioEngine.playWrong();
        setError(true);
        return;
      }
      const rounded = Math.round(Math.sqrt(current) * 1_000_000) / 1_000_000;
      const out = formatCalcDisplay(rounded, language);
      pushHistory(`√(${trimmed})`, out);
      setExpr(out);
    } else {
      setExpr((prev) => (prev.length < 90 ? `${prev}√(` : prev));
    }
  };

  const applyToggleSign = () => {
    audioEngine.playClick();
    setError(false);
    const trimmed = expr.trim();
    if (!trimmed) {
      setExpr('-');
      return;
    }
    const current = evaluateMathExpression(trimmed);
    if (current !== null) {
      const negated = Object.is(-current, -0) ? 0 : -current;
      setExpr(formatCalcDisplay(negated, language));
      return;
    }
    if (trimmed.startsWith('-')) {
      setExpr(trimmed.slice(1));
    } else {
      setExpr(`-${trimmed}`);
    }
  };

  const insertAnswer = (val: string) => {
    if (!val) return;
    audioEngine.playClick();
    setError(false);
    setExpr((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return val;
      if (/[+\-−×÷*/^(]$/.test(trimmed)) {
        return `${prev}${val}`;
      }
      return val;
    });
  };

  const copyCurrent = () => {
    const target = expr.trim() || lastAnswer;
    if (!target) return;
    audioEngine.playClick();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(target).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const decimalChar = language === 'de' ? ',' : '.';

  const keys: Array<{
    label: string;
    action: () => void;
    tone?: 'default' | 'op' | 'accent' | 'special';
    span?: number;
    testId?: string;
    title?: string;
  }> = [
    { label: 'C', action: clear, tone: 'special', testId: 'calc-key-clear' },
    { label: '(', action: () => append('('), tone: 'special' },
    { label: ')', action: () => append(')'), tone: 'special' },
    {
      label: 'Ans',
      action: () => insertAnswer(lastAnswer),
      tone: 'special',
      title: language === 'de' ? 'Letztes Ergebnis einfügen' : 'Insert last result',
    },

    {
      label: '±',
      action: applyToggleSign,
      tone: 'special',
      testId: 'calc-key-sign',
      title: language === 'de' ? 'Vorzeichen wechseln' : 'Toggle sign',
    },
    {
      label: 'x²',
      action: applySquare,
      tone: 'special',
      testId: 'calc-key-sq',
      title: language === 'de' ? 'Quadrieren' : 'Square',
    },
    {
      label: '√',
      action: applySqrt,
      tone: 'special',
      testId: 'calc-key-sqrt',
      title: language === 'de' ? 'Quadratwurzel' : 'Square root',
    },
    { label: '÷', action: () => append('÷'), tone: 'op' },

    { label: '7', action: () => append('7') },
    { label: '8', action: () => append('8') },
    { label: '9', action: () => append('9') },
    { label: '×', action: () => append('×'), tone: 'op' },

    { label: '4', action: () => append('4') },
    { label: '5', action: () => append('5') },
    { label: '6', action: () => append('6') },
    { label: '−', action: () => append('-'), tone: 'op' },

    { label: '1', action: () => append('1') },
    { label: '2', action: () => append('2') },
    { label: '3', action: () => append('3') },
    { label: '+', action: () => append('+'), tone: 'op' },

    { label: '0', action: () => append('0'), span: 2 },
    { label: decimalChar, action: () => append(decimalChar) },
    { label: '=', action: evaluate, tone: 'accent', testId: 'calc-key-equals' },
  ];

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (e.key === 'Enter' || e.key === '=') {
      e.preventDefault();
      evaluate();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      clear();
    }
  };

  return (
    <motion.div
      data-testid="pocket-calculator"
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.98 }}
      transition={{ duration: 0.2, ease: EASE_SMOOTH }}
      className={`surface-card rounded-2xl p-4 w-full max-w-xs ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Calculator className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 tracking-wide truncate">
            {language === 'de' ? 'FISI-Taschenrechner' : 'FISI Pocket Calculator'}
          </span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setShowHistory((v) => !v);
            }}
            data-testid="calc-history-toggle"
            title={language === 'de' ? 'Rechenverlauf ein-/ausblenden' : 'Toggle history'}
            className={`px-1.5 py-1 rounded-lg inline-flex items-center gap-1 text-[11px] font-mono transition-colors cursor-pointer ${
              showHistory
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06]'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            {historyEntries.length > 0 && (
              <span className="tabular-nums">{historyEntries.length}</span>
            )}
          </button>
          <button
            type="button"
            onClick={copyCurrent}
            title={language === 'de' ? 'Ergebnis kopieren' : 'Copy result'}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={backspace}
            title="Backspace"
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <Delete className="w-3.5 h-3.5" />
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close calculator"
              className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Clickable History Tape */}
      {showHistory && (
        <div
          data-testid="calc-history-panel"
          className="surface-inset rounded-xl p-2 mb-2.5 border border-[var(--border-hairline)] space-y-1.5"
        >
          <div className="flex items-center justify-between px-1 text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>{language === 'de' ? 'Verlauf (Klick übernimmt)' : 'History (click to reuse)'}</span>
            {historyEntries.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setHistoryEntries([]);
                }}
                className="inline-flex items-center gap-0.5 text-rose-500 hover:underline cursor-pointer normal-case"
              >
                <Trash2 className="w-2.5 h-2.5" />
                <span>{language === 'de' ? 'Leeren' : 'Clear'}</span>
              </button>
            )}
          </div>
          {historyEntries.length === 0 ? (
            <div className="px-1 py-2 text-[11px] text-slate-400 dark:text-slate-500 text-center">
              {language === 'de' ? 'Noch keine Rechnungen gespeichert.' : 'No calculations yet.'}
            </div>
          ) : (
            <div className="max-h-28 overflow-y-auto space-y-1 pr-0.5">
              {historyEntries.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => insertAnswer(entry.result)}
                  className="w-full px-2 py-1 rounded-lg text-right font-mono text-[11px] hover:bg-slate-200/70 dark:hover:bg-white/[0.07] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="text-slate-500 dark:text-slate-400 truncate">
                    {entry.expr} =
                  </span>
                  <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
                    {entry.result}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Display */}
      <div
        className={`surface-inset rounded-xl px-3.5 py-2.5 mb-2.5 border transition-colors ${
          error ? 'border-rose-500/60' : 'border-[var(--border-hairline)]'
        }`}
      >
        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 min-h-[16px] text-right truncate">
          {error
            ? language === 'de'
              ? 'Ungültiger Ausdruck'
              : 'Invalid expression'
            : lastFormula || '200+19% · 1000-15% · √144 · 2^8'}
        </div>
        <input
          type="text"
          value={expr}
          onChange={(e) => {
            setError(false);
            setExpr(e.target.value);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder="0"
          data-testid="calc-display"
          className="w-full bg-transparent text-right text-xl font-mono font-bold text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none placeholder:text-slate-400 dark:placeholder:text-slate-600"
        />
      </div>

      {/* Commercial / VAT / Percentage Helper Row */}
      <div className="grid grid-cols-4 gap-1.5 mb-1.5">
        <button
          type="button"
          data-testid="calc-key-percent"
          onClick={() => append('%')}
          title={
            language === 'de'
              ? 'Prozent (z. B. 200+19%, 1000-15%, 250×20%)'
              : 'Percent (e.g. 200+19%, 1000-15%, 250×20%)'
          }
          className="py-1.5 rounded-lg text-[11px] font-mono font-bold bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-border)] hover:brightness-95 dark:hover:brightness-110 transition-all active:scale-95 cursor-pointer"
        >
          %
        </button>
        <button
          type="button"
          data-testid="calc-key-vat-add"
          onClick={() =>
            applyImmediateFormula(' + 19%', (v) => v * 1.19, '+19%')
          }
          title={language === 'de' ? '+19 % MwSt. (Netto → Brutto)' : '+19% VAT (Net → Gross)'}
          className="py-1.5 rounded-lg text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 bg-slate-100/80 dark:bg-white/[0.04] hover:bg-slate-200/80 dark:hover:bg-white/[0.08] border border-[var(--border-hairline)] transition-all active:scale-95 cursor-pointer"
        >
          +19%
        </button>
        <button
          type="button"
          data-testid="calc-key-vat-sub"
          onClick={() =>
            applyImmediateFormula(' - 19%', (v) => v * 0.81, '-19%')
          }
          title={language === 'de' ? '−19 % Rabatt abziehen' : 'Subtract 19% discount'}
          className="py-1.5 rounded-lg text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 bg-slate-100/80 dark:bg-white/[0.04] hover:bg-slate-200/80 dark:hover:bg-white/[0.08] border border-[var(--border-hairline)] transition-all active:scale-95 cursor-pointer"
        >
          −19%
        </button>
        <button
          type="button"
          data-testid="calc-key-net-from-gross"
          onClick={() =>
            applyImmediateFormula(' ÷ 1,19', (v) => v / 1.19, '÷1,19')
          }
          title={
            language === 'de'
              ? 'Netto aus Brutto (÷ 1,19 · 19 % MwSt. herausrechnen)'
              : 'Net from Gross (÷ 1.19 · strip 19% VAT)'
          }
          className="py-1.5 rounded-lg text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 bg-slate-100/80 dark:bg-white/[0.04] hover:bg-slate-200/80 dark:hover:bg-white/[0.08] border border-[var(--border-hairline)] transition-all active:scale-95 cursor-pointer"
        >
          ÷1,19
        </button>
      </div>

      {/* Quick IT Helper Row */}
      <div className="grid grid-cols-4 gap-1.5 mb-2">
        <button
          type="button"
          onClick={applyPow2}
          className="py-1.5 rounded-lg text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 bg-slate-100/80 dark:bg-white/[0.04] hover:bg-slate-200/80 dark:hover:bg-white/[0.08] border border-[var(--border-hairline)] transition-all active:scale-95 cursor-pointer"
        >
          2^x
        </button>
        {[
          { label: '×1024', token: '×1024' },
          { label: '÷1024', token: '÷1024' },
          { label: '÷8', token: '÷8' },
        ].map((helper) => (
          <button
            key={helper.label}
            type="button"
            onClick={() => append(helper.token)}
            className="py-1.5 rounded-lg text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 bg-slate-100/80 dark:bg-white/[0.04] hover:bg-slate-200/80 dark:hover:bg-white/[0.08] border border-[var(--border-hairline)] transition-all active:scale-95 cursor-pointer"
          >
            {helper.label}
          </button>
        ))}
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 gap-1.5">
        {keys.map((k) => {
          const style =
            k.tone === 'accent'
              ? 'btn-accent'
              : k.tone === 'op'
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-[var(--accent-border)] hover:brightness-95 dark:hover:brightness-110'
                : k.tone === 'special'
                  ? 'bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 border border-[var(--border-hairline)] hover:bg-slate-200/80 dark:hover:bg-white/[0.1] hover:text-slate-900 dark:hover:text-white'
                  : 'surface-inset text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.08]';
          return (
            <button
              key={k.label}
              type="button"
              data-testid={k.testId}
              title={k.title}
              onClick={k.action}
              className={`h-9 rounded-lg font-mono text-sm font-semibold transition-all active:scale-95 cursor-pointer ${
                k.span === 2 ? 'col-span-2' : ''
              } ${style}`}
            >
              {k.label}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
