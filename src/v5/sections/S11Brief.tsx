import React, { useState } from 'react';
import { waLink } from '../site';
import { CubeArt } from '../ui/Cube';
import { BlockButton } from '../ui/BlockButton';
import { t as T, isAr } from '../i18n/lang';
import { fill } from '../i18n';
import './s11-brief.css';

/* Questions, options, command slugs, WhatsApp message and validation copy: word for word from the old site's
 * src/components/ProjectBriefTerminal.tsx (English). Layout and visible copy: Figma 1378:437 / 1385:564.
 * The initial selections are the ones shown in the Figma frame. */
type Opt = { id: string; label: string; cmd: string };
/** Option labels come from the page language (src/v5/i18n) by index; ids and the --cmd slugs stay Latin. */
const opts = (base: Omit<Opt, 'label'>[], labels: readonly string[]): Opt[] => base.map((o, i) => ({ ...o, label: labels[i] }));
const PROJECT: Opt[] = opts([
  { id: 'digital-product', cmd: 'website-digital-product' },
  { id: 'business-system', cmd: 'business-system' },
  { id: 'ai-automation', cmd: 'ai-automation' },
  { id: 'payment-integration', cmd: 'payment-integration' },
], T.s11.options.project);
const SOLVE: Opt[] = opts([
  { id: 'manual-work', cmd: 'replace-manual-work' },
  { id: 'connect-systems', cmd: 'connect-existing-systems' },
  { id: 'customer-journey', cmd: 'improve-customer-journey' },
  { id: 'new-service', cmd: 'launch-new-service' },
], T.s11.options.solve);
const TIMELINE: Opt[] = opts([
  { id: 'asap', cmd: 'asap' },
  { id: '1-3-months', cmd: '1-to-3-months' },
  { id: 'exploring', cmd: 'exploring' },
], T.s11.options.timeline);
const ERROR = T.s11.error;

function Group({ name, title, opts, value, set, optional, size }: {
  name: string; title: string; opts: Opt[]; value: string; set: (v: string) => void; optional?: boolean; size: 'd' | 'm';
}) {
  const hid = `s11-${size}-${name}`;
  return (
    <div className={`s11-g s11-g--${name}`} role="group" aria-labelledby={hid}>
      <p className="s11-gq" id={hid}>
        {title}{optional && <span className="s11-opt">{size === 'm' ? '  ' : ''}{T.s11.optional}</span>}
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
  const msg = T.s11.message;
  const message = [
    msg.greeting,
    fill(msg.projectType, { value: p?.label ?? '' }),
    fill(msg.priority, { value: s?.label ?? '' }),
    t ? fill(msg.timeline, { value: t.label }) : '',
  ].filter(Boolean).join('\n');
  const clear = <T,>(f: (v: T) => void) => (v: T) => { f(v); setError(''); };
  const run = (e: React.MouseEvent) => { if (!ready) { e.preventDefault(); setError(ERROR); } };
  return (
    <div className={`s11-term s11-term--${size}`} data-t="4" data-fx="scale">
      <div className="s11-bar" aria-hidden="true" dir="ltr"><i /><i /><i /><span>{T.s11.barTitle}</span></div>
      <div className="s11-body">
        <p className="s11-prompt" dir="ltr"><span>{T.s11.prompt}</span> {T.s11.promptCmd}</p>
        <Group name="p" size={size} title={T.s11.questions.project} opts={PROJECT} value={project} set={clear(setProject)} />
        <Group name="s" size={size} title={T.s11.questions.solve} opts={SOLVE} value={priority} set={clear(setPriority)} />
        <Group name="t" size={size} title={T.s11.questions.timeline} opts={TIMELINE} value={timeline} set={setTimeline} optional />
        <div className="s11-run">
          <div className="s11-cmd" aria-live="polite" dir="ltr">
            <p>{T.s11.cmdTitle}</p>
            {p ? <p><b>  --project</b>={p.cmd}</p> : <p className="s11-dim">  # --project=<bdi>{T.s11.selectAbove}</bdi></p>}
            {s ? <p><b>  --priority</b>={s.cmd}</p> : <p className="s11-dim">  # --priority=<bdi>{T.s11.selectAbove}</bdi></p>}
            {t && <p><b>  --timeline</b>={t.cmd}</p>}
            {error && <p className="s11-err" role="alert">  # <bdi>{error}</bdi></p>}
          </div>
          <BlockButton href={ready ? waLink(message) : '#contact'} external={ready} small={size === 'm'} onClick={run}
            className={`s11-bb s11-bb--${size}${ready ? '' : ' is-off'}`}>{T.s11.run}</BlockButton>
        </div>
      </div>
    </div>
  );
}

const CTA = T.s11.cta;
const ARR = isAr ? '←' : '→';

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
        <h2 id="s11-title" className="s11-h2" data-t="2"><span className="hl">{T.s11.heading[0]}</span><span className="hl s11-mut">{T.s11.heading[1]}</span></h2>
        <Terminal size="d" />
        <a className="s11-book" href={waLink()} target="_blank" rel="noopener noreferrer" data-t="3">{T.s11.book} <span className="arr" aria-hidden="true">{ARR}</span></a>
        <p className="s11-cta" data-t="3">{CTA}</p>
      </div>

      {/* ---------------- mobile ---------------- */}
      <div className="mcol s11-m m-only">
        <h2 className="s11m-h2" data-t="2"><span className="hl">{T.s11.headingMobile[0]}</span><span className="hl s11-mut">{T.s11.headingMobile[1]}</span><span className="hl s11-mut">{T.s11.headingMobile[2]}</span></h2>
        <Terminal size="m" />
        <a className="s11-book s11m-book" href={waLink()} target="_blank" rel="noopener noreferrer" data-t="3">{T.s11.book}  <span className="arr" aria-hidden="true">{ARR}</span></a>
        <p className="s11-cta s11m-cta" data-t="3">{CTA}</p>
      </div>
    </section>
  );
}
export default S11Brief;
