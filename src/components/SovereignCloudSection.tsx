import React from "react";
import { ProjectBriefTerminal } from "./ProjectBriefTerminal";
import { PaymentOrbitGlobe } from "./PaymentOrbitGlobe";

interface SovereignCloudSectionProps {
  lang?: "en" | "ar";
  onNavigate?: (page: "home" | "rizm-studio" | "contact") => void;
}

export const SovereignCloudSection: React.FC<SovereignCloudSectionProps> = ({
  lang = "en",
}) => {
  const isAr = lang === "ar";

  return (
    <section
      id="sovereign-cloud-section"
      className="performance-section relative isolate overflow-hidden bg-[#07080F] text-[#F5F3EE] py-16 sm:py-24 min-h-[100dvh]"
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Base color and background image in clipped wrapper */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[#07080F]" />
        <img
          src="/bgplanet.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-85 pointer-events-none"
        />
        {/* Gentle blending only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-28 bg-gradient-to-b from-[#07080F] via-[#07080F]/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-t from-[#07080F] via-[#07080F]/60 to-transparent"
        />
      </div>

      {/* Terminal and header grid - Aligned with previous section horizontal bounds */}
      <div className="relative z-10 w-full px-4 sm:px-12 md:px-16 lg:px-24 xl:px-32 pb-48 sm:pb-64 lg:pb-80">
        {/* Two column grid: Terminal on Left, Title + Subtitle on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center mb-6 sm:mb-8">
          {/* Left Column: Terminal aligned to the left edge */}
          <div className="lg:col-span-7 w-full order-2 lg:order-1 flex justify-start">
            <ProjectBriefTerminal lang={lang} />
          </div>

          {/* Right Column: Title + Subtitle */}
          <div className="lg:col-span-5 flex flex-col justify-center text-center lg:text-start order-1 lg:order-2">
            <h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-3 sm:mb-4 leading-tight"
              style={{
                fontFamily: isAr
                  ? "inherit"
                  : "'Geist', 'Geist Sans', -apple-system, sans-serif",
              }}
            >
              {isAr
                ? "هل لديك استفسار أو مشروع في بالك؟"
                : "Have a question or project in your mind?"}
            </h2>

            <p className="text-white/60 text-sm sm:text-base md:text-lg leading-relaxed">
              {isAr
                ? "املأ النموذج البرمجي على اليسار، ودعنا نساعدك في تنفيذه!"
                : "Fillout the code on the left, and let us help you!"}
            </p>
          </div>
        </div>
      </div>

      {/* Massive Rising Planet & Invisible Payment Orbits Scene */}
      <PaymentOrbitGlobe lang={lang} />
    </section>
  );
};

