import CinematicHeroSection from '@/components/sections/CinematicHeroSection';
import ContactSection from '@/components/sections/ContactSection';

/**
 * DESIGN: Rawsite.co - Cinematic Single Page Hero
 * - Fullscreen cinematic hero with video background
 * - Looping video with smooth fade transitions
 * - Premium typography: Instrument Serif + Inter
 * - Monochromatic palette: White, Black, Gray
 * - Smooth animations with staggered delays
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">
      <CinematicHeroSection />
      <ContactSection />
    </div>
  );
}
