import Navigation from '@/components/Navigation';

/**
 * DESIGN: Hero Section with Video Background
 * - Fullscreen looping video background
 * - Cream background with gradient overlays
 * - Wine typography with refined animations
 * - Hero tag, headline with italic accent, description
 * - Two CTA buttons: "Our Services" (primary) + "Start a Project" (ghost)
 */

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-cream">
      {/* Navigation */}
      <Navigation />

      {/* Fullscreen Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect fill='%23F5EFE0' width='1200' height='800'/%3E%3C/svg%3E"
      >
        <source
          src="/hero-video.mp4"
          type="video/mp4"
        />
      </video>

      {/* Gradient Overlays */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-cream via-cream/85 to-transparent z-1 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-cream to-transparent z-1 pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-40 pb-32 max-w-6xl mx-auto">
        {/* Hero Tag */}
        <div className="inline-flex items-center gap-3 mb-6 sm:mb-8 opacity-90">
          <span className="w-8 h-px bg-wine/50" />
          <span className="text-xs sm:text-sm tracking-widest uppercase font-normal text-wine">
            Design Studio — Est. 2026
          </span>
          <span className="w-8 h-px bg-wine/50" />
        </div>

        {/* Main Headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-tight tracking-tight max-w-4xl text-ink"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Beyond ideas,<br className="hidden sm:block" />
          we build the <em className="text-wine italic font-normal">extraordinary.</em>
        </h1>

        {/* Subtext */}
        <p className="text-sm sm:text-base md:text-lg max-w-2xl mt-6 sm:mt-8 leading-relaxed text-ink-soft font-normal">
          A design-first agency crafting digital experiences for brilliant brands, fearless makers, and ambitious businesses. Through the noise — we build websites that perform.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-10 sm:mt-12 items-center justify-center flex-wrap">
          {/* Primary Button */}
          <a
            href="/services"
            className="relative inline-block px-6 sm:px-8 py-3 sm:py-3.5 bg-wine text-cream font-medium text-xs sm:text-sm tracking-widest uppercase overflow-hidden transition-all duration-300 hover:bg-wine-deep"
          >
            <span className="relative z-10">Our Services</span>
          </a>

          {/* Ghost Button */}
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-xs sm:text-sm tracking-widest uppercase font-normal text-ink hover:text-wine transition-colors duration-200"
          >
            Start a Project
            <span className="inline-flex items-center justify-center w-6 h-6 border border-current rounded-full text-sm transition-transform duration-300 group-hover:rotate-45">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
