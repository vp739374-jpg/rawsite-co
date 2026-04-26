import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { motion } from 'framer-motion';
import { useAnimation } from '@/contexts/AnimationContext';
import { staggerContainerVariants, fadeInUpVariants } from '@/lib/animations';

/**
 * DESIGN: Selected Works / Portfolio Section
 * - 2-3 large project tiles in staggered/offset grid
 * - Dark-tinted image or black rectangle placeholder
 * - Project name and hover reveal effect
 * - Asymmetric layout for visual interest
 * - Premium motion: staggered card entry animations
 */

const projects = [
  {
    id: 1,
    name: 'Luxe Retail Platform',
    category: 'E-commerce Design',
    offset: 'md:mt-0',
  },
  {
    id: 2,
    name: 'Tech Startup Rebrand',
    category: 'Brand Identity',
    offset: 'md:mt-20',
  },
  {
    id: 3,
    name: 'Digital Magazine',
    category: 'Web Development',
    offset: 'md:mt-0',
  },
];

export default function PortfolioSection() {
  const ref = useScrollAnimation();
  const { isAnimationEnabled } = useAnimation();

  return (
    <section ref={ref} className="section bg-background">
      <div className="container">
        {/* Section Title - Animated */}
        <motion.div
          className="mb-20 md:mb-32"
          initial={isAnimationEnabled ? 'hidden' : 'visible'}
          whileInView="visible"
          variants={fadeInUpVariants}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">Selected Works</h2>
          <div className="divider-hairline mt-8" />
        </motion.div>

        {/* Portfolio Grid - Staggered Layout */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
          initial={isAnimationEnabled ? 'hidden' : 'visible'}
          whileInView="visible"
          variants={staggerContainerVariants}
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className={`group cursor-pointer ${project.offset}`}
              variants={fadeInUpVariants}
            >
              {/* Project Tile */}
              <motion.div
                className="relative overflow-hidden bg-foreground/10 aspect-square md:aspect-video mb-6 transition-all duration-300 group-hover:bg-foreground/20"
                whileHover={{ scale: 1.02 }}
                transition={{
                  type: 'tween',
                  ease: [0.43, 0.13, 0.23, 0.96],
                  duration: 0.3,
                }}
              >
                {/* Placeholder with hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-foreground/5 to-foreground/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-foreground/50 text-sm font-semibold">View Project</span>
                </div>
              </motion.div>

              {/* Project Info */}
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:underline transition-all duration-300">
                  {project.name}
                </h3>
                <p className="text-base md:text-lg text-muted-foreground">
                  {project.category}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
