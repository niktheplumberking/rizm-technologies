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
  markers: [
    { location: [24.7136, 46.6753], size: 0.12 },
    { location: [21.4858, 39.1925], size: 0.07 },
    { location: [26.4207, 50.0888], size: 0.06 },
  ],
};

export const Globe: React.FC<GlobeProps> = ({ className, config = {} }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(2.15);
  const thetaRef = useRef(0.24);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = canvas.offsetWidth || 400;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onResize = () => {
      if (canvas) {
        width = canvas.offsetWidth;
      }
    };
    window.addEventListener("resize", onResize);
    onResize();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const initialOptions: COBEOptions = {
      ...RIZM_GLOBE_CONFIG,
      ...config,
      width: width * dpr || 800,
      height: width * dpr || 800,
      devicePixelRatio: dpr,
    };

    const globe = createGlobe(canvas, initialOptions);

    let animationFrameId: number;

    const renderLoop = () => {
      // Rotate slowly if not dragging and not reduced motion
      if (!pointerInteracting.current && !reducedMotion.matches) {
        phiRef.current += 0.002;
      }

      const currentDpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetWidth = (width || 400) * currentDpr;

      globe.update({
        phi: phiRef.current + pointerInteractionMovement.current,
        theta: thetaRef.current,
        width: targetWidth,
        height: targetWidth,
      });

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    const resizeObserver = new ResizeObserver(() => {
      onResize();
    });
    resizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", onResize);
      resizeObserver.disconnect();
      globe.destroy();
    };
  }, [config]);

  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className || ""}`}>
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
          pointerInteracting.current =
            e.clientX - pointerInteractionMovement.current * 300;
          if (canvasRef.current) {
            canvasRef.current.style.cursor = "grabbing";
          }
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) {
            canvasRef.current.style.cursor = "grab";
          }
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) {
            canvasRef.current.style.cursor = "grab";
          }
        }}
        onMouseMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta / 300;
          }
        }}
        onTouchMove={(e) => {
          if (pointerInteracting.current !== null && e.touches[0]) {
            const delta = e.touches[0].clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta / 300;
          }
        }}
        className="w-full h-full cursor-grab opacity-95 transition-opacity duration-700 select-none touch-none"
        style={{
          contain: "layout paint size",
          maxWidth: "100%",
          aspectRatio: "1",
        }}
      />
    </div>
  );
};
