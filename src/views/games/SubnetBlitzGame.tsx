import { useCallback, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Binary,
  BookOpen,
  Calculator,
  CheckCircle2,
  Lightbulb,
  RefreshCw,
  Wand2,
  XCircle,
} from 'lucide-react';
import {
  computeSubnetBlockInfo,
  generateSubnetProblem,
  generateSubnetSizingProblem,
  type SubnetSizingProblem,
} from '../../engine/subnetGenerator';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import type { SubnetProblem } from '../../types/games';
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
  CidrCheatSheetDrawer,
  SubnetBinaryBreakdown,
  SubnetBlockVisualizer,
  SubnetSandboxLab,
} from '../../components/games/SubnetVisualizers';

type SubnetTaskFilter = 'mix' | 'analyze' | 'sizing';

type ActiveSubnetTask =
  | { kind: 'analyze'; data: SubnetProblem }
  | { kind: 'sizing'; data: SubnetSizingProblem };

type TaskStatus = 'answering' | 'needs-fix' | 'solved' | 'revealed';

function createTask(filter: SubnetTaskFilter, difficulty: 1 | 2 | 3): ActiveSubnetTask {
  const pickKind =
    filter === 'mix' ? (Math.random() < 0.62 ? 'analyze' : 'sizing') : filter;
  if (pickKind === 'sizing') {
    return { kind: 'sizing', data: generateSubnetSizingProblem(difficulty) };
  }
  return { kind: 'analyze', data: generateSubnetProblem(difficulty) };
}

function normalizeCidrInput(raw: string): number {
  const cleaned = raw.trim().replace(/^\//, '');
  if (!/^\d{1,2}$/.test(cleaned)) return -1;
  return Number(cleaned);
}

export function SubnetBlitzGame() {
  const { setActiveView, recordMinigameReward } = useGameStore();
  const { t, language } = useTranslation();

  const [surfaceMode, setSurfaceMode] = useState<StudioSurfaceMode>('practice');
  const [scaffoldMode, setScaffoldMode] = useState<StudioScaffoldMode>('learn');
  const [taskFilter, setTaskFilter] = useState<SubnetTaskFilter>('mix');
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(2);

  const [task, setTask] = useState<ActiveSubnetTask>(() => createTask('mix', 2));
  const [status, setStatus] = useState<TaskStatus>('answering');
  const [attemptNum, setAttemptNum] = useState(0);

  // Analyze inputs
  const [networkInput, setNetworkInput] = useState('');
  const [broadcastInput, setBroadcastInput] = useState('');
  const [firstHostInput, setFirstHostInput] = useState('');
  const [lastHostInput, setLastHostInput] = useState('');
  const [usableInput, setUsableInput] = useState('');

  // Sizing (VLSM Host -> CIDR) inputs
  const [cidrInput, setCidrInput] = useState('');
  const [maskInput, setMaskInput] = useState('');
  const [sizingUsableInput, setSizingUsableInput] = useState('');

  // Field-level validation (true = locked green, false = needs fix)
  const [fieldResults, setFieldResults] = useState<Record<string, boolean>>({});

  // Learn Mode drawers
  const [hintLevel, setHintLevel] = useState(0);
  const [showCalc, setShowCalc] = useState(false);
  const [showBinary, setShowBinary] = useState(false);
  const [showCheatSheet, setShowCheatSheet] = useState(false);

  // 5-task round tracking
  const [roundCompleted, setRoundCompleted] = useState(0);
  const [roundSolvedTotal, setRoundSolvedTotal] = useState(0);
  const [roundFirstTry, setRoundFirstTry] = useState(0);
  const [roundXp, setRoundXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const taskStartedAtRef = useRef<number>(Date.now());

  const analyzeBlockInfo = useMemo(() => {
    if (task.kind !== 'analyze') return null;
    return computeSubnetBlockInfo(task.data.ip, task.data.cidr);
  }, [task]);

  const resetInputsForTask = useCallback(() => {
    setNetworkInput('');
    setBroadcastInput('');
    setFirstHostInput('');
    setLastHostInput('');
    setUsableInput('');
    setCidrInput('');
    setMaskInput('');
    setSizingUsableInput('');
    setFieldResults({});
    setStatus('answering');
    setAttemptNum(0);
    setHintLevel(0);
    taskStartedAtRef.current = Date.now();
  }, []);

  const loadNewTask = useCallback(
    (nextFilter: SubnetTaskFilter = taskFilter, nextDiff: 1 | 2 | 3 = difficulty) => {
      setTask(createTask(nextFilter, nextDiff));
      resetInputsForTask();
    },
    [difficulty, resetInputsForTask, taskFilter]
  );

  const handleScaffoldChange = (mode: StudioScaffoldMode) => {
    setScaffoldMode(mode);
    if (mode === 'exam') {
      setHintLevel(0);
      setShowCalc(false);
      setShowBinary(false);
      setShowCheatSheet(false);
    }
  };

  const applySmartPrefix = () => {
    if (task.kind !== 'analyze' || !analyzeBlockInfo?.fixedPrefix) return;
    audioEngine.playClick();
    const pfx = analyzeBlockInfo.fixedPrefix;
    if (!fieldResults.network && !networkInput.trim()) setNetworkInput(pfx);
    if (!fieldResults.broadcast && !broadcastInput.trim()) setBroadcastInput(pfx);
    if (!fieldResults.firstHost && !firstHostInput.trim()) setFirstHostInput(pfx);
    if (!fieldResults.lastHost && !lastHostInput.trim()) setLastHostInput(pfx);
  };

  const finishTaskAndRecord = (solved: boolean, firstTry: boolean, partialRatio: number) => {
    const durationSec = Math.max(4, Math.round((Date.now() - taskStartedAtRef.current) / 1000));
    const earnedXp = solved
      ? (firstTry ? 50 : 30) * difficulty
      : partialRatio >= 0.5
        ? 15
        : 5;

    recordMinigameReward({
      gameId: 'subnet-blitz',
      score: solved ? 100 : Math.round(partialRatio * 100),
      durationSec,
      xp: earnedXp,
      credits: 0, // Coins paused
      subnetSolved: solved,
      moduleId: 'M1',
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
    loadNewTask();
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
    if (task.kind === 'analyze') {
      const p = task.data;
      results = {
        network: networkInput.trim() === p.networkAddress,
        broadcast: broadcastInput.trim() === p.broadcastAddress,
        firstHost: firstHostInput.trim() === p.firstUsableHost,
        lastHost: lastHostInput.trim() === p.lastUsableHost,
        usable:
          usableInput.trim().length > 0 &&
          Number(usableInput.replace(/[.,\s]/g, '')) === p.totalUsableHosts,
      };
    } else {
      const s = task.data;
      results = {
        cidr: normalizeCidrInput(cidrInput) === s.cidr,
        mask: maskInput.trim() === s.subnetMask,
        usable:
          sizingUsableInput.trim().length > 0 &&
          Number(sizingUsableInput.replace(/[.,\s]/g, '')) === s.usableHosts,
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
    const totalFields = task.kind === 'analyze' ? 5 : 3;
    const correctFields = Object.values(fieldResults).filter(Boolean).length;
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
    loadNewTask();
  };

  // Build 3-step progressive hint ladder for the current task
  const hintSteps = useMemo(() => {
    if (task.kind === 'analyze' && analyzeBlockInfo) {
      const p = task.data;
      const b = analyzeBlockInfo;
      const octNum = b.interestingOctetIndex + 1;
      const multiplesPreview = Array.from(
        { length: Math.min(5, Math.floor(256 / b.blockSize)) },
        (_, i) => i * b.blockSize
      ).join(', ');
      return [
        {
          title: language === 'de' ? 'Interessantes Oktett & Magic Number' : 'Interesting Octet & Magic Number',
          body:
            language === 'de'
              ? `Subnetzmaske ${p.subnetMask} → Oktett ${octNum} ist ${b.maskOctet}. Magic Number = 256 − ${b.maskOctet} = ${b.blockSize}.`
              : `Subnet mask ${p.subnetMask} → Octet ${octNum} is ${b.maskOctet}. Magic Number = 256 − ${b.maskOctet} = ${b.blockSize}.`,
        },
        {
          title: language === 'de' ? 'Passenden Subnetz-Block finden' : 'Locate the Matching Subnet Block',
          body:
            language === 'de'
              ? `Vielfache von ${b.blockSize}: ${multiplesPreview}${256 / b.blockSize > 5 ? ', …' : ''}. Der Zielwert .${b.targetOctetValue} liegt im Block ${b.blockStart} bis ${b.blockEnd}.`
              : `Multiples of ${b.blockSize}: ${multiplesPreview}${256 / b.blockSize > 5 ? ', …' : ''}. Target .${b.targetOctetValue} sits inside block ${b.blockStart} to ${b.blockEnd}.`,
        },
        {
          title: language === 'de' ? 'Kompletter Rechenweg' : 'Complete Worked Solution',
          body:
            language === 'de'
              ? `Netz-ID = ${p.networkAddress} · Broadcast = ${p.broadcastAddress} · Hosts = ${p.firstUsableHost} bis ${p.lastUsableHost} · Anzahl = 2^(32−${p.cidr}) − 2 = ${p.totalUsableHosts.toLocaleString('de-DE')}.`
              : `Net ID = ${p.networkAddress} · Broadcast = ${p.broadcastAddress} · Hosts = ${p.firstUsableHost} to ${p.lastUsableHost} · Count = 2^(32−${p.cidr}) − 2 = ${p.totalUsableHosts.toLocaleString('en-US')}.`,
        },
      ];
    }

    if (task.kind === 'sizing') {
      const s = task.data;
      return [
        {
          title: language === 'de' ? 'Host-Formel anwenden' : 'Apply the Host Formula',
          body:
            language === 'de'
              ? `Suche die kleinste Zweierpotenz mit 2^h − 2 ≥ ${s.requiredHosts} (Netz-ID & Broadcast abziehen!).`
              : `Find the smallest power of 2 where 2^h − 2 ≥ ${s.requiredHosts} (subtract Net ID & Broadcast!).`,
        },
        {
          title: language === 'de' ? 'Passende Host-Bits bestimmen' : 'Find Required Host Bits',
          body:
            language === 'de'
              ? `2^${s.hostBits - 1} − 2 = ${Math.pow(2, s.hostBits - 1) - 2} (zu klein), aber 2^${s.hostBits} − 2 = ${s.usableHosts} ≥ ${s.requiredHosts}. Also h = ${s.hostBits} Host-Bits.`
              : `2^${s.hostBits - 1} − 2 = ${Math.pow(2, s.hostBits - 1) - 2} (too small), while 2^${s.hostBits} − 2 = ${s.usableHosts} ≥ ${s.requiredHosts}. So h = ${s.hostBits} host bits.`,
        },
        {
          title: language === 'de' ? 'CIDR & Subnetzmaske berechnen' : 'Calculate CIDR & Subnet Mask',
          body:
            language === 'de'
              ? `CIDR = 32 − ${s.hostBits} = /${s.cidr} → Subnetzmaske ${s.subnetMask} → ${s.usableHosts.toLocaleString('de-DE')} nutzbare Hosts.`
              : `CIDR = 32 − ${s.hostBits} = /${s.cidr} → Subnet mask ${s.subnetMask} → ${s.usableHosts.toLocaleString('en-US')} usable hosts.`,
        },
      ];
    }

    return [];
  }, [analyzeBlockInfo, language, task]);

  const calcPresets = useMemo(() => {
    if (task.kind === 'analyze' && analyzeBlockInfo) {
      return [
        { label: `256 − ${analyzeBlockInfo.maskOctet}`, expr: `256-${analyzeBlockInfo.maskOctet}` },
        { label: `2^${32 - task.data.cidr} − 2`, expr: `2^${32 - task.data.cidr}-2` },
      ];
    }
    if (task.kind === 'sizing') {
      return [
        { label: '2^6 − 2', expr: '2^6-2' },
        { label: '2^7 − 2', expr: '2^7-2' },
        { label: '2^8 − 2', expr: '2^8-2' },
        { label: '32 − h', expr: '32-' },
      ];
    }
    return [];
  }, [analyzeBlockInfo, task]);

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
        ? 'Experimentiere frei mit IPv4-Adressen und CIDR-Präfixen.'
        : 'Experiment freely with any IPv4 address and CIDR prefix.'
      : status === 'solved'
        ? language === 'de'
          ? 'Sauber gerechnet! Schau dir unten gern den visuellen Beweis an.'
          : 'Spot on! Check out the visual block proof below.'
        : status === 'needs-fix'
          ? language === 'de'
            ? 'Richtige Felder sind gesichert — korrigiere nur die markierten Felder!'
            : 'Correct fields are locked in — just adjust the highlighted ones!'
          : scaffoldMode === 'exam'
            ? language === 'de'
              ? 'Prüfungs-Modus aktiv: Keine Hilfen, reiner IHK-Fokus.'
              : 'Exam Mode active: Helpers hidden for authentic exam focus.'
            : language === 'de'
              ? 'Entspanntes Verstehen mit Block-Visualizer, Tipps & Mini-Rechner.'
              : 'Calm mastery with Block Visualizer, progressive hints & mini calculator.';

  if (summaryOpen) {
    return (
      <StudioRoundSummary
        title={t('modeSubnetBlitz')}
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
            ? 'Profi-Tipp: Mit der Magic-Number-Methode (256 − Maskenoktett) löst du fast jede IHK-Subnetting-Aufgabe in unter 30 Sekunden im Kopf.'
            : 'Pro Tip: Using the Magic Number method (256 − mask octet), you can solve almost any IPv4 subnetting question mentally in under 30 seconds.'
        }
      />
    );
  }

  const isLocked = status === 'solved' || status === 'revealed';
  const showVisualProof = isLocked;
  const correctFieldCount = Object.values(fieldResults).filter(Boolean).length;
  const totalFieldCount = task.kind === 'analyze' ? 5 : 3;

  return (
    <div className="max-w-4xl mx-auto space-y-5" data-testid="subnet-studio">
      <StudioHeader
        title={t('modeSubnetBlitz')}
        subtitle={t('modeSubnetBlitzDesc')}
        language={language}
        backLabel={t('backToHub')}
        onBack={() => setActiveView('game-hub')}
        surfaceMode={surfaceMode}
        onSurfaceModeChange={setSurfaceMode}
        scaffoldMode={scaffoldMode}
        onScaffoldModeChange={handleScaffoldChange}
        sandboxLabel={{ de: 'IP-Labor', en: 'IP Lab' }}
        roundCompleted={roundCompleted}
        streak={streak}
        mascotMood={mascotMood}
        mascotMessage={mascotMessage}
      />

      {surfaceMode === 'sandbox' ? (
        <SubnetSandboxLab language={language} />
      ) : (
        <>
          {/* Compact Task Type & Difficulty Controls */}
          <div className="surface-card rounded-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="segmented-rail inline-flex flex-wrap items-center gap-1 p-1 rounded-xl">
              {(
                [
                  { id: 'mix', de: 'Mix (IHK)', en: 'Mix (Exam)' },
                  { id: 'analyze', de: 'Netz-Analyse', en: 'Network Analysis' },
                  { id: 'sizing', de: 'Host → CIDR (VLSM)', en: 'Hosts → CIDR (VLSM)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setTaskFilter(opt.id);
                    loadNewTask(opt.id, difficulty);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    taskFilter === opt.id
                      ? 'segmented-btn-active'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {language === 'de' ? opt.de : opt.en}
                </button>
              ))}
            </div>

            <div className="segmented-rail inline-flex items-center gap-1 p-1 rounded-xl">
              {([1, 2, 3] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setDifficulty(d);
                    loadNewTask(taskFilter, d);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    difficulty === d
                      ? 'segmented-btn-active'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {d === 1 ? t('diffEasy') : d === 2 ? t('diffMedium') : t('diffHard')}
                </button>
              ))}
            </div>
          </div>

          {/* Main Interactive Challenge Card */}
          <section
            className={`surface-card rounded-3xl p-5 sm:p-7 space-y-5 transition-colors ${
              status === 'solved'
                ? 'border-emerald-500/45'
                : status === 'needs-fix'
                  ? 'border-amber-500/45'
                  : ''
            }`}
          >
            {/* Prompt Header */}
            {task.kind === 'analyze' ? (
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {language === 'de'
                      ? 'M1 · IPv4 Netz-Analyse'
                      : 'M1 · IPv4 Network Analysis'}
                  </div>
                  <div className="mt-1 font-mono text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight tabular-nums">
                    {task.data.ip}
                    <span style={{ color: 'var(--accent-primary)' }}>/{task.data.cidr}</span>
                  </div>
                  <div className="mt-1 text-xs font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                    {language === 'de' ? 'Subnetzmaske:' : 'Subnet Mask:'}{' '}
                    <strong className="text-slate-800 dark:text-slate-200">{task.data.subnetMask}</strong>
                  </div>
                </div>

                {scaffoldMode === 'learn' && analyzeBlockInfo?.fixedPrefix && !isLocked && (
                  <button
                    type="button"
                    onClick={applySmartPrefix}
                    className="btn-secondary px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Wand2 className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                    <span>
                      {language === 'de'
                        ? `Präfix „${analyzeBlockInfo.fixedPrefix}“ ausfüllen`
                        : `Pre-fill "${analyzeBlockInfo.fixedPrefix}"`}
                    </span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  {language === 'de'
                    ? 'M1 · IHK-VLSM Dimensionierung (Host-Bedarf → CIDR)'
                    : 'M1 · IHK VLSM Sizing (Host Demand → CIDR)'}
                </div>
                <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                  {language === 'de' ? (
                    <>
                      Die Abteilung <strong>{task.data.department.de}</strong> benötigt mindestens{' '}
                      <span
                        className="font-mono font-extrabold px-1.5 py-0.5 rounded-lg surface-inset tabular-nums"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {task.data.requiredHosts} nutzbare Hosts
                      </span>
                      . Bestimme das kleinstmögliche CIDR-Präfix, die zugehörige Subnetzmaske und die exakte Anzahl nutzbarer Hosts.
                    </>
                  ) : (
                    <>
                      The <strong>{task.data.department.en}</strong> department requires at least{' '}
                      <span
                        className="font-mono font-extrabold px-1.5 py-0.5 rounded-lg surface-inset tabular-nums"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {task.data.requiredHosts} usable hosts
                      </span>
                      . Determine the smallest CIDR prefix, its subnet mask, and the exact number of usable hosts.
                    </>
                  )}
                </p>
              </div>
            )}

            {/* Interactive Block Visualizer (shown in Learn Mode OR after completion as visual proof) */}
            {task.kind === 'analyze' &&
              analyzeBlockInfo &&
              (scaffoldMode === 'learn' || showVisualProof) && (
                <SubnetBlockVisualizer
                  problem={task.data}
                  blockInfo={analyzeBlockInfo}
                  revealExactBounds={showVisualProof || hintLevel >= 2}
                  language={language}
                />
              )}

            {/* Learn Mode Tool Drawer Bar */}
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
                        ? 'Tipp (Stufe 1/3)'
                        : 'Hint (Step 1/3)'
                      : hintLevel < hintSteps.length
                        ? language === 'de'
                          ? `Nächster Tipp (${hintLevel + 1}/3)`
                          : `Next Hint (${hintLevel + 1}/3)`
                        : language === 'de'
                          ? 'Tipps ausblenden'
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

                {task.kind === 'analyze' && (
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setShowBinary((v) => !v);
                    }}
                    className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Binary className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span>{showBinary ? t('hideBinaryPad') : t('toggleBinaryPad')}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setShowCheatSheet((v) => !v);
                  }}
                  className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{language === 'de' ? 'CIDR-Tabelle' : 'CIDR Table'}</span>
                </button>
              </div>
            )}

            {/* Open Tool Drawers */}
            {scaffoldMode === 'learn' && hintLevel > 0 && (
              <HintLadderCard
                language={language}
                steps={hintSteps}
                revealedLevel={hintLevel}
                onRevealNext={() => setHintLevel((l) => Math.min(hintSteps.length, l + 1))}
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

            {scaffoldMode === 'learn' && showBinary && task.kind === 'analyze' && analyzeBlockInfo && (
              <SubnetBinaryBreakdown
                problem={task.data}
                interestingOctetIndex={analyzeBlockInfo.interestingOctetIndex}
                revealNetwork={isLocked}
                language={language}
              />
            )}

            {scaffoldMode === 'learn' && showCheatSheet && (
              <CidrCheatSheetDrawer language={language} onClose={() => setShowCheatSheet(false)} />
            )}

            {/* Answer Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {task.kind === 'analyze' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    {
                      key: 'network',
                      label: t('networkAddress'),
                      value: networkInput,
                      setValue: setNetworkInput,
                      expected: task.data.networkAddress,
                      placeholder: language === 'de' ? 'z. B. 192.168.10.128' : 'e.g. 192.168.10.128',
                    },
                    {
                      key: 'broadcast',
                      label: t('broadcastAddress'),
                      value: broadcastInput,
                      setValue: setBroadcastInput,
                      expected: task.data.broadcastAddress,
                      placeholder: language === 'de' ? 'z. B. 192.168.10.191' : 'e.g. 192.168.10.191',
                    },
                    {
                      key: 'firstHost',
                      label: t('firstUsableHost'),
                      value: firstHostInput,
                      setValue: setFirstHostInput,
                      expected: task.data.firstUsableHost,
                      placeholder: language === 'de' ? 'z. B. 192.168.10.129' : 'e.g. 192.168.10.129',
                    },
                    {
                      key: 'lastHost',
                      label: t('lastUsableHost'),
                      value: lastHostInput,
                      setValue: setLastHostInput,
                      expected: task.data.lastUsableHost,
                      placeholder: language === 'de' ? 'z. B. 192.168.10.190' : 'e.g. 192.168.10.190',
                    },
                  ].map((field) => {
                    const hasChecked = field.key in fieldResults;
                    const ok = fieldResults[field.key] === true;
                    const fieldDisabled = isLocked || (status === 'needs-fix' && ok);
                    return (
                      <div key={field.key}>
                        <label
                          htmlFor={`subnet_${field.key}`}
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          {field.label}
                        </label>
                        <div className="relative">
                          <input
                            id={`subnet_${field.key}`}
                            type="text"
                            value={field.value}
                            disabled={fieldDisabled}
                            onChange={(e) => field.setValue(e.target.value)}
                            placeholder={field.placeholder}
                            className={`w-full px-3.5 py-2.5 pr-9 rounded-xl surface-inset font-mono text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/60 disabled:opacity-80 ${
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

                  <div className="md:col-span-2">
                    <label
                      htmlFor="subnet_usable"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('usableHosts')}
                      {scaffoldMode === 'learn' && (
                        <span className="font-mono font-normal text-slate-500 ml-1.5">
                          (2^(32−{task.data.cidr}) − 2)
                        </span>
                      )}
                    </label>
                    <div className="relative max-w-xs">
                      <input
                        id="subnet_usable"
                        type="text"
                        inputMode="numeric"
                        value={usableInput}
                        disabled={isLocked || (status === 'needs-fix' && fieldResults.usable === true)}
                        onChange={(e) => setUsableInput(e.target.value)}
                        placeholder={language === 'de' ? 'z. B. 62' : 'e.g. 62'}
                        className={`w-full px-3.5 py-2.5 pr-9 rounded-xl surface-inset font-mono text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/60 disabled:opacity-80 ${
                          !('usable' in fieldResults)
                            ? ''
                            : fieldResults.usable
                              ? 'border-emerald-500 bg-emerald-500/[0.06]'
                              : 'border-amber-500 bg-amber-500/[0.05]'
                        }`}
                      />
                      {'usable' in fieldResults && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          {fieldResults.usable ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <XCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          )}
                        </div>
                      )}
                    </div>
                    {isLocked && !fieldResults.usable && (
                      <div className="mt-1 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                        → {task.data.totalUsableHosts.toLocaleString(language === 'de' ? 'de-DE' : 'en-US')}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      key: 'cidr',
                      label: language === 'de' ? 'Kleinstes CIDR-Präfix' : 'Smallest CIDR Prefix',
                      value: cidrInput,
                      setValue: setCidrInput,
                      expected: `/${task.data.cidr}`,
                      placeholder: language === 'de' ? 'z. B. /26 oder 26' : 'e.g. /26 or 26',
                    },
                    {
                      key: 'mask',
                      label: language === 'de' ? 'Subnetzmaske' : 'Subnet Mask',
                      value: maskInput,
                      setValue: setMaskInput,
                      expected: task.data.subnetMask,
                      placeholder: language === 'de' ? 'z. B. 255.255.255.192' : 'e.g. 255.255.255.192',
                    },
                    {
                      key: 'usable',
                      label: language === 'de' ? 'Nutzbare Hosts im Netz' : 'Usable Hosts in Subnet',
                      value: sizingUsableInput,
                      setValue: setSizingUsableInput,
                      expected: task.data.usableHosts.toLocaleString(language === 'de' ? 'de-DE' : 'en-US'),
                      placeholder: language === 'de' ? 'z. B. 62' : 'e.g. 62',
                    },
                  ].map((field) => {
                    const hasChecked = field.key in fieldResults;
                    const ok = fieldResults[field.key] === true;
                    const fieldDisabled = isLocked || (status === 'needs-fix' && ok);
                    return (
                      <div key={field.key}>
                        <label
                          htmlFor={`sizing_${field.key}`}
                          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                        >
                          {field.label}
                        </label>
                        <div className="relative">
                          <input
                            id={`sizing_${field.key}`}
                            type="text"
                            value={field.value}
                            disabled={fieldDisabled}
                            onChange={(e) => field.setValue(e.target.value)}
                            placeholder={field.placeholder}
                            className={`w-full px-3.5 py-2.5 pr-9 rounded-xl surface-inset font-mono text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/60 disabled:opacity-80 ${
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

              {/* Contextual Feedback Banner */}
              {status === 'needs-fix' && (
                <div className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.07] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm text-amber-900 dark:text-amber-200 font-medium">
                    {language === 'de'
                      ? `${correctFieldCount} von ${totalFieldCount} Feldern stimmen schon! Korrigiere einfach die markierten Felder und prüfe nochmal.`
                      : `${correctFieldCount} of ${totalFieldCount} fields are already right! Adjust the highlighted fields and check again.`}
                  </div>
                  <button
                    type="button"
                    onClick={handleRevealSolution}
                    className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {language === 'de' ? 'Rechenweg & Lösung zeigen' : 'Show Solution & Walkthrough'}
                  </button>
                </div>
              )}

              {(status === 'solved' || status === 'revealed') && (
                <div
                  className={`rounded-2xl border p-4 space-y-2 ${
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
                            ? 'Direkt im 1. Versuch gelöst!'
                            : 'Stark nachgebessert und richtig gelöst!'
                          : attemptNum === 1
                            ? 'Solved on your first try!'
                            : 'Great correction — solved!'
                        : language === 'de'
                          ? 'Musterlösung & Rechenweg'
                          : 'Worked Solution'}
                    </span>
                  </div>
                  <div className="space-y-1 text-xs sm:text-sm font-mono text-slate-700 dark:text-slate-300 leading-relaxed">
                    {hintSteps.map((step, i) => (
                      <p key={i}>
                        <span className="font-sans font-semibold text-slate-500 dark:text-slate-400 mr-1.5">
                          {i + 1}.
                        </span>
                        {step.body}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/80 dark:border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    loadNewTask();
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
                        : t('nextSubnet')
                      : status === 'needs-fix'
                        ? language === 'de'
                          ? 'Korrektur prüfen'
                          : 'Check Correction'
                        : t('checkSubnet')}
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
