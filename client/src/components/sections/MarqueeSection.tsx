import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { fadeInVariants } from '@/lib/animations';

/**
 * DESIGN: Marquee / Ticker Strip
 * - Black background with off-white text
 * - Scrolling horizontal text: "Web Design · Development · Branding · SEO · UI/UX ·"
 * - Continuous motion for kinetic energy
 * - Adds visual break and life to the page
 * - Premium motion: fade-in on viewport entry
 */

export default function MarqueeSection() {
  const marqueeText = 'Web Design · Development · Branding · SEO · UI/UX · Web Design · Development · Branding · SEO · UI/UX · ';
  const { isAnimationEnabled } = useAnimation();

  return (
    <motion.section
      className="bg-foreground text-background overflow-hidden py-6 md:py-8"
      initial={isAnimationEnabled ? 'hidden' : 'visible'}
      whileInView="visible"
      variants={fadeInVariants}
      viewport={{ once: true }}
    >
      <div className="relative flex whitespace-nowrap">
        {/* First set of text */}
        <div className="marquee text-2xl md:text-3xl font-bold tracking-wider">
          {marqueeText}
        </div>
        {/* Duplicate for seamless loop */}
        <div className="marquee text-2xl md:text-3xl font-bold tracking-wider" aria-hidden="true">
          {marqueeText}
        </div>
      </div>
    </motion.section>
  );
}
