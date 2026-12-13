import { ArrowLeftRight, LayoutGrid, RotateCw } from 'lucide-react';
import { audioEngine } from '../../../engine/audioEngine';
import { StudyBuddyMascot, type BuddyMood } from '../../shared/StudyBuddyMascot';
import type { FlashcardDirection } from '../../../types/curriculum';

interface FlashcardSummaryScreenProps {
  language: 'de' | 'en';
  deckTitle: string;
  direction: FlashcardDirection;
  roundSize: number;
  knownCount: number;
  againCount: number;
  xpEarned: number;
  onNextRound: () => void;
  onFlipDirectionAndStart: (nextDir: FlashcardDirection) => void;
  onBackToDecks: () => void;
}

function getNextDirection(dir: FlashcardDirection): FlashcardDirection {
  if (dir === 'normal') return 'reverse';
  if (dir === 'reverse') return 'mixed';
  return 'normal';
}

export function FlashcardSummaryScreen({
  language,
  deckTitle,
  direction,
  roundSize,
  knownCount,
  againCount,
  xpEarned,
  onNextRound,
  onFlipDirectionAndStart,
  onBackToDecks,
}: FlashcardSummaryScreenProps) {
  const isDe = language === 'de';
  const totalRated = Math.max(1, knownCount + againCount);
  const recallPct = Math.round((knownCount / totalRated) * 100);
  const nextDir = getNextDirection(direction);

  const mood: BuddyMood = recallPct >= 80 ? 'celebrate' : recallPct >= 60 ? 'proud' : 'happy';

  const headline =
    recallPct >= 85
      ? isDe
        ? 'Runde gemeistert — das sitzt!'
        : 'Round mastered — locked in!'
      : recallPct >= 60
        ? isDe
          ? 'Starker Durchgang, weiter so!'
          : 'Solid round, keep building!'
        : isDe
          ? 'Gutes Training — genau so prägt sich alles ein!'
          : 'Great workout — that is how recall sticks!';

  const subcopy =
    recallPct >= 85
      ? isDe
        ? 'Starkes Tempo. Probier das Deck doch mal andersherum aus, um es absolut prüfungsfest zu machen.'
        : 'Sharp recall. Try the reverse direction next to make it exam-proof.'
      : isDe
        ? 'Die kniffligen Karten wurden direkt wiederholt und automatisch für den perfekten Zeitpunkt eingeplant.'
        : 'Tricky cards were reinforced right away and scheduled automatically for optimal review.';

  const dirLabel = (dir: FlashcardDirection) => {
    if (dir === 'normal') return isDe ? 'Normal' : 'Normal';
    if (dir === 'reverse') return isDe ? 'Umgekehrt' : 'Reverse';
    return isDe ? 'Gemischt' : 'Mixed';
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="surface-card rounded-3xl p-6 sm:p-8 text-center space-y-6">
        <div className="flex justify-center">
          <StudyBuddyMascot size={84} mood={mood} />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
            {deckTitle} · {dirLabel(direction)}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50">
            {headline}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            {subcopy}
          </p>
        </div>

        {/* 3 Clean Metrics */}
        <div className="grid grid-cols-3 gap-3">
          <div className="surface-inset rounded-2xl p-4 space-y-1">
            <div className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {recallPct}%
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {isDe ? 'Gewusst-Quote' : 'Recall Rate'}
            </div>
          </div>
          <div className="surface-inset rounded-2xl p-4 space-y-1">
            <div className="font-display text-2xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums">
              {knownCount}
              <span className="text-sm font-semibold text-slate-400"> / {againCount}</span>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {isDe ? 'Gewusst / Nochmal' : 'Known / Again'}
            </div>
          </div>
          <div className="surface-inset rounded-2xl p-4 space-y-1">
            <div
              className="font-display text-2xl font-extrabold tabular-nums"
              style={{ color: 'var(--accent-primary)' }}
            >
              +{xpEarned} XP
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {isDe ? 'Gesammelt' : 'Earned'}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onNextRound();
            }}
            className="btn-accent px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
            {isDe ? `Nächste ${roundSize} Karten` : `Next ${roundSize} Cards`}
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onFlipDirectionAndStart(nextDir);
            }}
            className="btn-secondary px-4 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
            {isDe ? `Als „${dirLabel(nextDir)}“` : `Try "${dirLabel(nextDir)}"`}
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onBackToDecks();
            }}
            className="px-4 py-3 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" />
            {isDe ? 'Anderes Deck' : 'Other Deck'}
          </button>
        </div>
      </div>
    </div>
  );
}
