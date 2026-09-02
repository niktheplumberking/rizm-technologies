import React, { Suspense, lazy, useState, useEffect, useRef } from 'react';

const Spline = lazy(() => import('@splinetool/react-spline'));

export const FooterSplineBackground: React.FC = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isNearFooter, setIsNearFooter] = useState(false);
  const backgroundRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      const mobileQuery = window.matchMedia('(max-width: 767px)');
      setPrefersReducedMotion(mediaQuery.matches);
      setIsMobile(mobileQuery.matches);

      const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      const mobileHandler = (e: MediaQueryListEvent) => setIsMobile(e.matches);

      mediaQuery.addEventListener('change', handler);
      mobileQuery.addEventListener('change', mobileHandler);

      return () => {
        mediaQuery.removeEventListener('change', handler);
        mobileQuery.removeEventListener('change', mobileHandler);
      };
    }
  }, []);

  useEffect(() => {
    const element = backgroundRef.current;
    if (!element || !isMobile) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsNearFooter(entry?.isIntersecting ?? false),
      { rootMargin: '520px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isMobile]);

  const shouldRenderScene = !isMobile || isNearFooter;

  return (
    <div ref={backgroundRef} className={`absolute inset-0 z-0 overflow-hidden ${isMobile ? 'footer-spline-mobile' : ''}`}>
      {!isMounted || prefersReducedMotion || !shouldRenderScene ? (
        <div className="absolute inset-0 bg-[#0B1026]" />
      ) : (
        <Suspense fallback={<div className="absolute inset-0 bg-[#0B1026]" />}>
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              filter: 'hue-rotate(145deg) saturate(1.35) brightness(0.82) contrast(1.08)',
            }}
          >
            <Spline
              scene="https://prod.spline.design/Slk6b8kz3LRlKiyk/scene.splinecode"
              className="h-full w-full"
            />
          </div>
        </Suspense>
      )}
    </div>
  );
};
