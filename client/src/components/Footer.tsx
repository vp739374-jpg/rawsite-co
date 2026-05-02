import { useScrollAnimation } from '@/hooks/useScrollAnimation';

/**
 * DESIGN: Footer
 * - Ink background with cream typography
 * - Logo | Copyright | Navigation links
 * - Clean, minimal aesthetic
 */

export default function Footer() {
  const ref = useScrollAnimation();
  return (
    <footer 
      ref={ref} 
      className="bg-ink border-t border-cream/10 py-8 sm:py-10 px-4 sm:px-8 text-cream"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 sm:gap-8">
          {/* Logo */}
          <div className="text-sm sm:text-base tracking-widest uppercase font-normal" style={{ fontFamily: "'DM Serif Display', serif" }}>
            RAWSITE <span className="text-cream/40">& Co.</span>
          </div>

          {/* Copyright */}
          <div className="text-xs text-cream/40 font-normal">
            © 2025 RAWSITE & Co. All rights reserved.
          </div>

          {/* Footer Links */}
          <div className="flex gap-6 sm:gap-8">
            <a 
              href="https://www.instagram.com/rawsite.co" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs tracking-widest uppercase text-cream/60 hover:text-wine transition-colors duration-200 font-normal"
            >
              Instagram
            </a>
            <a 
              href="#about"
              className="text-xs tracking-widest uppercase text-cream/60 hover:text-wine transition-colors duration-200 font-normal"
            >
              About
            </a>
            <a 
              href="#services"
              className="text-xs tracking-widest uppercase text-cream/60 hover:text-wine transition-colors duration-200 font-normal"
            >
              Services
            </a>
            <a 
              href="#contact"
              className="text-xs tracking-widest uppercase text-cream/60 hover:text-wine transition-colors duration-200 font-normal"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
