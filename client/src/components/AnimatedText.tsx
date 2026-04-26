/**
 * AnimatedText Component
 * Reusable component for staggered text animations
 * - Headlines fade in and slide up
 * - Body text fades in with slight delay
 * - Respects prefers-reduced-motion
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { headlineVariants, bodyTextVariants, staggerTextVariants } from '@/lib/animations';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  children: React.ReactNode;
  variant?: 'headline' | 'body' | 'staggered';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  className?: string;
  delay?: number;
  enableAnimation?: boolean;
}

const AnimatedText = React.forwardRef<HTMLElement, AnimatedTextProps>(
  (
    {
      children,
      variant = 'body',
      as: Component = 'p',
      className,
      delay = 0,
      enableAnimation = true,
    },
    ref
  ) => {
    const { isAnimationEnabled } = useAnimation();
    const shouldAnimate = enableAnimation && isAnimationEnabled;

    const getVariants = () => {
      switch (variant) {
        case 'headline':
          return headlineVariants;
        case 'body':
          return bodyTextVariants;
        case 'staggered':
          return staggerTextVariants;
        default:
          return bodyTextVariants;
      }
    };

    if (!shouldAnimate) {
      return React.createElement(Component, { ref, className }, children);
    }

    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={getVariants()}
        transition={{
          delay,
          type: 'tween',
          ease: [0.43, 0.13, 0.23, 0.96],
        }}
        className={className}
      >
        {React.createElement(Component, { ref }, children)}
      </motion.div>
    );
  }
);

AnimatedText.displayName = 'AnimatedText';

export default AnimatedText;

/**
 * Staggered Text Container
 * Wraps multiple text elements for synchronized staggered animation
 */
interface StaggeredTextContainerProps {
  children: React.ReactNode;
  className?: string;
  enableAnimation?: boolean;
}

export const StaggeredTextContainer = React.forwardRef<
  HTMLDivElement,
  StaggeredTextContainerProps
>(({ children, className, enableAnimation = true }, ref) => {
  const { isAnimationEnabled } = useAnimation();
  const shouldAnimate = enableAnimation && isAnimationEnabled;

  if (!shouldAnimate) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate="visible"
      variants={staggerTextVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
});

StaggeredTextContainer.displayName = 'StaggeredTextContainer';
