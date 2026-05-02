import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { staggerContainerVariants, fadeInUpVariants } from '@/lib/animations';

/**
 * DESIGN: Services Section
 * - Cream-dark background
 * - 3-column grid (responsive: 1 col on mobile, 2 on tablet, 3 on desktop)
 * - 6 service cards with wine hover fill animation
 * - Services: Design & UI/UX, Development, Brand Identity, Motion & Interaction, E-commerce, Maintenance
 */

const services = [
  {
    number: '01',
    title: 'Web Design & UI/UX',
    description: 'Pixel-perfect interfaces from wireframe to final design — Figma prototypes, design systems, and handoff-ready specs.',
  },
  {
    number: '02',
    title: 'Web Development',
    description: 'Fast, accessible, SEO-ready builds in Next.js, Webflow, or custom stacks. Clean code, flawless deployment.',
  },
  {
    number: '03',
    title: 'Brand Identity',
    description: 'Logos, colour systems, typography, and guidelines that make your business unmistakable at every touchpoint.',
  },
  {
    number: '04',
    title: 'Motion & Interaction',
    description: 'GSAP animations, micro-interactions, 3D scenes, and cinematic page transitions that make your site unforgettable.',
  },
  {
    number: '05',
    title: 'E-commerce Stores',
    description: 'Shopify and custom e-commerce with conversion-optimised product pages, cart flows, and checkout experiences.',
  },
  {
    number: '06',
    title: 'Maintenance & Support',
    description: 'Monthly retainers for updates, performance monitoring, content changes, and ongoing optimisation. Always here.',
  },
];

export default function ServicesSection() {
  const ref = useScrollAnimation();
  const { isAnimationEnabled } = useAnimation();

  return (
    <section 
      ref={ref} 
      id="services"
      className="relative w-full py-16 sm:py-24 md:py-32 px-4 sm:px-8 bg-cream-dark"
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
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 sm:gap-0">
            <div>
              <div className="inline-flex items-center gap-3 mb-4 sm:mb-6">
                <span className="w-8 h-px bg-wine/30" />
                <span className="text-xs tracking-widest uppercase font-normal text-wine">
                  What We Do
                </span>
              </div>
              <h2
                className="text-4xl sm:text-5xl md:text-5xl font-normal leading-tight text-ink"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                Our <em className="text-wine italic font-normal">Services</em>
              </h2>
            </div>
            <a
              href="/contact"
              className="text-xs tracking-widest uppercase font-normal text-ink hover:text-wine transition-colors duration-200 inline-flex items-center gap-2"
            >
              Start a Project
              <span className="inline-flex items-center justify-center w-6 h-6 border border-current rounded-full text-sm">
                ↗
              </span>
            </a>
          </div>
        </motion.div>

        {/* Services Grid - 3 columns */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-wine/15"
          initial={isAnimationEnabled ? 'hidden' : 'visible'}
          whileInView="visible"
          variants={staggerContainerVariants}
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative bg-cream-dark p-6 sm:p-8 overflow-hidden cursor-pointer transition-all duration-300 hover:bg-wine"
              variants={fadeInUpVariants}
            >
              {/* Service Number */}
              <div className="text-4xl sm:text-5xl font-normal text-wine/20 mb-4 group-hover:text-cream/20 transition-colors duration-300" style={{ fontFamily: "'Instrument Serif', serif" }}>
                {service.number}
              </div>

              {/* Service Title */}
              <h3 className="text-lg sm:text-xl font-normal text-ink mb-3 group-hover:text-cream transition-colors duration-300" style={{ fontFamily: "'Instrument Serif', serif" }}>
                {service.title}
              </h3>

              {/* Service Description */}
              <p className="text-sm sm:text-base text-ink-soft leading-relaxed mb-4 group-hover:text-cream/80 transition-colors duration-300 font-normal">
                {service.description}
              </p>

              {/* CTA Link */}
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-normal text-wine group-hover:text-cream transition-colors duration-300"
              >
                Get Started
                <span>→</span>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
