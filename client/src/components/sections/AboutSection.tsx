import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { headlineVariants, staggerContainerVariants, bodyTextVariants } from '@/lib/animations';

/**
 * DESIGN: About Section
 * - Dark ink background with cream typography
 * - Left: Section tag + headline + values grid (4 cards)
 * - Right: About copy + statistics
 * - Values: Intentional Design, Radical Honesty, Performance First, Long-Term Thinking
 */

const values = [
  { icon: 'I.', title: 'Intentional Design', description: 'Every visual decision has a reason. Each element guides the user and reinforces your brand.' },
  { icon: 'II.', title: 'Radical Honesty', description: 'We tell you what will work and what won\'t. Our goal is your success, not just your approval.' },
  { icon: 'III.', title: 'Performance First', description: 'Beautiful doesn\'t mean slow. Every site is optimised for speed, accessibility, and search.' },
  { icon: 'IV.', title: 'Long-Term Thinking', description: 'Scalable architecture, clean code, and documentation that makes future updates painless.' },
];

export default function AboutSection() {
  const ref = useScrollAnimation();
  const { isAnimationEnabled } = useAnimation();

  return (
    <section 
      ref={ref} 
      id="about"
      className="relative w-full py-16 sm:py-24 md:py-32 px-4 sm:px-8 bg-ink text-cream"
    >
      <div className="max-w-7xl mx-auto">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {/* Left Column - Tag, Headline, Values Grid */}
          <div>
            {/* Section Tag */}
            <div className="inline-flex items-center gap-3 mb-6 sm:mb-8">
              <span className="w-8 h-px bg-cream/30" />
              <span className="text-xs tracking-widest uppercase font-normal text-cream/60">
                Who We Are
              </span>
            </div>

            {/* Headline */}
            <h2
              className="text-4xl sm:text-5xl md:text-5xl font-normal leading-tight mb-8 sm:mb-12"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Raw ideas.<br />
              <em className="text-copper italic font-normal">Refined craft.</em>
            </h2>

            {/* Values Grid - 2x2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-cream/10">
              {values.map((value, idx) => (
                <motion.div
                  key={idx}
                  className="bg-ink p-6 sm:p-8"
                  initial={isAnimationEnabled ? 'hidden' : 'visible'}
                  whileInView="visible"
                  variants={bodyTextVariants}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-2xl sm:text-3xl text-wine italic mb-3 font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    {value.icon}
                  </div>
                  <h3 className="text-base sm:text-lg font-normal mb-2" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    {value.title}
                  </h3>
                  <p className="text-sm text-cream/60 leading-relaxed font-normal">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column - About Copy + Stats */}
          <motion.div
            className="space-y-6 sm:space-y-8"
            initial={isAnimationEnabled ? 'hidden' : 'visible'}
            whileInView="visible"
            variants={staggerContainerVariants}
            viewport={{ once: true }}
          >
            <motion.p
              className="text-base sm:text-lg leading-relaxed text-cream/70 font-normal"
              variants={bodyTextVariants}
            >
              We are RAWSITE & Co. — a design-first agency that builds websites your customers actually remember. We bridge the gap between <strong className="text-cream font-normal">stunning aesthetics and results-driven development.</strong>
            </motion.p>

            <motion.p
              className="text-base sm:text-lg leading-relaxed text-cream/70 font-normal"
              variants={bodyTextVariants}
            >
              Every project gets obsessive attention to detail, from pixel-perfect interfaces to performance-optimised code. No templates. Everything built from scratch.
            </motion.p>

            <motion.p
              className="text-base sm:text-lg leading-relaxed text-cream/70 font-normal"
              variants={bodyTextVariants}
            >
              We're based in India, building for clients globally — and we bring the same level of care to every project, regardless of size.
            </motion.p>

            {/* Stats */}
            <div className="pt-6 sm:pt-8 border-t border-cream/20 mt-8 sm:mt-10">
              <div className="grid grid-cols-3 gap-6 sm:gap-8">
                <motion.div variants={bodyTextVariants}>
                  <div className="text-3xl sm:text-4xl font-normal mb-2" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    50<span className="text-copper">+</span>
                  </div>
                  <div className="text-xs tracking-widest uppercase font-normal text-cream/50">
                    Projects Shipped
                  </div>
                </motion.div>
                <motion.div variants={bodyTextVariants}>
                  <div className="text-3xl sm:text-4xl font-normal mb-2" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    3<span className="text-copper">×</span>
                  </div>
                  <div className="text-xs tracking-widest uppercase font-normal text-cream/50">
                    Avg. Conversion Lift
                  </div>
                </motion.div>
                <motion.div variants={bodyTextVariants}>
                  <div className="text-3xl sm:text-4xl font-normal mb-2" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    100<span className="text-copper">%</span>
                  </div>
                  <div className="text-xs tracking-widest uppercase font-normal text-cream/50">
                    Custom Built
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
