import React, { useEffect, useRef } from "react";
import createGlobe, { COBEOptions } from "cobe";

export interface GlobeProps {
  className?: string;
  config?: Partial<COBEOptions>;
}

const RIZM_GLOBE_CONFIG: Omit<COBEOptions, "width" | "height"> = {
  devicePixelRatio: 2,
  phi: 2.15,
  theta: 0.24,
  dark: 1,
  diffuse: 1.1,
  mapSamples: 22000,
  mapBrightness: 4.5,
  baseColor: [0.035, 0.04, 0.09],
  markerColor: [139 / 255, 92 / 255, 246 / 255],
  glowColor: [0.19, 0.1, 0.38],
  markers: [],
};

export const Globe: React.FC<GlobeProps> = ({ className, config = {} }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(2.15);
  const thetaRef = useRef(0.24);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let isMobile = window.matchMedia('(max-width: 767px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = canvas.offsetWidth || 400;

    const getOptions = (): COBEOptions => {
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      const mobileConfig = isMobile
        ? {
            devicePixelRatio: 1,
            mapSamples: 6000,
            diffuse: 0.8,
            mapBrightness: 3.5,
          }
        : {
            devicePixelRatio: dpr,
            mapSamples: 22000,
            diffuse: 1.1,
            mapBrightness: 4.5,
          };

      return {
        ...RIZM_GLOBE_CONFIG,
        ...mobileConfig,
        ...config,
        width: (width || 400) * (isMobile ? 1 : dpr),
        height: (width || 400) * (isMobile ? 1 : dpr),
      };
    };

    let globe = createGlobe(canvas, getOptions());

    let animationFrameId: number | null = null;
    let isIntersecting = false;

    const renderOnce = () => {
      if (!globe) return;
      const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      const targetWidth = (width || 400) * (isMobile ? 1 : dpr);
      globe.update({
        phi: phiRef.current + pointerInteractionMovement.current,
        theta: thetaRef.current,
        width: targetWidth,
        height: targetWidth,
      });
    };

    const startAnimationLoop = () => {
      if (animationFrameId !== null) return;
      if (isMobile || reducedMotion.matches) {
        renderOnce();
        return;
      }

      const loop = () => {
        if (!isIntersecting) {
          animationFrameId = null;
          return;
        }

        if (!pointerInteracting.current && !reducedMotion.matches) {
          phiRef.current += 0.002;
        }

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetWidth = (width || 400) * dpr;

        globe.update({
          phi: phiRef.current + pointerInteractionMovement.current,
          theta: thetaRef.current,
          width: targetWidth,
          height: targetWidth,
        });

        animationFrameId = requestAnimationFrame(loop);
      };

      animationFrameId = requestAnimationFrame(loop);
    };

    const stopAnimationLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    // IntersectionObserver to only render/animate when in or near viewport
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isIntersecting = entry?.isIntersecting ?? false;
        if (isIntersecting) {
          if (isMobile) {
            renderOnce();
          } else {
            startAnimationLoop();
          }
        } else {
          stopAnimationLoop();
        }
      },
      { rootMargin: '150px' }
    );
    intersectionObserver.observe(container);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.offsetWidth;
      isMobile = window.matchMedia('(max-width: 767px)').matches;
      if (isMobile) {
        stopAnimationLoop();
        renderOnce();
      } else if (isIntersecting) {
        startAnimationLoop();
      }
    };

    window.addEventListener('resize', onResize);

    const resizeObserver = new ResizeObserver(() => {
      onResize();
    });
    resizeObserver.observe(canvas);

    return () => {
      stopAnimationLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      globe.destroy();
    };
  }, [config]);

  const isMobileInteraction = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 mx-auto aspect-square h-full w-full max-w-none flex items-center justify-center ${className || ''}`}
    >
      {/* Soft atmospheric violet halo behind the globe */}
      <div
        className="absolute w-[80%] h-[80%] rounded-full bg-[#8B5CF6]/15 blur-[80px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute w-[60%] h-[60%] rounded-full bg-[#A78BFA]/10 blur-[50px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          if (isMobileInteraction) return;
          pointerInteracting.current =
            e.clientX - pointerInteractionMovement.current * 300;
          if (canvasRef.current) {
            canvasRef.current.style.cursor = 'grabbing';
          }
        }}
        onPointerUp={() => {
          if (isMobileInteraction) return;
          pointerInteracting.current = null;
          if (canvasRef.current) {
            canvasRef.current.style.cursor = 'grab';
          }
        }}
        onPointerOut={() => {
          if (isMobileInteraction) return;
          pointerInteracting.current = null;
          if (canvasRef.current) {
            canvasRef.current.style.cursor = 'grab';
          }
        }}
        onMouseMove={(e) => {
          if (isMobileInteraction) return;
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta / 300;
          }
        }}
        className="w-full h-full cursor-grab opacity-95 transition-opacity duration-700 select-none touch-none"
        style={{
          contain: 'layout paint size',
          maxWidth: '100%',
          aspectRatio: '1',
        }}
      />
    </div>
  );
};
