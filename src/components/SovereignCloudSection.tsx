import React, { useRef, useEffect } from 'react';
import Hls from 'hls.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Cpu, Database, ArrowUpRight, Lock, Activity } from 'lucide-react';
import { LiquidButton } from '@/components/ui/liquid-glass-button';

interface SovereignCloudSectionProps {
  lang?: 'en' | 'ar';
  onNavigate?: (page: 'home' | 'rizm-studio' | 'contact') => void;
}

export const SovereignCloudSection: React.FC<SovereignCloudSectionProps> = ({
  lang = 'en',
  onNavigate,
}) => {
  const isAr = lang === 'ar';
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const streamSrc = 'https://stream.mux.com/BuGGTsiXq1T00WUb8qfURrHkTCbhrkfFLSv4uAOZzdhw.m3u8';

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(streamSrc);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = streamSrc;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(() => {});
      });
    }
  }, [streamSrc]);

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

      // Layer 1: Background Mux Video
      tl.to(
        section.querySelectorAll('[data-parallax-layer="bg-video"]'),
        { yPercent: 18, ease: 'none' },
        0
      )
        // Layer 2: Glow
        .to(
          section.querySelectorAll('[data-parallax-layer="glow"]'),
          { yPercent: 35, ease: 'none' },
          0
        )
        // Layer 3: Header
        .to(
          section.querySelectorAll('[data-parallax-layer="header"]'),
          { yPercent: 8, ease: 'none' },
          0
        )
        // Layer 4: Pillars Grid
        .to(
          section.querySelectorAll('[data-parallax-layer="pillars"]'),
          { yPercent: 4, ease: 'none' },
          0
        )
        // Layer 5: Banner
        .to(
          section.querySelectorAll('[data-parallax-layer="banner"]'),
          { yPercent: -4, ease: 'none' },
          0
        );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const cloudPillars = [
    {
      icon: ShieldCheck,
      title: isAr ? 'سيادة البيانات والأمن القومي' : 'Sovereign Compliance & Privacy',
      desc: isAr
        ? 'بيانات مشفرة ومستضافة داخل خوادم سيادية محلية متوافقة بالكامل مع هيئة الاتصالات والفضاء والتقنية والأمن السيبراني NCA.'
        : 'Encrypted at rest and in transit. Hosted exclusively within in-kingdom sovereign compute compliant with NCA and CITC regulations.',
      tag: 'NCA ECC-1:2018',
    },
    {
      icon: Cpu,
      title: isAr ? 'معالجة ذكاء اصطناعي سيادية' : 'Dedicated Private GPU Clusters',
      desc: isAr
        ? 'بنى تحتية مخصصة لتشغيل وتدريب النماذج اللغوية الكبيرة معزولة تماماً لضمان عدم تسريب البيانات الحساسة أو أسرار العمل.'
        : 'Isolated on-premise and regional GPU pods for self-hosted LLMs, protecting proprietary business logic and enterprise IP.',
      tag: 'Private AI',
    },
    {
      icon: Database,
      title: isAr ? 'استمرارية أعمال فائقة التوافر' : 'Zero-Downtime Multi-AZ Mesh',
      desc: isAr
        ? 'توزيع البيانات عبر مناطق توافر متعددة تضمن استمرارية بنسبة 99.99% مع تكرار لحظي وفك ارتباط مرن بين الخدمات.'
        : 'Multi-region failover mesh with real-time replication, geo-redundancy, and sub-10ms intra-region latency benchmarks.',
      tag: '99.99% SLA',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="sovereign-cloud-section"
      className="relative w-full overflow-hidden bg-transparent py-20 sm:py-32 z-10"
    >
      {/* Background Mux Stream Video Layer with Parallax */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div data-parallax-layer="bg-video" className="w-full h-full will-change-transform">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-55 scale-105"
          />
        </div>

        {/* Ambient Top & Bottom Blending Gradients for Zero-Line Flow */}
        <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#07080f] via-[#07080f]/80 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[#07080f]/40 backdrop-blur-[1px] pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#07080f] via-[#07080f]/85 to-transparent pointer-events-none" />

        {/* Purple Radial Aura */}
        <div
          data-parallax-layer="glow"
          className="w-[1000px] max-w-[95vw] h-[500px] opacity-30 bg-[#8B5CF6] blur-[170px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Main Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div data-parallax-layer="header" className="text-center mb-16 sm:mb-20 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#A78BFA] text-xs font-semibold uppercase tracking-wider mb-4">
            <Lock className="w-3.5 h-3.5" />
            <span>{isAr ? 'البنية التحتية السيادية' : 'Sovereign Infrastructure'}</span>
          </div>
          <h2
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F3EE] mb-5"
            style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
          >
            {isAr ? (
              <>
                هندسة سحابية مصممة للريادة <span className="text-[#8B5CF6]">والسيادة</span>
              </>
            ) : (
              <>
                Engineered for resilience, <span className="text-[#8B5CF6]">built for sovereignty</span>
              </>
            )}
          </h2>
          <p className="text-base sm:text-lg text-white/70 font-normal leading-relaxed">
            {isAr
              ? 'نبني حلولاً مؤتمتة تلبي أعلى معايير الحوكمة السحابية وحماية البيانات في المملكة العربية السعودية، مع تكامل مباشر مع مراكز البيانات المحلية.'
              : 'Enterprise-grade microservices with zero external telemetry leakage, dedicated hardware isolation, and seamless regional cloud integration.'}
          </p>
        </div>

        {/* 3 Pillars Bento Grid */}
        <div data-parallax-layer="pillars" className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {cloudPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                id={`cloud-pillar-${idx}`}
                className="group relative rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 p-7 sm:p-8 transition-all duration-300 hover:border-[#8B5CF6]/50 hover:bg-white/[0.04] hover:shadow-[0_12px_36px_rgba(139,92,246,0.15)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA] group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-white/40 border border-white/10 px-2.5 py-1 rounded-full">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#F5F3EE] mb-3 group-hover:text-[#A78BFA] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-white/50 group-hover:text-white/80 transition-colors">
                  <span className="flex items-center gap-1.5 font-mono">
                    <Activity className="w-3.5 h-3.5 text-[#8B5CF6]" />
                    Active Monitor
                  </span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Bottom Banner */}
        <div
          data-parallax-layer="banner"
          className="relative rounded-3xl bg-gradient-to-r from-black/60 via-[#8B5CF6]/10 to-black/60 backdrop-blur-2xl border border-white/15 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        >
          <div className="max-w-xl text-center md:text-start">
            <h4 className="text-2xl font-bold text-[#F5F3EE] mb-2">
              {isAr ? 'جاهز لترحيل أو بناء أنظمتك السحابية؟' : 'Ready to architect or migrate your infrastructure?'}
            </h4>
            <p className="text-sm text-white/70">
              {isAr
                ? 'فريقنا المتخصص في هندسة النظم المعقدة متاح لتقييم بنيتك الحالية وتصميم بنية مخصصة لاحتياجاتك.'
                : 'Our solutions architects provide tailored security assessments and cloud blueprints tailored to your team.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <LiquidButton
              size="lg"
              onClick={() => onNavigate && onNavigate('contact')}
              className="!rounded-full px-8 py-3 font-semibold text-white bg-[#8B5CF6]/30 border border-[#8B5CF6]/60 shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            >
              {isAr ? 'تواصل مع مهندسينا' : 'Consult Our Engineers'}
            </LiquidButton>
          </div>
        </div>
      </div>
    </section>
  );
};

