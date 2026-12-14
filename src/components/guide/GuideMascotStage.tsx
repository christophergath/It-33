import { AnimatePresence, motion } from 'motion/react';
import {
  ClipboardCheck,
  Flower2,
  Gamepad2,
  GraduationCap,
  Headphones,
  Sparkles,
} from 'lucide-react';
import { StudyBuddyMascot, type BuddyMood } from '../shared/StudyBuddyMascot';
import { audioEngine } from '../../engine/audioEngine';

export type TourStationId =
  | 'exam'
  | 'lessons'
  | 'training'
  | 'arcade'
  | 'tools'
  | 'studio';

interface GuideMascotStageProps {
  language: 'de' | 'en';
  mood: BuddyMood;
  speech: string;
  speechKey: string | number;
  petCount: number;
  onPetFips: () => void;
}

/**
 * Interactive animated "Fips" fox hero stage.
 * Uses compositor-only transforms (translateY, rotate, scale, opacity) and respects MotionConfig reducedMotion.
 */
export function GuideMascotStage({
  language,
  mood,
  speech,
  speechKey,
  petCount,
  onPetFips,
}: GuideMascotStageProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
      {/* Clickable Animated Fips */}
      <div className="relative flex flex-col items-center shrink-0">
        <motion.button
          type="button"
          data-testid="pet-fips-btn"
          onClick={() => {
            audioEngine.playClick();
            onPetFips();
          }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.92 }}
          animate={{
            y: [0, -6, 0],
            rotate: [-1.8, 1.8, -1.8],
          }}
          transition={{
            y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
          }}
          aria-label={
            language === 'de'
              ? 'Fips antippen für einen neuen Tipp'
              : 'Tap Fips for another fun tip'
          }
          className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl surface-inset border border-slate-200/90 dark:border-white/[0.12] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70"
        >
          {/* Floating cute stars when petted */}
          <AnimatePresence>
            {petCount > 0 && (
              <motion.span
                key={petCount}
                initial={{ opacity: 0, y: 8, scale: 0.6 }}
                animate={{ opacity: [0, 1, 0], y: -22, scale: 1.1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-2 text-amber-400"
              >
                <Sparkles className="w-4 h-4" />
              </motion.span>
            )}
          </AnimatePresence>

          <StudyBuddyMascot mood={mood} size={84} />
        </motion.button>

        <span className="mt-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          {language === 'de' ? 'Tipp Fips an!' : 'Boop Fips!'}
        </span>
      </div>

      {/* Animated Speech Bubble */}
      <div className="flex-1 min-w-0 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={speechKey}
            initial={{ opacity: 0, y: 6, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl surface-inset border border-slate-200/80 dark:border-white/[0.1] px-5 py-4"
          >
            <div className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 mb-1">
              {language === 'de'
                ? 'Fips · Dein IT-33 Lernfuchs'
                : 'Fips · Your IT-33 Study Fox'}
            </div>
            <p className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
              „{speech}“
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * Compact cute animated emblem representing each tour station cleanly.
 */
export function StationAnimatedBadge({ station }: { station: TourStationId }) {
  if (station === 'exam') {
    return (
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}
      >
        <ClipboardCheck className="w-6 h-6" />
      </motion.div>
    );
  }
  if (station === 'lessons') {
    return (
      <motion.div
        animate={{ rotate: [-4, 4, -4] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="w-12 h-12 rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0"
      >
        <GraduationCap className="w-6 h-6" />
      </motion.div>
    );
  }
  if (station === 'training') {
    return (
      <motion.div
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="w-12 h-12 rounded-2xl bg-amber-500/12 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0"
      >
        <Gamepad2 className="w-6 h-6" />
      </motion.div>
    );
  }
  if (station === 'arcade') {
    return (
      <motion.div
        animate={{ y: [0, -4, 0], rotate: [0, -5, 5, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="w-12 h-12 rounded-2xl bg-violet-500/12 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0"
      >
        <Sparkles className="w-6 h-6" />
      </motion.div>
    );
  }
  if (station === 'tools') {
    return (
      <motion.div
        animate={{ rotate: [0, 6, 0, -6, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="w-12 h-12 rounded-2xl bg-rose-500/12 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0"
      >
        <Flower2 className="w-6 h-6" />
      </motion.div>
    );
  }
  return (
    <motion.div
      animate={{ scale: [1, 1.06, 1], rotate: [-3, 3, -3] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      className="w-12 h-12 rounded-2xl bg-sky-500/12 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0"
    >
      <Headphones className="w-6 h-6" />
    </motion.div>
  );
}
