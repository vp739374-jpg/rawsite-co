/**
 * DESIGN: Instagram Section
 * - Displays Instagram feed for @rawsite.co
 * - Grid layout with Instagram embed
 * - Clean, editorial aesthetic
 * - Fade-in animation
 */

import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function InstagramSection() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref} id="instagram-section" className="section bg-background">
      <div className="container">
        {/* Section Title */}
        <div className="mb-20 md:mb-32">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">Follow Our Work</h2>
          <div className="divider-hairline mt-8" />
        </div>

        {/* Instagram Embed */}
        <div className="flex flex-col items-center justify-center">
          {/* Instagram Feed Container */}
          <div className="w-full max-w-4xl">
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
            <div className="mt-12 text-center">
              <p className="text-lg md:text-xl text-muted-foreground mb-6">
                Follow us on Instagram for daily design inspiration and project updates
              </p>
              <a
                href="https://instagram.com/rawsite.co"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-300 ease-out font-semibold tracking-wide"
              >
                @rawsite.co
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
