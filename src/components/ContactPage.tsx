import React from 'react';
import { ArrowLeft, Mail, MapPin, Globe } from 'lucide-react';
import { RizmMark } from './RizmLogo';

interface ContactPageProps {
  onBackToHome: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onBackToHome }) => {
  return (
    <div className="relative flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 py-12 z-10 max-w-4xl mx-auto">
      {/* Background glow */}
      <div
        className="w-[550px] max-w-[90vw] h-[360px] opacity-70 bg-[#141B3A] blur-[100px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="liquid-glass rounded-3xl p-8 sm:p-12 border border-[#F5F3EE]/10 shadow-2xl max-w-xl w-full flex flex-col items-center bg-[#0B1026]/70">
        {/* Brand Mark Lockup */}
        <div className="mb-5 flex flex-col items-center">
          <RizmMark size={32} />
          <span
            className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#8B5CF6] mt-2.5"
            style={{ fontFamily: "'Geist Mono', monospace" }}
          >
            RIZM · تواصل معنا
          </span>
        </div>

        {/* Title */}
        <h2
          className="text-3xl sm:text-5xl font-bold text-[#F5F3EE] tracking-tight mb-3"
          style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
        >
          Get in Touch
        </h2>

        {/* Subtitle */}
        <p className="text-[#F5F3EE]/80 text-sm sm:text-base leading-relaxed mb-6 max-w-md text-center">
          We partner with Saudi enterprises to design, build, and deploy smart digital transformation and AI workflow systems.
        </p>

        {/* Contact details cards */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          <div className="p-3.5 rounded-2xl bg-[#141B3A]/60 border border-[#F5F3EE]/10 flex flex-col items-center gap-1.5">
            <Mail className="w-4 h-4 text-[#8B5CF6]" />
            <span className="text-[11px] font-mono text-[#F5F3EE]/50 uppercase">Email</span>
            <span className="text-xs font-mono font-medium text-[#F5F3EE]">name@rizm.sa</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#141B3A]/60 border border-[#F5F3EE]/10 flex flex-col items-center gap-1.5">
            <Globe className="w-4 h-4 text-[#8B5CF6]" />
            <span className="text-[11px] font-mono text-[#F5F3EE]/50 uppercase">Web</span>
            <span className="text-xs font-mono font-medium text-[#F5F3EE]">rizm.sa</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#141B3A]/60 border border-[#F5F3EE]/10 flex flex-col items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#8B5CF6]" />
            <span className="text-[11px] font-mono text-[#F5F3EE]/50 uppercase">Region</span>
            <span className="text-xs font-mono font-medium text-[#F5F3EE]">Saudi Arabia</span>
          </div>
        </div>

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
