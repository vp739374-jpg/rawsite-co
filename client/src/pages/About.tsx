import Navigation from '@/components/Navigation';
import AboutSection from '@/components/sections/AboutSection';
import Footer from '@/components/Footer';

/**
 * About Page
 * - Navigation bar at top
 * - About/Philosophy section
 * - Location information: Vadodara, Gujarat
 * - Footer
 */

export default function About() {
  return (
    <main className="w-full bg-background">
      <Navigation />
      <div className="pt-20 sm:pt-24">
        <AboutSection />
      
      {/* Location Section */}
      <section className="section bg-background">
        <div className="container">
          <div className="max-w-2xl mx-auto border border-border p-12 md:p-16">
            <h3 
              className="text-3xl md:text-4xl font-normal mb-6"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Where We Are
            </h3>
            <p className="text-lg text-muted-foreground mb-4">
              We are based in Vadodara, Gujarat — a vibrant hub of creativity and innovation. From our studio here, we design and develop digital experiences for brands and creatives who demand excellence.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're local or across the globe, we're ready to bring your vision to life through thoughtful design and robust development.
            </p>
          </div>
        </div>
      </section>
      </div>

      <Footer />
    </main>
  );
}
