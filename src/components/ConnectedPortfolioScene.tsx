import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';
import { LanguageType } from './Navbar';
import { CLIENT_DATA, ClientItem } from '../data/clients';
import { TexturedDisplayWord } from './TexturedDisplayWord';

gsap.registerPlugin(ScrollTrigger);

// Official RIZM Brand Symbol on 6x6 construction grid
const RizmMark = ({ isLight = false, className = 'w-5 h-5' }: { isLight?: boolean; className?: string }) => (
  <div className="brand-lock-ltr inline-flex shrink-0">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Upper L-corner bracket */}
      <path
        d="M0 0H24V24H12V12H0V0Z"
        fill={isLight ? '#0B1026' : '#F5F3EE'}
      />
      {/* Bottom-left detached accent square */}
      <rect
        x="0"
        y="14"
        width="10"
        height="10"
        fill="#8B5CF6"
      />
    </svg>
  </div>
);

// Resilient, pristine client logo image component with automatic fallback
const ClientLogoDisplay: React.FC<{ client: ClientItem }> = ({ client }) => {
  const [hasError, setHasError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(client.logoSrc);

  return (
    <div className="h-6 sm:h-7 md:h-8 flex items-center justify-end brand-lock-ltr">
      {!hasError ? (
        <img
          src={currentSrc}
          alt={client.name}
          onError={() => {
            if (client.fallbackLogoSrc && currentSrc !== client.fallbackLogoSrc) {
              setCurrentSrc(client.fallbackLogoSrc);
            } else {
              setHasError(true);
            }
          }}
          className="max-h-6 sm:max-h-7 md:max-h-8 w-auto max-w-[105px] sm:max-w-[130px] object-contain select-none pointer-events-none opacity-90 transition-opacity duration-200"
          loading="eager"
          decoding="async"
          draggable={false}
        />
      ) : (
        <span
          className="text-[10px] sm:text-[11px] font-bold text-[#0B1026]/75 uppercase tracking-wider font-mono select-none"
        >
          {client.name}
        </span>
      )}
    </div>
  );
};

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

interface HowWeWorkStage {
  id: string;
  stageNumber: string;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  cardMetadata: string;
  cardTitle: string;
  cardTitleAr: string;
  cardExplanation: string;
  cardExplanationAr: string;
  cardLowerLabel: string;
  cardLowerLabelAr: string;
  isLight: boolean;
  accentColor: string;
}

const PROCESS_STAGES: HowWeWorkStage[] = [
  {
    id: 'stage-01-discovery',
    stageNumber: '01',
    title: 'DISCOVERY',
    titleAr: 'الاستكشاف',
    subtitle: 'We listen closely, map the real problem, and turn uncertainty into a focused plan.',
    subtitleAr: 'نستمع بعناية، ونحدد جوهر التحدي، ونحول الغموض إلى خطة عمل واضحة.',
    cardMetadata: 'STEP 1',
    cardTitle: 'Start with the facts.',
    cardTitleAr: 'البداية من الحقائق.',
    cardExplanation:
      'We align on the problem, the people affected, and the outcome worth pursuing before a solution is chosen.',
    cardExplanationAr:
      'نوحد الرؤية حول جوهر التحدي، وأصحاب المصلحة، والنتيجة المنشودة قبل اختيار أي حل تقني.',
    cardLowerLabel: 'DISCOVERY',
    cardLowerLabelAr: 'الاستكشاف',
    isLight: true,
    accentColor: '#8B5CF6',
  },
  {
    id: 'stage-02-direction',
    stageNumber: '02',
    title: 'DIRECTION',
    titleAr: 'التوجيه',
    subtitle: 'We shape the product, workflows, and technical decisions around what the business actually needs.',
    subtitleAr: 'نشكل المنتج وتدفقات العمل والقرارات التقنية وفق الاحتياجات الفعلية للأعمال.',
    cardMetadata: 'STEP 2',
    cardTitle: 'Turn intent into direction.',
    cardTitleAr: 'تحويل الغاية إلى اتجاه.',
    cardExplanation:
      'We translate priorities into an experience, a workflow, and an architecture the team can confidently build around.',
    cardExplanationAr:
      'نترجم الأولويات إلى تجربة مستخدم، وتدفقات عمل، وبنية معمارية يبني الفريق حولها بثقة.',
    cardLowerLabel: 'DIRECTION',
    cardLowerLabelAr: 'التوجيه',
    isLight: false,
    accentColor: '#8B5CF6',
  },
  {
    id: 'stage-03-delivery',
    stageNumber: '03',
    title: 'DELIVERY',
    titleAr: 'التنفيذ',
    subtitle: 'We build, connect, and test in focused iterations—keeping progress visible from first sprint to release.',
    subtitleAr: 'نبني ونربط ونختبر في دورات عمل مركزة — لنحافظ على وضوح التقدم من أول مرحلة حتى الإطلاق.',
    cardMetadata: 'STEP 3',
    cardTitle: 'Make the system real.',
    cardTitleAr: 'تجسيد النظام على أرض الواقع.',
    cardExplanation:
      'We engineer the product in clear iterations, connect the moving parts, and test the details that matter.',
    cardExplanationAr:
      'نطور المنتج في دورات واضحة، ونربط أجزاءه المترابطة، ونختبر أدق التفاصيل المؤثرة.',
    cardLowerLabel: 'DELIVERY',
    cardLowerLabelAr: 'التنفيذ',
    isLight: true,
    accentColor: '#8B5CF6',
  },
  {
    id: 'stage-04-momentum',
    stageNumber: '04',
    title: 'MOMENTUM',
    titleAr: 'الزخم',
    subtitle: 'We launch with confidence, learn from real use, and keep the system moving as the business grows.',
    subtitleAr: 'نطلق بثقة، ونتعلم من الاستخدام الواقعي، ونواصل تطوير النظام مع نمو الأعمال.',
    cardMetadata: 'STEP 4',
    cardTitle: 'Keep the value moving.',
    cardTitleAr: 'استدامة تدفق القيمة.',
    cardExplanation:
      'We support the launch, learn from real operations, and improve the system as new needs emerge.',
    cardExplanationAr:
      'ندعم الإطلاق، ونتعلم من الاستخدام الميداني، ونواصل ترقية النظام مع ظهور احتياجات جديدة.',
    cardLowerLabel: 'MOMENTUM',
    cardLowerLabelAr: 'الزخم',
    isLight: false,
    accentColor: '#8B5CF6',
  },
];

export const ConnectedPortfolioScene: React.FC<ConnectedPortfolioSceneProps> = ({
  lang = 'en',
}) => {
  const isArabic = lang === 'ar';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const leftOuterCardRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const topRowRef = useRef<HTMLDivElement | null>(null);
  const pastWorkHeaderRef = useRef<HTMLDivElement | null>(null);
  const whatWeDoContentRef = useRef<HTMLDivElement | null>(null);
  const [activeVerticalIndex, setActiveVerticalIndex] = useState(0);
  const activeVerticalIndexRef = useRef(0);

  // Mouse tilt tracked via ref for smooth 60fps interaction without React re-renders
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const progressRef = useRef(0);
  const renderSceneRef = useRef<((progress: number) => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isMobile || reduceMotion) {
      return;
    }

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

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let animationFrameId: number | null = null;
    let isIntersecting = false;

    const tick = () => {
      if (!isIntersecting) {
        animationFrameId = null;
        return;
      }
      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;
      if (renderSceneRef.current) {
        renderSceneRef.current(progressRef.current);
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    const startTick = () => {
      if (animationFrameId === null && isIntersecting) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const stopTick = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    let observer: IntersectionObserver | null = null;
    if (container) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isIntersecting = entry?.isIntersecting ?? false;
          if (isIntersecting) {
            startTick();
          } else {
            stopTick();
          }
        },
        { rootMargin: '100px' }
      );
      observer.observe(container);
    }

    return () => {
      stopTick();
      if (observer) observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const FOCAL_INDEX = 0;
    const TRANSITION_CARD_COUNT = 4;
    const totalCardCount = BOTTOM_ROW_CARDS.length;

    // Helper to clear any stale inline styles when switching breakpoints
    const clearStaleInlineStyles = () => {
      cardRefs.current.forEach((card) => {
        if (card) {
          card.style.transform = '';
          card.style.opacity = '';
          card.style.visibility = '';
          card.style.zIndex = '';
        }
      });
      if (leftOuterCardRef.current) {
        leftOuterCardRef.current.style.transform = '';
        leftOuterCardRef.current.style.opacity = '';
        leftOuterCardRef.current.style.visibility = '';
        leftOuterCardRef.current.style.zIndex = '';
      }
      if (topRowRef.current) {
        topRowRef.current.style.transform = '';
        topRowRef.current.style.opacity = '';
        topRowRef.current.style.pointerEvents = '';
      }
      if (pastWorkHeaderRef.current) {
        pastWorkHeaderRef.current.style.transform = '';
        pastWorkHeaderRef.current.style.opacity = '';
        pastWorkHeaderRef.current.style.pointerEvents = '';
      }
      if (whatWeDoContentRef.current) {
        whatWeDoContentRef.current.style.transform = '';
        whatWeDoContentRef.current.style.opacity = '';
        whatWeDoContentRef.current.style.pointerEvents = '';
      }
    };

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: '(max-width: 767px)',
        isTablet: '(min-width: 768px) and (max-width: 1023px)',
        isDesktop: '(min-width: 1024px)',
      },
      (context) => {
        const { isMobile, isTablet } = context.conditions as {
          isMobile: boolean;
          isTablet: boolean;
          isDesktop: boolean;
        };

        clearStaleInlineStyles();

        // Responsive metrics dynamically computed per breakpoint mode
        const getMetrics = () => {
          const isWide = window.innerWidth >= 1440;
          const cardWidth = isMobile ? 300 : isTablet ? 360 : 420;
          const cardH = isMobile ? 190 : isTablet ? 230 : 260;
          const cardGap = isMobile ? 12 : 16;
          const cardPitch = cardWidth + cardGap;
          const startOffsetX = isMobile ? -220 : isTablet ? -340 : -480;
          const hY = isMobile ? 115 : 135;

          // Safe non-overlapping offset for desktop/tablet vertical carousel
          const vCenterX = isMobile
            ? 0
            : isTablet
            ? isArabic ? -230 : 230
            : isWide
            ? isArabic ? -390 : 390
            : isArabic ? -340 : 340;

          return {
            isMobile,
            isTablet,
            isWide,
            cardWidth,
            cardH,
            cardGap,
            cardPitch,
            startOffsetX,
            hY,
            vCenterX,
          };
        };

        // Pure frame render function for current breakpoint mode
        const renderScene = (progress: number) => {
          progressRef.current = progress;

          // 1. Top row movement & clean exit (Phase 1 -> Phase 2: complete fade by progress 0.30)
          if (topRowRef.current) {
            const topProgress = Math.max(0, Math.min(1, (progress - 0.06) / 0.22));
            const topOpacity = Math.max(0, 1 - Math.pow(topProgress, 1.4));
            const topX = progress * 800; // moves right
            const topY = -progress * 60;
            topRowRef.current.style.transform = `translate3d(${topX.toFixed(2)}px, ${topY.toFixed(2)}px, 0)`;
            topRowRef.current.style.opacity = `${topOpacity.toFixed(3)}`;
            topRowRef.current.style.pointerEvents = topOpacity < 0.05 ? 'none' : 'auto';
          }

          // 2. Past work header fade out (starts at 0.12, gone by 0.30)
          if (pastWorkHeaderRef.current) {
            const headerProgress = Math.max(0, Math.min(1, (progress - 0.12) / 0.18));
            const headerOpacity = Math.max(0, 1 - Math.pow(headerProgress, 1.4));
            const headerY = -progress * 70;
            pastWorkHeaderRef.current.style.transform = `translate3d(0, ${headerY.toFixed(2)}px, 0)`;
            pastWorkHeaderRef.current.style.opacity = `${headerOpacity.toFixed(3)}`;
            pastWorkHeaderRef.current.style.pointerEvents = headerOpacity < 0.1 ? 'none' : 'auto';
          }

          // 3. What We Do content reveal (Smooth entry between 0.34 -> 0.48, remains active until end)
          if (whatWeDoContentRef.current) {
            const whatWeDoProgress = Math.max(0, Math.min(1, (progress - 0.34) / 0.14));
            const easeW = Math.pow(whatWeDoProgress, 1.2);
            const contentX = (1 - easeW) * (isArabic ? 60 : -60);
            whatWeDoContentRef.current.style.transform = `translate3d(${contentX.toFixed(2)}px, 0, 0)`;
            whatWeDoContentRef.current.style.opacity = `${easeW.toFixed(3)}`;
            whatWeDoContentRef.current.style.pointerEvents = easeW > 0.4 ? 'auto' : 'none';
          }

          const { cardH, cardPitch, startOffsetX, hY, vCenterX } = getMetrics();

          // Morph Weight w (0: pure horizontal, 1: pure vertical 3D cylinder carousel)
          const morphStart = 0.20;
          const morphEnd = 0.44;
          const rawMorph = Math.max(0, Math.min(1, (progress - morphStart) / (morphEnd - morphStart)));
          const morphW = rawMorph * rawMorph * (3 - 2 * rawMorph);

          // Horizontal scroll offset during Phase 1
          const horizTravel = progress * 650;

          // Vertical carousel continuous progress derived directly from ScrollTrigger phase (0.44 -> 1.00)
          const verticalProgress = Math.max(0, Math.min(1, (progress - morphEnd) / (1.0 - morphEnd)));
          const continuousProgress = verticalProgress * (TRANSITION_CARD_COUNT - 1);

          const cards = cardRefs.current;
          const h = window.innerHeight;

          const roundedIndex = Math.round(continuousProgress);
          const diffFromRound = continuousProgress - roundedIndex;

          const easedDiff =
            Math.sign(diffFromRound) *
            Math.pow(Math.abs(diffFromRound) * 2, 4.2) /
            2;

          const virtualActiveIndex = roundedIndex + easedDiff;

          const activeNavIndex = Math.min(
            TRANSITION_CARD_COUNT - 1,
            Math.max(0, roundedIndex)
          );
          if (activeNavIndex !== activeVerticalIndexRef.current) {
            activeVerticalIndexRef.current = activeNavIndex;
            setActiveVerticalIndex(activeNavIndex);
          }

          // Render the 4 transition cards
          for (let i = 0; i < TRANSITION_CARD_COUNT; i++) {
            const card = cards[i];
            if (!card) continue;

            const deltaH = i - FOCAL_INDEX;
            const hX = deltaH * cardPitch - horizTravel + startOffsetX;
            const hZ = 0;
            const hRotX = 0;
            const hRotY = 0;
            const hRotZ = 0;

            const offset = i - virtualActiveIndex;
            const absOffset = Math.abs(offset);
            const sign = Math.sign(offset);

            const gap = 36;
            const yStep1 = cardH + gap;
            const z0 = 400;
            const z1 = 220;
            const rot1 = 132;

            const yStep2 = Math.max(yStep1 + (cardH + gap) * 1.5, h / 2 + cardH + 80);
            const z2 = 40;
            const rot2 = 168;

            const stepY = yStep2 - yStep1;
            const stepZ = z2 - z1;

            let y = 0;
            let z = 0;
            let rot = 0;

            if (absOffset <= 1) {
              const t = absOffset;
              const easedT = t * t * (3 - 2 * t);
              y = sign * (easedT * yStep1);
              z = z0 + easedT * (z1 - z0);
              rot = easedT * rot1;
            } else if (absOffset <= 2) {
              const t = absOffset - 1;
              const easedT = t * t * (3 - 2 * t);
              const currentY = yStep1 + easedT * (yStep2 - yStep1);
              y = sign * currentY;
              z = z1 + easedT * (z2 - z1);
              rot = rot1 + easedT * (rot2 - rot1);
            } else {
              const extraOffset = absOffset - 2;
              const currentY = yStep2 + extraOffset * stepY;
              y = sign * currentY;
              z = z2 + extraOffset * stepZ;
              rot = Math.min(180, rot2 + extraOffset * (180 - rot2));
            }

            const localCardRotation = sign * rot;

            const isVerticalPhase = morphW >= 0.999;
            const centerFactor = isVerticalPhase ? Math.max(0, 1 - absOffset) : 0;

            const maxTiltY = 15;
            const maxTiltX = 12;

            const activeTiltX = isVerticalPhase
              ? -mouse.current.y * maxTiltX * centerFactor
              : 0;

            const activeTiltY = isVerticalPhase
              ? mouse.current.x * maxTiltY * centerFactor
              : 0;

            const totalRotX = localCardRotation + activeTiltX;
            const targetRotY = 180 + activeTiltY;

            card.style.visibility = 'visible';
            card.style.opacity = '1';

            const zIndexVal = Math.round(z + 600);
            card.style.zIndex = zIndexVal.toString();

            if (morphW >= 0.999) {
              card.style.transform = `
                translateX(${vCenterX.toFixed(2)}px)
                translateY(${y.toFixed(2)}px)
                translateZ(${z.toFixed(2)}px)
                rotateX(${totalRotX.toFixed(2)}deg)
                rotateY(${targetRotY.toFixed(2)}deg)
                rotateZ(-3deg)
              `;
            } else {
              const arcLift = Math.sin(morphW * Math.PI) * -30;
              const curX = (1 - morphW) * hX + morphW * vCenterX;
              const curY = (1 - morphW) * hY + morphW * y + arcLift;
              const curZ = (1 - morphW) * hZ + morphW * z;
              const curRotX = (1 - morphW) * hRotX + morphW * totalRotX;
              const curRotY = (1 - morphW) * hRotY + morphW * 180;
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

          // Handle extra cards to the right (indices >= 4)
          for (let i = TRANSITION_CARD_COUNT; i < totalCardCount; i++) {
            const card = cards[i];
            if (!card) continue;

            const deltaH = i - FOCAL_INDEX;
            const hX = deltaH * cardPitch - horizTravel + startOffsetX;

            const extraRightTravel = Math.max(0, progress - morphStart) * 1600;
            const curX = hX + extraRightTravel;

            card.style.transform = `translate3d(${curX.toFixed(2)}px, ${hY}px, 0px)`;
            card.style.opacity = '1';
            card.style.visibility = 'visible';
            card.style.zIndex = (100 - i).toString();
          }

          // Handle non-transforming card at the far left (deltaH = -1)
          if (leftOuterCardRef.current) {
            const deltaH = -1;
            const hX = deltaH * cardPitch - horizTravel + startOffsetX;

            const extraLeftTravel = Math.max(0, progress - morphStart) * 1600;
            const curX = hX - extraLeftTravel;

            leftOuterCardRef.current.style.transform = `translate3d(${curX.toFixed(2)}px, ${hY}px, 0px)`;
            leftOuterCardRef.current.style.opacity = '1';
            leftOuterCardRef.current.style.visibility = 'visible';
            leftOuterCardRef.current.style.zIndex = '95';
          }
        };

        renderSceneRef.current = renderScene;

        // Render current progress immediately
        renderScene(progressRef.current || 0);

        // Component-scoped ScrollTrigger with invalidateOnRefresh
        const st = ScrollTrigger.create({
          id: 'connected-portfolio-scene',
          trigger: container,
          start: 'top top',
          end: '+=5200',
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            renderScene(self.progress);
          },
          onRefresh: (self) => {
            renderScene(self.progress);
          },
        });

        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          renderScene(st.progress);
        });

        return () => {
          st.kill();
          clearStaleInlineStyles();
          renderSceneRef.current = null;
        };
      }
    );

    let resizeTimer: number | ReturnType<typeof setTimeout> | undefined;

    const handleViewportResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer as number);

      resizeTimer = window.setTimeout(() => {
        const sceneTrigger = ScrollTrigger.getById(
          'connected-portfolio-scene'
        );

        if (!sceneTrigger) return;

        ScrollTrigger.refresh();

        requestAnimationFrame(() => {
          const refreshedTrigger = ScrollTrigger.getById(
            'connected-portfolio-scene'
          );

          if (refreshedTrigger && renderSceneRef.current) {
            renderSceneRef.current(refreshedTrigger.progress);
          }
        });
      }, 180);
    };

    window.addEventListener('resize', handleViewportResize);

    return () => {
      window.removeEventListener('resize', handleViewportResize);
      if (resizeTimer) window.clearTimeout(resizeTimer as number);
      mm.revert();
    };
  }, [isArabic]);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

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

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="performance-section relative w-full h-screen bg-[#07080f] text-[#F5F3EE] overflow-hidden select-none flex items-center justify-center"
      style={{
        perspective: '1350px',
        WebkitPerspective: '1350px',
      }}
    >
      {/* Video Background - Main & Only Background with Smooth Vertical Crossfade Blend (Point 1) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none -z-30 overflow-hidden bg-black">
        <video
          ref={videoRef}
          src="/casestudies.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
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
        className="absolute top-14 sm:top-18 md:top-24 inset-x-0 w-full max-w-6xl mx-auto px-6 z-30 flex flex-col items-center text-center transition-opacity pointer-events-auto"
      >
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

      {/* TOP ROW: Horizontal Marquee Row - Six Refined Light Client Note Cards */}
      <div
        ref={topRowRef}
        className="absolute top-[34%] sm:top-[31%] md:top-[28%] left-0 w-full flex items-center gap-3 sm:gap-4 pointer-events-none select-none z-10 will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="flex gap-3 sm:gap-4 shrink-0 -translate-x-12 sm:-translate-x-24">
          {CLIENT_DATA.concat(CLIENT_DATA).map((card, i) => (
            <div
              key={`${card.id}-${i}`}
              dir={isArabic ? 'rtl' : 'ltr'}
              className="w-[300px] sm:w-[360px] md:w-[420px] h-[190px] sm:h-[230px] md:h-[260px] rounded-2xl p-4 sm:p-5 md:p-6 flex flex-col justify-between border border-[#0B1026]/10 shrink-0 relative overflow-hidden bg-[#F5F3EE] text-[#0B1026]"
              style={{
                backgroundColor: '#F5F3EE',
                boxShadow: '0 16px 40px -8px rgba(0,0,0,0.45), 0 2px 6px rgba(0,0,0,0.06), inset 0 1px 1px rgba(255,255,255,0.9)',
                opacity: 1,
              }}
            >
              {/* Top Row: RIZM Mark + "CLIENT NOTE" tag (Left) & Verified Client Logo (Right) */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <div className="brand-lock-ltr flex items-center gap-1.5 sm:gap-2">
                    <RizmMark isLight={true} className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    <span
                      className="text-xs sm:text-sm font-bold tracking-tight lowercase text-[#0B1026]"
                      style={{ fontFamily: "'Geist', 'Plus Jakarta Sans', sans-serif" }}
                    >
                      rizm
                    </span>
                  </div>
                  <span
                    className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-[#0B1026]/6 text-[#0B1026]/60 border border-[#0B1026]/8"
                  >
                    {isArabic ? 'ملاحظة العميل' : 'CLIENT NOTE'}
                  </span>
                </div>

                <ClientLogoDisplay client={card} />
              </div>

              {/* Center: Editorial Client Note & Warm Gold Stars */}
              <div className="z-10 my-auto py-1">
                <p
                  className={`text-xs sm:text-[13px] md:text-[14px] ${isArabic ? 'font-normal not-italic text-right font-arabic-brand' : 'italic text-left'} text-[#0B1026]/85 leading-relaxed antialiased line-clamp-3 select-none`}
                  style={{
                    fontFamily: isArabic ? "'IBM Plex Sans Arabic', 'Geist', sans-serif" : "'Geist', 'Plus Jakarta Sans', Georgia, serif",
                    WebkitFontSmoothing: 'antialiased',
                  }}
                >
                  {isArabic && card.noteAr ? card.noteAr : card.note}
                </p>

                {/* Exactly Five Subtle Warm Copper/Gold Stars (#A87C2E) */}
                <div className={`flex items-center gap-1 mt-2 sm:mt-2.5 ${isArabic ? 'justify-start' : 'justify-start'}`} aria-label="5 stars rating">
                  {[...Array(5)].map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="w-3.5 h-3.5 sm:w-[14px] sm:h-[14px] fill-[#A87C2E] text-[#A87C2E]"
                      strokeWidth={0}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              {/* Bottom: Small RIZM × [CLIENT NAME] identifier in Geist Mono */}
              <div
                className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono pt-2 border-t border-[#0B1026]/10 z-10 text-[#0B1026]/60 tracking-wider uppercase"
                style={{ fontFamily: "'Geist Mono', monospace, -apple-system, sans-serif" }}
              >
                <span className="font-semibold text-[#0B1026]/85 brand-lock-ltr">
                  <span className="brand-lock-ltr">RIZM</span>
                  <span className="mx-1">×</span>
                  <span className="brand-lock-ltr">{card.name}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PHASE 3: How We Work — large shared RIZM-texture stage title */}
      <div
        ref={whatWeDoContentRef}
        dir={isArabic ? 'rtl' : 'ltr'}
        className={`absolute inset-y-0 ${
          isArabic
            ? 'right-6 sm:right-10 md:right-14 lg:right-16 xl:right-24 text-right'
            : 'left-6 sm:left-10 md:left-14 lg:left-16 xl:left-24 text-left'
        } z-40 hidden md:flex flex-col justify-center opacity-0 pointer-events-none select-auto will-change-transform
        w-[calc(100vw-3rem)] sm:w-[calc(100vw-5rem)] lg:w-[calc(50vw-4rem)] xl:w-[calc(50vw-3rem)]`}
      >
        <div
          className={`w-full flex flex-col ${
            isArabic ? 'items-start text-right' : 'items-start text-left'
          }`}
        >
          {/* Stage Title: Single Real Metallic TexturedDisplayWord layer animated on stage change */}
          <div
            key={`stage-title-${activeVerticalIndex}`}
            className="stage-title-motion w-full flex flex-col items-start"
          >
            <TexturedDisplayWord
              text={
                isArabic
                  ? PROCESS_STAGES[activeVerticalIndex]?.titleAr
                  : PROCESS_STAGES[activeVerticalIndex]?.title
              }
              align={isArabic ? 'right' : 'left'}
              blurPx={1.15}
              className={`mb-4 w-fit overflow-visible ${isArabic ? '-mr-[6px]' : '-ml-[8px]'}`}
              style={{
                fontSize: 'clamp(5.5rem, 7.5vw, 9.5rem)',
                lineHeight: 0.95,
              }}
            />
          </div>

          <p
            key={`stage-sub-${activeVerticalIndex}`}
            className="max-w-md text-sm sm:text-base md:text-lg text-[#F5F3EE]/80 leading-relaxed font-normal"
            style={{
              animation: 'stage-subtitle-in 360ms cubic-bezier(0.22, 1, 0.36, 1) 160ms both',
              fontFamily: isArabic ? "'IBM Plex Sans Arabic', 'Geist', sans-serif" : "'Geist', 'Plus Jakarta Sans', sans-serif",
            }}
          >
            {isArabic
              ? PROCESS_STAGES[activeVerticalIndex]?.subtitleAr
              : PROCESS_STAGES[activeVerticalIndex]?.subtitle}
          </p>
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
        {/* NON-TRANSFORMING LEFT OUTER CARD (Exits Left on Morph, does not flip into process card) */}
        <div
          ref={leftOuterCardRef}
          className="absolute w-[300px] sm:w-[360px] md:w-[420px] h-[190px] sm:h-[230px] md:h-[260px] rounded-2xl shrink-0 pointer-events-auto will-change-transform bg-[#0B1026] text-[#F5F3EE] border border-white/15 flex items-center justify-center select-none"
          style={{
            transform: `translate3d(${-1 * 436 - 480}px, 135px, 0px)`,
            boxShadow: '0 24px 60px rgba(0,0,0,0.95), inset 0 1px 1px rgba(255,255,255,0.15)',
            opacity: 1,
            zIndex: 95,
          }}
        >
          <div
            className="card-content relative z-2 flex items-center gap-3 sm:gap-3.5 brand-lock-ltr"
            style={{
              opacity: 1,
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
            }}
          >
            <RizmMark isLight={false} className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
            <span
              className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight lowercase text-[#F5F3EE]"
              style={{ fontFamily: "'Geist', 'Plus Jakarta Sans', sans-serif" }}
            >
              rizm
            </span>
          </div>
        </div>

        {BOTTOM_ROW_CARDS.map((card, idx) => {
          const stage = PROCESS_STAGES[idx % PROCESS_STAGES.length];
          const isCardActive = activeVerticalIndex === idx;

          return (
            <div
              key={card.id}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="absolute w-[300px] sm:w-[360px] md:w-[420px] h-[190px] sm:h-[230px] md:h-[260px] rounded-2xl shrink-0 pointer-events-auto will-change-transform"
              style={{
                transform: `translate3d(${idx * 436 - 480}px, 135px, 0px)`,
                transformStyle: 'preserve-3d',
                opacity: 1,
              }}
            >
              {/* FACE 1 (BACK): Minimal RIZM Business Card Back (Centered Logo Only) */}
              <div
                className={`absolute inset-0 rounded-2xl flex items-center justify-center overflow-hidden select-none ${
                  stage.isLight
                    ? 'bg-[#F5F3EE] text-[#0B1026] border border-[#0B1026]/10'
                    : 'bg-[#0B1026] text-[#F5F3EE] border border-white/15'
                }`}
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(0deg)',
                  transformStyle: 'preserve-3d',
                  boxShadow: stage.isLight
                    ? '0 24px 60px rgba(0,0,0,0.6), inset 0 1px 2px rgba(255,255,255,0.8)'
                    : '0 24px 60px rgba(0,0,0,0.95), inset 0 1px 1px rgba(255,255,255,0.15)',
                  opacity: 1,
                }}
              >
                <div
                  className="card-content relative z-2 flex items-center gap-3 sm:gap-3.5 brand-lock-ltr"
                  style={{
                    opacity: 1,
                    WebkitFontSmoothing: 'antialiased',
                    MozOsxFontSmoothing: 'grayscale',
                  }}
                >
                  <RizmMark isLight={stage.isLight} className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
                  <span
                    className={`text-xl sm:text-2xl md:text-3xl font-bold tracking-tight lowercase ${
                      stage.isLight ? 'text-[#0B1026]' : 'text-[#F5F3EE]'
                    }`}
                    style={{ fontFamily: "'Geist', 'Plus Jakarta Sans', sans-serif" }}
                  >
                    rizm
                  </span>
                </div>
              </div>

              {/* FACE 2 (FRONT): RIZM Business Card Process Design (Revealed via 180° Flip during Morph) */}
              <div
                dir={isArabic ? 'rtl' : 'ltr'}
                className={`absolute inset-0 rounded-2xl p-5 sm:p-6 select-none ${
                  stage.isLight
                    ? 'bg-[#F5F3EE] text-[#0B1026] border border-[#0B1026]/10'
                    : 'bg-[#0B1026] text-[#F5F3EE] border border-white/15'
                }`}
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  transformStyle: 'preserve-3d',
                  boxShadow: stage.isLight
                    ? '0 24px 60px rgba(0,0,0,0.6), inset 0 1px 2px rgba(255,255,255,0.8)'
                    : '0 24px 60px rgba(0,0,0,0.95), inset 0 1px 1px rgba(255,255,255,0.15)',
                  opacity: 1,
                }}
              >
                {/* Crisp Inner Content Plane */}
                <div
                  className="card-content relative z-2 w-full h-full flex flex-col justify-between"
                  style={{
                    opacity: 1,
                    WebkitFontSmoothing: 'antialiased',
                    MozOsxFontSmoothing: 'grayscale',
                  }}
                >
                  {/* Top Row: RIZM Mark + Metadata */}
                  <div className="flex items-start justify-between">
                    <div className="brand-lock-ltr flex items-center gap-2">
                      <RizmMark isLight={stage.isLight} className="w-5 h-5 sm:w-6 sm:h-6" />
                      <span
                        className={`text-[15px] sm:text-[16px] font-black tracking-tighter lowercase ${
                          stage.isLight ? 'text-[#0B1026]' : 'text-[#F5F3EE]'
                        }`}
                        style={{ fontFamily: "'Geist', 'Plus Jakarta Sans', sans-serif" }}
                      >
                        rizm
                      </span>
                    </div>

                    <div
                      className={`text-right font-mono text-[10px] uppercase tracking-widest leading-tight brand-lock-ltr ${
                        stage.isLight ? 'text-[#0B1026]/70' : 'text-[#F5F3EE]/70'
                      }`}
                    >
                      <div className="flex flex-col items-end">
                        <div>RIZM</div>
                        <div>SAUDI ARABIA</div>
                        <div className="text-[#8B5CF6] font-bold mt-0.5">{stage.cardMetadata}</div>
                      </div>
                    </div>
                  </div>

                  {/* Center Content: Title + Word-by-Word Text Reveal Explanation */}
                  <div className="my-auto py-1">
                    <h3
                      className={`text-[19px] sm:text-[21px] md:text-[23px] font-bold mb-1.5 tracking-tight leading-snug ${isArabic ? 'text-right' : 'text-left'} ${
                        stage.isLight ? 'text-[#0B1026]' : 'text-[#F5F3EE]'
                      }`}
                      style={{
                        fontFamily: isArabic ? "'IBM Plex Sans Arabic', 'Geist', sans-serif" : "'Geist', 'Plus Jakarta Sans', sans-serif"
                      }}
                    >
                      {isArabic ? stage.cardTitleAr : stage.cardTitle}
                    </h3>

                    {/* Progressive Word-by-Word Explanation Reveal */}
                    <p
                      className={`text-[13px] sm:text-[14px] leading-relaxed font-normal ${isArabic ? 'text-right' : 'text-left'} ${
                        stage.isLight ? 'text-[#0B1026]/85' : 'text-[#F5F3EE]/85'
                      }`}
                      style={{
                        fontFamily: isArabic ? "'IBM Plex Sans Arabic', 'Geist', sans-serif" : "'Geist', 'Plus Jakarta Sans', sans-serif"
                      }}
                    >
                      {(isArabic ? stage.cardExplanationAr : stage.cardExplanation)
                        .split(' ')
                        .map((word, wIdx) => (
                          <span
                            key={wIdx}
                            className={`inline-block transition-all duration-300 ease-out ${isArabic ? 'ml-[0.26em]' : 'mr-[0.26em]'} will-change-transform`}
                            style={{
                              opacity: isCardActive ? 1 : 0.28,
                              transform: isCardActive ? 'translateY(0px)' : 'translateY(4px)',
                              transitionDelay: isCardActive ? `${wIdx * 25}ms` : '0ms',
                              color: stage.isLight ? '#0B1026' : '#F5F3EE',
                            }}
                          >
                            {word}
                          </span>
                        ))}
                    </p>
                  </div>

                  {/* Bottom Bar: Stage Name + Index/URL */}
                  <div
                    className={`flex items-center justify-between text-[11px] font-mono font-semibold pt-2 border-t uppercase tracking-widest ${
                      stage.isLight
                        ? 'border-[#0B1026]/12 text-[#0B1026]/75'
                        : 'border-white/12 text-[#F5F3EE]/75'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
                      <span>{isArabic ? stage.cardLowerLabelAr : stage.cardLowerLabel}</span>
                    </div>
                    <span className="brand-lock-ltr">rizm.sa</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
