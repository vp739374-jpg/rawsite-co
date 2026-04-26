/**
 * Animation Context - Manages global animation settings
 * - Respects prefers-reduced-motion for accessibility
 * - Centralizes animation speed/duration configuration
 * - Provides animation state to components
 */

import React, { createContext, useContext, useEffect, useState } from 'react';

interface AnimationContextType {
  reduceMotion: boolean;
  animationSpeed: 'slow' | 'normal' | 'fast';
  isAnimationEnabled: boolean;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

export const AnimationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState<'slow' | 'normal' | 'fast'>('normal');
  const [isAnimationEnabled, setIsAnimationEnabled] = useState(true);

  // Check for prefers-reduced-motion on mount
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleChange = (e: MediaQueryListEvent) => {
      setReduceMotion(e.matches);
      // Disable all animations if user prefers reduced motion
      setIsAnimationEnabled(!e.matches);
    };

    // Set initial state
    setReduceMotion(mediaQuery.matches);
    setIsAnimationEnabled(!mediaQuery.matches);

    // Listen for changes
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <AnimationContext.Provider
      value={{
        reduceMotion,
        animationSpeed,
        isAnimationEnabled,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
};

/**
 * Hook to access animation context
 * @returns Animation context state
 * @throws Error if used outside AnimationProvider
 */
export const useAnimation = (): AnimationContextType => {
  const context = useContext(AnimationContext);
  if (context === undefined) {
    throw new Error('useAnimation must be used within AnimationProvider');
  }
  return context;
};

export default AnimationContext;
