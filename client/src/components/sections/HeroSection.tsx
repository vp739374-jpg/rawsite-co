import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useScrollToSection } from '@/hooks/useScrollToSection';

/**
 * DESIGN: Hero Section
 * - Full viewport height
 * - Large bold headline: "We Build Websites That Mean Business."
 * - Light subtext
 * - Outlined CTA button (black border, no fill)
 * - Subtle noise/grain texture overlay
 * - Asymmetric layout with generous whitespace
 * - CTA button scrolls to Instagram section
 */

export default function HeroSection() {
  const ref = useScrollAnimation();
  const { scrollToSection } = useScrollToSection();
  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-start overflow-hidden bg-background">
      {/* Subtle Grain Texture Overlay */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="2" /%3E%3C/filter%3E%3Crect width="400" height="400" filter="url(%23noiseFilter)" /%3E%3C/svg%3E")',
          backgroundSize: '400px 400px',
        }}
      />

      {/* Content Container */}
      <div className="container relative z-10 py-20 md:py-0">
        <div className="max-w-4xl">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 md:mb-12">
            We Build Websites That Mean Business.
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 md:mb-16 max-w-2xl font-light">
            Strategic design and development for brands that demand excellence. We create digital experiences that drive results.
          </p>

          {/* CTA Button */}
          <button 
            onClick={() => scrollToSection('instagram-section')}
            className="btn-outline hover:scale-105 transition-transform duration-300"
          >
            Start a Project
          </button>
        </div>
      </div>

      {/* Decorative Hairline at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
    </section>
  );
}
