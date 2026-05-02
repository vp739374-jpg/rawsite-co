import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { fadeInVariants } from '@/lib/animations';

/**
 * DESIGN: Marquee / Ticker Strip
 * - Wine background with cream italic text
 * - Scrolling horizontal text with bullet separators
 * - Continuous looping motion for visual rhythm
 * - Services: Web Design, UI/UX, Development, Brand Identity, Motion Design, E-commerce
 */

export default function MarqueeSection() {
  const marqueeText = 'Web Design • UI/UX • Development • Brand Identity • Motion Design • E-commerce • Web Design • UI/UX • Development • Brand Identity • Motion Design • E-commerce • ';
  const { isAnimationEnabled } = useAnimation();

  return (
    <motion.section
      className="relative w-full bg-wine overflow-hidden py-4 sm:py-6"
      initial={isAnimationEnabled ? 'hidden' : 'visible'}
      whileInView="visible"
      variants={fadeInVariants}
      viewport={{ once: true }}
    >
      <div className="relative flex whitespace-nowrap overflow-hidden">
        {/* First set of text */}
        <div 
          className="inline-flex animate-marquee text-lg sm:text-xl font-italic text-cream/85"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          {marqueeText.split('•').map((text, i) => (
            <span key={i} className="inline-block">
              <span className="mx-2 sm:mx-3">{text.trim()}</span>
              {i < marqueeText.split('•').length - 1 && <span className="mx-1 sm:mx-2 opacity-40">•</span>}
            </span>
          ))}
        </div>
        {/* Duplicate for seamless loop */}
        <div 
          className="inline-flex animate-marquee text-lg sm:text-xl font-italic text-cream/85 ml-4 sm:ml-8"
          style={{ fontFamily: "'Instrument Serif', serif" }}
          aria-hidden="true"
        >
          {marqueeText.split('•').map((text, i) => (
            <span key={`dup-${i}`} className="inline-block">
              <span className="mx-2 sm:mx-3">{text.trim()}</span>
              {i < marqueeText.split('•').length - 1 && <span className="mx-1 sm:mx-2 opacity-40">•</span>}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
