import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { OSI_PORT_MATRIX } from '../../data/osiPortMatrix';
import {
  generateProfileDetectiveDeck,
  type ProfileDetectiveCard,
} from '../../engine/osiPortEngine';
import { audioEngine } from '../../engine/audioEngine';
import { useTranslation } from '../../i18n/useTranslation';
import { getLayerTheme } from './OsiLayerVisuals';
import type { OsiFocusFilter } from '../../types/games';
import type { OsiRoundCompletePayload } from './OsiMatrixBoard';

interface OsiDetectiveBoardProps {
  focus: OsiFocusFilter;
  priorityIds?: string[];
  roundKey: number;
  onComplete: (payload: OsiRoundCompletePayload) => void;
}

export function OsiDetectiveBoard({
  focus,
  priorityIds,
  roundKey,
  onComplete,
}: OsiDetectiveBoardProps) {
  const { l, language } = useTranslation();
  const [deck, setDeck] = useState<ProfileDetectiveCard[]>(() =>
    generateProfileDetectiveDeck(OSI_PORT_MATRIX, focus, 6, Math.random, priorityIds)
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [perfectCards, setPerfectCards] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [weakLabels, setWeakLabels] = useState<{ id: string; label: string; detail: string }[]>([]);

  useEffect(() => {
    setDeck(generateProfileDetectiveDeck(OSI_PORT_MATRIX, focus, 6, Math.random, priorityIds));
    setIndex(0);
    setAnswers({});
    setChecked(false);
    setShowHint(false);
    setPerfectCards(0);
    setMistakes(0);
    setWeakLabels([]);
  }, [focus, priorityIds, roundKey]);

  const card = deck[index];
  if (!card) return null;

  const allSlotsFilled = card.slots.every((s) => Boolean(answers[s.kind]));
  const layerTheme = getLayerTheme(card.entry.osiLayer);

  const handleCheck = () => {
    if (!allSlotsFilled || checked) return;
    let slotErrors = 0;
    for (const slot of card.slots) {
      if (answers[slot.kind] !== slot.correctKey) slotErrors++;
    }

    setChecked(true);
    if (slotErrors === 0) {
      audioEngine.playCorrect();
      setPerfectCards((p) => p + 1);
    } else {
      audioEngine.playWrong();
      setMistakes((m) => m + slotErrors);
      setWeakLabels((prev) => [
        ...prev,
        {
          id: card.entry.id,
          label: `${card.entry.protocol} (${card.entry.portNumber})`,
          detail: `${l(card.entry.osiLabel)} · ${card.entry.port}`,
        },
      ]);
    }
  };

  const handleNext = () => {
    audioEngine.playClick();
    if (index + 1 >= deck.length) {
      onComplete({
        total: deck.length,
        correctFirstTry: perfectCards,
        mistakes,
        weakIds: weakLabels.map((w) => w.id),
        weakLabels,
      });
      return;
    }
    setIndex((i) => i + 1);
    setAnswers({});
    setChecked(false);
    setShowHint(false);
  };

  const cardAllRight =
    checked && card.slots.every((s) => answers[s.kind] === s.correctKey);

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div className="surface-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
            {language === 'de'
              ? `Steckbrief ${index + 1} von ${deck.length}`
              : `Case File ${index + 1} of ${deck.length}`}
          </div>
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {language === 'de'
              ? 'Ergänze die fehlenden Steckbrief-Felder anhand der Hinweise.'
              : 'Complete the missing profile slots using the clues provided.'}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!checked && (
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setShowHint((h) => !h);
              }}
              className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>{language === 'de' ? 'IHK-Hinweis' : 'IHK Hint'}</span>
            </button>
          )}
          <span className="font-mono text-xs font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
            {perfectCards}/{index + (checked ? 1 : 0)}{' '}
            {language === 'de' ? 'gelöst' : 'solved'}
          </span>
        </div>
      </div>

      {/* Detective Case Card */}
      <div className="surface-card rounded-3xl p-5 sm:p-6 space-y-6">
        {/* Revealed Clues Section */}
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {language === 'de' ? 'Gegebene Hinweise' : 'Given Clues'}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {card.revealedClues.map((clue, idx) => (
              <div key={idx} className="surface-inset rounded-2xl p-4 space-y-1">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {l(clue.label)}
                </div>
                <div
                  className={`text-sm sm:text-[15px] font-bold text-slate-900 dark:text-slate-50 leading-snug ${
                    clue.mono ? 'font-mono' : ''
                  }`}
                >
                  {l(clue.value)}
                </div>
              </div>
            ))}
          </div>

          {showHint && !checked && (
            <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
              <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">
                  {language === 'de' ? 'Hinweis: ' : 'Hint: '}
                </span>
                {l(card.entry.ihkTip)}
              </div>
            </div>
          )}
        </div>

        {/* Missing Slots */}
        <div className="space-y-4">
          {card.slots.map((slot) => {
            const chosen = answers[slot.kind];
            const isSlotCorrect = checked && chosen === slot.correctKey;
            const isSlotWrong = checked && chosen !== slot.correctKey;

            return (
              <div key={slot.kind} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {l(slot.label)}
                  </span>
                  {checked && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        isSlotCorrect
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {isSlotCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{language === 'de' ? 'Richtig' : 'Correct'}</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          <span>{language === 'de' ? 'Korrektur markiert' : 'Correction shown'}</span>
                        </>
                      )}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {slot.options.map((opt) => {
                    const isPicked = chosen === opt.key;
                    const isRightOpt = opt.key === slot.correctKey;

                    let styleClass =
                      'surface-inset text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]';
                    if (checked) {
                      if (isRightOpt) {
                        styleClass =
                          'bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                      } else if (isPicked && isSlotWrong) {
                        styleClass =
                          'bg-rose-500/15 border-rose-500 text-rose-900 dark:text-rose-200';
                      } else {
                        styleClass = 'surface-inset opacity-45 text-slate-500';
                      }
                    } else if (isPicked) {
                      styleClass =
                        'bg-[var(--accent-soft)] border-[var(--accent-primary)] ring-2 ring-sky-500/20 text-slate-900 dark:text-slate-50 font-bold';
                    }

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={checked}
                        onClick={() => {
                          audioEngine.playClick();
                          setAnswers((prev) => ({ ...prev, [slot.kind]: opt.key }));
                        }}
                        className={`px-3 py-2.5 rounded-xl border text-left text-xs sm:text-[13px] font-mono transition-all cursor-pointer disabled:cursor-default ${styleClass}`}
                      >
                        {l(opt.label)}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Complete Solution Reveal after Check */}
        {checked && (
          <div
            className={`rounded-2xl border p-4 space-y-2 ${
              cardAllRight
                ? 'bg-emerald-500/10 border-emerald-500/35'
                : `${layerTheme.surfaceTint} ${layerTheme.activeBorder}`
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-slate-50">
                {card.entry.protocol} · {card.entry.port} · {l(card.entry.osiLabel)}
              </div>
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                {l(card.entry.fullName)}
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
              <span>{l(card.entry.ihkTip)}</span>
            </p>
          </div>
        )}

        {/* Action Footer */}
        <div className="flex justify-end pt-2">
          {!checked ? (
            <button
              type="button"
              disabled={!allSlotsFilled}
              onClick={handleCheck}
              className="btn-accent px-5 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              {language === 'de' ? 'Steckbrief prüfen' : 'Check Profile'}
            </button>
          ) : (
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
                    ? 'Nächster Steckbrief'
                    : 'Next Case File'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
