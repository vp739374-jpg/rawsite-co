import { useEffect, useRef, useState } from 'react';

/**
 * DESIGN: Cinematic Hero Section with Looping Video Background
 * - Fullscreen hero with video background
 * - Custom fade-in/fade-out loop logic with requestAnimationFrame
 * - Gradient overlays for visual depth
 * - Typography: Instrument Serif (display), Inter (body)
 * - Color scheme: #FFFFFF background, #000000 text, #6F6F6F secondary
 * - Smooth animations with staggered delays
 */

export default function CinematicHeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOpacity, setVideoOpacity] = useState(1);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrameId: number;
    let fadeOutStartTime: number | null = null;
    let fadeInStartTime: number | null = null;
    const fadeDuration = 500; // 0.5s in milliseconds

    const handleVideoEnd = () => {
      setVideoOpacity(0);
      setTimeout(() => {
        video.currentTime = 0;
        video.play();
        setVideoOpacity(1);
      }, 100);
    };

    const monitorVideo = () => {
      if (!video) return;

      const currentTime = video.currentTime;
      const duration = video.duration;

      // Fade out logic: start fading out 0.5s before the end
      if (duration - currentTime < fadeDuration / 1000 && fadeOutStartTime === null) {
        fadeOutStartTime = performance.now();
        fadeInStartTime = null;
      }

      // Apply fade out
      if (fadeOutStartTime !== null) {
        const elapsed = performance.now() - fadeOutStartTime;
        const progress = Math.min(elapsed / fadeDuration, 1);
        setVideoOpacity(1 - progress);

        if (progress >= 1) {
          fadeOutStartTime = null;
        }
      }
      // Fade in logic: fade in at the start
      else if (currentTime < fadeDuration / 1000 && fadeInStartTime === null) {
        fadeInStartTime = performance.now();
      }

      // Apply fade in
      if (fadeInStartTime !== null) {
        const elapsed = performance.now() - fadeInStartTime;
        const progress = Math.min(elapsed / fadeDuration, 1);
        setVideoOpacity(progress);

        if (progress >= 1) {
          fadeInStartTime = null;
        }
      }

      animationFrameId = requestAnimationFrame(monitorVideo);
    };

    video.addEventListener('ended', handleVideoEnd);
    animationFrameId = requestAnimationFrame(monitorVideo);

    return () => {
      video.removeEventListener('ended', handleVideoEnd);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-white">
      {/* Video Background Layer */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute w-full h-full object-cover"
        style={{
          top: '300px',
          inset: 'auto 0 0 0',
          opacity: videoOpacity,
          transition: 'opacity 0.1s linear',
        }}
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
          type="video/mp4"
        />
      </video>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-5"
        style={{
          background: 'linear-gradient(to bottom, #FFFFFF via-transparent, #FFFFFF)',
        }}
      />

      {/* Navigation Bar */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto w-full">
        {/* Logo */}
        <div className="text-3xl tracking-tight font-normal" style={{ fontFamily: 'var(--font-display)', color: '#000000' }}>
          Aethera<sup style={{ fontSize: '0.6em' }}>®</sup>
        </div>

        {/* Menu Items */}
        <div className="flex items-center gap-8">
          <a
            href="#"
            className="text-sm transition-colors"
            style={{ fontFamily: 'var(--font-body)', color: '#000000' }}
          >
            Home
          </a>
          <a
            href="#"
            className="text-sm transition-colors hover:text-black"
            style={{ fontFamily: 'var(--font-body)', color: '#6F6F6F' }}
          >
            Studio
          </a>
          <a
            href="#"
            className="text-sm transition-colors hover:text-black"
            style={{ fontFamily: 'var(--font-body)', color: '#6F6F6F' }}
          >
            About
          </a>
          <a
            href="#"
            className="text-sm transition-colors hover:text-black"
            style={{ fontFamily: 'var(--font-body)', color: '#6F6F6F' }}
          >
            Journal
          </a>
          <a
            href="#"
            className="text-sm transition-colors hover:text-black"
            style={{ fontFamily: 'var(--font-body)', color: '#6F6F6F' }}
          >
            Reach Us
          </a>

          {/* CTA Button */}
          <button
            className="rounded-full px-6 py-2.5 text-sm font-medium transition-transform hover:scale-103"
            style={{
              fontFamily: 'var(--font-body)',
              backgroundColor: '#000000',
              color: '#FFFFFF',
            }}
          >
            Begin Journey
          </button>
        </div>
      </nav>

      {/* Hero Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 w-full"
        style={{ paddingTop: 'calc(8rem - 75px)', paddingBottom: '10rem' }}
      >
        {/* Headline */}
        <h1
          className="animate-fade-rise text-5xl sm:text-7xl md:text-8xl max-w-7xl font-normal"
          style={{
            fontFamily: 'var(--font-display)',
            lineHeight: '0.95',
            letterSpacing: '-2.46px',
            color: '#000000',
          }}
        >
          Beyond <span style={{ color: '#6F6F6F', fontStyle: 'italic' }}>silence</span>, we build the{' '}
          <span style={{ color: '#6F6F6F', fontStyle: 'italic' }}>eternal</span>.
        </h1>

        {/* Description */}
        <p
          className="animate-fade-rise-delay text-base sm:text-lg max-w-2xl mt-8 leading-relaxed"
          style={{
            fontFamily: 'var(--font-body)',
            color: '#6F6F6F',
          }}
        >
          Building platforms for brilliant minds, fearless makers, and thoughtful souls. Through the noise, we craft digital havens for deep work and pure flows.
        </p>

        {/* CTA Button */}
        <button
          className="animate-fade-rise-delay-2 rounded-full px-14 py-5 text-base font-medium transition-transform hover:scale-103 mt-12"
          style={{
            fontFamily: 'var(--font-body)',
            backgroundColor: '#000000',
            color: '#FFFFFF',
          }}
        >
          Begin Journey
        </button>
      </div>
    </section>
  );
}
