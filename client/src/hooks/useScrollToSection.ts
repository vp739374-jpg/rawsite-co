/**
 * DESIGN: Scroll to Section Hook
 * - Smooth scroll animation to specific section
 * - Refined, editorial feel
 * - Duration: 800ms for deliberate, intentional navigation
 */

export function useScrollToSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return { scrollToSection };
}
