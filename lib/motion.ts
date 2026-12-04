import type { Transition, Variants } from "framer-motion";

/**
 * Restrained motion primitives aligned with DESIGN_SYSTEM.md.
 * Prioritizes crisp, subtle transitions over decorative animation.
 */

export const EASE_STANDARD = [0.22, 1, 0.36, 1] as const;

export const TRANSITION_FAST: Transition = {
  duration: 0.18,
  ease: EASE_STANDARD,
};

export const TRANSITION_BASE: Transition = {
  duration: 0.32,
  ease: EASE_STANDARD,
};

export const TRANSITION_SLOW: Transition = {
  duration: 0.45,
  ease: EASE_STANDARD,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_BASE,
  },
};

export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: TRANSITION_BASE,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

