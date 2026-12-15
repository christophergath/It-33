import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { OSI_PORT_MATRIX } from '../../data/osiPortMatrix';
import {
  generateQuickCheckDeck,
  type QuickCheckCard,
} from '../../engine/osiPortEngine';
import { audioEngine } from '../../engine/audioEngine';
import { useTranslation } from '../../i18n/useTranslation';
import { getLayerTheme } from './OsiLayerVisuals';
import type { OsiFocusFilter } from '../../types/games';
import type { OsiRoundCompletePayload } from './OsiMatrixBoard';

interface OsiQuickCheckBoardProps {
  focus: OsiFocusFilter;
  priorityIds?: string[];
  roundKey: number;
  onComplete: (payload: OsiRoundCompletePayload) => void;
}

export function OsiQuickCheckBoard({
  focus,
  priorityIds,
  roundKey,
  onComplete,
}: OsiQuickCheckBoardProps) {
  const { l, language } = useTranslation();
  const [deck, setDeck] = useState<QuickCheckCard[]>(() =>
    generateQuickCheckDeck(OSI_PORT_MATRIX, focus, 10, Math.random, priorityIds)
  );
  const [index, setIndex] = useState(0);
  const [pickedKey, setPickedKey] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [streak, setStreak] = useState(0);
  const [weakLabels, setWeakLabels] = useState<{ id: string; label: string; detail: string }[]>([]);

  useEffect(() => {
    setDeck(generateQuickCheckDeck(OSI_PORT_MATRIX, focus, 10, Math.random, priorityIds));
    setIndex(0);
    setPickedKey(null);
    setCorrectCount(0);
    setMistakes(0);
    setStreak(0);
    setWeakLabels([]);
  }, [focus, priorityIds, roundKey]);

  const card = deck[index];
  const isAnswered = pickedKey !== null;

  const handleAnswer = useCallback(
    (optKey: string) => {
      if (!card || pickedKey !== null) return;
      setPickedKey(optKey);

      if (optKey === card.correctKey) {
        audioEngine.playCorrect();
        setCorrectCount((c) => c + 1);
        setStreak((s) => s + 1);
      } else {
        audioEngine.playWrong();
        setMistakes((m) => m + 1);
        setStreak(0);
        setWeakLabels((prev) => [
          ...prev,
          {
            id: card.sourceId,
            label: l(card.kindBadge),
            detail: l(card.explanation),
          },
        ]);
      }
    },
    [card, pickedKey, l]
  );

  const handleNext = useCallback(() => {
    audioEngine.playClick();
    if (index + 1 >= deck.length) {
      onComplete({
        total: deck.length,
        correctFirstTry: correctCount,
        mistakes,
        weakIds: weakLabels.map((w) => w.id),
        weakLabels,
      });
      return;
    }
    setIndex((i) => i + 1);
    setPickedKey(null);
  }, [index, deck.length, onComplete, correctCount, mistakes, weakLabels]);

  // Relaxed keyboard shortcuts (1-4 to pick, Enter to continue)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!card) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (!isAnswered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const opt = card.options[idx];
        if (opt) handleAnswer(opt.key);
      } else if (isAnswered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [card, isAnswered, handleAnswer, handleNext]);

  if (!card) return null;

  const isCorrect = pickedKey === card.correctKey;
  const layerTheme = getLayerTheme(card.osiLayer);

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="surface-card rounded-2xl p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
            {language === 'de'
              ? `Schnell-Check · Frage ${index + 1} / ${deck.length}`
              : `Quick Check · Question ${index + 1} / ${deck.length}`}
          </span>
          <div className="flex items-center gap-4 tabular-nums">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              {correctCount} {language === 'de' ? 'richtig' : 'correct'}
            </span>
            {streak >= 2 && (
              <span className="text-amber-600 dark:text-amber-400 font-semibold">
                {language === 'de' ? `Serie ${streak}` : `Streak ${streak}`}
              </span>
            )}
          </div>
        </div>
        <div className="h-1.5 rounded-full bg-slate-200/80 dark:bg-white/[0.08] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${((index + (isAnswered ? 1 : 0)) / deck.length) * 100}%`,
              backgroundColor: layerTheme.accentHex,
            }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="surface-card rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {l(card.kindBadge)}
          </span>
          <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
            {language === 'de' ? 'Tasten 1–4 · Kein Timer' : 'Keys 1–4 · No Timer'}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
            {l(card.prompt)}
          </h3>
          {card.contextLine && (
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {l(card.contextLine)}
            </p>
          )}
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {card.options.map((opt, optIdx) => {
            const isPicked = pickedKey === opt.key;
            const isRightOpt = opt.key === card.correctKey;

            let optStyle =
              'surface-inset text-slate-800 dark:text-slate-100 hover:border-slate-300 dark:hover:border-white/[0.2]';
            if (isAnswered) {
              if (isRightOpt) {
                optStyle =
                  'bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200';
              } else if (isPicked && !isCorrect) {
                optStyle =
                  'bg-rose-500/15 border-rose-500 text-rose-900 dark:text-rose-200';
              } else {
                optStyle = 'surface-inset opacity-45 text-slate-500';
              }
            }

            return (
              <button
                key={opt.key}
                type="button"
                disabled={isAnswered}
                onClick={() => handleAnswer(opt.key)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer disabled:cursor-default ${optStyle}`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500 mt-0.5 shrink-0">
                      {optIdx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold leading-snug">{l(opt.label)}</div>
                      {opt.sublabel && (
                        <div className="text-xs opacity-75 mt-0.5 truncate">
                          {l(opt.sublabel)}
                        </div>
                      )}
                    </div>
                  </div>
                  {isAnswered && isRightOpt && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {isAnswered && isPicked && !isCorrect && (
                    <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Explanation + Next */}
        {isAnswered && (
          <div className="pt-2 space-y-4">
            <div
              className={`rounded-2xl border p-4 space-y-1.5 ${
                isCorrect
                  ? 'bg-emerald-500/10 border-emerald-500/35'
                  : 'bg-rose-500/10 border-rose-500/35'
              }`}
            >
              <div className="text-sm font-bold text-slate-900 dark:text-slate-50">
                {l(card.explanation)}
              </div>
              <div className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 flex items-start gap-2 leading-relaxed">
                <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                <span>{l(card.ihkTip)}</span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="btn-accent px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>
                  {index + 1 >= deck.length
                    ? language === 'de'
                      ? 'Auswertung anzeigen'
                      : 'View Summary'
                    : language === 'de'
                      ? 'Weiter'
                      : 'Next'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
