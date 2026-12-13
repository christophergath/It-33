import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Delete, X } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';
import { audioEngine } from '../../engine/audioEngine';
import { evaluateMathExpression } from '../../engine/mathEval';
import { EASE_SMOOTH } from '../../config/motion';

function formatCalcResult(val: number): string {
  if (Math.abs(val) >= 1e12) return val.toExponential(4);
  return String(val);
}

interface PocketCalculatorProps {
  onClose?: () => void;
  className?: string;
}

export function PocketCalculator({ onClose, className = '' }: PocketCalculatorProps) {
  const { language } = useTranslation();
  const [expr, setExpr] = useState('');
  const [history, setHistory] = useState<string>('');
  const [error, setError] = useState(false);

  const append = (token: string) => {
    audioEngine.playClick();
    setError(false);
    setExpr((prev) => (prev.length < 48 ? prev + token : prev));
  };

  const clear = () => {
    audioEngine.playClick();
    setExpr('');
    setHistory('');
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
    setHistory(`${expr} =`);
    setExpr(formatCalcResult(res));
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
      setHistory(`2^${current} =`);
      setExpr(formatCalcResult(val));
    } else {
      setExpr((prev) => `${prev}2^`);
    }
  };

  const keys: Array<{
    label: string;
    action: () => void;
    tone?: 'default' | 'op' | 'accent' | 'special';
    span?: number;
  }> = [
    { label: 'C', action: clear, tone: 'special' },
    { label: '(', action: () => append('('), tone: 'special' },
    { label: ')', action: () => append(')'), tone: 'special' },
    { label: '÷', action: () => append('÷'), tone: 'op' },

    { label: '7', action: () => append('7') },
    { label: '8', action: () => append('8') },
    { label: '9', action: () => append('9') },
    { label: '×', action: () => append('×'), tone: 'op' },

    { label: '4', action: () => append('4') },
    { label: '5', action: () => append('5') },
    { label: '6', action: () => append('6') },
    { label: '-', action: () => append('-'), tone: 'op' },

    { label: '1', action: () => append('1') },
    { label: '2', action: () => append('2') },
    { label: '3', action: () => append('3') },
    { label: '+', action: () => append('+'), tone: 'op' },

    { label: '2^x', action: applyPow2, tone: 'special' },
    { label: '0', action: () => append('0') },
    { label: '.', action: () => append('.') },
    { label: '=', action: evaluate, tone: 'accent' },
  ];

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (e.key === 'Enter') {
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
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-[var(--accent-primary)]" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 tracking-wide">
            {language === 'de' ? 'FISI-Taschenrechner' : 'FISI Pocket Calculator'}
          </span>
        </div>
        <div className="flex items-center gap-1">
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

      {/* Display */}
      <div
        className={`surface-inset rounded-xl px-3.5 py-2.5 mb-3 border transition-colors ${
          error ? 'border-rose-500/60' : 'border-[var(--border-hairline)]'
        }`}
      >
        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 min-h-[16px] text-right truncate">
          {error ? (language === 'de' ? 'Ungültiger Ausdruck' : 'Invalid expression') : history || '2^8 · ÷1024 · ×8'}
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

      {/* Quick IT Helper Row */}
      <div className="grid grid-cols-3 gap-1.5 mb-2">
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
              onClick={k.action}
              className={`h-10 rounded-lg font-mono text-sm font-semibold transition-all active:scale-95 cursor-pointer ${style}`}
            >
              {k.label}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
