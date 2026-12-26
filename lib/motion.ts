import type { Transition } from 'motion/react';

/**
 * Dark Organic Motion System — omkar.dev
 *
 * Weighted, physical, exponential easing. Zero bounce/elastic overshoot.
 * Shared across Motion for React (motion/react) and GSAP ScrollTrigger.
 */

export const motionTokens = {
  duration: {
    instant: 0.14,
    fast: 0.24,
    normal: 0.48,
    slow: 0.78,
    scenic: 1.05,
  },
  easing: {
    editorial: [0.22, 1, 0.36, 1] as const,
    expoOut: [0.16, 1, 0.3, 1] as const,
    sharpOut: [0.25, 1, 0.5, 1] as const,
  },
  distance: {
    xs: 6,
    sm: 14,
    md: 24,
    lg: 36,
  },
  scale: {
    subtle: 0.985,
    press: 0.97,
  },
  stagger: {
    tight: 0.05,
    normal: 0.075,
    relaxed: 0.1,
  },
} as const;

export const springs = {
  snappy: {
    type: 'spring' as const,
    stiffness: 380,
    damping: 36,
    mass: 0.85,
  },
  gentle: {
    type: 'spring' as const,
    stiffness: 220,
    damping: 30,
    mass: 0.95,
  },
} as const;

export const transitions: Record<'instant' | 'fast' | 'normal' | 'slow', Transition> = {
  instant: {
    duration: motionTokens.duration.instant,
    ease: motionTokens.easing.editorial,
  },
  fast: {
    duration: motionTokens.duration.fast,
    ease: motionTokens.easing.editorial,
  },
  normal: {
    duration: motionTokens.duration.normal,
    ease: motionTokens.easing.editorial,
  },
  slow: {
    duration: motionTokens.duration.slow,
    ease: motionTokens.easing.expoOut,
  },
};

export const viewportOnce = {
  once: true,
  amount: 0.18,
} as const;

export const EASE_GSAP_EDITORIAL = 'power3.out';
export const EASE_GSAP_EXPO = 'expo.out';
