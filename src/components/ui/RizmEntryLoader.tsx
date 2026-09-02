import React, { useEffect, useState } from 'react';

const SESSION_STORAGE_KEY = 'rizm-entry-loader-seen';
const PORTAL_PASS_DURATION_MS = 3500;
const REVEAL_DURATION_MS = 700;

export const RizmEntryLoader: React.FC = () => {
  const [isPreviewOverride] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return new URLSearchParams(window.location.search).get('showLoader') === '1';
    } catch {
      return false;
    }
  });

  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('showLoader') === '1' || !sessionStorage.getItem(SESSION_STORAGE_KEY);
    } catch {
      return false;
    }
  });

  const [isRevealing, setIsRevealing] = useState(false);

  useEffect(() => {
    if (!shouldRender) return;

    const revealTimer = window.setTimeout(() => {
      setIsRevealing(true);
    }, PORTAL_PASS_DURATION_MS);

    const unmountTimer = window.setTimeout(() => {
      if (!isPreviewOverride) {
        try {
          sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
        } catch {
          // Storage can be unavailable in restricted browser contexts.
        }
      }
      setShouldRender(false);
    }, PORTAL_PASS_DURATION_MS + REVEAL_DURATION_MS);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [isPreviewOverride, shouldRender]);

  if (!shouldRender) return null;

  return (
    <div
      id="rizm-entry-loader-overlay"
      className={`rizm-entry-loader fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#07080f] select-none will-change-transform ${
        isRevealing ? 'rizm-entry-loader--revealing pointer-events-none' : ''
      }`}
      aria-label="Loading RIZM"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="absolute inset-0 rizm-loader-bg-grid opacity-30 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-1/2 h-[48vh] w-[90vw] max-w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/15 blur-[110px] rizm-loader-glow-breathe pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 -translate-y-5 flex flex-col items-center gap-10 sm:gap-12">
        <svg
          className="rizm-loader-portal-scene"
          viewBox="0 0 360 278"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rizm-loader-violet-face" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#D8B4FE" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
            <filter id="rizm-loader-violet-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <g id="rizm-loader-wire-cube">
              <path d="M0 22 34 5l34 17v40L34 79 0 62V22Z" fill="rgba(245,243,238,.035)" />
              <path d="M0 22 34 39l34-17M34 39v40M0 22v40l34 17 34-17V22L34 5 0 22Z" stroke="rgba(245,243,238,.7)" strokeWidth="1.2" />
              <path d="M0 62 34 45l34 17M34 5v40" stroke="rgba(245,243,238,.25)" strokeWidth=".8" />
            </g>
          </defs>

          <g className="rizm-loader-cube-assembly">
            <use href="#rizm-loader-wire-cube" x="70" y="12" />
            <use href="#rizm-loader-wire-cube" x="138" y="12" />
            <use href="#rizm-loader-wire-cube" x="206" y="12" />
            <use href="#rizm-loader-wire-cube" x="70" y="72" />
            <use href="#rizm-loader-wire-cube" x="138" y="72" />
            <use href="#rizm-loader-wire-cube" x="206" y="72" />
            <use href="#rizm-loader-wire-cube" x="70" y="132" />
            <use href="#rizm-loader-wire-cube" x="138" y="132" />
            <g filter="url(#rizm-loader-violet-glow)">
              <path d="m70 154 34-17 34 17v40l-34 17-34-17v-40Z" fill="url(#rizm-loader-violet-face)" fillOpacity=".82" />
              <path d="m70 154 34 17 34-17M104 171v40m-34-57v40l34 17 34-17v-40l-34-17-34 17Z" stroke="#F5F3EE" strokeOpacity=".88" strokeWidth="1.2" />
            </g>
          </g>

          <g className="rizm-loader-portal">
            <ellipse cx="180" cy="245" rx="91" ry="19" fill="#080A16" stroke="rgba(167,139,250,.8)" strokeWidth="1.5" />
            <ellipse cx="180" cy="245" rx="66" ry="12" fill="#03040A" stroke="rgba(139,92,246,.55)" />
            <ellipse cx="180" cy="245" rx="103" ry="26" stroke="rgba(139,92,246,.22)" strokeDasharray="4 5" />
          </g>
        </svg>

        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2.5 text-[11px] font-mono font-semibold uppercase tracking-[0.42em] text-[#F5F3EE]/90">
            <span className="text-xs text-[#8B5CF6]">✦</span>
            <span>RIZM</span>
            <span className="text-xs text-[#8B5CF6]">✦</span>
          </div>
          <div className="relative h-[2px] w-40 overflow-hidden rounded-full bg-white/10 sm:w-48">
            <div className="rizm-loader-progress-bar absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#F5F3EE] shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
          </div>
        </div>
      </div>
    </div>
  );
};
