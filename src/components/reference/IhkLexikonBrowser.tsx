import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Calculator,
  Copy,
  Link2,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  filterLexikonEntries,
  IHK_LEXIKON_ENTRIES,
  IHK_OLDENBURG_LERNFELDER,
  LEXIKON_ALPHABET,
  LEXIKON_BY_ID,
  LEXIKON_CATEGORIES,
  type LernfeldId,
  type LexikonCategory,
  type LexikonEntry,
  type LexikonExamTag,
} from '../../data/ihkLexikon';
import { useTranslation } from '../../i18n/useTranslation';

const BOOKMARKS_KEY = 'it33_ihk_lexikon_bookmarks_v1';

function loadBookmarks(): string[] {
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

interface IhkLexikonBrowserProps {
  initialLernfeld?: LernfeldId | 'all';
  onClearInitialLernfeld?: () => void;
}

const EXAM_TAGS: Array<{ id: LexikonExamTag | 'all'; label: string }> = [
  { id: 'all', label: 'Alle Teile' },
  { id: 'AP1', label: 'AP1' },
  { id: 'AP2-T1', label: 'AP2 Teil 1' },
  { id: 'AP2-T2', label: 'AP2 Teil 2' },
  { id: 'WiSo', label: 'WiSo' },
  { id: 'Projekt', label: 'Projekt' },
];

export function IhkLexikonBrowser({
  initialLernfeld = 'all',
  onClearInitialLernfeld,
}: IhkLexikonBrowserProps) {
  const { l, language } = useTranslation();
  const isDe = language === 'de';

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<LexikonCategory | 'all'>('all');
  const [examPart, setExamPart] = useState<LexikonExamTag | 'all'>('all');
  const [lernfeld, setLernfeld] = useState<LernfeldId | 'all'>(initialLernfeld);
  const [letter, setLetter] = useState<string | 'all'>('all');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadBookmarks());
  const [selectedId, setSelectedId] = useState<string>(IHK_LEXIKON_ENTRIES[0]?.id ?? '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (initialLernfeld !== 'all') {
      setLernfeld(initialLernfeld);
      setCategory('all');
      setExamPart('all');
      setLetter('all');
      setBookmarkedOnly(false);
      setQuery('');
    }
  }, [initialLernfeld]);

  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  // Entries filtered by everything EXCEPT letter so the A-Z bar knows which letters have matches
  const entriesWithoutLetter = useMemo(
    () =>
      filterLexikonEntries(IHK_LEXIKON_ENTRIES, {
        query,
        category,
        examPart,
        lernfeld,
        bookmarkedOnly,
        bookmarkIds: bookmarkSet,
      }),
    [bookmarkedOnly, bookmarkSet, category, examPart, lernfeld, query]
  );

  const availableLetters = useMemo(
    () => new Set(entriesWithoutLetter.map((e) => e.letter)),
    [entriesWithoutLetter]
  );

  const filteredEntries = useMemo(
    () =>
      letter === 'all'
        ? entriesWithoutLetter
        : entriesWithoutLetter.filter((e) => e.letter === letter),
    [entriesWithoutLetter, letter]
  );

  useEffect(() => {
    if (filteredEntries.length > 0 && !filteredEntries.some((e) => e.id === selectedId)) {
      setSelectedId(filteredEntries[0].id);
    }
  }, [filteredEntries, selectedId]);

  const activeEntry: LexikonEntry | null = useMemo(() => {
    return (
      filteredEntries.find((e) => e.id === selectedId) ??
      filteredEntries[0] ??
      null
    );
  }, [filteredEntries, selectedId]);

  const activeIndex = activeEntry
    ? filteredEntries.findIndex((e) => e.id === activeEntry.id)
    : -1;

  const groupedByLetter = useMemo(() => {
    const map = new Map<string, LexikonEntry[]>();
    for (const entry of filteredEntries) {
      const bucket = map.get(entry.letter) ?? [];
      bucket.push(entry);
      map.set(entry.letter, bucket);
    }
    return Array.from(map.entries());
  }, [filteredEntries]);

  const categoryMap = useMemo(
    () => Object.fromEntries(LEXIKON_CATEGORIES.map((c) => [c.id, c])),
    []
  );

  const hasActiveFilters =
    query.trim().length > 0 ||
    category !== 'all' ||
    examPart !== 'all' ||
    lernfeld !== 'all' ||
    letter !== 'all' ||
    bookmarkedOnly;

  const resetAllFilters = () => {
    setQuery('');
    setCategory('all');
    setExamPart('all');
    setLernfeld('all');
    setLetter('all');
    setBookmarkedOnly(false);
    onClearInitialLernfeld?.();
  };

  const jumpToEntry = (targetId: string) => {
    const target = LEXIKON_BY_ID[targetId];
    if (!target) return;
    if (!filteredEntries.some((e) => e.id === targetId)) {
      resetAllFilters();
    }
    setSelectedId(targetId);
  };

  const handleCopyFormula = (entry: LexikonEntry) => {
    if (!entry.formulaOrSyntax) return;
    navigator.clipboard?.writeText(entry.formulaOrSyntax).catch(() => {});
    setCopiedId(entry.id);
    window.setTimeout(() => setCopiedId((prev) => (prev === entry.id ? null : prev)), 1800);
  };

  return (
    <div className="space-y-5">
      {/* Search + Filters Bar */}
      <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          {/* Full-text Multi-Token Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isDe
                  ? 'Im gesamten IHK-Lexikon suchen (z. B. VLSM, USV, § 622, 3NF, LF 9, Kerberos, AfA)…'
                  : 'Search entire IHK encyclopedia (e.g. VLSM, UPS, 3NF, LF 9, Kerberos, GDPR)…'
              }
              aria-label={isDe ? 'Im IHK-Lexikon suchen' : 'Search IHK encyclopedia'}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl surface-inset border border-slate-200/90 dark:border-white/[0.1] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[color:var(--accent-primary)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={isDe ? 'Suche leeren' : 'Clear search'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Lernfeld Selector + Exam Part Selector + Bookmarks Toggle */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
            <select
              value={lernfeld}
              onChange={(e) => {
                setLernfeld(e.target.value as LernfeldId | 'all');
                if (e.target.value === 'all') onClearInitialLernfeld?.();
              }}
              aria-label={isDe ? 'Nach Lernfeld filtern' : 'Filter by Lernfeld'}
              className="surface-inset border border-slate-200/90 dark:border-white/[0.1] rounded-xl px-3 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer focus:outline-none focus:border-[color:var(--accent-primary)]"
            >
              <option value="all">{isDe ? 'Alle Lernfelder (LF 1–12)' : 'All Lernfelder (LF 1–12)'}</option>
              {IHK_OLDENBURG_LERNFELDER.map((lf) => (
                <option key={lf.id} value={lf.id}>
                  {lf.id} · {lf.title.slice(0, 34)}…
                </option>
              ))}
            </select>

            <select
              value={examPart}
              onChange={(e) => setExamPart(e.target.value as LexikonExamTag | 'all')}
              aria-label={isDe ? 'Nach Prüfungsteil filtern' : 'Filter by exam part'}
              className="surface-inset border border-slate-200/90 dark:border-white/[0.1] rounded-xl px-3 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-200 cursor-pointer focus:outline-none focus:border-[color:var(--accent-primary)]"
            >
              {EXAM_TAGS.map((tag) => (
                <option key={tag.id} value={tag.id}>
                  {tag.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setBookmarkedOnly((v) => !v)}
              className={`px-3 py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                bookmarkedOnly
                  ? 'border-[color:var(--accent-border)] text-slate-900 dark:text-slate-50'
                  : 'surface-inset border-slate-200/90 dark:border-white/[0.1] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
              style={bookmarkedOnly ? { backgroundColor: 'var(--accent-soft)' } : undefined}
            >
              <Bookmark className={`w-3.5 h-3.5 ${bookmarkedOnly ? 'fill-current' : ''}`} />
              <span>
                {isDe ? 'Gemerkt' : 'Saved'} ({bookmarks.length})
              </span>
            </button>
          </div>
        </div>

        {/* Domain Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              category === 'all'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {isDe ? 'Alle Gebiete' : 'All Domains'}
          </button>
          {LEXIKON_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06] hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {l(cat.shortLabel)}
              </button>
            );
          })}
        </div>

        {/* A–Z Encyclopedia Jump Bar */}
        <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="A bis Z Index">
            <button
              type="button"
              onClick={() => setLetter('all')}
              className={`px-2 py-1 rounded-md font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                letter === 'all'
                  ? 'text-slate-900 dark:text-slate-50'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
              style={letter === 'all' ? { backgroundColor: 'var(--accent-soft)' } : undefined}
            >
              A–Z
            </button>
            {LEXIKON_ALPHABET.map((ch) => {
              const hasItems = availableLetters.has(ch);
              const active = letter === ch;
              return (
                <button
                  key={ch}
                  type="button"
                  disabled={!hasItems}
                  onClick={() => setLetter(active ? 'all' : ch)}
                  className={`min-w-[26px] px-1.5 py-1 rounded-md font-mono text-[11px] font-semibold transition-colors ${
                    active
                      ? 'text-slate-900 dark:text-slate-50 cursor-pointer'
                      : hasItems
                        ? 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06] cursor-pointer'
                        : 'text-slate-300 dark:text-slate-700 cursor-not-allowed'
                  }`}
                  style={active ? { backgroundColor: 'var(--accent-soft)' } : undefined}
                >
                  {ch}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
            <span>
              {filteredEntries.length} / {IHK_LEXIKON_ENTRIES.length}{' '}
              {isDe ? 'Einträge' : 'entries'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 font-sans font-semibold hover:underline cursor-pointer"
                style={{ color: 'var(--accent-primary)' }}
              >
                <RotateCcw className="w-3 h-3" />
                <span>{isDe ? 'Zurücksetzen' : 'Reset'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredEntries.length === 0 ? (
        <div className="surface-card rounded-2xl p-10 text-center space-y-3">
          <BookOpen className="w-7 h-7 mx-auto text-slate-400" />
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {isDe
              ? 'Keine Lexikon-Artikel für diese Filterkombination gefunden.'
              : 'No encyclopedia entries match the current filters.'}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
          >
            {isDe ? 'Alle Filter zurücksetzen' : 'Reset all filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Mobile Quick Article Switcher */}
          <div className="lg:hidden">
            <select
              value={activeEntry?.id ?? ''}
              onChange={(e) => setSelectedId(e.target.value)}
              aria-label={isDe ? 'Lexikon-Begriff wählen' : 'Choose glossary term'}
              className="w-full surface-card rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100 cursor-pointer"
            >
              {groupedByLetter.map(([grpLetter, items]) => (
                <optgroup key={grpLetter} label={grpLetter}>
                  {items.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.term}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Left Sticky Alphabetical Encyclopedia Index (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-4 surface-card rounded-2xl p-3 space-y-4 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
            {groupedByLetter.map(([grpLetter, items]) => (
              <div key={grpLetter} className="space-y-1">
                <div className="px-2.5 pt-1 flex items-center justify-between text-[11px] font-mono font-bold text-slate-400 dark:text-slate-500">
                  <span>{grpLetter}</span>
                  <span className="tabular-nums">{items.length}</span>
                </div>
                {items.map((item) => {
                  const active = activeEntry?.id === item.id;
                  const saved = bookmarkSet.has(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className={`w-full px-2.5 py-2 rounded-xl text-left transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                        active
                          ? 'text-slate-900 dark:text-slate-50 font-semibold'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50 hover:bg-[color:var(--bg-row-hover)]'
                      }`}
                      style={active ? { backgroundColor: 'var(--accent-soft)' } : undefined}
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] leading-snug line-clamp-2">{item.term}</div>
                        <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-0.5 truncate">
                          {item.lernfelder.join(' · ')}
                        </div>
                      </div>
                      {saved && (
                        <Bookmark
                          className="w-3.5 h-3.5 shrink-0 mt-0.5 fill-current"
                          style={{ color: 'var(--accent-primary)' }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </aside>

          {/* Right Rich Encyclopedia Article Detail */}
          {activeEntry && (
            <article className="lg:col-span-8 xl:col-span-8 surface-card rounded-2xl overflow-hidden">
              {/* Article Header */}
              <div className="px-6 sm:px-8 py-6 border-b border-slate-200/80 dark:border-white/[0.08] space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    {/* Unboxed typographic metadata (Zero-Pill discipline) */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400 font-mono">
                      <span className="font-semibold" style={{ color: 'var(--accent-primary)' }}>
                        {categoryMap[activeEntry.category]
                          ? l(categoryMap[activeEntry.category].shortLabel)
                          : activeEntry.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeEntry.lernfelder.join(', ')}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeEntry.examParts.join(' / ')}</span>
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight leading-snug text-balance">
                      {activeEntry.term}
                    </h2>

                    {activeEntry.aliases && activeEntry.aliases.length > 0 && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold">
                          {isDe ? 'Stichworte / Synonyme: ' : 'Keywords / Aliases: '}
                        </span>
                        {activeEntry.aliases.join(' · ')}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(activeEntry.id)}
                    aria-label={isDe ? 'Artikel merken' : 'Bookmark article'}
                    className={`px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      bookmarkSet.has(activeEntry.id)
                        ? 'border-[color:var(--accent-border)] text-slate-900 dark:text-slate-50'
                        : 'border-slate-200/90 dark:border-white/[0.1] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                    style={
                      bookmarkSet.has(activeEntry.id)
                        ? { backgroundColor: 'var(--accent-soft)' }
                        : undefined
                    }
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${bookmarkSet.has(activeEntry.id) ? 'fill-current' : ''}`}
                    />
                    <span className="hidden sm:inline">
                      {bookmarkSet.has(activeEntry.id)
                        ? isDe
                          ? 'Gemerkt'
                          : 'Saved'
                        : isDe
                          ? 'Merken'
                          : 'Save'}
                    </span>
                  </button>
                </div>

                {/* Crisp Lead Definition */}
                <p className="text-[15px] sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed pt-1">
                  {activeEntry.shortDef}
                </p>
              </div>

              {/* Article Body */}
              <div className="px-6 sm:px-8 py-6 space-y-6">
                {/* Deep Dive Explanation */}
                <section className="space-y-2">
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
                    {isDe ? 'Ausführliche Erklärung (IHK Oldenburg / ZPA)' : 'Detailed Explanation'}
                  </h3>
                  <p className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-[1.72] max-w-[74ch]">
                    {activeEntry.deepDive}
                  </p>
                </section>

                {/* Formula / Syntax / Reference Block */}
                {activeEntry.formulaOrSyntax && (
                  <section className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
                        {isDe ? 'Formeln, Syntax & Merksätze' : 'Formulas, Syntax & Rules'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => handleCopyFormula(activeEntry)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer"
                      >
                        {copiedId === activeEntry.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-emerald-600 dark:text-emerald-400">
                              {isDe ? 'Kopiert' : 'Copied'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{isDe ? 'Kopieren' : 'Copy'}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="surface-inset border border-slate-200/80 dark:border-white/[0.08] rounded-xl p-4 font-mono text-[13px] leading-relaxed text-slate-900 dark:text-slate-100 overflow-x-auto whitespace-pre-wrap tabular-nums">
                      {activeEntry.formulaOrSyntax}
                    </pre>
                  </section>
                )}

                {/* Worked IHK Example */}
                {activeEntry.workedExample && (
                  <section className="rounded-xl border border-slate-200/90 dark:border-white/[0.08] bg-slate-50/70 dark:bg-white/[0.02] p-4 sm:p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.06em] text-slate-700 dark:text-slate-200">
                      <Calculator
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: 'var(--accent-primary)' }}
                      />
                      <span>
                        {isDe ? 'IHK-Praxisbeispiel & Rechenweg' : 'Worked IHK Exam Example'}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line font-mono tabular-nums">
                      {activeEntry.workedExample}
                    </p>
                  </section>
                )}

                {/* Exam Trap Warning */}
                {activeEntry.examTrap && (
                  <section className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] dark:bg-amber-500/[0.08] p-4 sm:p-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.06em] text-amber-800 dark:text-amber-300">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>{isDe ? 'Typische IHK-Prüfungsfalle' : 'Classic IHK Exam Trap'}</span>
                    </div>
                    <p className="text-[13.5px] text-amber-950 dark:text-amber-100/90 leading-relaxed">
                      {activeEntry.examTrap}
                    </p>
                  </section>
                )}

                {/* Cross-References ("Siehe auch") */}
                {activeEntry.relatedIds && activeEntry.relatedIds.length > 0 && (
                  <section className="pt-4 border-t border-slate-200/80 dark:border-white/[0.07] space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
                      <Link2 className="w-3.5 h-3.5" />
                      <span>{isDe ? 'Verwandte Lexikon-Artikel' : 'Related Entries'}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeEntry.relatedIds
                        .map((rid) => LEXIKON_BY_ID[rid])
                        .filter((x): x is LexikonEntry => Boolean(x))
                        .map((rel) => (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => jumpToEntry(rel.id)}
                            className="px-3 py-1.5 rounded-lg surface-inset border border-slate-200/80 dark:border-white/[0.09] hover:border-[color:var(--accent-border)] text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                          >
                            {rel.term.split('(')[0].trim()}
                          </button>
                        ))}
                    </div>
                  </section>
                )}

                {/* Prev / Next Navigation Footer */}
                <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.07] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={activeIndex <= 0}
                    onClick={() => {
                      if (activeIndex > 0) setSelectedId(filteredEntries[activeIndex - 1].id);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{isDe ? 'Vorheriger Begriff' : 'Previous'}</span>
                  </button>
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {activeIndex + 1} / {filteredEntries.length}
                  </span>
                  <button
                    type="button"
                    disabled={activeIndex < 0 || activeIndex >= filteredEntries.length - 1}
                    onClick={() => {
                      if (activeIndex >= 0 && activeIndex < filteredEntries.length - 1) {
                        setSelectedId(filteredEntries[activeIndex + 1].id);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-50 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>{isDe ? 'Nächster Begriff' : 'Next'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
