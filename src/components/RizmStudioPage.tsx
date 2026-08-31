import React from 'react';

interface RizmStudioPageProps {
  onBackToHome?: () => void;
}

export const RizmStudioPage: React.FC<RizmStudioPageProps> = ({ onBackToHome }) => {
  return (
    <div className="relative z-20 flex-1 flex flex-col items-center justify-center min-h-[70vh] w-full px-4 py-16">
      {/* Ambient aurora glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-[800px] h-[50vh] bg-[#8B5CF6]/20 blur-[120px] pointer-events-none -z-10 rounded-full"
        aria-hidden="true"
      />

      {/* Coming Soon title & information */}
      <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto">
        <span className="text-xs font-mono uppercase tracking-[0.3em] text-[#8B5CF6] mb-4">
          RIZM STUDIO · استوديو رزم
        </span>
        <h1
          className="text-center font-black uppercase whitespace-nowrap tracking-[-0.03em] text-white text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none mb-6"
          style={{
            textShadow: '0 0 60px rgba(139, 92, 246, 0.4), 0 0 20px rgba(255, 255, 255, 0.2)',
            fontFamily: "'Geist', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
          }}
        >
          COMING SOON
        </h1>
        <p className="text-base sm:text-lg text-[#F5F3EE]/70 max-w-md mx-auto mb-8 font-light">
          We are preparing our bespoke interactive portfolio, digital transformation case library, and client portal.
        </p>
        {onBackToHome && (
          <button
            type="button"
            onClick={onBackToHome}
            className="px-6 py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-all duration-200 cursor-pointer shadow-lg"
          >
            ← Return to Home
          </button>
        )}
      </div>
    </div>
  );
};


