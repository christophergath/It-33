import type { Transition, Variants } from 'motion/react';

/**
 * World-class Apple / Linear / Raycast motion language:
 * - Zero sluggishness (fast 180–260ms settles)
 * - Compositor-only transform & opacity
 * - Tactile, critically-damped springs for segmented controls & nav rails
 */
export const EASE_SMOOTH = [0.16, 1, 0.3, 1] as const;
export const EASE_OUT_EXPO = EASE_SMOOTH;
export const EASE_SNAPPY = [0.2, 0.8, 0.2, 1] as const;

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 36,
  mass: 0.75,
};

export const SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 30,
  mass: 0.85,
};

export const PAGE_VARIANTS: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.14, ease: EASE_SNAPPY },
  },
};

export const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.032,
      delayChildren: 0.02,
    },
  },
};

export const STAGGER_ITEM: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.26, ease: EASE_SMOOTH },
  },
};

export const POPOVER_VARIANTS: Variants = {
  initial: { opacity: 0, y: -6, scale: 0.96 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.18, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.97,
    transition: { duration: 0.12, ease: EASE_SNAPPY },
  },
};

export const MODAL_BACKDROP_VARIANTS: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: 'easeIn' } },
};

export const MODAL_DIALOG_VARIANTS: Variants = {
  initial: { opacity: 0, y: 14, scale: 0.965 },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.26, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.975,
    transition: { duration: 0.15, ease: EASE_SNAPPY },
  },
};
