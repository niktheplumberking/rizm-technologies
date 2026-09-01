import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface StatsCardData {
  id: string;
  symbol: string;
  title: string;
  titleAr: string;
  value: string;
  valueSuffix?: string;
  footer: string;
  footerAr: string;
  details: string[];
  detailsAr: string[];
}

interface StatsTickerProps {
  lang?: 'en' | 'ar';
}

// Exactly 4 cards as requested from Reference Image 2
const coreStatsData: StatsCardData[] = [
  {
    id: 'inference-time',
    symbol: '<',
    title: 'INFERENCE TIME',
    titleAr: 'زمن الاستدلال',
    value: '120',
    valueSuffix: 'ms',
    footer: 'CYCLE RESPONSE SPEED',
    footerAr: 'سرعة استجابة الدورة',
    details: [
      'Hardware accelerated pipeline',
      'Direct metal shader execution',
      'Low-latency neural resolution',
    ],
    detailsAr: [
      'مسار معالجة مسرّع عتادياً',
      'تنفيذ مباشر عبر تظليل المعالجات',
      'دقة عصبية فائقة السرعة',
    ],
  },
  {
    id: 'platform-uptime',
    symbol: '%',
    title: 'PLATFORM UPTIME',
    titleAr: 'جاهزية المنصة',
    value: '99.99',
    valueSuffix: '%',
    footer: 'SYSTEM AVAILABILITY RATE',
    footerAr: 'معدل توافر النظام',
    details: [
      'Multi-region active redundancy',
      'Zero-downtime rolling deploys',
      'Sovereign infrastructure isolation',
    ],
    detailsAr: [
      'تكرار نشط متعدد المناطق',
      'تحديثات مستمرة دون انقطاع',
      'عزل البنية التحتية السيادية',
    ],
  },
  {
    id: 'autonomous-runtime',
    symbol: '*',
    title: 'AUTONOMOUS RUNTIME',
    titleAr: 'التشغيل الذاتي المستمر',
    value: '24',
    valueSuffix: '/7',
    footer: 'AUTONOMOUS ENGINE STATUS',
    footerAr: 'حالة محرك التشغيل الذاتي',
    details: [
      'Continuous temporal synapsing',
      'Self-healing workflow orchestration',
      'Real-time telemetry synthesis',
    ],
    detailsAr: [
      'مزامنة زمنية تفاعلية مستمرة',
      'إدارة وسير عمل ذاتي المعالجة',
      'توليف قياسات بالزمن الفعلي',
    ],
  },
  {
    id: 'context-windows',
    symbol: '#',
    title: 'CONTEXT WINDOWS',
    titleAr: 'نوافذ السياق',
    value: '2.4',
    valueSuffix: 'M',
    footer: 'DYNAMIC TOKEN RESOLUTION',
    footerAr: 'دقة معالجة الرموز الديناميكية',
    details: [
      'Deep feed-forward mapping',
      'Transformer-based neural routing',
      'High-throughput memory buffers',
    ],
    detailsAr: [
      'تخطيط التوجيه الأمامي العميق',
      'توجيه عصبي يعتمد على Transformer',
      'مخازن ذاكرة عالية الإنتاجية',
    ],
  },
];

export const StatsTicker: React.FC<StatsTickerProps> = ({ lang = 'en' }) => {
  const isAr = lang === 'ar';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Current continuous progress (float)
  const progressRef = useRef<number>(1); // Start focused on second card (index 1: Platform Uptime)
  const animRef = useRef<gsap.core.Tween | null>(null);

  // Drag tracking state
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startProgressRef = useRef(0);
  const lastXRef = useRef(0);
  const velocityXRef = useRef(0);

  const [activeCardIndex, setActiveCardIndex] = useState(1);

  // Helper to update 3D transforms on all 4 cards based on continuous progress
  const updateCardPositions = useCallback((prog: number) => {
    const totalCards = 4;
    const stage = stageRef.current;
    if (!stage) return;

    const stageWidth = stage.clientWidth || window.innerWidth;
    const isMobile = stageWidth < 640;
    const isTablet = stageWidth < 1024;
    const cardSpacing = isMobile
      ? Math.max(stageWidth, 320)
      : isTablet
      ? 300
      : Math.min(350, Math.max(270, stageWidth * 0.23));

    cardRefs.current.forEach((cardEl, i) => {
      if (!cardEl) return;

      // On mobile: strictly 1 card centered at offset 0 [0, 1, 2, 3]
      // On desktop: symmetrically map all 4 cards to panoramic slots [-1.5, -0.5, +0.5, +1.5]
      const rawOffset = isMobile ? (i - prog) : (i - prog - 0.5);
      const offset = (((rawOffset + 2) % totalCards) + totalCards) % totalCards - 2;
      const absOffset = Math.abs(offset);

      // 3D Transforms across panoramic arc
      const x = offset * cardSpacing;
      const z = isMobile ? -absOffset * 80 : -Math.pow(absOffset, 1.3) * 45;
      const rotateY = isMobile ? -offset * 8 : -offset * 14;
      const scale = isMobile ? Math.max(0.75, 1 - absOffset * 0.15) : Math.max(0.82, 1 - absOffset * 0.08);
      const zIndex = Math.round(100 - absOffset * 20);
      const brightness = Math.max(0.65, 1 - absOffset * 0.16);

      // Opacity Calculation: On mobile, strictly 1 card is visible at a time.
      // On desktop, all cards remain visible across panoramic view.
      let opacity = 1;
      if (isMobile) {
        if (absOffset > 0.35) {
          opacity = Math.max(0, 1 - (absOffset - 0.35) / 0.25);
        }
      } else {
        if (absOffset > 1.8) {
          const edgeNorm = (absOffset - 1.8) / (2.0 - 1.8);
          opacity = Math.max(0, Math.cos(edgeNorm * (Math.PI / 2)));
        }
      }

      cardEl.style.transform = `translate3d(${x}px, 0px, ${z}px) rotateY(${rotateY}deg) scale(${scale})`;
      cardEl.style.opacity = String(opacity);
      cardEl.style.zIndex = String(zIndex);
      cardEl.style.filter = `brightness(${brightness})`;
      cardEl.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
      cardEl.style.pointerEvents = opacity <= 0.2 ? 'none' : 'auto';

      if (absOffset < 0.5) {
        cardEl.classList.add('is-active-card');
      } else {
        cardEl.classList.remove('is-active-card');
      }
    });

    // Update active index
    const normActive = (Math.round(prog) % totalCards + totalCards) % totalCards;
    setActiveCardIndex(normActive);
  }, []);

  // Smoothly animate progress to target with custom GSAP easing
  const animateToProgress = useCallback(
    (targetProgress: number, duration = 0.65) => {
      if (animRef.current) animRef.current.kill();

      animRef.current = gsap.to(progressRef, {
        current: targetProgress,
        duration: duration,
        ease: 'power3.out',
        onUpdate: () => {
          updateCardPositions(progressRef.current);
        },
      });
    },
    [updateCardPositions]
  );

  // GSAP Smooth ScrollTrigger Entrance
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        container,
        {
          opacity: 0,
          y: 40,
          scale: 0.98,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Initialize and handle window resizing
  useEffect(() => {
    updateCardPositions(progressRef.current);

    const handleResize = () => {
      updateCardPositions(progressRef.current);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateCardPositions]);

  // Pointer Drag Event Handlers with precision delta calculation & infinite wrap
  const handlePointerDown = (e: React.PointerEvent) => {
    if (animRef.current) animRef.current.kill();
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    startProgressRef.current = progressRef.current;
    velocityXRef.current = 0;

    const stage = stageRef.current;
    if (stage) {
      stage.style.cursor = 'grabbing';
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;

    const currentX = e.clientX;
    const deltaX = currentX - startXRef.current;
    velocityXRef.current = currentX - lastXRef.current;
    lastXRef.current = currentX;

    const stage = stageRef.current;
    const stageWidth = stage?.clientWidth || window.innerWidth;
    const isMobile = stageWidth < 640;
    const cardSpacing = isMobile ? Math.max(stageWidth, 320) : stageWidth < 1024 ? 300 : 390;

    // Moving mouse left (deltaX < 0) => progress increases => cards move left
    const progressDelta = -deltaX / cardSpacing;
    progressRef.current = startProgressRef.current + progressDelta;
    updateCardPositions(progressRef.current);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    const stage = stageRef.current;
    if (stage) {
      stage.style.cursor = 'grab';
    }

    // Apply velocity inertia and snap to nearest integer card
    const velocity = velocityXRef.current;
    const stageWidth = stage?.clientWidth || window.innerWidth;
    const isMobile = stageWidth < 640;
    const cardSpacing = isMobile ? Math.max(stageWidth, 320) : stageWidth < 1024 ? 300 : 390;
    const inertiaOffset = -velocity / (cardSpacing * 0.25);

    const target = Math.round(progressRef.current + inertiaOffset);
    animateToProgress(target, 0.65);
  };

  // Direct card click navigation
  const handleCardClick = (index: number) => {
    if (isDraggingRef.current) return;
    const stage = stageRef.current;
    const isMobile = (stage?.clientWidth || window.innerWidth) < 640;
    if (isMobile) {
      animateToProgress(index, 0.65);
      return;
    }
    const currentProg = progressRef.current;
    const rawOffset = index - currentProg - 0.5;
    const offset = (((rawOffset + 2) % 4) + 4) % 4 - 2;
    const target = Math.round(currentProg + (offset + 0.5));
    animateToProgress(target, 0.65);
  };

  const handlePaginationClick = (index: number) => {
    const stage = stageRef.current;
    const isMobile = (stage?.clientWidth || window.innerWidth) < 640;
    if (isMobile) {
      animateToProgress(index, 0.65);
      return;
    }
    const currentProg = progressRef.current;
    const currentActive = (Math.round(currentProg) % 4 + 4) % 4;
    let diff = index - currentActive;
    if (diff > 2) diff -= 4;
    if (diff < -2) diff += 4;
    animateToProgress(Math.round(currentProg) + diff, 0.65);
  };

  return (
    <div
      ref={containerRef}
      id="stats-cards-container"
      className="relative w-full overflow-visible py-4 select-none will-change-transform"
    >
      {/* 3D Perspective Viewport */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative w-full h-[460px] min-[360px]:h-[490px] sm:h-[520px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y overflow-visible bg-transparent"
        style={{
          perspective: '1100px',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* EXACTLY 4 DOM Nodes: Zero duplicate elements, panoramic 3D circular projection */}
        {coreStatsData.map((card, idx) => (
          <div
            key={card.id}
            ref={(el) => (cardRefs.current[idx] = el)}
            onClick={() => handleCardClick(idx)}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[270px] min-[360px]:w-[290px] sm:w-[320px] lg:w-[340px] max-w-[88vw] h-[430px] min-[360px]:h-[460px] sm:h-[480px] will-change-transform transition-[border-color,box-shadow] duration-300 cursor-pointer"
            style={{
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
            }}
          >
            {/* Outer Card Solid Shell - 100% Opaque Solid */}
            <div
              className="stat-card-outer w-full h-[430px] min-[360px]:h-[460px] sm:h-[480px] p-[6px] rounded-[24px] sm:rounded-[26px] border border-white/15 flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.9)] group hover:border-[#8B5CF6]/50 transition-colors duration-300"
              style={{ backgroundColor: '#121320', opacity: 1 }}
            >
              {/* Inner Solid Card Core - 100% opaque solid background */}
              <div
                className="stat-card-inner flex-1 border border-white/[0.08] rounded-[19px] sm:rounded-[21px] p-5 sm:p-7 flex flex-col justify-between"
                style={{ backgroundColor: '#090a12', opacity: 1 }}
              >
                {/* Top Header: Symbol Tag + Monospace Title */}
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="stat-title font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] text-white/80 flex items-center gap-1.5"
                      style={{ fontFamily: "'Space Mono', 'Geist Mono', monospace" }}
                    >
                      <span className="text-[#A78BFA] opacity-90">{card.symbol}</span>
                      <span>{isAr ? card.titleAr : card.title}</span>
                    </span>
                  </div>

                  {/* Metric Large Value with Accent Suffix */}
                  <div
                    className="stat-value text-[42px] min-[360px]:text-[48px] sm:text-[62px] font-normal tracking-[-0.04em] text-white leading-none mt-4 sm:mt-5 flex items-baseline"
                    style={{ fontFamily: "'Space Mono', 'Geist Mono', -apple-system, sans-serif" }}
                  >
                    <span>{card.value}</span>
                    {card.valueSuffix && (
                      <span className="text-[#A78BFA] text-[28px] min-[360px]:text-[32px] sm:text-[42px] ml-1 font-normal">
                        {card.valueSuffix}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bullet Details */}
                <div className="stat-details flex flex-col gap-2 pt-2 sm:pt-3">
                  {(isAr ? card.detailsAr : card.details).map((detail, dIdx) => (
                    <div
                      key={dIdx}
                      className="stat-detail flex items-start gap-2 text-[10.5px] sm:text-[11.5px] text-white/65 font-medium leading-relaxed"
                      style={{ fontFamily: "'Geist', 'Space Mono', sans-serif" }}
                    >
                      <span className="dot w-1.5 h-1.5 rounded-full bg-[#8B5CF6] mt-1.5 shrink-0 shadow-[0_0_6px_rgba(139,92,246,0.8)]" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Footer Monospace Bar */}
              <div
                className="stat-footer px-5 sm:px-6 py-2.5 sm:py-3 text-[9.5px] sm:text-[10px] font-medium text-white/55 uppercase tracking-[0.1em] truncate"
                style={{ fontFamily: "'Space Mono', 'Geist Mono', monospace" }}
              >
                {isAr ? card.footerAr : card.footer}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination indicators with comfortable touch targets */}
      <div className="flex items-center justify-center gap-1 mt-2">
        {coreStatsData.map((_, i) => (
          <button
            key={i}
            onClick={() => handlePaginationClick(i)}
            aria-label={`Go to card ${i + 1}`}
            className="p-3 min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer"
          >
            <span
              className={`h-1.5 rounded-full transition-all duration-300 block ${
                activeCardIndex === i
                  ? 'w-6 bg-[#8B5CF6]'
                  : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};
