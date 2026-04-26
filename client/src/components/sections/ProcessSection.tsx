import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { staggerContainerVariants, fadeInUpVariants } from '@/lib/animations';

/**
 * DESIGN: Process Section
 * - Horizontal step layout: Discovery → Strategy → Design → Launch
 * - Timeline-style, minimal
 * - Clean connections between steps
 * - Editorial typography
 * - Premium motion: staggered step entry animations
 */

const steps = [
  { number: '01', title: 'Discovery', description: 'We listen, research, and understand your business goals.' },
  { number: '02', title: 'Strategy', description: 'We develop a clear roadmap and strategic direction.' },
  { number: '03', title: 'Design', description: 'We craft beautiful, functional designs that solve problems.' },
  { number: '04', title: 'Launch', description: 'We deploy, optimize, and ensure your success.' },
];

export default function ProcessSection() {
  const ref = useScrollAnimation();
  const { isAnimationEnabled } = useAnimation();

  return (
    <section ref={ref} className="section bg-background">
      <div className="container">
        {/* Section Title - Animated */}
        <motion.div
          className="mb-20 md:mb-32"
          initial={isAnimationEnabled ? 'hidden' : 'visible'}
          whileInView="visible"
          variants={fadeInUpVariants}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">Our Process</h2>
          <div className="divider-hairline mt-8" />
        </motion.div>

        {/* Timeline Steps - Staggered Animation */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12"
          initial={isAnimationEnabled ? 'hidden' : 'visible'}
          whileInView="visible"
          variants={staggerContainerVariants}
          viewport={{ once: true, margin: '-100px' }}
        >
          {steps.map((step, index) => (
            <motion.div key={index} className="relative" variants={fadeInUpVariants}>
              {/* Step Number */}
              <div className="text-5xl md:text-6xl font-bold text-muted-foreground mb-6">
                {step.number}
              </div>

              {/* Step Title */}
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-base md:text-lg text-muted-foreground mb-8">
                {step.description}
              </p>

              {/* Connector Line (hidden on mobile, visible on desktop) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 -right-6 w-12 h-px bg-border" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
