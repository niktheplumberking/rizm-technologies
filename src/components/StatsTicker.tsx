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
      ? stageWidth * 0.72
      : isTablet
      ? 300
      : Math.min(350, Math.max(270, stageWidth * 0.23));

    cardRefs.current.forEach((cardEl, i) => {
      if (!cardEl) return;

      // Symmetrically map all 4 cards to 4 on-screen panoramic slots [-1.5, -0.5, +0.5, +1.5]
      const rawOffset = i - prog - 0.5;
      const offset = (((rawOffset + 2) % totalCards) + totalCards) % totalCards - 2;
      const absOffset = Math.abs(offset);

      // 3D Transforms across panoramic arc
      const x = offset * cardSpacing;
      const z = -Math.pow(absOffset, 1.3) * 45;
      const rotateY = -offset * 14;
      const scale = Math.max(0.82, 1 - absOffset * 0.08);
      const zIndex = Math.round(100 - absOffset * 20);
      const brightness = Math.max(0.65, 1 - absOffset * 0.16);

      // All 4 cards remain clearly visible across the screen at all times.
      // Progressive cosine fade only at the outer wrap boundary (1.65 -> 2.0)
      let opacity = 1;
      if (absOffset <= 0.8) {
        opacity = 1 - absOffset * 0.06; // 0.95 - 1.0 (center cards)
      } else if (absOffset <= 1.65) {
        // Flank cards (-1.5 and +1.5) remain crisp and clearly visible
        opacity = 0.95 - (absOffset - 0.8) * 0.14; // ~0.83 - 0.95
      } else {
        // Smooth transition strictly at the wrap seam (1.65 to 2.0)
        const edgeNorm = (absOffset - 1.65) / (2.0 - 1.65);
        opacity = Math.max(0, 0.83 * Math.cos(edgeNorm * (Math.PI / 2)));
      }

      cardEl.style.transform = `translate3d(${x}px, 0px, ${z}px) rotateY(${rotateY}deg) scale(${scale})`;
      cardEl.style.opacity = String(opacity);
      cardEl.style.zIndex = String(zIndex);
      cardEl.style.filter = `brightness(${brightness})`;
      cardEl.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
      cardEl.style.pointerEvents = opacity <= 0.2 ? 'none' : 'auto';

      if (absOffset < 0.9) {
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
    const cardSpacing = stageWidth < 640 ? stageWidth * 0.76 : stageWidth < 1024 ? 340 : 390;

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
    const cardSpacing = stageWidth < 640 ? stageWidth * 0.76 : stageWidth < 1024 ? 340 : 390;
    const inertiaOffset = -velocity / (cardSpacing * 0.25);

    const target = Math.round(progressRef.current + inertiaOffset);
    animateToProgress(target, 0.65);
  };

  // Direct card click navigation
  const handleCardClick = (index: number) => {
    if (isDraggingRef.current) return;
    const currentProg = progressRef.current;
    const rawOffset = index - currentProg - 0.5;
    const offset = (((rawOffset + 2) % 4) + 4) % 4 - 2;
    const target = Math.round(currentProg + (offset + 0.5));
    animateToProgress(target, 0.65);
  };

  const handlePaginationClick = (index: number) => {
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
        className="relative w-full h-[520px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y overflow-visible bg-transparent"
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
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[290px] sm:w-[320px] lg:w-[340px] max-w-[85vw] h-[460px] sm:h-[480px] will-change-transform transition-[border-color,box-shadow] duration-300 cursor-pointer"
            style={{
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
            }}
          >
            {/* Outer Card Glass Shell */}
            <div className="stat-card-outer w-full h-[460px] sm:h-[480px] p-[6px] rounded-[26px] bg-white/[0.04] border border-white/10 backdrop-blur-xl flex flex-col justify-between shadow-[0_24px_60px_rgba(0,0,0,0.7)] group hover:border-[#8B5CF6]/40 transition-colors duration-300">
              {/* Inner Dark Card Core */}
              <div className="stat-card-inner flex-1 bg-black/60 border border-white/[0.05] backdrop-blur-2xl rounded-[21px] p-6 sm:p-7 flex flex-col justify-between">
                {/* Top Header: Symbol Tag + Monospace Title */}
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="stat-title font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-white/80 flex items-center gap-1.5"
                      style={{ fontFamily: "'Space Mono', 'Geist Mono', monospace" }}
                    >
                      <span className="text-[#A78BFA] opacity-90">{card.symbol}</span>
                      <span>{isAr ? card.titleAr : card.title}</span>
                    </span>
                  </div>

                  {/* Metric Large Value with Accent Suffix */}
                  <div
                    className="stat-value text-[50px] sm:text-[62px] font-normal tracking-[-0.04em] text-white leading-none mt-5 flex items-baseline"
                    style={{ fontFamily: "'Space Mono', 'Geist Mono', -apple-system, sans-serif" }}
                  >
                    <span>{card.value}</span>
                    {card.valueSuffix && (
                      <span className="text-[#A78BFA] text-[34px] sm:text-[42px] ml-1 font-normal">
                        {card.valueSuffix}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bullet Details */}
                <div className="stat-details flex flex-col gap-2 pt-3">
                  {(isAr ? card.detailsAr : card.details).map((detail, dIdx) => (
                    <div
                      key={dIdx}
                      className="stat-detail flex items-start gap-2.5 text-[11px] sm:text-[11.5px] text-white/65 font-medium leading-relaxed"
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
                className="stat-footer px-6 py-3 text-[10px] font-medium text-white/55 uppercase tracking-[0.1em] truncate"
                style={{ fontFamily: "'Space Mono', 'Geist Mono', monospace" }}
              >
                {isAr ? card.footerAr : card.footer}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination indicators */}
      <div className="flex items-center justify-center gap-2 mt-2">
        {coreStatsData.map((_, i) => (
          <button
            key={i}
            onClick={() => handlePaginationClick(i)}
            aria-label={`Go to card ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              activeCardIndex === i
                ? 'w-6 bg-[#8B5CF6]'
                : 'w-1.5 bg-white/20 hover:bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
