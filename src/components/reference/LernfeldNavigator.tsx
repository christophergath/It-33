import { ArrowUpRight, BookOpen, Table2 } from 'lucide-react';
import { CHEAT_SHEETS } from '../../data/cheatSheets';
import {
  IHK_LEXIKON_ENTRIES,
  IHK_OLDENBURG_LERNFELDER,
  type LernfeldId,
} from '../../data/ihkLexikon';
import { useTranslation } from '../../i18n/useTranslation';

interface LernfeldNavigatorProps {
  onOpenLernfeldInLexikon: (lf: LernfeldId) => void;
  onOpenSheet: (sheetId: string) => void;
}

export function LernfeldNavigator({
  onOpenLernfeldInLexikon,
  onOpenSheet,
}: LernfeldNavigatorProps) {
  const { l, language } = useTranslation();
  const isDe = language === 'de';

  const sheetById = Object.fromEntries(CHEAT_SHEETS.map((s) => [s.id, s]));

  const years: Array<{ year: 1 | 2 | 3; label: string; subtitle: string }> = [
    {
      year: 1,
      label: isDe ? '1. Ausbildungsjahr (LF 1 – LF 5)' : 'Year 1 (LF 1 – LF 5)',
      subtitle: isDe
        ? 'Gemeinsame Kernqualifikationen & Schwerpunkt für AP1 (Einrichten eines IT-Arbeitsplatzes, 20 %)'
        : 'Shared IT core foundations & primary scope for AP1 (20%)',
    },
    {
      year: 2,
      label: isDe ? '2. Ausbildungsjahr (LF 6 – LF 9)' : 'Year 2 (LF 6 – LF 9)',
      subtitle: isDe
        ? 'Übergang AP1 → AP2: Service Management (ITIL), CPS/IoT, Datenbanken/SQL & Enterprise-Netzwerke'
        : 'Transition AP1 → AP2: Service Management (ITIL), CPS/IoT, Databases/SQL & Enterprise Networking',
    },
    {
      year: 3,
      label: isDe ? '3. Ausbildungsjahr (LF 10 – LF 12)' : 'Year 3 (LF 10 – LF 12)',
      subtitle: isDe
        ? 'FISI-Vertiefung für AP2 Teil 1/2 & 50 %-Projektarbeit: Server/Cloud/Storage, Security & Kundensystemintegration'
        : 'FISI mastery for AP2 Part 1/2 & 50% Capstone: Servers/Cloud/Storage, Security & Client Integration',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            {isDe
              ? 'Rahmenlehrplan IHK Oldenburg — Fachinformatiker Systemintegration (AO 2020)'
              : 'IHK Oldenburg Curriculum — Systems Integration Specialist (AO 2020)'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {isDe
              ? 'Alle 12 KMK-Lernfelder (920 Unterrichtsstunden) direkt verknüpft mit passenden Lexikon-Artikeln und Nachschlage-Tabellen.'
              : 'All 12 official KMK learning fields (920 hours) linked directly to encyclopedia entries and reference tables.'}
          </p>
        </div>
        <div className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
          12 LF · 920 Std. · AP1 + AP2
        </div>
      </div>

      {years.map((yr) => {
        const lfs = IHK_OLDENBURG_LERNFELDER.filter((lf) => lf.year === yr.year);
        return (
          <section key={yr.year} className="space-y-4">
            <div className="space-y-0.5">
              <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50">
                {yr.label}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{yr.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lfs.map((lf) => {
                const lexCount = IHK_LEXIKON_ENTRIES.filter((e) =>
                  e.lernfelder.includes(lf.id)
                ).length;
                const linkedSheets = lf.sheetIds
                  .map((sid) => sheetById[sid])
                  .filter(Boolean)
                  .slice(0, 3);

                return (
                  <div
                    key={lf.id}
                    className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                        <span className="font-bold" style={{ color: 'var(--accent-primary)' }}>
                          {lf.id} · {lf.hours} Std.
                        </span>
                        <span>{lf.examRelevance.join(' · ')}</span>
                      </div>

                      <h4 className="font-display text-[15.5px] font-bold text-slate-900 dark:text-slate-50 leading-snug">
                        {lf.title}
                      </h4>

                      <ul className="space-y-1.5 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-4">
                        {lf.focusAreas.map((area, idx) => (
                          <li key={idx}>{area}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.07] space-y-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenLernfeldInLexikon(lf.id)}
                        className="w-full px-3.5 py-2 rounded-xl surface-inset border border-slate-200/80 dark:border-white/[0.09] hover:border-[color:var(--accent-border)] text-xs font-semibold text-slate-900 dark:text-slate-100 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen
                            className="w-3.5 h-3.5"
                            style={{ color: 'var(--accent-primary)' }}
                          />
                          <span>
                            {isDe
                              ? `${lexCount} Lexikon-Artikel zu ${lf.id} öffnen`
                              : `Open ${lexCount} encyclopedia entries for ${lf.id}`}
                          </span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>

                      {linkedSheets.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {linkedSheets.map((sh) => (
                            <button
                              key={sh.id}
                              type="button"
                              onClick={() => onOpenSheet(sh.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                            >
                              <Table2 className="w-3 h-3 text-slate-400 shrink-0" />
                              <span className="truncate max-w-[180px]">
                                {l(sh.title).split('(')[0].trim()}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
