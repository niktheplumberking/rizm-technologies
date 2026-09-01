"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { FooterSplineBackground } from "./FooterSplineBackground";

// Register ScrollTrigger safely for React
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// 1. THEME-ADAPTIVE INLINE STYLES (Styled for Rizm Dark/Purple Theme)
// -------------------------------------------------------------------------
const STYLES = `
.cinematic-footer-wrapper {
  font-family: 'Geist', 'Plus Jakarta Sans', -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  
  --pill-bg-1: rgba(255, 255, 255, 0.05);
  --pill-bg-2: rgba(255, 255, 255, 0.02);
  --pill-shadow: rgba(0, 0, 0, 0.6);
  --pill-highlight: rgba(255, 255, 255, 0.15);
  --pill-inset-shadow: rgba(0, 0, 0, 0.8);
  --pill-border: rgba(255, 255, 255, 0.12);
  
  --pill-bg-1-hover: rgba(139, 92, 246, 0.15);
  --pill-bg-2-hover: rgba(139, 92, 246, 0.05);
  --pill-border-hover: rgba(139, 92, 246, 0.4);
  --pill-shadow-hover: rgba(139, 92, 246, 0.3);
  --pill-highlight-hover: rgba(255, 255, 255, 0.25);
}

@keyframes footer-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
  100% { transform: translate(-50%, -50%) scale(1.15); opacity: 0.85; }
}

@keyframes footer-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes footer-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px rgba(139, 92, 246, 0.5)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px rgba(139, 92, 246, 0.8)); }
  30% { transform: scale(1); }
}

.animate-footer-breathe {
  animation: footer-breathe 8s ease-in-out infinite alternate;
}

.animate-footer-scroll-marquee {
  animation: footer-scroll-marquee 35s linear infinite;
}

.animate-footer-heartbeat {
  animation: footer-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

/* Dark Mesh Grid Background */
.footer-bg-grid {
  background-size: 60px 60px;
  background-image: 
    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 30%, black 70%, transparent);
}

/* Rizm Aurora Purple Glow */
.footer-aurora {
  background: radial-gradient(
    circle at 50% 50%, 
    rgba(139, 92, 246, 0.25) 0%, 
    rgba(167, 139, 250, 0.12) 40%, 
    transparent 70%
  );
}

/* Glass Pill Theming */
.footer-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow: 
      0 10px 30px -10px var(--pill-shadow), 
      inset 0 1px 1px var(--pill-highlight), 
      inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.footer-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow: 
      0 20px 40px -10px var(--pill-shadow-hover), 
      inset 0 1px 1px var(--pill-highlight-hover);
  color: #F5F3EE;
}

/* Giant Background Text Masking */
.footer-giant-bg-text {
  font-size: 26vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.14);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.08) 55%, transparent 90%);
  -webkit-background-clip: text;
  background-clip: text;
}

/* Metallic Text Glow */
.footer-text-glow {
  background: linear-gradient(180deg, #F5F3EE 0%, rgba(245, 243, 238, 0.5) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 30px rgba(139, 92, 246, 0.35));
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE (Zero Dependency)
// -------------------------------------------------------------------------
export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & 
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      if (isMobile) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.4,
            y: y * 0.4,
            rotationX: -y * 0.15,
            rotationY: x * 0.15,
            scale: 1.05,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove as any);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove as any);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    }, []);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as any).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) (forwardedRef as any).current = node;
        }}
        className={cn("cursor-pointer select-none", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// 3. MAIN COMPONENT
// -------------------------------------------------------------------------
interface CinematicFooterProps {
  onNavigate?: (page: 'home' | 'rizm-studio' | 'contact') => void;
  lang?: 'en' | 'ar';
}

const MarqueeItem = ({ isAr }: { isAr?: boolean }) => (
  <div className="flex items-center space-x-12 px-6">
    <span>{isAr ? 'هندسة سحابية متطورة' : 'Autonomous Scalability'}</span> <span className="text-[#8B5CF6]">✦</span>
    <span>{isAr ? 'أنظمة الفوترة الإلكترونية' : 'ZATCA Phase 2 Cleared'}</span> <span className="text-white/40">✦</span>
    <span>{isAr ? 'ذكاء اصطناعي سيادي' : 'Enterprise AI Microservices'}</span> <span className="text-[#8B5CF6]">✦</span>
    <span>{isAr ? 'زمن وصول فائق السرعة' : 'Ultra-Low Latency'}</span> <span className="text-white/40">✦</span>
    <span>{isAr ? 'حماية وأمان مطلق' : 'Zero-Trust Architecture'}</span> <span className="text-[#8B5CF6]">✦</span>
  </div>
);

export function CinematicFooter({ onNavigate, lang = 'en' }: CinematicFooterProps) {
  const isAr = lang === 'ar';
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      // Background Parallax
      gsap.fromTo(
        giantTextRef.current,
        { y: "10vh", scale: 0.8, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );

      // Staggered Content Reveal
      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 40%",
            end: "bottom bottom",
            scrub: 1,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      
      <div
        ref={wrapperRef}
        id="cinematic-footer-wrapper"
        className="relative h-screen w-full"
        style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
      >
        <footer
          id="cinematic-footer"
          className="performance-section fixed bottom-0 left-0 h-screen w-full flex flex-col justify-between overflow-hidden bg-[#07080f] text-[#F5F3EE] cinematic-footer-wrapper z-0"
        >
          {/* Interactive Spline 3D Cubicles Background (Filtered to Violet RIZM theme) */}
          <FooterSplineBackground />

          {/* RIZM Deep-Indigo and Violet Radial Atmosphere Overlays */}
          <div className="absolute inset-0 z-[1] bg-[#0B1026]/35 pointer-events-none" />
          <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.16),transparent_58%)] pointer-events-none" />

          {/* Ambient Light & Grid Background */}
          <div className="footer-aurora absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 animate-footer-breathe rounded-[50%] blur-[100px] pointer-events-none z-[1]" />
          <div className="footer-bg-grid absolute inset-0 z-[1] pointer-events-none" />

          {/* Giant background text (brought up slightly for enhanced visibility) */}
          <div
            ref={giantTextRef}
            className="brand-lock-ltr footer-giant-bg-text absolute bottom-2 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap z-[2] pointer-events-none select-none tracking-tighter"
          >
            RIZM
          </div>

          {/* 1. Diagonal Sleek Marquee */}
          <div className="absolute top-10 sm:top-14 left-0 w-full overflow-hidden border-y border-white/10 bg-[#07080f]/75 backdrop-blur-xl py-3.5 z-10 -rotate-1 scale-105 shadow-2xl">
            <div className="flex w-max animate-footer-scroll-marquee text-xs md:text-sm font-semibold tracking-[0.25em] text-white/70 uppercase">
              <MarqueeItem isAr={isAr} />
              <MarqueeItem isAr={isAr} />
            </div>
          </div>

          {/* 2. Main Center Content */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 mt-16 sm:mt-20 w-full max-w-5xl mx-auto text-center">
            <h2
              ref={headingRef}
              className="text-4xl sm:text-7xl md:text-8xl font-black footer-text-glow tracking-tight mb-8 sm:mb-12"
              style={{
                fontFamily: isAr ? "'IBM Plex Sans Arabic', 'Geist', sans-serif" : "'Geist', 'Plus Jakarta Sans', sans-serif"
              }}
            >
              {isAr ? 'مستعد لبناء مشروعك القادم؟' : 'Ready to build what\'s next?'}
            </h2>

            {/* Interactive Magnetic Pills Layout */}
            <div ref={linksRef} className="flex flex-col items-center gap-5 sm:gap-6 w-full">
              {/* Primary Call to Action */}
              <div className="flex flex-wrap justify-center gap-4 w-full">
                <MagneticButton
                  onClick={() => onNavigate && onNavigate('contact')}
                  className="footer-glass-pill px-8 sm:px-12 py-4 sm:py-5 rounded-full text-[#F5F3EE] font-bold text-sm md:text-base flex items-center gap-3 border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 hover:bg-[#8B5CF6]/30 shadow-[0_0_24px_rgba(139,92,246,0.35)]"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6] animate-pulse" />
                  <span>{isAr ? 'احجز استشارة تقنية' : 'Book a Technical Consultation'}</span>
                </MagneticButton>
                
                <MagneticButton
                  onClick={() => onNavigate && onNavigate('rizm-studio')}
                  className="footer-glass-pill px-8 sm:px-12 py-4 sm:py-5 rounded-full text-white/90 font-bold text-sm md:text-base flex items-center gap-3"
                >
                  <svg className={`w-5 h-5 text-[#8B5CF6] ${isAr ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                  <span>{isAr ? 'استكشف استوديو رزم' : 'Explore Rizm Studio'}</span>
                </MagneticButton>
              </div>

              {/* Navigation Quick Links */}
              <div className="flex flex-wrap justify-center gap-3 md:gap-5 w-full mt-2">
                <MagneticButton
                  onClick={() => onNavigate && onNavigate('home')}
                  className="footer-glass-pill px-5 py-2.5 rounded-full text-white/70 font-medium text-xs md:text-sm hover:text-white"
                >
                  {isAr ? 'الرئيسية' : 'Home'}
                </MagneticButton>
                <MagneticButton
                  onClick={() => onNavigate && onNavigate('rizm-studio')}
                  className="footer-glass-pill px-5 py-2.5 rounded-full text-white/70 font-medium text-xs md:text-sm hover:text-white"
                >
                  {isAr ? 'استوديو رزم' : 'Studio'}
                </MagneticButton>
                <MagneticButton
                  onClick={() => onNavigate && onNavigate('contact')}
                  className="footer-glass-pill px-5 py-2.5 rounded-full text-white/70 font-medium text-xs md:text-sm hover:text-white"
                >
                  {isAr ? 'تواصل معنا' : 'Contact'}
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* 3. Bottom Bar / Credits */}
          <div className="relative z-20 w-full pb-8 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
            {/* Copyright */}
            <div className="text-white/50 text-[11px] md:text-xs font-semibold tracking-widest uppercase order-2 md:order-1">
              {isAr
                ? `© ${new Date().getFullYear()} شركة رزم للتقنية. جميع الحقوق محفوظة.`
                : `© ${new Date().getFullYear()} Rizm Technologies. All rights reserved.`}
            </div>

            {/* "Crafted with" Badge */}
            <div className="footer-glass-pill px-5 py-2.5 rounded-full flex items-center gap-2 order-1 md:order-2 cursor-default border-white/10">
              <span className="text-white/50 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                {isAr ? 'صُنع بعناية' : 'Crafted with'}
              </span>
              <span className="animate-footer-heartbeat text-sm md:text-base text-[#8B5CF6]">✦</span>
              <span className="text-white/50 text-[10px] md:text-xs font-bold uppercase tracking-widest">
                {isAr ? 'بواسطة' : 'by'}
              </span>
              <span className="brand-lock-ltr text-[#F5F3EE] font-black text-xs md:text-sm tracking-normal ml-0.5">
                Rizm Studio
              </span>
            </div>

            {/* Back to top */}
            <MagneticButton
              as="button"
              onClick={scrollToTop}
              className="w-11 h-11 rounded-full footer-glass-pill flex items-center justify-center text-white/60 hover:text-white group order-3"
            >
              <svg className="w-4 h-4 transform group-hover:-translate-y-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
              </svg>
            </MagneticButton>
          </div>
        </footer>
      </div>
    </>
  );
}

export { CinematicFooter as MotionFooter };
