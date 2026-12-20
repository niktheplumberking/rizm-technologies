import React from 'react';
import { BlockButton } from '../ui/BlockButton';
import { MiniCube } from '../ui/Cube';
import { t, isAr } from '../i18n/lang';
import './s8-studio.css';

/** S8 RIZM Studio. Figma: desktop 1375:437 (1440 x 1360), mobile 1385:437 (390 x 1900); dark 1381:812 / 1386:678.
 *  Section fill = --copper-tint (cream #f1e7d3 / ink #1b1a2e). The seam is the previous (navy, explicit Light) section. */

const LEAD = t.s8.lead;
const CAPTION = t.s8.caption;
const CARDS = t.s8.cards;

/* Card boxes: centre of the Figma rotated bounding box, card size, CSS rotation (Figma rotation is counter-clockwise). */
type Box = { cx: number; cy: number; w: number; h: number; r: number };
const DESK: Box[] = [
  { cx: 220.877, cy: 844.475, w: 225, h: 326, r: -3 },
  { cx: 479.027, cy: 997.079, w: 235.8, h: 221.6, r: 3 },
  { cx: 731.697, cy: 854.492, w: 216, h: 254, r: -2 },
  { cx: 976.444, cy: 1008.507, w: 225, h: 252.2, r: 2.5 },
  { cx: 1226.315, cy: 864.48, w: 216, h: 281, r: -3 },
];
const MOB: Box[] = [
  { cx: 149.74, cy: 605.56, w: 250, h: 276, r: -2 },
  { cx: 241.48, cy: 857.8, w: 250, h: 197, r: 2 },
  { cx: 148.54, cy: 1104.08, w: 250, h: 207, r: -2 },
  { cx: 240.79, cy: 1357.79, w: 250, h: 237, r: 2 },
  { cx: 149.32, cy: 1606.57, w: 250, h: 252, r: -2 },
];
/** Desktop cards sit in a band from Figma y 660 (the stagger's trigger box; the band is drawn RAISE higher than Figma so the
 *  section fits a laptop screen), mobile ones in the column from 0. The tilt is a CSS
 *  variable, so motion.ts can clear its inline transform after the entrance without losing it. */
const place = (b: Box, y0: number, W: number): React.CSSProperties => {
  // RTL: the journey reads right to left, so each card is mirrored across the canvas (W wide) and its tilt flips.
  const cx = isAr ? W - b.cx : b.cx, r = isAr ? -b.r : b.r;
  return { left: `${(cx - b.w / 2) / 10}rem`, top: `${(b.cy - b.h / 2 - y0) / 10}rem`, width: `${b.w / 10}rem`, height: `${b.h / 10}rem`, ['--r' as string]: `${r}deg` };
};

/** Desktop fit: the canvas is DH tall (Figma 1360) and the cards band / ribbon sit RAISE design px higher than in Figma. */
const DH = 960;
const RAISE = 250;

const PAY = ['mada', 'visa', 'stc-pay'].map((src, i) => ({ src, alt: t.s8.payAlts[i] }));

/** The five journey cards. `m` = mobile layout (its own Figma sizes), same markup. */
function Cards({ m }: { m?: boolean }) {
  const boxes = m ? MOB : DESK;
  const y0 = m ? 0 : 660;
  const W = m ? 390 : 1440;
  const c = CARDS;
  const t = m ? { 'data-t': '4', 'data-fx': 'toss' } : { 'data-fx': 'toss' };
  return (
    <>
      <article className="s8-card s8-c1" style={place(boxes[0], y0, W)} {...t}>
        <p className="s8-lab">{c.create.label}</p>
        <h3 className="s8-out">{c.create.title}</h3>
        <span className="s8-shot">
          <img className="th-l" src="/v5/art/cube-light.webp" alt="" width={1024} height={1024} loading="lazy" decoding="async" />
          <img className="th-d" src="/v5/art/cube-dark.webp" alt="" width={1024} height={1024} loading="lazy" decoding="async" />
        </span>
        <span className="s8-time mono">{c.create.time}</span>
        <p className="s8-prompt-k mono">{c.create.promptKey}</p>
        <p className="s8-prompt">{c.create.prompt}</p>
        <p className="s8-tools">{c.create.tools}</p>
      </article>
      <article className="s8-card s8-c2" style={place(boxes[1], y0, W)} {...t}>
        <p className="s8-lab">{c.publish.label}</p>
        <h3 className="s8-out">{c.publish.title}</h3>
        <p className="s8-ready">{c.publish.ready}</p>
        <span className="s8-bar" />
        <p className="s8-pct mono" dir="ltr">{c.publish.pct}</p>
        <ul className="s8-chips">{c.publish.chips.map((x) => <li key={x}>{x}</li>)}</ul>
      </article>
      <article className="s8-card s8-c3" style={place(boxes[2], y0, W)} {...t}>
        <p className="s8-lab">{c.ads.label}</p>
        <h3 className="s8-out">{c.ads.title}</h3>
        <p className="s8-big">{c.ads.value}</p>
        <p className="s8-reach">{c.ads.reach}</p>
        <span className="s8-up" dir="ltr">{c.ads.delta}</span>
        {!m && (
          <svg className="s8-spark" viewBox="0 0 182.7 38.7003" aria-hidden="true">
            <path d="M1.35016 37.3502C28.3502 33.7502 37.3502 19.3502 64.3502 22.9502C91.3502 26.5502 109.35 8.55016 136.35 10.3502C154.35 12.1502 167.85 3.15016 181.35 1.35016" fill="none" stroke="var(--copper)" strokeWidth="2.7" strokeLinecap="round" />
          </svg>
        )}
      </article>
      <article className="s8-card s8-c4" style={place(boxes[3], y0, W)} {...t}>
        <p className="s8-lab">{c.agent.label}</p>
        <h3 className="s8-out">{c.agent.title}</h3>
        <p className="s8-agent">{c.agent.agent}</p>
        <p className="s8-msg s8-msg1">{c.agent.msg1}</p>
        <p className="s8-msg s8-paid">{c.agent.paid}</p>
        <p className="s8-msg s8-msg3">{c.agent.msg3}</p>
      </article>
      <article className="s8-card s8-c5" style={place(boxes[4], y0, W)} {...t}>
        <p className="s8-lab">{c.pay.label}</p>
        <h3 className="s8-out">{c.pay.title}</h3>
        <p className="s8-sar">{c.pay.amount}</p>
        <span className="s8-ok">{c.pay.received}</span>
        <p className="s8-conf">{c.pay.confirmed}</p>
        <ul className="s8-pay">
          {PAY.map((p) => (<li key={p.src}><img src={`/v5/s9/${p.src}.webp`} alt={p.alt} loading="lazy" decoding="async" /></li>))}
        </ul>
      </article>
    </>
  );
}

const SEAM_G = (id: string, w: number) => (
  <linearGradient id={id} x1="0" x2={w} y1="0" y2="0" gradientUnits="userSpaceOnUse">
    <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
  </linearGradient>
);
const DSTEP = 'M1440 56H1360V72H1280V32H1200V48H1120V24H1040V32H960V56H880V24H800V48H720V64H640V32H560V48H480V80H400V56H320V24H240V40H160V64H80V88H0';
const MSTEP = 'M390 12H351V32H312V16H273V24H234V40H195V28H156V12H117V20H78V32H39V44H0';

export function S8Studio() {
  return (
    <section id="studio" className="sec s8" data-m-section aria-labelledby="s8-h">
      {/* seam: the navy S7 above, stepped like blocks (forced light tokens = navy in both themes) */}
      <div className="s8-seamw" data-theme="light" aria-hidden="true">
        <svg className="s8-seam d-only" viewBox="0 0 1440 88" preserveAspectRatio="none">
          <defs>{SEAM_G('s8-seam-g', 1440)}</defs>
          <path d={`M0 0H1440V56${DSTEP.slice(DSTEP.indexOf('H1360'))}V0Z`} fill="var(--inverse)" />
          <path d={DSTEP} fill="none" stroke="url(#s8-seam-g)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <svg className="s8-seam s8-seam--m m-only" viewBox="0 0 390 44" preserveAspectRatio="none">
          <defs>{SEAM_G('s8m-seam-g', 390)}</defs>
          <path d={`M0 0H390V12${MSTEP.slice(MSTEP.indexOf('H351'))}V0Z`} fill="var(--inverse)" />
          <path d={MSTEP} fill="none" stroke="url(#s8m-seam-g)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* ---------------- desktop ---------------- */}
      <div className="canvas s8-d d-only">
        <span className="s8-cell" aria-hidden="true" />
        <h2 className="s8-h s8-h--d" id="s8-h" data-t="2">
          <span className="hl">{t.s8.heading[0]}</span>
          <span className="hl s8-h2">{t.s8.heading[1]}</span>
        </h2>
        <p className="s8-lead" data-t="3">{LEAD}</p>
        <div className="s8-cta" data-t="3"><BlockButton href="/studio" width={360} className="s8-bb">{t.s8.cta}</BlockButton></div>
        {/* Figma 1205.82,117.59 and 1042.08,391.27: moved off the lead (now beside the title) into the free space above the
            low cards (2 and 4) */}
        <MiniCube x={420} y={455} size={105} rot={-10} depth={50} />
        <MiniCube x={905} y={480} size={66} rot={8} blur={1.5} depth={35} />

        <svg className="s8-ribbon" viewBox={`0 0 1440 ${DH}`} preserveAspectRatio="none" aria-hidden="true"><g transform={`translate(0 ${-RAISE})`}>
          <path d="M-60 900C85 900 85 830 230 830C370 830 370 1000 510 1000C645 1000 645 840 780 840C915 840 915 1010 1050 1010C1175 1010 1175 850 1300 850C1400 850 1400 960 1500 960"
            fill="none" stroke="var(--copper)" strokeWidth="3" strokeLinecap="round" data-scrub-draw />
          <path d="M-60 900C85 900 85 830 230 830C370 830 370 1000 510 1000C645 1000 645 840 780 840C915 840 915 1010 1050 1010C1175 1010 1175 850 1300 850C1400 850 1400 960 1500 960"
            fill="none" stroke="var(--copper)" strokeOpacity=".12" strokeWidth="26" strokeLinecap="round" data-scrub-draw />
        </g></svg>
        <div className="s8-cards" data-t="4" data-stagger><Cards /></div>
        <p className="s8-cap mono" data-t="5">{CAPTION}</p>
      </div>

      {/* ---------------- mobile ---------------- */}
      <div className="mcol s8-m m-only">
        <span className="s8m-cell" aria-hidden="true" />
        <h2 className="s8-h s8-h--m" data-t="2">
          <span className="hl">{t.s8.heading[0]}</span>
          <span className="hl s8-h2">{t.s8.heading[1]}</span>
        </h2>
        <p className="s8m-lead" data-t="3">{LEAD}</p>
        <div className="s8m-cta" data-t="3"><BlockButton href="/studio" width={260} small className="s8-bb s8m-bb">{t.s8.cta}</BlockButton></div>
        <svg className="s8-ribbon" viewBox="0 0 390 1900" preserveAspectRatio="none" aria-hidden="true">
          <path d="M195 450C195 520 110 520 110 590C110 715 280 715 280 840C280 965 110 965 110 1090C110 1215 280 1215 280 1340C280 1465 110 1465 110 1590C110 1710 195 1710 195 1830"
            fill="none" stroke="var(--copper)" strokeWidth="3" strokeLinecap="round" data-scrub-draw />
          <path d="M195 450C195 520 110 520 110 590C110 715 280 715 280 840C280 965 110 965 110 1090C110 1215 280 1215 280 1340C280 1465 110 1465 110 1590C110 1710 195 1710 195 1830"
            fill="none" stroke="var(--copper)" strokeOpacity=".12" strokeWidth="22" strokeLinecap="round" data-scrub-draw />
        </svg>
        <div className="s8m-cards"><Cards m /></div>
        <p className="s8m-cap mono" data-t="5">{CAPTION}</p>
      </div>
    </section>
  );
}
export default S8Studio;
