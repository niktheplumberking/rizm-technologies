import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageType } from './Navbar';
import { Rizm3DCube } from './Rizm3DCube';

interface HeroContentProps {
  onContactClick?: () => void;
  lang?: LanguageType;
}

export const HeroContent: React.FC<HeroContentProps> = ({
  onContactClick,
  lang = 'en',
}) => {
  const isArabic = lang === 'ar';
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggerElement = heroRef.current;
    if (!triggerElement) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: 'top top',
          end: 'bottom top',
          scrub: 0,
        },
      });

      // Layer 1: Background glow - moves fastest (yPercent: 45)
      // Layer 2: Main headline & copy - moves moderately (yPercent: 20)
      // Layer 3: CTA Button - moves gently (yPercent: 10)
      // Layer 4: Ambient cube aura - moves at depth (yPercent: 30)
      tl.to(
        triggerElement.querySelectorAll('[data-parallax-layer="glow"]'),
        { yPercent: 45, ease: 'none' },
        0
      )
        .to(
          triggerElement.querySelectorAll('[data-parallax-layer="text"]'),
          { yPercent: 20, ease: 'none' },
          0
        )
        .to(
          triggerElement.querySelectorAll('[data-parallax-layer="cta"]'),
          { yPercent: 10, ease: 'none' },
          0
        )
        .to(
          triggerElement.querySelectorAll('[data-parallax-layer="aura"]'),
          { yPercent: 30, ease: 'none' },
          0
        );
    }, heroRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={heroRef}
      id="hero-container"
      className="relative flex-1 flex items-center justify-center px-4 sm:px-8 lg:px-12 py-6 sm:py-10 z-10 w-full max-w-7xl mx-auto"
    >
      {/* Background shadow glow centered behind hero layout */}
      <div
        data-parallax-layer="glow"
        className="w-[1050px] max-w-[95vw] h-[520px] opacity-75 bg-[#0B1026] blur-[100px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Two-column Hero Layout: Left (Title/Sub/CTA) | Right (3D Black Rubik's Cube with Violet Angle) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
        {/* Left Column: Text & Action Content - Right-aligned on Arabic desktop, left-aligned on English desktop, centered on mobile */}
        <div
          className={`lg:col-span-7 flex flex-col items-center text-center pt-6 pb-2 sm:pt-0 sm:pb-0 my-auto ${
            isArabic ? 'lg:items-start lg:text-right' : 'lg:items-start lg:text-left'
          }`}
        >
          {/* Main Headline & Subtitle */}
          <div
            data-parallax-layer="text"
            className={`w-full flex flex-col items-center text-center ${
              isArabic ? 'lg:items-start lg:text-right' : 'lg:items-start lg:text-left'
            }`}
          >
            <h1
              id="hero-headline"
              className={`font-bold leading-[1.06] tracking-[-0.035em] text-[#F5F3EE] select-none text-[30px] min-[380px]:text-[36px] sm:text-[56px] md:text-[68px] lg:text-[72px] xl:text-[84px] max-w-2xl text-center mx-auto ${
                isArabic
                  ? 'lg:text-right lg:mr-0 lg:ml-auto'
                  : 'lg:text-left lg:ml-0 lg:mr-auto'
              }`}
              style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
            >
              {isArabic ? (
                <>
                  شريككم في <br />
                  التحول{' '}
                  <span className="text-[#8B5CF6] inline-block font-bold">
                    الرقمي
                  </span>
                </>
              ) : (
                <>
                  Your digital transformation{' '}
                  <span className="text-[#8B5CF6] inline-block font-bold">
                    partner
                  </span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p
              id="hero-subtitle"
              className={`text-[#F5F3EE]/80 text-base sm:text-lg md:text-xl leading-relaxed sm:leading-8 max-w-xl mt-5 sm:mt-6 font-normal text-center mx-auto ${
                isArabic
                  ? 'lg:text-right lg:mr-0 lg:ml-auto'
                  : 'lg:text-left lg:ml-0 lg:mr-auto'
              }`}
              style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
            >
              {isArabic
                ? 'المنصة المتكاملة لحلول الأعمال السعودية لتكاملات تقنية ذكية، فعالة من حيث التكلفة، ودافعة للإيرادات.'
                : 'The all in one Saudi businesses solutions platform for smart, cost effective, revenue driving technology integrations.'}
            </p>
          </div>

          {/* CTA Button */}
          <div
            data-parallax-layer="cta"
            className="flex items-center justify-center lg:justify-start gap-4 mt-7 sm:mt-9 w-full"
          >
            <button
              id="hero-cta-btn"
              type="button"
              onClick={onContactClick}
              className="btn-rizm-primary text-sm sm:text-base font-medium px-8 py-4 flex items-center justify-center gap-2 group cursor-pointer shadow-xl"
            >
              <span className="tracking-normal">
                {isArabic ? 'احجز استشارة' : 'Schedule a Consult'}
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: 3D Rubik's Cube with Violet Corner & Glass Physics */}
        <div
          id="hero-cube-anchor"
          className="lg:col-span-5 flex items-center justify-center w-full min-h-[360px] sm:min-h-[440px] relative select-none"
        >
          {/* Subtle ambient positioning wireframe matrix aura */}
          <div
            data-parallax-layer="aura"
            className="w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full bg-[#8B5CF6]/5 blur-3xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          />
          <Rizm3DCube />
        </div>
      </div>
    </div>
  );
};


