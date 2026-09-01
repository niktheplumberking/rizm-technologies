import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProps {
  children: React.ReactNode;
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
  useEffect(() => {
    let lenis: Lenis | null = null;
    let tickerUpdate: ((time: number) => void) | null = null;
    let handleScroll: (() => void) | null = null;

    const setupLenis = () => {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. Disable custom smooth scroll on mobile (<768px) and when reduced motion is preferred
      if (isMobile || reduceMotion) {
        if (lenis) {
          try {
            if (handleScroll) lenis.off('scroll', handleScroll);
            lenis.destroy();
          } catch {
            // safe
          }
          (window as unknown as { __lenis?: Lenis | null }).__lenis = null;
          lenis = null;
        }
        if (tickerUpdate) {
          gsap.ticker.remove(tickerUpdate);
          tickerUpdate = null;
        }
        return;
      }

      if (lenis) return; // already active

      try {
        lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1.0,
          touchMultiplier: 1.5,
        });

        handleScroll = () => {
          try {
            ScrollTrigger.update();
          } catch {
            // safe
          }
        };

        (window as unknown as { __lenis?: Lenis | null }).__lenis = lenis;
        lenis.on('scroll', handleScroll);

        tickerUpdate = (time: number) => {
          if (lenis) {
            try {
              lenis.raf(time * 1000);
            } catch {
              // safe
            }
          }
        };

        gsap.ticker.add(tickerUpdate);
        gsap.ticker.lagSmoothing(0);
      } catch (e) {
        console.warn('Smooth scroll initialization fallback:', e);
      }
    };

    setupLenis();

    const handleResizeOrMedia = () => {
      setupLenis();
    };

    window.addEventListener('resize', handleResizeOrMedia);

    return () => {
      window.removeEventListener('resize', handleResizeOrMedia);
      if (tickerUpdate) {
        gsap.ticker.remove(tickerUpdate);
      }
      if (lenis) {
        try {
          if (handleScroll) lenis.off('scroll', handleScroll);
          lenis.destroy();
        } catch {
          // safe
        }
        (window as unknown as { __lenis?: Lenis | null }).__lenis = null;
        lenis = null;
      }
    };
  }, []);

  return <>{children}</>;
};


