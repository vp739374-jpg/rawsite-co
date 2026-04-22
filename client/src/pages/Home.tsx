import { useEffect, useRef, useState } from 'react';
import HeroSection from '@/components/sections/HeroSection';
import MarqueeSection from '@/components/sections/MarqueeSection';
import ServicesSection from '@/components/sections/ServicesSection';
import AboutSection from '@/components/sections/AboutSection';
import ProcessSection from '@/components/sections/ProcessSection';
import InstagramSection from '@/components/sections/InstagramSection';
import CTASection from '@/components/sections/CTASection';
import Footer from '@/components/Footer';

/**
 * DESIGN SYSTEM: Editorial Brutalism with Luxury Restraint
 * - Monochromatic palette: Off-white (#F5F2EE) + Near-black (#1C1C1C)
 * - Typography-driven: Bebas Neue (display), DM Sans (body)
 * - Whitespace-focused: Generous spacing, asymmetric layouts
 * - Micro-interactions: Subtle, refined, editorial
 * - Single-page scroll experience with fade-in animations
 */

export default function Home() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Custom Cursor Dot */}
      <div
        ref={cursorRef}
        className="fixed w-2 h-2 bg-foreground rounded-full pointer-events-none opacity-50 hidden md:block"
        style={{
          transform: 'translate(-50%, -50%)',
          zIndex: 9999,
        }}
      />

      {/* Main Content */}
      <HeroSection />
      <MarqueeSection />
      <ServicesSection />
      <AboutSection />
      <ProcessSection />
      <InstagramSection />
      <CTASection />
      <Footer />
    </div>
  );
}
