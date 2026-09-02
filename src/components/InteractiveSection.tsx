import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { StatsTicker } from './StatsTicker';
import { WindowSelector } from './WindowSelector';
import { FlowerDecoration } from './FlowerDecoration';
import { ScrollCubeReveal } from './ScrollCubeReveal';
import { LanguageType } from './Navbar';

interface InteractiveSectionProps {
  lang?: LanguageType;
}

export const InteractiveSection: React.FC<InteractiveSectionProps> = ({
  lang = 'en',
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0,
        },
      });

      // Layer 1: Background video parallax drift
      tl.to(
        section.querySelectorAll('[data-parallax-layer="bg-video"]'),
        { yPercent: 14, ease: 'none' },
        0
      )
        // Layer 2: Ambient glow
        .to(
          section.querySelectorAll('[data-parallax-layer="glow"]'),
          { yPercent: 30, ease: 'none' },
          0
        )
        // Layer 3: Stats Ticker Cards
        .to(
          section.querySelectorAll('[data-parallax-layer="stats"]'),
          { yPercent: -4, ease: 'none' },
          0
        )
        // Layer 4: Flower Decoration subtle float (no rotation)
        .to(
          section.querySelectorAll('[data-parallax-layer="flower"]'),
          { yPercent: 8, ease: 'none' },
          0
        )
        // Layer 5: macOS Window Selector
        .to(
          section.querySelectorAll('[data-parallax-layer="window"]'),
          { yPercent: 6, ease: 'none' },
          0
        );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '100px' }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="interactive-stats-window-section"
      className="performance-section relative w-full overflow-visible bg-transparent pt-20 sm:pt-32 md:pt-40 pb-20 sm:pb-32 z-10"
    >
      {/* Background Video Layer smoothly blending with Hero above and ConnectedPortfolioScene below */}
      <div className="absolute -top-64 inset-x-0 h-[calc(100%+16rem)] overflow-hidden pointer-events-none -z-10">
        <div data-parallax-layer="bg-video" className="w-full h-full will-change-transform">
          <video
            ref={videoRef}
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_153345_acffa73b-9016-418d-904c-3906a849c108.mp4"
            preload="metadata"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-50 scale-105"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 120px, rgba(0,0,0,0.85) 240px, black 340px, black calc(100% - 280px), rgba(0,0,0,0.85) calc(100% - 160px), rgba(0,0,0,0.3) calc(100% - 80px), transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 120px, rgba(0,0,0,0.85) 240px, black 340px, black calc(100% - 280px), rgba(0,0,0,0.85) calc(100% - 160px), rgba(0,0,0,0.3) calc(100% - 80px), transparent 100%)',
            }}
          />
        </div>

        {/* Seamless Soft Near-Black Crossfade Buffer at Bottom Edge (200-300px transition) */}
        <div className="absolute inset-x-0 bottom-0 h-56 sm:h-72 md:h-80 bg-gradient-to-b from-transparent via-[#07080f]/80 to-[#07080f] pointer-events-none" />

        {/* Ambient Purple Atmosphere Glow */}
        <div
          data-parallax-layer="glow"
          className="w-[900px] max-w-[90vw] h-[450px] opacity-25 bg-[#8B5CF6] blur-[170px] absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Content Container with extended gap between Number Ticker and Window Selector */}
      <div className="relative z-20 w-full flex flex-col gap-20 sm:gap-32 md:gap-40 lg:gap-48">
        {/* 1. 3D Coverflow Number Ticker Cards (All 4 cards panoramic view) */}
        <div data-parallax-layer="stats" className="w-full">
          <StatsTicker lang={lang} />
        </div>

        {/* 2. macOS Window Selector with Organic Flower blooming on right and 3D Cube + RIZM on the Left */}
        <div className="w-full relative">
          {/* Full-viewport-width Flower Overlay Layer spanning left edge to right edge without distortion */}
          <div
            data-parallax-layer="flower"
            className="absolute inset-x-0 w-full aspect-[16/9] -top-28 sm:-top-36 md:-top-48 lg:-top-60 xl:-top-72 pointer-events-none select-none z-10 overflow-visible"
          >
            <FlowerDecoration className="w-full h-full" />
          </div>

          {/* Left-side Scroll-Driven 3D Cube + Emerging RIZM Animation (Strictly locked to left half ending at center vertical line in both EN and AR) */}
          <div
            dir="ltr"
            className="brand-lock-ltr absolute inset-x-0 top-16 sm:top-20 md:-top-8 lg:-top-16 xl:-top-20 w-full pointer-events-none z-20 flex items-center justify-start overflow-visible"
          >
            <ScrollCubeReveal lang={lang} />
          </div>

          <div data-parallax-layer="window" className="w-full relative z-30">
            <WindowSelector lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
};

