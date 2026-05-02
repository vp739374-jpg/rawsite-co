import Navigation from '@/components/Navigation';
import ServicesSection from '@/components/sections/ServicesSection';
import Footer from '@/components/Footer';

/**
 * Studio Page
 * - Navigation bar at top
 * - Services section as main content
 * - Footer
 */

export default function Studio() {
  return (
    <main className="w-full bg-background">
      <Navigation />
      <div className="pt-20 sm:pt-24">
        <ServicesSection />
      </div>
      <Footer />
    </main>
  );
}
