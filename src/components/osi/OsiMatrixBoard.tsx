import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, RefreshCw, Shuffle, Sparkles, XCircle } from 'lucide-react';
import {
  generateMatrixRound,
  type MatrixRound,
  type MatrixVariantSelection,
} from '../../engine/osiPortEngine';
import { OSI_PORT_MATRIX } from '../../data/osiPortMatrix';
import { audioEngine } from '../../engine/audioEngine';
import { useTranslation } from '../../i18n/useTranslation';
import { getLayerTheme } from './OsiLayerVisuals';
import type { OsiFocusFilter } from '../../types/games';

export interface OsiRoundCompletePayload {
  total: number;
  correctFirstTry: number;
  mistakes: number;
  weakIds: string[];
  weakLabels: { id: string; label: string; detail: string }[];
}

interface OsiMatrixBoardProps {
  focus: OsiFocusFilter;
  priorityIds?: string[];
  roundKey: number;
  onComplete: (payload: OsiRoundCompletePayload) => void;
}

export function OsiMatrixBoard({
  focus,
  priorityIds,
  roundKey,
  onComplete,
}: OsiMatrixBoardProps) {
  const { l, language } = useTranslation();
  const [variantChoice, setVariantChoice] = useState<MatrixVariantSelection>('random');
  const [round, setRound] = useState<MatrixRound>(() =>
    generateMatrixRound(OSI_PORT_MATRIX, focus, 'random', Math.random, priorityIds)
  );
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedCol1, setSelectedCol1] = useState<string | null>(null);
  const [selectedCol2, setSelectedCol2] = useState<string | null>(null);
  const [selectedCol3, setSelectedCol3] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [weakMap, setWeakMap] = useState<Record<string, { id: string; label: string; detail: string }>>({});
  const [feedback, setFeedback] = useState<{
    kind: 'success' | 'error';
    text: string;
    tip?: string;
  } | null>(null);
  const [errorLock, setErrorLock] = useState(false);
  const lockTimerRef = useRef<number | null>(null);

  const buildFresh = useCallback(
    (nextFocus: OsiFocusFilter, nextVariant: MatrixVariantSelection, nextPriority?: string[]) => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
        lockTimerRef.current = null;
      }
      setRound(generateMatrixRound(OSI_PORT_MATRIX, nextFocus, nextVariant, Math.random, nextPriority));
      setMatchedIds([]);
      setSelectedCol1(null);
      setSelectedCol2(null);
      setSelectedCol3(null);
      setMistakes(0);
      setWeakMap({});
      setFeedback(null);
      setErrorLock(false);
    },
    []
  );

  useEffect(() => {
    buildFresh(focus, variantChoice, priorityIds);
  }, [focus, variantChoice, priorityIds, roundKey, buildFresh]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
    };
  }, []);

  const evaluateTriple = useCallback(
    (c1: string | null, c2: string | null, c3: string | null) => {
      if (!c1 || !c2 || !c3) return;
      const item = round.items.find((it) => it.id === c1);
      if (!item) return;

      if (item.col2Key === c2 && item.col3Key === c3) {
        audioEngine.playCorrect();
        const nextMatched = matchedIds.includes(item.id)
          ? matchedIds
          : [...matchedIds, item.id];
        setMatchedIds(nextMatched);
        setSelectedCol1(null);
        setSelectedCol2(null);
        setSelectedCol3(null);
        setFeedback({
          kind: 'success',
          text: l(item.explanation),
          tip: l(item.ihkTip),
        });

        if (nextMatched.length === round.items.length) {
          const weakList = Object.values(weakMap);
          onComplete({
            total: round.items.length,
            correctFirstTry: Math.max(0, round.items.length - weakList.length),
            mistakes,
            weakIds: weakList.map((w) => w.id),
            weakLabels: weakList,
          });
        }
      } else {
        audioEngine.playWrong();
        const nextMistakes = mistakes + 1;
        setMistakes(nextMistakes);
        setWeakMap((prev) => ({
          ...prev,
          [item.entryId]: {
            id: item.entryId,
            label: l(item.col1Label),
            detail: l(item.explanation),
          },
        }));
        setErrorLock(true);

        // Give a genuinely helpful hint about which part was wrong
        const col2Right = item.col2Key === c2;
        const col3Right = item.col3Key === c3;
        const hintText =
          col2Right && !col3Right
            ? language === 'de'
              ? `Spalte 2 passt zu ${l(item.col1Label)}, aber Spalte 3 stimmt noch nicht.`
              : `Column 2 fits ${l(item.col1Label)}, but Column 3 is off.`
            : !col2Right && col3Right
              ? language === 'de'
                ? `Spalte 3 passt zu ${l(item.col1Label)}, aber Spalte 2 stimmt noch nicht.`
                : `Column 3 fits ${l(item.col1Label)}, but Column 2 is off.`
              : language === 'de'
                ? `Diese Kombination passt noch nicht zu ${l(item.col1Label)} — versuch es entspannt nochmal.`
                : `Not quite right for ${l(item.col1Label)} — try another combination.`;

        setFeedback({ kind: 'error', text: hintText });

        if (lockTimerRef.current !== null) {
          window.clearTimeout(lockTimerRef.current);
        }
        lockTimerRef.current = window.setTimeout(() => {
          setErrorLock(false);
          setSelectedCol1(null);
          setSelectedCol2(null);
          setSelectedCol3(null);
          lockTimerRef.current = null;
        }, 620);
      }
    },
    [round.items, matchedIds, weakMap, mistakes, l, language, onComplete]
  );

  const handleCol1 = (id: string) => {
    if (errorLock) return;
    const next = selectedCol1 === id ? null : id;
    if (!next || !selectedCol2 || !selectedCol3) audioEngine.playClick();
    setSelectedCol1(next);
    evaluateTriple(next, selectedCol2, selectedCol3);
  };

  const handleCol2 = (key: string) => {
    if (errorLock) return;
    const next = selectedCol2 === key ? null : key;
    if (!selectedCol1 || !next || !selectedCol3) audioEngine.playClick();
    setSelectedCol2(next);
    evaluateTriple(selectedCol1, next, selectedCol3);
  };

  const handleCol3 = (key: string) => {
    if (errorLock) return;
    const next = selectedCol3 === key ? null : key;
    if (!selectedCol1 || !selectedCol2 || !next) audioEngine.playClick();
    setSelectedCol3(next);
    evaluateTriple(selectedCol1, selectedCol2, next);
  };

  const matchedCol2Keys = new Set(
    round.items.filter((i) => matchedIds.includes(i.id)).map((i) => i.col2Key)
  );
  const matchedCol3Keys = new Set(
    round.items.filter((i) => matchedIds.includes(i.id)).map((i) => i.col3Key)
  );

  const variantButtons: { id: MatrixVariantSelection; label: string }[] = [
    { id: 'random', label: language === 'de' ? 'Zufallsmix' : 'Random Mix' },
    { id: 'proto-port-transport', label: language === 'de' ? 'Port & Transport' : 'Port & Transport' },
    { id: 'port-proto-purpose', label: language === 'de' ? 'Port → Protokoll' : 'Port → Protocol' },
    { id: 'proto-osi-pdu', label: language === 'de' ? 'OSI & PDU' : 'OSI & PDU' },
    { id: 'insecure-to-secure', label: language === 'de' ? 'Klartext → Sicher' : 'Cleartext → Secure' },
    { id: 'proto-port-osi', label: language === 'de' ? 'Klassik-Dreiklang' : 'Classic Trio' },
  ];

  return (
    <div className="space-y-4">
      {/* Axis Variant Selector & Status Bar */}
      <div className="surface-card rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <Shuffle className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
                {l(round.title)}
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {l(round.instruction)}
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono shrink-0">
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold tabular-nums">
              {matchedIds.length}/{round.items.length}
            </span>
            <span className="text-slate-500 dark:text-slate-400 tabular-nums">
              {language === 'de' ? 'Fehlversuche:' : 'Retries:'} {mistakes}
            </span>
            <button
              type="button"
              onClick={() => buildFresh(focus, variantChoice, priorityIds)}
              className="btn-secondary px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-sans font-semibold whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{language === 'de' ? 'Neu würfeln' : 'Reroll'}</span>
            </button>
          </div>
        </div>

        {/* Axis chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-200/75 dark:border-white/[0.06]">
          <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mr-1">
            {language === 'de' ? 'Aufgaben-Achse:' : 'Challenge axis:'}
          </span>
          {variantButtons.map((btn) => {
            const active = variantChoice === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setVariantChoice(btn.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'surface-inset text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Feedback Banner */}
      {feedback && (
        <div
          className={`rounded-2xl border px-4 py-3 text-xs sm:text-[13px] flex items-start gap-2.5 transition-colors ${
            feedback.kind === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-500/10 border-rose-500/35 text-rose-900 dark:text-rose-200'
          }`}
        >
          {feedback.kind === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1 min-w-0">
            <div className="font-semibold">{feedback.text}</div>
            {feedback.tip && (
              <div className="text-xs opacity-90 flex items-start gap-1.5">
                <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{feedback.tip}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3-Column Interactive Matrix Board */}
      <div
        className={`surface-card rounded-3xl p-4 sm:p-6 transition-colors ${
          errorLock ? 'ring-2 ring-rose-500/30 border-rose-500/50' : ''
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Column 1 */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-200/80 dark:border-white/[0.06]">
              {l(round.colHeaders[0])}
            </div>
            {round.items.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedCol1 === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched || errorLock}
                  onClick={() => handleCol1(item.id)}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer disabled:cursor-default ${
                    isMatched
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300 opacity-65'
                      : isSelected
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] ring-2 ring-sky-500/20 text-slate-900 dark:text-slate-50'
                        : 'surface-inset text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold">{l(item.col1Label)}</span>
                    {isMatched && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                  {item.col1Sublabel && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                      {l(item.col1Sublabel)}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Column 2 */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-200/80 dark:border-white/[0.06]">
              {l(round.colHeaders[1])}
            </div>
            {round.col2Options.map((opt) => {
              const isFixedOsi = round.variant === 'proto-osi-pdu';
              const isMatched = !isFixedOsi && matchedCol2Keys.has(opt.key);
              const isSelected = selectedCol2 === opt.key;
              const layerTheme = opt.osiLayer && isFixedOsi ? getLayerTheme(opt.osiLayer) : null;

              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={isMatched || errorLock}
                  onClick={() => handleCol2(opt.key)}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer disabled:cursor-default ${
                    isMatched
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300 opacity-65'
                      : isSelected
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] ring-2 ring-sky-500/20 text-slate-900 dark:text-slate-50'
                        : layerTheme
                          ? `${layerTheme.surfaceTint} border-slate-200/80 dark:border-white/[0.08] hover:${layerTheme.activeBorder}`
                          : 'surface-inset text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-sm font-bold ${
                        layerTheme && !isSelected ? layerTheme.badgeText : ''
                      }`}
                    >
                      {l(opt.label)}
                    </span>
                    {isMatched && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                  {opt.sublabel && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {l(opt.sublabel)}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Column 3 */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 pb-2 border-b border-slate-200/80 dark:border-white/[0.06]">
              {l(round.colHeaders[2])}
            </div>
            {round.col3Options.map((opt) => {
              const isMatched = !round.col3FixedCategory && matchedCol3Keys.has(opt.key);
              const isSelected = selectedCol3 === opt.key;
              const layerTheme = opt.osiLayer ? getLayerTheme(opt.osiLayer) : null;

              return (
                <button
                  key={opt.key}
                  type="button"
                  disabled={isMatched || errorLock}
                  onClick={() => handleCol3(opt.key)}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer disabled:cursor-default ${
                    isMatched
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300 opacity-65'
                      : isSelected
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] ring-2 ring-sky-500/20 text-slate-900 dark:text-slate-50'
                        : layerTheme
                          ? `${layerTheme.surfaceTint} border-slate-200/80 dark:border-white/[0.08]`
                          : 'surface-inset text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.18]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        round.variant === 'port-proto-purpose'
                          ? 'leading-snug'
                          : 'font-mono font-bold'
                      } ${layerTheme && !isSelected ? layerTheme.badgeText : ''}`}
                    >
                      {l(opt.label)}
                    </span>
                    {isMatched && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
