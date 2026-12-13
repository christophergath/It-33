import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BatteryCharging,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  HardDrive,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  X,
  Zap,
} from 'lucide-react';
import {
  computeBackupCycle,
  computeDailyBackupSizes,
  computeUpsAndPower,
  evaluateRaidArraySurvival,
  type RaidLevelName,
} from '../../engine/raidPowerGenerator';
import { audioEngine } from '../../engine/audioEngine';

const ALL_RAID_LEVELS: RaidLevelName[] = ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6', 'RAID 10'];

function getDriveRole(
  raidLevel: RaidLevelName,
  idx: number,
  total: number
): { code: string; labelDe: string; labelEn: string; tone: 'data' | 'parity' | 'mirror' } {
  if (raidLevel === 'RAID 0') {
    return { code: 'D', labelDe: 'Stripe-Daten', labelEn: 'Stripe Data', tone: 'data' };
  }
  if (raidLevel === 'RAID 1') {
    return idx === 0
      ? { code: 'D', labelDe: 'Original', labelEn: 'Primary', tone: 'data' }
      : { code: 'M', labelDe: 'Spiegel', labelEn: 'Mirror', tone: 'mirror' };
  }
  if (raidLevel === 'RAID 5') {
    return idx === total - 1
      ? { code: 'P', labelDe: 'Parität (verteilt)', labelEn: 'Parity (dist.)', tone: 'parity' }
      : { code: 'D', labelDe: 'Daten', labelEn: 'Data', tone: 'data' };
  }
  if (raidLevel === 'RAID 6') {
    if (idx === total - 1) return { code: 'Q', labelDe: 'Parität 2', labelEn: 'Parity Q', tone: 'parity' };
    if (idx === total - 2) return { code: 'P', labelDe: 'Parität 1', labelEn: 'Parity P', tone: 'parity' };
    return { code: 'D', labelDe: 'Daten', labelEn: 'Data', tone: 'data' };
  }
  // RAID 10
  return idx % 2 === 0
    ? { code: `D${Math.floor(idx / 2) + 1}`, labelDe: `Paar ${Math.floor(idx / 2) + 1}`, labelEn: `Pair ${Math.floor(idx / 2) + 1}`, tone: 'data' }
    : { code: `M${Math.floor(idx / 2) + 1}`, labelDe: `Spiegel ${Math.floor(idx / 2) + 1}`, labelEn: `Mirror ${Math.floor(idx / 2) + 1}`, tone: 'mirror' };
}

interface RaidDriveBayVisualizerProps {
  raidLevel: RaidLevelName;
  driveCount: number;
  driveSizeTb: number;
  language: 'de' | 'en';
  interactiveFaultTest?: boolean;
  hideCapacityNumbers?: boolean;
}

export function RaidDriveBayVisualizer({
  raidLevel,
  driveCount,
  driveSizeTb,
  language,
  interactiveFaultTest = true,
  hideCapacityNumbers = false,
}: RaidDriveBayVisualizerProps) {
  const [failedDrives, setFailedDrives] = useState<number[]>([]);
  const safeCount = Math.max(2, Math.min(12, driveCount));

  // Filter out stale failed indices if drive count shrinks
  const activeFailed = useMemo(
    () => failedDrives.filter((i) => i < safeCount),
    [failedDrives, safeCount]
  );

  const survival = useMemo(
    () => evaluateRaidArraySurvival(raidLevel, safeCount, driveSizeTb, activeFailed),
    [activeFailed, driveSizeTb, raidLevel, safeCount]
  );

  const toggleDriveFailure = (idx: number) => {
    if (!interactiveFaultTest) return;
    audioEngine.playClick();
    setFailedDrives((prev) =>
      prev.includes(idx) ? prev.filter((d) => d !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="surface-inset rounded-2xl p-4 space-y-3.5 border border-slate-200/70 dark:border-white/[0.06]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
          <HardDrive className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          <span>
            {raidLevel} · {safeCount} × {driveSizeTb} TB
          </span>
        </div>

        <div className="flex items-center gap-2">
          {interactiveFaultTest && activeFailed.length > 0 && (
            <button
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setFailedDrives([]);
              }}
              className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{language === 'de' ? 'Alle heilen' : 'Restore all'}</span>
            </button>
          )}
          <span
            className={`text-[11px] font-semibold inline-flex items-center gap-1 ${
              survival.status === 'healthy'
                ? 'text-emerald-700 dark:text-emerald-300'
                : survival.status === 'degraded'
                  ? 'text-amber-700 dark:text-amber-300'
                  : 'text-rose-700 dark:text-rose-300'
            }`}
          >
            {survival.status === 'healthy' && <CheckCircle2 className="w-3.5 h-3.5" />}
            {survival.status === 'degraded' && <AlertTriangle className="w-3.5 h-3.5" />}
            {survival.status === 'failed' && <ShieldAlert className="w-3.5 h-3.5" />}
            <span>
              {survival.status === 'healthy'
                ? language === 'de'
                  ? 'Array Online (Gesund)'
                  : 'Array Online (Healthy)'
                : survival.status === 'degraded'
                  ? language === 'de'
                    ? 'Degraded — Daten sicher!'
                    : 'Degraded — Data Safe!'
                  : language === 'de'
                    ? 'Datenverlust! Array ausgefallen'
                    : 'Data Loss! Array Offline'}
            </span>
          </span>
        </div>
      </div>

      {/* Interactive Server Drive Bays */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {Array.from({ length: safeCount }, (_, idx) => {
          const isFailed = activeFailed.includes(idx);
          const role = getDriveRole(raidLevel, idx, safeCount);
          const roleBadgeStyle = isFailed
            ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
            : role.tone === 'data'
              ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
              : role.tone === 'parity'
                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';

          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggleDriveFailure(idx)}
              disabled={!interactiveFaultTest}
              className={`rounded-xl p-2.5 border text-left transition-all ${
                interactiveFaultTest ? 'cursor-pointer hover:-translate-y-0.5' : 'cursor-default'
              } ${
                isFailed
                  ? 'bg-rose-500/10 border-rose-500/50 text-rose-700 dark:text-rose-300'
                  : 'bg-white/80 dark:bg-slate-900/55 border-slate-200/80 dark:border-white/[0.08] text-slate-800 dark:text-slate-100'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  Bay {idx + 1}
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    isFailed ? 'bg-rose-500' : 'bg-emerald-500'
                  }`}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-1">
                <span className={`px-1.5 py-0.5 rounded-md font-mono text-[11px] font-bold ${roleBadgeStyle}`}>
                  {isFailed ? 'ERR' : role.code}
                </span>
                <span className="font-mono text-xs font-bold tabular-nums">{driveSizeTb} TB</span>
              </div>
              <div className="mt-1 text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {isFailed
                  ? language === 'de'
                    ? 'Ausgefallen'
                    : 'Failed'
                  : language === 'de'
                    ? role.labelDe
                    : role.labelEn}
              </div>
            </button>
          );
        })}
      </div>

      {/* Capacity & Efficiency Bar + Interactive Prompt */}
      <div className="space-y-1.5 pt-0.5">
        {!hideCapacityNumbers && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-400">
              <span>
                {language === 'de' ? 'Netto:' : 'Usable:'}{' '}
                <strong className="text-slate-900 dark:text-slate-100">{survival.netCapacityTb} TB</strong>
                {' · '}
                {language === 'de' ? 'Brutto:' : 'Raw:'} {survival.rawCapacityTb} TB ({survival.efficiencyPct}%)
              </span>
              <span>
                {language === 'de'
                  ? `Fehlertoleranz: min. ${survival.maxGuaranteedTolerance} Platte(n)`
                  : `Fault tolerance: min. ${survival.maxGuaranteedTolerance} drive(s)`}
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-200/80 dark:bg-white/[0.08] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${survival.efficiencyPct}%`,
                  backgroundColor:
                    survival.status === 'failed' ? '#f43f5e' : 'var(--accent-primary)',
                }}
              />
            </div>
          </>
        )}

        {interactiveFaultTest && (
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {language === 'de'
              ? 'Klicke auf einzelne Festplatten, um einen Plattenausfall live zu simulieren!'
              : 'Click any drive bay to simulate a disk failure live!'}
          </div>
        )}
      </div>
    </div>
  );
}

interface BackupTimelineVisualizerProps {
  strategy: 'Full' | 'Incremental' | 'Differential';
  baseDataGb: number;
  dailyChangeGb: number;
  days?: number;
  highlightRestore: boolean;
  revealTotals: boolean;
  language: 'de' | 'en';
}

export function BackupTimelineVisualizer({
  strategy,
  baseDataGb,
  dailyChangeGb,
  days = 7,
  highlightRestore,
  revealTotals,
  language,
}: BackupTimelineVisualizerProps) {
  const blocks = useMemo(
    () => computeDailyBackupSizes(strategy, baseDataGb, dailyChangeGb, days),
    [baseDataGb, dailyChangeGb, days, strategy]
  );
  const maxGb = Math.max(1, ...blocks.map((b) => b.sizeGb));
  const summary = useMemo(
    () => computeBackupCycle(strategy, baseDataGb, dailyChangeGb, days),
    [baseDataGb, dailyChangeGb, days, strategy]
  );

  return (
    <div className="surface-inset rounded-2xl p-4 space-y-3 border border-slate-200/70 dark:border-white/[0.06]">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
          <CalendarDays className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          <span>
            {language === 'de'
              ? `7-Tage Backup-Zeitstrahl (${
                  strategy === 'Full'
                    ? 'Vollsicherung'
                    : strategy === 'Incremental'
                      ? 'Inkrementell'
                      : 'Differenziell'
                })`
              : `7-Day Backup Timeline (${strategy})`}
          </span>
        </div>
        {revealTotals && (
          <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
            {language === 'de' ? 'Gesamt:' : 'Total:'}{' '}
            <strong className="text-slate-900 dark:text-slate-100">
              {summary.totalBackupStorageGb.toLocaleString(language === 'de' ? 'de-DE' : 'en-US')} GB
            </strong>
            {' · '}
            Restore: <strong className="text-emerald-700 dark:text-emerald-300">{summary.restoreChainCount}</strong>
          </div>
        )}
      </div>

      {/* 7-Day Column Chart */}
      <div className="grid grid-cols-7 gap-2 items-end pt-2">
        {blocks.map((b) => {
          const heightPct = Math.max(16, Math.round((b.sizeGb / maxGb) * 100));
          const isRestoreStep = highlightRestore && b.neededForFinalRestore;
          const shortTag = b.kind === 'Full' ? (language === 'de' ? 'V' : 'F') : b.kind === 'Incremental' ? 'I' : 'D';

          return (
            <div key={b.day} className="flex flex-col items-center gap-1.5">
              <span className="font-mono text-[10px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                {b.sizeGb}
              </span>
              <div className="w-full h-24 rounded-xl bg-slate-200/50 dark:bg-white/[0.04] flex items-end p-1">
                <div
                  className={`w-full rounded-lg transition-all duration-300 flex items-end justify-center pb-1 font-mono text-[10px] font-extrabold ${
                    isRestoreStep
                      ? 'ring-2 ring-emerald-500/80 text-white'
                      : b.kind === 'Full'
                        ? 'bg-sky-500/80 text-white'
                        : 'bg-slate-400/75 dark:bg-slate-600/80 text-white'
                  }`}
                  style={{
                    height: `${heightPct}%`,
                    backgroundColor: isRestoreStep ? '#10b981' : undefined,
                  }}
                >
                  {shortTag}
                </div>
              </div>
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                {language === 'de' ? `T${b.day}` : `D${b.day}`}
              </span>
            </div>
          );
        })}
      </div>

      <div className="text-[11px] text-slate-600 dark:text-slate-400">
        {highlightRestore ? (
          language === 'de' ? (
            <>
              <strong className="text-emerald-700 dark:text-emerald-300">Grün markiert:</strong> Genau diese{' '}
              <strong>{summary.restoreChainCount}</strong> Sicherungssätze werden für ein komplettes Restore an Tag 7 benötigt.
            </>
          ) : (
            <>
              <strong className="text-emerald-700 dark:text-emerald-300">Highlighted in green:</strong> Exactly these{' '}
              <strong>{summary.restoreChainCount}</strong> backup set(s) are needed for a full Day 7 restore.
            </>
          )
        ) : language === 'de' ? (
          'Zahlen über den Balken zeigen das tägliche Datenvolumen in GB (V = Voll, I = Inkrementell, D = Differenziell).'
        ) : (
          'Numbers above bars show daily backup volume in GB (F = Full, I = Incremental, D = Differential).'
        )}
      </div>
    </div>
  );
}

interface UpsPowerCockpitProps {
  loadWatts: number;
  batteryWh: number;
  efficiency: number;
  kwhPriceEur: number;
  revealCalculated: boolean;
  language: 'de' | 'en';
}

export function UpsPowerCockpit({
  loadWatts,
  batteryWh,
  efficiency,
  kwhPriceEur,
  revealCalculated,
  language,
}: UpsPowerCockpitProps) {
  const usableWh = Math.round(batteryWh * efficiency);
  const { upsRuntimeMinutes, annualCostEur } = computeUpsAndPower(
    loadWatts,
    batteryWh,
    efficiency,
    kwhPriceEur
  );
  const effPct = Math.round(efficiency * 100);
  const annualKwh = Math.round((loadWatts / 1000) * 24 * 365);

  return (
    <div className="surface-inset rounded-2xl p-4 space-y-3 border border-slate-200/70 dark:border-white/[0.06]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Battery Efficiency Bar */}
        <div className="rounded-xl bg-white/75 dark:bg-slate-900/50 border border-slate-200/70 dark:border-white/[0.06] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <BatteryCharging className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              {language === 'de' ? 'USV-Batterie & Wirkungsgrad' : 'UPS Battery & Efficiency'}
            </span>
            <span className="font-mono tabular-nums">{effPct}% η</span>
          </div>

          <div className="h-3 rounded-full bg-slate-200/80 dark:bg-white/[0.08] overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${effPct}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-slate-400 tabular-nums">
            <span>
              {batteryWh} Wh × {efficiency} ={' '}
              <strong className="text-slate-900 dark:text-slate-100">{usableWh} Wh</strong>
            </span>
            <span>
              {language === 'de' ? 'Last:' : 'Load:'} <strong>{loadWatts} W</strong>
            </span>
          </div>

          {revealCalculated && (
            <div className="pt-1 border-t border-slate-200/70 dark:border-white/[0.06] font-mono text-xs text-emerald-700 dark:text-emerald-300 font-bold tabular-nums">
              {language === 'de' ? 'Überbrückungszeit:' : 'Runtime:'} {upsRuntimeMinutes}{' '}
              {language === 'de' ? 'Min.' : 'min'}
            </div>
          )}
        </div>

        {/* Annual Power Cost Flow */}
        <div className="rounded-xl bg-white/75 dark:bg-slate-900/50 border border-slate-200/70 dark:border-white/[0.06] p-3.5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-500" />
              {language === 'de' ? '24/7 Stromkosten-Kette' : '24/7 Electricity Cost Chain'}
            </span>
            <span className="font-mono tabular-nums">{kwhPriceEur.toFixed(2)} €/kWh</span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[11px] tabular-nums">
            <div className="rounded-lg bg-slate-100/90 dark:bg-white/[0.05] py-1.5 px-1">
              <div className="text-[10px] text-slate-500">kW</div>
              <div className="font-bold text-slate-800 dark:text-slate-200">
                {(loadWatts / 1000).toFixed(2)}
              </div>
            </div>
            <div className="rounded-lg bg-slate-100/90 dark:bg-white/[0.05] py-1.5 px-1">
              <div className="text-[10px] text-slate-500">h/Jahr</div>
              <div className="font-bold text-slate-800 dark:text-slate-200">8.760</div>
            </div>
            <div className="rounded-lg bg-slate-100/90 dark:bg-white/[0.05] py-1.5 px-1">
              <div className="text-[10px] text-slate-500">kWh</div>
              <div className="font-bold text-slate-800 dark:text-slate-200">
                {revealCalculated ? annualKwh.toLocaleString(language === 'de' ? 'de-DE' : 'en-US') : '?'}
              </div>
            </div>
          </div>

          {revealCalculated && (
            <div className="pt-1 border-t border-slate-200/70 dark:border-white/[0.06] font-mono text-xs text-amber-700 dark:text-amber-300 font-bold tabular-nums">
              {language === 'de' ? 'Jahreskosten:' : 'Annual Cost:'} ≈ {annualCostEur} €
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function RaidFormulaCheatSheet({
  language,
  onClose,
}: {
  language: 'de' | 'en';
  onClose: () => void;
}) {
  return (
    <div className="surface-inset rounded-2xl p-4 space-y-3 border border-slate-200/80 dark:border-white/[0.08]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
          <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          <span>
            {language === 'de'
              ? 'IHK Formel-Spickzettel: RAID · Backup · USV'
              : 'IHK Formula Reference: RAID · Backup · UPS'}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
        <div className="rounded-xl bg-white/75 dark:bg-slate-900/50 p-3 space-y-1">
          <div className="font-sans font-bold text-slate-900 dark:text-slate-100 mb-1">RAID</div>
          <div>RAID 0: N × K · 0 {language === 'de' ? 'Ausfälle' : 'faults'}</div>
          <div>RAID 1: 1 × K · (N−1) {language === 'de' ? 'Ausf.' : 'faults'}</div>
          <div>RAID 5: (N−1) × K · 1 {language === 'de' ? 'Ausf.' : 'fault'}</div>
          <div>RAID 6: (N−2) × K · 2 {language === 'de' ? 'Ausf.' : 'faults'}</div>
          <div>RAID 10: (N/2) × K · IOPS++</div>
        </div>

        <div className="rounded-xl bg-white/75 dark:bg-slate-900/50 p-3 space-y-1">
          <div className="font-sans font-bold text-slate-900 dark:text-slate-100 mb-1">
            {language === 'de' ? 'Backup (7 Tage)' : 'Backup (7 Days)'}
          </div>
          <div>Full: 7 × V · Restore = 1</div>
          <div>Inkr.: V + 6 × Δ · Restore = 7</div>
          <div>Diff.: V + 21 × Δ · Restore = 2</div>
          <div className="text-[10px] font-sans text-slate-500 pt-0.5">
            1+2+3+4+5+6 = 21
          </div>
        </div>

        <div className="rounded-xl bg-white/75 dark:bg-slate-900/50 p-3 space-y-1">
          <div className="font-sans font-bold text-slate-900 dark:text-slate-100 mb-1">
            {language === 'de' ? 'USV & Strom' : 'UPS & Power'}
          </div>
          <div>t(Min) = (Wh × η / W) × 60</div>
          <div>kWh/J = (W / 1000) × 8760</div>
          <div>€ / J = kWh/J × €/kWh</div>
        </div>
      </div>
    </div>
  );
}

export function RaidSandboxLab({ language }: { language: 'de' | 'en' }) {
  const [tab, setTab] = useState<'raid' | 'backup' | 'ups'>('raid');

  // RAID sandbox state
  const [raidLevel, setRaidLevel] = useState<RaidLevelName>('RAID 5');
  const [driveCount, setDriveCount] = useState(4);
  const [driveSizeTb, setDriveSizeTb] = useState(4);

  // Backup sandbox state
  const [strategy, setStrategy] = useState<'Full' | 'Incremental' | 'Differential'>('Differential');
  const [baseGb, setBaseGb] = useState(500);
  const [dailyGb, setDailyGb] = useState(50);

  // UPS sandbox state
  const [loadW, setLoadW] = useState(500);
  const [batteryWh, setBatteryWh] = useState(900);
  const [eff, setEff] = useState(0.8);
  const [priceEur, setPriceEur] = useState(0.35);

  const minDrivesForLevel =
    raidLevel === 'RAID 6' || raidLevel === 'RAID 10' ? 4 : raidLevel === 'RAID 5' ? 3 : 2;
  const effectiveDrives =
    raidLevel === 'RAID 10'
      ? Math.max(4, driveCount % 2 === 0 ? driveCount : driveCount + 1)
      : Math.max(minDrivesForLevel, driveCount);

  return (
    <div className="surface-card rounded-3xl p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'Architektur-Labor (Sandkasten)' : 'Architecture Lab (Sandbox)'}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            {language === 'de'
              ? 'Konfiguriere eigene RAID-Arrays, Backup-Zyklen oder USV-Anlagen und teste Ausfälle live.'
              : 'Configure custom RAID arrays, backup cycles, or UPS setups and simulate failures live.'}
          </p>
        </div>

        <div className="segmented-rail inline-flex items-center gap-1 p-1 rounded-xl">
          {(
            [
              { id: 'raid', de: 'RAID-Konfigurator', en: 'RAID Builder' },
              { id: 'backup', de: 'Backup-Planer', en: 'Backup Planner' },
              { id: 'ups', de: 'USV & Strom', en: 'UPS & Power' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setTab(item.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                tab === item.id
                  ? 'segmented-btn-active'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {language === 'de' ? item.de : item.en}
            </button>
          ))}
        </div>
      </div>

      {tab === 'raid' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {ALL_RAID_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setRaidLevel(lvl);
                }}
                className={`py-2.5 px-2 rounded-xl border font-mono text-xs font-bold transition-all cursor-pointer ${
                  raidLevel === lvl
                    ? 'border-[color:var(--accent-primary)] text-slate-900 dark:text-slate-50'
                    : 'surface-inset text-slate-600 dark:text-slate-400'
                }`}
                style={raidLevel === lvl ? { backgroundColor: 'var(--accent-soft)' } : undefined}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{language === 'de' ? 'Anzahl Festplatten' : 'Drive Count'}</span>
                <span className="font-mono font-bold tabular-nums">{effectiveDrives}</span>
              </div>
              <input
                type="range"
                min={minDrivesForLevel}
                max={10}
                step={raidLevel === 'RAID 10' ? 2 : 1}
                value={effectiveDrives}
                onChange={(e) => setDriveCount(Number(e.target.value))}
                className="w-full accent-[color:var(--accent-primary)] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{language === 'de' ? 'Größe je Festplatte' : 'Size per Drive'}</span>
                <span className="font-mono font-bold tabular-nums">{driveSizeTb} TB</span>
              </div>
              <input
                type="range"
                min={1}
                max={16}
                step={1}
                value={driveSizeTb}
                onChange={(e) => setDriveSizeTb(Number(e.target.value))}
                className="w-full accent-[color:var(--accent-primary)] cursor-pointer"
              />
            </div>
          </div>

          <RaidDriveBayVisualizer
            raidLevel={raidLevel}
            driveCount={effectiveDrives}
            driveSizeTb={driveSizeTb}
            language={language}
            interactiveFaultTest={true}
          />
        </div>
      )}

      {tab === 'backup' && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'Full', de: 'Vollsicherung', en: 'Full' },
                { id: 'Incremental', de: 'Inkrementell', en: 'Incremental' },
                { id: 'Differential', de: 'Differenziell', en: 'Differential' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  setStrategy(s.id);
                }}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  strategy === s.id
                    ? 'border-[color:var(--accent-primary)] text-slate-900 dark:text-slate-50'
                    : 'surface-inset text-slate-600 dark:text-slate-400'
                }`}
                style={strategy === s.id ? { backgroundColor: 'var(--accent-soft)' } : undefined}
              >
                {language === 'de' ? s.de : s.en}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{language === 'de' ? 'Vollsicherung (Tag 1)' : 'Full Backup (Day 1)'}</span>
                <span className="font-mono font-bold tabular-nums">{baseGb} GB</span>
              </div>
              <input
                type="range"
                min={200}
                max={2000}
                step={100}
                value={baseGb}
                onChange={(e) => setBaseGb(Number(e.target.value))}
                className="w-full accent-[color:var(--accent-primary)] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{language === 'de' ? 'Tägliche Änderung (Δ)' : 'Daily Change (Δ)'}</span>
                <span className="font-mono font-bold tabular-nums">{dailyGb} GB</span>
              </div>
              <input
                type="range"
                min={10}
                max={200}
                step={10}
                value={dailyGb}
                onChange={(e) => setDailyGb(Number(e.target.value))}
                className="w-full accent-[color:var(--accent-primary)] cursor-pointer"
              />
            </div>
          </div>

          <BackupTimelineVisualizer
            strategy={strategy}
            baseDataGb={baseGb}
            dailyChangeGb={dailyGb}
            highlightRestore={true}
            revealTotals={true}
            language={language}
          />
        </div>
      )}

      {tab === 'ups' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{language === 'de' ? 'Rack-Last (Watt)' : 'Rack Load (Watts)'}</span>
                <span className="font-mono font-bold tabular-nums">{loadW} W</span>
              </div>
              <input
                type="range"
                min={150}
                max={1500}
                step={50}
                value={loadW}
                onChange={(e) => setLoadW(Number(e.target.value))}
                className="w-full accent-[color:var(--accent-primary)] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{language === 'de' ? 'USV-Batterie (Wh)' : 'UPS Battery (Wh)'}</span>
                <span className="font-mono font-bold tabular-nums">{batteryWh} Wh</span>
              </div>
              <input
                type="range"
                min={300}
                max={2400}
                step={150}
                value={batteryWh}
                onChange={(e) => setBatteryWh(Number(e.target.value))}
                className="w-full accent-[color:var(--accent-primary)] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{language === 'de' ? 'Wirkungsgrad (η)' : 'Efficiency (η)'}</span>
                <span className="font-mono font-bold tabular-nums">{Math.round(eff * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.6}
                max={0.95}
                step={0.05}
                value={eff}
                onChange={(e) => setEff(Number(e.target.value))}
                className="w-full accent-[color:var(--accent-primary)] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{language === 'de' ? 'Strompreis (€/kWh)' : 'Electricity Price (€/kWh)'}</span>
                <span className="font-mono font-bold tabular-nums">{priceEur.toFixed(2)} €</span>
              </div>
              <input
                type="range"
                min={0.2}
                max={0.6}
                step={0.05}
                value={priceEur}
                onChange={(e) => setPriceEur(Number(e.target.value))}
                className="w-full accent-[color:var(--accent-primary)] cursor-pointer"
              />
            </div>
          </div>

          <UpsPowerCockpit
            loadWatts={loadW}
            batteryWh={batteryWh}
            efficiency={eff}
            kwhPriceEur={priceEur}
            revealCalculated={true}
            language={language}
          />
        </div>
      )}
    </div>
  );
}
