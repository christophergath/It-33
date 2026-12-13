import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  HardDrive,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  computeElectroCircuit,
  computeRaidSimulation,
  type CircuitTopology,
  type RaidLevelOption,
} from '../../../engine/classroomLabEngines';
import { audioEngine } from '../../../engine/audioEngine';
import { useTranslation } from '../../../i18n/useTranslation';

/* ============================================================================
 * LAB 5: ANIMATED ELECTRO CIRCUIT LAB (U = R * I, P = U * I, 16A LS-BREAKER)
 * ============================================================================ */

export function ElectroCircuitLab({ preset }: { preset?: string }) {
  const { language } = useTranslation();
  const [voltage, setVoltage] = useState(preset === 'power' ? 230 : 24);
  const [resistance, setResistance] = useState(preset === 'power' ? 40 : 12);
  const [topology, setTopology] = useState<CircuitTopology>('single');
  const [hoursPerDay, setHoursPerDay] = useState(8);

  const sim = useMemo(
    () => computeElectroCircuit(voltage, resistance, topology, hoursPerDay, 0.35),
    [hoursPerDay, resistance, topology, voltage]
  );

  // Electron animation duration inversely proportional to current (clamped for smooth UX)
  const animSec = sim.breakerTripped ? 0 : Math.max(0.45, Math.min(4.5, 4 / Math.max(0.4, sim.currentAmp)));

  return (
    <div className="space-y-4" data-testid="lab-electro-circuit">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Left: Live Animated SVG Circuit */}
        <div className="lg:col-span-6 surface-inset rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              {language === 'de' ? 'Interaktiver Stromkreis' : 'Interactive Circuit'}
            </span>
            <span
              className={`font-mono font-bold inline-flex items-center gap-1 ${
                sim.breakerTripped ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {sim.breakerTripped ? (
                <>
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{language === 'de' ? '16 A LS-Schalter AUSGELÖST!' : '16A Breaker TRIPPED!'}</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{language === 'de' ? 'Sicherer Betrieb' : 'Safe Operation'}</span>
                </>
              )}
            </span>
          </div>

          <svg viewBox="0 0 360 180" className="w-full h-44" role="img" aria-label="Electrical circuit diagram">
            {/* Outer wire loop */}
            <rect
              x="40"
              y="32"
              width="280"
              height="116"
              rx="16"
              fill="none"
              stroke={sim.breakerTripped ? '#FB7185' : 'var(--accent-primary)'}
              strokeWidth="3"
              strokeDasharray={sim.breakerTripped ? '6 6' : 'none'}
              opacity={sim.breakerTripped ? 0.55 : 0.9}
            />

            {/* Animated current flow dashes when safe */}
            {!sim.breakerTripped && sim.currentAmp > 0 && (
              <rect
                x="40"
                y="32"
                width="280"
                height="116"
                rx="16"
                fill="none"
                stroke="#FDE047"
                strokeWidth="3"
                strokeDasharray="10 26"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="36"
                  to="0"
                  dur={`${animSec.toFixed(2)}s`}
                  repeatCount="indefinite"
                />
              </rect>
            )}

            {/* Left Voltage Source */}
            <circle cx="40" cy="90" r="22" fill="#0F172A" stroke="var(--accent-primary)" strokeWidth="2.5" />
            <text x="40" y="88" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace" fontWeight="bold">
              {sim.voltageV}V
            </text>
            <text x="40" y="101" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              U
            </text>

            {/* Top 16A Circuit Breaker */}
            <rect
              x="145"
              y="18"
              width="70"
              height="26"
              rx="6"
              fill={sim.breakerTripped ? '#4C0519' : '#0F172A'}
              stroke={sim.breakerTripped ? '#FB7185' : '#10B981'}
              strokeWidth="2"
            />
            <text
              x="180"
              y="35"
              textAnchor="middle"
              fill={sim.breakerTripped ? '#FDA4AF' : '#6EE7B7'}
              fontSize="10"
              fontFamily="monospace"
              fontWeight="bold"
            >
              {sim.breakerTripped ? 'LS: AUS!' : 'LS 16A OK'}
            </text>

            {/* Right Load Resistor(s) */}
            <rect x="292" y="64" width="52" height="52" rx="10" fill="#0F172A" stroke="#FBBF24" strokeWidth="2.5" />
            <text x="318" y="86" textAnchor="middle" fill="#FDE68A" fontSize="10" fontFamily="monospace" fontWeight="bold">
              {sim.totalResistanceOhm} Ω
            </text>
            <text x="318" y="102" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              {topology === 'series' ? 'R+R' : topology === 'parallel' ? 'R∥R' : 'R'}
            </text>

            {/* Bottom Live Readout */}
            <text x="180" y="168" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="monospace">
              I = U / R = {sim.currentAmp} A · P = U · I = {sim.powerWatt} W
            </text>
          </svg>
        </div>

        {/* Right: Controls & Readouts */}
        <div className="lg:col-span-6 space-y-3.5">
          <div className="segmented-rail p-1 rounded-xl inline-flex gap-1">
            {(
              [
                { id: 'single', de: '1 Verbraucher', en: 'Single' },
                { id: 'series', de: 'Reihe (R+R)', en: 'Series (2R)' },
                { id: 'parallel', de: 'Parallel (R/2)', en: 'Parallel (R/2)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setTopology(opt.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  topology === opt.id ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {language === 'de' ? opt.de : opt.en}
              </button>
            ))}
          </div>

          <div className="space-y-3 surface-inset rounded-xl p-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-700 dark:text-slate-300">{language === 'de' ? 'Spannung U (Druck)' : 'Voltage U'}</span>
                <span style={{ color: 'var(--accent-primary)' }} className="font-bold tabular-nums">{voltage} V</span>
              </div>
              <input
                type="range"
                min={5}
                max={230}
                step={5}
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-700 dark:text-slate-300">{language === 'de' ? 'Widerstand R (Engstelle)' : 'Resistance R'}</span>
                <span className="text-amber-700 dark:text-amber-300 font-bold tabular-nums">{resistance} Ω</span>
              </div>
              <input
                type="range"
                min={5}
                max={250}
                step={5}
                value={resistance}
                onChange={(e) => setResistance(Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-700 dark:text-slate-300">{language === 'de' ? 'Laufzeit pro Tag (0,35 €/kWh)' : 'Daily runtime (€0.35/kWh)'}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold tabular-nums">
                  {hoursPerDay} {language === 'de' ? 'h/Tag' : 'h/day'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={24}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Number(e.target.value))}
                className="w-full accent-[var(--accent-primary)] cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="surface-inset rounded-xl p-3">
              <div className="text-[11px] text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Strom I' : 'Current I'}
              </div>
              <div className={`font-mono text-lg font-bold tabular-nums ${sim.breakerTripped ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-slate-100'}`}>
                {sim.currentAmp} A
              </div>
            </div>
            <div className="surface-inset rounded-xl p-3">
              <div className="text-[11px] text-slate-600 dark:text-slate-400">
                {language === 'de' ? 'Leistung P' : 'Power P'}
              </div>
              <div className="font-mono text-lg font-bold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                {sim.powerWatt} W
              </div>
            </div>
            <div className="surface-inset rounded-xl p-3">
              <div className="text-[11px] text-slate-600 dark:text-slate-400">{language === 'de' ? 'Strom/Jahr' : 'Cost/Year'}</div>
              <div className="font-mono text-lg font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                {sim.annualCostEur.toFixed(0)} €
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * LAB 6: HARDWARE MAINBOARD EXPLORER & GREEN-IT PUE SLIDER
 * ============================================================================ */

const MB_PARTS = [
  {
    id: 'cpu',
    label: 'CPU (Prozessor)',
    roleDe: 'Das Rechenhirn (Steuerwerk + Rechenwerk/ALU + ultraschneller L1/L2/L3-Cache).',
    roleEn: 'The computing brain (Control Unit + ALU + ultra-fast L1/L2/L3 cache).',
    ihkTipDe: 'IHK-Falle: Mehr GHz allein bedeutet nicht schneller — Kerne, IPC, Cache und Architektur zählen zusammen!',
    ihkTipEn: 'IHK trap: Higher GHz alone does not mean faster — cores, IPC, and cache all matter!',
  },
  {
    id: 'ram',
    label: 'RAM (DDR5 / ECC)',
    roleDe: 'Flüchtiger Arbeitsspeicher (Inhalt geht beim Ausschalten verloren). Dual-Channel verdoppelt die Speicherbandbreite.',
    roleEn: 'Volatile main memory (lost on power-off). Dual-Channel doubles memory bandwidth.',
    ihkTipDe: 'Server nutzen ECC-RAM (Error-Correcting Code), der 1-Bit-Speicherfehler automatisch korrigiert.',
    ihkTipEn: 'Servers use ECC RAM to automatically detect and correct single-bit memory errors.',
  },
  {
    id: 'nvme',
    label: 'M.2 NVMe SSD',
    roleDe: 'Nicht-flüchtiger Flash-Speicher direkt über PCIe angebunden (bis 7.000+ MB/s statt 550 MB/s bei SATA).',
    roleEn: 'Non-volatile flash connected over PCIe lanes (up to 7,000+ MB/s vs. 550 MB/s on SATA).',
    ihkTipDe: 'TBW (Total Bytes Written) gibt die garantierte Schreib-Lebensdauer einer SSD an.',
    ihkTipEn: 'TBW (Total Bytes Written) specifies guaranteed SSD write endurance.',
  },
  {
    id: 'psu',
    label: 'Netzteil (80-Plus)',
    roleDe: 'Wandelt 230 V Wechselstrom (AC) in 12 V / 5 V / 3,3 V Gleichstrom (DC). Optimaler Wirkungsgrad bei ~50 % Auslastung.',
    roleEn: 'Converts 230V AC into 12V / 5V / 3.3V DC. Peak efficiency occurs near ~50% load.',
    ihkTipDe: 'Bei Wirkungsgrad 85 % und 400 W DC-Last zieht das Netzteil 400 / 0,85 = 470,6 W aus der Steckdose!',
    ihkTipEn: 'At 85% efficiency and 400W DC load, wall draw is 400 / 0.85 = 470.6 W!',
  },
];

export function HardwareMainboardLab() {
  const { language } = useTranslation();
  const [selectedId, setSelectedId] = useState('cpu');
  const [itLoadKw, setItLoadKw] = useState(40);
  const [coolingOverheadKw, setCoolingOverheadKw] = useState(16);

  const selected = MB_PARTS.find((p) => p.id === selectedId) ?? MB_PARTS[0];
  const pue = Math.round(((itLoadKw + coolingOverheadKw) / Math.max(1, itLoadKw)) * 100) / 100;

  return (
    <div className="space-y-4" data-testid="lab-hardware-mb">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6 surface-inset rounded-xl p-4 space-y-3">
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Cpu className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            {language === 'de' ? 'Bauteil anklicken (EVA-Prinzip)' : 'Click Component to Inspect'}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {MB_PARTS.map((part) => {
              const active = part.id === selectedId;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setSelectedId(part.id);
                  }}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-slate-200/60 dark:bg-white/[0.08] text-slate-900 dark:text-slate-50'
                      : 'bg-slate-100/80 dark:bg-black/20 border-slate-200/80 dark:border-white/[0.07] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/[0.16]'
                  }`}
                  style={active ? { borderColor: 'var(--accent-primary)' } : undefined}
                >
                  <div className="font-mono text-xs font-bold" style={active ? { color: 'var(--accent-primary)' } : undefined}>
                    {part.label}
                  </div>
                </button>
              );
            })}
          </div>
          <div className="rounded-xl bg-slate-100/90 dark:bg-black/25 border border-slate-200/80 dark:border-white/[0.06] p-3.5 space-y-2 text-xs">
            <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
              {language === 'de' ? selected.roleDe : selected.roleEn}
            </p>
            <p className="text-amber-700 dark:text-amber-300 leading-relaxed">
              {language === 'de' ? selected.ihkTipDe : selected.ihkTipEn}
            </p>
          </div>
        </div>

        {/* Green IT PUE Slider */}
        <div className="lg:col-span-6 surface-inset rounded-xl p-4 space-y-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {language === 'de' ? 'Green-IT PUE-Rechner (Rechenzentrum)' : 'Green-IT PUE Calculator'}
            </span>
            <span
              className={`font-mono text-base font-bold tabular-nums ${
                pue <= 1.3 ? 'text-emerald-600 dark:text-emerald-400' : pue <= 1.6 ? 'text-amber-700 dark:text-amber-300' : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              PUE = {pue.toFixed(2)}
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-600 dark:text-slate-400">IT-Last (Server/Storage)</span>
              <span className="text-slate-900 dark:text-slate-100 tabular-nums">{itLoadKw} kW</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={itLoadKw}
              onChange={(e) => setItLoadKw(Number(e.target.value))}
              className="w-full accent-[var(--accent-primary)] cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-600 dark:text-slate-400">{language === 'de' ? 'Kühlung, USV & Licht' : 'Cooling, UPS & Lighting'}</span>
              <span className="text-amber-700 dark:text-amber-300 tabular-nums">{coolingOverheadKw} kW</span>
            </div>
            <input
              type="range"
              min={2}
              max={80}
              value={coolingOverheadKw}
              onChange={(e) => setCoolingOverheadKw(Number(e.target.value))}
              className="w-full accent-[var(--accent-primary)] cursor-pointer"
            />
          </div>

          <div className="p-3 rounded-lg bg-slate-100/90 dark:bg-black/25 border border-slate-200/80 dark:border-white/[0.06] text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-mono">
            PUE = ({itLoadKw} + {coolingOverheadKw}) kW ÷ {itLoadKw} kW = <strong>{pue.toFixed(2)}</strong>
            <div className="font-sans text-slate-600 dark:text-slate-400 mt-1">
              {pue <= 1.3
                ? language === 'de'
                  ? 'Sehr effizient (modernes Green-IT-Rechenzentrum, Idealwert ist 1,0).'
                  : 'Very efficient (modern Green IT datacenter, theoretical ideal is 1.0).'
                : pue <= 1.6
                ? language === 'de'
                  ? 'Solider Durchschnitt — Kalt-/Warmgangeinhausung senkt den PUE weiter.'
                  : 'Average efficiency — hot/cold aisle containment improves PUE further.'
                : language === 'de'
                ? 'Ineffizient! Zu viel Energie geht für Kühlung statt Rechenleistung verloren.'
                : 'Inefficient! Too much power is wasted on cooling overhead.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * LAB 7: INTERACTIVE RAID FAILURE SURVIVABILITY SIMULATOR
 * ============================================================================ */

const RAID_LEVELS: RaidLevelOption[] = ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6', 'RAID 10'];

export function RaidFailureLab() {
  const { language } = useTranslation();
  const [level, setLevel] = useState<RaidLevelOption>('RAID 5');
  const [driveCount, setDriveCount] = useState(4);
  const [driveTb, setDriveTb] = useState(4);
  const [failedDrives, setFailedDrives] = useState<number[]>([]);

  const sim = useMemo(
    () => computeRaidSimulation(level, driveCount, driveTb, failedDrives),
    [driveCount, driveTb, failedDrives, level]
  );

  const toggleDriveFail = (idx: number) => {
    audioEngine.playClick();
    setFailedDrives((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  const selectLevel = (next: RaidLevelOption) => {
    audioEngine.playClick();
    setLevel(next);
    setFailedDrives([]);
    if (next === 'RAID 6' && driveCount < 4) setDriveCount(4);
    if (next === 'RAID 10' && (driveCount < 4 || driveCount % 2 !== 0)) setDriveCount(4);
    if (next === 'RAID 5' && driveCount < 3) setDriveCount(3);
  };

  return (
    <div className="space-y-4" data-testid="lab-raid-sim">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="segmented-rail p-1 rounded-xl inline-flex flex-wrap gap-1">
          {RAID_LEVELS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => selectLevel(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold cursor-pointer ${
                level === r ? 'segmented-btn-active' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <div
          className={`px-3.5 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 ${
            sim.status === 'healthy'
              ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
              : sim.status === 'degraded'
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-300'
              : 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-300'
          }`}
        >
          {sim.status === 'healthy' ? (
            <ShieldCheck className="w-4 h-4" />
          ) : sim.status === 'degraded' ? (
            <AlertTriangle className="w-4 h-4" />
          ) : (
            <ShieldAlert className="w-4 h-4" />
          )}
          <span>
            {sim.status === 'healthy'
              ? language === 'de'
                ? 'ONLINE — Alle Platten gesund'
                : 'ONLINE — All drives healthy'
              : sim.status === 'degraded'
              ? language === 'de'
                ? `DEGRADED (${sim.failedCount} ausgefallen) — Daten sind noch sicher!`
                : `DEGRADED (${sim.failedCount} failed) — Data still safe!`
              : language === 'de'
              ? 'TOTALAUSFALL — Datenverlust! Backup nötig!'
              : 'ARRAY FAILED — Data Loss! Restore from backup!'}
          </span>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="surface-inset rounded-xl p-3.5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-600 dark:text-slate-400">{language === 'de' ? 'Anzahl Festplatten' : 'Drive Count'}</span>
            <span style={{ color: 'var(--accent-primary)' }} className="font-bold tabular-nums">
              {driveCount} {language === 'de' ? 'Platten' : 'Drives'}
            </span>
          </div>
          <input
            type="range"
            min={level === 'RAID 6' || level === 'RAID 10' ? 4 : level === 'RAID 5' ? 3 : 2}
            max={8}
            step={level === 'RAID 10' ? 2 : 1}
            value={driveCount}
            onChange={(e) => {
              setDriveCount(Number(e.target.value));
              setFailedDrives([]);
            }}
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
          />
        </div>
        <div className="surface-inset rounded-xl p-3.5 space-y-1.5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-600 dark:text-slate-400">{language === 'de' ? 'Kapazität pro Platte' : 'Size per Drive'}</span>
            <span className="text-slate-900 dark:text-slate-100 font-bold tabular-nums">{driveTb} TB</span>
          </div>
          <input
            type="range"
            min={2}
            max={16}
            step={2}
            value={driveTb}
            onChange={(e) => setDriveTb(Number(e.target.value))}
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
          />
        </div>
      </div>

      {/* Interactive Click-to-Fail Drive Rack */}
      <div className="surface-inset rounded-xl p-4 space-y-2.5">
        <div className="text-xs text-slate-700 dark:text-slate-300">
          {language === 'de'
            ? 'Klicke eine oder mehrere Festplatten an, um einen Hardware-Ausfall live zu testen:'
            : 'Click any drive below to simulate a live hardware failure:'}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {Array.from({ length: driveCount }, (_, idx) => {
            const isFailed = failedDrives.includes(idx);
            const pairNum = Math.floor(idx / 2) + 1;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleDriveFail(idx)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  isFailed
                    ? 'bg-rose-500/15 border-rose-500/50 text-rose-800 dark:text-rose-200'
                    : 'bg-slate-100/90 dark:bg-black/25 border-slate-200/80 dark:border-white/[0.08] text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.22]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <HardDrive className={`w-4 h-4 ${isFailed ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`} />
                  <span className="font-mono text-[10px] font-bold">
                    {isFailed ? 'DEFEKT' : 'OK'}
                  </span>
                </div>
                <div className="font-mono text-xs font-bold mt-2">
                  HDD-{idx + 1} · {driveTb} TB
                </div>
                {level === 'RAID 10' && (
                  <div className="text-[10px] font-mono text-slate-600 dark:text-slate-400 mt-0.5">
                    Spiegel-Paar {pairNum}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="surface-inset rounded-xl p-3">
          <div className="text-[11px] text-slate-600 dark:text-slate-400">{language === 'de' ? 'Netto nutzbar' : 'Usable Capacity'}</div>
          <div className="font-mono text-lg font-bold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
            {sim.usableCapacityTb} TB
          </div>
        </div>
        <div className="surface-inset rounded-xl p-3">
          <div className="text-[11px] text-slate-600 dark:text-slate-400">{language === 'de' ? 'Redundanz / Parität' : 'Overhead'}</div>
          <div className="font-mono text-lg font-bold text-amber-700 dark:text-amber-300 tabular-nums">
            {sim.overheadTb} TB ({100 - sim.efficiencyPct}%)
          </div>
        </div>
        <div className="surface-inset rounded-xl p-3">
          <div className="text-[11px] text-slate-600 dark:text-slate-400">{language === 'de' ? 'Max. Ausfalltoleranz' : 'Fault Tolerance'}</div>
          <div className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
            {level === 'RAID 10' ? '1 pro Paar' : `${sim.maxFaultTolerance} HDD`}
          </div>
        </div>
      </div>
    </div>
  );
}
