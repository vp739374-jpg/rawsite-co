import { useEffect, useRef } from 'react';

/**
 * DESIGN: Scroll Animation Hook
 * - Triggers fade-in animations when elements enter viewport
 * - Smooth, refined, editorial aesthetic
 * - Easing: ease-out for natural deceleration
 * - Duration: 600ms for deliberate, intentional feel
 */

export function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return ref;
}
