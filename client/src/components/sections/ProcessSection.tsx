import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { staggerContainerVariants, fadeInUpVariants } from '@/lib/animations';

/**
 * DESIGN: Process Section
 * - Wine background with cream text
 * - 4-step timeline: Discovery, Design, Build, Launch & Grow
 * - Numbered steps with descriptions
 * - 4-column grid (responsive: 1 col on mobile, 2 on tablet, 4 on desktop)
 */

const steps = [
  { number: '01', title: 'Discovery', description: 'We listen first. Deep-dive into your brand, audience, and goals to build a solid strategic foundation.' },
  { number: '02', title: 'Design', description: 'Figma wireframes, mood boards, and final designs. Iterate until perfect — before writing a single line of code.' },
  { number: '03', title: 'Build', description: 'Clean, performant code with animations and integrations. Tested across every device and browser.' },
  { number: '04', title: 'Launch & Grow', description: 'Smooth handoff, documentation, and ongoing support. We track performance and keep improving results.' },
];

export default function ProcessSection() {
  const ref = useScrollAnimation();
  const { isAnimationEnabled } = useAnimation();

  return (
    <section 
      ref={ref} 
      id="process"
      className="relative w-full py-16 sm:py-24 md:py-32 px-4 sm:px-8 bg-wine text-cream"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-12 sm:mb-16 md:mb-20"
          initial={isAnimationEnabled ? 'hidden' : 'visible'}
          whileInView="visible"
          variants={fadeInUpVariants}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-3 mb-4 sm:mb-6">
            <span className="w-8 h-px bg-cream/40" />
            <span className="text-xs tracking-widest uppercase font-normal text-cream/70">
              How We Work
            </span>
          </div>
          <h2
            className="text-4xl sm:text-5xl md:text-5xl font-normal leading-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            The <em className="text-cream italic font-normal">Process</em>
          </h2>
        </motion.div>

        {/* Timeline Steps - 4 columns */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-0 border-t border-cream/20"
          initial={isAnimationEnabled ? 'hidden' : 'visible'}
          whileInView="visible"
          variants={staggerContainerVariants}
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative py-8 sm:py-10 md:py-12 px-0 md:pr-6 border-r border-cream/20 last:border-r-0"
              variants={fadeInUpVariants}
            >
              {/* Step Number */}
              <div
                className="text-5xl sm:text-6xl font-normal text-cream/15 mb-4 sm:mb-6"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                {step.number}
              </div>

              {/* Step Title */}
              <h3
                className="text-xl sm:text-2xl font-normal mb-3 sm:mb-4"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-sm sm:text-base text-cream/70 leading-relaxed font-normal">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
