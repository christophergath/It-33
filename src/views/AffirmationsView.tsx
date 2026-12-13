import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Flower2,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import {
  AFFIRMATIONS,
  AFFIRMATION_CATEGORIES,
  type AffirmationCategory,
  type AffirmationItem,
} from '../data/affirmations';
import { audioEngine } from '../engine/audioEngine';
import { useGameStore } from '../store/useGameStore';
import { useTranslation } from '../i18n/useTranslation';
import { sanitizeDisplayName } from '../engine/greetingEngine';
import { EASE_OUT_EXPO } from '../config/motion';
import { StudyBuddyMascot } from '../components/shared/StudyBuddyMascot';

const PHASE_DURATION_MS = 4000;
const CYCLE_DURATION_MS = PHASE_DURATION_MS * 4; // 16s full Box Breathing cycle
const AFFIRMATION_INTERVAL_MS = 6400; // Serene reading cadence while holding
const FIRST_AFFIRMATION_DELAY_MS = 380;

type BreathPhaseIndex = 0 | 1 | 2 | 3;

interface BreathPhaseMeta {
  index: BreathPhaseIndex;
  label: { de: string; en: string };
  cue: { de: string; en: string };
  guideDetail: { de: string; en: string };
}

const BREATH_PHASES: BreathPhaseMeta[] = [
  {
    index: 0,
    label: { de: 'Einatmen', en: 'Inhale' },
    cue: { de: 'Langsam durch die Nase in den Bauch', en: 'Slowly through your nose into your belly' },
    guideDetail: {
      de: '4 Sekunden ruhig und tief durch die Nase einatmen, bis sich der Bauch sanft hebt.',
      en: 'Breathe in slowly and deeply through your nose for 4 seconds, letting your belly rise.',
    },
  },
  {
    index: 1,
    label: { de: 'Halten', en: 'Hold' },
    cue: { de: 'Sanft halten · Schultern locker lassen', en: 'Hold softly · keep your shoulders relaxed' },
    guideDetail: {
      de: '4 Sekunden den Atem entspannt halten — Gesicht, Kiefer und Schultern bleiben ganz weich.',
      en: 'Hold your breath gently for 4 seconds without tension in your jaw or shoulders.',
    },
  },
  {
    index: 2,
    label: { de: 'Ausatmen', en: 'Exhale' },
    cue: { de: 'Gleichmäßig und vollständig loslassen', en: 'Release smoothly and completely' },
    guideDetail: {
      de: '4 Sekunden langsam und kontrolliert ausatmen — alle Anspannung darf jetzt abfließen.',
      en: 'Exhale steadily and fully for 4 seconds, letting all tension flow away.',
    },
  },
  {
    index: 3,
    label: { de: 'Ruhe halten', en: 'Rest Empty' },
    cue: { de: 'Lunge sanft leer lassen · Stille spüren', en: 'Rest gently with empty lungs · feel the stillness' },
    guideDetail: {
      de: '4 Sekunden mit leerer Lunge ruhen — diese vierte Phase schließt das Quadrat und beruhigt den Puls.',
      en: 'Pause calmly for 4 seconds before the next inhale — this fourth side completes the box and calms your pulse.',
    },
  },
];

// Gentle organic drift vectors for entering/exiting affirmations
const DRIFT_PATTERNS = [
  { enterX: -22, exitX: 18 },
  { enterX: 22, exitX: -18 },
  { enterX: -12, exitX: -14 },
  { enterX: 14, exitX: 12 },
];

// Soft ambient floating light particles (visible only during active meditation)
const AMBIENT_MOTES = [
  { id: 1, left: '14%', top: '24%', size: 6, delay: 0, duration: 7.5 },
  { id: 2, left: '84%', top: '22%', size: 5, delay: 1.4, duration: 8.2 },
  { id: 3, left: '22%', top: '72%', size: 4, delay: 0.7, duration: 6.8 },
  { id: 4, left: '78%', top: '74%', size: 6, delay: 2.1, duration: 7.9 },
  { id: 5, left: '50%', top: '14%', size: 4, delay: 1.0, duration: 9.0 },
  { id: 6, left: '10%', top: '50%', size: 5, delay: 2.8, duration: 8.5 },
  { id: 7, left: '90%', top: '52%', size: 5, delay: 0.4, duration: 7.2 },
];

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

/**
 * Returns the breathing orb expansion factor [0..1] for any elapsed cycle progress.
 * 0 = resting/exhaled, 1 = fully inhaled.
 */
function getBreathExpansion(phaseIndex: BreathPhaseIndex, phaseProgress: number): number {
  if (phaseIndex === 0) return easeInOutSine(phaseProgress);
  if (phaseIndex === 1) return 1;
  if (phaseIndex === 2) return 1 - easeInOutSine(phaseProgress);
  return 0;
}

/**
 * Computes (x, y) on a rounded 200x200 SVG square centered at (100, 100) with inset 16 (side length 168)
 * starting from top-left (16, 16) going clockwise:
 *   Side 0 (top):    left -> right (Inhale)
 *   Side 1 (right):  top -> bottom (Hold)
 *   Side 2 (bottom): right -> left (Exhale)
 *   Side 3 (left):   bottom -> top (Rest Empty)
 */
function getBoxPerimeterPoint(cycleProgress: number): { x: number; y: number } {
  const min = 16;
  const max = 184;
  const len = max - min;
  const p = ((cycleProgress % 1) + 1) % 1;
  const sideProgress = (p * 4) % 1;
  const side = Math.floor(p * 4) % 4;

  if (side === 0) return { x: min + len * sideProgress, y: min };
  if (side === 1) return { x: max, y: min + len * sideProgress };
  if (side === 2) return { x: max - len * sideProgress, y: max };
  return { x: min, y: max - len * sideProgress };
}

function buildShuffledQueue(items: AffirmationItem[], prioritizeCore: boolean): AffirmationItem[] {
  const copy = [...items];
  if (!prioritizeCore) {
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Keep the 5 requested signature affirmations in the opening pool, gently shuffled, followed by the rest shuffled
  const coreIds = new Set(['aff-01', 'aff-02', 'aff-03', 'aff-04', 'aff-05']);
  const core = copy.filter((a) => coreIds.has(a.id));
  const rest = copy.filter((a) => !coreIds.has(a.id));

  for (let i = core.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [core[i], core[j]] = [core[j], core[i]];
  }
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }

  // Interleave core affirmations softly within the first 9 items so the session feels varied yet familiar
  const opening: AffirmationItem[] = [];
  let cIdx = 0;
  let rIdx = 0;
  while (cIdx < core.length) {
    opening.push(core[cIdx++]);
    if (rIdx < rest.length && cIdx < core.length) {
      opening.push(rest[rIdx++]);
    }
  }
  return [...opening, ...rest.slice(rIdx)];
}

interface FloatingAffirmationState {
  item: AffirmationItem;
  instanceKey: number;
  driftIndex: number;
}

export function AffirmationsView() {
  const { state } = useGameStore();
  const { l, language } = useTranslation();

  const userName = sanitizeDisplayName(state.profile.displayName);

  const [selectedCategory, setSelectedCategory] = useState<'all' | AffirmationCategory>('all');
  const [chimeEnabled, setChimeEnabled] = useState(true);
  const [libraryOpen, setLibraryOpen] = useState(false);

  // Hold-to-meditate live state
  const [isHolding, setIsHolding] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState<BreathPhaseIndex>(0);
  const [phaseSecond, setPhaseSecond] = useState(1);
  const [cycleProgress, setCycleProgress] = useState(0);
  const [breathExpansion, setBreathExpansion] = useState(0);
  const [completedCycles, setCompletedCycles] = useState(0);
  const [affirmationsShown, setAffirmationsShown] = useState(0);
  const [activeAffirmation, setActiveAffirmation] = useState<FloatingAffirmationState | null>(null);

  const filteredAffirmations = useMemo(() => {
    if (selectedCategory === 'all') return AFFIRMATIONS;
    return AFFIRMATIONS.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  // Refs for jitter-free 60fps loop and clean timer teardown
  const isHoldingRef = useRef(false);
  const startTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastPhaseRef = useRef<BreathPhaseIndex | null>(null);
  const lastCycleCountRef = useRef(0);
  const queueRef = useRef<AffirmationItem[]>([]);
  const queueCursorRef = useRef(0);
  const instanceCounterRef = useRef(0);
  const firstAffTimerRef = useRef<number | null>(null);
  const affIntervalRef = useRef<number | null>(null);
  const chimeEnabledRef = useRef(chimeEnabled);

  useEffect(() => {
    chimeEnabledRef.current = chimeEnabled;
  }, [chimeEnabled]);

  // Reset shuffled queue when category filter changes
  useEffect(() => {
    queueRef.current = buildShuffledQueue(filteredAffirmations, selectedCategory === 'all');
    queueCursorRef.current = 0;
  }, [filteredAffirmations, selectedCategory]);

  const clearTimersAndLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (firstAffTimerRef.current !== null) {
      window.clearTimeout(firstAffTimerRef.current);
      firstAffTimerRef.current = null;
    }
    if (affIntervalRef.current !== null) {
      window.clearInterval(affIntervalRef.current);
      affIntervalRef.current = null;
    }
  }, []);

  const spawnNextAffirmation = useCallback(() => {
    if (!isHoldingRef.current) return;
    if (queueRef.current.length === 0) {
      queueRef.current = buildShuffledQueue(filteredAffirmations, false);
      queueCursorRef.current = 0;
    }
    if (queueCursorRef.current >= queueRef.current.length) {
      queueRef.current = buildShuffledQueue(filteredAffirmations, false);
      queueCursorRef.current = 0;
    }

    const nextItem = queueRef.current[queueCursorRef.current++];
    if (!nextItem) return;

    instanceCounterRef.current += 1;
    const key = instanceCounterRef.current;

    setActiveAffirmation({
      item: nextItem,
      instanceKey: key,
      driftIndex: key % DRIFT_PATTERNS.length,
    });
    setAffirmationsShown((count) => count + 1);
  }, [filteredAffirmations]);

  const stopHolding = useCallback(() => {
    if (!isHoldingRef.current) return;
    isHoldingRef.current = false;
    clearTimersAndLoop();
    lastPhaseRef.current = null;

    setIsHolding(false);
    setActiveAffirmation(null);
    setBreathExpansion(0);
    setCycleProgress(0);
    setPhaseIndex(0);
    setPhaseSecond(1);
  }, [clearTimersAndLoop]);

  const startHolding = useCallback(() => {
    if (isHoldingRef.current) return;
    isHoldingRef.current = true;
    clearTimersAndLoop();

    audioEngine.unlock();
    if (chimeEnabledRef.current) {
      audioEngine.playBreathChime(0);
    }

    startTimeRef.current = performance.now();
    lastPhaseRef.current = 0;
    lastCycleCountRef.current = 0;

    setIsHolding(true);
    setPhaseIndex(0);
    setPhaseSecond(1);
    setCycleProgress(0);
    setBreathExpansion(0);

    // Begin meditative affirmations right after hold begins, stopping immediately on release
    firstAffTimerRef.current = window.setTimeout(() => {
      if (!isHoldingRef.current) return;
      spawnNextAffirmation();
      affIntervalRef.current = window.setInterval(() => {
        if (!isHoldingRef.current) return;
        spawnNextAffirmation();
      }, AFFIRMATION_INTERVAL_MS);
    }, FIRST_AFFIRMATION_DELAY_MS);

    const tick = (now: number) => {
      if (!isHoldingRef.current) return;

      const elapsed = Math.max(0, now - startTimeRef.current);
      const completedInHold = Math.floor(elapsed / CYCLE_DURATION_MS);
      const cycleElapsed = elapsed % CYCLE_DURATION_MS;
      const nextCycleProgress = cycleElapsed / CYCLE_DURATION_MS;
      const nextPhase = (Math.floor(cycleElapsed / PHASE_DURATION_MS) % 4) as BreathPhaseIndex;
      const phaseElapsed = cycleElapsed % PHASE_DURATION_MS;
      const nextPhaseProgress = phaseElapsed / PHASE_DURATION_MS;
      const nextSecond = Math.min(4, Math.floor(phaseElapsed / 1000) + 1);

      if (completedInHold > lastCycleCountRef.current) {
        const delta = completedInHold - lastCycleCountRef.current;
        lastCycleCountRef.current = completedInHold;
        setCompletedCycles((c) => c + delta);
      }

      if (lastPhaseRef.current !== nextPhase) {
        lastPhaseRef.current = nextPhase;
        setPhaseIndex(nextPhase);
        if (chimeEnabledRef.current) {
          audioEngine.playBreathChime(nextPhase);
        }
      }

      setPhaseSecond(nextSecond);
      setCycleProgress(nextCycleProgress);
      setBreathExpansion(getBreathExpansion(nextPhase, nextPhaseProgress));

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [clearTimersAndLoop, spawnNextAffirmation]);

  // Safety cleanup on window blur, visibility change, or unmount
  useEffect(() => {
    const handleBlur = () => stopHolding();
    const handleVisibility = () => {
      if (document.hidden) stopHolding();
    };
    window.addEventListener('blur', handleBlur);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('visibilitychange', handleVisibility);
      clearTimersAndLoop();
    };
  }, [clearTimersAndLoop, stopHolding]);

  const currentPhase = BREATH_PHASES[phaseIndex];
  const boxPoint = getBoxPerimeterPoint(cycleProgress);
  const boxPerimeter = 168 * 4; // 672 SVG units for 168x168 square
  const dashOffset = boxPerimeter * (1 - cycleProgress);

  const orbScale = isHolding ? 1 + breathExpansion * 0.22 : 1;
  const outerRingScale = isHolding ? 1.04 + breathExpansion * 0.34 : 1;
  const middleRingScale = isHolding ? 1.02 + breathExpansion * 0.24 : 1;

  const activeDrift = activeAffirmation
    ? DRIFT_PATTERNS[activeAffirmation.driftIndex]
    : DRIFT_PATTERNS[0];

  const categoryLabelMap = useMemo(() => {
    const map: Record<AffirmationCategory, string> = {
      confidence: language === 'de' ? 'Prüfungsvertrauen' : 'Exam Confidence',
      calm: language === 'de' ? 'Ruhe & Zeit' : 'Calm & Pacing',
      growth: language === 'de' ? 'Wachstum' : 'Daily Growth',
      focus: language === 'de' ? 'Klarheit & Fokus' : 'Clarity & Focus',
      strength: language === 'de' ? 'Innere Stärke' : 'Inner Strength',
    };
    return map;
  }, [language]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header & Calm Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <StudyBuddyMascot mood="calm" size={58} className="hidden sm:inline-flex mt-0.5" />
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Flower2 className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
              <span>
                {language === 'de'
                  ? 'Box Breathing (4–4–4–4) · 56 positive Affirmationen'
                  : 'Box Breathing (4–4–4–4) · 56 positive affirmations'}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50">
              {userName
                ? language === 'de'
                  ? `Kurz durchatmen, ${userName}`
                  : `Take a quiet breath, ${userName}`
                : language === 'de'
                  ? 'Affirmationen & Atemruhe'
                  : 'Affirmations & Calm Breathing'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              {language === 'de'
                ? 'Halte den Meditieren-Button in der Mitte gedrückt. Folge dem ruhigen 4-Sekunden-Atemrhythmus und lass die bestärkenden Sätze sanft auf dich wirken.'
                : 'Press and hold the meditate button in the center. Follow the calm 4-second breathing rhythm and let each affirmation drift gently across your mind.'}
            </p>
          </div>
        </div>

        {/* Singing Bowl Chime Toggle */}
        <button
          type="button"
          onClick={() => {
            audioEngine.unlock();
            const next = !chimeEnabled;
            setChimeEnabled(next);
            if (next) audioEngine.playBreathChime(0);
          }}
          aria-pressed={chimeEnabled}
          className={`self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] lg:min-h-0 ${
            chimeEnabled
              ? 'bg-[color:var(--accent-soft)] border-[color:var(--accent-border)] text-slate-900 dark:text-slate-100'
              : 'surface-inset text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          {chimeEnabled ? (
            <Volume2 className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
          ) : (
            <VolumeX className="w-3.5 h-3.5" />
          )}
          <span>
            {language === 'de'
              ? chimeEnabled
                ? 'Klangschale aktiv'
                : 'Klangschale aus'
              : chimeEnabled
                ? 'Soft chime on'
                : 'Soft chime off'}
          </span>
        </button>
      </div>

      {/* Category Filter Strip */}
      <div className="flex overflow-x-auto no-scrollbar lg:flex-wrap items-center gap-1.5 pb-1 lg:pb-0">
        {AFFIRMATION_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                audioEngine.playClick();
                setSelectedCategory(cat.id);
              }}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2 lg:py-1.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer border ${
                active
                  ? 'bg-[color:var(--accent-soft)] text-slate-900 dark:text-slate-50'
                  : 'surface-inset text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.14]'
              }`}
              style={active ? { borderColor: 'var(--accent-border)' } : undefined}
            >
              {l(cat.label)}
            </button>
          );
        })}
      </div>

      {/* =====================================================================
          CENTRAL MEDITATIVE SANCTUARY CANVAS
         ===================================================================== */}
      <section
        aria-label={language === 'de' ? 'Meditations- und Atemraum' : 'Meditation and breathing sanctuary'}
        className="relative surface-card rounded-3xl overflow-hidden min-h-[540px] sm:min-h-[600px] flex flex-col justify-between px-5 sm:px-10 py-7 sm:py-9 select-none"
      >
        {/* Dynamic Ambient Breath Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
          style={{
            opacity: isHolding ? 0.95 : 0.38,
            background:
              'radial-gradient(circle at 50% 54%, var(--accent-soft) 0%, transparent 62%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full blur-3xl transition-opacity duration-700"
          style={{
            opacity: isHolding ? 0.34 + breathExpansion * 0.28 : 0.08,
            transform: `translate(-50%, -50%) scale(${0.86 + breathExpansion * 0.32})`,
            backgroundColor: 'var(--accent-primary)',
          }}
        />

        {/* Soft Floating Light Motes (appear gently ONLY while meditating) */}
        <AnimatePresence>
          {isHolding && (
            <motion.div
              key="ambient-motes"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {AMBIENT_MOTES.map((mote) => (
                <motion.span
                  key={mote.id}
                  className="absolute rounded-full"
                  style={{
                    left: mote.left,
                    top: mote.top,
                    width: mote.size,
                    height: mote.size,
                    backgroundColor: 'var(--accent-primary)',
                    boxShadow: '0 0 12px var(--accent-primary)',
                  }}
                  initial={{ opacity: 0, y: 18, scale: 0.6 }}
                  animate={{
                    opacity: [0.08, 0.45, 0.14],
                    y: [-16, -42, -16],
                    scale: [0.85, 1.2, 0.85],
                  }}
                  transition={{
                    duration: mote.duration,
                    delay: mote.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* TOP ZONE: Meditative Gliding Affirmation Sky */}
        <div className="relative z-10 min-h-[124px] sm:min-h-[140px] flex flex-col items-center justify-center text-center px-2">
          <AnimatePresence mode="wait">
            {isHolding && activeAffirmation ? (
              <motion.div
                key={activeAffirmation.instanceKey}
                initial={{
                  opacity: 0,
                  y: 26,
                  x: activeDrift.enterX,
                  scale: 0.965,
                  filter: 'blur(6px)',
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  x: 0,
                  scale: 1,
                  filter: 'blur(0px)',
                }}
                exit={{
                  opacity: 0,
                  y: -26,
                  x: activeDrift.exitX,
                  scale: 1.015,
                  filter: 'blur(6px)',
                }}
                transition={{
                  duration: 1.25,
                  ease: EASE_OUT_EXPO,
                }}
                className="max-w-2xl mx-auto space-y-2.5"
                aria-live="polite"
              >
                <div
                  className="text-xs font-bold tracking-tight"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  {categoryLabelMap[activeAffirmation.item.category]}
                </div>
                <p
                  data-testid="active-affirmation-text"
                  className="font-display text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 leading-snug tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  „{l(activeAffirmation.item.text)}“
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="idle-prompt"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="max-w-xl mx-auto space-y-2"
              >
                <p className="font-display text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100 leading-snug">
                  {language === 'de'
                    ? 'Lass deine Schultern sinken und halte den Button in der Mitte gedrückt.'
                    : 'Let your shoulders drop and press & hold the button in the center.'}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {language === 'de'
                    ? 'Solange du hältst, fliegen sanfte Affirmationen im Atemfluss herein. Sobald du loslässt, kehrt Stille ein.'
                    : 'While you hold, calming affirmations glide gently across the screen. As soon as you let go, stillness returns.'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* CENTER ZONE: Interactive Box-Breathing Mandala + Hold-to-Meditate Button */}
        <div className="relative z-10 flex flex-col items-center justify-center my-4 sm:my-6">
          <div className="relative w-[256px] h-[256px] sm:w-[296px] sm:h-[296px] flex items-center justify-center">
            {/* Soft Organic Breathing Halo Rings (GPU transform only) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full border border-white/[0.06] transition-opacity duration-500"
              style={{
                transform: `scale(${outerRingScale})`,
                opacity: isHolding ? 0.55 : 0.22,
                borderColor: isHolding ? 'var(--accent-border)' : undefined,
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-10 rounded-full transition-opacity duration-500"
              style={{
                transform: `scale(${middleRingScale})`,
                opacity: isHolding ? 0.3 + breathExpansion * 0.35 : 0.14,
                background:
                  'radial-gradient(circle, var(--accent-soft) 0%, transparent 72%)',
              }}
            />

            {/* Precision 4-4-4-4 Box Breathing SVG Frame */}
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              {/* Subtle resting square track */}
              <rect
                x="16"
                y="16"
                width="168"
                height="168"
                rx="28"
                ry="28"
                fill="none"
                stroke="currentColor"
                className="text-slate-300 dark:text-white/10"
                strokeWidth="1.8"
              />

              {/* Corner phase markers */}
              {[
                { cx: 16, cy: 16 },
                { cx: 184, cy: 16 },
                { cx: 184, cy: 184 },
                { cx: 16, cy: 184 },
              ].map((pt, idx) => (
                <circle
                  key={idx}
                  cx={pt.cx}
                  cy={pt.cy}
                  r={isHolding && phaseIndex === idx ? 4 : 2.5}
                  className={isHolding && phaseIndex === idx ? '' : 'text-slate-300 dark:text-white/25'}
                  fill={isHolding && phaseIndex === idx ? 'var(--accent-primary)' : 'currentColor'}
                />
              ))}

              {/* Active luminous Box Breathing trace */}
              {isHolding && (
                <>
                  <path
                    d="M 16 16 L 184 16 L 184 184 L 16 184 Z"
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={boxPerimeter}
                    strokeDashoffset={dashOffset}
                    opacity="0.92"
                  />
                  <circle
                    cx={boxPoint.x}
                    cy={boxPoint.y}
                    r="6"
                    fill="var(--accent-primary)"
                    opacity="0.3"
                  />
                  <circle
                    cx={boxPoint.x}
                    cy={boxPoint.y}
                    r="3.4"
                    fill="var(--accent-primary)"
                  />
                </>
              )}
            </svg>

            {/* Primary Hold-to-Meditate Button */}
            <button
              type="button"
              data-testid="meditate-hold-button"
              onPointerDown={(e) => {
                if (e.button !== 0 && e.pointerType === 'mouse') return;
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                  // Safe fallback if pointer capture is unsupported
                }
                startHolding();
              }}
              onPointerUp={(e) => {
                try {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                } catch {
                  // ignore
                }
                stopHolding();
              }}
              onPointerCancel={stopHolding}
              onLostPointerCapture={stopHolding}
              onContextMenu={(e) => e.preventDefault()}
              onKeyDown={(e) => {
                if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) {
                  e.preventDefault();
                  startHolding();
                }
              }}
              onKeyUp={(e) => {
                if (e.code === 'Space' || e.code === 'Enter') {
                  e.preventDefault();
                  stopHolding();
                }
              }}
              aria-pressed={isHolding}
              aria-label={
                language === 'de'
                  ? 'Meditieren – gedrückt halten für Atemführung und Affirmationen'
                  : 'Meditate – press and hold for guided breathing and affirmations'
              }
              className="relative z-20 w-[164px] h-[164px] sm:w-[184px] sm:h-[184px] rounded-full flex flex-col items-center justify-center text-center touch-none select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 transition-[border-color,box-shadow] duration-300 surface-card"
              style={{
                transform: `scale(${orbScale})`,
                borderWidth: '2px',
                borderColor: isHolding ? 'var(--accent-primary)' : 'var(--accent-border)',
                boxShadow: isHolding
                  ? '0 0 42px -6px var(--accent-border), 0 14px 32px -12px var(--accent-glow)'
                  : 'var(--card-shadow-hover)',
              }}
            >
              {isHolding ? (
                <div className="px-4 space-y-1">
                  <div
                    className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums leading-none"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {phaseSecond}
                  </div>
                  <div className="font-display text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-50 leading-tight">
                    {l(currentPhase.label)}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug max-w-[132px] mx-auto">
                    {l(currentPhase.cue)}
                  </div>
                </div>
              ) : (
                <div className="px-4 space-y-1.5">
                  <Wind
                    className="w-6 h-6 mx-auto"
                    style={{ color: 'var(--accent-primary)' }}
                  />
                  <div className="font-display text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-50 leading-tight">
                    {language === 'de' ? 'Meditieren' : 'Meditate'}
                  </div>
                  <div className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400 leading-tight">
                    {language === 'de' ? 'Gedrückt halten' : 'Press & hold'}
                  </div>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* BOTTOM ZONE: Live 4-Phase Box Breathing Strip & Quiet Session Count */}
        <div className="relative z-10 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-2xl mx-auto">
            {BREATH_PHASES.map((phase) => {
              const active = isHolding && phaseIndex === phase.index;
              return (
                <div
                  key={phase.index}
                  className={`px-3 py-2.5 rounded-2xl border text-center transition-all duration-300 ${
                    active
                      ? 'bg-[color:var(--accent-soft)] text-slate-900 dark:text-slate-50'
                      : 'surface-inset text-slate-500 dark:text-slate-400'
                  }`}
                  style={active ? { borderColor: 'var(--accent-border)' } : undefined}
                >
                  <div className="text-xs font-bold leading-tight">{l(phase.label)}</div>
                  <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                    4 {language === 'de' ? 'Sek.' : 'sec'}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-400 tabular-nums">
            <span>
              {language === 'de'
                ? `${completedCycles} abgeschlossene Atemzüge`
                : `${completedCycles} completed breath cycles`}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {language === 'de'
                ? `${affirmationsShown} Affirmationen erlebt`
                : `${affirmationsShown} affirmations experienced`}
            </span>
            <span className="hidden lg:inline" aria-hidden="true">·</span>
            <span className="hidden lg:inline text-slate-500">
              {language === 'de'
                ? 'Tipp: Geht auch per Gedrückthalten der Leertaste im Fokus'
                : 'Tip: Also works by holding Space while focused'}
            </span>
          </div>
        </div>
      </section>

      {/* RESEARCHED BREATHING TECHNIQUE EXPLANATION (4-4-4-4 BOX BREATHING) */}
      <section className="surface-card rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-extrabold text-slate-900 dark:text-slate-100">
            {language === 'de'
              ? 'So funktioniert Box Breathing (Quadratatmung · 4–4–4–4)'
              : 'How Box Breathing Works (Square Breathing · 4–4–4–4)'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {language === 'de'
              ? 'Du lagst fast goldrichtig: Die bewährte Box-Atmung besteht aus vier gleich langen Phasen à 4 Sekunden – wie die vier Seiten eines Quadrats (16 Sekunden pro Runde). Nach dem Ausatmen kommt noch eine vierte, ruhige 4-Sekunden-Pause mit leerer Lunge. Dieser gleichmäßige Rhythmus aktiviert den Parasympathikus, senkt spürbar Nervosität vor Prüfungen und macht den Kopf wieder frei.'
              : 'Box Breathing consists of four equal 4-second phases — like the four sides of a square (16 seconds per cycle). After exhaling, a gentle fourth 4-second pause with empty lungs completes the box. This steady rhythm activates the parasympathetic nervous system, lowers exam anxiety, and clears mental fog.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {BREATH_PHASES.map((phase) => (
            <div
              key={phase.index}
              className="surface-inset rounded-2xl p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span style={{ color: 'var(--accent-primary)' }}>
                  0{phase.index + 1} · {l(phase.label)}
                </span>
                <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">4 s</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {l(phase.guideDetail)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* OPTIONAL COLLAPSIBLE AFFIRMATION COLLECTION (ALL 56) */}
      <section className="surface-card rounded-3xl overflow-hidden">
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            setLibraryOpen((open) => !open);
          }}
          aria-expanded={libraryOpen}
          className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors cursor-pointer"
        >
          <div>
            <h2 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100">
              {language === 'de'
                ? `Alle ${filteredAffirmations.length} Affirmationen in Ruhe lesen`
                : `Read all ${filteredAffirmations.length} affirmations at rest`}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {language === 'de'
                ? 'Sammlung zum stillen Nachlesen — im Meditationsmodus erscheinen sie sanft nacheinander.'
                : 'Quiet reading collection — during meditation they glide across one by one.'}
            </p>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 transition-transform duration-200 ${
              libraryOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {libraryOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="overflow-hidden border-t border-slate-200/80 dark:border-white/[0.07]"
            >
              <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredAffirmations.map((item, idx) => (
                  <div
                    key={item.id}
                    className="surface-inset rounded-2xl px-4 py-3.5 flex items-start gap-3"
                  >
                    <span className="font-mono text-[11px] font-semibold text-slate-400 dark:text-slate-500 tabular-nums pt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                        {l(item.text)}
                      </p>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {categoryLabelMap[item.category]}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
