import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, RotateCcw, Search, X } from 'lucide-react';
import {
  CHEAT_SHEETS,
  CHEAT_SHEET_CATEGORIES,
  type CheatSheetSection,
} from '../data/cheatSheets';
import { CHEAT_SHEET_ROWS_EN } from '../data/cheatSheetsEn';
import { IHK_LEXIKON_ENTRIES, type LernfeldId } from '../data/ihkLexikon';
import { examPartMatchesTrack } from '../engine/masteryEngine';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import type { StudyTrack } from '../types/core';
import { StudioPageHeader, StudioSegmentedTabs } from '../components/shared/StudioPrimitives';
import { IhkLexikonBrowser } from '../components/reference/IhkLexikonBrowser';
import { LernfeldNavigator } from '../components/reference/LernfeldNavigator';

type ReferenceTab = 'lexikon' | 'tables' | 'lernfelder';

export function CheatSheetView() {
  const { state } = useGameStore();
  const { t, l, language } = useTranslation();
  const isDe = language === 'de';

  const [activeTab, setActiveTab] = useState<ReferenceTab>('lexikon');
  const [lexikonLernfeld, setLexikonLernfeld] = useState<LernfeldId | 'all'>('all');

  // State for Formeln & Tabellen tab
  const [query, setQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<StudyTrack>(state.settings.studyTrack);
  const [selectedSheetId, setSelectedSheetId] = useState<string>(CHEAT_SHEETS[0]?.id ?? '');

  const normalized = query.trim().toLowerCase();

  const trackScopedSheets = useMemo(
    () => CHEAT_SHEETS.filter((sheet) => examPartMatchesTrack(sheet.examPart, trackFilter)),
    [trackFilter]
  );

  useEffect(() => {
    if (
      trackScopedSheets.length > 0 &&
      !trackScopedSheets.some((s) => s.id === selectedSheetId)
    ) {
      setSelectedSheetId(trackScopedSheets[0].id);
    }
  }, [selectedSheetId, trackScopedSheets]);

  const groupedCategories = useMemo(
    () =>
      CHEAT_SHEET_CATEGORIES.map((cat) => ({
        ...cat,
        sheets: trackScopedSheets.filter((s) => s.category === cat.id),
      })).filter((cat) => cat.sheets.length > 0),
    [trackScopedSheets]
  );

  const getLocalizedRows = (sheet: CheatSheetSection) =>
    language === 'en' && CHEAT_SHEET_ROWS_EN[sheet.id]
      ? CHEAT_SHEET_ROWS_EN[sheet.id]
      : sheet.rows;

  const searchResults = useMemo(() => {
    if (!normalized) return [];
    return trackScopedSheets
      .map((sheet) => {
        const localizedRows = getLocalizedRows(sheet);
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
  }, [l, language, normalized, trackScopedSheets]);

  const activeSheet = useMemo(() => {
    const found =
      trackScopedSheets.find((s) => s.id === selectedSheetId) ?? trackScopedSheets[0] ?? null;
    if (!found) return null;
    return { ...found, rows: getLocalizedRows(found) };
  }, [language, selectedSheetId, trackScopedSheets]);

  const handleOpenLernfeldInLexikon = (lf: LernfeldId) => {
    setLexikonLernfeld(lf);
    setActiveTab('lexikon');
  };

  const handleOpenSheetFromLernfeld = (sheetId: string) => {
    setTrackFilter('ALL');
    setQuery('');
    setSelectedSheetId(sheetId);
    setActiveTab('tables');
  };

  const renderTableCard = (sheet: CheatSheetSection) => (
    <section key={sheet.id} className="surface-card rounded-2xl overflow-hidden">
      <div className="px-5 sm:px-6 py-4 border-b border-slate-200/80 dark:border-white/[0.07] flex flex-wrap items-baseline justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-display text-base sm:text-[17px] font-semibold text-slate-900 dark:text-slate-50 tracking-tight">
            {l(sheet.title)}
          </h3>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
            {l(sheet.subtitle)}
          </p>
        </div>
        <span
          className={`font-mono text-[11.5px] font-semibold shrink-0 ${
            sheet.examPart === 'AP1'
              ? 'text-emerald-600 dark:text-emerald-400'
              : sheet.examPart === 'AP2'
                ? 'text-sky-600 dark:text-sky-400'
                : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {sheet.examPart === 'AP1/AP2' ? 'AP1 & AP2' : sheet.examPart}
        </span>
      </div>

      {/* Mobile Stacked Rows */}
      <div className="md:hidden divide-y divide-slate-200/75 dark:divide-white/[0.06]">
        {sheet.rows.map((row, rIdx) => (
          <div key={rIdx} className="px-5 py-3.5 space-y-1.5 tabular-nums">
            <div
              className="font-mono text-[13.5px] font-semibold leading-snug break-words"
              style={{ color: 'var(--accent-primary)' }}
            >
              {row[0]}
            </div>
            <div className="space-y-1">
              {row.slice(1).map((cell, offsetIdx) => {
                const colIdx = offsetIdx + 1;
                const colLabel = sheet.columns[colIdx] ? l(sheet.columns[colIdx]) : '';
                const isLast = colIdx === row.length - 1;
                return (
                  <div key={colIdx} className="text-xs leading-relaxed">
                    {colLabel && (
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-slate-400 mr-1.5">
                        {colLabel}:
                      </span>
                    )}
                    <span
                      className={
                        isLast
                          ? 'text-slate-700 dark:text-slate-300 font-sans text-[13px]'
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

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200/80 dark:border-white/[0.07] bg-slate-50/90 dark:bg-white/[0.02] text-[11px] font-mono uppercase tracking-[0.06em] text-slate-500 dark:text-slate-400">
              {sheet.columns.map((col, idx) => (
                <th key={idx} className="px-6 py-3 font-semibold whitespace-nowrap">
                  {l(col)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.05] text-[13.5px] tabular-nums">
            {sheet.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-[color:var(--bg-row-hover)] transition-colors"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-6 py-3.5 leading-relaxed ${
                      cIdx === 0
                        ? 'font-mono font-semibold whitespace-nowrap text-slate-900 dark:text-slate-50'
                        : cIdx === row.length - 1
                          ? 'text-slate-600 dark:text-slate-300 font-sans'
                          : 'text-slate-700 dark:text-slate-200 font-mono'
                    }`}
                    style={cIdx === 0 ? { color: 'var(--accent-primary)' } : undefined}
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
  );

  return (
    <div className="space-y-6 pb-10">
      <StudioPageHeader
        title={isDe ? 'IHK Oldenburg Formelsammlung & Lexikon' : t('cheatSheetsTitle')}
        subtitle={
          isDe
            ? `${IHK_LEXIKON_ENTRIES.length} ausführliche Fachartikel (A–Z) · ${CHEAT_SHEETS.length} Formeltabellen · Alle 12 FISI-Lernfelder (AO 2020)`
            : `${IHK_LEXIKON_ENTRIES.length} detailed A–Z encyclopedia articles · ${CHEAT_SHEETS.length} reference tables · All 12 FISI learning fields (AO 2020)`
        }
        actions={
          <StudioSegmentedTabs<ReferenceTab>
            ariaLabel={isDe ? 'Nachschlage-Modus' : 'Reference Mode'}
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { id: 'lexikon', label: isDe ? 'Lexikon A–Z' : 'A–Z Glossary' },
              {
                id: 'tables',
                label: isDe ? `Formeln & Tabellen (${CHEAT_SHEETS.length})` : `Tables (${CHEAT_SHEETS.length})`,
              },
              { id: 'lernfelder', label: isDe ? 'Lernfelder (1–12)' : 'Lernfelder (1–12)' },
            ]}
          />
        }
      />

      {/* TAB 1: MEGA-LEXIKON A–Z */}
      {activeTab === 'lexikon' && (
        <IhkLexikonBrowser
          initialLernfeld={lexikonLernfeld}
          onClearInitialLernfeld={() => setLexikonLernfeld('all')}
        />
      )}

      {/* TAB 2: FORMELN & TABELLEN (32 NACHSCHLAGE-TABELLEN) */}
      {activeTab === 'tables' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('searchReference')}
                aria-label={t('searchReference')}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl surface-card text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[color:var(--accent-border)]"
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

            <div className="flex items-center gap-2">
              <StudioSegmentedTabs
                ariaLabel="Track"
                value={trackFilter}
                onChange={setTrackFilter}
                items={[
                  { id: 'ALL', label: t('trackAll') },
                  { id: 'AP1', label: 'AP1' },
                  { id: 'AP2', label: 'AP2' },
                ]}
              />
            </div>

            {/* Mobile Table Switcher when not searching */}
            {!normalized && (
              <div className="relative lg:hidden">
                <select
                  value={selectedSheetId}
                  onChange={(e) => setSelectedSheetId(e.target.value)}
                  aria-label={isDe ? 'Tabelle wählen' : 'Choose table'}
                  className="w-full appearance-none surface-card rounded-xl pl-3.5 pr-9 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 cursor-pointer"
                >
                  {groupedCategories.map((cat) => (
                    <optgroup key={cat.id} label={l(cat.label)}>
                      {cat.sheets.map((sheet) => (
                        <option key={sheet.id} value={sheet.id}>
                          {l(sheet.title).split('(')[0].trim()}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            )}
          </div>

          {/* Live Search Results OR Master-Detail Focused View */}
          {normalized ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono tabular-nums">
                  {searchResults.length}{' '}
                  {isDe ? 'passende Tabellen' : 'matching tables'}
                </span>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="inline-flex items-center gap-1 font-semibold hover:underline cursor-pointer"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isDe ? 'Suche zurücksetzen' : 'Clear search'}</span>
                </button>
              </div>

              {searchResults.length === 0 ? (
                <div className="surface-card rounded-2xl p-10 text-center space-y-3 text-sm text-slate-500 dark:text-slate-400">
                  <p>
                    {isDe
                      ? `Keine Tabelleneinträge für „${query}“ gefunden.`
                      : `No table entries found for "${query}".`}
                  </p>
                </div>
              ) : (
                searchResults.map((sheet) => renderTableCard(sheet))
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              {/* Left Sticky Index Rail (Desktop) */}
              <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 surface-card rounded-2xl p-3 space-y-4 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
                {groupedCategories.map((cat) => (
                  <div key={cat.id} className="space-y-1">
                    <div className="px-2.5 pt-1 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      {l(cat.label)}
                    </div>
                    {cat.sheets.map((sheet) => {
                      const active = activeSheet?.id === sheet.id;
                      return (
                        <button
                          key={sheet.id}
                          type="button"
                          onClick={() => setSelectedSheetId(sheet.id)}
                          className={`w-full px-2.5 py-2 rounded-xl text-left text-[13px] transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'font-semibold text-slate-900 dark:text-slate-50'
                              : 'font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-[color:var(--bg-row-hover)]'
                          }`}
                          style={active ? { backgroundColor: 'var(--accent-soft)' } : undefined}
                        >
                          <span className="truncate">{l(sheet.title).split('(')[0].trim()}</span>
                          <span className="font-mono text-[10.5px] opacity-60 shrink-0 tabular-nums">
                            {sheet.rows.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </aside>

              {/* Right Focused Active Table */}
              <div className="lg:col-span-8 xl:col-span-9">
                {activeSheet ? renderTableCard(activeSheet) : null}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: LERNFELD-NAVIGATOR (LF 1 – LF 12 IHK OLDENBURG) */}
      {activeTab === 'lernfelder' && (
        <LernfeldNavigator
          onOpenLernfeldInLexikon={handleOpenLernfeldInLexikon}
          onOpenSheet={handleOpenSheetFromLernfeld}
        />
      )}
    </div>
  );
}
