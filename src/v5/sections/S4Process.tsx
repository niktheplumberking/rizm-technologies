import React from 'react';
import './s4-process.css';

/** S4 Process. Figma: desktop 1371:437 (1440 x 1400), mobile 1383:437 (390 x 1015); dark 1381:631 / 1386:532.
 *  Light-mode tokens in both themes (Figma explicit mode Light in the dark frame), dark adds the hard fill #0b1026.
 *  The planet horizon (seam from S3) rises 110 px above the section on desktop, as in Figma. */
const CARD = {
  title: 'Start with the facts.',
  lead: 'We listen closely, map the real problem, and turn uncertainty into a focused plan.',
  body: 'We align on the problem, the people affected, and the outcome worth pursuing before a solution is chosen.',
};
const STAGES = [
  { w: 'DIRECTION', line: 'We shape the product, workflows, and technical decisions around what the business actually needs.' },
  { w: 'DELIVERY', line: 'We build, connect, and test in focused iterations—keeping progress visible from first sprint to release.' },
  { w: 'MOMENTUM', line: 'We launch with confidence, learn from real use, and keep the system moving as the business grows.' },
];

/** A metallic stage word (the current stage): Figma gradient fill, with a light that sweeps across it on scroll. */
function Metal({ cls }: { cls: string }) {
  return (
    <h3 className={`s4-w s4-w--metal ${cls}`} data-t="2">
      <span className="hl"><span className="s4-wt" data-sheen>DISCOVERY</span></span>
    </h3>
  );
}
/** An outlined stage word (stroke outside, on-inverse 70 %). A faint glint crosses its letters on scroll. */
function Outline({ w, cls }: { w: string; cls: string }) {
  return (
    <h3 className={`s4-w s4-w--line ${cls}`} data-t="2">
      <span className="hl"><span className="s4-wt">{w}<span className="s4-glint" aria-hidden="true" data-sheen>{w}</span></span></span>
    </h3>
  );
}

export function S4Process() {
  return (
    <section id="process" className="sec s4" data-theme="light" data-m-section aria-labelledby="s4-h">
      <h2 id="s4-h" className="sr-only">How we work: Discovery, Direction, Delivery, Momentum</h2>
      {/* full-width layers: horizon ellipse (bleeds into S3 on desktop) + navy body */}
      <span className="s4-horizon d-only" aria-hidden="true" />
      <span className="s4-horizon s4-horizon--m m-only" aria-hidden="true" />
      <span className="s4-body d-only" aria-hidden="true" />
      <span className="s4-body s4-body--m m-only" aria-hidden="true" />

      {/* ---------------- desktop ---------------- */}
      <div className="canvas s4-d d-only">
        <span className="glow s4-glow" data-depth="30" />
        <Metal cls="s4-w1" />
        <div className="s4-card" data-t="4">
          <p className="s4-card-t">{CARD.title}</p>
          <p className="s4-card-l">{CARD.lead}</p>
          <p className="s4-card-b">{CARD.body}</p>
        </div>
        {STAGES.map((s, i) => (
          <React.Fragment key={s.w}>
            <Outline w={s.w} cls={`s4-w${i + 2}`} />
            <p className={`s4-line s4-line${i + 2}`} data-t="3">{s.line}</p>
          </React.Fragment>
        ))}
      </div>

      {/* ---------------- mobile ---------------- */}
      <div className="mcol s4-m m-only">
        <Metal cls="s4m-w1" />
        <div className="s4-card s4m-card" data-t="4">
          <p className="s4-card-t">{CARD.title}</p>
          <p className="s4-card-l">{CARD.lead}</p>
          <p className="s4-card-b">{CARD.body}</p>
        </div>
        {STAGES.map((s, i) => (
          <React.Fragment key={s.w}>
            <Outline w={s.w} cls={`s4m-w s4m-w${i + 2}`} />
            <p className={`s4m-line s4m-line${i + 2}`} data-t="3">{s.line}</p>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
export default S4Process;
