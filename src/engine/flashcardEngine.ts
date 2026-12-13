import type { LocalizedText } from '../types/core';
import type {
  Flashcard,
  FlashcardDeckId,
  FlashcardDirection,
  SM2State,
} from '../types/curriculum';
import { shuffleArray } from './masteryEngine';
import { createInitialSm2State, isCardDue } from './sm2Engine';

export type FlashcardDeckFilter = 'ALL' | FlashcardDeckId;
export type FlashcardRoundSize = 10 | 15 | 25;

export interface FlashcardDeckMeta {
  id: Exclude<FlashcardDeckId, 'custom'>;
  title: LocalizedText;
  subtitle: LocalizedText;
  shortCode: string;
}

export const FLASHCARD_DECKS: FlashcardDeckMeta[] = [
  {
    id: 'ports',
    title: { de: 'Netzwerk-Ports & Protokolle', en: 'Network Ports & Protocols' },
    subtitle: {
      de: 'SSH, DNS, HTTP/S, RDP, SMB, Mail & Datenbank-Ports',
      en: 'SSH, DNS, HTTP/S, RDP, SMB, mail & database ports',
    },
    shortCode: 'PORTS',
  },
  {
    id: 'osi',
    title: { de: 'OSI-Modell komplett', en: 'OSI Model Mastery' },
    subtitle: {
      de: 'Schichten 1–7, Aufgaben, Geräte, PDUs & Protokolle',
      en: 'Layers 1–7, roles, devices, PDUs & protocols',
    },
    shortCode: 'OSI',
  },
  {
    id: 'ip_cidr',
    title: { de: 'IP-Bereiche, IPv6 & CIDR', en: 'IP Ranges, IPv6 & CIDR' },
    subtitle: {
      de: 'Private Netze, Subnetzmasken, Hosts & IPv6-Präfixe',
      en: 'Private ranges, subnet masks, hosts & IPv6 prefixes',
    },
    shortCode: 'IP / CIDR',
  },
  {
    id: 'cli_sql',
    title: { de: 'Linux, Windows & SQL', en: 'Linux, Windows & SQL' },
    subtitle: {
      de: 'Kurz-Befehle, Shortcuts, MMC-Konsolen & SQL-Grundlagen',
      en: 'Quick commands, shortcuts, MMC consoles & SQL basics',
    },
    shortCode: 'CLI / SQL',
  },
  {
    id: 'infra_sec',
    title: { de: 'RAID, Backup, Security & HW', en: 'RAID, Backup, Security & HW' },
    subtitle: {
      de: 'RAID-Level, 3-2-1-1-0, Krypto, USV, Ohm & Verkabelung',
      en: 'RAID levels, 3-2-1-1-0, crypto, UPS, Ohm & cabling',
    },
    shortCode: 'INFRA',
  },
  {
    id: 'wiso_ihk',
    title: { de: 'IHK-Begriffe, Recht & WiSo', en: 'IHK Terms, Law & WiSo' },
    subtitle: {
      de: 'RTO/RPO, DSGVO, AVV, BBiG, Verträge, AfA & ITIL',
      en: 'RTO/RPO, GDPR, DPA, contracts, depreciation & ITIL',
    },
    shortCode: 'WISO',
  },
];

export interface SessionFlashcard {
  card: Flashcard;
  prompt: LocalizedText;
  answer: LocalizedText;
  tip: LocalizedText;
  isReversed: boolean;
}

export interface DeckProgressStats {
  total: number;
  due: number;
  mastered: number;
  learning: number;
  masteryPct: number;
}

/**
 * Projects a Flashcard into its displayed prompt & answer respecting Normal / Reverse / Mixed direction.
 * Cards without reverseFront/reverseBack gracefully remain in Normal orientation.
 */
export function resolveFlashcardSides(
  card: Flashcard,
  direction: FlashcardDirection,
  rng: () => number = Math.random
): SessionFlashcard {
  const canReverse = Boolean(card.reverseFront && card.reverseBack);
  const wantReverse =
    canReverse && (direction === 'reverse' || (direction === 'mixed' && rng() >= 0.5));

  if (wantReverse && card.reverseFront && card.reverseBack) {
    return {
      card,
      prompt: card.reverseFront,
      answer: card.reverseBack,
      tip: card.examTip,
      isReversed: true,
    };
  }

  return {
    card,
    prompt: card.front,
    answer: card.back,
    tip: card.examTip,
    isReversed: false,
  };
}

/**
 * Builds a calm, fixed-size study round (e.g. 10 / 15 / 25 cards).
 * Prioritizes due SM-2 cards in shuffled order; if fewer than `roundSize` cards are due
 * and `fillWithPractice` is true, fills remaining slots with shuffled non-due cards so
 * learners can always jump into a crisp round without hitting a dead end.
 */
export function buildFlashcardSessionQueue(params: {
  cards: Flashcard[];
  sm2Cards: Record<string, SM2State>;
  roundSize: number;
  direction: FlashcardDirection;
  fillWithPractice?: boolean;
  today?: Date;
  rng?: () => number;
}): {
  queue: SessionFlashcard[];
  dueUsedCount: number;
  isFreePractice: boolean;
} {
  const {
    cards,
    sm2Cards,
    roundSize,
    direction,
    fillWithPractice = true,
    today = new Date(),
    rng = Math.random,
  } = params;

  if (cards.length === 0 || roundSize <= 0) {
    return { queue: [], dueUsedCount: 0, isFreePractice: false };
  }

  const due: Flashcard[] = [];
  const notDue: Flashcard[] = [];

  for (const card of cards) {
    const sm = sm2Cards[card.id] ?? createInitialSm2State(card.id, today);
    if (isCardDue(sm, today)) {
      due.push(card);
    } else {
      notDue.push(card);
    }
  }

  const target = Math.min(roundSize, cards.length);
  const picked: Flashcard[] = [];

  for (const c of shuffleArray(due, rng)) {
    if (picked.length >= target) break;
    picked.push(c);
  }

  const dueUsedCount = picked.length;
  const isFreePractice = dueUsedCount === 0;

  if (fillWithPractice && picked.length < target) {
    for (const c of shuffleArray(notDue, rng)) {
      if (picked.length >= target) break;
      picked.push(c);
    }
  }

  const queue = picked.map((card) => resolveFlashcardSides(card, direction, rng));
  return { queue, dueUsedCount, isFreePractice };
}

/**
 * Computes human-friendly mastery & due stats for any list of flashcards.
 */
export function computeDeckStats(
  cards: Flashcard[],
  sm2Cards: Record<string, SM2State>,
  today: Date = new Date()
): DeckProgressStats {
  let due = 0;
  let mastered = 0;
  let learning = 0;

  for (const card of cards) {
    const sm = sm2Cards[card.id] ?? createInitialSm2State(card.id, today);
    if (isCardDue(sm, today)) due += 1;
    if (sm.repetitions >= 2 && sm.interval >= 3) {
      mastered += 1;
    } else if (sm.repetitions >= 1 || (sm.lapses ?? 0) > 0) {
      learning += 1;
    }
  }

  const total = cards.length;
  const masteryPct = total > 0 ? Math.round((mastered / total) * 100) : 0;
  return { total, due, mastered, learning, masteryPct };
}

/**
 * Human-friendly SM-2 interval label (replaces terse "0d" / "4d" with natural DE/EN copy).
 */
export function formatReviewInterval(days: number, language: 'de' | 'en'): string {
  if (days <= 0) return language === 'de' ? 'nochmal' : 'again';
  if (days === 1) return language === 'de' ? '1 Tag' : '1 day';
  return language === 'de' ? `${days} Tage` : `${days} days`;
}
