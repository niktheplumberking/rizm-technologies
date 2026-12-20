import React from 'react';
import './s7-trust.css';

/** S7 Trust. Figma: desktop 1374:437 (1440 x 1230), mobile 1383:553 (390 x 1240); dark 1381:775 / 1386:648.
 *  Navy in both themes (explicit Light mode in Figma): the content sits in a data-theme="light" layer; the seam keeps
 *  the real theme, because its fill is the previous section's colour (--field-2). */

type Seal = { code: string[]; title: string; body: string; x: number; y: number };
/** Desktop seals ride the planet rim (Figma circle centre 720,1690, r 1040): Figma frame x/y. The desktop canvas is 122 px
 *  shorter than Figma (fit to a laptop screen): everything from the seals down is raised by LIFT, the title by 40. */
const LIFT = 122;
const DH = 920;
const SEALS: Seal[] = [
  { code: ['PDPL'], title: 'Data protection', body: 'Clear roles. Only the data you need.', x: 74.44, y: 763.8 },
  { code: ['NCA'], title: 'Cybersecurity', body: 'Controls appropriate to your project.', x: 307.06, y: 648.72 },
  { code: ['CST'], title: 'Hosting & operations', body: 'Processing locations and responsibilities.', x: 539.69, y: 591.7 },
  { code: ['ZATCA', 'SAMA'], title: 'Invoicing & payments', body: 'Integrations with defined requirements.', x: 772.31, y: 591.7 },
  { code: ['COMMERCE', 'PDPL'], title: 'Responsible marketing', body: 'Accurate content and appropriate consent.', x: 1004.94, y: 648.72 },
  { code: ['SDAIA'], title: 'Responsible AI', body: 'Approved knowledge. Permissions. Oversight.', x: 1237.56, y: 763.8 },
];
/** Mobile grid (Figma 1383:558 ...): two columns, three rows. */
const MPOS = [[57, 334], [237, 334], [57, 604], [237, 604], [57, 834], [237, 834]];

const LEAD = 'Data protection, security, and sector requirements inform the project from the start.';
const NOTE = 'Requirements are assessed against our role, the client’s sector, and the service scope. Registrations and certifications require verified evidence; a test report is not a certification.';

/** A point on a circle, angle in degrees from straight up, clockwise (screen y down). */
const pt = (cx: number, cy: number, r: number, a: number) => {
  const t = (a * Math.PI) / 180;
  return [+(cx + r * Math.sin(t)).toFixed(2), +(cy - r * Math.cos(t)).toFixed(2)];
};
/** Clockwise arc over the top of the circle from angle a0 to a1. */
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1);
  return `M${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};

/* Shooting star geometry.
 * Desktop: the seals sit centred ON the rim (r 1040), 128 across, so they reach r 1104 and their glow ~r 1120. The star
 * flies a concentric arc at r 1124, just outside the seals (20 px clear of their rings, 120+ px below the lead text),
 * so it hugs the planet edge from horizon to horizon without ever crossing a seal or a label. The angles are set so the
 * head enters the screen when the rim enters the viewport and leaves as the rim scrolls out (scrub range of motion.ts:
 * section top at 75 % -> bottom at 35 %).
 * Mobile: the rim (r 700) runs in the free band between the first and second seal rows, so the star rides the rim
 * itself (as in Figma 1407:472). */
const D = { cx: 720, cy: 1690 - LIFT, r: 1124, rim: 1039, a0: -79, a1: 61 };
const M = { cx: 195, cy: 1234, r: 700, rim: 699, a0: -33, a1: 37 };

/** The comet: glow, a tail that curves with the orbit (radius r), and the white head. Local frame: travel = +x, the
 *  planet centre is below (+y), as MotionPath autoRotate keeps it. Units = design px. */
function Head({ id, r, len, w, glow, dot, blur }: { id: string; r: number; len: number; w: number; glow: number; dot: number; blur: number }) {
  const th = len / r;
  const ex = -(r * Math.sin(th)), ey = r * (1 - Math.cos(th));
  const d = `M${ex.toFixed(1)} ${ey.toFixed(1)}A${r} ${r} 0 0 1 0 0`;
  const W = len + glow + 20;
  const H = glow + Math.max(glow, ey + w * 4.6 + blur * 3);
  return (
    <span className={`s7-head s7-head--${id}`} data-star-head aria-hidden="true">
      <svg viewBox={`${-(len + 20)} ${-glow} ${W} ${H}`} style={{ left: `${-(len + 20 - glow) / 10}rem`, width: `${W / 10}rem`, height: `${H / 10}rem` }}>
        <defs>
          <linearGradient id={`${id}-t1`} x1={ex} x2="0" y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9E7AFA" stopOpacity="0" /><stop offset=".75" stopColor="#C7ADFF" stopOpacity=".7" /><stop offset="1" stopColor="#fff" />
          </linearGradient>
          <linearGradient id={`${id}-t2`} x1={ex} x2="0" y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#9E7AFA" stopOpacity="0" /><stop offset=".75" stopColor="#C7ADFF" stopOpacity=".56" /><stop offset="1" stopColor="#fff" stopOpacity=".8" />
          </linearGradient>
          <radialGradient id={`${id}-g`} cx="0" cy="0" r={glow} gradientUnits="userSpaceOnUse">
            <stop stopColor="#D9C7FF" stopOpacity=".95" /><stop offset="1" stopColor="#8C5CF7" stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-b`} x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation={blur} /></filter>
          <filter id={`${id}-d`} x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation={dot * 0.8} result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <path d={d} stroke={`url(#${id}-t2)`} strokeWidth={w * 4.6} fill="none" strokeLinecap="round" filter={`url(#${id}-b)`} />
        <path d={d} stroke={`url(#${id}-t1)`} strokeWidth={w} fill="none" strokeLinecap="round" />
        <circle r={glow} fill={`url(#${id}-g)`} />
        <circle r={dot} fill="#fff" filter={`url(#${id}-d)`} />
      </svg>
    </span>
  );
}

function SealMark({ code, m }: { code: string[]; m?: boolean }) {
  return (
    <span className={`s7-seal${code.length > 1 ? ' is-2' : ''}`}>
      {!m && (
        <svg className="s7-ring" viewBox="0 0 108 108" aria-hidden="true"><circle cx="54" cy="54" r="53.5" fill="none" stroke="#fff" strokeOpacity=".12" strokeDasharray="2 4" /></svg>
      )}
      <span className="s7-code">{code.map((c) => <span key={c}>{c}</span>)}</span>
    </span>
  );
}

export function S7Trust() {
  return (
    <section id="trust" className="sec s7" data-m-section aria-labelledby="s7-h">
      <div className="s7-in" data-theme="light">
        {/* ---------------- desktop ---------------- */}
        <div className="canvas s7-d d-only">
          <span className="glow s7-glow" data-depth="20" />
          <h2 className="s7-h s7-h--d" id="s7-h" data-t="2">
            <span className="hl">Trust starts</span>
            <span className="hl s7-h2">with how we work.</span>
          </h2>
          <p className="s7-lead" data-t="3">{LEAD}</p>

          <span className="s7-planet" aria-hidden="true" />
          <div className="s7-sky" data-star aria-hidden="true">
            <svg className="s7-sky-svg" viewBox={`0 0 1440 ${DH}`} preserveAspectRatio="none">
              <defs>
                <linearGradient id="s7-rim" x1="-320" x2="1760" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset=".15" stopColor="#8C5CF5" stopOpacity="0" /><stop offset=".5" stopColor="#BFA3FF" /><stop offset=".85" stopColor="#8C5CF5" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="s7-trail" x1="-320" x2="1760" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset=".1" stopColor="#D9C7FF" stopOpacity="0" /><stop offset=".3" stopColor="#E4D8FF" stopOpacity=".7" /><stop offset=".7" stopColor="#E4D8FF" stopOpacity=".7" /><stop offset=".9" stopColor="#D9C7FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle cx={D.cx} cy={D.cy} r={D.rim} fill="none" stroke="url(#s7-rim)" strokeWidth="2" />
              {/* the rim lights up behind the star as it passes (motion.ts draws data-star-tail with the head) */}
              <path className="s7-trail" d={arc(D.cx, D.cy, D.rim, D.a0, D.a1)} fill="none" stroke="url(#s7-trail)" strokeWidth="2" data-star-tail />
              <path d={arc(D.cx, D.cy, D.r, D.a0, D.a1)} fill="none" stroke="none" data-star-path />
            </svg>
            <Head id="s7d" r={D.r} len={280} w={3.5} glow={60} dot={6} blur={6} />
          </div>
          {/* the planet fades into flat --inverse at the very bottom, so S8's stepped navy seam continues it without a band */}
          <span className="s7-base" aria-hidden="true" />

          <ul className="s7-seals" data-t="5" data-stagger>
            {SEALS.map((s) => (
              <li key={s.title} className="s7-item" style={{ left: `${s.x / 10}rem`, top: `${(s.y - 591.7) / 10}rem` }}>
                <SealMark code={s.code} />
                <h3 className="s7-title">{s.title}</h3>
                <p className="s7-body">{s.body}</p>
              </li>
            ))}
          </ul>
          <p className="s7-note" data-t="3">{NOTE}</p>
        </div>

        {/* ---------------- mobile ---------------- */}
        <div className="mcol s7-m m-only">
          <h2 className="s7-h s7-h--m" data-t="2">
            <span className="hl">Trust starts</span>
            <span className="hl s7-h2">with how we work.</span>
          </h2>
          <p className="s7m-lead" data-t="3">{LEAD}</p>
          <span className="s7m-planet" aria-hidden="true" />
          <div className="s7m-sky" data-star aria-hidden="true">
            <svg className="s7-sky-svg" viewBox="0 0 390 1240" preserveAspectRatio="none">
              <defs>
                <linearGradient id="s7m-rim" x1="-505" x2="895" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset=".1" stopColor="#8C5CF5" stopOpacity="0" /><stop offset=".5" stopColor="#BFA3FF" /><stop offset=".9" stopColor="#8C5CF5" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="s7m-trail" x1="-505" x2="895" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset=".22" stopColor="#D9C7FF" stopOpacity="0" /><stop offset=".4" stopColor="#E4D8FF" stopOpacity=".7" /><stop offset=".6" stopColor="#E4D8FF" stopOpacity=".7" /><stop offset=".78" stopColor="#D9C7FF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle cx={M.cx} cy={M.cy} r={M.rim} fill="none" stroke="url(#s7m-rim)" strokeWidth="2" />
              <path className="s7-trail" d={arc(M.cx, M.cy, M.rim, M.a0, M.a1)} fill="none" stroke="url(#s7m-trail)" strokeWidth="2" data-star-tail />
              <path d={arc(M.cx, M.cy, M.r, M.a0, M.a1)} fill="none" stroke="none" data-star-path />
            </svg>
            <Head id="s7m" r={M.r} len={267} w={2.5} glow={35} dot={4.5} blur={4} />
          </div>
          <span className="s7-base s7m-base" aria-hidden="true" />
          <ul className="s7m-seals">
            {SEALS.map((s, i) => (
              <li key={s.title} className="s7m-item" data-t="5" style={{ left: `${MPOS[i][0] / 10}rem`, top: `${MPOS[i][1] / 10}rem` }}>
                <SealMark code={s.code} m />
                <h3 className="s7-title">{s.title}</h3>
                <p className="s7-body">{s.body}</p>
              </li>
            ))}
          </ul>
          <p className="s7m-note" data-t="3">{NOTE}</p>
        </div>
      </div>

      {/* ---------------- seams (previous section colour, real theme) ---------------- */}
      <svg className="s7-seam d-only" viewBox="0 0 1440 84" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="s7-seam-g" x1="0" x2="1440" y1="46.2" y2="46.2" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
        </linearGradient></defs>
        <path d="M0 0H1440V75.6C1080 75.6 1080 16.8 720 16.8C360 16.8 360 63 0 63V0Z" fill="var(--field-2)" />
        <path d="M1440 75.6C1080 75.6 1080 16.8 720 16.8C360 16.8 360 63 0 63" fill="none" stroke="url(#s7-seam-g)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className="s7-seam s7-seam--m m-only" viewBox="0 0 390 40" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="s7m-seam-g" x1="0" x2="390" y1="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
        </linearGradient></defs>
        <path d="M0 0H390V36C292.5 36 292.5 8 195 8C97.5 8 97.5 30 0 30V0Z" fill="var(--field-2)" />
        <path d="M390 36C292.5 36 292.5 8 195 8C97.5 8 97.5 30 0 30" fill="none" stroke="url(#s7m-seam-g)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </section>
  );
}
export default S7Trust;
