import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { RizmMark } from './RizmLogo';

interface RizmStudioPageProps {
  onBackToHome: () => void;
}

export const RizmStudioPage: React.FC<RizmStudioPageProps> = ({ onBackToHome }) => {
  return (
    <div className="relative flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 py-12 z-10 max-w-4xl mx-auto">
      {/* Deep Indigo glow backdrop */}
      <div
        className="w-[550px] max-w-[90vw] h-[360px] opacity-70 bg-[#141B3A] blur-[100px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="liquid-glass rounded-3xl p-8 sm:p-12 border border-[#F5F3EE]/10 shadow-2xl max-w-xl w-full flex flex-col items-center bg-[#0B1026]/70">
        {/* Brand Mark Lockup */}
        <div className="mb-6 flex flex-col items-center">
          <RizmMark size={36} />
          <span
            className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#8B5CF6] mt-3"
            style={{ fontFamily: "'Geist Mono', monospace" }}
          >
            RIZM STUDIO · استوديو رزم
          </span>
        </div>

        {/* Title */}
        <h2
          className="text-3xl sm:text-5xl font-bold text-[#F5F3EE] tracking-tight mb-3"
          style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
        >
          Coming Soon
        </h2>

        <p
          className="text-[#8B5CF6] text-sm font-semibold tracking-wide uppercase mb-4"
          style={{ fontFamily: "'Geist Mono', monospace" }}
        >
          SOFTWARE · AUTOMATION · AI AGENTS
        </p>

        {/* Brand DNA description */}
        <p className="text-[#F5F3EE]/80 text-sm sm:text-base leading-relaxed mb-4 max-w-md text-center">
          We build the software that actually runs the business, and automate the work that should have stopped being manual years ago.
        </p>

        {/* Arabic Brand Tagline from DNA */}
        <p
          className="text-[#F5F3EE]/60 text-xs sm:text-sm leading-relaxed mb-8 max-w-md text-center font-arabic-brand"
          dir="rtl"
        >
          مربّع ناقص، وقطعة تُكمله. حلول ذكية وعملية مصممة للشركات في المملكة العربية السعودية.
        </p>

        {/* Return Button */}
        <button
          type="button"
          onClick={onBackToHome}
          className="btn-rizm-secondary flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#F5F3EE] hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Home</span>
        </button>
      </div>
    </div>
  );
};
