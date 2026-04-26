import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { headlineVariants, staggerContainerVariants, bodyTextVariants } from '@/lib/animations';

/**
 * DESIGN: About / Philosophy Section
 * - Split layout: Left (large bold statement), Right (paragraphs)
 * - Asymmetric layout for visual tension
 * - "Raw. Refined. Results." as the main statement
 * - 2-3 short paragraphs about the studio's approach
 * - Premium motion: staggered text animations
 */

export default function AboutSection() {
  const ref = useScrollAnimation();
  const { isAnimationEnabled } = useAnimation();

  return (
    <section ref={ref} className="section bg-background">
      <div className="container">
        <div className="divider-hairline mb-20 md:mb-32" />

        {/* Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Left: Large Bold Statement - Animated */}
          <motion.div
            className="md:sticky md:top-20"
            initial={isAnimationEnabled ? 'hidden' : 'visible'}
            whileInView="visible"
            variants={headlineVariants}
            viewport={{ once: true, margin: '-100px' }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Raw.<br />
              Refined.<br />
              Results.
            </h2>
          </motion.div>

          {/* Right: Paragraphs - Staggered Animation */}
          <motion.div
            className="space-y-8"
            initial={isAnimationEnabled ? 'hidden' : 'visible'}
            whileInView="visible"
            variants={staggerContainerVariants}
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.p
              className="text-lg md:text-xl leading-relaxed"
              variants={bodyTextVariants}
            >
              We believe in the power of simplicity. Every design decision, every line of code, every strategic choice serves a purpose. We strip away the unnecessary and focus on what matters: creating digital experiences that drive real business results.
            </motion.p>

            <motion.p
              className="text-lg md:text-xl leading-relaxed"
              variants={bodyTextVariants}
            >
              Our approach combines strategic thinking with meticulous execution. We understand that great design isn't about aesthetics alone—it's about solving problems, communicating clearly, and building trust with your audience.
            </motion.p>

            <motion.p
              className="text-lg md:text-xl leading-relaxed"
              variants={bodyTextVariants}
            >
              From concept to launch, we're committed to excellence. We collaborate closely with our clients, ask the right questions, and deliver work that exceeds expectations. This is how we build lasting partnerships.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
