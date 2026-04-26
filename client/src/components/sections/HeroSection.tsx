import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import {
  containerVariants,
  headlineVariants,
  bodyTextVariants,
  fadeInUpSmallVariants,
} from '@/lib/animations';
import { Button } from '@/components/ui/button';

/**
 * DESIGN: Hero Section
 * - Full viewport height
 * - Large bold headline: "We Build Websites That Mean Business."
 * - Light subtext
 * - Outlined CTA button (black border, no fill)
 * - Subtle noise/grain texture overlay
 * - Asymmetric layout with generous whitespace
 * - CTA button scrolls to Instagram section
 * - Premium motion: staggered entry animations
 */

export default function HeroSection() {
  const ref = useScrollAnimation();
  const { scrollToSection } = useScrollToSection();
  const { isAnimationEnabled } = useAnimation();

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-start overflow-hidden bg-background"
    >
      {/* Subtle Grain Texture Overlay */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="2" /%3E%3C/filter%3E%3Crect width="400" height="400" filter="url(%23noiseFilter)" /%3E%3C/svg%3E")',
          backgroundSize: '400px 400px',
        }}
      />

      {/* Content Container - Animated */}
      <motion.div
        className="container relative z-10 py-20 md:py-0"
        initial={isAnimationEnabled ? 'hidden' : 'visible'}
        animate="visible"
        variants={containerVariants}
      >
        <div className="max-w-4xl">
          {/* Main Headline - Animated */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 md:mb-12"
            variants={headlineVariants}
            initial="hidden"
            animate="visible"
          >
            We Build Websites That Mean Business.
          </motion.h1>

          {/* Subtext - Animated */}
          <motion.p
            className="text-lg md:text-xl text-muted-foreground mb-12 md:mb-16 max-w-2xl font-light"
            variants={bodyTextVariants}
            initial="hidden"
            animate="visible"
          >
            Strategic design and development for brands that demand excellence. We create digital experiences that drive results.
          </motion.p>

          {/* CTA Button - Animated */}
          <motion.div
            variants={fadeInUpSmallVariants}
            initial="hidden"
            animate="visible"
          >
            <Button
              onClick={() => scrollToSection('instagram-section')}
              variant="outline"
              size="lg"
              className="btn-outline"
            >
              Start a Project
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative Hairline at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
    </section>
  );
}
