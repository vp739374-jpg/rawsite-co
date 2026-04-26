/**
 * DESIGN: Instagram Section
 * - Displays Instagram feed for @rawsite.co
 * - Grid layout with Instagram embed
 * - Clean, editorial aesthetic
 * - Premium motion: staggered entry animations
 */

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { fadeInUpVariants, headlineVariants, staggerContainerVariants } from '@/lib/animations';

export default function InstagramSection() {
  const ref = useScrollAnimation();
  const { isAnimationEnabled } = useAnimation();

  return (
    <section ref={ref} id="instagram-section" className="section bg-background">
      <div className="container">
        {/* Section Title - Animated */}
        <motion.div
          className="mb-20 md:mb-32"
          initial={isAnimationEnabled ? 'hidden' : 'visible'}
          whileInView="visible"
          variants={fadeInUpVariants}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">Follow Our Work</h2>
          <div className="divider-hairline mt-8" />
        </motion.div>

        {/* Instagram Embed - Animated */}
        <motion.div
          className="flex flex-col items-center justify-center"
          initial={isAnimationEnabled ? 'hidden' : 'visible'}
          whileInView="visible"
          variants={staggerContainerVariants}
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Instagram Feed Container */}
          <motion.div
            className="w-full max-w-4xl"
            variants={fadeInUpVariants}
          >
            <div className="bg-foreground/5 rounded-none border border-border p-8 md:p-12">
              {/* Instagram Embed Code */}
              <iframe
                src="https://www.instagram.com/rawsite.co/embed"
                width="100%"
                height="600"
                frameBorder="0"
                scrolling="no"
                allowTransparency={true}
                className="w-full"
              />
            </div>

            {/* Instagram Link */}
            <motion.div
              className="mt-12 text-center"
              variants={fadeInUpVariants}
            >
              <p className="text-lg md:text-xl text-muted-foreground mb-6">
                Follow us on Instagram for daily design inspiration and project updates
              </p>
              <motion.a
                href="https://instagram.com/rawsite.co"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-300 ease-out font-semibold tracking-wide"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                @rawsite.co
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
