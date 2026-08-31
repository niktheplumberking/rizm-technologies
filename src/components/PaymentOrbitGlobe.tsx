import React, { useEffect, useRef } from "react";
import { Globe } from "./ui/globe";

export interface PaymentIntegration {
  name: string;
  nameAr?: string;
  category: "local" | "cards" | "platforms";
  logo: string;
  orbit: 0 | 1 | 2;
  phase: number;
  primaryOnMobile?: boolean;
}

const ORBITS = [
  { rx: 0.47, ry: 0.28, tilt: -15, duration: 34, direction: 1 },
  { rx: 0.39, ry: 0.38, tilt: 28, duration: 27, direction: -1 },
  { rx: 0.54, ry: 0.45, tilt: 64, duration: 42, direction: 1 },
] as const;

export const PAYMENT_INTEGRATIONS: PaymentIntegration[] = [
  // Orbit 0: Local Saudi Rails & Wallets
  {
    name: "mada",
    nameAr: "مدى",
    category: "local",
    logo: "/assets/payments/mada.svg",
    orbit: 0,
    phase: 0.05,
    primaryOnMobile: true,
  },
  {
    name: "SADAD",
    nameAr: "سداد",
    category: "local",
    logo: "/assets/payments/sadad.svg",
    orbit: 0,
    phase: 0.3,
    primaryOnMobile: true,
  },
  {
    name: "STC Bank",
    nameAr: "بنك إس تي سي",
    category: "local",
    logo: "/assets/payments/stc-bank.svg",
    orbit: 0,
    phase: 0.55,
    primaryOnMobile: true,
  },
  {
    name: "Samsung Pay",
    nameAr: "سامسونج باي",
    category: "local",
    logo: "/assets/payments/samsung-pay.svg",
    orbit: 0,
    phase: 0.8,
    primaryOnMobile: false,
  },

  // Orbit 1: Cards & Device Payments
  {
    name: "Apple Pay",
    nameAr: "آبل باي",
    category: "cards",
    logo: "/assets/payments/apple-pay.svg",
    orbit: 1,
    phase: 0.12,
    primaryOnMobile: true,
  },
  {
    name: "Visa",
    nameAr: "فيزا",
    category: "cards",
    logo: "/assets/payments/visa.svg",
    orbit: 1,
    phase: 0.37,
    primaryOnMobile: true,
  },
  {
    name: "Mastercard",
    nameAr: "ماستركارد",
    category: "cards",
    logo: "/assets/payments/mastercard.svg",
    orbit: 1,
    phase: 0.62,
    primaryOnMobile: true,
  },
  {
    name: "American Express",
    nameAr: "أمريكان إكسبريس",
    category: "cards",
    logo: "/assets/payments/amex.svg",
    orbit: 1,
    phase: 0.87,
    primaryOnMobile: false,
  },

  // Orbit 2: BNPL & Payment Platforms
  {
    name: "Tabby",
    nameAr: "تابي",
    category: "platforms",
    logo: "/assets/payments/tabby.svg",
    orbit: 2,
    phase: 0.04,
    primaryOnMobile: true,
  },
  {
    name: "Tamara",
    nameAr: "تمارا",
    category: "platforms",
    logo: "/assets/payments/tamara.svg",
    orbit: 2,
    phase: 0.21,
    primaryOnMobile: true,
  },
  {
    name: "Moyasar",
    nameAr: "ميسر",
    category: "platforms",
    logo: "/assets/payments/moyasar.svg",
    orbit: 2,
    phase: 0.38,
    primaryOnMobile: false,
  },
  {
    name: "Tap Payments",
    nameAr: "تاب للمدفوعات",
    category: "platforms",
    logo: "/assets/payments/tap.svg",
    orbit: 2,
    phase: 0.54,
    primaryOnMobile: false,
  },
  {
    name: "Geidea",
    nameAr: "جيديا",
    category: "platforms",
    logo: "/assets/payments/geidea.svg",
    orbit: 2,
    phase: 0.71,
    primaryOnMobile: false,
  },
  {
    name: "HyperPay",
    nameAr: "هايبر باي",
    category: "platforms",
    logo: "/assets/payments/hyperpay.svg",
    orbit: 2,
    phase: 0.88,
    primaryOnMobile: false,
  },
];

interface PaymentOrbitGlobeProps {
  lang?: "en" | "ar";
}

export const PaymentOrbitGlobe: React.FC<PaymentOrbitGlobeProps> = ({
  lang = "en",
}) => {
  const isAr = lang === "ar";
  const stageRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let frame = 0;
    let visible = true;
    let stageWidth = 0;
    let stageHeight = 0;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const measure = () => {
      const bounds = stage.getBoundingClientRect();
      stageWidth = bounds.width;
      stageHeight = bounds.height;
    };

    const placeNodes = (timeMs: number) => {
      const time = timeMs / 1000;

      PAYMENT_INTEGRATIONS.forEach((integration, index) => {
        const node = nodeRefs.current[index];
        if (!node) return;

        const orbit = ORBITS[integration.orbit];

        const progress = reducedMotion.matches
          ? integration.phase
          : integration.phase +
            (time / orbit.duration) * orbit.direction;

        const angle = progress * Math.PI * 2;
        const tilt = orbit.tilt * (Math.PI / 180);

        const rawX = Math.cos(angle) * orbit.rx * stageWidth;
        const rawY = Math.sin(angle) * orbit.ry * stageHeight;

        const x = rawX * Math.cos(tilt) - rawY * Math.sin(tilt);
        const y = rawX * Math.sin(tilt) + rawY * Math.cos(tilt);

        node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

        const depth = (Math.sin(angle) + 1) / 2;
        node.style.opacity = String(depth < 0.25 ? 0.12 : 0.72 + depth * 0.28);
        node.style.zIndex = depth > 0.5 ? "8" : "2";
        node.style.setProperty("--node-scale", String(0.9 + depth * 0.16));
      });
    };

    const tick = (time: number) => {
      placeNodes(time);
      if (visible && !reducedMotion.matches) {
        frame = requestAnimationFrame(tick);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      measure();
      placeNodes(performance.now());
    });

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;

        if (visible) {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(frame);
        }
      },
      { rootMargin: "150px" }
    );

    measure();
    resizeObserver.observe(stage);
    intersectionObserver.observe(stage);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <div
      className="absolute bottom-0 left-1/2 h-[min(150vw,760px)] w-[min(150vw,760px)] sm:h-[min(118vw,1180px)] sm:w-[min(118vw,1180px)] -translate-x-1/2 translate-y-1/2 pointer-events-auto z-[4] select-none"
    >
      {/* Restrained Violet Atmospheric Horizon Glow behind the exposed top edge of the globe */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] rounded-full bg-[#8B5CF6]/14 blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full bg-[#A78BFA]/10 blur-[70px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* COBE globe */}
      <div className="absolute inset-0 pointer-events-auto">
        <Globe className="w-full h-full" />
      </div>

      {/* Invisible Orbital Nodes Stage (Centered over the globe) */}
      <div
        ref={stageRef}
        className="absolute inset-0 pointer-events-none"
      >
        {PAYMENT_INTEGRATIONS.map((integration, index) => (
          <div
            key={integration.name}
            ref={(element) => {
              nodeRefs.current[index] = element;
            }}
            role="img"
            aria-label={
              isAr && integration.nameAr ? integration.nameAr : integration.name
            }
            tabIndex={0}
            className={`payment-orbit-node group absolute left-1/2 top-1/2 pointer-events-auto cursor-pointer focus:outline-none transition-opacity duration-300 ${
              integration.primaryOnMobile ? "block" : "hidden sm:block"
            }`}
          >
            {/* Polished Floating Logo Chip (Desktop: 112-132px x 58-66px, Mobile: 76-92px x 46-54px) */}
            <div
              className="relative flex items-center justify-center w-[82px] h-[48px] sm:w-[108px] sm:h-[56px] lg:w-[124px] lg:h-[62px] rounded-xl sm:rounded-2xl bg-[#0D0E15]/95 border border-white/15 p-2 sm:p-3 shadow-[0_8px_32px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all duration-300 group-hover:scale-125 group-hover:border-[#8B5CF6]/90 group-hover:shadow-[0_0_28px_rgba(139,92,246,0.6)] group-focus:border-[#8B5CF6] group-focus:ring-2 group-focus:ring-[#8B5CF6]/40"
              style={{
                transform: "scale(var(--node-scale, 1))",
              }}
            >
              <img
                src={integration.logo}
                alt=""
                draggable={false}
                className="h-full w-full object-contain pointer-events-none"
              />

              {/* Accessible Tooltip */}
              <div
                className="payment-orbit-tooltip absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 group-focus:opacity-100 group-focus:scale-100 transition-all duration-200 pointer-events-none z-30 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#131520] border border-white/20 text-[#F5F3EE] text-[11px] font-mono shadow-xl"
                role="tooltip"
              >
                {isAr && integration.nameAr
                  ? integration.nameAr
                  : integration.name}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
