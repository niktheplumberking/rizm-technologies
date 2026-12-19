import React from 'react';
import { CONTACT_HREF, waLink } from '../site';
import { Floor } from '../ui/Floor';
import { CubeArt, MiniCube } from '../ui/Cube';
import './s1-hero.css';

const LOGOS = [
  { src: 'court-hub', alt: 'Court Hub', w: 130 },
  { src: 'brain-tech', alt: 'Brain Tech', w: 130 },
  { src: 'dan-cafe', alt: 'Dan Cafe', w: 130 },
  { src: 'hisba', alt: 'Hisba', w: 130 },
  { src: 'health-steps', alt: 'Health Steps', w: 130 },
  { src: 'soot', alt: 'Soot', w: 130 },
];

function Headline({ size }: { size: 'd' | 'm' }) {
  return (
    <h1 className={`h1 h1--${size}`} data-t="2">
      <span className="hl">Your digital</span>
      <span className="hl">transformation</span>
      <span className="hl"><span className="grad">partner.</span></span>
    </h1>
  );
}

const SUB = 'The all in one Saudi businesses solutions platform for smart, cost effective, revenue driving technology integrations.';
const AR = 'نصنع الخطوة اللي بعدها.';

/** S1 Hero. Figma: desktop 1366:438 (1440 x 1060), mobile 1382:438 (390 x 1075); dark 1381:438 / 1386:438. */
export function S1Hero() {
  return (
    <section id="top" className="sec s1" data-m-section data-m-hero aria-label="RIZM">
      {/* ---------------- desktop ---------------- */}
      <div className="canvas s1-d d-only">
        <Floor id="s1f" className="deco s1-floor" />
        <span className="glow s1-glow1" data-depth="30" />
        <span className="glow s1-glow2" data-depth="20" />
        <div className="deco s1-cube" data-t="4" data-fx="nudge" data-g="1" data-depth="40">
          <span className="glow s1-ground" />
          <span className="s1-refl"><span className="s1-refl-in"><CubeArt inset={0.98} flip /></span></span>
          <span className="glow s1-contact" />
          <span className="s1-cube-art" data-tilt="5"><CubeArt inset={0.98} eager /></span>
        </div>
        <MiniCube x={1288.5} y={106.5} size={69} blur={3} depth={60} />
        <MiniCube x={1336.8} y={595.2} size={96} rot={-1} blur={1} depth={45} />
        <MiniCube x={841.2} y={586.8} size={126} rot={-2} depth={35} />
        <MiniCube x={632.4} y={116.4} size={87} rot={4} blur={2.5} depth={55} />

        <div className="s1-copy">
          <Headline size="d" />
          <p className="s1-sub" data-t="3">{SUB}</p>
          <div className="s1-ctas" data-t="3">
            <a className="btn s1-btn" href={CONTACT_HREF} data-magnetic>Schedule a Consult <span className="arr">→</span></a>
            <a className="s1-wa" href={waLink()} target="_blank" rel="noopener noreferrer"><i aria-hidden="true" />Message us on WhatsApp</a>
          </div>
          <p className="s1-ar" lang="ar" dir="rtl" data-t="5">{AR}</p>
        </div>
      </div>

      {/* ---------------- mobile ---------------- */}
      <div className="mcol s1-m m-only">
        <span className="glow s1m-glow" />
        <Headline size="m" />
        <p className="s1m-sub" data-t="3">{SUB}</p>
        <div className="deco s1m-cube" data-t="4" data-fx="nudge" data-g="1">
          <span className="glow s1m-ground" />
          <span className="s1m-refl"><span className="s1m-refl-in"><CubeArt flip /></span></span>
          <span className="glow s1m-contact" />
          <span className="s1m-cube-art"><CubeArt /></span>
        </div>
        <MiniCube x={322.8} y={370.7} size={51} rot={-8} depth={30} />
        <MiniCube x={24.8} y={583.6} size={39} rot={10} blur={1} depth={24} />
        <a className="btn s1m-btn" href={CONTACT_HREF} data-t="3">Schedule a Consult <span className="arr">→</span></a>
        <a className="s1m-wa" href={waLink()} target="_blank" rel="noopener noreferrer" data-t="3"><i aria-hidden="true" />Message us on WhatsApp</a>
        <p className="s1m-ar" lang="ar" dir="rtl" data-t="5">{AR}</p>
      </div>

      {/* ---------------- seam + logo band (forced light tokens = navy band in both themes) ---------------- */}
      <div className="s1-band" data-theme="light">
        <svg className="s1-seam d-only" viewBox="0 0 1440 57" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="s1-seam-g" x1="0" x2="1440" y1="35" y2="35" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
          </linearGradient></defs>
          <path d="M0 56C432 0 1008 0 1440 56H0Z" fill="var(--inverse)" />
          <path d="M0 56C432 0 1008 0 1440 56" fill="none" stroke="url(#s1-seam-g)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <svg className="s1-seam s1-seam--m m-only" viewBox="0 0 390 29" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="s1m-seam-g" x1="0" x2="390" y1="18" y2="18" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
          </linearGradient></defs>
          <path d="M0 28C117 0 273 0 390 28H0Z" fill="var(--inverse)" />
          <path d="M0 28C117 0 273 0 390 28" fill="none" stroke="url(#s1m-seam-g)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="s1-band-in">
          <p className="s1-band-label" data-t="3">Relied on by brands</p>
          <div className="s1-marquee d-only" data-marquee="34" data-t="4" data-fx="fade">
            {[0, 1, 2].map((k) => (
              <ul className="s1-track" data-marquee-track key={k} aria-hidden={k > 0 ? true : undefined}>
                {LOGOS.map((l) => (<li key={l.src}><img src={`/v5/logos/${l.src}.webp`} alt={k ? '' : l.alt} loading="lazy" decoding="async" /></li>))}
              </ul>
            ))}
          </div>
          <ul className="s1m-logos m-only" data-stagger data-t="4">
            {LOGOS.map((l) => (<li key={l.src}><img src={`/v5/logos/${l.src}.webp`} alt={l.alt} loading="lazy" decoding="async" /></li>))}
          </ul>
        </div>
      </div>
    </section>
  );
}
export default S1Hero;
