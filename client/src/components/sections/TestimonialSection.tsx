import { useScrollAnimation } from '@/hooks/useScrollAnimation';

/**
 * DESIGN: Testimonials Section
 * - Single large pull-quote style, centered
 * - Italic font
 * - Thin horizontal rule above and below
 * - Editorial, refined aesthetic
 */

export default function TestimonialSection() {
  const ref = useScrollAnimation();
  return (
    <section ref={ref} className="section bg-background">
      <div className="container">
        {/* Top Divider */}
        <div className="divider-hairline mb-20 md:mb-32" />

        {/* Testimonial Container */}
        <div className="max-w-3xl mx-auto text-center">
          {/* Quote */}
          <blockquote className="text-3xl md:text-5xl font-light italic leading-relaxed mb-12 text-foreground">
            "Rawsite & Co. transformed our digital presence. Their strategic approach and meticulous execution delivered results that exceeded our expectations. They're not just designers—they're true partners in our success."
          </blockquote>

          {/* Attribution */}
          <div className="space-y-2">
            <p className="text-lg md:text-xl font-semibold">Sarah Mitchell</p>
            <p className="text-base md:text-lg text-muted-foreground">Founder & CEO, Luxe Retail Co.</p>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="divider-hairline mt-20 md:mt-32" />
      </div>
    </section>
  );
}
