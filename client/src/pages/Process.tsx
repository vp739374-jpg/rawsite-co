import Navigation from '@/components/Navigation';
import ProcessSection from '@/components/sections/ProcessSection';
import Footer from '@/components/Footer';

/**
 * Process Page
 * - Navigation bar at top
 * - Process/Workflow section
 * - Footer
 */

export default function Process() {
  return (
    <main className="w-full bg-background">
      <Navigation />
      <div className="pt-20 sm:pt-24">
        <ProcessSection />
      </div>
      <Footer />
    </main>
  );
}
