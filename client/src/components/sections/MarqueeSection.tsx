/**
 * DESIGN: Marquee / Ticker Strip
 * - Black background with off-white text
 * - Scrolling horizontal text: "Web Design · Development · Branding · SEO · UI/UX ·"
 * - Continuous motion for kinetic energy
 * - Adds visual break and life to the page
 */

export default function MarqueeSection() {
  const marqueeText = 'Web Design · Development · Branding · SEO · UI/UX · Web Design · Development · Branding · SEO · UI/UX · ';

  return (
    <section className="bg-foreground text-background overflow-hidden py-6 md:py-8">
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
    </section>
  );
}
