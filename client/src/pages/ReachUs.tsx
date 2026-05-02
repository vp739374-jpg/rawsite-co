import Navigation from '@/components/Navigation';
import CTASection from '@/components/sections/CTASection';
import InstagramSection from '@/components/sections/InstagramSection';
import Footer from '@/components/Footer';

/**
 * Contact Page
 * - Navigation bar at top
 * - Contact form section (CTASection)
 * - Instagram promotion section
 * - Footer
 */

export default function ReachUs() {
  return (
    <main className="w-full bg-background">
      <Navigation />
      <div className="pt-20 sm:pt-24">
        <CTASection />
        <InstagramSection />
      </div>
      <Footer />
    </main>
  );
}
