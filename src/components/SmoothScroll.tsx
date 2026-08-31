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

      const handleScroll = () => {
        try {
          ScrollTrigger.update();
        } catch {
          // safe
        }
      };

      (window as unknown as { __lenis?: Lenis | null }).__lenis = lenis;

      lenis.on('scroll', handleScroll);

      const tickerUpdate = (time: number) => {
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

      return () => {
        gsap.ticker.remove(tickerUpdate);
        if (lenis) {
          try {
            lenis.off('scroll', handleScroll);
            lenis.destroy();
          } catch {
            // safe
          }
          (window as unknown as { __lenis?: Lenis | null }).__lenis = null;
          lenis = null;
        }
      };
    } catch (e) {
      console.warn('Smooth scroll initialization fallback:', e);
    }
  }, []);

  return <>{children}</>;
};


