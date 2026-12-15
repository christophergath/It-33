import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Lock,
  LockOpen,
  RotateCcw,
  Search,
  Shield,
  Sparkles,
} from 'lucide-react';
import { OSI_LAYERS, OSI_PORT_MATRIX } from '../../data/osiPortMatrix';
import { getTransportShortLabel, searchPortExplorer } from '../../engine/osiPortEngine';
import { useTranslation } from '../../i18n/useTranslation';
import { getLayerTheme } from './OsiLayerVisuals';
import type { OsiPortEntry, OsiSecurityKind, OsiTransportType } from '../../types/games';

interface OsiPortExplorerProps {
  initialLayerFilter?: number | 'all';
}

export function OsiPortExplorer({ initialLayerFilter = 'all' }: OsiPortExplorerProps) {
  const { l, language } = useTranslation();
  const [query, setQuery] = useState('');
  const [layerFilter, setLayerFilter] = useState<number | 'all'>(initialLayerFilter);
  const [transportFilter, setTransportFilter] = useState<OsiTransportType | 'all'>('all');
  const [securityFilter, setSecurityFilter] = useState<OsiSecurityKind | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const entryMap = useMemo(
    () => new Map<string, OsiPortEntry>(OSI_PORT_MATRIX.map((e) => [e.id, e])),
    []
  );

  const results = useMemo(
    () =>
      searchPortExplorer(
        OSI_PORT_MATRIX,
        {
          query,
          layer: layerFilter,
          transport: transportFilter,
          security: securityFilter,
        },
        language
      ),
    [query, layerFilter, transportFilter, securityFilter, language]
  );

  const hasActiveFilter =
    query.trim().length > 0 ||
    layerFilter !== 'all' ||
    transportFilter !== 'all' ||
    securityFilter !== 'all';

  const resetFilters = () => {
    setQuery('');
    setLayerFilter('all');
    setTransportFilter('all');
    setSecurityFilter('all');
  };

  return (
    <div className="space-y-5">
      {/* Search + Compact Filter Bar */}
      <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === 'de'
                  ? 'Suche nach Port (443, 53, 3389), Protokoll (SSH, ARP) oder Thema (Mail, VPN)...'
                  : 'Search port (443, 53, 3389), protocol (SSH, ARP), or topic (mail, VPN)...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl surface-inset text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
            />
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="btn-secondary px-3.5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'de' ? 'Filter zurücksetzen' : 'Reset filters'}</span>
            </button>
          )}
        </div>

        {/* Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          {/* OSI Layer Filter */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'OSI-Schicht' : 'OSI Layer'}
            </div>
            <div className="flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setLayerFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer transition-colors ${
                  layerFilter === 'all'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'surface-inset text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {language === 'de' ? 'Alle' : 'All'}
              </button>
              {[...OSI_LAYERS].reverse().map((layer) => {
                const active = layerFilter === layer.layer;
                const theme = getLayerTheme(layer.layer);
                return (
                  <button
                    key={layer.layer}
                    type="button"
                    onClick={() => setLayerFilter(active ? 'all' : layer.layer)}
                    className={`px-2 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer transition-colors border ${
                      active
                        ? `${theme.surfaceTint} ${theme.activeBorder} ${theme.badgeText}`
                        : 'border-transparent surface-inset text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {layer.shortCode}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Transport Filter */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Transport' : 'Transport'}
            </div>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: 'all', label: language === 'de' ? 'Alle' : 'All' },
                  { id: 'TCP', label: 'TCP' },
                  { id: 'UDP', label: 'UDP' },
                  { id: 'TCP/UDP', label: 'TCP & UDP' },
                  { id: 'NONE', label: language === 'de' ? 'Kein Port' : 'No Port' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTransportFilter(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold cursor-pointer transition-colors ${
                    transportFilter === opt.id
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'surface-inset text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Security Filter */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {language === 'de' ? 'Sicherheit' : 'Security'}
            </div>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: 'all', label: language === 'de' ? 'Alle' : 'All' },
                  { id: 'encrypted', label: language === 'de' ? 'Verschlüsselt' : 'Encrypted' },
                  { id: 'cleartext', label: language === 'de' ? 'Klartext' : 'Cleartext' },
                  { id: 'infrastructure', label: language === 'de' ? 'Infrastruktur' : 'Infra' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSecurityFilter(opt.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    securityFilter === opt.id
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'surface-inset text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-mono tabular-nums font-semibold">
          {results.length} / {OSI_PORT_MATRIX.length}{' '}
          {language === 'de' ? 'IHK-Einträge angezeigt' : 'IHK entries shown'}
        </span>
        <span>
          {language === 'de'
            ? 'Zeile anklicken für IHK-Prüfungstipp & Eselsbrücke'
            : 'Click any row for IHK exam tip & mnemonic'}
        </span>
      </div>

      {/* Scannable Reference List */}
      {results.length === 0 ? (
        <div className="surface-card rounded-3xl p-10 text-center space-y-3">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {language === 'de'
              ? 'Keine Protokolle für diese Filterkombination gefunden.'
              : 'No protocols match your current filters.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
          >
            {language === 'de' ? 'Alle Einträge anzeigen' : 'Show all entries'}
          </button>
        </div>
      ) : (
        <div className="surface-card rounded-3xl overflow-hidden divide-y divide-slate-200/80 dark:divide-white/[0.06]">
          {/* Table Header (Desktop) */}
          <div className="hidden md:grid md:grid-cols-12 gap-3 px-5 py-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-50/80 dark:bg-white/[0.02]">
            <div className="col-span-2">{language === 'de' ? 'Port' : 'Port'}</div>
            <div className="col-span-3">{language === 'de' ? 'Protokoll' : 'Protocol'}</div>
            <div className="col-span-2">{language === 'de' ? 'Transport & OSI' : 'Transport & OSI'}</div>
            <div className="col-span-4">{language === 'de' ? 'Einsatzzweck' : 'Purpose'}</div>
            <div className="col-span-1 text-right">{language === 'de' ? 'Status' : 'Status'}</div>
          </div>

          {results.map((entry) => {
            const theme = getLayerTheme(entry.osiLayer);
            const isExpanded = expandedId === entry.id;
            const partner = entry.pairedProtocolId
              ? entryMap.get(entry.pairedProtocolId)
              : undefined;

            return (
              <div key={entry.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                  className="w-full text-left px-4 sm:px-5 py-3.5 hover:bg-slate-50/90 dark:hover:bg-white/[0.025] transition-colors cursor-pointer"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-3 items-center">
                    {/* Port */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-start gap-2">
                      <span className="font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-50">
                        {entry.portNumber === 'Kein Port'
                          ? language === 'de'
                            ? 'Kein Port'
                            : 'No Port'
                          : entry.portNumber}
                      </span>
                      <span
                        className={`md:hidden font-mono text-[11px] font-bold px-2 py-0.5 rounded-md ${theme.badgeBg} ${theme.badgeText}`}
                      >
                        L{entry.osiLayer}
                      </span>
                    </div>

                    {/* Protocol + Full Name */}
                    <div className="md:col-span-3 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-50 truncate">
                          {entry.protocol}
                        </span>
                        {entry.ihkCore && (
                          <span className="text-[10px] font-mono font-semibold text-sky-700 dark:text-sky-300 shrink-0">
                            IHK
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {l(entry.fullName)}
                      </div>
                    </div>

                    {/* Transport & OSI Layer */}
                    <div className="md:col-span-2 flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {l(getTransportShortLabel(entry.transport))}
                      </span>
                      <span className="text-slate-300 dark:text-slate-600">·</span>
                      <span
                        className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md ${theme.badgeBg} ${theme.badgeText}`}
                      >
                        L{entry.osiLayer}
                      </span>
                    </div>

                    {/* Description */}
                    <div className="md:col-span-4 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-snug">
                      {l(entry.description)}
                    </div>

                    {/* Security Status + Chevron */}
                    <div className="md:col-span-1 flex items-center justify-between md:justify-end gap-2">
                      <span className="inline-flex items-center gap-1 text-xs">
                        {entry.security === 'encrypted' ? (
                          <Lock
                            className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                            aria-label={language === 'de' ? 'Verschlüsselt' : 'Encrypted'}
                          />
                        ) : entry.security === 'cleartext' ? (
                          <LockOpen
                            className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400"
                            aria-label={language === 'de' ? 'Klartext' : 'Cleartext'}
                          />
                        ) : (
                          <Shield
                            className="w-3.5 h-3.5 text-slate-400"
                            aria-label={language === 'de' ? 'Infrastruktur' : 'Infrastructure'}
                          />
                        )}
                        <span className="md:hidden text-slate-500 dark:text-slate-400">
                          {entry.security === 'encrypted'
                            ? language === 'de'
                              ? 'Verschlüsselt'
                              : 'Encrypted'
                            : entry.security === 'cleartext'
                              ? language === 'de'
                                ? 'Klartext'
                                : 'Cleartext'
                              : language === 'de'
                                ? 'Infrastruktur'
                                : 'Infra'}
                        </span>
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Expanded IHK Tip & Security Pair */}
                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-4 pt-1 bg-slate-50/70 dark:bg-white/[0.015] space-y-2.5">
                    <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-relaxed">
                      <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold">
                          {language === 'de' ? 'IHK-Merktipp: ' : 'IHK Tip: '}
                        </span>
                        {l(entry.ihkTip)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pl-6">
                      <span className="font-mono">{l(entry.osiLabel)}</span>
                      <span>·</span>
                      <span className="font-mono">{entry.port}</span>
                      {partner && (
                        <>
                          <span>·</span>
                          <button
                            type="button"
                            onClick={() => {
                              setQuery(partner.protocol);
                              setLayerFilter('all');
                              setTransportFilter('all');
                              setSecurityFilter('all');
                              setExpandedId(partner.id);
                            }}
                            className="inline-flex items-center gap-1 font-semibold text-sky-700 dark:text-sky-300 hover:underline cursor-pointer"
                          >
                            <span>
                              {entry.security === 'cleartext'
                                ? language === 'de'
                                  ? `Sicheres Gegenstück: ${partner.protocol} (${partner.portNumber})`
                                  : `Secure pair: ${partner.protocol} (${partner.portNumber})`
                                : language === 'de'
                                  ? `Unsicheres Gegenstück: ${partner.protocol} (${partner.portNumber})`
                                  : `Cleartext pair: ${partner.protocol} (${partner.portNumber})`}
                            </span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
