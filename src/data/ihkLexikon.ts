import { LEXIKON_PART1_MATH_NET } from './lexikonPart1_MathNet';
import { LEXIKON_PART2_SYS_SEC } from './lexikonPart2_SysSec';
import { LEXIKON_PART3_DEV_BWL_IHK } from './lexikonPart3_DevBwlIhk';
import { LEXIKON_PART4_EXTENDED } from './lexikonPart4_ExtendedAtoZ';
import { LEXIKON_PART5_DEEP } from './lexikonPart5_DeepCurriculum';
import type {
  LernfeldId,
  LexikonCategory,
  LexikonEntry,
  LexikonExamTag,
} from './lexikonTypes';

export {
  IHK_OLDENBURG_LERNFELDER,
  LEXIKON_CATEGORIES,
  type LernfeldId,
  type LernfeldMeta,
  type LexikonCategory,
  type LexikonCategoryMeta,
  type LexikonEntry,
  type LexikonExamTag,
} from './lexikonTypes';

/**
 * Full alphabetically sorted IHK Oldenburg FISI (AO 2020) Encyclopedia / Mega-Lexikon.
 * Every entry covers exact formulas/syntax, worked IHK examples, exam traps, Lernfelder (LF 1–LF 12), and cross-references.
 */
export const IHK_LEXIKON_ENTRIES: LexikonEntry[] = [
  ...LEXIKON_PART1_MATH_NET,
  ...LEXIKON_PART2_SYS_SEC,
  ...LEXIKON_PART3_DEV_BWL_IHK,
  ...LEXIKON_PART4_EXTENDED,
  ...LEXIKON_PART5_DEEP,
].sort((a, b) => a.term.localeCompare(b.term, 'de', { sensitivity: 'base' }));

export const LEXIKON_BY_ID: Record<string, LexikonEntry> = Object.fromEntries(
  IHK_LEXIKON_ENTRIES.map((entry) => [entry.id, entry])
);

export const LEXIKON_ALPHABET: string[] = [
  '0–9',
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
];

export interface LexikonFilterOptions {
  query?: string;
  category?: LexikonCategory | 'all';
  examPart?: LexikonExamTag | 'all';
  lernfeld?: LernfeldId | 'all';
  letter?: string | 'all';
  bookmarkedOnly?: boolean;
  bookmarkIds?: Set<string>;
}

export function filterLexikonEntries(
  entries: LexikonEntry[],
  opts: LexikonFilterOptions
): LexikonEntry[] {
  const q = (opts.query ?? '').trim().toLowerCase();

  return entries.filter((e) => {
    if (opts.category && opts.category !== 'all' && e.category !== opts.category) {
      return false;
    }
    if (opts.examPart && opts.examPart !== 'all' && !e.examParts.includes(opts.examPart)) {
      return false;
    }
    if (opts.lernfeld && opts.lernfeld !== 'all' && !e.lernfelder.includes(opts.lernfeld)) {
      return false;
    }
    if (opts.letter && opts.letter !== 'all' && e.letter !== opts.letter) {
      return false;
    }
    if (opts.bookmarkedOnly && opts.bookmarkIds && !opts.bookmarkIds.has(e.id)) {
      return false;
    }
    if (!q) return true;

    const haystack = [
      e.term,
      ...(e.aliases ?? []),
      e.shortDef,
      e.deepDive,
      e.formulaOrSyntax ?? '',
      e.workedExample ?? '',
      e.examTrap ?? '',
      ...e.lernfelder,
      ...e.examParts,
    ]
      .join(' ')
      .toLowerCase();

    // Support multi-word AND search (e.g. "LF 9 VLAN" or "USV cos")
    const tokens = q.split(/\s+/).filter(Boolean);
    return tokens.every((tok) => haystack.includes(tok));
  });
}
