import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  Check,
  GraduationCap,
  HelpCircle,
  RotateCcw,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import { CORE_FLASHCARDS } from '../../data/allQuestions';
import { examPartMatchesTrack } from '../../engine/masteryEngine';
import {
  buildFlashcardSessionQueue,
  computeDeckStats,
  FLASHCARD_DECKS,
  formatReviewInterval,
  resolveFlashcardSides,
  type DeckProgressStats,
  type FlashcardDeckFilter,
  type FlashcardRoundSize,
  type SessionFlashcard,
} from '../../engine/flashcardEngine';
import { createInitialSm2State, isLeechCard, previewSm2Intervals } from '../../engine/sm2Engine';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import { KeyboardHint } from '../../components/shared/KeyboardHint';
import { RichTechText } from '../../components/shared/RichTechText';
import { StudyBuddyMascot, type BuddyMood } from '../../components/shared/StudyBuddyMascot';
import { FlashcardDeckPicker } from '../../components/games/flashcards/FlashcardDeckPicker';
import { FlashcardSummaryScreen } from '../../components/games/flashcards/FlashcardSummaryScreen';
import type { StudyTrack } from '../../types/core';
import type {
  Flashcard,
  FlashcardDeckId,
  FlashcardDirection,
  SM2Quality,
} from '../../types/curriculum';

type ForgePhase = 'decks' | 'study' | 'summary';

interface ActiveStudyRound {
  deckFilter: FlashcardDeckFilter;
  direction: FlashcardDirection;
  queue: SessionFlashcard[];
  cursor: number;
  initialLength: number;
  isFreePractice: boolean;
  requeuedIds: string[];
  knownCount: number;
  againCount: number;
  xpEarned: number;
  streakInRound: number;
  lastQuality: SM2Quality | null;
}

const DECK_SHORT_CODE_MAP: Record<FlashcardDeckId, string> = {
  ports: 'PORTS',
  osi: 'OSI',
  ip_cidr: 'IP / CIDR',
  cli_sql: 'CLI / SQL',
  infra_sec: 'INFRA',
  wiso_ihk: 'WISO',
  custom: 'CUSTOM',
};

export function FlashcardForgeGame() {
  const { state, setActiveView, launchGame, rateFlashcard } = useGameStore();
  const { t, l, language } = useTranslation();
  const isDe = language === 'de';

  const [phase, setPhase] = useState<ForgePhase>('decks');
  const [trackFilter, setTrackFilter] = useState<StudyTrack>(state.settings.studyTrack);
  const [direction, setDirection] = useState<FlashcardDirection>('normal');
  const [roundSize, setRoundSize] = useState<FlashcardRoundSize>(15);
  const [flipped, setFlipped] = useState(false);
  const [round, setRound] = useState<ActiveStudyRound | null>(null);

  // Build unified card catalog (156 core cards + user-saved custom cards from Rapid Quiz)
  const { coreCards, customCards, allFilteredCards } = useMemo(() => {
    const core = CORE_FLASHCARDS.filter((card) =>
      examPartMatchesTrack(card.examPart, trackFilter)
    );
    const coreIds = new Set(CORE_FLASHCARDS.map((c) => c.id));
    const custom: Flashcard[] = [];

    for (const sm of Object.values(state.sm2Cards)) {
      if (!coreIds.has(sm.id) && sm.customFront && sm.customBack) {
        const examPart = sm.examPart ?? 'AP1/AP2';
        if (examPartMatchesTrack(examPart, trackFilter)) {
          custom.push({
            id: sm.id,
            deckId: 'custom',
            moduleId: sm.moduleId ?? 'M1',
            examPart,
            front: sm.customFront,
            back: sm.customBack,
            examTip: sm.customTip ?? {
              de: 'Aus dem Rapid Quiz gespeichert',
              en: 'Saved from Rapid Quiz',
            },
          });
        }
      }
    }

    return {
      coreCards: core,
      customCards: custom,
      allFilteredCards: [...core, ...custom],
    };
  }, [state.sm2Cards, trackFilter]);

  const cardsByDeck = useMemo(() => {
    const map: Record<Exclude<FlashcardDeckId, 'custom'>, Flashcard[]> = {
      ports: [],
      osi: [],
      ip_cidr: [],
      cli_sql: [],
      infra_sec: [],
      wiso_ihk: [],
    };
    for (const card of coreCards) {
      if (card.deckId && card.deckId !== 'custom') {
        map[card.deckId].push(card);
      }
    }
    return map;
  }, [coreCards]);

  const allStats = useMemo(
    () => computeDeckStats(allFilteredCards, state.sm2Cards),
    [allFilteredCards, state.sm2Cards]
  );

  const deckStats = useMemo(() => {
    const result = {} as Record<Exclude<FlashcardDeckId, 'custom'>, DeckProgressStats>;
    for (const deck of FLASHCARD_DECKS) {
      result[deck.id] = computeDeckStats(cardsByDeck[deck.id], state.sm2Cards);
    }
    return result;
  }, [cardsByDeck, state.sm2Cards]);

  const customStats = useMemo(
    () => computeDeckStats(customCards, state.sm2Cards),
    [customCards, state.sm2Cards]
  );

  const getDeckCards = useCallback(
    (deckFilter: FlashcardDeckFilter): Flashcard[] => {
      if (deckFilter === 'ALL') return allFilteredCards;
      if (deckFilter === 'custom') return customCards;
      return cardsByDeck[deckFilter];
    },
    [allFilteredCards, cardsByDeck, customCards]
  );

  const getDeckTitle = useCallback(
    (deckFilter: FlashcardDeckFilter): string => {
      if (deckFilter === 'ALL') {
        return isDe ? 'Alle Decks · Zufalls-Mix' : 'All Decks · Random Mix';
      }
      if (deckFilter === 'custom') {
        return isDe ? 'Eigene Quiz-Karten' : 'Saved Quiz Cards';
      }
      const meta = FLASHCARD_DECKS.find((d) => d.id === deckFilter);
      return meta ? l(meta.title) : deckFilter;
    },
    [isDe, l]
  );

  const startRound = useCallback(
    (
      deckFilter: FlashcardDeckFilter,
      overrideDirection?: FlashcardDirection,
      overrideSize?: FlashcardRoundSize
    ) => {
      const targetDir = overrideDirection ?? direction;
      const targetSize = overrideSize ?? roundSize;
      const pool = getDeckCards(deckFilter);
      if (pool.length === 0) return;

      const { queue, isFreePractice } = buildFlashcardSessionQueue({
        cards: pool,
        sm2Cards: state.sm2Cards,
        roundSize: targetSize,
        direction: targetDir,
        fillWithPractice: true,
      });

      if (queue.length === 0) return;

      if (overrideDirection) setDirection(overrideDirection);
      if (overrideSize) setRoundSize(overrideSize);

      setFlipped(false);
      setRound({
        deckFilter,
        direction: targetDir,
        queue,
        cursor: 0,
        initialLength: queue.length,
        isFreePractice,
        requeuedIds: [],
        knownCount: 0,
        againCount: 0,
        xpEarned: 0,
        streakInRound: 0,
        lastQuality: null,
      });
      setPhase('study');
    },
    [direction, getDeckCards, roundSize, state.sm2Cards]
  );

  const currentItem = round && round.cursor < round.queue.length ? round.queue[round.cursor] : null;
  const currentCard = currentItem?.card ?? null;
  const currentSm2 = currentCard
    ? state.sm2Cards[currentCard.id] ?? createInitialSm2State(currentCard.id)
    : null;
  const intervals = currentSm2 ? previewSm2Intervals(currentSm2) : null;

  const isCurrentRetry = Boolean(
    round &&
      currentCard &&
      round.requeuedIds.includes(currentCard.id) &&
      round.cursor > round.queue.findIndex((item) => item.card.id === currentCard.id)
  );

  const handleRate = useCallback(
    (quality: SM2Quality) => {
      if (!round || !currentItem) return;

      const passed = quality >= 3;
      if (passed) audioEngine.playCorrect();
      else audioEngine.playWrong();

      rateFlashcard(currentItem.card.id, quality);
      setFlipped(false);

      const xpDelta = passed ? 20 : 8;
      let nextQueue = round.queue;
      let nextRequeuedIds = round.requeuedIds;

      // Re-queue "Again" cards once ~3 cards later so they stick right inside this round
      if (quality === 0 && !round.requeuedIds.includes(currentItem.card.id)) {
        const retryItem = resolveFlashcardSides(currentItem.card, round.direction);
        const insertAt = Math.min(round.cursor + 4, round.queue.length);
        nextQueue = [
          ...round.queue.slice(0, insertAt),
          retryItem,
          ...round.queue.slice(insertAt),
        ];
        nextRequeuedIds = [...round.requeuedIds, currentItem.card.id];
      }

      const nextCursor = round.cursor + 1;
      const updatedRound: ActiveStudyRound = {
        ...round,
        queue: nextQueue,
        cursor: nextCursor,
        requeuedIds: nextRequeuedIds,
        knownCount: round.knownCount + (passed ? 1 : 0),
        againCount: round.againCount + (passed ? 0 : 1),
        xpEarned: round.xpEarned + xpDelta,
        streakInRound: passed ? round.streakInRound + 1 : 0,
        lastQuality: quality,
      };

      setRound(updatedRound);
      if (nextCursor >= nextQueue.length) {
        setPhase('summary');
      }
    },
    [currentItem, rateFlashcard, round]
  );

  // Keyboard shortcuts during active study: Space to flip, 1-4 to rate
  useEffect(() => {
    if (phase !== 'study' || !state.settings.keyboardShortcuts || !currentItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        audioEngine.playClick();
        setFlipped((f) => !f);
      } else if (flipped) {
        if (e.key === '1') handleRate(0);
        else if (e.key === '2') handleRate(3);
        else if (e.key === '3') handleRate(4);
        else if (e.key === '4') handleRate(5);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentItem, flipped, handleRate, phase, state.settings.keyboardShortcuts]);

  // Phase 1: Deck Picker
  if (phase === 'decks' || !round) {
    return (
      <FlashcardDeckPicker
        language={language}
        l={l}
        backLabel={t('backToHub')}
        trackAllLabel={t('trackAll')}
        trackFilter={trackFilter}
        direction={direction}
        roundSize={roundSize}
        allStats={allStats}
        deckStats={deckStats}
        customStats={customStats}
        onBack={() => setActiveView('game-hub')}
        onChangeTrack={setTrackFilter}
        onChangeDirection={setDirection}
        onChangeRoundSize={setRoundSize}
        onStartDeck={(deck) => startRound(deck)}
      />
    );
  }

  // Phase 3: Round Summary
  if (phase === 'summary' || !currentItem || !currentCard || !intervals) {
    return (
      <FlashcardSummaryScreen
        language={language}
        deckTitle={getDeckTitle(round.deckFilter)}
        direction={round.direction}
        roundSize={roundSize}
        knownCount={round.knownCount}
        againCount={round.againCount}
        xpEarned={round.xpEarned}
        onNextRound={() => startRound(round.deckFilter)}
        onFlipDirectionAndStart={(nextDir) => startRound(round.deckFilter, nextDir)}
        onBackToDecks={() => setPhase('decks')}
      />
    );
  }

  // Phase 2: Active Study Round
  const deckTitle = getDeckTitle(round.deckFilter);
  const progressPct = Math.min(100, Math.round((round.cursor / Math.max(1, round.queue.length)) * 100));
  const directionLabel =
    round.direction === 'normal'
      ? isDe
        ? 'Normal'
        : 'Normal'
      : round.direction === 'reverse'
        ? isDe
          ? 'Umgekehrt'
          : 'Reverse'
        : isDe
          ? 'Gemischt'
          : 'Mixed';

  // Fips dynamic companion mood & calm coaching line
  let buddyMood: BuddyMood = 'happy';
  let buddyLine = isDe
    ? 'Kurz überlegen, dann aufdecken — ehrliches Einschätzen bringt am meisten.'
    : 'Pause briefly, recall mentally, then flip — honest self-rating works best.';

  if (round.lastQuality === 0) {
    buddyMood = 'calm';
    buddyLine = isDe
      ? 'Kein Problem — die Karte kommt in ein paar Schritten nochmal kurz vorbei.'
      : 'No worries — that card will loop back shortly so it sticks.';
  } else if (round.streakInRound >= 5) {
    buddyMood = 'celebrate';
    buddyLine = isDe
      ? `${round.streakInRound} Karten in Folge gewusst — richtig starker Lern-Flow!`
      : `${round.streakInRound} cards known in a row — awesome study flow!`;
  } else if (round.streakInRound >= 3) {
    buddyMood = 'proud';
    buddyLine = isDe
      ? `${round.streakInRound} am Stück direkt gewusst — das sitzt immer besser!`
      : `${round.streakInRound} straight recalls — building rock-solid memory!`;
  } else if (currentItem.isReversed) {
    buddyMood = 'happy';
    buddyLine = isDe
      ? 'Umgekehrte Richtung aktiv — so sitzt der Fakt aus beiden Blickwinkeln.'
      : 'Reverse recall active — locking the fact in from both directions.';
  }

  const cardDeckShortCode = currentCard.deckId
    ? DECK_SHORT_CODE_MAP[currentCard.deckId]
    : currentCard.moduleId;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Study Top HUD */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setPhase('decks');
            }}
            className="inline-flex items-center gap-2 min-h-[40px] lg:min-h-0 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {isDe ? 'Decks' : 'Decks'}
          </button>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">{deckTitle}</span>
            <span aria-hidden="true">·</span>
            <span>{directionLabel}</span>
            {round.isFreePractice && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  {isDe ? 'Freies Üben' : 'Free Practice'}
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="font-mono font-bold tabular-nums text-slate-800 dark:text-slate-100">
              {round.cursor + 1} / {round.queue.length}
            </span>
          </div>
        </div>

        {/* Clean Progress Track */}
        <div className="w-full h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%`, backgroundColor: 'var(--accent-primary)' }}
          />
        </div>
      </div>

      {/* Compact Fips Companion Whisper */}
      <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl surface-inset">
        <div className="shrink-0">
          <StudyBuddyMascot size={38} mood={buddyMood} />
        </div>
        <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-snug">
          {buddyLine}
        </p>
      </div>

      {/* Optional Leech Card Notice */}
      {currentSm2 && isLeechCard(currentSm2) && (
        <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-800 dark:text-amber-100">
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            {isDe
              ? `Hartnäckige Karte (${currentSm2.lapses} Fehlversuche): Kurz im Unterricht nachlesen spart Zeit.`
              : `Persistent card (${currentSm2.lapses} lapses): A quick lesson glance helps it click.`}
          </span>
          <button
            type="button"
            onClick={() => launchGame('lessons')}
            className="btn-secondary px-3 py-1.5 rounded-lg text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            {isDe ? 'Zum Unterricht' : 'Open Classroom'}
          </button>
        </div>
      )}

      {/* 3D Flipping Blitz-Karte */}
      <div className="perspective-1000">
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setFlipped((f) => !f);
          }}
          className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-3xl cursor-pointer"
        >
          <div
            className={`relative w-full min-h-[300px] sm:min-h-[310px] transition-transform duration-500 transform-style-3d ${
              flipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front Face */}
            <div className="absolute inset-0 backface-hidden p-6 sm:p-8 overflow-y-auto rounded-3xl surface-card flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {cardDeckShortCode}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentCard.moduleId}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      currentCard.examPart === 'AP1'
                        ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                        : currentCard.examPart === 'AP2'
                          ? 'text-sky-600 dark:text-cyan-400 font-semibold'
                          : 'text-slate-600 dark:text-slate-300'
                    }
                  >
                    {currentCard.examPart}
                  </span>
                </span>

                <span className="flex items-center gap-2">
                  {isCurrentRetry && (
                    <span className="text-amber-600 dark:text-amber-400 font-semibold">
                      {isDe ? 'Wiederholung' : 'Retry'}
                    </span>
                  )}
                  {currentItem.isReversed && (
                    <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 font-semibold">
                      <ArrowLeftRight className="w-3 h-3" />
                      {isDe ? 'Umgekehrt' : 'Reverse'}
                    </span>
                  )}
                </span>
              </div>

              <div className="my-auto py-8 text-center">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 leading-snug tracking-tight">
                  <RichTechText text={l(currentItem.prompt)} />
                </h2>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <RotateCw className="w-3.5 h-3.5" />
                <span>{isDe ? 'Antwort aufdecken' : 'Reveal Answer'}</span>
                <KeyboardHint keys="Space" />
              </div>
            </div>

            {/* Back Face */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 p-6 sm:p-8 overflow-y-auto rounded-3xl surface-card border-[var(--accent-border)] flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="truncate font-semibold text-slate-500 dark:text-slate-400">
                  {l(currentItem.prompt)}
                </span>
                <span className="text-slate-400 dark:text-slate-500 shrink-0">
                  {cardDeckShortCode} · {currentCard.examPart}
                </span>
              </div>

              <div className="my-auto py-5 text-center space-y-5">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-50 leading-snug">
                  <RichTechText text={l(currentItem.answer)} />
                </p>

                <div className="pt-4 border-t border-slate-200/70 dark:border-slate-700/60 max-w-xl mx-auto">
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold text-amber-600 dark:text-amber-400 mr-1.5">
                      {isDe ? 'Merke:' : 'Tip:'}
                    </span>
                    <RichTechText text={l(currentItem.tip)} />
                  </p>
                </div>
              </div>

              <div className="text-center text-xs text-slate-500 dark:text-slate-400">
                {isDe ? 'Wie sicher wusstest du es?' : 'How well did you recall it?'}
                <span className="hidden lg:inline"> [1–4]</span>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Bottom Reveal / SM-2 Rating Controls */}
      {flipped ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(
            [
              {
                q: 0 as SM2Quality,
                label: t('rateAgain'),
                key: '1',
                Icon: RotateCcw,
                accent: 'hover:border-rose-500/60 text-rose-600 dark:text-rose-300',
              },
              {
                q: 3 as SM2Quality,
                label: t('rateHard'),
                key: '2',
                Icon: HelpCircle,
                accent: 'hover:border-amber-500/60 text-amber-600 dark:text-amber-300',
              },
              {
                q: 4 as SM2Quality,
                label: t('rateGood'),
                key: '3',
                Icon: Check,
                accent: 'hover:border-sky-500/60 text-sky-600 dark:text-cyan-300',
              },
              {
                q: 5 as SM2Quality,
                label: t('rateEasy'),
                key: '4',
                Icon: Sparkles,
                accent: 'hover:border-emerald-500/60 text-emerald-600 dark:text-emerald-300',
              },
            ] as const
          ).map(({ q, label, key, Icon, accent }) => (
            <button
              key={q}
              type="button"
              onClick={() => handleRate(q)}
              className={`min-h-[64px] p-3.5 rounded-2xl surface-card transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${accent}`}
            >
              <div className="inline-flex items-center gap-1.5 text-sm font-bold">
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {formatReviewInterval(intervals[q], language)}
                <span className="hidden lg:inline font-mono"> · [{key}]</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setFlipped(true);
            }}
            className="btn-accent w-full sm:w-auto min-h-[48px] sm:min-h-0 px-7 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
            {isDe ? 'Antwort aufdecken' : 'Reveal Answer'}
          </button>
        </div>
      )}
    </div>
  );
}
