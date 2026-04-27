/**
 * DESIGN: Contact/Instagram Section
 * - Clean, minimalist design
 * - Direct link to Instagram
 * - Typography: Instrument Serif (display), Inter (body)
 * - Monochromatic palette
 */

export default function ContactSection() {
  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center bg-white py-20"
      id="contact-section"
    >
      <div className="max-w-2xl mx-auto text-center px-6">
        {/* Heading */}
        <h2
          className="text-5xl sm:text-6xl md:text-7xl mb-8"
          style={{
            fontFamily: 'var(--font-display)',
            color: '#000000',
            lineHeight: '1.2',
            letterSpacing: '-1.5px',
          }}
        >
          Let's Connect
        </h2>

        {/* Description */}
        <p
          className="text-lg sm:text-xl mb-12 leading-relaxed"
          style={{
            fontFamily: 'var(--font-body)',
            color: '#6F6F6F',
          }}
        >
          Follow our journey and see what we're creating. We share insights, inspiration, and the work we're proud of.
        </p>

        {/* Instagram Link */}
        <a
          href="https://www.instagram.com/rawsite.co?igsh=MTkwNXQwbTQ0NWFpbg=="
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full px-14 py-5 text-base font-medium transition-all hover:scale-105"
          style={{
            fontFamily: 'var(--font-body)',
            backgroundColor: '#000000',
            color: '#FFFFFF',
          }}
        >
          Follow on Instagram
        </a>

        {/* Additional Info */}
        <div className="mt-20 pt-12 border-t border-gray-200">
          <p
            className="text-sm"
            style={{
              fontFamily: 'var(--font-body)',
              color: '#6F6F6F',
            }}
          >
            © 2026 Rawsite & Co. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
