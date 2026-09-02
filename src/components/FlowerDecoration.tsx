import React, { useRef, useEffect } from 'react';

interface FlowerDecorationProps {
  className?: string;
  style?: React.CSSProperties;
}

export const FlowerDecoration: React.FC<FlowerDecorationProps> = ({
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    let isIntersecting = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isIntersecting = entry?.isIntersecting ?? false;
        if (isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '100px' }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`flower-decoration relative select-none pointer-events-none flex items-center justify-center ${className}`}
      style={style}
      aria-hidden="true"
    >
      {/* Atmospheric Violet Glow behind the Blooming Petals on the Right */}
      <div className="absolute left-[78%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] rounded-full bg-[#8B5CF6]/25 blur-[90px] -z-10 pointer-events-none animate-pulse duration-1000" />
      <div className="absolute left-[78%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-[24vw] h-[24vw] max-w-[340px] max-h-[340px] rounded-full bg-[#C084FC]/20 blur-[60px] -z-10 pointer-events-none" />

      {/* Screen blending makes the encoded black matte visually transparent. */}
      <div className="relative w-full h-full flex items-center justify-center overflow-visible">
        <video
          ref={videoRef}
          src="/flower-pingpong-1080p.mp4"
          preload="metadata"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-contain will-change-transform pointer-events-none select-none"
          style={{
            mixBlendMode: 'screen',
          }}
        />
      </div>
    </div>
  );
};
