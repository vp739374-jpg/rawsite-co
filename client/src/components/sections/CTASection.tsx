import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useScrollToSection } from '@/hooks/useScrollToSection';

/**
 * DESIGN: CTA / Contact Section
 * - Full-width black section
 * - Giant off-white text: "Let's Build Something."
 * - Email address and "Start a Project" button
 * - Stark, confident, editorial
 * - CTA button scrolls to Instagram section
 */

export default function CTASection() {
  const ref = useScrollAnimation();
  const { scrollToSection } = useScrollToSection();
  return (
    <section ref={ref} className="bg-foreground text-background py-24 md:py-40 lg:py-56">
      <div className="container">
        {/* Main CTA Headline */}
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-16 md:mb-24">
          Let's Build<br />Something.
        </h2>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
          {/* Email */}
          <a
            href="mailto:hello@rawsite.co"
            className="text-xl md:text-2xl font-semibold hover:underline transition-all duration-300 link-underline"
          >
            hello@rawsite.co
          </a>

          {/* CTA Button */}
          <button 
            onClick={() => scrollToSection('instagram-section')}
            className="px-8 py-4 border-2 border-background text-background bg-foreground hover:bg-background hover:text-foreground transition-all duration-300 ease-out font-semibold tracking-wide w-fit hover:scale-105"
          >
            Start a Project
          </button>
        </div>
      </div>
    </section>
  );
}
