import { Link } from 'wouter';
import { useLocation } from 'wouter';
import { useEffect, useState } from 'react';

/**
 * Navigation Component
 * Wine & Cream theme with:
 * - Logo centered: "RAWSITE & Co."
 * - Toggle button on left (mobile only)
 * - Nav links on desktop
 * - CTA button on right: "Let's Talk"
 * - Scroll effect: backdrop blur on scroll
 */

export default function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 640);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Process', href: '/process' },
    { label: 'Contact', href: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 640);
      if (window.innerWidth >= 640) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 flex items-center px-4 sm:px-8 lg:px-16 py-4 sm:py-6 transition-all duration-300 ${
        isScrolled ? 'bg-cream/95 backdrop-blur-md border-b border-wine/10' : 'bg-transparent'
      }`}
    >
      {/* Mobile Menu Button - Left side on mobile */}
      {isSmallScreen && (
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-xs tracking-widest uppercase text-ink hover:text-wine transition-colors font-normal mr-4"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      )}

      {/* Center Logo */}
      <div className="flex-1 flex justify-center">
        <Link href="/">
          <div className="cursor-pointer flex items-baseline gap-1">
            <span
              className="text-xs sm:text-sm lg:text-base tracking-widest font-normal text-ink uppercase"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              RAWSITE <span className="text-wine">& Co.</span>
            </span>
          </div>
        </Link>
      </div>

      {/* Nav Links - Show on desktop, centered */}
      {!isSmallScreen && (
        <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-4 lg:gap-6 items-center">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span className="text-xs tracking-widest uppercase text-ink-soft hover:text-wine transition-colors duration-200 font-normal whitespace-nowrap cursor-pointer">
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* CTA Button - Right side */}
      <div className="flex-1 flex justify-end">
        <Link href="/contact">
          <span className="text-xs tracking-widest uppercase font-medium px-3 sm:px-4 lg:px-6 py-2 border border-wine text-wine hover:bg-wine hover:text-cream transition-all duration-300 cursor-pointer inline-block">
            Let's Talk
          </span>
        </Link>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && isSmallScreen && (
        <div className="absolute top-full left-0 right-0 bg-cream/95 backdrop-blur-md border-b border-wine/10 p-4">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-xs tracking-widest uppercase text-ink-soft hover:text-wine transition-colors duration-200 font-normal cursor-pointer"
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
