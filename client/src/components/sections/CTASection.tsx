import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import {
  containerVariants,
  headlineVariants,
  fadeInUpSmallVariants,
} from '@/lib/animations';
import { Button } from '@/components/ui/button';

/**
 * DESIGN: CTA / Contact Section
 * - Full-width black section
 * - Giant off-white text: "Let's Build Something."
 * - Email address and "Start a Project" button
 * - Stark, confident, editorial
 * - CTA button scrolls to Instagram section
 * - Premium motion: staggered entry animations
 */

export default function CTASection() {
  const ref = useScrollAnimation();
  const { scrollToSection } = useScrollToSection();
  const { isAnimationEnabled } = useAnimation();

  return (
    <section ref={ref} className="bg-foreground text-background py-24 md:py-40 lg:py-56">
      <motion.div
        className="container"
        initial={isAnimationEnabled ? 'hidden' : 'visible'}
        animate="visible"
        variants={containerVariants}
      >
        {/* Main CTA Headline - Animated */}
        <motion.h2
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-16 md:mb-24"
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
        >
          Let's Build<br />Something.
        </motion.h2>

        {/* Contact Info - Animated */}
        <motion.div
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Email - Animated */}
          <motion.a
            href="mailto:hello@rawsite.co"
            className="text-xl md:text-2xl font-semibold hover:underline transition-all duration-300 link-underline"
            variants={fadeInUpSmallVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            hello@rawsite.co
          </motion.a>

          {/* CTA Button - Animated */}
          <motion.div
            variants={fadeInUpSmallVariants}
            initial="hidden"
            animate="visible"
          >
            <Button
              onClick={() => scrollToSection('instagram-section')}
              className="px-8 py-4 border-2 border-background text-background bg-foreground hover:bg-background hover:text-foreground transition-all duration-300 ease-out font-semibold tracking-wide w-fit"
              enableMotion={true}
            >
              Start a Project
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
