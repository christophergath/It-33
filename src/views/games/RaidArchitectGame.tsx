import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Lightbulb,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import {
  generateRaidPowerScenario,
  type RaidLevelName,
} from '../../engine/raidPowerGenerator';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import type { RaidScenario, RaidScenarioType } from '../../types/games';
import type { BuddyMood } from '../../components/shared/StudyBuddyMascot';
import {
  HintLadderCard,
  MiniCalculatorDrawer,
  ROUND_LENGTH,
  StudioHeader,
  StudioRoundSummary,
  type StudioScaffoldMode,
  type StudioSurfaceMode,
} from '../../components/games/StudioToolkit';
import {
  BackupTimelineVisualizer,
  RaidDriveBayVisualizer,
  RaidFormulaCheatSheet,
  RaidSandboxLab,
  UpsPowerCockpit,
} from '../../components/games/RaidVisualizers';

const RAID_LEVELS: RaidLevelName[] = ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6', 'RAID 10'];

type TaskStatus = 'answering' | 'needs-fix' | 'solved' | 'revealed';

export function RaidArchitectGame() {
  const { setActiveView, recordMinigameReward } = useGameStore();
  const { t, l, language } = useTranslation();

  const [surfaceMode, setSurfaceMode] = useState<StudioSurfaceMode>('practice');
  const [scaffoldMode, setScaffoldMode] = useState<StudioScaffoldMode>('learn');
  const [filterType, setFilterType] = useState<'all' | RaidScenarioType>('all');
  const [scenario, setScenario] = useState<RaidScenario>(() => generateRaidPowerScenario(undefined));

  // Inputs
  const [raidChoice, setRaidChoice] = useState<RaidLevelName>('RAID 5');
  const [drivesInput, setDrivesInput] = useState('');
  const [capacityInput, setCapacityInput] = useState('');
  const [backupStorageInput, setBackupStorageInput] = useState('');
  const [restoreChainInput, setRestoreChainInput] = useState('');
  const [upsMinutesInput, setUpsMinutesInput] = useState('');
  const [annualCostInput, setAnnualCostInput] = useState('');

  // Status & per-field validation
  const [status, setStatus] = useState<TaskStatus>('answering');
  const [attemptNum, setAttemptNum] = useState(0);
  const [fieldResults, setFieldResults] = useState<Record<string, boolean>>({});

  // Learn Mode drawers
  const [hintLevel, setHintLevel] = useState(0);
  const [showCalc, setShowCalc] = useState(false);
  const [showFormulas, setShowFormulas] = useState(false);

  // 5-task round tracking
  const [roundCompleted, setRoundCompleted] = useState(0);
  const [roundSolvedTotal, setRoundSolvedTotal] = useState(0);
  const [roundFirstTry, setRoundFirstTry] = useState(0);
  const [roundXp, setRoundXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const startedAtRef = useRef<number>(Date.now());

  const resetInputs = useCallback(() => {
    setRaidChoice('RAID 5');
    setDrivesInput('');
    setCapacityInput('');
    setBackupStorageInput('');
    setRestoreChainInput('');
    setUpsMinutesInput('');
    setAnnualCostInput('');
    setStatus('answering');
    setAttemptNum(0);
    setFieldResults({});
    setHintLevel(0);
    startedAtRef.current = Date.now();
  }, []);

  const nextScenario = useCallback(
    (nextFilter: 'all' | RaidScenarioType = filterType) => {
      setFilterType(nextFilter);
      setScenario(generateRaidPowerScenario(nextFilter === 'all' ? undefined : nextFilter));
      resetInputs();
    },
    [filterType, resetInputs]
  );

  const handleScaffoldChange = (mode: StudioScaffoldMode) => {
    setScaffoldMode(mode);
    if (mode === 'exam') {
      setHintLevel(0);
      setShowCalc(false);
      setShowFormulas(false);
    }
  };

  const finishTaskAndRecord = (solved: boolean, firstTry: boolean, partialRatio: number) => {
    const durationSec = Math.max(4, Math.round((Date.now() - startedAtRef.current) / 1000));
    const earnedXp = solved ? (firstTry ? 75 : 45) : partialRatio >= 0.5 ? 20 : 10;

    recordMinigameReward({
      gameId: 'raid-architect',
      score: solved ? 100 : Math.round(partialRatio * 100),
      durationSec,
      xp: earnedXp,
      credits: 0, // Coins paused
      moduleId: scenario.type === 'ups' ? 'M2' : 'M5',
      questionsCount: 1,
      correctCount: solved ? 1 : 0,
    });

    setRoundCompleted((c) => c + 1);
    setRoundXp((x) => x + earnedXp);
    if (solved) {
      setRoundSolvedTotal((s) => s + 1);
      if (firstTry) setRoundFirstTry((f) => f + 1);
      setStreak((st) => {
        const next = st + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
    } else {
      setStreak(0);
    }
  };

  const handleAdvanceOrSummary = () => {
    audioEngine.playClick();
    if (roundCompleted >= ROUND_LENGTH) {
      setSummaryOpen(true);
      return;
    }
    nextScenario();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'solved' || status === 'revealed') {
      handleAdvanceOrSummary();
      return;
    }

    const nextAttempt = attemptNum + 1;
    setAttemptNum(nextAttempt);

    let results: Record<string, boolean>;
    if (scenario.type === 'raid') {
      results = {
        raidLevel: raidChoice === scenario.optimalRaidLevel,
        minDrives: drivesInput.trim().length > 0 && Number(drivesInput) === scenario.minDrives,
        usableCapacity:
          capacityInput.trim().length > 0 && Number(capacityInput) === scenario.usableCapacityTb,
      };
    } else if (scenario.type === 'backup') {
      results = {
        totalGb:
          backupStorageInput.trim().length > 0 &&
          Number(backupStorageInput.replace(/[.,\s]/g, '')) === scenario.totalBackupStorageGb,
        restoreChain:
          restoreChainInput.trim().length > 0 &&
          Number(restoreChainInput) === scenario.restoreChainCount,
      };
    } else {
      results = {
        runtimeMin:
          upsMinutesInput.trim().length > 0 &&
          Math.abs(Number(upsMinutesInput) - (scenario.upsRuntimeMinutes ?? 0)) <= 1,
        annualCost:
          annualCostInput.trim().length > 0 &&
          Math.abs(Number(annualCostInput) - (scenario.annualCostEur ?? 0)) <= 2,
      };
    }

    setFieldResults(results);
    const totalFields = Object.keys(results).length;
    const correctFields = Object.values(results).filter(Boolean).length;
    const allRight = correctFields === totalFields;

    if (allRight) {
      audioEngine.playCorrect();
      setStatus('solved');
      finishTaskAndRecord(true, nextAttempt === 1, 1);
    } else {
      audioEngine.playWrong();
      setStatus('needs-fix');
    }
  };

  const handleRevealSolution = () => {
    audioEngine.playClick();
    const totalFields = scenario.type === 'raid' ? 3 : 2;
    const correctFields = Object.values(fieldResults).filter(Boolean).length;
    if (scenario.type === 'raid' && scenario.optimalRaidLevel) {
      setRaidChoice(scenario.optimalRaidLevel);
    }
    setStatus('revealed');
    setHintLevel(3);
    finishTaskAndRecord(false, false, correctFields / totalFields);
  };

  const handleStartNewRound = (nextScaffold?: StudioScaffoldMode) => {
    if (nextScaffold) handleScaffoldChange(nextScaffold);
    setRoundCompleted(0);
    setRoundSolvedTotal(0);
    setRoundFirstTry(0);
    setRoundXp(0);
    setBestStreak(0);
    setSummaryOpen(false);
    nextScenario();
  };

  // 3-step progressive hints per scenario
  const hintSteps = useMemo(() => {
    if (scenario.type === 'raid') {
      const req = scenario.requiredCapacityTb ?? 0;
      const size = scenario.driveSizeTb ?? 2;
      const dataDrives = Math.ceil(req / size);
      const ft = scenario.faultTolerance ?? 1;
      return [
        {
          title: language === 'de' ? 'Passendes RAID-Level wählen' : 'Choose the Optimal RAID Level',
          body:
            ft === 0
              ? language === 'de'
                ? '0 Ausfälle & maximale Geschwindigkeit → RAID 0 (Striping ohne Redundanz).'
                : '0 fault tolerance & maximum speed → RAID 0 (striping, no redundancy).'
              : ft === 2
                ? language === 'de'
                  ? '2 gleichzeitige Plattenausfälle sicher überstehen → RAID 6 (doppelte Parität P+Q).'
                  : 'Must survive 2 simultaneous drive failures → RAID 6 (dual parity P+Q).'
                : scenario.performancePriority
                  ? language === 'de'
                    ? '1 Ausfall + hohe Schreib-IOPS ohne Paritäts-Overhead → RAID 10 (bzw. RAID 1 bei 1 Datenplatte).'
                    : '1 failure + high write IOPS with no parity penalty → RAID 10 (or RAID 1 for 1 data drive).'
                  : language === 'de'
                    ? '1 Ausfall + maximale Speichereffizienz → RAID 5 (ab 3 Platten, sonst RAID 1).'
                    : '1 failure + maximum storage efficiency → RAID 5 (3+ drives, otherwise RAID 1).',
        },
        {
          title: language === 'de' ? 'Datenplatten & Redundanz bestimmen' : 'Compute Data + Redundancy Drives',
          body:
            language === 'de'
              ? `Benötigte Datenplatten: ceil(${req} TB / ${size} TB) = ${dataDrives}. Dazu kommt der Overhead für ${scenario.optimalRaidLevel}.`
              : `Data drives needed: ceil(${req} TB / ${size} TB) = ${dataDrives}. Then add the redundancy overhead for ${scenario.optimalRaidLevel}.`,
        },
        {
          title: language === 'de' ? 'Kompletter Rechenweg' : 'Complete Worked Solution',
          body: l(scenario.explanation),
        },
      ];
    }

    if (scenario.type === 'backup') {
      const base = scenario.baseDataGb ?? 500;
      const daily = scenario.dailyChangeGb ?? 40;
      const strat = scenario.backupStrategy ?? 'Incremental';
      return [
        {
          title: language === 'de' ? 'Formel für die Strategie' : 'Formula for This Strategy',
          body:
            strat === 'Full'
              ? language === 'de'
                ? 'Vollsicherung an allen 7 Tagen: Gesamt = 7 × Vollbackup. Restore-Kette = 1 (nur der letzte Stand).'
                : 'Full backup on all 7 days: Total = 7 × Full. Restore chain = 1 (latest full only).'
              : strat === 'Incremental'
                ? language === 'de'
                  ? 'Inkrementell: Tag 1 Voll + 6 × tägliche Änderung. Restore-Kette = alle 7 Sicherungen!'
                  : 'Incremental: Day 1 Full + 6 × daily change. Restore chain = all 7 backup sets!'
                : language === 'de'
                  ? 'Differenziell: Tag 1 Voll + (1+2+3+4+5+6) × Δ = Voll + 21 × Δ. Restore-Kette = 2 (Tag 1 + Tag 7)!'
                  : 'Differential: Day 1 Full + (1+2+3+4+5+6) × Δ = Full + 21 × Δ. Restore chain = 2 (Day 1 + Day 7)!',
        },
        {
          title: language === 'de' ? 'Werte einsetzen' : 'Plug in the Numbers',
          body:
            strat === 'Full'
              ? `7 × ${base} GB = ${scenario.totalBackupStorageGb} GB`
              : strat === 'Incremental'
                ? `${base} GB + 6 × ${daily} GB = ${base} + ${6 * daily} = ${scenario.totalBackupStorageGb} GB`
                : `${base} GB + 21 × ${daily} GB = ${base} + ${21 * daily} = ${scenario.totalBackupStorageGb} GB`,
        },
        {
          title: language === 'de' ? 'Komplette Lösung' : 'Complete Solution',
          body: l(scenario.explanation),
        },
      ];
    }

    const w = scenario.loadWatts ?? 400;
    const wh = scenario.batteryWh ?? 600;
    const eff = scenario.efficiency ?? 0.8;
    const price = scenario.kwhPriceEur ?? 0.35;
    return [
      {
        title: language === 'de' ? 'Formeln für USV & Jahresstromkosten' : 'UPS & Annual Cost Formulas',
        body:
          language === 'de'
            ? 'USV (Min.) = (Wh × η / W) × 60 · Stromkosten = (W / 1000) × 24 × 365 × €/kWh.'
            : 'UPS (min) = (Wh × η / W) × 60 · Annual cost = (W / 1000) × 24 × 365 × €/kWh.',
      },
      {
        title: language === 'de' ? 'Zwischenwerte berechnen' : 'Calculate Intermediate Values',
        body:
          language === 'de'
            ? `Nutzbare Energie = ${wh} × ${eff} = ${Math.round(wh * eff)} Wh. Jahresverbrauch = ${(w / 1000).toFixed(2)} kW × 8.760 h = ${Math.round((w / 1000) * 8760)} kWh.`
            : `Usable energy = ${wh} × ${eff} = ${Math.round(wh * eff)} Wh. Annual energy = ${(w / 1000).toFixed(2)} kW × 8,760 h = ${Math.round((w / 1000) * 8760)} kWh.`,
      },
      {
        title: language === 'de' ? 'Kompletter Rechenweg' : 'Complete Worked Solution',
        body: `${l(scenario.explanation)} (${price.toFixed(2)} €/kWh)`,
      },
    ];
  }, [l, language, scenario]);

  const calcPresets = useMemo(() => {
    if (scenario.type === 'raid') {
      const req = scenario.requiredCapacityTb ?? 12;
      const size = scenario.driveSizeTb ?? 4;
      return [
        { label: `${req} ÷ ${size}`, expr: `${req}/${size}` },
        { label: `(N−1)×${size}`, expr: `*${size}` },
      ];
    }
    if (scenario.type === 'backup') {
      const base = scenario.baseDataGb ?? 500;
      const daily = scenario.dailyChangeGb ?? 40;
      return [
        { label: `7×${base}`, expr: `7*${base}` },
        { label: `${base}+6×${daily}`, expr: `${base}+6*${daily}` },
        { label: `${base}+21×${daily}`, expr: `${base}+21*${daily}` },
      ];
    }
    const w = scenario.loadWatts ?? 400;
    const wh = scenario.batteryWh ?? 600;
    return [
      { label: `(${wh}×0.8)÷${w}×60`, expr: `(${wh}*0.8)/${w}*60` },
      { label: `(${w}÷1000)×8760×0.35`, expr: `(${w}/1000)*8760*0.35` },
    ];
  }, [scenario]);

  const isLocked = status === 'solved' || status === 'revealed';
  const showVisualProof = isLocked;
  const totalFieldCount = scenario.type === 'raid' ? 3 : 2;
  const correctFieldCount = Object.values(fieldResults).filter(Boolean).length;

  // Live drive preview parameters for RAID
  const previewDriveCount = isLocked
    ? scenario.minDrives ?? 4
    : Math.max(2, Math.min(12, Number(drivesInput) || (raidChoice === 'RAID 6' || raidChoice === 'RAID 10' ? 4 : raidChoice === 'RAID 5' ? 3 : 2)));
  const previewRaidLevel: RaidLevelName = isLocked
    ? scenario.optimalRaidLevel ?? raidChoice
    : raidChoice;

  const mascotMood: BuddyMood =
    status === 'solved'
      ? streak >= 3
        ? 'celebrate'
        : 'proud'
      : status === 'needs-fix'
        ? 'calm'
        : 'happy';

  const mascotMessage =
    surfaceMode === 'sandbox'
      ? language === 'de'
        ? 'Baue eigene RAID-Arrays, Backup-Ketten & USV-Setups im freien Labor!'
        : 'Build custom RAID arrays, backup chains & UPS setups in the free lab!'
      : status === 'solved'
        ? language === 'de'
          ? 'Klasse kalkuliert! Teste unten gern einen Festplattenausfall live.'
          : 'Great calculation! Try clicking a drive bay below to simulate a failure.'
        : status === 'needs-fix'
          ? language === 'de'
            ? 'Teilweise schon richtig — korrigiere nur die markierten Felder!'
            : 'Partway there — just adjust the highlighted fields!'
          : scaffoldMode === 'exam'
            ? language === 'de'
              ? 'Prüfungs-Modus: Keine Hilfen oder Rechner, reiner IHK-Fokus.'
              : 'Exam Mode: No helpers or calculator, authentic IHK focus.'
            : language === 'de'
              ? 'Mit Live-Visualisierung, 3-Stufen-Tipps & eingebautem Mini-Rechner.'
              : 'With live visualizers, 3-step hints & built-in mini calculator.';

  if (summaryOpen) {
    return (
      <StudioRoundSummary
        title={t('modeRaidArchitect')}
        language={language}
        solvedFirstTry={roundFirstTry}
        solvedTotal={roundSolvedTotal}
        roundTotal={ROUND_LENGTH}
        xpEarned={roundXp}
        bestStreak={bestStreak}
        scaffoldMode={scaffoldMode}
        backLabel={t('backToHub')}
        onBack={() => setActiveView('game-hub')}
        onNextRound={() => handleStartNewRound()}
        onSwitchToExam={() => handleStartNewRound('exam')}
        highlightNote={
          language === 'de'
            ? 'IHK-Merksatz: Bei differenziellen 7-Tage-Backups wächst der Faktor immer auf 1+2+3+4+5+6 = 21 × Δ — aber für das Restore brauchst du nur 2 Sicherungen (Tag 1 + Tag 7).'
            : 'Exam rule of thumb: A 7-day differential backup accumulates 1+2+3+4+5+6 = 21 × Δ, yet restoring Day 7 only needs 2 backup sets (Day 1 + Day 7).'
        }
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5" data-testid="raid-architect-studio">
      <StudioHeader
        title={t('modeRaidArchitect')}
        subtitle={t('modeRaidArchitectDesc')}
        language={language}
        backLabel={t('backToHub')}
        onBack={() => setActiveView('game-hub')}
        surfaceMode={surfaceMode}
        onSurfaceModeChange={setSurfaceMode}
        scaffoldMode={scaffoldMode}
        onScaffoldModeChange={handleScaffoldChange}
        sandboxLabel={{ de: 'Architektur-Labor', en: 'Architecture Lab' }}
        roundCompleted={roundCompleted}
        streak={streak}
        mascotMood={mascotMood}
        mascotMessage={mascotMessage}
      />

      {surfaceMode === 'sandbox' ? (
        <RaidSandboxLab language={language} />
      ) : (
        <>
          {/* Scenario Category Switch */}
          <div className="surface-card rounded-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="segmented-rail inline-flex flex-wrap items-center gap-1 p-1 rounded-xl">
              {(
                [
                  { id: 'all', label: t('scenarioAll') },
                  { id: 'raid', label: t('scenarioRaid') },
                  { id: 'backup', label: t('scenarioBackup') },
                  { id: 'ups', label: t('scenarioUps') },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    nextScenario(tab.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    filterType === tab.id
                      ? 'segmented-btn-active'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {scaffoldMode === 'learn' && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setHintLevel((lvl) => (lvl < hintSteps.length ? lvl + 1 : 0));
                  }}
                  className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  <span>
                    {hintLevel === 0
                      ? language === 'de'
                        ? 'Tipp (1/3)'
                        : 'Hint (1/3)'
                      : hintLevel < hintSteps.length
                        ? language === 'de'
                          ? `Tipp (${hintLevel + 1}/3)`
                          : `Hint (${hintLevel + 1}/3)`
                        : language === 'de'
                          ? 'Tipps aus'
                          : 'Hide Hints'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setShowCalc((v) => !v);
                  }}
                  className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                  <span>{language === 'de' ? 'Mini-Rechner' : 'Calculator'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setShowFormulas((v) => !v);
                  }}
                  className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{language === 'de' ? 'Formeln' : 'Formulas'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Challenge Stage */}
          <section
            className={`surface-card rounded-3xl p-5 sm:p-7 space-y-5 transition-colors ${
              status === 'solved'
                ? 'border-emerald-500/45'
                : status === 'needs-fix'
                  ? 'border-amber-500/45'
                  : ''
            }`}
          >
            <div>
              <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                {scenario.type === 'raid'
                  ? language === 'de'
                    ? 'M5 · RAID-Architektur & Speichereffizienz'
                    : 'M5 · RAID Engineering & Storage Efficiency'
                  : scenario.type === 'backup'
                    ? language === 'de'
                      ? 'M5 · 7-Tage-Backup-Kette & Restore'
                      : 'M5 · 7-Day Backup Chain & Restore'
                    : language === 'de'
                      ? 'M2 · USV-Laufzeit & Jahresstromkosten'
                      : 'M2 · UPS Runtime & Annual Power Cost'}
              </div>
              <p className="mt-2 text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {l(scenario.prompt)}
              </p>
            </div>

            {/* Dual-Coding Live Visualizer (Learn Mode OR Post-Solve Proof) */}
            {(scaffoldMode === 'learn' || showVisualProof) && (
              <>
                {scenario.type === 'raid' && (
                  <RaidDriveBayVisualizer
                    key={`${scenario.id}_${previewRaidLevel}_${previewDriveCount}`}
                    raidLevel={previewRaidLevel}
                    driveCount={previewDriveCount}
                    driveSizeTb={scenario.driveSizeTb ?? 4}
                    language={language}
                    interactiveFaultTest={true}
                    hideCapacityNumbers={!showVisualProof}
                  />
                )}

                {scenario.type === 'backup' && scenario.backupStrategy && (
                  <BackupTimelineVisualizer
                    strategy={scenario.backupStrategy}
                    baseDataGb={scenario.baseDataGb ?? 500}
                    dailyChangeGb={scenario.dailyChangeGb ?? 40}
                    days={scenario.days ?? 7}
                    highlightRestore={showVisualProof || hintLevel >= 2}
                    revealTotals={showVisualProof}
                    language={language}
                  />
                )}

                {scenario.type === 'ups' && (
                  <UpsPowerCockpit
                    loadWatts={scenario.loadWatts ?? 400}
                    batteryWh={scenario.batteryWh ?? 600}
                    efficiency={scenario.efficiency ?? 0.8}
                    kwhPriceEur={scenario.kwhPriceEur ?? 0.35}
                    revealCalculated={showVisualProof}
                    language={language}
                  />
                )}
              </>
            )}

            {/* Tool Drawers */}
            {scaffoldMode === 'learn' && hintLevel > 0 && (
              <HintLadderCard
                language={language}
                steps={hintSteps}
                revealedLevel={hintLevel}
                onRevealNext={() => setHintLevel((lvl) => Math.min(hintSteps.length, lvl + 1))}
                onClose={() => setHintLevel(0)}
              />
            )}

            {scaffoldMode === 'learn' && showCalc && (
              <MiniCalculatorDrawer
                language={language}
                quickPresets={calcPresets}
                onClose={() => setShowCalc(false)}
              />
            )}

            {scaffoldMode === 'learn' && showFormulas && (
              <RaidFormulaCheatSheet language={language} onClose={() => setShowFormulas(false)} />
            )}

            {/* Answer Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {scenario.type === 'raid' && (
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {t('optimalRaid')}
                      </span>
                      {'raidLevel' in fieldResults && (
                        <span
                          className={`text-xs font-semibold inline-flex items-center gap-1 ${
                            fieldResults.raidLevel
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {fieldResults.raidLevel ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {language === 'de' ? 'Korrekt' : 'Correct'}
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3.5 h-3.5" />
                              {isLocked
                                ? `→ ${scenario.optimalRaidLevel}`
                                : language === 'de'
                                  ? 'Prüfe RAID-Level'
                                  : 'Check RAID level'}
                            </>
                          )}
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {RAID_LEVELS.map((lvl) => {
                        const lockedCorrect = status === 'needs-fix' && fieldResults.raidLevel === true;
                        const active = raidChoice === lvl;
                        return (
                          <button
                            key={lvl}
                            type="button"
                            disabled={isLocked || lockedCorrect}
                            onClick={() => {
                              audioEngine.playClick();
                              setRaidChoice(lvl);
                            }}
                            className={`py-2.5 px-2 rounded-xl border font-mono text-xs font-bold transition-all cursor-pointer disabled:cursor-default ${
                              active
                                ? 'border-[color:var(--accent-primary)] text-slate-900 dark:text-slate-50 shadow-xs'
                                : 'surface-inset text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/[0.18]'
                            }`}
                            style={active ? { backgroundColor: 'var(--accent-soft)' } : undefined}
                          >
                            {lvl}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        key: 'minDrives',
                        id: 'raid_drives',
                        label: t('minDrives'),
                        value: drivesInput,
                        setValue: setDrivesInput,
                        expected: `${scenario.minDrives}`,
                        placeholder: language === 'de' ? 'z. B. 5' : 'e.g. 5',
                      },
                      {
                        key: 'usableCapacity',
                        id: 'raid_cap',
                        label: t('usableCapacity'),
                        value: capacityInput,
                        setValue: setCapacityInput,
                        expected: `${scenario.usableCapacityTb} TB`,
                        placeholder: language === 'de' ? 'z. B. 12' : 'e.g. 12',
                      },
                    ].map((field) => {
                      const hasChecked = field.key in fieldResults;
                      const ok = fieldResults[field.key] === true;
                      return (
                        <div key={field.key}>
                          <label
                            htmlFor={field.id}
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            {field.label}
                          </label>
                          <div className="relative">
                            <input
                              id={field.id}
                              type="number"
                              value={field.value}
                              disabled={isLocked || (status === 'needs-fix' && ok)}
                              onChange={(e) => field.setValue(e.target.value)}
                              placeholder={field.placeholder}
                              className={`w-full px-3.5 py-2.5 pr-9 rounded-xl surface-inset font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/60 disabled:opacity-80 ${
                                !hasChecked
                                  ? ''
                                  : ok
                                    ? 'border-emerald-500 bg-emerald-500/[0.06]'
                                    : 'border-amber-500 bg-amber-500/[0.05]'
                              }`}
                            />
                            {hasChecked && (
                              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                {ok ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                                )}
                              </div>
                            )}
                          </div>
                          {isLocked && !ok && (
                            <div className="mt-1 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                              → {field.expected}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {scenario.type === 'backup' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      key: 'totalGb',
                      id: 'bkp_gb',
                      label: t('totalBackupGb'),
                      value: backupStorageInput,
                      setValue: setBackupStorageInput,
                      expected: `${scenario.totalBackupStorageGb} GB`,
                      placeholder: language === 'de' ? 'z. B. 1100' : 'e.g. 1100',
                    },
                    {
                      key: 'restoreChain',
                      id: 'bkp_chain',
                      label: t('restoreChain'),
                      value: restoreChainInput,
                      setValue: setRestoreChainInput,
                      expected: `${scenario.restoreChainCount}`,
                      placeholder: language === 'de' ? 'z. B. 2' : 'e.g. 2',
                    },
                  ].map((field) => {
                    const hasChecked = field.key in fieldResults;
                    const ok = fieldResults[field.key] === true;
                    return (
                      <div key={field.key}>
                        <label
                          htmlFor={field.id}
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          {field.label}
                        </label>
                        <div className="relative">
                          <input
                            id={field.id}
                            type="number"
                            value={field.value}
                            disabled={isLocked || (status === 'needs-fix' && ok)}
                            onChange={(e) => field.setValue(e.target.value)}
                            placeholder={field.placeholder}
                            className={`w-full px-3.5 py-2.5 pr-9 rounded-xl surface-inset font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/60 disabled:opacity-80 ${
                              !hasChecked
                                ? ''
                                : ok
                                  ? 'border-emerald-500 bg-emerald-500/[0.06]'
                                  : 'border-amber-500 bg-amber-500/[0.05]'
                            }`}
                          />
                          {hasChecked && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              {ok ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <XCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                              )}
                            </div>
                          )}
                        </div>
                        {isLocked && !ok && (
                          <div className="mt-1 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                            → {field.expected}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {scenario.type === 'ups' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      key: 'runtimeMin',
                      id: 'ups_min',
                      label: t('upsRuntimeMin'),
                      value: upsMinutesInput,
                      setValue: setUpsMinutesInput,
                      expected: `${scenario.upsRuntimeMinutes} ${language === 'de' ? 'Min.' : 'min'}`,
                      placeholder: language === 'de' ? 'z. B. 72' : 'e.g. 72',
                    },
                    {
                      key: 'annualCost',
                      id: 'ups_cost',
                      label: t('annualCostEur'),
                      value: annualCostInput,
                      setValue: setAnnualCostInput,
                      expected: `${scenario.annualCostEur} €`,
                      placeholder: language === 'de' ? 'z. B. 1533' : 'e.g. 1533',
                    },
                  ].map((field) => {
                    const hasChecked = field.key in fieldResults;
                    const ok = fieldResults[field.key] === true;
                    return (
                      <div key={field.key}>
                        <label
                          htmlFor={field.id}
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          {field.label}
                        </label>
                        <div className="relative">
                          <input
                            id={field.id}
                            type="number"
                            value={field.value}
                            disabled={isLocked || (status === 'needs-fix' && ok)}
                            onChange={(e) => field.setValue(e.target.value)}
                            placeholder={field.placeholder}
                            className={`w-full px-3.5 py-2.5 pr-9 rounded-xl surface-inset font-mono text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/60 disabled:opacity-80 ${
                              !hasChecked
                                ? ''
                                : ok
                                  ? 'border-emerald-500 bg-emerald-500/[0.06]'
                                  : 'border-amber-500 bg-amber-500/[0.05]'
                            }`}
                          />
                          {hasChecked && (
                            <div className="absolute right-3 top-1/2 -translate-y-1/2">
                              {ok ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <XCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                              )}
                            </div>
                          )}
                        </div>
                        {isLocked && !ok && (
                          <div className="mt-1 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                            → {field.expected}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Needs-Fix Hypercorrection Prompt */}
              {status === 'needs-fix' && (
                <div className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.07] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm text-amber-900 dark:text-amber-200 font-medium">
                    {language === 'de'
                      ? `${correctFieldCount} von ${totalFieldCount} Angaben stimmen schon! Korrigiere nur die markierten Felder oder öffne den Mini-Rechner.`
                      : `${correctFieldCount} of ${totalFieldCount} values are already right! Adjust the highlighted fields or open the mini calculator.`}
                  </div>
                  <button
                    type="button"
                    onClick={handleRevealSolution}
                    className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {language === 'de' ? 'Rechenweg & Lösung zeigen' : 'Show Solution'}
                  </button>
                </div>
              )}

              {/* Solved / Revealed Worked Explanation */}
              {(status === 'solved' || status === 'revealed') && (
                <div
                  className={`rounded-2xl border p-4 space-y-1.5 ${
                    status === 'solved'
                      ? 'border-emerald-500/35 bg-emerald-500/[0.07]'
                      : 'border-slate-300/80 dark:border-white/[0.1] surface-inset'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        status === 'solved' ? 'text-emerald-600 dark:text-emerald-400' : 'text-sky-600 dark:text-sky-400'
                      }`}
                    />
                    <span>
                      {status === 'solved'
                        ? language === 'de'
                          ? attemptNum === 1
                            ? 'Direkt im 1. Versuch richtig!'
                            : 'Stark korrigiert — richtig gelöst!'
                          : attemptNum === 1
                            ? 'Correct on your first try!'
                            : 'Great correction — solved!'
                        : language === 'de'
                          ? 'Musterlösung & Rechenweg'
                          : 'Worked Solution'}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {l(scenario.explanation)}
                  </p>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/80 dark:border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    nextScenario();
                  }}
                  className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{language === 'de' ? 'Neue Aufgabe' : 'Skip Task'}</span>
                </button>

                <button
                  type="submit"
                  className="btn-accent px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    {isLocked
                      ? roundCompleted >= ROUND_LENGTH
                        ? language === 'de'
                          ? 'Runden-Auswertung ansehen'
                          : 'View Round Summary'
                        : t('nextQuestion')
                      : status === 'needs-fix'
                        ? language === 'de'
                          ? 'Korrektur prüfen'
                          : 'Check Correction'
                        : t('submitAnswer')}
                  </span>
                  {isLocked && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </form>
          </section>
        </>
      )}
    </div>
  );
}
