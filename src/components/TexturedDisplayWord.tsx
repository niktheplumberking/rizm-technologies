import React from 'react';

export interface TexturedDisplayWordProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
  align?: 'left' | 'right';
  showHighlight?: boolean;
  blurPx?: number;
}

export const TexturedDisplayWord: React.FC<TexturedDisplayWordProps> = ({
  text,
  className = '',
  style,
  align = 'left',
  showHighlight = true,
  blurPx = 1.6,
}) => {
  const isArabicText = /[\u0600-\u06FF]/.test(text);

  return (
    <div
      className={`relative w-fit overflow-visible select-none ${className}`}
      dir={isArabicText ? 'rtl' : 'ltr'}
    >
      {/* Base Neutral Grey/Silver Metallic Text Layer (Exact Section 2 RIZM rendering) */}
      <span
        className={`block font-black leading-none select-none ${
          isArabicText
            ? 'text-right tracking-normal'
            : align === 'right'
            ? 'text-right uppercase tracking-[-0.06em]'
            : 'text-left uppercase tracking-[-0.06em]'
        }`}
        style={{
          fontFamily: isArabicText
            ? "'IBM Plex Sans Arabic', 'Geist', 'Plus Jakarta Sans', sans-serif"
            : "'Geist', 'Plus Jakarta Sans', -apple-system, sans-serif",
          color: 'transparent',
          WebkitTextFillColor: 'transparent',
          WebkitTextStroke: isArabicText ? '0.5px rgba(210, 215, 230, 0.15)' : '0.75px rgba(210, 215, 230, 0.12)',
          backgroundImage:
            'linear-gradient(180deg, rgba(185, 192, 208, 0.62) 0%, rgba(125, 132, 150, 0.38) 48%, rgba(55, 60, 78, 0.16) 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          filter: `blur(${blurPx}px) drop-shadow(0px 4px 18px rgba(0, 0, 0, 0.5))`,
          ...style,
        }}
      >
        {text}
      </span>

      {/* Mouse-Follow Radial Metallic Highlight Overlay (Exact Section 2 RIZM rendering) */}
      {showHighlight && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 block font-black leading-none select-none pointer-events-none ${
            isArabicText
              ? 'text-right tracking-normal'
              : align === 'right'
              ? 'text-right uppercase tracking-[-0.06em]'
              : 'text-left uppercase tracking-[-0.06em]'
          }`}
          style={{
            fontFamily: isArabicText
              ? "'IBM Plex Sans Arabic', 'Geist', 'Plus Jakarta Sans', sans-serif"
              : "'Geist', 'Plus Jakarta Sans', -apple-system, sans-serif",
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
            backgroundImage:
              'radial-gradient(circle 220px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 255, 255, 0.45) 0%, rgba(180, 180, 190, 0.18) 20%, transparent 45%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            filter: `blur(${blurPx}px)`,
            mixBlendMode: 'screen',
            ...style,
          }}
        >
          {text}
        </span>
      )}
    </div>
  );
};
