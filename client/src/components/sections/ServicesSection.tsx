import { useScrollAnimation } from '@/hooks/useScrollAnimation';

/**
 * DESIGN: Services Section
 * - 4 service cards in a clean grid
 * - Minimal hairline borders
 * - Bold numbered labels (01, 02, 03, 04)
 * - Short descriptions
 * - Hover effect: card inverts to black with off-white text
 * - Asymmetric spacing for visual tension
 */

const services = [
  {
    number: '01',
    title: 'Web Design',
    description: 'Strategic visual design that communicates your brand message with clarity and impact.',
  },
  {
    number: '02',
    title: 'Development',
    description: 'Robust, scalable web applications built with modern technologies and best practices.',
  },
  {
    number: '03',
    title: 'Branding',
    description: 'Comprehensive brand identity systems that resonate with your target audience.',
  },
  {
    number: '04',
    title: 'SEO & Strategy',
    description: 'Data-driven optimization to ensure your website reaches the right people.',
  },
];

export default function ServicesSection() {
  const ref = useScrollAnimation();
  return (
    <section ref={ref} className="section bg-background">
      <div className="container">
        {/* Section Title */}
        <div className="mb-20 md:mb-32">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">Our Services</h2>
          <div className="divider-hairline mt-8" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group"
            >
              {/* Service Number */}
              <div className="text-6xl md:text-7xl font-bold mb-6 text-muted-foreground group-hover:text-background transition-colors duration-300">
                {service.number}
              </div>

              {/* Service Title */}
              <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-background transition-colors duration-300">
                {service.title}
              </h3>

              {/* Service Description */}
              <p className="text-base md:text-lg text-muted-foreground group-hover:text-background/80 transition-colors duration-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
