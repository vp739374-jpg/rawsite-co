/**
 * DESIGN: Instagram Section
 * - Wine background with cream typography
 * - Promotional section: "Follow our work on Instagram"
 * - Large heading + CTA button
 * - Simple, elegant layout
 */

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { fadeInUpVariants, staggerContainerVariants } from '@/lib/animations';

export default function InstagramSection() {
  const ref = useScrollAnimation();
  const { isAnimationEnabled } = useAnimation();

  return (
    <section 
      ref={ref} 
      className="relative w-full py-12 sm:py-16 md:py-20 px-4 sm:px-8 bg-wine text-cream flex items-center justify-center"
    >
      <motion.div
        className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-8 sm:gap-12"
        initial={isAnimationEnabled ? 'hidden' : 'visible'}
        whileInView="visible"
        variants={staggerContainerVariants}
        viewport={{ once: true }}
      >
        {/* Left Content */}
        <motion.div className="flex-1" variants={fadeInUpVariants}>
          <h3
            className="text-3xl sm:text-4xl md:text-5xl font-normal leading-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Follow our work on <em className="italic font-normal">Instagram</em>
          </h3>
          <p className="text-cream/70 text-sm sm:text-base mt-3 sm:mt-4 font-normal">
            Behind-the-scenes, latest projects, and design inspiration.
          </p>
        </motion.div>

        {/* Right Button */}
        <motion.a
          href="https://www.instagram.com/rawsite.co"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 bg-cream text-ink px-6 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm tracking-widest uppercase font-medium hover:bg-wine-light hover:text-cream transition-all duration-300 inline-flex items-center gap-2"
          variants={fadeInUpVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="inline-flex items-center justify-center w-4 h-4 border border-current rounded" style={{ fontSize: '10px' }}>
            ◈
          </span>
          @rawsite.co
        </motion.a>
      </motion.div>
    </section>
  );
}
