import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Sparkles,
  ArrowUpRight,
  Shield,
  Layers,
  Cpu,
  Zap,
  Globe,
  Terminal,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { LanguageType } from './Navbar';

gsap.registerPlugin(ScrollTrigger);

interface ConnectedPortfolioSceneProps {
  lang?: LanguageType;
}

// Portfolio & Service Item Definitions
interface PortfolioCardData {
  id: string;
  tag: string;
  tagAr: string;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  category: string;
  categoryAr: string;
  accentColor: string;
  bgGradient: string;
  imageTheme: 'fintech' | 'branding' | 'ai' | 'automation' | 'spatial' | 'cloud';
  stats: string;
  statsAr: string;
}

const BOTTOM_ROW_CARDS: PortfolioCardData[] = [
  {
    id: 'ai-platform',
    tag: 'AI WORKFLOWS',
    tagAr: 'منظومة الذكاء الاصطناعي',
    title: 'Smarter. Move Faster.',
    titleAr: 'أذكى وأسرع مع الذكاء الاصطناعي',
    subtitle: 'Autonomous Agent Orchestration & Real-Time Reasoning',
    subtitleAr: 'أتمتة الوكلاء الأذكياء والمعالجة الفورية',
    category: 'AI & Machine Intelligence',
    categoryAr: 'الذكاء الاصطناعي والتعلم الآلي',
    accentColor: '#A855F7',
    bgGradient: 'from-[#1e1035] via-[#120824] to-[#0a0515]',
    imageTheme: 'ai',
    stats: '120k Tasks/min',
    statsAr: '١٢٠ ألف مهمة/دقيقة',
  },
  {
    id: 'spatial-branding',
    tag: 'BRAND & SPATIAL',
    tagAr: 'الهوية والتجارب التفاعلية',
    title: 'Building Brands That Resonate',
    titleAr: 'بناء هويات استراتيجية مؤثرة',
    subtitle: '50+ Enterprise Brands • 3D Spatial Interactions',
    subtitleAr: 'أكثر من ٥٠ علامة تجارية • تجارب ثلاثية الأبعاد',
    category: 'Bespoke Experience Design',
    categoryAr: 'تصميم التجارب الرقمية الفائقة',
    accentColor: '#F59E0B',
    bgGradient: 'from-[#2b1e10] via-[#181108] to-[#0a0703]',
    imageTheme: 'branding',
    stats: '50+ Brands Launched',
    statsAr: '+٥٠ علامة تم إطلاقها',
  },
  {
    id: 'wavebank-card',
    tag: 'FINTECH CORE',
    tagAr: 'البنية المالية المتطورة',
    title: 'Wavebank — Asset Treasury',
    titleAr: 'ويف بنك — إدارة الأصول المتقدمة',
    subtitle: 'Own the future of your assets with sub-millisecond settlement',
    subtitleAr: 'امتلك مستقبل أصولك الرقمية بتسوية فورية فائقة السرعة',
    category: 'FinTech & Core Banking Engines',
    categoryAr: 'الأنظمة المصرفية والمالية الأساسية',
    accentColor: '#8B5CF6',
    bgGradient: 'from-[#18103c] via-[#0e0a24] to-[#060412]',
    imageTheme: 'fintech',
    stats: '45,000+ RPS',
    statsAr: '+٤٥,٠٠٠ طلب/ثانية',
  },
  {
    id: 'automation-system',
    tag: 'ENTERPRISE AUTOMATION',
    tagAr: 'الأتمتة المؤسسية',
    title: 'Future of Smarter Automation',
    titleAr: 'مستقبل الأتمتة الذكية المتكاملة',
    subtitle: 'Zero-Downtime Microservices & Deterministic Pipelines',
    subtitleAr: 'خدمات مصغرة بدون توقف وخطوط معالجة محكمة',
    category: 'Mission-Critical Cloud Systems',
    categoryAr: 'الأنظمة السحابية الحساسة',
    accentColor: '#10B981',
    bgGradient: 'from-[#0d281e] via-[#071711] to-[#030a07]',
    imageTheme: 'automation',
    stats: '99.999% Uptime',
    statsAr: '٩٩.٩٩٩٪ استقرار تشغيلي',
  },
  {
    id: 'spatial-webgl',
    tag: '3D GRAPHICS',
    tagAr: 'رسوميات ثلاثية الأبعاد',
    title: 'Real-Time Spatial Web Engine',
    titleAr: 'محرك الويب التفاعلي ثلاثي الأبعاد',
    subtitle: 'Hardware-Accelerated WebGPU & Physics Shaders at 60fps',
    subtitleAr: 'معالجة رسومية فورية ومحاكاة فيزيائية بسرعة ٦٠ إطاراً',
    category: 'Spatial Web & Immersive 3D',
    categoryAr: 'الويب التفاعلي والبيئات الغامرة',
    accentColor: '#3B82F6',
    bgGradient: 'from-[#0f1e3d] via-[#091124] to-[#040812]',
    imageTheme: 'spatial',
    stats: '60 FPS on Mobile',
    statsAr: '٦٠ إطاراً على الهواتف',
  },
  {
    id: 'sovereign-cloud',
    tag: 'SOVEREIGN INFRA',
    tagAr: 'البنية السحابية السيادية',
    title: 'Saudi Sovereign Cloud Grid',
    titleAr: 'الشبكة السحابية السيادية السعودية',
    subtitle: 'Riyadh & Jeddah In-Kingdom GPU Clusters (<10ms latency)',
    subtitleAr: 'عناقيد حوسبة ومعالجات داخل الرياض وجدة (<١٠ مللي ثانية)',
    category: 'Edge Infrastructure & Sovereignty',
    categoryAr: 'البنية التحتية الطرفية والسيادية',
    accentColor: '#EC4899',
    bgGradient: 'from-[#2e0e22] via-[#1a0813] to-[#0a0307]',
    imageTheme: 'cloud',
    stats: '< 10ms Latency',
    statsAr: 'استجابة < ١٠ مللي ثانية',
  },
];

const TOP_ROW_CARDS = [
  {
    id: 'top-sky',
    tag: 'SPACE & DISCOVERY',
    title: 'Venture Past Our Sky Across the Universe',
    subtitle: 'Spatial exploration portals & interactive cosmic narratives',
    color: '#8B5CF6',
    bg: 'linear-gradient(135deg, #241742 0%, #150d27 50%, #0c0816 100%)',
    badge: 'Spatial Media',
  },
  {
    id: 'top-code',
    tag: 'TALENT & EDTECH',
    title: 'Launch Your High-Impact Career',
    subtitle: 'Next-generation engineering academies and interactive simulators',
    color: '#10B981',
    bg: 'linear-gradient(135deg, #0f2c22 0%, #091c16 50%, #040d0a 100%)',
    badge: 'EdTech Platform',
  },
  {
    id: 'top-city',
    tag: 'URBAN & SMART CITIES',
    title: 'Shaping Tomorrow with Vision and Action',
    subtitle: 'Digital twins and real-time infrastructure telemetries',
    color: '#3B82F6',
    bg: 'linear-gradient(135deg, #122444 0%, #0a1528 50%, #050a13 100%)',
    badge: 'Smart Cities',
  },
  {
    id: 'top-nature',
    tag: 'CLEANTECH',
    title: 'Sovereign Energy & Planetary Monitoring',
    subtitle: 'Environmental sensor telemetry and predictive AI forecasting',
    color: '#F59E0B',
    bg: 'linear-gradient(135deg, #33200d 0%, #1e1308 50%, #0c0703 100%)',
    badge: 'Clean Energy',
  },
  {
    id: 'top-cyber',
    tag: 'CYBERSECURITY',
    title: 'Zero-Trust Autonomous Security Fabric',
    subtitle: 'Cryptographic identity enforcement & automated threat shields',
    color: '#EC4899',
    bg: 'linear-gradient(135deg, #330e25 0%, #1f0817 50%, #0d0309 100%)',
    badge: 'Zero Trust',
  },
];

export const ConnectedPortfolioScene: React.FC<ConnectedPortfolioSceneProps> = ({
  lang = 'en',
}) => {
  const isArabic = lang === 'ar';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const topRowRef = useRef<HTMLDivElement | null>(null);
  const pastWorkHeaderRef = useRef<HTMLDivElement | null>(null);
  const whatWeDoContentRef = useRef<HTMLDivElement | null>(null);
  const [activeVerticalIndex, setActiveVerticalIndex] = useState(0);

  // Mouse tilt tracked via ref for smooth 60fps interaction without React re-renders
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const progressRef = useRef(0);
  const renderSceneRef = useRef<((progress: number) => void) | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const ry = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      mouse.current.targetX = Math.max(-1, Math.min(1, rx));
      mouse.current.targetY = Math.max(-1, Math.min(1, ry));
    };

    const handleMouseLeave = () => {
      mouse.current.targetX = 0;
      mouse.current.targetY = 0;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    let animationFrameId: number;
    const tick = () => {
      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;
      if (renderSceneRef.current) {
        renderSceneRef.current(progressRef.current);
      }
      animationFrameId = requestAnimationFrame(tick);
    };
    animationFrameId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const container = containerRef.current;
      if (!container) return;

      const FOCAL_INDEX = 1;
      const TRANSITION_CARD_COUNT = 4;
      const totalCardCount = BOTTOM_ROW_CARDS.length;

      // Responsive dimensions & Grid Alignment for right-side vertical card column
      const getMetrics = () => {
        const isMobile = window.innerWidth < 768;
        const isTablet = window.innerWidth < 1024;
        const isWide = window.innerWidth >= 1440;
        const cardWidth = isMobile ? 300 : isTablet ? 360 : 420;
        const cardH = isMobile ? 190 : isTablet ? 230 : 260;
        const cardGap = isMobile ? 12 : 16;
        const cardPitch = cardWidth + cardGap;

        // Desktop right-side grid column alignment
        const vCenterX = isMobile
          ? 0
          : isTablet
          ? isArabic ? -230 : 230
          : isWide
          ? isArabic ? -390 : 390
          : isArabic ? -340 : 340;

        return { isMobile, isTablet, isWide, cardWidth, cardH, cardGap, cardPitch, vCenterX };
      };

      // Pure frame render function for seamless positioning at any progress (0 to 1)
      const renderScene = (progress: number) => {
        progressRef.current = progress;

        // 1. Top row movement & clean exit (Phase 1 -> Phase 2: complete fade by progress 0.30)
        if (topRowRef.current) {
          const topProgress = Math.max(0, Math.min(1, (progress - 0.06) / 0.22));
          const topOpacity = Math.max(0, 1 - Math.pow(topProgress, 1.4));
          const topX = progress * 800; // moves right
          const topY = -progress * 60;
          topRowRef.current.style.transform = `translate3d(${topX}px, ${topY}px, 0)`;
          topRowRef.current.style.opacity = `${topOpacity}`;
          topRowRef.current.style.pointerEvents = topOpacity < 0.05 ? 'none' : 'auto';
        }

        // 2. Past work header fade out (starts at 0.14, gone by 0.32)
        if (pastWorkHeaderRef.current) {
          const headerProgress = Math.max(0, Math.min(1, (progress - 0.12) / 0.18));
          const headerOpacity = Math.max(0, 1 - Math.pow(headerProgress, 1.4));
          const headerY = -progress * 70;
          pastWorkHeaderRef.current.style.transform = `translate3d(0, ${headerY}px, 0)`;
          pastWorkHeaderRef.current.style.opacity = `${headerOpacity}`;
          pastWorkHeaderRef.current.style.pointerEvents = headerOpacity < 0.1 ? 'none' : 'auto';
        }

        // 3. What We Do content reveal (Smooth entry between 0.34 -> 0.46, remains active until end)
        if (whatWeDoContentRef.current) {
          const whatWeDoProgress = Math.max(0, Math.min(1, (progress - 0.34) / 0.14));
          const easeW = Math.pow(whatWeDoProgress, 1.2);
          const contentX = (1 - easeW) * (isArabic ? 60 : -60);
          whatWeDoContentRef.current.style.transform = `translate3d(${contentX}px, 0, 0)`;
          whatWeDoContentRef.current.style.opacity = `${easeW}`;
          whatWeDoContentRef.current.style.pointerEvents = easeW > 0.4 ? 'auto' : 'none';
        }

        const { isMobile, cardH, cardPitch, vCenterX } = getMetrics();

        // Morph Weight w (0: pure horizontal, 1: pure vertical 3D cylinder carousel)
        // Transitions from horizontal to vertical between progress 0.20 and 0.44
        const morphStart = 0.20;
        const morphEnd = 0.44;
        const rawMorph = Math.max(0, Math.min(1, (progress - morphStart) / (morphEnd - morphStart)));
        // Smooth Hermite cubic ease for seamless arc
        const morphW = rawMorph * rawMorph * (3 - 2 * rawMorph);

        // Horizontal scroll offset during Phase 1
        const horizTravel = progress * 650;

        // Vertical carousel continuous progress derived directly from ScrollTrigger phase (0.44 -> 1.00)
        const verticalProgress = Math.max(0, Math.min(1, (progress - morphEnd) / (1.0 - morphEnd)));
        const continuousProgress = verticalProgress * (TRANSITION_CARD_COUNT - 1);

        // Compute vertical carousel transform parameters
        const cards = cardRefs.current;
        const h = window.innerHeight;

        // Magnetic-center logic from original implementation
        const roundedIndex = Math.round(continuousProgress);
        const diffFromRound = continuousProgress - roundedIndex;

        const easedDiff =
          Math.sign(diffFromRound) *
          Math.pow(Math.abs(diffFromRound) * 2, 4.2) /
          2;

        const virtualActiveIndex = roundedIndex + easedDiff;

        // Synchronize active capability indicator with magnetic active index
        const activeNavIndex = Math.min(
          TRANSITION_CARD_COUNT - 1,
          Math.max(0, roundedIndex)
        );
        setActiveVerticalIndex(activeNavIndex);

        // Handle right-side cards (indices >= 4): Move quickly to the right and exit
        for (let i = TRANSITION_CARD_COUNT; i < totalCardCount; i++) {
          const card = cards[i];
          if (!card) continue;

          const deltaH = i - FOCAL_INDEX;
          const hX = deltaH * cardPitch - horizTravel + (isMobile ? 80 : 160);
          const hY = isMobile ? 115 : 135; // Positioned below lowered top row with clean overlap

          if (progress > 0.04) {
            const exitProgress = Math.min(1, (progress - 0.04) / 0.18);
            const exitX = Math.pow(exitProgress, 1.5) * 1500;
            if (exitProgress >= 0.98) {
              card.style.visibility = 'hidden';
            } else {
              card.style.visibility = 'visible';
              card.style.transform = `translate3d(${hX + exitX}px, ${hY}px, 0px)`;
            }
          } else {
            card.style.visibility = 'visible';
            card.style.transform = `translate3d(${hX}px, ${hY}px, 0px)`;
          }
          card.style.opacity = '1';
        }

        // Helper to render all vertical transition cards along the single unified 3D track
        const renderVerticalCarousel = () => {
          for (let i = 0; i < TRANSITION_CARD_COUNT; i++) {
            const card = cards[i];
            if (!card) continue;

            // --- HORIZONTAL STATE (Overlapping lowered top row with 100% solid opacity) ---
            const deltaH = i - FOCAL_INDEX;
            const hX = deltaH * cardPitch - horizTravel + (isMobile ? 80 : 160);
            const hY = isMobile ? 115 : 135;
            const hZ = 0;
            const hRotX = 0;
            const hRotY = 0;
            const hRotZ = 0;

            // --- EXACT UNIFIED CONTINUOUS VERTICAL 3D TRACK ---
            const offset = i - virtualActiveIndex;
            const absOffset = Math.abs(offset);
            const sign = Math.sign(offset);

            const gap = 36;
            const peekAmount = -55;
            const D = 1350;

            let y = 0;
            let z = 0;
            let rot = 0;

            // CENTER -> FIRST ADJACENT
            if (absOffset <= 1) {
              const t = absOffset;
              const easedT = t * t * (3 - 2 * t);

              const targetY = cardH + gap;
              y = sign * (easedT * targetY);
              z = 400 + easedT * (220 - 400);
              rot = easedT * 132;
            }
            // FIRST ADJACENT -> VIEWPORT EDGE
            else if (absOffset <= 2) {
              const t = absOffset - 1;
              const easedT = t * t * (3 - 2 * t);

              const yStart = cardH + gap;
              const zStart = 220;
              const rotStart = 132;

              const zEnd = -60;
              const rotEnd = 175;

              const sEnd = D / (D - zEnd);
              const yEnd =
                (h / 2 - peekAmount) / sEnd -
                cardH / 2;

              const currentY =
                yStart + easedT * (yEnd - yStart);

              y = sign * currentY;
              z = zStart + easedT * (zEnd - zStart);
              rot = rotStart + easedT * (rotEnd - rotStart);
            }
            // VIEWPORT EDGE -> COMPLETELY OFFSCREEN
            else {
              const t = Math.min(absOffset - 2, 1);
              const easedT = t * t * (3 - 2 * t);

              const zStart = -60;
              const rotStart = 175;

              const zEnd3 = -250;
              const rotEnd3 = 195;

              const sEnd2 = D / (D - zStart);
              const yEnd2 =
                (h / 2 - peekAmount) / sEnd2 -
                cardH / 2;

              const sEnd3 = D / (D - zEnd3);
              const yEnd3 =
                (h / 2 + 100) / sEnd3 +
                cardH / 2;

              const currentY =
                yEnd2 + easedT * (yEnd3 - yEnd2);

              y = sign * currentY;
              z = zStart + easedT * (zEnd3 - zStart);
              rot =
                rotStart +
                easedT * (rotEnd3 - rotStart);
            }

            const localCardRotation = sign * rot;

            // Mouse tilt ONLY on the active/front card with smooth falloff
            const centerFactor = Math.max(0, 1 - absOffset);

            const maxTiltY = 15;
            const maxTiltX = 12;

            const activeTiltX =
              -mouse.current.y *
              maxTiltX *
              centerFactor;

            const activeTiltY =
              mouse.current.x *
              maxTiltY *
              centerFactor;

            const totalRotX =
              localCardRotation + activeTiltX;

            const targetRotY = 180 + activeTiltY;

            // Only hide AFTER the card has physically travelled completely beyond the viewport (absOffset > 3.2)
            if (absOffset > 3.2) {
              card.style.visibility = 'hidden';
            } else {
              card.style.visibility = 'visible';
            }
            card.style.opacity = '1';

            // Exact depth
            const zIndexVal = Math.round(z + 600);
            card.style.zIndex = zIndexVal.toString();

            if (morphW >= 0.999) {
              // Pure vertical carousel phase
              card.style.transform = `
                translateX(${vCenterX.toFixed(2)}px)
                translateY(${y.toFixed(2)}px)
                translateZ(${z.toFixed(2)}px)
                rotateX(${totalRotX.toFixed(2)}deg)
                rotateY(${targetRotY.toFixed(2)}deg)
                rotateZ(-3deg)
              `;
            } else {
              // Smooth unified curved handoff + 180° 3D Flip from horizontal showcase to vertical capability cylinder
              const arcLift = Math.sin(morphW * Math.PI) * -30;
              const curX = (1 - morphW) * hX + morphW * vCenterX;
              const curY = (1 - morphW) * hY + morphW * y + arcLift;
              const curZ = (1 - morphW) * hZ + morphW * z;
              const curRotX = (1 - morphW) * hRotX + morphW * totalRotX;
              // 3D Flip: 0° -> 180° along the arc + tilt
              const curRotY = (1 - morphW) * activeTiltY + morphW * targetRotY;
              const curRotZ = (1 - morphW) * hRotZ + morphW * (-3);

              card.style.transform = `
                translateX(${curX.toFixed(2)}px)
                translateY(${curY.toFixed(2)}px)
                translateZ(${curZ.toFixed(2)}px)
                rotateX(${curRotX.toFixed(2)}deg)
                rotateY(${curRotY.toFixed(2)}deg)
                rotateZ(${curRotZ.toFixed(2)}deg)
              `;
            }
          }
        };

        // Render all transition cards along unified curve
        renderVerticalCarousel();
      };

      renderSceneRef.current = renderScene;

      // IMMEDIATELY render frame 0 so the cards are distributed horizontally from the first moment
      renderScene(0);

      // Master scroll timeline pinned for scrub (Generous distance so user views ALL 6 cards before release)
      const st = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: '+=5200',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        onUpdate: (self) => {
          renderScene(self.progress);
        },
        onRefresh: (self) => {
          renderScene(self.progress);
        },
      });

      const handleResize = () => {
        renderScene(st ? st.progress : 0);
      };

      window.addEventListener('resize', handleResize);

      // Trigger an initial refresh
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
        renderScene(st ? st.progress : 0);
      }, 80);

      return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', handleResize);
        st.kill();
        renderSceneRef.current = null;
      };
    }, containerRef);

    return () => ctx.revert();
  }, [isArabic]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen bg-[#07080f] text-[#F5F3EE] overflow-hidden select-none flex items-center justify-center"
      style={{
        perspective: '1350px',
        WebkitPerspective: '1350px',
      }}
    >
      {/* Video Background - Main & Only Background with Smooth Vertical Crossfade Blend (Point 1) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none -z-30 overflow-hidden bg-black">
        <video
          src="/casestudies.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center opacity-85 scale-105 rotate-180"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 120px, black 280px, black calc(100% - 240px), transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 120px, black 280px, black calc(100% - 240px), transparent 100%)',
          }}
        />
        {/* Soft near-black blending overlays at top and bottom (200-300px transition zone) */}
        <div className="absolute inset-0 bg-[#07080f]/25 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-64 sm:h-80 bg-gradient-to-b from-[#07080f] via-[#07080f]/80 to-transparent pointer-events-none z-0" />
        <div className="absolute inset-x-0 bottom-0 h-64 sm:h-80 bg-gradient-to-t from-[#07080f] via-[#07080f]/80 to-transparent pointer-events-none z-0" />
      </div>

      {/* PHASE 1 & 2: "Our Past Work" Section Header */}
      <div
        ref={pastWorkHeaderRef}
        className="absolute top-6 sm:top-8 md:top-10 inset-x-0 w-full max-w-6xl mx-auto px-6 z-30 flex flex-col items-center text-center transition-opacity pointer-events-auto"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono tracking-widest text-[#8B5CF6] uppercase mb-2 sm:mb-3">
          <Sparkles className="w-3 h-3" />
          <span>{isArabic ? 'سجل الأعمال والأنظمة' : 'OUR PAST WORK • CASE STUDIES'}</span>
        </div>
        <h2
          className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-white mb-2"
          style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
        >
          {isArabic ? 'سجل الأعمال والأنظمة الفائقة' : 'Architected for Scale, Proven in Production'}
        </h2>
        <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-xl">
          {isArabic
            ? 'مجموعة مختارة من البنى التحتية والتطبيقات الرقمية الفائقة المنفذة بدقة هندسية عالية.'
            : 'A continuous showcase of enterprise engines, spatial interfaces, and sovereign infrastructure.'}
        </p>
      </div>

      {/* TOP ROW: Horizontal Marquee Row (Rear Layer: z-10, lower than bottom row) (Screenshot 2 Overlap) */}
      <div
        ref={topRowRef}
        className="absolute top-[34%] sm:top-[31%] md:top-[28%] left-0 w-full flex items-center gap-3 sm:gap-4 pointer-events-none select-none z-10 will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="flex gap-3 sm:gap-4 shrink-0 -translate-x-12 sm:-translate-x-24">
          {TOP_ROW_CARDS.concat(TOP_ROW_CARDS).map((card, i) => (
            <div
              key={`${card.id}-${i}`}
              className="w-[300px] sm:w-[360px] md:w-[420px] h-[190px] sm:h-[230px] md:h-[260px] rounded-2xl p-5 sm:p-6 flex flex-col justify-between border border-white/10 shrink-0 shadow-[0_20px_50px_rgba(0,0,0,1)] relative overflow-hidden bg-[#0c0c16]"
              style={{
                backgroundColor: '#0c0c16',
                background: card.bg,
                opacity: 1,
              }}
            >
              {/* Card Ambient Glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-20 pointer-events-none"
                style={{ backgroundColor: card.color }}
              />

              <div className="flex items-center justify-between z-10">
                <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-wider text-white/70 uppercase px-2.5 py-1 rounded bg-black/80 border border-white/10">
                  {card.tag}
                </span>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: card.color }}
                />
              </div>

              <div className="z-10">
                <h3
                  className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1.5 leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                  style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 line-clamp-2 leading-relaxed">
                  {card.subtitle}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] text-white/50 pt-2 border-t border-white/10 z-10 font-mono">
                <span className="text-white/70">{card.badge}</span>
                <span className="text-white/50">RIZM STUDIO</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PHASE 3: "What We Do" Content Panel (Left Content Column on Desktop, Right on RTL) (Point 4) */}
      <div
        ref={whatWeDoContentRef}
        className={`absolute inset-y-0 ${
          isArabic
            ? 'right-6 sm:right-12 md:right-16 lg:right-24 xl:right-32 text-right'
            : 'left-6 sm:left-12 md:left-16 lg:left-24 xl:left-32 text-left'
        } max-w-md lg:max-w-lg xl:max-w-xl flex flex-col justify-center z-40 opacity-0 pointer-events-none select-auto will-change-transform`}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-xs font-mono text-[#C084FC] uppercase mb-4 w-fit">
          <Layers className="w-3.5 h-3.5" />
          <span>{isArabic ? 'إمكانياتنا وخدماتنا' : 'WHAT WE DO • CORE CAPABILITIES'}</span>
        </div>

        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4 leading-[1.15]"
          style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
        >
          {isArabic ? (
            <>
              من الرؤية المعمارية إلى{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#C084FC] to-[#EC4899] bg-clip-text text-transparent">
                الأنظمة الفائقة
              </span>
            </>
          ) : (
            <>
              From architectural vision to{' '}
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#C084FC] to-[#EC4899] bg-clip-text text-transparent">
                high-performance reality.
              </span>
            </>
          )}
        </h2>

        <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6">
          {isArabic
            ? 'نصمم ونبني منتجات رقمية فريدة، منصات ويب تفاعلية ثلاثية الأبعاد، وبنى تحتية مصرفية وسحابية سيادية لا تقبل المساومة.'
            : 'We design and engineer bespoke digital products, immersive 3D spatial platforms, and sovereign enterprise infrastructure.'}
        </p>

        {/* Dynamic Service Selector Badge based on Active Vertical Card */}
        <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/15 backdrop-blur-xl mb-6 shadow-[0_12px_32px_rgba(0,0,0,0.5)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono text-[#8B5CF6] uppercase font-bold tracking-wider">
              {isArabic ? 'القدرة التشغيلية المحددة' : 'ACTIVE CORE DOMAIN'}
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/10 text-white/80">
              0{activeVerticalIndex + 1} / 0{BOTTOM_ROW_CARDS.length}
            </span>
          </div>
          <div className="text-base sm:text-lg font-bold text-white mb-1">
            {isArabic
              ? BOTTOM_ROW_CARDS[activeVerticalIndex]?.titleAr
              : BOTTOM_ROW_CARDS[activeVerticalIndex]?.title}
          </div>
          <div className="text-xs text-white/60 flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>
              {isArabic
                ? BOTTOM_ROW_CARDS[activeVerticalIndex]?.subtitleAr
                : BOTTOM_ROW_CARDS[activeVerticalIndex]?.subtitle}
            </span>
          </div>
        </div>

        {/* Capability Tags List */}
        <div className="flex flex-wrap gap-2 mb-6">
          {BOTTOM_ROW_CARDS.map((item, idx) => (
            <div
              key={item.id}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition-all duration-300 ${
                idx === activeVerticalIndex
                  ? 'bg-[#8B5CF6] text-white font-bold shadow-[0_0_16px_rgba(139,92,246,0.5)]'
                  : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {isArabic ? item.tagAr : item.tag}
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-sm hover:bg-[#F5F3EE] hover:scale-105 transition-all shadow-[0_4px_20px_rgba(255,255,255,0.2)] cursor-pointer"
          >
            <span>{isArabic ? 'ابدأ مشروعك معنا' : 'Engage With Studio'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* TRANSFORMING BOTTOM ROW CARDS (Foreground Layer: z-20, sits ABOVE top row with 100% solid opacity) */}
      <div
        ref={stageRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-20"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {BOTTOM_ROW_CARDS.map((card, idx) => {
          const isFocal = idx === 2; // Wavebank flagship card
          return (
            <div
              key={card.id}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="absolute w-[300px] sm:w-[360px] md:w-[420px] h-[190px] sm:h-[230px] md:h-[260px] rounded-2xl shrink-0 pointer-events-auto will-change-transform bg-[#0c0c16]"
              style={{
                transform: `translate3d(${(idx - 1) * 436 + 160}px, 135px, 0px)`,
                transformStyle: 'preserve-3d',
                opacity: 1,
                backgroundColor: '#0c0c16',
              }}
            >
              {/* FACE 1 (FRONT): Past Work / Case Study Card (Visible in Horizontal Stage) */}
              <div
                className="absolute inset-0 rounded-2xl p-5 sm:p-6 flex flex-col justify-between border border-white/15 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,1)] bg-[#0d0d18]"
                style={{
                  backgroundColor: '#0d0d18',
                  background: `linear-gradient(135deg, ${card.accentColor}25 0%, #141422 45%, #0a0a14 100%)`,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(0deg)',
                  boxShadow: '0 24px 60px rgba(0,0,0,1), inset 0 1px 1px rgba(255,255,255,0.15)',
                  opacity: 1,
                }}
              >
                {/* Specular Edge Highlights */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay"
                  style={{
                    background:
                      'radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.4) 0%, transparent 60%)',
                  }}
                />

                {/* Card Ambient Glow */}
                <div
                  className="absolute -top-12 -left-12 w-40 h-40 rounded-full blur-3xl opacity-30 pointer-events-none"
                  style={{ backgroundColor: card.accentColor }}
                />

                {/* Card Header */}
                <div className="flex items-center justify-between z-10">
                  <span
                    className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded bg-black/80 border border-white/15"
                    style={{ color: card.accentColor }}
                  >
                    {isArabic ? card.tagAr : card.tag}
                  </span>
                  <span className="text-[10px] font-mono text-white/70 px-2 py-0.5 rounded bg-white/10 border border-white/15 font-semibold">
                    {isArabic ? card.statsAr : card.stats}
                  </span>
                </div>

                {/* Card Center Content */}
                <div className="z-10 my-auto py-2">
                  <h3
                    className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1.5 leading-snug drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
                    style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
                  >
                    {isArabic ? card.titleAr : card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 line-clamp-2 leading-relaxed">
                    {isArabic ? card.subtitleAr : card.subtitle}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between text-[11px] text-white/50 pt-2.5 border-t border-white/10 z-10 font-mono">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ backgroundColor: card.accentColor }}
                    />
                    <span>{isArabic ? card.categoryAr : card.category}</span>
                  </div>
                  <span className="text-white/80 font-bold">CASE STUDY 0{idx + 1}</span>
                </div>
              </div>

              {/* FACE 2 (BACK): Core Capability / "What We Do" Card (Revealed via 180° Flip during Morph) */}
              <div
                className="absolute inset-0 rounded-2xl p-5 sm:p-6 flex flex-col justify-between border border-white/20 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,1)] bg-[#0d0d18]"
                style={{
                  backgroundColor: '#0d0d18',
                  background: `linear-gradient(135deg, ${card.accentColor}35 0%, #161625 45%, #0a0a14 100%)`,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  boxShadow: isFocal
                    ? `0 24px 70px rgba(0,0,0,1), 0 0 35px ${card.accentColor}30, inset 0 1px 1px rgba(255,255,255,0.25)`
                    : '0 24px 60px rgba(0,0,0,1), inset 0 1px 1px rgba(255,255,255,0.15)',
                  opacity: 1,
                }}
              >
                {/* Wavebank Special Geometry on Back Face */}
                {card.id === 'wavebank-card' && (
                  <>
                    <div
                      className="absolute -bottom-16 -right-12 w-64 h-64 rounded-full opacity-40 pointer-events-none"
                      style={{
                        background:
                          'conic-gradient(from 180deg at 50% 50%, #8B5CF6 0deg, #EC4899 90deg, #3B82F6 180deg, #8B5CF6 360deg)',
                        filter: 'blur(16px)',
                      }}
                    />
                    <div className="absolute top-5 right-5 w-10 h-7 rounded-md bg-gradient-to-br from-[#f3e7be] via-[#d4af37] to-[#aa8010] border border-amber-300/40 p-1 flex flex-col justify-between shadow-sm opacity-95">
                      <div className="w-full h-0.5 bg-amber-900/30 rounded-full" />
                      <div className="w-full h-0.5 bg-amber-900/30 rounded-full" />
                      <div className="w-full h-0.5 bg-amber-900/30 rounded-full" />
                    </div>
                  </>
                )}

                {/* Back Ambient Glow */}
                <div
                  className="absolute -top-12 -left-12 w-40 h-40 rounded-full blur-3xl opacity-35 pointer-events-none"
                  style={{ backgroundColor: card.accentColor }}
                />

                {/* Back Header */}
                <div className="flex items-center justify-between z-10">
                  <span
                    className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded bg-black/70 border border-white/20"
                    style={{ color: card.accentColor }}
                  >
                    {isArabic ? `القدرة 0${idx + 1}` : `CORE DOMAIN • 0${idx + 1}`}
                  </span>

                  {card.id === 'wavebank-card' ? (
                    <div className="text-sm font-extrabold tracking-wider text-white/90 font-mono italic">
                      wavebank
                    </div>
                  ) : (
                    <span className="text-[10px] font-mono text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/30">
                      {isArabic ? card.statsAr : card.stats}
                    </span>
                  )}
                </div>

                {/* Back Center Content */}
                <div className="z-10 my-auto py-2">
                  <h3
                    className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1.5 leading-snug drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
                    style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
                  >
                    {isArabic ? card.titleAr : card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/70 line-clamp-2 leading-relaxed">
                    {isArabic ? card.subtitleAr : card.subtitle}
                  </p>
                </div>

                {/* Back Footer */}
                <div className="flex items-center justify-between text-[11px] text-white/60 pt-2.5 border-t border-white/15 z-10 font-mono">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ backgroundColor: card.accentColor }}
                    />
                    <span className="font-semibold text-white/80">
                      {isArabic ? card.categoryAr : card.category}
                    </span>
                  </div>
                  <span className="text-white/90 font-mono font-bold">0{idx + 1}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
