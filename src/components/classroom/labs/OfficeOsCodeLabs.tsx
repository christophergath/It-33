import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Database,
  FileSpreadsheet,
  FileText,
  FolderTree,
  Presentation,
  RotateCcw,
  Shield,
  SkipForward,
  Terminal,
  XCircle,
} from 'lucide-react';
import {
  computeChmodMatrix,
  computeWindowsEffectiveAccess,
  type ChmodTriad,
  type WinPermLevel,
} from '../../../engine/classroomLabEngines';
import { audioEngine } from '../../../engine/audioEngine';
import { useTranslation } from '../../../i18n/useTranslation';

/* ============================================================================
 * LAB 8: INTERACTIVE EXCEL FORMULA & $A$1 SANDBOX
 * ============================================================================ */

const EXCEL_ROWS = [
  { row: 2, item: 'Laptop Pro 14', qty: 3, price: 950 },
  { row: 3, item: '24-Port Switch', qty: 1, price: 420 },
  { row: 4, item: 'Cat6A Patchkabel', qty: 20, price: 6 },
  { row: 5, item: 'USV 1500 VA', qty: 2, price: 340 },
];

type ExcelFormulaId = 'sum' | 'if' | 'vlookup' | 'abs_good' | 'abs_bad';

export function ExcelFormulaLab({ preset }: { preset?: string }) {
  const { language } = useTranslation();
  const [formulaId, setFormulaId] = useState<ExcelFormulaId>(
    preset === 'vlookup' ? 'vlookup' : 'abs_good'
  );
  const [vatPct, setVatPct] = useState(19);

  const rowTotals = EXCEL_ROWS.map((r) => r.qty * r.price);
  const grandTotal = rowTotals.reduce((a, b) => a + b, 0);

  const formulas: {
    id: ExcelFormulaId;
    label: string;
    code: string;
    result: string;
    highlightRows: number[];
    highlightVat?: boolean;
    isError?: boolean;
    explainDe: string;
    explainEn: string;
  }[] = [
    {
      id: 'sum',
      label: 'SUMME',
      code: '=SUMME(D2:D5)',
      result: `${grandTotal.toLocaleString('de-DE')} €`,
      highlightRows: [2, 3, 4, 5],
      explainDe: 'Addiert alle Einzel-Summen im Bereich D2 bis D5 automatisch — auch wenn sich eine Menge ändert!',
      explainEn: 'Sums all line totals in range D2:D5 automatically whenever quantities change.',
    },
    {
      id: 'if',
      label: 'WENN',
      code: '=WENN(D2>=500; "5% Rabatt"; "Standard")',
      result: rowTotals[0] >= 500 ? '"5% Rabatt"' : '"Standard"',
      highlightRows: [2],
      explainDe: 'Prüft eine Bedingung (wie ein Türsteher): Ist D2 (2.850 €) ≥ 500? JA → gibt den DANN-Wert aus, sonst den SONST-Wert.',
      explainEn: 'Checks a condition: Is D2 (2,850 €) >= 500? TRUE returns the first branch, FALSE returns the second.',
    },
    {
      id: 'vlookup',
      label: 'SVERWEIS',
      code: '=SVERWEIS("24-Port Switch"; A2:D5; 4; FALSCH)',
      result: `${rowTotals[1]} €`,
      highlightRows: [3],
      explainDe: 'Sucht „24-Port Switch“ in Spalte 1 (A2:D5), liefert Spalte 4 (Gesamtpreis = 420 €). FALSCH erzwingt exakte Übereinstimmung!',
      explainEn: 'Searches "24-Port Switch" in column 1 of A2:D5 and returns column 4 (420 €). FALSE enforces exact match!',
    },
    {
      id: 'abs_good',
      label: 'Absolut ($B$1)',
      code: '=D2 * (1 + $B$1)',
      result: `${Math.round(rowTotals[0] * (1 + vatPct / 100)).toLocaleString('de-DE')} € (Zeile 3: ${Math.round(rowTotals[1] * (1 + vatPct / 100))} €)`,
      highlightRows: [2, 3],
      highlightVat: true,
      explainDe: 'Mit $B$1 ist die MwSt-Zelle festgenagelt! Beim Runterziehen auf D3 bleibt $B$1 exakt stehen — keine Fehler!',
      explainEn: 'With $B$1 locked, dragging down to row 3 keeps referencing the exact VAT cell B1!',
    },
    {
      id: 'abs_bad',
      label: 'Ohne $ (Falle!)',
      code: '=D3 * (1 + B2)',
      result: '#WERT! (B2 ist "3" oder Text!)',
      highlightRows: [3],
      isError: true,
      explainDe: 'Klassische Excel-Falle: Ohne $-Zeichen rutscht B1 beim Runterziehen auf B2 mit — die Berechnung geht kaputt!',
      explainEn: 'Classic Excel trap: Without $ signs, B1 shifts down to B2 when autofilling — breaking the calculation!',
    },
  ];

  const active = formulas.find((f) => f.id === formulaId) ?? formulas[0];

  return (
    <div className="space-y-4" data-testid="lab-excel-sandbox">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {formulas.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setFormulaId(f.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-all cursor-pointer ${
                formulaId === f.id
                  ? 'btn-accent border-transparent'
                  : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.18]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-600 dark:text-slate-400">Zelle $B$1 (MwSt):</span>
          <input
            type="range"
            min={7}
            max={25}
            value={vatPct}
            onChange={(e) => setVatPct(Number(e.target.value))}
            className="w-24 accent-[var(--accent-primary)] cursor-pointer"
          />
          <span style={{ color: 'var(--accent-primary)' }} className="font-bold tabular-nums">
            {vatPct} %
          </span>
        </div>
      </div>

      {/* Formula Bar */}
      <div className="surface-inset rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="text-slate-500">fx</span>
          <span className="text-slate-900 dark:text-slate-100 font-bold">{active.code}</span>
        </div>
        <div
          className={`font-bold tabular-nums ${
            active.isError ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
          }`}
        >
          = {active.result}
        </div>
      </div>

      {/* Mini Spreadsheet Grid */}
      <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-white/[0.08]">
        <table className="w-full text-xs font-mono border-collapse">
          <thead>
            <tr className="bg-slate-100 dark:bg-black/30 text-slate-600 dark:text-slate-400 border-b border-slate-200/80 dark:border-white/[0.08]">
              <th className="p-2 text-left w-10">#</th>
              <th className="p-2 text-left">{language === 'de' ? 'A (Artikel)' : 'A (Item)'}</th>
              <th className="p-2 text-right">{language === 'de' ? 'B (Menge)' : 'B (Qty)'}</th>
              <th className="p-2 text-right">{language === 'de' ? 'C (Einzel €)' : 'C (Unit €)'}</th>
              <th className="p-2 text-right">D (=B*C)</th>
            </tr>
          </thead>
          <tbody>
            <tr
              className={`border-b border-slate-200/80 dark:border-white/[0.06] ${
                active.highlightVat ? 'bg-amber-500/15 text-amber-800 dark:text-amber-200' : 'bg-slate-100/70 dark:bg-black/15 text-slate-600 dark:text-slate-400'
              }`}
            >
              <td className="p-2 text-slate-500">1</td>
              <td className="p-2">{language === 'de' ? 'MwSt-Satz' : 'VAT Rate'}</td>
              <td className="p-2 text-right font-bold tabular-nums">
                {vatPct} % {active.highlightVat ? '← $B$1' : ''}
              </td>
              <td className="p-2 text-right text-slate-600">—</td>
              <td className="p-2 text-right text-slate-600">—</td>
            </tr>
            {EXCEL_ROWS.map((r, idx) => {
              const hl = active.highlightRows.includes(r.row);
              return (
                <tr
                  key={r.row}
                  className={`border-b border-slate-200/80 dark:border-white/[0.06] last:border-b-0 transition-colors ${
                    hl ? 'bg-slate-200/60 dark:bg-white/[0.07] text-slate-900 dark:text-slate-50' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <td className="p-2 text-slate-500">{r.row}</td>
                  <td className="p-2">{r.item}</td>
                  <td className="p-2 text-right tabular-nums">{r.qty}</td>
                  <td className="p-2 text-right tabular-nums">{r.price} €</td>
                  <td
                    className="p-2 text-right font-bold tabular-nums"
                    style={hl ? { color: 'var(--accent-primary)' } : undefined}
                  >
                    {rowTotals[idx]} €
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div
        className={`rounded-xl p-3.5 text-xs leading-relaxed flex items-start gap-2 border ${
          active.isError
            ? 'bg-rose-500/10 border-rose-500/35 text-rose-800 dark:text-rose-200'
            : 'surface-inset text-slate-800 dark:text-slate-200'
        }`}
      >
        {active.isError ? (
          <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
        ) : (
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
        )}
        <span>{language === 'de' ? active.explainDe : active.explainEn}</span>
      </div>
    </div>
  );
}

/* ============================================================================
 * LAB 9: WORD & POWERPOINT IHK BEFORE/AFTER HOTSPOT INSPECTOR
 * ============================================================================ */

export function OfficeInspectorLab({ preset }: { preset?: string }) {
  const { language } = useTranslation();
  const [tool, setTool] = useState<'word' | 'ppt'>(preset === 'ppt' ? 'ppt' : 'word');
  const [quality, setQuality] = useState<'bad' | 'good'>('good');

  return (
    <div className="space-y-4" data-testid="lab-office-inspector">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="segmented-rail p-1 rounded-xl inline-flex gap-1">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setTool('word');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              tool === 'word' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'Word (IHK-Doku)' : 'Word (IHK Docs)'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setTool('ppt');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              tool === 'ppt' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Presentation className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'PowerPoint (15 Min.)' : 'PowerPoint (15 min)'}</span>
          </button>
        </div>

        <div className="segmented-rail p-1 rounded-xl inline-flex gap-1">
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setQuality('bad');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              quality === 'bad' ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {language === 'de' ? 'So nicht (Note 5)' : 'Avoid (Fail)'}
          </button>
          <button
            type="button"
            onClick={() => {
              audioEngine.playClick();
              setQuality('good');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              quality === 'good' ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {language === 'de' ? 'IHK-Bestnote (Note 1)' : 'IHK Grade 1'}
          </button>
        </div>
      </div>

      {/* Live Preview Mockup + Examiner Feedback */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div
          className={`lg:col-span-7 rounded-2xl p-5 border space-y-3 ${
            quality === 'good'
              ? 'surface-inset border-emerald-500/35'
              : 'bg-rose-950/15 border-rose-500/35'
          }`}
        >
          {tool === 'word' ? (
            quality === 'good' ? (
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between text-[10px] font-mono text-slate-500 border-b border-slate-200/80 dark:border-white/[0.08] pb-1.5">
                  <span>
                    {language === 'de'
                      ? 'Kopfzeile: FISI-Abschlussprojekt · IT-33'
                      : 'Header: FISI Capstone Project · IT-33'}
                  </span>
                  <span>{language === 'de' ? 'Seite 4 von 15' : 'Page 4 of 15'}</span>
                </div>
                <div className="font-display text-base font-bold" style={{ color: 'var(--accent-primary)' }}>
                  {language === 'de'
                    ? '2.1 Auswahl einer hochverfügbaren Firewall (Formatvorlage: Überschrift 2)'
                    : '2.1 Selecting a High-Availability Firewall (Style: Heading 2)'}
                </div>
                <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                  {language === 'de'
                    ? 'Um das Ausfallrisiko zu minimieren, wurden OPNsense HA und FortiGate anhand einer gewichteten Nutzwertanalyse (vgl. Abbildung 2) verglichen.'
                    : 'To minimize outage risk, OPNsense HA and FortiGate were compared using a weighted scoring matrix (see Figure 2).'}
                </p>
                <div className="p-2.5 rounded-lg bg-slate-100/90 dark:bg-black/25 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                  {language === 'de'
                    ? '✓ Automatisches Inhaltsverzeichnis · ✓ Abschnittswechsel (Deckblatt ohne Seitenzahl) · ✓ Blocksatz + Silbentrennung'
                    : '✓ Automatic Table of Contents · ✓ Section breaks (no page # on cover) · ✓ Justified + hyphenation'}
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-xs text-rose-800 dark:text-rose-200/90">
                <div className="text-sm font-bold underline">
                  {language === 'de'
                    ? 'Inhaltsverzeichnis (mit Leerzeichen getippt........Seite 3)'
                    : 'Table of Contents (typed with spaces........Page 3)'}
                </div>
                <p className="leading-snug">
                  {language === 'de'
                    ? 'Dann habe ich die Firewall installiert und danach ging erstmal nichts und dann habe ich nochmal gebootet und hier ist ein riesiger unscharfer Screenshot ohne Bildunterschrift und Schriftgröße wechselt dauernd zwischen 10pt und 14pt...'
                    : 'Then I installed the firewall and at first nothing worked so I rebooted again and here is a huge blurry screenshot with no caption and random 10pt/14pt font changes...'}
                </p>
                <div className="p-2.5 rounded-lg bg-rose-500/15 font-mono text-[11px] text-rose-700 dark:text-rose-300">
                  {language === 'de'
                    ? '✗ Keine Formatvorlagen · ✗ Manuelle Leerzeilen statt Seitenumbruch (Strg+Enter) · ✗ Umgangssprache („ich“)'
                    : '✗ No heading styles · ✗ Blank lines instead of page breaks (Ctrl+Enter) · ✗ Informal phrasing ("I")'}
                </div>
              </div>
            )
          ) : quality === 'good' ? (
            <div className="space-y-3">
              <div className="text-[10px] font-mono text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'FOLIE 6 / 12 · NUTZWERTANALYSE' : 'SLIDE 6 / 12 · WEIGHTED SCORING'}
              </div>
              <div className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                {language === 'de'
                  ? 'OPNsense HA gewinnt mit 8,4 von 10 Punkten'
                  : 'OPNsense HA wins with 8.4 out of 10 points'}
              </div>
              <ul className="space-y-1.5 text-xs text-slate-800 dark:text-slate-200">
                <li>
                  {language === 'de'
                    ? '• 0 € Lizenzkosten (Open Source) vs. 3.200 €/Jahr'
                    : '• €0 license cost (Open Source) vs. €3,200/year'}
                </li>
                <li>
                  {language === 'de'
                    ? '• CARP-Failover unter 1 Sekunde im Live-Test'
                    : '• CARP failover under 1 second in live test'}
                </li>
                <li>
                  {language === 'de'
                    ? '• Volle DSGVO-Kontrolle im eigenen Rechenzentrum'
                    : '• Full GDPR control inside our own datacenter'}
                </li>
              </ul>
              <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 pt-2 border-t border-slate-200/80 dark:border-white/[0.08]">
                {language === 'de'
                  ? '✓ 6×6-Regel eingehalten · ✓ Kernaussage in der Überschrift · ✓ Folienmaster einheitlich'
                  : '✓ 6×6 rule followed · ✓ Key takeaway in headline · ✓ Consistent Slide Master'}
              </div>
            </div>
          ) : (
            <div className="space-y-2 text-xs text-rose-800 dark:text-rose-200/90">
              <div className="text-sm font-bold">
                {language === 'de'
                  ? 'Ergebnisse und Vergleich der verschiedenen Firewalls für unsere Firma'
                  : 'Results and comparison of all the different firewalls for our company'}
              </div>
              <p className="text-[11px] leading-tight">
                {language === 'de'
                  ? 'Wir haben sehr viele verschiedene Produkte am Markt untersucht und dabei festgestellt, dass es sowohl kommerzielle als auch kostenlose Open-Source-Lösungen gibt, welche alle unterschiedliche Vor- und Nachteile bei der Konfiguration von VLANs, IPsec-Tunneln, Hochverfügbarkeit, Supportverträgen, Stromverbrauch, Lizenzkosten und Wartungsaufwand mit sich bringen, weshalb wir uns nach längerer Beratung im Team entschieden haben...'
                  : 'We examined many different products on the market and noticed that there are both commercial and free open-source solutions which all have different pros and cons regarding VLAN configuration, IPsec tunnels, high availability, support contracts, power usage, licensing costs, and maintenance overhead, so after a long team discussion we decided...'}
              </p>
              <div className="p-2 rounded-lg bg-rose-500/15 font-mono text-[11px] text-rose-700 dark:text-rose-300">
                {language === 'de'
                  ? '✗ Textwand zum Ablesen · ✗ Zu kleine Schrift (< 18 pt) · ✗ Prüfer liest statt dir zuzuhören!'
                  : '✗ Wall of text · ✗ Font too small (< 18 pt) · ✗ Examiners read instead of listening to you!'}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 surface-inset rounded-2xl p-4 space-y-2.5 text-xs">
          <div className="font-semibold text-slate-900 dark:text-slate-100">
            {language === 'de' ? 'Prüfer-Checkliste (sofort anwendbar)' : 'IHK Examiner Checklist'}
          </div>
          {(tool === 'word'
            ? language === 'de'
              ? [
                  'Immer Formatvorlagen (Überschrift 1–3) nutzen → Inhaltsverzeichnis entsteht mit 1 Klick.',
                  'Seitenumbruch mit Strg + Enter statt 20× Enter drücken.',
                  'Abschnittswechsel nutzen, damit Deckblatt & Verzeichnis keine Seite „1“ zeigen.',
                  'Sachlicher Stil (Passiv / „man“ statt „Ich habe dann geklickt“).',
                ]
              : [
                  'Always use Heading 1–3 styles → automatic Table of Contents in 1 click.',
                  'Use Ctrl + Enter for page breaks instead of pressing Enter 20 times.',
                  'Use section breaks so cover page & TOC do not display page "1".',
                  'Use formal objective tone instead of casual first-person storytelling.',
                ]
            : language === 'de'
              ? [
                  '6×6-Regel: Maximal 6 Stichpunkte à max. 6 Wörter pro Folie.',
                  'Schriftgröße mindestens 18–24 pt, hoher Hell-Dunkel-Kontrast.',
                  'Folienmaster einmal sauber anlegen (Logo, Seitenzahl, Farben).',
                  '15-Minuten-Regel: Ca. 10–12 Folien — lieber frei sprechen statt ablesen!',
                ]
              : [
                  '6×6 rule: Max 6 bullets with max 6 words per slide.',
                  'Minimum 18–24 pt font size with high light/dark contrast.',
                  'Configure the Slide Master once (logo, page numbers, palette).',
                  '15-minute rule: About 10–12 slides — speak freely instead of reading!',
                ]
          ).map((tip, idx) => (
            <div key={idx} className="flex items-start gap-2 text-slate-700 dark:text-slate-300 leading-relaxed">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * LAB 10: LINUX CHMOD MATRIX & FHS DIRECTORY EXPLORER
 * ============================================================================ */

const FHS_DIRS = [
  { path: '/etc', roleDe: 'Zentrale Konfigurationsdateien (z. B. /etc/ssh/sshd_config, /etc/fstab, /etc/passwd).', roleEn: 'System-wide configuration files.' },
  { path: '/var/log', roleDe: 'Variable Daten & Protokolle — erste Anlaufstelle bei Fehlersuche (syslog, auth.log, nginx)!', roleEn: 'Variable logs — first stop during troubleshooting.' },
  { path: '/home', roleDe: 'Persönliche Benutzerverzeichnisse (z. B. /home/azubi). Root hat ein eigenes /root.', roleEn: 'Personal user home directories.' },
  { path: '/bin & /usr/bin', roleDe: 'Ausführbare Programme & Befehle (ls, cp, grep, cat, ssh).', roleEn: 'Executable binaries and user commands.' },
  { path: '/proc', roleDe: 'Virtuelles Kernel-Dateisystem im RAM (CPU-Infos, laufende Prozesse, Netzwerk-Parameter).', roleEn: 'Virtual in-memory kernel & process filesystem.' },
];

export function LinuxChmodFhsLab({ preset }: { preset?: string }) {
  const { language } = useTranslation();
  const [tab, setTab] = useState<'chmod' | 'fhs'>(preset === 'fhs' ? 'fhs' : 'chmod');
  const [owner, setOwner] = useState<ChmodTriad>({ r: true, w: true, x: true });
  const [group, setGroup] = useState<ChmodTriad>({ r: true, w: false, x: true });
  const [other, setOther] = useState<ChmodTriad>({ r: false, w: false, x: false });
  const [selectedDir, setSelectedDir] = useState('/etc');

  const res = useMemo(() => computeChmodMatrix(owner, group, other), [group, other, owner]);

  const applyPreset = (o: ChmodTriad, g: ChmodTriad, ot: ChmodTriad) => {
    audioEngine.playClick();
    setOwner(o);
    setGroup(g);
    setOther(ot);
  };

  return (
    <div className="space-y-4" data-testid="lab-linux-chmod">
      <div className="segmented-rail p-1 rounded-xl inline-flex gap-1">
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('chmod');
          }}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'chmod' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Terminal className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'chmod Rechte-Rechner' : 'chmod Permission Matrix'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('fhs');
          }}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'fhs' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <FolderTree className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Linux Verzeichnisbaum (FHS)' : 'Linux Directory Tree (FHS)'}</span>
        </button>
      </div>

      {tab === 'chmod' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                applyPreset(
                  { r: true, w: true, x: false },
                  { r: true, w: false, x: false },
                  { r: true, w: false, x: false }
                )
              }
              className="btn-secondary px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer"
            >
              {language === 'de' ? '644 (Standard-Datei)' : '644 (Standard File)'}
            </button>
            <button
              type="button"
              onClick={() =>
                applyPreset(
                  { r: true, w: true, x: true },
                  { r: true, w: false, x: true },
                  { r: false, w: false, x: false }
                )
              }
              className="btn-secondary px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer"
            >
              {language === 'de' ? '750 (Admin-Skript)' : '750 (Admin Script)'}
            </button>
            <button
              type="button"
              onClick={() =>
                applyPreset(
                  { r: true, w: true, x: false },
                  { r: false, w: false, x: false },
                  { r: false, w: false, x: false }
                )
              }
              className="btn-secondary px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer"
            >
              600 (SSH Private Key!)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(
              [
                { title: language === 'de' ? 'Owner (Besitzer)' : 'Owner (User)', state: owner, setter: setOwner, val: res.ownerVal },
                { title: language === 'de' ? 'Group (Gruppe)' : 'Group', state: group, setter: setGroup, val: res.groupVal },
                { title: language === 'de' ? 'Other (Alle anderen)' : 'Other (Everyone else)', state: other, setter: setOther, val: res.otherVal },
              ] as const
            ).map((col) => (
              <div key={col.title} className="surface-inset rounded-xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <span>{col.title}</span>
                  <span className="font-mono text-base font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {col.val}
                  </span>
                </div>
                {(
                  [
                    { key: 'r', label: 'Read (r = 4)' },
                    { key: 'w', label: 'Write (w = 2)' },
                    { key: 'x', label: 'Execute (x = 1)' },
                  ] as const
                ).map((perm) => (
                  <label key={perm.key} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={col.state[perm.key]}
                      onChange={() => {
                        audioEngine.playClick();
                        col.setter({ ...col.state, [perm.key]: !col.state[perm.key] });
                      }}
                      className="accent-[var(--accent-primary)]"
                    />
                    <span className="font-mono">{perm.label}</span>
                  </label>
                ))}
              </div>
            ))}
          </div>

          <div className="surface-inset rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 font-mono">
            <div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Linux-Befehl' : 'Linux Command'}
              </div>
              <div className="text-base font-bold mt-0.5" style={{ color: 'var(--accent-primary)' }}>
                chmod {res.octal} backup.sh
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'ls -l Ausgabe' : 'ls -l Output'}
              </div>
              <div className="text-base font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{res.symbolic}</div>
            </div>
            {res.octal === '777' && (
              <div className="text-xs text-rose-600 dark:text-rose-400 font-sans font-semibold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>
                  {language === 'de'
                    ? 'Sicherheitsrisiko! 777 gibt JEDEM Schreib- & Ausführungsrechte!'
                    : 'Security risk! 777 grants EVERYONE write & execute permissions!'}
                </span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 space-y-1.5">
            {FHS_DIRS.map((d) => (
              <button
                key={d.path}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setSelectedDir(d.path);
                }}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-left font-mono text-xs font-bold transition-all cursor-pointer ${
                  selectedDir === d.path
                    ? 'bg-slate-200/60 dark:bg-white/[0.08] text-slate-900 dark:text-slate-50'
                    : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]'
                }`}
                style={selectedDir === d.path ? { borderColor: 'var(--accent-primary)' } : undefined}
              >
                {d.path}
              </button>
            ))}
          </div>
          <div className="md:col-span-7 surface-inset rounded-xl p-4 flex items-center">
            <div className="space-y-1.5">
              <div className="font-mono text-base font-bold" style={{ color: 'var(--accent-primary)' }}>
                {selectedDir}
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {language === 'de'
                  ? FHS_DIRS.find((d) => d.path === selectedDir)?.roleDe
                  : FHS_DIRS.find((d) => d.path === selectedDir)?.roleEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * LAB 11: WINDOWS NTFS VS. FREIGABERECHTE & LSDOU GPO LAB
 * ============================================================================ */

const PERM_LABELS: Record<WinPermLevel, { de: string; en: string }> = {
  none: { de: 'Kein Zugriff', en: 'No Access' },
  read: { de: 'Lesen', en: 'Read' },
  change: { de: 'Ändern', en: 'Modify / Change' },
  full: { de: 'Vollzugriff', en: 'Full Control' },
};

export function WindowsNtfsGpoLab() {
  const { language } = useTranslation();
  const [ntfs, setNtfs] = useState<WinPermLevel>('change');
  const [share, setShare] = useState<WinPermLevel>('read');
  const [deny, setDeny] = useState(false);

  const eff = useMemo(() => computeWindowsEffectiveAccess(ntfs, share, deny), [deny, ntfs, share]);

  return (
    <div className="space-y-4" data-testid="lab-windows-ntfs">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="surface-inset rounded-xl p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Shield className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <span>
              {language === 'de'
                ? 'NTFS-Recht (Ordner auf Festplatte)'
                : 'NTFS Permission (Folder on Disk)'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(['none', 'read', 'change', 'full'] as WinPermLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setNtfs(lvl);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                  ntfs === lvl ? 'btn-accent border-transparent' : 'bg-slate-100/80 dark:bg-black/20 border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300'
                }`}
              >
                {language === 'de' ? PERM_LABELS[lvl].de : PERM_LABELS[lvl].en}
              </button>
            ))}
          </div>
        </div>

        <div className="surface-inset rounded-xl p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            {language === 'de' ? 'Freigaberecht (SMB-Netzwerk-Tür)' : 'Share Permission (SMB Network Gate)'}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(['none', 'read', 'change', 'full'] as WinPermLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setShare(lvl);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-medium border cursor-pointer ${
                  share === lvl ? 'btn-accent border-transparent' : 'bg-slate-100/80 dark:bg-black/20 border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300'
                }`}
              >
                {language === 'de' ? PERM_LABELS[lvl].de : PERM_LABELS[lvl].en}
              </button>
            ))}
          </div>
        </div>
      </div>

      <label className="surface-inset rounded-xl px-4 py-3 flex items-center justify-between gap-3 cursor-pointer">
        <span className="text-xs text-slate-800 dark:text-slate-200">
          {language === 'de' ? (
            <>
              <strong>IHK-Klassiker testen:</strong> Benutzer ist zusätzlich in einer Gruppe mit explizitem{' '}
              <span className="text-rose-600 dark:text-rose-400 font-bold">„Verweigern“ (Deny)</span>
            </>
          ) : (
            <>
              <strong>Test IHK Classic:</strong> User is also a member of a group with an explicit{' '}
              <span className="text-rose-600 dark:text-rose-400 font-bold">Deny</span> rule
            </>
          )}
        </span>
        <input
          type="checkbox"
          checked={deny}
          onChange={(e) => {
            audioEngine.playClick();
            setDeny(e.target.checked);
          }}
          className="accent-rose-500 w-4 h-4"
        />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="surface-inset rounded-xl p-4">
          <div className="text-xs text-slate-600 dark:text-slate-400">
            {language === 'de'
              ? 'Effektiv LOKAL am Server (nur NTFS zählt)'
              : 'Effective LOCALLY on server (only NTFS applies)'}
          </div>
          <div className={`font-mono text-lg font-bold mt-1 ${eff.localEffective === 'none' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {language === 'de' ? PERM_LABELS[eff.localEffective].de : PERM_LABELS[eff.localEffective].en}
          </div>
        </div>
        <div className="surface-inset rounded-xl p-4 border" style={{ borderColor: 'var(--accent-primary)' }}>
          <div className="text-xs text-slate-600 dark:text-slate-400">
            {language === 'de'
              ? 'Effektiv ÜBER NETZWERK (engeres Recht gewinnt!)'
              : 'Effective OVER NETWORK (most restrictive wins!)'}
          </div>
          <div
            className={`font-mono text-lg font-bold mt-1 ${
              eff.networkEffective === 'none' ? 'text-rose-600 dark:text-rose-400' : ''
            }`}
            style={eff.networkEffective !== 'none' ? { color: 'var(--accent-primary)' } : undefined}
          >
            {language === 'de' ? PERM_LABELS[eff.networkEffective].de : PERM_LABELS[eff.networkEffective].en}
          </div>
        </div>
      </div>

      <div className="text-xs text-slate-600 dark:text-slate-400 font-mono">
        {language === 'de'
          ? 'GPO-Reihenfolge (LSDOU — letzter gewinnt): 1. Local → 2. Site → 3. Domain → 4. OU (stärkste Regel!)'
          : 'GPO Precedence (LSDOU — last applied wins): 1. Local → 2. Site → 3. Domain → 4. OU (strongest!)'}
      </div>
    </div>
  );
}

/* ============================================================================
 * LAB 12: DATABASE NORMALIZATION (0NF->3NF) & STRUKTOGRAMM STEPPER
 * ============================================================================ */

const ALGO_TRACE = [
  { step: 0, i: 1, sum: 0, condDe: '1 <= 4 (WAHR)', condEn: '1 <= 4 (TRUE)', noteDe: 'Start: Initialisiere summe = 0 und Zähler i = 1.', noteEn: 'Init: sum = 0, counter i = 1.' },
  { step: 1, i: 1, sum: 1, condDe: 'Schleifenkörper', condEn: 'Loop body', noteDe: 'Addiere i (1) auf summe → summe = 1, danach i = 2.', noteEn: 'Add i (1) to sum → sum = 1, then i = 2.' },
  { step: 2, i: 2, sum: 3, condDe: '2 <= 4 (WAHR)', condEn: '2 <= 4 (TRUE)', noteDe: 'Addiere i (2) auf summe → summe = 3, danach i = 3.', noteEn: 'Add i (2) to sum → sum = 3, then i = 3.' },
  { step: 3, i: 3, sum: 6, condDe: '3 <= 4 (WAHR)', condEn: '3 <= 4 (TRUE)', noteDe: 'Addiere i (3) auf summe → summe = 6, danach i = 4.', noteEn: 'Add i (3) to sum → sum = 6, then i = 4.' },
  { step: 4, i: 4, sum: 10, condDe: '4 <= 4 (WAHR)', condEn: '4 <= 4 (TRUE)', noteDe: 'Addiere i (4) auf summe → summe = 10, danach i = 5.', noteEn: 'Add i (4) to sum → sum = 10, then i = 5.' },
  { step: 5, i: 5, sum: 10, condDe: '5 <= 4 (FALSCH!)', condEn: '5 <= 4 (FALSE!)', noteDe: 'Bedingung FALSCH → Schleife endet! Ausgabe: summe = 10.', noteEn: 'Condition FALSE → Loop exits! Output: sum = 10.' },
];

export function DbNormAlgoLab({ preset }: { preset?: string }) {
  const { language } = useTranslation();
  const [tab, setTab] = useState<'norm' | 'algo'>(preset === 'algo' ? 'algo' : 'norm');
  const [nfStep, setNfStep] = useState<0 | 1 | 2 | 3>(0);
  const [traceIdx, setTraceIdx] = useState(0);

  const curTrace = ALGO_TRACE[traceIdx];

  return (
    <div className="space-y-4" data-testid="lab-db-algo">
      <div className="segmented-rail p-1 rounded-xl inline-flex gap-1">
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('norm');
          }}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'norm' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Normalisierung (0NF → 3NF)' : 'Normalization (0NF → 3NF)'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setTab('algo');
          }}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
            tab === 'algo' ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>{language === 'de' ? 'Struktogramm-Stepper' : 'Nassi-Shneiderman Stepper'}</span>
        </button>
      </div>

      {tab === 'norm' ? (
        <div className="space-y-3.5">
          <div className="flex flex-wrap gap-2">
            {([0, 1, 2, 3] as const).map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setNfStep(step);
                }}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                  nfStep === step ? 'btn-accent border-transparent' : 'surface-inset text-slate-700 dark:text-slate-300'
                }`}
              >
                {step === 0
                  ? language === 'de'
                    ? '0NF (Chaos)'
                    : '0NF (Unnormalized)'
                  : language === 'de'
                    ? `${step}. Normalform`
                    : `${step}NF`}
              </button>
            ))}
          </div>

          <div className="surface-inset rounded-xl p-4 space-y-2.5 text-xs">
            {nfStep === 0 && (
              <>
                <div className="font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" />
                  <span>
                    {language === 'de'
                      ? 'Problem: Mehrere Werte in einer Zelle (nicht atomar!) + doppelte Orte'
                      : 'Problem: Multiple values in one cell (non-atomic!) + repeated cities'}
                  </span>
                </div>
                <div className="font-mono bg-slate-100/90 dark:bg-black/25 p-3 rounded-lg text-slate-800 dark:text-slate-200 overflow-x-auto">
                  {language === 'de'
                    ? 'BestellNr: 101 | Kunde: Max Müller, 20095 Hamburg | Artikel: „Switch, Kabel“'
                    : 'OrderID: 101 | Customer: Max Miller, 20095 Hamburg | Items: "Switch, Cable"'}
                </div>
              </>
            )}
            {nfStep === 1 && (
              <>
                <div className="font-semibold text-amber-700 dark:text-amber-300">
                  {language === 'de'
                    ? '1NF erreicht: Alle Felder sind atomar (1 Wert pro Zelle, PLZ & Ort getrennt)'
                    : '1NF reached: All fields are atomic (1 value per cell, ZIP & City split)'}
                </div>
                <div className="font-mono bg-slate-100/90 dark:bg-black/25 p-3 rounded-lg text-slate-800 dark:text-slate-200 overflow-x-auto">
                  {language === 'de' ? (
                    <>
                      (101, Pos 1, Switch, 420 €, Max, Müller, 20095, Hamburg)
                      <br />
                      (101, Pos 2, Kabel, 6 €, Max, Müller, 20095, Hamburg)
                    </>
                  ) : (
                    <>
                      (101, Line 1, Switch, €420, Max, Miller, 20095, Hamburg)
                      <br />
                      (101, Line 2, Cable, €6, Max, Miller, 20095, Hamburg)
                    </>
                  )}
                </div>
              </>
            )}
            {nfStep === 2 && (
              <>
                <div className="font-semibold text-amber-700 dark:text-amber-300">
                  {language === 'de'
                    ? '2NF erreicht: Teilabhängigkeiten vom zusammengesetzten Schlüssel entfernt (Bestellung + Positionen getrennt)'
                    : '2NF reached: Partial dependencies on the composite key removed (Orders + OrderLines split)'}
                </div>
                <div className="font-mono bg-slate-100/90 dark:bg-black/25 p-3 rounded-lg text-slate-800 dark:text-slate-200 overflow-x-auto">
                  {language === 'de' ? (
                    <>
                      Bestellung(<u>BestellNr</u>, KundeID, PLZ, Ort) · Position(<u>BestellNr, Pos</u>, ArtikelID)
                    </>
                  ) : (
                    <>
                      Order(<u>OrderID</u>, CustomerID, ZIP, City) · OrderLine(<u>OrderID, LineNo</u>, ItemID)
                    </>
                  )}
                </div>
              </>
            )}
            {nfStep === 3 && (
              <>
                <div className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {language === 'de'
                      ? '3NF perfekt! Transitive Abhängigkeit (PLZ → Ort) in eigene Tabelle ausgelagert!'
                      : '3NF complete! Transitive dependency (ZIP → City) moved into its own table!'}
                  </span>
                </div>
                <div className="font-mono bg-slate-100/90 dark:bg-black/25 p-3 rounded-lg text-emerald-800 dark:text-emerald-200 overflow-x-auto">
                  {language === 'de' ? (
                    <>
                      Kunde(<u>KundeID</u>, Name, FK_PLZ) · Ort(<u>PLZ</u>, Ortsname) · Bestellung(<u>BestellNr</u>, FK_KundeID)
                    </>
                  ) : (
                    <>
                      Customer(<u>CustomerID</u>, Name, FK_ZIP) · City(<u>ZIP</u>, CityName) · Order(<u>OrderID</u>, FK_CustomerID)
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Nassi-Shneiderman Diagram */}
          <div className="lg:col-span-6 rounded-xl border border-slate-200/80 dark:border-white/[0.15] overflow-hidden font-mono text-xs">
            <div
              className={`p-3 border-b border-slate-200/80 dark:border-white/[0.12] ${
                traceIdx === 0 ? 'bg-slate-200/60 dark:bg-white/[0.1] text-slate-900 dark:text-slate-50 font-bold' : 'bg-slate-100/90 dark:bg-black/25 text-slate-700 dark:text-slate-300'
              }`}
            >
              {language === 'de' ? 'summe ← 0 ; i ← 1' : 'sum ← 0 ; i ← 1'}
            </div>
            <div className="bg-slate-100 dark:bg-black/30">
              <div
                className={`p-2.5 border-b border-slate-200/80 dark:border-white/[0.12] ${
                  traceIdx === 5 ? 'text-rose-700 dark:text-rose-300 font-bold' : 'text-amber-700 dark:text-amber-300 font-semibold'
                }`}
              >
                {language === 'de'
                  ? 'SOLANGE i <= 4 (kopfgesteuerte Schleife)'
                  : 'WHILE i <= 4 (pre-test loop)'}
              </div>
              <div className="pl-6 border-l-2 border-slate-200/80 dark:border-white/[0.15] ml-3 my-2 space-y-1.5 pr-3 pb-2">
                <div
                  className={`p-2 rounded border ${
                    traceIdx >= 1 && traceIdx <= 4
                      ? 'bg-slate-200/60 dark:bg-white/[0.08] border-[var(--accent-primary)] text-slate-900 dark:text-slate-50'
                      : 'bg-slate-100/80 dark:bg-black/20 border-slate-200/80 dark:border-white/[0.08] text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {language === 'de' ? 'summe ← summe + i' : 'sum ← sum + i'}
                </div>
                <div className="p-2 rounded bg-slate-100/80 dark:bg-black/20 border border-slate-200/80 dark:border-white/[0.08] text-slate-700 dark:text-slate-300">
                  i ← i + 1
                </div>
              </div>
            </div>
            <div
              className={`p-3 border-t border-slate-200/80 dark:border-white/[0.12] ${
                traceIdx === 5 ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold' : 'bg-slate-100/90 dark:bg-black/25 text-slate-600 dark:text-slate-400'
              }`}
            >
              {language === 'de' ? 'Ausgabe: summe' : 'Output: sum'}
            </div>
          </div>

          {/* Live Variable Watch & Step Controls */}
          <div className="lg:col-span-6 surface-inset rounded-xl p-4 space-y-3.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setTraceIdx((i) => Math.min(ALGO_TRACE.length - 1, i + 1));
                }}
                disabled={traceIdx >= ALGO_TRACE.length - 1}
                className="btn-accent px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 disabled:opacity-40 cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>{language === 'de' ? 'Nächster Schritt' : 'Next Step'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setTraceIdx(0);
                }}
                className="btn-secondary px-3 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono">
              <div className="bg-slate-100/90 dark:bg-black/25 rounded-lg p-2.5">
                <div className="text-[10px] text-slate-500">Variable i</div>
                <div className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">{curTrace.i}</div>
              </div>
              <div className="bg-slate-100/90 dark:bg-black/25 rounded-lg p-2.5">
                <div className="text-[10px] text-slate-500">{language === 'de' ? 'summe' : 'sum'}</div>
                <div className="text-lg font-bold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                  {curTrace.sum}
                </div>
              </div>
              <div className="bg-slate-100/90 dark:bg-black/25 rounded-lg p-2.5">
                <div className="text-[10px] text-slate-500">{language === 'de' ? 'Prüfung' : 'Check'}</div>
                <div className="text-xs font-bold text-amber-700 dark:text-amber-300 mt-1">
                  {language === 'de' ? curTrace.condDe : curTrace.condEn}
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
              {language === 'de' ? curTrace.noteDe : curTrace.noteEn}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
