import React, { useState } from 'react';
import { waLink } from '../site';
import { CubeArt } from '../ui/Cube';
import { BlockButton } from '../ui/BlockButton';
import './s11-brief.css';

/* Questions, options, command slugs, WhatsApp message and validation copy: word for word from the old site's
 * src/components/ProjectBriefTerminal.tsx (English). Layout and visible copy: Figma 1378:437 / 1385:564.
 * The initial selections are the ones shown in the Figma frame. */
type Opt = { id: string; label: string; cmd: string };
const PROJECT: Opt[] = [
  { id: 'digital-product', label: 'Website or digital product', cmd: 'website-digital-product' },
  { id: 'business-system', label: 'Business system', cmd: 'business-system' },
  { id: 'ai-automation', label: 'AI automation', cmd: 'ai-automation' },
  { id: 'payment-integration', label: 'Payment integration', cmd: 'payment-integration' },
];
const SOLVE: Opt[] = [
  { id: 'manual-work', label: 'Replace manual work', cmd: 'replace-manual-work' },
  { id: 'connect-systems', label: 'Connect existing systems', cmd: 'connect-existing-systems' },
  { id: 'customer-journey', label: 'Improve the customer journey', cmd: 'improve-customer-journey' },
  { id: 'new-service', label: 'Launch a new service', cmd: 'launch-new-service' },
];
const TIMELINE: Opt[] = [
  { id: 'asap', label: 'As soon as possible', cmd: 'asap' },
  { id: '1-3-months', label: 'Within 1 to 3 months', cmd: '1-to-3-months' },
  { id: 'exploring', label: 'Still exploring', cmd: 'exploring' },
];
const ERROR = 'Select answers for the first two questions to proceed.';

function Group({ name, title, opts, value, set, optional, size }: {
  name: string; title: string; opts: Opt[]; value: string; set: (v: string) => void; optional?: boolean; size: 'd' | 'm';
}) {
  const hid = `s11-${size}-${name}`;
  return (
    <div className={`s11-g s11-g--${name}`} role="group" aria-labelledby={hid}>
      <p className="s11-gq" id={hid}>
        {title}{optional && <span className="s11-opt">{size === 'm' ? '  ' : ''}(optional)</span>}
      </p>
      <ul className="s11-opts">
        {opts.map((o) => {
          const on = value === o.id;
          return (
            <li key={o.id}>
              <button type="button" className={`s11-o${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => set(on ? '' : o.id)}>
                <span className="s11-box" aria-hidden="true" />{o.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Terminal({ size }: { size: 'd' | 'm' }) {
  const [project, setProject] = useState('digital-product');
  const [priority, setPriority] = useState('customer-journey');
  const [timeline, setTimeline] = useState('1-3-months');
  const [error, setError] = useState('');
  const p = PROJECT.find((o) => o.id === project);
  const s = SOLVE.find((o) => o.id === priority);
  const t = TIMELINE.find((o) => o.id === timeline);
  const ready = Boolean(p && s);
  const message = [
    'Hello RIZM, I would like to discuss a new project.',
    `Project type: ${p?.label ?? ''}`,
    `Priority: ${s?.label ?? ''}`,
    t ? `Timeline: ${t.label}` : '',
  ].filter(Boolean).join('\n');
  const clear = <T,>(f: (v: T) => void) => (v: T) => { f(v); setError(''); };
  const run = (e: React.MouseEvent) => { if (!ready) { e.preventDefault(); setError(ERROR); } };
  return (
    <div className={`s11-term s11-term--${size}`} data-t="4" data-fx="scale">
      <div className="s11-bar" aria-hidden="true"><i /><i /><i /><span>rizm brief</span></div>
      <div className="s11-body">
        <p className="s11-prompt"><span>rizm@saudi:~$</span> configure --brief</p>
        <Group name="p" size={size} title="What are you building?" opts={PROJECT} value={project} set={clear(setProject)} />
        <Group name="s" size={size} title="What should this solve?" opts={SOLVE} value={priority} set={clear(setPriority)} />
        <Group name="t" size={size} title="When do you want to move?" opts={TIMELINE} value={timeline} set={setTimeline} optional />
        <div className="s11-run">
          <div className="s11-cmd" aria-live="polite">
            <p>rizm brief</p>
            {p ? <p><b>  --project</b>={p.cmd}</p> : <p className="s11-dim">  # --project=[select above]</p>}
            {s ? <p><b>  --priority</b>={s.cmd}</p> : <p className="s11-dim">  # --priority=[select above]</p>}
            {t && <p><b>  --timeline</b>={t.cmd}</p>}
            {error && <p className="s11-err" role="alert">  # {error}</p>}
          </div>
          <BlockButton href={ready ? waLink(message) : '#contact'} external={ready} small={size === 'm'} onClick={run}
            className={`s11-bb s11-bb--${size}${ready ? '' : ' is-off'}`}>Run brief in WhatsApp</BlockButton>
        </div>
      </div>
    </div>
  );
}

const CTA = 'A website, an application, a system, or an idea waiting to happen. Let’s start a conversation.';

/** S11 Brief (#contact). Figma: desktop 1378:437 (1440 x 1244), mobile 1385:564 (390 x 1513); dark 1381:952 / 1386:805.
 *  The terminal has hard-coded dark colours in both themes (Figma), so it needs no theme override. */
export function S11Brief() {
  return (
    <section id="contact" className="sec s11" data-m-section aria-labelledby="s11-title">
      <svg className="s11-seam d-only" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="s11-seam-g" x1="0" x2="1440" y1="33" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
        </linearGradient></defs>
        <path d="M0 0H1440V54C1080 54 1080 12 720 12C360 12 360 45 0 45V0Z" fill="var(--field)" />
        <path d="M1440 54C1080 54 1080 12 720 12C360 12 360 45 0 45" fill="none" stroke="url(#s11-seam-g)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className="s11-seam s11-seam--m m-only" viewBox="0 0 390 30" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="s11m-seam-g" x1="0" x2="390" y1="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
        </linearGradient></defs>
        <path d="M0 0H390V27C292.5 27 292.5 6 195 6C97.5 6 97.5 22.5 0 22.5V0Z" fill="var(--field)" />
        <path d="M390 27C292.5 27 292.5 6 195 6C97.5 6 97.5 22.5 0 22.5" fill="none" stroke="url(#s11m-seam-g)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* ---------------- desktop ---------------- */}
      <div className="canvas s11-d d-only">
        <span className="glow s11-glow" data-depth="30" aria-hidden="true" />
        <span className="deco s11-cube" data-depth="45" aria-hidden="true">
          <span className="s11-cube-in" data-float="10"><span className="s11-rot"><CubeArt solid={62} /></span></span>
        </span>
        <h2 id="s11-title" className="s11-h2" data-t="2"><span className="hl">Have a question</span><span className="hl s11-mut">or project in your mind?</span></h2>
        <Terminal size="d" />
        <a className="s11-book" href={waLink()} target="_blank" rel="noopener noreferrer" data-t="3">Book a Technical Consultation <span className="arr" aria-hidden="true">→</span></a>
        <p className="s11-cta" data-t="3">{CTA}</p>
      </div>

      {/* ---------------- mobile ---------------- */}
      <div className="mcol s11-m m-only">
        <h2 className="s11m-h2" data-t="2"><span className="hl">Have a question</span><span className="hl s11-mut">or project in</span><span className="hl s11-mut">your mind?</span></h2>
        <Terminal size="m" />
        <a className="s11-book s11m-book" href={waLink()} target="_blank" rel="noopener noreferrer" data-t="3">Book a Technical Consultation  <span className="arr" aria-hidden="true">→</span></a>
        <p className="s11-cta s11m-cta" data-t="3">{CTA}</p>
      </div>
    </section>
  );
}
export default S11Brief;
