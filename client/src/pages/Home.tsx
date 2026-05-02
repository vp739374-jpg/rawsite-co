import { useEffect } from 'react';
import HeroSection from '@/components/sections/HeroSection';
import MarqueeSection from '@/components/sections/MarqueeSection';
import Footer from '@/components/Footer';

/**
 * Home Page
 * - Hero section with video background
 * - Marquee ticker with services
 * - Navigation to other pages via nav links
 */

export default function Home() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Main Content */}
      <HeroSection />
      <MarqueeSection />
      <Footer />
    </div>
  );
}
