import React from 'react';

/** Hero perspective floor (Figma 1366:441, 1440 x 420): converging lines + horizon rows in --line at 55 %, faded into
 *  the field at the top. `id` keeps gradient ids unique when used twice (hero + flower ground). */
export function Floor({ id = 'f', className = '' }: { id?: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 420" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-fade`} x1="720" y1="0" x2="720" y2="200" gradientUnits="userSpaceOnUse">
          <stop style={{ stopColor: 'var(--field)' }} />
          <stop offset="1" style={{ stopColor: 'var(--field)', stopOpacity: 0 }} />
        </linearGradient>
        <clipPath id={`${id}-clip`}><rect width="1440" height="420" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`} style={{ stroke: 'var(--line)', fill: 'var(--line)' }}>
        <path opacity="0.55" d="M1960 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M1820 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M1680 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M1540 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M1400 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M1260 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M1120 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M980 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M840 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M700 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M560 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M420 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M280 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M140 0L0 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0V420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L140 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L280 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L420 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L560 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L700 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L840 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L980 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L1120 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L1260 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L1400 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L1540 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L1680 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L1820 420" fill="none" strokeLinecap="round" />
        <path opacity="0.55" d="M0 0L1960 420" fill="none" strokeLinecap="round" />
        <rect opacity="0.55" y="8" width="1440" height="1" stroke="none" />
        <rect opacity="0.55" y="21.5" width="1440" height="1" stroke="none" />
        <rect opacity="0.55" y="39.725" width="1440" height="1" stroke="none" />
        <rect opacity="0.55" y="64.3288" width="1440" height="1" stroke="none" />
        <rect opacity="0.55" y="97.5438" width="1440" height="1" stroke="none" />
        <rect opacity="0.55" y="142.384" width="1440" height="1" stroke="none" />
        <rect opacity="0.55" y="202.919" width="1440" height="1" stroke="none" />
        <rect opacity="0.55" y="284.64" width="1440" height="1" stroke="none" />
        <rect opacity="0.55" y="394.964" width="1440" height="1" stroke="none" />
        <rect width="1440" height="200" fill={`url(#${id}-fade)`} stroke="none" />
      </g>
    </svg>
  );
}
