import React from 'react';

interface RizmMarkProps {
  size?: number;
  className?: string;
}

/**
 * Official RIZM Brand Mark
 * Built on a 6x6 grid per RIZM Brand Identity Guide V2 (2026):
 * - Full bounding box: 6x6 units
 * - Main L-body (White / Off-White #F5F3EE): (0,0) to (6,3) + (3,3) to (6,6)
 * - Gap: 3x3 units at bottom-left
 * - Detached piece (Indicative Purple #8B5CF6): 2x2 units at bottom-left (0,4 to 2,6) with 1-unit clearance
 */
export const RizmMark: React.FC<RizmMarkProps> = ({ size = 24, className = '' }) => {
  return (
    <div className="brand-lock-ltr inline-flex shrink-0">
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="RIZM Mark"
      >
        {/* Main L-Shape body: 6x6 grid in 24px coordinate space (each unit = 4px) */}
        {/* Top bar (0,0 to 24,12) + Right bar (12,12 to 24,24) */}
        <path
          d="M0 0H24V24H12V12H0V0Z"
          fill="#F5F3EE"
        />
        {/* Detached 2x2 unit piece at (0,16 to 8,24) in Indicative Purple #8B5CF6 */}
        <rect
          x="0"
          y="16"
          width="8"
          height="8"
          fill="#8B5CF6"
        />
      </svg>
    </div>
  );
};

interface RizmLogotypeProps {
  height?: number;
  className?: string;
  showTagline?: boolean;
  onClick?: () => void;
}

/**
 * Official RIZM Logotype Lockup
 * Combines Mark + "rizm" wordmark spaced at 0.5x mark height
 */
export const RizmLogotype: React.FC<RizmLogotypeProps> = ({
  height = 28,
  className = '',
  showTagline = false,
  onClick,
}) => {
  const markSize = height;
  const gap = markSize * 0.5;

  return (
    <div
      onClick={onClick}
      className={`brand-lock-ltr flex items-center select-none ${className}`}
      style={{ gap: `${gap}px` }}
    >
      <RizmMark size={markSize} />
      <div className="flex flex-col justify-center brand-lock-ltr">
        <span
          className="font-bold tracking-[-0.03em] leading-none text-[#F5F3EE] lowercase font-sans"
          style={{ fontSize: `${height * 0.92}px`, fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
        >
          rizm
        </span>
        {showTagline && (
          <span
            className="text-[9px] tracking-[0.2em] uppercase text-[#F5F3EE]/50 font-mono mt-1"
            style={{ fontFamily: "'Geist Mono', monospace" }}
          >
            SOFTWARE · AUTOMATION · AI AGENTS
          </span>
        )}
      </div>
    </div>
  );
};
