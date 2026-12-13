import { useMemo, useState } from 'react';
import { ChevronDown, Filter, RotateCcw, Search, TableProperties, X } from 'lucide-react';
import {
  CHEAT_SHEETS,
  CHEAT_SHEET_CATEGORIES,
  type CheatSheetCategory,
} from '../data/cheatSheets';
import { CHEAT_SHEET_ROWS_EN } from '../data/cheatSheetsEn';
import { examPartMatchesTrack } from '../engine/masteryEngine';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import type { StudyTrack } from '../types/core';

export function CheatSheetView() {
  const { state } = useGameStore();
  const { t, l, language } = useTranslation();
  const [query, setQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<StudyTrack>(state.settings.studyTrack);
  const [categoryFilter, setCategoryFilter] = useState<CheatSheetCategory | 'ALL'>('ALL');
  const [activeSheetId, setActiveSheetId] = useState<string>('ALL');

  const normalized = query.trim().toLowerCase();

  const trackScopedSheets = useMemo(
    () => CHEAT_SHEETS.filter((sheet) => examPartMatchesTrack(sheet.examPart, trackFilter)),
    [trackFilter]
  );

  const availableCategories = useMemo(
    () =>
      CHEAT_SHEET_CATEGORIES.map((cat) => ({
        ...cat,
        count: trackScopedSheets.filter((s) => s.category === cat.id).length,
      })).filter((cat) => cat.count > 0),
    [trackScopedSheets]
  );

  const categoryScopedSheets = useMemo(
    () =>
      categoryFilter === 'ALL'
        ? trackScopedSheets
        : trackScopedSheets.filter((sheet) => sheet.category === categoryFilter),
    [categoryFilter, trackScopedSheets]
  );

  const filteredSheets = useMemo(() => {
    return categoryScopedSheets
      .filter((sheet) => activeSheetId === 'ALL' || sheet.id === activeSheetId)
      .map((sheet) => {
        const localizedRows =
          language === 'en' && CHEAT_SHEET_ROWS_EN[sheet.id]
            ? CHEAT_SHEET_ROWS_EN[sheet.id]
            : sheet.rows;
        if (!normalized) return { ...sheet, rows: localizedRows };
        const titleMatches =
          l(sheet.title).toLowerCase().includes(normalized) ||
          l(sheet.subtitle).toLowerCase().includes(normalized);
        if (titleMatches) return { ...sheet, rows: localizedRows };

        const matchingRows = localizedRows.filter((row) =>
          row.some((cell) => cell.toLowerCase().includes(normalized))
        );
        return { ...sheet, rows: matchingRows };
      })
      .filter((sheet) => sheet.rows.length > 0);
  }, [activeSheetId, categoryScopedSheets, l, language, normalized]);

  const hasActiveFilters =
    query.trim().length > 0 ||
    trackFilter !== 'ALL' ||
    categoryFilter !== 'ALL' ||
    activeSheetId !== 'ALL';

  const resetFilters = () => {
    setQuery('');
    setTrackFilter('ALL');
    setCategoryFilter('ALL');
    setActiveSheetId('ALL');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-[28px] font-bold text-slate-900 dark:text-slate-50 tracking-tight">
            {t('cheatSheetsTitle')}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
            {t('cheatSheetsSubtitle')}
          </p>
        </div>

        <div className="segmented-rail inline-flex items-center p-0.5 rounded-xl">
          {(['ALL', 'AP1', 'AP2'] as StudyTrack[]).map((tr) => {
            const active = trackFilter === tr;
            return (
              <button
                key={tr}
                type="button"
                onClick={() => {
                  setTrackFilter(tr);
                  setCategoryFilter('ALL');
                  setActiveSheetId('ALL');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? `segmented-btn-active ${
                        tr === 'AP1'
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : tr === 'AP2'
                          ? 'text-sky-700 dark:text-cyan-300'
                          : ''
                      }`
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tr === 'ALL' ? t('trackAll') : tr}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact Dropdown & Search Filter Toolbar */}
      <section className="surface-card rounded-2xl p-4 space-y-3.5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchReference')}
              aria-label={t('searchReference')}
              className="w-full pl-10 pr-9 py-2.5 rounded-xl surface-inset text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 border border-slate-200/80 dark:border-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/40"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={language === 'de' ? 'Suche leeren' : 'Clear search'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Dropdown */}
          <div className="md:col-span-3 relative">
            <Filter className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value as CheatSheetCategory | 'ALL');
                setActiveSheetId('ALL');
              }}
              aria-label={language === 'de' ? 'Kategorie wählen' : 'Select category'}
              className="w-full appearance-none pl-9 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#161C2C] text-sm font-medium text-slate-800 dark:text-slate-100 border border-slate-200/90 dark:border-white/[0.1] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/40 cursor-pointer"
            >
              <option value="ALL">
                {t('allCategories')} ({trackScopedSheets.length})
              </option>
              {availableCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {l(cat.label)} ({cat.count})
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Specific Table / Sheet Dropdown */}
          <div className="md:col-span-4 relative">
            <TableProperties className="w-3.5 h-3.5 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={activeSheetId}
              onChange={(e) => setActiveSheetId(e.target.value)}
              aria-label={language === 'de' ? 'Tabelle direkt wählen' : 'Jump to table'}
              className="w-full appearance-none pl-9 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#161C2C] text-sm font-medium text-slate-800 dark:text-slate-100 border border-slate-200/90 dark:border-white/[0.1] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/40 cursor-pointer"
            >
              <option value="ALL">
                {language === 'de' ? 'Alle Tabellen anzeigen' : 'Show all tables'} (
                {categoryScopedSheets.length})
              </option>
              {categoryScopedSheets.map((sheet) => (
                <option key={sheet.id} value={sheet.id}>
                  {l(sheet.title).split('(')[0].trim()}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Clean Summary & Reset Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-white/[0.06] text-xs text-slate-600 dark:text-slate-400">
          <span className="font-mono tabular-nums">
            {filteredSheets.length} / {trackScopedSheets.length}{' '}
            {language === 'de' ? 'Tabellen angezeigt' : 'tables shown'}
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline cursor-pointer"
              style={{ color: 'var(--accent-primary)' }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'de' ? 'Filter zurücksetzen' : 'Reset filters'}</span>
            </button>
          )}
        </div>
      </section>

      {/* Reference Tables */}
      <div className="space-y-6">
        {filteredSheets.length === 0 ? (
          <div className="surface-card rounded-2xl p-8 text-center space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <p>
              {language === 'de'
                ? `Keine passenden Referenzeinträge für „${query}“ gefunden.`
                : `No matching reference entries found for "${query}".`}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              {language === 'de' ? 'Alle Tabellen anzeigen' : 'Show all tables'}
            </button>
          </div>
        ) : (
          filteredSheets.map((sheet) => (
            <section
              key={sheet.id}
              className="surface-card rounded-2xl overflow-hidden"
            >
              <div className="px-4 sm:px-6 py-4 border-b border-slate-200/80 dark:border-white/[0.06] flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-display text-base sm:text-[17px] font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                    {l(sheet.title)}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {l(sheet.subtitle)}
                  </p>
                </div>
                <span
                  className={`font-mono text-xs font-semibold ${
                    sheet.examPart === 'AP1'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : sheet.examPart === 'AP2'
                      ? 'text-sky-600 dark:text-cyan-400'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {sheet.examPart === 'AP1/AP2' ? 'IHK AP1 & AP2' : `IHK ${sheet.examPart}`}
                </span>
              </div>

              {/* Mobile Stacked Cards (< md) — Zero Horizontal Scrolling */}
              <div className="md:hidden divide-y divide-slate-200/80 dark:divide-white/[0.06]">
                {sheet.rows.map((row, rIdx) => (
                  <div key={rIdx} className="p-4 space-y-2 tabular-nums">
                    <div className="font-mono text-[13.5px] font-bold text-sky-700 dark:text-cyan-300 leading-snug break-words">
                      {row[0]}
                    </div>
                    <div className="space-y-1.5">
                      {row.slice(1).map((cell, offsetIdx) => {
                        const colIdx = offsetIdx + 1;
                        const colLabel = sheet.columns[colIdx] ? l(sheet.columns[colIdx]) : '';
                        const isLast = colIdx === row.length - 1;
                        return (
                          <div key={colIdx} className="text-xs leading-relaxed">
                            {colLabel && (
                              <span className="font-mono text-[10.5px] uppercase tracking-wider text-slate-500 mr-1.5">
                                {colLabel}:
                              </span>
                            )}
                            <span
                              className={
                                isLast
                                  ? 'text-slate-800 dark:text-slate-200 font-sans text-[13px]'
                                  : 'text-slate-900 dark:text-slate-100 font-mono break-words'
                              }
                            >
                              {cell}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tablet & Desktop Table (md+) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200/80 dark:border-white/[0.06] bg-slate-200/60 dark:bg-white/[0.025] text-[11px] font-mono uppercase tracking-[0.06em] text-slate-600 dark:text-slate-400">
                      {sheet.columns.map((col, idx) => (
                        <th key={idx} className="px-6 py-3 font-semibold whitespace-nowrap">
                          {l(col)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 dark:divide-white/[0.05] text-[13px] tabular-nums">
                    {sheet.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-200/70 dark:hover:bg-white/[0.025] transition-colors">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-6 py-3.5 leading-[1.6] ${
                              cIdx === 0
                                ? 'font-mono font-semibold text-sky-700 dark:text-cyan-300 whitespace-nowrap'
                                : cIdx === row.length - 1
                                ? 'text-slate-800 dark:text-slate-200 font-sans'
                                : 'text-slate-800 dark:text-slate-200 font-mono'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
