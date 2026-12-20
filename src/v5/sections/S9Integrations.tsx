import React from 'react';
import { t } from '../i18n/lang';
import './s9-integrations.css';

/** S9 Integrations. Figma: desktop 1376:437 (1440 x 1300), mobile 1385:489 (390 x 963); dark 1381:866 / 1386:730.
 *  Navy in both themes (explicit Light mode): content in a data-theme="light" layer; the seam keeps the real theme
 *  (its fill is the previous section's --copper-tint). */

type Sat = { key: string; name: string; logo?: string; x: number; y: number; d: string; s: [number, number] };
/* Each link curve starts at the Riyadh pin (Figma vector start point s) and ends under its satellite; translate = pin - s. */
const PIN_D: [number, number] = [762, 962];
const DESK: Sat[] = [
  { key: 'visa', name: 'Visa', logo: 'visa', x: 61, y: 871, s: [642.263, 110.432], d: 'M642.263 110.432C428.263 -10.9011 214.263 -31.5678 0.262623 48.4322' },
  { key: 'mada', name: 'mada', logo: 'mada', x: 152.17, y: 754.42, s: [551.128, 213.734], d: 'M551.128 213.734C367.519 14.6793 183.909 -44.8481 0.299579 35.1519' },
  { key: 'mc', name: 'Mastercard', logo: 'mastercard', x: 397.98, y: 673.27, s: [305.486, 289.3], d: 'M305.486 289.3C203.812 36.1435 102.138 -50.4347 0.463771 29.5653' },
  { key: 'wa', name: 'WhatsApp', x: 924.02, y: 673.27, s: [0.720125, 289.3], d: 'M0.720125 289.3C74.3944 36.1436 148.069 -50.4347 221.743 29.5653' },
  { key: 'stc', name: 'stc pay', logo: 'stc-pay', x: 1169.83, y: 754.42, s: [0.590877, 213.734], d: 'M0.590877 213.734C156.2 14.6793 311.81 -44.8481 467.42 35.1519' },
  { key: 'tabby', name: 'tabby', logo: 'tabby', x: 1261, y: 871, s: [0.40977, 110.432], d: 'M0.40977 110.432C186.41 -10.9011 372.41 -31.5677 558.41 48.4323' },
  { key: 'meta', name: 'Meta', x: 152.17, y: 987.58, s: [551.23, 49.6329], d: 'M551.23 49.6329C367.621 -30.3671 184.011 -12.173 0.40154 104.215' },
  { key: 'tamara', name: 'tamara', logo: 'tamara', x: 1169.83, y: 987.58, s: [0.342917, 49.6328], d: 'M0.342917 49.6328C155.953 -30.3672 311.562 -12.1731 467.172 104.215' },
];
const PIN_M: [number, number] = [220.62, 659.12];
const MOB: Sat[] = [
  { key: 'visa', name: 'Visa', logo: 'visa', x: 20, y: 379, s: [151.028, 269.091], d: 'M151.028 269.091C100.822 51.6774 50.6152 -33.6959 0.408488 12.9708' },
  { key: 'mada', name: 'mada', logo: 'mada', x: 145, y: 345, s: [26.2102, 302.112], d: 'M26.2102 302.112C17.6702 62.0325 9.1302 -34.6742 0.590199 11.9925' },
  { key: 'mc', name: 'Mastercard', logo: 'mastercard', x: 270, y: 379, s: [0.593154, 269.09], d: 'M0.593154 269.09C33.7198 51.6767 66.8465 -33.6966 99.9732 12.97' },
  { key: 'wa', name: 'WhatsApp', x: 20, y: 659, s: [151.088, 30.5002], d: 'M151.088 30.5002C100.881 -16.1665 50.6747 -8.20649 0.46802 54.3802' },
  { key: 'stc', name: 'stc pay', logo: 'stc-pay', x: 270, y: 659, s: [0.489263, 30.5014], d: 'M0.489263 30.5014C33.6159 -16.1653 66.7426 -8.20529 99.8693 54.3814' },
  { key: 'tabby', name: 'tabby', logo: 'tabby', x: 20, y: 759, s: [151.179, 19.1691], d: 'M151.179 19.1691C100.973 -27.4976 50.766 13.7957 0.559288 143.049' },
  { key: 'tamara', name: 'tamara', logo: 'tamara', x: 145, y: 789, s: [26.219, 17.2746], d: 'M26.219 17.2746C17.679 -29.392 9.13902 21.9013 0.59902 171.155' },
  { key: 'meta', name: 'Meta', x: 270, y: 759, s: [0.489263, 19.1692], d: 'M0.489263 19.1692C33.6159 -27.4975 66.7426 13.7959 99.8693 143.049' },
];
/* Desktop fit (Figma canvas 1300 tall -> DH): the globe, orbits, links and satellites are drawn K of their Figma size
 * vertically around the Riyadh pin (the globe and orbits uniformly, the satellites keep their x so the edges stay), then
 * the whole group is raised LIFT. Mobile keeps Figma. */
const DH = 955, K = 0.85, LIFT = 120;
const fy = (y: number) => PIN_D[1] + (y - PIN_D[1]) * K - LIFT;
const fx = (x: number) => PIN_D[0] + (x - PIN_D[0]) * K;
const tr = (pin: [number, number], s: [number, number]) => `translate(${(pin[0] - s[0]).toFixed(3)} ${(pin[1] - s[1]).toFixed(3)})`;
/* parallax depth + float per satellite: small (the link ends sit under the satellite's centre, so they stay covered) */
const DEPTH = [12, 9, 14, 11, 13, 10, 8, 12];

const LEAD = t.s9.lead;
const NOTE = t.s9.note;
/** tool names (img alt or word) by key, from the page language; the dictionary lists them in DESK order */
const NAME = Object.fromEntries(DESK.map((s, i) => [s.key, t.s9.tools[i]]));

function Satellites({ list, m }: { list: Sat[]; m?: boolean }) {
  return (
    <ul className={m ? 's9m-sats' : 's9-sats'} aria-label={t.s9.toolsAria}>
      {list.map((s, i) => (
        <li key={s.key} className={`s9-sat s9-sat--${s.key}`} style={{ left: `${s.x / 10}rem`, top: `${(m ? s.y : fy(s.y + 29) - 29) / 10}rem` }} data-depth={DEPTH[i]} data-t="5">
          <span className="s9-sat-in" style={{ animationDelay: `${-(i * 0.83) % 4}s`, animationDuration: `${4.6 + (i % 3) * 0.7}s` }}>
            {s.logo ? <img src={`/v5/s9/${s.logo}.webp`} alt={NAME[s.key]} loading="lazy" decoding="async" /> : <span className="s9-word">{NAME[s.key]}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function S9Integrations() {
  return (
    <section id="integrations" className="sec s9" data-m-section aria-labelledby="s9-h">
      <div className="s9-in" data-theme="light">
        {/* ---------------- desktop ---------------- */}
        <div className="canvas s9-d d-only">
          <span className="glow s9-glow" data-depth="20" />
          <img className="deco s9-globe" src="/v5/s9/globe.webp" alt="" width={1280} height={800} loading="lazy" decoding="async" />
          <span className="deco s9-fade" />
          <h2 className="s9-h s9-h--d" id="s9-h" data-t="2">
            <span className="hl">{t.s9.heading[0]}</span>
            <span className="hl s9-h2">{t.s9.heading[1]}</span>
          </h2>
          <p className="s9-lead" data-t="3">{LEAD}</p>
          <svg className="s9-art" viewBox={`0 0 1440 ${DH}`} preserveAspectRatio="none" aria-hidden="true" data-depth="10">
            <ellipse cx={fx(720)} cy={fy(900)} rx={599.5 * K} ry={219.5 * K} fill="none" stroke="#A78BFA" strokeOpacity=".35" strokeDasharray="3 6" />
            <ellipse cx={fx(720)} cy={fy(900)} rx={479.5 * K} ry={159.5 * K} fill="none" stroke="#A78BFA" strokeOpacity=".25" strokeDasharray="3 6" />
          </svg>
          <svg className="s9-art" viewBox={`0 0 1440 ${DH}`} preserveAspectRatio="none" aria-hidden="true">
            <g transform={`translate(0 ${PIN_D[1] - LIFT}) scale(1 ${K}) translate(0 ${-PIN_D[1]})`}>
              {DESK.map((s) => <path key={s.key} d={s.d} transform={tr(PIN_D, s.s)} fill="none" stroke="#B899FF" strokeOpacity=".55" strokeWidth="1.5" data-draw />)}
            </g>
          </svg>
          <Satellites list={DESK} />
          <span className="s9-pin-glow" aria-hidden="true" />
          <span className="s9-pin" aria-hidden="true" />
          <p className="s9-note" data-t="3">{NOTE}</p>
        </div>

        {/* ---------------- mobile ---------------- */}
        <div className="mcol s9-m m-only">
          <h2 className="s9-h s9-h--m" data-t="2">
            <span className="hl">{t.s9.heading[0]}</span>
            <span className="hl s9-h2">{t.s9.heading[1]}</span>
          </h2>
          <p className="s9m-lead" data-t="3">{LEAD}</p>
          <img className="deco s9m-globe" src="/v5/s9/globe.webp" alt="" width={1280} height={800} loading="lazy" decoding="async" />
          <span className="deco s9m-fade" />
          <svg className="s9-art" viewBox="0 0 390 963" preserveAspectRatio="none" aria-hidden="true">
            {MOB.map((s) => <path key={s.key} d={s.d} transform={tr(PIN_M, s.s)} fill="none" stroke="#B899FF" strokeOpacity=".55" strokeWidth="1.2" data-draw />)}
          </svg>
          <Satellites list={MOB} m />
          <span className="s9-pin s9m-pin" aria-hidden="true" />
          <p className="s9m-note" data-t="3">{NOTE}</p>
        </div>
      </div>

      {/* ---------------- seams (previous section colour, real theme) ---------------- */}
      <svg className="s9-seam d-only" viewBox="0 0 1440 84" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="s9-seam-g" x1="0" x2="1440" y1="50.4" y2="50.4" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
        </linearGradient></defs>
        <path d="M0 0H1440V21C1080 21 1080 79.8 720 79.8C360 79.8 360 33.6 0 33.6V0Z" fill="var(--copper-tint)" />
        <path d="M1440 21C1080 21 1080 79.8 720 79.8C360 79.8 360 33.6 0 33.6" fill="none" stroke="url(#s9-seam-g)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className="s9-seam s9-seam--m m-only" viewBox="0 0 390 40" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="s9m-seam-g" x1="0" x2="390" y1="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
        </linearGradient></defs>
        <path d="M0 0H390V10C292.5 10 292.5 38 195 38C97.5 38 97.5 16 0 16V0Z" fill="var(--copper-tint)" />
        <path d="M390 10C292.5 10 292.5 38 195 38C97.5 38 97.5 16 0 16" fill="none" stroke="url(#s9m-seam-g)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </section>
  );
}
export default S9Integrations;
