import { useScrollAnimation } from '@/hooks/useScrollAnimation';

/**
 * DESIGN: Footer
 * - Minimal one-liner
 * - Logo on left, copyright + social links on right
 * - Same off-white background, black text
 * - Clean, editorial aesthetic
 */

export default function Footer() {
  const ref = useScrollAnimation();
  return (
    <footer ref={ref} className="bg-background border-t border-border py-12 md:py-16">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Logo / Brand */}
          <div className="text-lg md:text-xl font-bold tracking-wider">
            RAWSITE & CO.
          </div>

          {/* Copyright & Social Links */}
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 text-sm md:text-base text-muted-foreground">
            <p>© 2026 Rawsite & Co. All rights reserved.</p>

            {/* Social Links */}
            <div className="flex gap-6">
              <a href="#" className="link-underline hover:text-foreground transition-colors duration-300">
                Twitter
              </a>
              <a href="#" className="link-underline hover:text-foreground transition-colors duration-300">
                LinkedIn
              </a>
              <a href="#" className="link-underline hover:text-foreground transition-colors duration-300">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
