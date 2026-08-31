import React, { useState, useEffect } from 'react';

const SESSION_STORAGE_KEY = 'rizm-entry-loader-seen';
const DISPLAY_DURATION_MS = 3500;
const FADE_DURATION_MS = 450;

export const RizmEntryLoader: React.FC = () => {
  const [isPreviewOverride] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('showLoader') === '1';
    } catch {
      return false;
    }
  });

  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('showLoader') === '1') {
        return true;
      }
      return !sessionStorage.getItem(SESSION_STORAGE_KEY);
    } catch {
      return false;
    }
  });

  const [isFading, setIsFading] = useState<boolean>(false);

  useEffect(() => {
    if (!shouldRender) return;

    // Trigger smooth fade-out at exactly 3.5s
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, DISPLAY_DURATION_MS);

    // Completely unmount after fade duration and mark session seen (unless preview override is active)
    const unmountTimer = setTimeout(() => {
      if (!isPreviewOverride) {
        try {
          sessionStorage.setItem(SESSION_STORAGE_KEY, 'true');
        } catch {
          // Ignore storage exceptions in restricted environments
        }
      }
      setShouldRender(false);
    }, DISPLAY_DURATION_MS + FADE_DURATION_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, [shouldRender, isPreviewOverride]);

  if (!shouldRender) return null;

  return (
    <div
      id="rizm-entry-loader-overlay"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07080f] overflow-hidden select-none transition-opacity duration-450 ease-out ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Loading Rizm Technologies"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {/* 1. Ambient Background Atmosphere */}
      <div className="absolute inset-0 bg-[#07080f] pointer-events-none" />
      
      {/* Subtle Violet/Indigo Core Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[600px] h-[50vh] rounded-full bg-[#8B5CF6]/15 blur-[100px] rizm-loader-glow-breathe pointer-events-none"
        aria-hidden="true"
      />

      {/* Faint Architectural Grid Lines */}
      <div
        className="absolute inset-0 rizm-loader-bg-grid opacity-30 pointer-events-none"
        aria-hidden="true"
      />

      {/* 2. Main Isometric Cube Assembly Container */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4">
        <div className="relative w-[280px] h-[260px] sm:w-[320px] sm:h-[290px] flex items-center justify-center">
          {/* Isometric SVG Scene */}
          <svg
            viewBox="0 0 400 380"
            className="w-full h-full rizm-loader-scene-float overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Floor Aperture Gradients */}
              <radialGradient id="apertureGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
                <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
              </radialGradient>

              <linearGradient id="apertureRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.8" />
              </linearGradient>

              {/* Monolith Off-White Gradients */}
              <linearGradient id="whiteTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F5F3EE" />
              </linearGradient>

              <linearGradient id="whiteLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E6E3DB" />
                <stop offset="100%" stopColor="#D5D1C7" />
              </linearGradient>

              <linearGradient id="whiteRight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#C4BFAF" />
                <stop offset="100%" stopColor="#AEA897" />
              </linearGradient>

              {/* Signature Violet Cubicle Gradients */}
              <linearGradient id="violetTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C4B5FD" />
                <stop offset="100%" stopColor="#A78BFA" />
              </linearGradient>

              <linearGradient id="violetLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>

              <linearGradient id="violetRight" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6D28D9" />
                <stop offset="100%" stopColor="#5B21B6" />
              </linearGradient>

              {/* Soft Drop Shadow Filter for Violet Glow */}
              <filter id="violetNeonGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* --- Isometric Floor Plane & Aperture --- */}
            <g className="rizm-loader-aperture-group">
              {/* Outer floor grid diamond */}
              <polygon
                points="200,240 330,305 200,370 70,305"
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="1"
                strokeOpacity="0.2"
                strokeDasharray="4 4"
              />

              {/* Radial Energy Bloom in Floor */}
              <ellipse
                cx="200"
                cy="305"
                rx="100"
                ry="50"
                fill="url(#apertureGlow)"
              />

              {/* Aperture Pit / Hole Opening */}
              <polygon
                points="200,265 290,310 200,355 110,310"
                fill="#0B0E1E"
                stroke="url(#apertureRim)"
                strokeWidth="1.5"
              />

              {/* Inner Depth Hole */}
              <polygon
                points="200,280 260,310 200,340 140,310"
                fill="#07080F"
                stroke="#8B5CF6"
                strokeWidth="1"
                strokeOpacity="0.4"
              />
            </g>

            {/* --- Isometric Cube Assembly (3D Monolith) --- */}
            {/* Base Center Pivot: (200, 190) */}
            
            {/* VOXEL 1: Bottom Right (Off-White) */}
            <g className="rizm-loader-voxel rizm-loader-voxel-br">
              {/* Left face */}
              <polygon
                points="200,205 200,250 245,272 245,227"
                fill="url(#whiteLeft)"
                stroke="#FAF8F5"
                strokeWidth="0.5"
                strokeOpacity="0.4"
              />
              {/* Right face */}
              <polygon
                points="245,227 245,272 290,250 290,205"
                fill="url(#whiteRight)"
                stroke="#FAF8F5"
                strokeWidth="0.5"
                strokeOpacity="0.4"
              />
              {/* Top face */}
              <polygon
                points="245,183 290,205 245,227 200,205"
                fill="url(#whiteTop)"
                stroke="#FFFFFF"
                strokeWidth="0.5"
                strokeOpacity="0.6"
              />
            </g>

            {/* VOXEL 2: Bottom Back / Center-Rear (Off-White) */}
            <g className="rizm-loader-voxel rizm-loader-voxel-back">
              {/* Left face */}
              <polygon
                points="155,183 155,228 200,250 200,205"
                fill="url(#whiteLeft)"
                stroke="#FAF8F5"
                strokeWidth="0.5"
                strokeOpacity="0.3"
              />
              {/* Right face */}
              <polygon
                points="200,205 200,250 245,228 245,183"
                fill="url(#whiteRight)"
                stroke="#FAF8F5"
                strokeWidth="0.5"
                strokeOpacity="0.3"
              />
              {/* Top face */}
              <polygon
                points="200,160 245,183 200,205 155,183"
                fill="url(#whiteTop)"
                stroke="#FFFFFF"
                strokeWidth="0.5"
                strokeOpacity="0.5"
              />
            </g>

            {/* VOXEL 3: SIGNATURE LOWER-LEFT CUBICLE (RIZM VIOLET #8B5CF6) */}
            <g className="rizm-loader-voxel rizm-loader-voxel-bl" filter="url(#violetNeonGlow)">
              {/* Left face */}
              <polygon
                points="110,205 110,250 155,272 155,227"
                fill="url(#violetLeft)"
                stroke="#C4B5FD"
                strokeWidth="0.75"
                strokeOpacity="0.6"
              />
              {/* Right face */}
              <polygon
                points="155,227 155,272 200,250 200,205"
                fill="url(#violetRight)"
                stroke="#A78BFA"
                strokeWidth="0.75"
                strokeOpacity="0.6"
              />
              {/* Top face */}
              <polygon
                points="155,183 200,205 155,227 110,205"
                fill="url(#violetTop)"
                stroke="#EDE9FE"
                strokeWidth="0.75"
                strokeOpacity="0.9"
              />
            </g>

            {/* VOXEL 4: Top Tier - Left (Off-White) */}
            <g className="rizm-loader-voxel rizm-loader-voxel-tl">
              {/* Left face */}
              <polygon
                points="110,160 110,205 155,227 155,182"
                fill="url(#whiteLeft)"
                stroke="#FAF8F5"
                strokeWidth="0.5"
                strokeOpacity="0.4"
              />
              {/* Right face */}
              <polygon
                points="155,182 155,227 200,205 200,160"
                fill="url(#whiteRight)"
                stroke="#FAF8F5"
                strokeWidth="0.5"
                strokeOpacity="0.4"
              />
              {/* Top face */}
              <polygon
                points="155,138 200,160 155,182 110,160"
                fill="url(#whiteTop)"
                stroke="#FFFFFF"
                strokeWidth="0.5"
                strokeOpacity="0.8"
              />
            </g>

            {/* VOXEL 5: Top Tier - Right (Off-White) */}
            <g className="rizm-loader-voxel rizm-loader-voxel-tr">
              {/* Left face */}
              <polygon
                points="200,160 200,205 245,227 245,182"
                fill="url(#whiteLeft)"
                stroke="#FAF8F5"
                strokeWidth="0.5"
                strokeOpacity="0.4"
              />
              {/* Right face */}
              <polygon
                points="245,182 245,227 290,205 290,160"
                fill="url(#whiteRight)"
                stroke="#FAF8F5"
                strokeWidth="0.5"
                strokeOpacity="0.4"
              />
              {/* Top face */}
              <polygon
                points="245,138 290,160 245,182 200,160"
                fill="url(#whiteTop)"
                stroke="#FFFFFF"
                strokeWidth="0.5"
                strokeOpacity="0.8"
              />
            </g>

            {/* VOXEL 6: Top Tier - Crown/Apex (Off-White) */}
            <g className="rizm-loader-voxel rizm-loader-voxel-top">
              {/* Left face */}
              <polygon
                points="155,138 155,183 200,205 200,160"
                fill="url(#whiteLeft)"
                stroke="#FAF8F5"
                strokeWidth="0.5"
                strokeOpacity="0.4"
              />
              {/* Right face */}
              <polygon
                points="200,160 200,205 245,183 245,138"
                fill="url(#whiteRight)"
                stroke="#FAF8F5"
                strokeWidth="0.5"
                strokeOpacity="0.4"
              />
              {/* Top face */}
              <polygon
                points="200,115 245,138 200,160 155,138"
                fill="url(#whiteTop)"
                stroke="#FFFFFF"
                strokeWidth="0.75"
                strokeOpacity="0.9"
              />
            </g>

            {/* Subtle Brand Star Badge in Center Convergence */}
            <circle cx="200" cy="160" r="1.5" fill="#8B5CF6" opacity="0.8" />
          </svg>
        </div>

        {/* 3. Refined Technical Typography & Loading Progress */}
        <div className="mt-8 flex flex-col items-center gap-3">
          {/* Brand Mark Text */}
          <div className="flex items-center gap-2.5 text-[11px] font-mono tracking-[0.3em] text-[#F5F3EE]/80 uppercase font-semibold">
            <span className="text-[#8B5CF6] text-xs">✦</span>
            <span>RIZM TECHNOLOGIES</span>
            <span className="text-[#8B5CF6] text-xs">✦</span>
          </div>

          {/* Minimalist Progress Line */}
          <div className="relative w-40 sm:w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div className="rizm-loader-progress-bar absolute left-0 top-0 h-full bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#F5F3EE] rounded-full shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
          </div>
        </div>
      </div>
    </div>
  );
};
