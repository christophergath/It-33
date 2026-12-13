import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Globe,
  HardDrive,
  Layers,
  Network,
  Scale,
  Shuffle,
  Terminal,
} from 'lucide-react';
import type { ComponentType } from 'react';
import {
  FLASHCARD_DECKS,
  type DeckProgressStats,
  type FlashcardDeckFilter,
  type FlashcardRoundSize,
} from '../../../engine/flashcardEngine';
import { audioEngine } from '../../../engine/audioEngine';
import { StudyBuddyMascot } from '../../shared/StudyBuddyMascot';
import type { LocalizedText, StudyTrack } from '../../../types/core';
import type { FlashcardDeckId, FlashcardDirection } from '../../../types/curriculum';

const DECK_ICONS: Record<Exclude<FlashcardDeckId, 'custom'>, ComponentType<{ className?: string }>> = {
  ports: Network,
  osi: Layers,
  ip_cidr: Globe,
  cli_sql: Terminal,
  infra_sec: HardDrive,
  wiso_ihk: Scale,
};

const ROUND_SIZES: FlashcardRoundSize[] = [10, 15, 25];
const DIRECTIONS: FlashcardDirection[] = ['normal', 'reverse', 'mixed'];

interface FlashcardDeckPickerProps {
  language: 'de' | 'en';
  l: (text: LocalizedText) => string;
  backLabel: string;
  trackAllLabel: string;
  trackFilter: StudyTrack;
  direction: FlashcardDirection;
  roundSize: FlashcardRoundSize;
  allStats: DeckProgressStats;
  deckStats: Record<Exclude<FlashcardDeckId, 'custom'>, DeckProgressStats>;
  customStats: DeckProgressStats;
  onBack: () => void;
  onChangeTrack: (track: StudyTrack) => void;
  onChangeDirection: (direction: FlashcardDirection) => void;
  onChangeRoundSize: (size: FlashcardRoundSize) => void;
  onStartDeck: (deck: FlashcardDeckFilter) => void;
}

export function FlashcardDeckPicker({
  language,
  l,
  backLabel,
  trackAllLabel,
  trackFilter,
  direction,
  roundSize,
  allStats,
  deckStats,
  customStats,
  onBack,
  onChangeTrack,
  onChangeDirection,
  onChangeRoundSize,
  onStartDeck,
}: FlashcardDeckPickerProps) {
  const isDe = language === 'de';

  const directionLabel = (dir: FlashcardDirection) => {
    if (dir === 'normal') return isDe ? 'Normal' : 'Normal';
    if (dir === 'reverse') return isDe ? 'Umgekehrt' : 'Reverse';
    return isDe ? 'Gemischt' : 'Mixed';
  };

  const directionHint = () => {
    if (direction === 'normal') {
      return isDe ? 'Beispiel: Port 22 → SSH · Layer 3 → Vermittlung' : 'Example: Port 22 → SSH · Layer 3 → Network';
    }
    if (direction === 'reverse') {
      return isDe ? 'Beispiel: SSH → Port 22 · Vermittlung → Layer 3' : 'Example: SSH → Port 22 · Network → Layer 3';
    }
    return isDe
      ? 'Jede Karte zufällig vorwärts oder rückwärts — ideal für echte Prüfungssicherheit'
      : 'Every card randomly forward or reversed — ideal for exam-proof recall';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 min-h-[40px] lg:min-h-0 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {backLabel}
        </button>

        <div className="segmented-rail inline-flex items-center p-0.5 rounded-lg">
          {(['ALL', 'AP1', 'AP2'] as StudyTrack[]).map((tr) => {
            const active = trackFilter === tr;
            return (
              <button
                key={tr}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onChangeTrack(tr);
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
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {tr === 'ALL' ? trackAllLabel : tr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Studio Header with Fips */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="shrink-0">
            <StudyBuddyMascot size={62} mood={allStats.due === 0 && allStats.total > 0 ? 'celebrate' : 'happy'} />
          </div>
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
              Flashcard Forge
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {isDe
                ? 'Knackige IHK-Blitzkarten ohne Textwände — wähle ein Thema und starte entspannt.'
                : 'Crisp atomic IHK flashcards without walls of text — pick a deck and practice calmly.'}
            </p>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums pt-0.5">
              <span>
                {allStats.total} {isDe ? 'Karten' : 'Cards'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                {allStats.due} {isDe ? 'fällig' : 'due'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                {allStats.mastered} {isDe ? 'gefestigt' : 'mastered'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Study Settings Strip (Direction + Round Size) */}
      <div className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <ArrowLeftRight className="w-3.5 h-3.5 text-slate-400" />
              {isDe ? 'Abfragerichtung' : 'Recall Direction'}
            </span>
            <div className="segmented-rail inline-flex items-center p-0.5 rounded-lg">
              {DIRECTIONS.map((dir) => {
                const active = direction === dir;
                return (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      onChangeDirection(dir);
                    }}
                    className={`px-3 py-1.5 lg:px-2.5 lg:py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'segmented-btn-active text-slate-900 dark:text-slate-50'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    {directionLabel(dir)}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">{directionHint()}</p>
        </div>

        <div className="flex items-center gap-3 shrink-0 md:border-l md:border-slate-200/70 md:dark:border-slate-700/60 md:pl-5">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            {isDe ? 'Runde' : 'Round'}
          </span>
          <div className="segmented-rail inline-flex items-center p-0.5 rounded-lg">
            {ROUND_SIZES.map((sz) => {
              const active = roundSize === sz;
              return (
                <button
                  key={sz}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    onChangeRoundSize(sz);
                  }}
                  className={`px-3 py-1.5 lg:px-2.5 lg:py-1 rounded-md text-xs font-semibold tabular-nums transition-all cursor-pointer ${
                    active
                      ? 'segmented-btn-active text-slate-900 dark:text-slate-50'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {sz}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Featured All-Decks Mix Banner */}
      <div className="surface-card rounded-3xl p-5 sm:p-6 border-[var(--accent-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold" style={{ color: 'var(--accent-primary)' }}>
            <Shuffle className="w-3.5 h-3.5" />
            <span>{isDe ? 'EMPFOHLEN · ALLE 6 DECKS' : 'RECOMMENDED · ALL 6 DECKS'}</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-50">
            {isDe ? 'Alle Decks · Zufalls-Mix' : 'All Decks · Random Mix'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {isDe
              ? `Fällige Karten zuerst, bunt gemischt aus allen Themen · ${allStats.masteryPct}% gefestigt`
              : `Due cards first, shuffled across all topics · ${allStats.masteryPct}% mastered`}
          </p>
        </div>
        <button
          type="button"
          disabled={allStats.total === 0}
          onClick={() => {
            audioEngine.playClick();
            onStartDeck('ALL');
          }}
          className="btn-accent shrink-0 px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span>
            {isDe
              ? `${Math.min(roundSize, allStats.total)}er-Runde starten`
              : `Start ${Math.min(roundSize, allStats.total)}-Card Round`}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 6 Themed Decks Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FLASHCARD_DECKS.map((deck) => {
          const Icon = DECK_ICONS[deck.id];
          const stats = deckStats[deck.id];
          const disabled = stats.total === 0;
          const allDone = stats.total > 0 && stats.due === 0;

          return (
            <button
              key={deck.id}
              type="button"
              disabled={disabled}
              onClick={() => {
                audioEngine.playClick();
                onStartDeck(deck.id);
              }}
              className="group surface-card rounded-2xl p-5 text-left flex flex-col justify-between gap-4 transition-all hover:border-[var(--accent-border)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer disabled:opacity-45 disabled:hover:translate-y-0 disabled:cursor-not-allowed"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono font-bold text-slate-600 dark:text-slate-300">
                    <Icon className="w-4 h-4 text-[var(--accent-primary)]" />
                    {deck.shortCode}
                  </span>
                  <span className="tabular-nums font-medium text-slate-500 dark:text-slate-400">
                    {allDone ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isDe ? 'Erledigt' : 'Caught up'}
                      </span>
                    ) : (
                      <>
                        <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                          {stats.due}
                        </span>
                        <span>
                          {' '}
                          / {stats.total} {isDe ? 'fällig' : 'due'}
                        </span>
                      </>
                    )}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50 group-hover:text-[var(--accent-primary)] transition-colors">
                    {l(deck.title)}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {l(deck.subtitle)}
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <div className="w-full h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${stats.masteryPct}%`,
                      backgroundColor: stats.masteryPct >= 80 ? '#10b981' : 'var(--accent-primary)',
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>
                    {stats.masteryPct}% {isDe ? 'gefestigt' : 'mastered'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-200 group-hover:text-[var(--accent-primary)] transition-colors">
                    {disabled
                      ? isDe
                        ? 'Keine Karten'
                        : 'No cards'
                      : isDe
                        ? 'Üben'
                        : 'Study'}
                    {!disabled && <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />}
                  </span>
                </div>
              </div>
            </button>
          );
        })}

        {/* Conditional Custom Deck Card for user-saved Rapid Quiz cards */}
        {customStats.total > 0 && (
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              onStartDeck('custom');
            }}
            className="group surface-card rounded-2xl p-5 text-left flex flex-col justify-between gap-4 transition-all hover:border-[var(--accent-border)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono font-bold text-slate-600 dark:text-slate-300">
                  <Bookmark className="w-4 h-4 text-[var(--accent-primary)]" />
                  {isDe ? 'EIGENE' : 'CUSTOM'}
                </span>
                <span className="tabular-nums font-medium text-slate-500 dark:text-slate-400">
                  <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {customStats.due}
                  </span>
                  <span>
                    {' '}
                    / {customStats.total} {isDe ? 'fällig' : 'due'}
                  </span>
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-50 group-hover:text-[var(--accent-primary)] transition-colors">
                  {isDe ? 'Eigene Quiz-Karten' : 'Saved Quiz Cards'}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isDe
                    ? 'Deine persönlich gespeicherten Karten aus dem Rapid Quiz'
                    : 'Your personal flashcards saved from Rapid Quiz'}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <div className="w-full h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${customStats.masteryPct}%`,
                    backgroundColor: customStats.masteryPct >= 80 ? '#10b981' : 'var(--accent-primary)',
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span>
                  {customStats.masteryPct}% {isDe ? 'gefestigt' : 'mastered'}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-200 group-hover:text-[var(--accent-primary)] transition-colors">
                  {isDe ? 'Üben' : 'Study'}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
