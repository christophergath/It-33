import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Keyboard,
  Lightbulb,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import { audioEngine } from '../../engine/audioEngine';
import { useGameStore } from '../../store/useGameStore';
import { useTranslation } from '../../i18n/useTranslation';
import type { BuddyMood } from '../../components/shared/StudyBuddyMascot';
import {
  HintLadderCard,
  ROUND_LENGTH,
  StudioHeader,
  StudioRoundSummary,
  type StudioScaffoldMode,
  type StudioSurfaceMode,
} from '../../components/games/StudioToolkit';

type ConversionKind =
  | 'dec-to-bin'
  | 'bin-to-dec'
  | 'dec-to-hex'
  | 'hex-to-dec'
  | 'bin-to-hex'
  | 'hex-to-bin';

type ModeFilter = 'mix' | 'dec-to-bin' | 'bin-to-dec' | 'dec-to-hex' | 'hex-to-dec' | 'nibble';
type WidthPreset = '4bit' | '8bit' | 'ihk-octets';
type BitWidth = 4 | 8;

interface BinaryChallenge {
  kind: ConversionKind;
  value: number;
  bitsWidth: BitWidth;
}

const BIT_WEIGHTS_8 = [128, 64, 32, 16, 8, 4, 2, 1] as const;
const BIT_WEIGHTS_4 = [8, 4, 2, 1] as const;
const HEX_DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'] as const;
const IHK_OCTET_VALUES = [128, 192, 224, 240, 248, 252, 254, 255, 172, 168, 127, 10, 64, 32, 16] as const;

const SUBNET_MASK_PRESETS = [
  { label: '/25 · 128', value: 128 },
  { label: '/26 · 192', value: 192 },
  { label: '/27 · 224', value: 224 },
  { label: '/28 · 240', value: 240 },
  { label: '/29 · 248', value: 248 },
  { label: '/30 · 252', value: 252 },
  { label: '/24 · 255', value: 255 },
  { label: '172 (RFC1918)', value: 172 },
  { label: '168 (RFC1918)', value: 168 },
];

function pickChallenge(
  filter: ModeFilter,
  preset: WidthPreset,
  prevValue?: number
): BinaryChallenge {
  const pool: ConversionKind[] =
    filter === 'mix'
      ? ['dec-to-bin', 'bin-to-dec', 'dec-to-hex', 'hex-to-dec', 'bin-to-hex', 'hex-to-bin']
      : filter === 'nibble'
        ? ['bin-to-hex', 'hex-to-bin']
        : [filter];

  const kind = pool[Math.floor(Math.random() * pool.length)];
  const bitsWidth: BitWidth = preset === '4bit' ? 4 : 8;

  if (preset === 'ihk-octets') {
    const candidates = IHK_OCTET_VALUES.filter((v) => v !== prevValue);
    const value = candidates[Math.floor(Math.random() * candidates.length)] ?? 192;
    return { kind, value, bitsWidth: 8 };
  }

  const maxVal = bitsWidth === 4 ? 15 : 255;
  let value = 1 + Math.floor(Math.random() * maxVal);
  if (prevValue !== undefined && value === prevValue) {
    value = (value % maxVal) + 1;
  }
  return { kind, value, bitsWidth };
}

function formatBinary(value: number, bitsWidth: BitWidth): string {
  const raw = value.toString(2).padStart(bitsWidth, '0');
  return bitsWidth === 8 ? `${raw.slice(0, 4)} ${raw.slice(4)}` : raw;
}

function formatHex(value: number, bitsWidth: BitWidth): string {
  const pad = bitsWidth === 8 ? 2 : 1;
  return `0x${value.toString(16).toUpperCase().padStart(pad, '0')}`;
}

function buildHintSteps(
  challenge: BinaryChallenge,
  language: 'de' | 'en'
): Array<{ title: string; body: string }> {
  const { kind, value, bitsWidth } = challenge;
  const weights = bitsWidth === 8 ? BIT_WEIGHTS_8 : BIT_WEIGHTS_4;
  const binRaw = value.toString(2).padStart(bitsWidth, '0');
  const binGrouped = formatBinary(value, bitsWidth);
  const hexPad = bitsWidth === 8 ? 2 : 1;
  const hexRaw = value.toString(16).toUpperCase().padStart(hexPad, '0');
  const hexFull = `0x${hexRaw}`;
  const activeWeights = weights.filter((_, idx) => binRaw[idx] === '1');
  const sumExpr = activeWeights.length > 0 ? activeWeights.join(' + ') : '0';
  const high = Math.floor(value / 16);
  const low = value % 16;

  if (kind === 'dec-to-bin') {
    return [
      {
        title: language === 'de' ? 'Größte passende Zweierpotenz' : 'Largest Fitting Power of 2',
        body:
          language === 'de'
            ? `Starte links beim größten Stellenwert ≤ ${value}: das ist ${activeWeights[0] ?? 0}. Ziehe ihn ab und wiederhole.`
            : `Start from the largest place value ≤ ${value}: that's ${activeWeights[0] ?? 0}. Subtract and repeat.`,
      },
      {
        title: language === 'de' ? 'Zerlegung in Stellenwerte' : 'Place-Value Breakdown',
        body: `${value} = ${sumExpr}`,
      },
      {
        title: language === 'de' ? 'Fertiges Bitmuster' : 'Final Bit Pattern',
        body: `${sumExpr} → ${binGrouped} (${hexFull})`,
      },
    ];
  }

  if (kind === 'bin-to-dec') {
    return [
      {
        title: language === 'de' ? 'Nur die 1-Bits zählen' : 'Only Count the 1-Bits',
        body:
          language === 'de'
            ? `Ordne jedem gesetzten 1-Bit seinen Stellenwert (${bitsWidth === 8 ? '128, 64, 32, 16 | 8, 4, 2, 1' : '8, 4, 2, 1'}) zu.`
            : `Map each 1-bit to its weight (${bitsWidth === 8 ? '128, 64, 32, 16 | 8, 4, 2, 1' : '8, 4, 2, 1'}).`,
      },
      {
        title: language === 'de' ? 'Aktive Stellenwerte addieren' : 'Sum Active Weights',
        body: `${activeWeights.join(' + ')}`,
      },
      {
        title: language === 'de' ? 'Endergebnis' : 'Final Result',
        body: `${sumExpr} = ${value}`,
      },
    ];
  }

  if (kind === 'dec-to-hex') {
    return [
      {
        title: language === 'de' ? 'Division durch 16' : 'Divide by 16',
        body:
          bitsWidth === 4
            ? language === 'de'
              ? 'Bei 0–15 entspricht der Wert direkt einer Hex-Ziffer (10=A, 11=B, 12=C, 13=D, 14=E, 15=F).'
              : 'For 0–15, the value maps directly to one hex digit (10=A, 11=B, 12=C, 13=D, 14=E, 15=F).'
            : language === 'de'
              ? `Teile ${value} mit Rest durch 16: Quotient = linke Hex-Ziffer, Rest = rechte Hex-Ziffer.`
              : `Divide ${value} by 16 with remainder: quotient = high digit, remainder = low digit.`,
      },
      {
        title: language === 'de' ? 'Quotient & Rest' : 'Quotient & Remainder',
        body:
          bitsWidth === 4
            ? `${value} → ${HEX_DIGITS[value]}`
            : `${value} ÷ 16 = ${high} (Rest ${low}) → ${high} = ${HEX_DIGITS[high]}, ${low} = ${HEX_DIGITS[low]}`,
      },
      {
        title: language === 'de' ? 'Endergebnis' : 'Final Result',
        body: `${value}₁₀ = ${hexFull} (Binär: ${binGrouped})`,
      },
    ];
  }

  if (kind === 'hex-to-dec') {
    return [
      {
        title: language === 'de' ? 'Hex-Stellenwerte nutzen' : 'Use Hex Place Values',
        body:
          bitsWidth === 4
            ? language === 'de'
              ? 'Merke: A=10, B=11, C=12, D=13, E=14, F=15.'
              : 'Remember: A=10, B=11, C=12, D=13, E=14, F=15.'
            : language === 'de'
              ? 'Formel: (linke Hex-Ziffer × 16) + (rechte Hex-Ziffer × 1).'
              : 'Formula: (high hex digit × 16) + (low hex digit × 1).',
      },
      {
        title: language === 'de' ? 'Werte einsetzen' : 'Plug in the Digits',
        body:
          bitsWidth === 4
            ? `${hexRaw} = ${value}`
            : `${HEX_DIGITS[high]} (${high}) × 16 + ${HEX_DIGITS[low]} (${low}) = ${high * 16} + ${low}`,
      },
      {
        title: language === 'de' ? 'Endergebnis' : 'Final Result',
        body: `${hexFull} = ${value}₁₀`,
      },
    ];
  }

  if (kind === 'bin-to-hex') {
    const hiBin = binRaw.slice(0, 4);
    const loBin = bitsWidth === 8 ? binRaw.slice(4) : '';
    return [
      {
        title: language === 'de' ? 'In 4-Bit-Nibbles teilen' : 'Split into 4-Bit Nibbles',
        body:
          bitsWidth === 4
            ? language === 'de'
              ? `Ein 4-Bit-Block hat die Gewichte 8-4-2-1 und ergibt genau 1 Hex-Ziffer.`
              : `A 4-bit nibble uses weights 8-4-2-1 and becomes exactly 1 hex digit.`
            : language === 'de'
              ? `High Nibble = ${hiBin} · Low Nibble = ${loBin}. Wandle jeden 4er-Block einzeln mit 8-4-2-1 um.`
              : `High nibble = ${hiBin} · Low nibble = ${loBin}. Convert each 4-bit block separately using 8-4-2-1.`,
      },
      {
        title: language === 'de' ? 'Nibble-Werte ablesen' : 'Read Each Nibble Value',
        body:
          bitsWidth === 4
            ? `${binRaw} = ${sumExpr} = ${value} → ${HEX_DIGITS[value]}`
            : `${hiBin} = ${high} (${HEX_DIGITS[high]}) · ${loBin} = ${low} (${HEX_DIGITS[low]})`,
      },
      {
        title: language === 'de' ? 'Zusammensetzen' : 'Combine Digits',
        body: `${binGrouped}₂ = ${hexFull}`,
      },
    ];
  }

  // hex-to-bin
  return [
    {
      title: language === 'de' ? 'Jede Hex-Ziffer = 4 Bits' : 'Each Hex Digit = 4 Bits',
      body:
        bitsWidth === 4
          ? language === 'de'
            ? `Wandle ${hexRaw} erst in Dezimal (${value}) um und bilde die Summe mit 8-4-2-1.`
            : `Convert ${hexRaw} to decimal (${value}) and build the sum using 8-4-2-1.`
          : language === 'de'
            ? `Zerlege ${hexRaw} in High-Ziffer ${HEX_DIGITS[high]} (${high}) und Low-Ziffer ${HEX_DIGITS[low]} (${low}).`
            : `Split ${hexRaw} into high digit ${HEX_DIGITS[high]} (${high}) and low digit ${HEX_DIGITS[low]} (${low}).`,
    },
    {
      title: language === 'de' ? 'Beide 4-Bit-Nibbles bilden' : 'Build Both 4-Bit Nibbles',
      body:
        bitsWidth === 4
          ? `${value} = ${sumExpr} → ${binRaw}`
          : `${HEX_DIGITS[high]} → ${high.toString(2).padStart(4, '0')} · ${HEX_DIGITS[low]} → ${low.toString(2).padStart(4, '0')}`,
    },
    {
      title: language === 'de' ? 'Komplettes Bitmuster' : 'Complete Bit Pattern',
      body: `${hexFull} = ${binGrouped}₂ (${value}₁₀)`,
    },
  ];
}

function BitSandboxLab({ language }: { language: 'de' | 'en' }) {
  const [value, setValue] = useState(192);

  const binStr = value.toString(2).padStart(8, '0');
  const bits = binStr.split('').map(Number);
  const highNibble = Math.floor(value / 16);
  const lowNibble = value % 16;
  const activeWeights = BIT_WEIGHTS_8.filter((_, i) => bits[i] === 1);
  const asciiChar = value >= 32 && value <= 126 ? String.fromCharCode(value) : null;

  const toggleBit = (idx: number) => {
    audioEngine.playClick();
    const weight = BIT_WEIGHTS_8[idx];
    setValue((prev) => prev ^ weight);
  };

  return (
    <div className="surface-card rounded-3xl p-5 sm:p-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{language === 'de' ? 'Bit- & Oktett-Labor (Sandkasten)' : 'Bit & Octet Lab (Sandbox)'}</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            {language === 'de'
              ? 'Kippe beliebige Bits oder wähle typische Subnetzmasken-Oktette und beobachte Binär, Dezimal & Hex live.'
              : 'Flip any bit or pick classic subnet-mask octets to see Binary, Decimal, and Hex synchronized live.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setValue(0);
          }}
          className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
        >
          {language === 'de' ? 'Auf 0 setzen' : 'Clear to 0'}
        </button>
      </div>

      {/* Subnet Mask / RFC1918 Quick Presets */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          {language === 'de' ? 'IHK Subnetzmasken- & IPv4-Presets:' : 'IHK Subnet Mask & IPv4 Presets:'}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SUBNET_MASK_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setValue(p.value);
              }}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-mono font-semibold border transition-colors cursor-pointer ${
                value === p.value
                  ? 'border-[color:var(--accent-primary)] text-slate-900 dark:text-slate-50'
                  : 'surface-inset text-slate-700 dark:text-slate-300 hover:border-[color:var(--accent-border)]'
              }`}
              style={value === p.value ? { backgroundColor: 'var(--accent-soft)' } : undefined}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Synchronized High / Low Nibble Switches with Visual Hex Bridge */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            title: language === 'de' ? 'High Nibble (Bits 1–4)' : 'High Nibble (Bits 1–4)',
            start: 0,
            nibbleVal: highNibble,
          },
          {
            title: language === 'de' ? 'Low Nibble (Bits 5–8)' : 'Low Nibble (Bits 5–8)',
            start: 4,
            nibbleVal: lowNibble,
          },
        ].map((group) => (
          <div key={group.start} className="surface-inset rounded-2xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-sans font-semibold text-slate-600 dark:text-slate-400">
                {group.title}
              </span>
              <span className="font-bold tabular-nums" style={{ color: 'var(--accent-primary)' }}>
                {group.nibbleVal} → 0x{HEX_DIGITS[group.nibbleVal]}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {BIT_WEIGHTS_8.slice(group.start, group.start + 4).map((w, localIdx) => {
                const idx = group.start + localIdx;
                const active = bits[idx] === 1;
                return (
                  <motion.button
                    key={w}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => toggleBit(idx)}
                    className={`py-3 px-1.5 rounded-xl border flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                      active
                        ? 'border-[color:var(--accent-primary)] text-slate-900 dark:text-slate-50'
                        : 'bg-white/75 dark:bg-slate-900/50 border-slate-200/80 dark:border-white/[0.08] text-slate-500'
                    }`}
                    style={active ? { backgroundColor: 'var(--accent-soft-strong)' } : undefined}
                  >
                    <span className="text-[10px] font-mono tabular-nums">{w}</span>
                    <span
                      className="font-mono text-xl font-extrabold tabular-nums leading-none"
                      style={active ? { color: 'var(--accent-primary)' } : undefined}
                    >
                      {bits[idx]}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Live Synced Decimal / Hex / Binary / Addition Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="surface-inset rounded-2xl p-3.5">
          <label className="block text-[11px] text-slate-500 dark:text-slate-400">
            {language === 'de' ? 'Dezimal (0–255)' : 'Decimal (0–255)'}
          </label>
          <input
            type="number"
            min={0}
            max={255}
            value={value}
            onChange={(e) => {
              const n = Math.max(0, Math.min(255, Number(e.target.value) || 0));
              setValue(n);
            }}
            className="mt-1 w-full bg-transparent font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-50 tabular-nums focus:outline-none"
          />
        </div>

        <div className="surface-inset rounded-2xl p-3.5">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Hexadezimal</div>
          <div
            className="mt-1 font-mono text-2xl font-extrabold tabular-nums"
            style={{ color: 'var(--accent-primary)' }}
          >
            {formatHex(value, 8)}
          </div>
        </div>

        <div className="surface-inset rounded-2xl p-3.5">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {language === 'de' ? '8-Bit Binär' : '8-Bit Binary'}
          </div>
          <div className="mt-1 font-mono text-lg font-extrabold text-slate-900 dark:text-slate-50 tabular-nums">
            {formatBinary(value, 8)}
          </div>
        </div>

        <div className="surface-inset rounded-2xl p-3.5">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">ASCII</div>
          <div className="mt-1 font-mono text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {asciiChar ? `'${asciiChar}'` : '—'}
          </div>
        </div>
      </div>

      {/* Live Weight Addition Chips */}
      <div className="surface-inset rounded-2xl p-3.5 flex flex-wrap items-center gap-1.5 text-xs font-mono tabular-nums">
        <span className="font-sans font-semibold text-slate-500 dark:text-slate-400 mr-1">
          {language === 'de' ? 'Stellenwert-Summe:' : 'Weight Sum:'}
        </span>
        {activeWeights.length === 0 ? (
          <span className="text-slate-500">0</span>
        ) : (
          activeWeights.map((w, i) => (
            <span key={w} className="inline-flex items-center gap-1.5">
              {i > 0 && <span className="text-slate-400">+</span>}
              <span className="px-2 py-0.5 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/[0.08] font-bold text-slate-900 dark:text-slate-100">
                {w}
              </span>
            </span>
          ))
        )}
        <span className="text-slate-400 ml-1">=</span>
        <strong className="text-slate-900 dark:text-slate-50">{value}</strong>
      </div>
    </div>
  );
}

export function BinaryHexSprintGame() {
  const { setActiveView, recordMinigameReward } = useGameStore();
  const { t, language } = useTranslation();

  const [surfaceMode, setSurfaceMode] = useState<StudioSurfaceMode>('practice');
  const [scaffoldMode, setScaffoldMode] = useState<StudioScaffoldMode>('learn');
  const [modeFilter, setModeFilter] = useState<ModeFilter>('mix');
  const [widthPreset, setWidthPreset] = useState<WidthPreset>('8bit');
  const [challenge, setChallenge] = useState<BinaryChallenge>(() => pickChallenge('mix', '8bit'));

  const [bits, setBits] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0]);
  const [textInput, setTextInput] = useState('');
  const [status, setStatus] = useState<'answering' | 'wrong' | 'solved' | 'revealed'>('answering');
  const [attemptNum, setAttemptNum] = useState(0);
  const [hintLevel, setHintLevel] = useState(0);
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
  const inputRef = useRef<HTMLInputElement | null>(null);

  const bitsWidth: BitWidth = challenge.bitsWidth;
  const isBinaryInput = challenge.kind === 'dec-to-bin' || challenge.kind === 'hex-to-bin';
  const isHexAnswer = challenge.kind === 'dec-to-hex' || challenge.kind === 'bin-to-hex';
  const activeWeights = bitsWidth === 8 ? BIT_WEIGHTS_8 : BIT_WEIGHTS_4;

  const bitsDecimal = useMemo(() => {
    let sum = 0;
    for (let i = 0; i < activeWeights.length; i++) {
      sum += (bits[i] ?? 0) * activeWeights[i];
    }
    return sum;
  }, [activeWeights, bits]);

  const activeBitWeights = useMemo(
    () => activeWeights.filter((_, idx) => bits[idx] === 1),
    [activeWeights, bits]
  );

  const hintSteps = useMemo(() => buildHintSteps(challenge, language), [challenge, language]);

  const loadNextChallenge = useCallback(
    (nextFilter: ModeFilter = modeFilter, nextPreset: WidthPreset = widthPreset) => {
      const nextWidth: BitWidth = nextPreset === '4bit' ? 4 : 8;
      setChallenge((prev) => pickChallenge(nextFilter, nextPreset, prev.value));
      setBits(Array(nextWidth).fill(0));
      setTextInput('');
      setStatus('answering');
      setAttemptNum(0);
      setHintLevel(0);
      taskStartedAtRef.current = Date.now();
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
    },
    [modeFilter, widthPreset]
  );

  const handleScaffoldChange = (mode: StudioScaffoldMode) => {
    setScaffoldMode(mode);
    if (mode === 'exam') {
      setHintLevel(0);
      setShowCheatSheet(false);
    }
  };

  const toggleBit = useCallback(
    (idx: number) => {
      if (status === 'solved' || status === 'revealed') return;
      audioEngine.playClick();
      setBits((prev) => {
        const next = [...prev];
        next[idx] = next[idx] === 1 ? 0 : 1;
        return next;
      });
      if (status === 'wrong') setStatus('answering');
    },
    [status]
  );

  const clearBits = useCallback(() => {
    audioEngine.playClick();
    setBits(Array(bitsWidth).fill(0));
    if (status === 'wrong') setStatus('answering');
  }, [bitsWidth, status]);

  const finishTaskAndRecord = useCallback(
    (solved: boolean, firstTry: boolean) => {
      const durationSec = Math.max(3, Math.round((Date.now() - taskStartedAtRef.current) / 1000));
      const earnedXp = solved ? (firstTry ? 25 : 15) : 5;
      recordMinigameReward({
        gameId: 'binary-hex',
        score: solved ? 1 : 0,
        durationSec,
        xp: earnedXp,
        credits: 0, // Coins paused
        binaryScore: solved ? roundSolvedTotal + 1 : roundSolvedTotal,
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
    },
    [recordMinigameReward, roundSolvedTotal]
  );

  const handleAdvanceOrSummary = useCallback(() => {
    audioEngine.playClick();
    if (roundCompleted >= ROUND_LENGTH) {
      setSummaryOpen(true);
      return;
    }
    loadNextChallenge();
  }, [loadNextChallenge, roundCompleted]);

  const handleCheck = useCallback(
    (e?: React.FormEvent) => {
      if (e) e.preventDefault();
      if (status === 'solved' || status === 'revealed') {
        handleAdvanceOrSummary();
        return;
      }

      const nextAttempt = attemptNum + 1;
      setAttemptNum(nextAttempt);

      let ok = false;
      if (isBinaryInput) {
        ok = bitsDecimal === challenge.value;
      } else if (challenge.kind === 'bin-to-dec' || challenge.kind === 'hex-to-dec') {
        const trimmed = textInput.trim();
        ok = trimmed.length > 0 && Number(trimmed) === challenge.value;
      } else if (isHexAnswer) {
        const normalized = textInput.trim().toUpperCase().replace(/^0X/, '');
        const hexPad = bitsWidth === 8 ? 2 : 1;
        const expectedPadded = challenge.value.toString(16).toUpperCase().padStart(hexPad, '0');
        const expectedShort = challenge.value.toString(16).toUpperCase();
        ok = normalized === expectedPadded || normalized === expectedShort;
      }

      if (ok) {
        audioEngine.playCorrect();
        setStatus('solved');
        finishTaskAndRecord(true, nextAttempt === 1);
      } else {
        audioEngine.playWrong();
        setStatus('wrong');
      }
    },
    [
      attemptNum,
      bitsDecimal,
      bitsWidth,
      challenge.kind,
      challenge.value,
      finishTaskAndRecord,
      handleAdvanceOrSummary,
      isBinaryInput,
      isHexAnswer,
      status,
      textInput,
    ]
  );

  // Power-user keyboard shortcuts for binary switches: keys 1..8 toggle bits, 0 clears, Enter submits
  useEffect(() => {
    if (surfaceMode !== 'practice' || summaryOpen || !isBinaryInput) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'Enter') {
        e.preventDefault();
        handleCheck();
        return;
      }
      if (e.key === '0' && status !== 'solved' && status !== 'revealed') {
        e.preventDefault();
        clearBits();
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= bitsWidth && status !== 'solved' && status !== 'revealed') {
        e.preventDefault();
        toggleBit(num - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bitsWidth, clearBits, handleCheck, isBinaryInput, status, summaryOpen, surfaceMode, toggleBit]);

  const handleRevealSolution = () => {
    audioEngine.playClick();
    if (isBinaryInput) {
      const binRaw = challenge.value.toString(2).padStart(bitsWidth, '0');
      setBits(binRaw.split('').map((c) => Number(c)));
    }
    setHintLevel(3);
    setStatus('revealed');
    finishTaskAndRecord(false, false);
  };

  const handleStartNewRound = (nextScaffold?: StudioScaffoldMode) => {
    if (nextScaffold) handleScaffoldChange(nextScaffold);
    setRoundCompleted(0);
    setRoundSolvedTotal(0);
    setRoundFirstTry(0);
    setRoundXp(0);
    setBestStreak(0);
    setSummaryOpen(false);
    loadNextChallenge();
  };

  const appendHexChar = (ch: string) => {
    if (status === 'solved' || status === 'revealed') return;
    audioEngine.playClick();
    setTextInput((prev) => {
      const clean = prev.toUpperCase().replace(/^0X/, '');
      const maxLen = bitsWidth === 8 ? 2 : 1;
      if (clean.length >= maxLen) return ch;
      return clean + ch;
    });
    if (status === 'wrong') setStatus('answering');
    inputRef.current?.focus();
  };

  const directionTitle: Record<ConversionKind, { de: string; en: string }> = {
    'dec-to-bin': {
      de: `Dezimal → ${bitsWidth}-Bit Binär`,
      en: `Decimal → ${bitsWidth}-Bit Binary`,
    },
    'bin-to-dec': {
      de: `${bitsWidth}-Bit Binär → Dezimal`,
      en: `${bitsWidth}-Bit Binary → Decimal`,
    },
    'dec-to-hex': {
      de: `Dezimal → Hexadezimal (${bitsWidth === 8 ? '0x00–0xFF' : '0x0–0xF'})`,
      en: `Decimal → Hexadecimal (${bitsWidth === 8 ? '0x00–0xFF' : '0x0–0xF'})`,
    },
    'hex-to-dec': {
      de: `Hexadezimal → Dezimal (0–${bitsWidth === 8 ? 255 : 15})`,
      en: `Hexadecimal → Decimal (0–${bitsWidth === 8 ? 255 : 15})`,
    },
    'bin-to-hex': {
      de: `${bitsWidth}-Bit Binär → Hexadezimal`,
      en: `${bitsWidth}-Bit Binary → Hexadecimal`,
    },
    'hex-to-bin': {
      de: `Hexadezimal → ${bitsWidth}-Bit Binär`,
      en: `Hexadecimal → ${bitsWidth}-Bit Binary`,
    },
  };

  const binDisplay = challenge.value.toString(2).padStart(bitsWidth, '0');
  const hexDisplay = formatHex(challenge.value, bitsWidth);
  const showHelpers = scaffoldMode === 'learn';
  const isLocked = status === 'solved' || status === 'revealed';

  const mascotMood: BuddyMood =
    status === 'solved'
      ? streak >= 3
        ? 'celebrate'
        : 'proud'
      : status === 'wrong'
        ? 'calm'
        : 'happy';

  const mascotMessage =
    surfaceMode === 'sandbox'
      ? language === 'de'
        ? 'Kippe Bits und erkunde IHK-Subnetzmasken im freien Bit-Labor.'
        : 'Flip bits and explore IHK subnet-mask patterns in the free Bit Lab.'
      : status === 'solved'
        ? language === 'de'
          ? 'Stark umgerechnet! Deine Bit-Intuition wächst mit jeder Runde.'
          : 'Great conversion! Your binary intuition is leveling up.'
        : status === 'wrong'
          ? language === 'de'
            ? 'Fast! Probiere es gern direkt nochmal oder nutze Tipp 1.'
            : 'Almost! Try once more or unlock Hint Step 1.'
          : scaffoldMode === 'exam'
            ? language === 'de'
              ? 'Prüfungs-Modus: Stellenwerte & Hex-Tabelle ausgeblendet.'
              : 'Exam Mode: Place values & Hex table hidden.'
            : language === 'de'
              ? 'Entspannt ohne Zeitdruck — mit Nibble-Brücke & Tastatur-Steuerung.'
              : 'Calm & untimed — with Nibble-to-Hex bridge & keyboard controls.';

  const modeOptions: Array<{ id: ModeFilter; de: string; en: string }> = [
    { id: 'mix', de: 'Mix', en: 'Mix' },
    { id: 'dec-to-bin', de: 'Dez → Bin', en: 'Dec → Bin' },
    { id: 'bin-to-dec', de: 'Bin → Dez', en: 'Bin → Dec' },
    { id: 'dec-to-hex', de: 'Dez → Hex', en: 'Dec → Hex' },
    { id: 'hex-to-dec', de: 'Hex → Dez', en: 'Hex → Dec' },
    { id: 'nibble', de: 'Bin ↔ Hex', en: 'Bin ↔ Hex' },
  ];

  const renderBitSwitchGroup = (startIdx: number, endIdx: number, nibbleLabel?: string) => {
    const slice = activeWeights.slice(startIdx, endIdx);
    const nibbleSum = slice.reduce((acc, _, localIdx) => {
      const bitVal = bits[startIdx + localIdx] ?? 0;
      return acc + bitVal * BIT_WEIGHTS_4[localIdx];
    }, 0);

    return (
      <div className="space-y-2 flex-1">
        {nibbleLabel && (
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400 px-0.5">
            <span>{nibbleLabel}</span>
            {(showHelpers || isLocked) && (
              <span
                className="font-mono font-bold tabular-nums"
                style={{ color: 'var(--accent-primary)' }}
              >
                {nibbleSum} → 0x{HEX_DIGITS[nibbleSum]}
              </span>
            )}
          </div>
        )}
        <div className="grid grid-cols-4 gap-2">
          {slice.map((weight, localIdx) => {
            const idx = startIdx + localIdx;
            const active = bits[idx] === 1;
            return (
              <motion.button
                key={weight}
                type="button"
                whileTap={isLocked ? undefined : { scale: 0.94 }}
                onClick={() => toggleBit(idx)}
                disabled={isLocked}
                aria-pressed={active}
                className={`relative py-3.5 px-2 rounded-2xl border flex flex-col items-center gap-1.5 transition-colors cursor-pointer disabled:cursor-default ${
                  active
                    ? 'border-[color:var(--accent-primary)] text-slate-900 dark:text-slate-50 shadow-xs'
                    : 'surface-inset text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/[0.18]'
                }`}
                style={active ? { backgroundColor: 'var(--accent-soft-strong)' } : undefined}
              >
                {showHelpers && (
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {weight}
                  </span>
                )}
                <span
                  className="font-mono text-2xl font-extrabold tabular-nums leading-none"
                  style={active ? { color: 'var(--accent-primary)' } : undefined}
                >
                  {bits[idx] ?? 0}
                </span>
                <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500">
                  [{idx + 1}]
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  };

  if (summaryOpen) {
    return (
      <StudioRoundSummary
        title={t('modeBinaryHex')}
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
            ? 'Tipp fürs Subnetting: Teste als Nächstes das Preset „IHK-Oktette“ — wenn du 128, 192, 224, 240, 248 und 252 blind erkennst, wird IPv4-Subnetting zum Kinderspiel.'
            : 'Subnetting bridge: Try the "IHK Octets" preset next — recognizing 128, 192, 224, 240, 248, and 252 instantly makes IPv4 subnetting effortless.'
        }
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5" data-testid="binary-hex-trainer">
      <StudioHeader
        title={t('modeBinaryHex')}
        subtitle={t('modeBinaryHexDesc')}
        language={language}
        backLabel={t('backToHub')}
        onBack={() => setActiveView('game-hub')}
        surfaceMode={surfaceMode}
        onSurfaceModeChange={setSurfaceMode}
        scaffoldMode={scaffoldMode}
        onScaffoldModeChange={handleScaffoldChange}
        sandboxLabel={{ de: 'Bit-Labor', en: 'Bit Lab' }}
        roundCompleted={roundCompleted}
        streak={streak}
        mascotMood={mascotMood}
        mascotMessage={mascotMessage}
      />

      {surfaceMode === 'sandbox' ? (
        <BitSandboxLab language={language} />
      ) : (
        <>
          {/* Mode & Width Preset Controls */}
          <div className="surface-card rounded-2xl p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="segmented-rail inline-flex flex-wrap items-center gap-1 p-1 rounded-xl">
              {modeOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    setModeFilter(opt.id);
                    loadNextChallenge(opt.id, widthPreset);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    modeFilter === opt.id
                      ? 'segmented-btn-active'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {language === 'de' ? opt.de : opt.en}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="segmented-rail inline-flex items-center gap-1 p-1 rounded-xl">
                {(
                  [
                    { id: '4bit', de: '4-Bit', en: '4-Bit' },
                    { id: '8bit', de: '8-Bit', en: '8-Bit' },
                    { id: 'ihk-octets', de: 'IHK-Oktette', en: 'IHK Octets' },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playClick();
                      setWidthPreset(p.id);
                      loadNextChallenge(modeFilter, p.id);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      widthPreset === p.id
                        ? 'segmented-btn-active'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {language === 'de' ? p.de : p.en}
                  </button>
                ))}
              </div>

              {showHelpers && (
                <>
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
                      setShowCheatSheet((v) => !v);
                    }}
                    className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{language === 'de' ? 'Hex-Tabelle' : 'Hex Table'}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Collapsible 0–F Reference Table (Learn Mode only) */}
          {showHelpers && showCheatSheet && (
            <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold text-slate-900 dark:text-slate-100">
                  {language === 'de'
                    ? '4-Bit Nibble & Hexadezimal-Referenz (0–F)'
                    : '4-Bit Nibble & Hexadecimal Reference (0–F)'}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  {language === 'de' ? '1 Hex-Ziffer = exakt 4 Bits' : '1 hex digit = exactly 4 bits'}
                </span>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 text-center font-mono text-xs tabular-nums">
                {HEX_DIGITS.map((hex, idx) => (
                  <div key={hex} className="surface-inset rounded-xl py-2 px-1.5 space-y-0.5">
                    <div className="font-bold text-slate-900 dark:text-slate-100">
                      {hex} <span className="font-normal text-slate-500">({idx})</span>
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">
                      {idx.toString(2).padStart(4, '0')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Main Interactive Challenge Stage */}
          <section
            className={`surface-card rounded-3xl p-5 sm:p-8 space-y-6 transition-colors ${
              status === 'solved'
                ? 'border-emerald-500/45'
                : status === 'wrong'
                  ? 'border-amber-500/45'
                  : ''
            }`}
          >
            {/* Prompt Display */}
            <div className="text-center space-y-2.5">
              <div
                className="text-xs font-semibold tracking-tight"
                style={{ color: 'var(--accent-primary)' }}
              >
                {language === 'de'
                  ? directionTitle[challenge.kind].de
                  : directionTitle[challenge.kind].en}
              </div>

              {challenge.kind === 'bin-to-dec' || challenge.kind === 'bin-to-hex' ? (
                <div className="inline-flex flex-wrap items-center justify-center gap-4 pt-1">
                  {bitsWidth === 8 ? (
                    <>
                      {[0, 4].map((start) => (
                        <div key={start} className="space-y-1.5">
                          <div className="flex items-center gap-1.5">
                            {binDisplay
                              .slice(start, start + 4)
                              .split('')
                              .map((bitChar, localIdx) => {
                                const globalIdx = start + localIdx;
                                return (
                                  <div key={globalIdx} className="flex flex-col items-center">
                                    {showHelpers && (
                                      <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 tabular-nums mb-1">
                                        {BIT_WEIGHTS_8[globalIdx]}
                                      </span>
                                    )}
                                    <span
                                      className={`w-10 h-12 rounded-xl font-mono text-2xl font-extrabold flex items-center justify-center border ${
                                        bitChar === '1'
                                          ? 'surface-inset text-slate-900 dark:text-slate-50 border-[color:var(--accent-border)]'
                                          : 'surface-inset text-slate-400 dark:text-slate-500'
                                      }`}
                                    >
                                      {bitChar}
                                    </span>
                                  </div>
                                );
                              })}
                          </div>
                          {showHelpers && (
                            <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                              {start === 0 ? 'High Nibble' : 'Low Nibble'}
                            </div>
                          )}
                        </div>
                      ))}
                    </>
                  ) : (
                    <div className="flex items-center gap-2">
                      {binDisplay.split('').map((bitChar, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                          {showHelpers && (
                            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 tabular-nums mb-1">
                              {BIT_WEIGHTS_4[idx]}
                            </span>
                          )}
                          <span
                            className={`w-12 h-14 rounded-xl font-mono text-3xl font-extrabold flex items-center justify-center border ${
                              bitChar === '1'
                                ? 'surface-inset text-slate-900 dark:text-slate-50 border-[color:var(--accent-border)]'
                                : 'surface-inset text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {bitChar}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="font-mono text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-slate-50 tracking-wider tabular-nums">
                  {challenge.kind === 'hex-to-dec' || challenge.kind === 'hex-to-bin'
                    ? hexDisplay
                    : challenge.value}
                </div>
              )}
            </div>

            {/* 3-Step Hint Drawer */}
            {showHelpers && hintLevel > 0 && (
              <HintLadderCard
                language={language}
                steps={hintSteps}
                revealedLevel={hintLevel}
                onRevealNext={() => setHintLevel((lvl) => Math.min(hintSteps.length, lvl + 1))}
                onClose={() => setHintLevel(0)}
              />
            )}

            {/* Interactive Answer Area */}
            <form onSubmit={handleCheck} className="space-y-5">
              {isBinaryInput ? (
                <div className="space-y-4">
                  {bitsWidth === 8 ? (
                    <div className="flex flex-col md:flex-row items-stretch gap-4">
                      {renderBitSwitchGroup(0, 4, 'High Nibble (128–16)')}
                      {renderBitSwitchGroup(4, 8, 'Low Nibble (8–1)')}
                    </div>
                  ) : (
                    <div className="max-w-md mx-auto">
                      {renderBitSwitchGroup(0, 4, '4-Bit Nibble (8–1)')}
                    </div>
                  )}

                  {/* Live Addition Chips + Keyboard Hint */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-600 dark:text-slate-400 px-1">
                    {showHelpers ? (
                      <div className="flex flex-wrap items-center gap-1.5 tabular-nums">
                        <span className="font-sans text-slate-500">
                          {language === 'de' ? 'Summe:' : 'Sum:'}
                        </span>
                        {activeBitWeights.length > 0 ? (
                          activeBitWeights.map((w, i) => (
                            <span key={w} className="inline-flex items-center gap-1">
                              {i > 0 && <span className="text-slate-400">+</span>}
                              <span className="px-1.5 py-0.5 rounded-md surface-inset font-bold text-slate-800 dark:text-slate-200">
                                {w}
                              </span>
                            </span>
                          ))
                        ) : (
                          <span>0</span>
                        )}
                        <span className="text-slate-400">=</span>
                        <strong className="text-slate-900 dark:text-slate-100">{bitsDecimal}</strong>
                        <span aria-hidden="true">·</span>
                        <strong style={{ color: 'var(--accent-primary)' }}>
                          {formatHex(bitsDecimal, bitsWidth)}
                        </strong>
                      </div>
                    ) : (
                      <span className="font-sans">
                        {language === 'de'
                          ? 'Prüfungs-Modus: Live-Summe ausgeblendet'
                          : 'Exam Mode: Live sum hidden'}
                      </span>
                    )}

                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline-flex items-center gap-1 font-sans text-[11px] text-slate-400">
                        <Keyboard className="w-3.5 h-3.5" />
                        <span>
                          {language === 'de' ? `Tasten 1–${bitsWidth}, 0=Reset` : `Keys 1–${bitsWidth}, 0=Reset`}
                        </span>
                      </span>
                      {!isLocked && (
                        <button
                          type="button"
                          onClick={clearBits}
                          className="text-xs font-sans font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
                        >
                          {language === 'de' ? 'Bits auf 0' : 'Reset bits'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="max-w-sm mx-auto space-y-3">
                  <div className="relative">
                    {isHexAnswer && (
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-slate-400 dark:text-slate-500 select-none">
                        0x
                      </span>
                    )}
                    <input
                      ref={inputRef}
                      type="text"
                      autoFocus
                      disabled={isLocked}
                      value={textInput}
                      onChange={(e) => {
                        setTextInput(e.target.value);
                        if (status === 'wrong') setStatus('answering');
                      }}
                      placeholder={
                        isHexAnswer
                          ? bitsWidth === 8
                            ? language === 'de'
                              ? 'z. B. A4'
                              : 'e.g. A4'
                            : language === 'de'
                              ? 'z. B. C'
                              : 'e.g. C'
                          : bitsWidth === 8
                            ? language === 'de'
                              ? 'z. B. 192'
                              : 'e.g. 192'
                            : language === 'de'
                              ? 'z. B. 12'
                              : 'e.g. 12'
                      }
                      className={`w-full py-3.5 rounded-2xl surface-inset font-mono text-center text-2xl font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500/70 disabled:opacity-75 ${
                        isHexAnswer ? 'pl-11 pr-4 uppercase' : 'px-4'
                      }`}
                    />
                  </div>

                  {isHexAnswer && !isLocked && (
                    <div className="flex items-center justify-center gap-1.5">
                      {(['A', 'B', 'C', 'D', 'E', 'F'] as const).map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => appendHexChar(ch)}
                          className="w-10 h-9 rounded-xl surface-inset hover:border-[color:var(--accent-border)] font-mono text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Feedback Banners */}
              {status === 'wrong' && (
                <div className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.07] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm font-medium text-amber-900 dark:text-amber-200">
                    {language === 'de'
                      ? 'Noch nicht ganz — korrigiere direkt deine Eingabe oder decke eine Tipp-Stufe auf.'
                      : 'Not quite yet — tweak your answer directly or unlock a hint step.'}
                  </div>
                  <button
                    type="button"
                    onClick={handleRevealSolution}
                    className="btn-secondary px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    {language === 'de' ? 'Lösung auflösen' : 'Reveal Solution'}
                  </button>
                </div>
              )}

              {(status === 'solved' || status === 'revealed') && (
                <div
                  className={`rounded-2xl border p-4 space-y-1.5 text-center ${
                    status === 'solved'
                      ? 'border-emerald-500/35 bg-emerald-500/[0.07]'
                      : 'border-slate-300/80 dark:border-white/[0.1] surface-inset'
                  }`}
                >
                  <div className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">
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
                            ? 'Spot on — first try!'
                            : 'Great correction — solved!'
                        : language === 'de'
                          ? 'Musterlösung & Zusammenhang'
                          : 'Worked Solution'}
                    </span>
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-slate-700 dark:text-slate-300 tabular-nums">
                    {challenge.value}₁₀ = {formatBinary(challenge.value, bitsWidth)}₂ = {hexDisplay}
                  </div>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/80 dark:border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClick();
                    loadNextChallenge();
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
                        : language === 'de'
                          ? 'Nächste Aufgabe'
                          : 'Next Challenge'
                      : language === 'de'
                        ? 'Antwort prüfen'
                        : 'Check Answer'}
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
