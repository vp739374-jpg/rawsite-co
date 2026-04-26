/**
 * Framer Motion Animation Variants & Utilities
 * Premium, cinematic animations for the design system
 * Smooth easing, staggered timing, micro-interactions
 */

export const durations = {
  fast: 0.3, // 300ms
  standard: 0.5, // 500ms
  slow: 0.7, // 700ms
  verySlow: 1, // 1000ms
};

// ============================================================================
// SECTION & CONTAINER ANIMATIONS
// ============================================================================

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
      ease: 'easeInOut' as const,
    },
  },
};

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

// ============================================================================
// ELEMENT ENTRY ANIMATIONS (Fade + Slide + Scale)
// ============================================================================

export const fadeInUpVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.standard,
      ease: 'easeInOut' as const,
    },
  },
};

export const fadeInUpSmallVariants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.fast,
      ease: 'easeInOut' as const,
    },
  },
};

export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: durations.slow,
      ease: 'easeOut' as const,
    },
  },
};

export const scaleInVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: durations.standard,
      ease: 'easeInOut' as const,
    },
  },
};

export const slideInLeftVariants = {
  hidden: {
    opacity: 0,
    x: -30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: durations.standard,
      ease: 'easeInOut' as const,
    },
  },
};

export const slideInRightVariants = {
  hidden: {
    opacity: 0,
    x: 30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: durations.standard,
      ease: 'easeInOut' as const,
    },
  },
};

// ============================================================================
// INTERACTIVE ANIMATIONS (Hover, Click, Focus)
// ============================================================================

export const buttonHoverVariants = {
  rest: {
    scale: 1,
    boxShadow: '0 0 0 0 rgba(28, 28, 28, 0)',
  },
  hover: {
    scale: 1.02,
    boxShadow: '0 8px 20px rgba(28, 28, 28, 0.15)',
    transition: {
      duration: durations.fast,
      ease: 'easeInOut' as const,
    },
  },
};

export const buttonTapVariants = {
  tap: {
    scale: 0.98,
  },
};

export const cardHoverVariants = {
  rest: {
    y: 0,
    boxShadow: '0 2px 8px rgba(28, 28, 28, 0.08)',
  },
  hover: {
    y: -4,
    boxShadow: '0 12px 24px rgba(28, 28, 28, 0.12)',
    transition: {
      duration: durations.fast,
      ease: 'easeInOut' as const,
    },
  },
};

// ============================================================================
// TEXT ANIMATIONS (Headlines, Body, Staggered)
// ============================================================================

export const headlineVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.slow,
      ease: 'easeInOut' as const,
    },
  },
};

export const bodyTextVariants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.standard,
      ease: 'easeInOut' as const,
      delay: 0.15,
    },
  },
};

// Staggered text animation for multiple text elements
export const staggerTextVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const textLineVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.standard,
      ease: 'easeInOut' as const,
    },
  },
};

// ============================================================================
// DEVICE / IMAGE ANIMATIONS (Hero, Featured Product)
// ============================================================================

export const deviceScaleInVariants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: durations.verySlow,
      ease: 'easeInOut' as const,
      delay: 0.3,
    },
  },
};

export const floatingVariants = {
  initial: {
    y: 0,
  },
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  },
};

export const parallaxVariants = (offset = 50) => ({
  initial: { y: 0 },
  animate: { y: offset },
});

// ============================================================================
// BACKGROUND & GRADIENT ANIMATIONS
// ============================================================================

export const gradientShiftVariants = {
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
    transition: {
      duration: 20,
      ease: 'linear' as const,
      repeat: Infinity,
    },
  },
};

// ============================================================================
// SEQUENTIAL ANIMATIONS (for pages with multiple sections)
// ============================================================================

export const pageEnterVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// ============================================================================
// PRESET COMBINATIONS (ready-to-use animation patterns)
// ============================================================================

/**
 * Preset: Hero Section Entry
 * - Headline fades in and slides up
 * - Body text fades in slightly delayed
 * - CTA buttons scale and fade in
 * - Device floats in and scales
 */
export const heroSectionPreset = {
  container: containerVariants,
  headline: headlineVariants,
  bodyText: bodyTextVariants,
  buttons: staggerContainerVariants,
  button: fadeInUpSmallVariants,
  device: deviceScaleInVariants,
};

/**
 * Preset: Card Grid (Services, Portfolio, etc.)
 * - Cards fade in and slide up
 * - Staggered timing for waterfall effect
 * - Hover elevation effect
 */
export const cardGridPreset = {
  container: staggerContainerVariants,
  card: fadeInUpVariants,
  cardHover: cardHoverVariants,
};

/**
 * Preset: CTA Section
 * - Similar to hero but more compact
 * - Strong visual emphasis on primary CTA
 */
export const ctaSectionPreset = {
  container: containerVariants,
  headline: headlineVariants,
  bodyText: bodyTextVariants,
  buttons: staggerContainerVariants,
  primaryButton: {
    ...fadeInUpSmallVariants,
    ...buttonHoverVariants,
  },
};

// ============================================================================
// TRANSITION CONFIGURATION (for global timing consistency)
// ============================================================================

export const transitionConfig = {
  default: {
    type: 'tween',
    ease: 'easeInOut' as const,
    duration: durations.standard,
  },
  fast: {
    type: 'tween',
    ease: 'easeInOut' as const,
    duration: durations.fast,
  },
  slow: {
    type: 'tween',
    ease: 'easeInOut' as const,
    duration: durations.slow,
  },
};

// ============================================================================
// ACCESSIBILITY HELPER (respects prefers-reduced-motion)
// ============================================================================

export const getReducedMotionVariants = (
  variants: Record<string, any>,
  reduceMotion: boolean
) => {
  if (!reduceMotion) return variants;

  // Return instant transitions when motion is reduced
  return Object.entries(variants).reduce((acc, [key, value]) => {
    if (typeof value === 'object' && value.transition) {
      acc[key] = {
        ...value,
        transition: {
          ...value.transition,
          duration: 0.01,
          delay: 0,
        },
      };
    } else {
      acc[key] = value;
    }
    return acc;
  }, {} as Record<string, any>);
};

export default {
  durations,
  containerVariants,
  fadeInUpVariants,
  fadeInVariants,
  scaleInVariants,
  buttonHoverVariants,
  cardHoverVariants,
  headlineVariants,
  bodyTextVariants,
  deviceScaleInVariants,
  heroSectionPreset,
  cardGridPreset,
  ctaSectionPreset,
  transitionConfig,
  getReducedMotionVariants,
};
