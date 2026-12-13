import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  FilePenLine,
  HelpCircle,
  RotateCcw,
  Shuffle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { GlossaryTerm, InlineClozeItem } from '../../types/classroom';
import { useTranslation } from '../../i18n/useTranslation';
import { evaluateFeynmanNote } from '../../engine/visualSimEngines';

function deterministicHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Interactive Phase-1 Glossary Term-Match Drill.
 * Learners click a term and match it to its plain-language explanation.
 */
export function GlossaryMatchDrill({
  lessonId,
  glossary,
  alreadySolved,
  onSolved,
}: {
  lessonId: string;
  glossary: GlossaryTerm[];
  alreadySolved: boolean;
  onSolved: () => void;
}) {
  const { l, language } = useTranslation();
  const pairs = useMemo(() => glossary.slice(0, 4), [glossary]);

  // Deterministically order definitions so they never line up 1:1 with terms
  const orderedDefIndices = useMemo(() => {
    const indices = pairs.map((_, idx) => idx);
    if (indices.length <= 1) return indices;
    const seed = deterministicHash(lessonId);
    const shift = (seed % (indices.length - 1)) + 1;
    return indices.map((_, idx) => indices[(idx + shift) % indices.length]);
  }, [lessonId, pairs]);

  const [selectedTermIdx, setSelectedTermIdx] = useState<number | null>(null);
  const [matchedIndices, setMatchedIndices] = useState<number[]>(() =>
    alreadySolved ? pairs.map((_, idx) => idx) : []
  );
  const [wrongDefIdx, setWrongDefIdx] = useState<number | null>(null);

  if (pairs.length < 2) return null;

  const allMatched = matchedIndices.length === pairs.length;

  const handleSelectDefinition = (actualIdx: number) => {
    if (selectedTermIdx === null || matchedIndices.includes(actualIdx)) return;
    if (selectedTermIdx === actualIdx) {
      const next = [...matchedIndices, actualIdx];
      setMatchedIndices(next);
      setSelectedTermIdx(null);
      setWrongDefIdx(null);
      if (next.length === pairs.length) {
        onSolved();
      }
    } else {
      setWrongDefIdx(actualIdx);
    }
  };

  const handleReset = () => {
    setMatchedIndices([]);
    setSelectedTermIdx(null);
    setWrongDefIdx(null);
  };

  return (
    <div
      className="surface-inset rounded-xl p-4 sm:p-5 border border-slate-200/80 dark:border-white/[0.08] space-y-4"
      data-testid="glossary-match-drill"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
          <Shuffle className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
          <span>
            {language === 'de'
              ? 'Mitmach-Übung · Begriffs-Zuordnung'
              : 'Interactive Drill · Term Matching'}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
          <span className={allMatched ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-slate-600 dark:text-slate-400'}>
            {matchedIndices.length}/{pairs.length} {language === 'de' ? 'gelöst' : 'matched'}
          </span>
          {matchedIndices.length > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{language === 'de' ? 'Neu' : 'Reset'}</span>
            </button>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400">
        {language === 'de'
          ? 'Klicke zuerst links einen Fachbegriff an und dann rechts die passende Erklärung.'
          : 'First click a technical term on the left, then click its matching explanation on the right.'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Left: Terms */}
        <div className="space-y-2">
          {pairs.map((item, idx) => {
            const isMatched = matchedIndices.includes(idx);
            const isSelected = selectedTermIdx === idx;
            return (
              <button
                key={item.term}
                type="button"
                disabled={isMatched}
                data-testid={`glossary-term-${idx}`}
                onClick={() => {
                  setSelectedTermIdx(idx);
                  setWrongDefIdx(null);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-semibold flex items-center justify-between gap-2 transition-all cursor-pointer disabled:cursor-default border ${
                  isMatched
                    ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                    : isSelected
                      ? 'btn-accent border-transparent'
                      : 'surface-card border-slate-200/80 dark:border-white/[0.08] text-slate-900 dark:text-slate-100 hover:border-slate-300 dark:hover:border-white/25'
                }`}
              >
                <span className="truncate">{item.term}</span>
                {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Right: Definitions */}
        <div className="space-y-2">
          {orderedDefIndices.map((actualIdx) => {
            const item = pairs[actualIdx];
            const isMatched = matchedIndices.includes(actualIdx);
            const isWrong = wrongDefIdx === actualIdx;
            return (
              <button
                key={`def-${item.term}`}
                type="button"
                disabled={isMatched || selectedTermIdx === null}
                data-testid={`glossary-def-${actualIdx}`}
                onClick={() => handleSelectDefinition(actualIdx)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs leading-relaxed flex items-start justify-between gap-2 transition-all border ${
                  isMatched
                    ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200 cursor-default'
                    : isWrong
                      ? 'border-rose-400/45 bg-rose-500/10 text-rose-900 dark:text-rose-100 cursor-pointer'
                      : selectedTermIdx !== null
                        ? 'surface-card border-slate-200/80 dark:border-white/20 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/40 cursor-pointer'
                        : 'surface-card border-slate-200/80 dark:border-white/[0.06] text-slate-600 dark:text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{l(item.simpleExplanation)}</span>
                {isMatched && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />}
                {isWrong && <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {allMatched && (
        <div className="rounded-lg px-3.5 py-2.5 bg-emerald-500/10 border border-emerald-400/25 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>
            {language === 'de'
              ? 'Alle Begriffe sitzen sicher! Dein Fortschritt wurde gespeichert.'
              : 'All terms matched accurately! Progress saved.'}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Interactive Phase-2 Inline Tap-to-Fill Cloze Card.
 * Deterministically shuffles options so the correct answer varies in position.
 */
export function InlineClozeCard({
  item,
  alreadySolved,
  onSolved,
  bodyTextClass,
}: {
  item: InlineClozeItem;
  alreadySolved: boolean;
  onSolved: (clozeId: string) => void;
  bodyTextClass: string;
}) {
  const { l, language } = useTranslation();

  const optionOrder = useMemo(() => {
    const indices = item.options.map((_, idx) => idx);
    if (indices.length <= 1) return indices;
    const shift = deterministicHash(item.id) % indices.length;
    return indices.map((_, idx) => indices[(idx + shift) % indices.length]);
  }, [item.id, item.options]);

  const [pickedOptionIdx, setPickedOptionIdx] = useState<number | null>(() =>
    alreadySolved ? item.correctIndex : null
  );

  const isCorrect = pickedOptionIdx === item.correctIndex;

  const handlePick = (originalIdx: number) => {
    setPickedOptionIdx(originalIdx);
    if (originalIdx === item.correctIndex) {
      onSolved(item.id);
    }
  };

  return (
    <div
      className="surface-inset rounded-xl p-4 sm:p-5 border border-slate-200/80 dark:border-white/[0.08] space-y-3.5"
      data-testid={`inline-cloze-${item.id}`}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
          <span>
            {language === 'de' ? 'Aktiv-Lückentext · Zwischendurch-Check' : 'Active Cloze · Quick Check'}
          </span>
        </span>
        {isCorrect && (
          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'Gelöst' : 'Solved'}</span>
          </span>
        )}
      </div>

      <p className={`text-slate-900 dark:text-slate-100 ${bodyTextClass}`}>
        <span>{l(item.sentenceBefore)} </span>
        <span
          className={`inline-block px-2.5 py-0.5 mx-0.5 rounded-md font-mono font-semibold border transition-colors ${
            pickedOptionIdx === null
              ? 'border-dashed border-slate-200/80 dark:border-white/30 text-slate-600 dark:text-slate-400 bg-slate-200/60 dark:bg-white/[0.03]'
              : isCorrect
                ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                : 'border-rose-400/50 bg-rose-500/15 text-rose-800 dark:text-rose-200'
          }`}
        >
          {pickedOptionIdx !== null
            ? l(item.options[pickedOptionIdx])
            : language === 'de'
              ? '[ bitte wählen ]'
              : '[ choose ]'}
        </span>
        <span> {l(item.sentenceAfter)}</span>
      </p>

      <div className="flex flex-wrap gap-2">
        {optionOrder.map((origIdx) => {
          const isPicked = pickedOptionIdx === origIdx;
          const isRight = origIdx === item.correctIndex;
          return (
            <button
              key={origIdx}
              type="button"
              data-testid={`cloze-opt-${item.id}-${origIdx}`}
              onClick={() => handlePick(origIdx)}
              className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                isPicked && isRight
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100'
                  : isPicked && !isRight
                    ? 'border-rose-400/50 bg-rose-500/15 text-rose-900 dark:text-rose-100'
                    : 'surface-card border-slate-200/80 dark:border-white/[0.1] text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/30'
              }`}
            >
              {l(item.options[origIdx])}
            </button>
          );
        })}
      </div>

      {pickedOptionIdx !== null && (
        <div
          className={`rounded-lg px-3.5 py-2.5 text-xs sm:text-sm flex items-start gap-2 border ${
            isCorrect
              ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-800 dark:text-emerald-200'
              : 'bg-amber-500/10 border-amber-400/25 text-amber-800 dark:text-amber-200'
          }`}
        >
          {isCorrect ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          )}
          <span>
            {isCorrect
              ? l(item.explanation)
              : language === 'de'
                ? 'Noch nicht ganz — probiere eine der anderen Antworten aus!'
                : 'Not quite yet — try another option!'}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Phase-5 Guided Feynman Self-Explanation & Persistent Personal Notes Card.
 * 100% deterministic offline keyword evaluation (zero AI).
 */
export function FeynmanNotesCard({
  lessonId,
  value,
  keywords,
  onChange,
}: {
  lessonId: string;
  value: string;
  keywords: string[];
  onChange: (nextValue: string) => void;
}) {
  const { language } = useTranslation();
  const evaluation = useMemo(
    () => evaluateFeynmanNote(value, keywords),
    [value, keywords]
  );
  const coveragePercent =
    keywords.length > 0
      ? Math.round((evaluation.matched.length / keywords.length) * 100)
      : 0;

  return (
    <section
      className="surface-card rounded-2xl p-5 sm:p-7 space-y-4"
      data-testid="feynman-notes-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider"
          style={{ color: 'var(--accent-primary)' }}
        >
          <FilePenLine className="w-4 h-4" />
          <span>
            {language === 'de'
              ? 'Feynman-Methode & Eigene Lernnotizen'
              : 'Feynman Reflection & Personal Study Notes'}
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 tabular-nums">
          {evaluation.wordCount} {language === 'de' ? 'Wörter' : 'words'} · {value.length}/1500
        </span>
      </div>

      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 max-w-3xl leading-relaxed">
        {language === 'de'
          ? 'Erkläre den Kern dieser Unterrichtsstunde in 2–4 eigenen Sätzen so, dass ein 10.-Klässler ihn versteht. Deine Notiz bleibt lokal gespeichert und ist über die Katalog-Suche jederzeit wieder auffindbar.'
          : 'Explain the core concept of this lesson in 2–4 sentences in your own words as if teaching a 10th grader. Your note is saved locally and searchable from the catalog.'}
      </p>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, 1500))}
        rows={4}
        data-testid={`feynman-textarea-${lessonId}`}
        placeholder={
          language === 'de'
            ? 'In eigenen Worten zusammengefasst bedeutet das Thema…'
            : 'In my own words, the core idea is…'
        }
        className="w-full surface-inset rounded-xl p-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 border border-slate-200/80 dark:border-white/[0.08] focus:outline-none focus:border-white/30 resize-y leading-relaxed"
      />

      {keywords.length > 0 && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>
                {language === 'de'
                  ? 'Prüfungsrelevante Schlüsselbegriffe (Offline-Abgleich)'
                  : 'Exam-Relevant Key Terms (Offline Check)'}
              </span>
            </span>
            <span className="tabular-nums font-semibold text-slate-800 dark:text-slate-200">
              {evaluation.matched.length}/{keywords.length} ({coveragePercent}%)
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {keywords.map((kw) => {
              const hit = evaluation.matched.includes(kw);
              return (
                <span
                  key={kw}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono border transition-colors ${
                    hit
                      ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                      : 'border-slate-200/80 dark:border-white/[0.08] bg-slate-200/60 dark:bg-white/[0.02] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {hit && <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />}
                  <span>{kw}</span>
                </span>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
