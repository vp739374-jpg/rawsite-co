import { useScrollAnimation } from '@/hooks/useScrollAnimation';

/**
 * DESIGN: About / Philosophy Section
 * - Split layout: Left (large bold statement), Right (paragraphs)
 * - Asymmetric layout for visual tension
 * - "Raw. Refined. Results." as the main statement
 * - 2-3 short paragraphs about the studio's approach
 */

export default function AboutSection() {
  const ref = useScrollAnimation();
  return (
    <section ref={ref} className="section bg-background">
      <div className="container">
        <div className="divider-hairline mb-20 md:mb-32" />

        {/* Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          {/* Left: Large Bold Statement */}
          <div className="md:sticky md:top-20">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Raw.<br />
              Refined.<br />
              Results.
            </h2>
          </div>

          {/* Right: Paragraphs */}
          <div className="space-y-8">
            <p className="text-lg md:text-xl leading-relaxed">
              We believe in the power of simplicity. Every design decision, every line of code, every strategic choice serves a purpose. We strip away the unnecessary and focus on what matters: creating digital experiences that drive real business results.
            </p>

            <p className="text-lg md:text-xl leading-relaxed">
              Our approach combines strategic thinking with meticulous execution. We understand that great design isn't about aesthetics alone—it's about solving problems, communicating clearly, and building trust with your audience.
            </p>

            <p className="text-lg md:text-xl leading-relaxed">
              From concept to launch, we're committed to excellence. We collaborate closely with our clients, ask the right questions, and deliver work that exceeds expectations. This is how we build lasting partnerships.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
