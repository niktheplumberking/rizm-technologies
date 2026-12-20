import React, { useEffect, useRef, useState } from 'react';
import { CONTACT_HREF } from '../site';
import { MiniCube } from '../ui/Cube';
import './s6-ai.css';

/** S6 AI. Figma: desktop 1373:495 (1440 x 1300), mobile 1383:498 (390 x 1679); dark 1381:704 / 1386:593.
 *  The node map's connections draw with the scroll (data-scrub-draw), the nodes pop in as they arrive, and once the map
 *  is in view a slow pulse carries a message in on the WhatsApp line and the report out on the dashed line. */
const BODY = 'AI assistants and automations built around how your team already works. Customers get answers faster. Your people stop copying data between tools.';
const ROWS = [
  { t: 'Assistants in Arabic and English', d: 'On WhatsApp and your website, trained on your own services and policies.' },
  { t: 'Workflows that connect your tools', d: 'Orders, bookings and leads move between your systems without manual entry.' },
  { t: 'Reports that build themselves', d: 'Daily and weekly summaries, sent to the people who need them.' },
];
/** Node cards: kind, name, position inside the node map (desktop 760 x 800, fit pass; Figma frame 760 x 1100) / mobile column. */
const NODES = [
  { k: 'CHANNEL', n: 'WhatsApp', d: [160, 80], m: [20, 828], live: true },
  { k: 'CHANNEL', n: 'Website chat', d: [500, 40], m: [230, 828] },
  { k: 'SYSTEM', n: 'CRM', d: [560, 210], m: [20, 1078] },
  { k: 'SYSTEM', n: 'Email', d: [0, 390], m: [230, 1078] },
  { k: 'SYSTEM', n: 'ERP', d: [30, 600], m: [20, 1168] },
  { k: 'OUTPUT', n: 'Daily report', d: [230, 720], m: [230, 1168] },
];
/** Desktop fit pass (20 Dec): the map is 800 tall instead of Figma's 1100 (hub 300 -> 250, nodes pulled in, phone 85 %
 *  beside the hub), so the whole map and the left column fit one laptop screen. Connections run centre to centre. */
const HUB = [390, 360];
const ctr = (n: number) => [NODES[n].d[0] + 90, NODES[n].d[1] + 38];
/** Each connection is its own small SVG sized to the line, so the engine's scroll draw (data-scrub-draw, triggered by the
 *  line's own box) starts as the line enters the screen and is complete while both of its ends are still in view.
 *  Lines draw in reading order: from the upper end down. */
type BeamDef = { a: number[]; b: number[]; on?: boolean; dash?: boolean };
const BEAMS: BeamDef[] = [
  { a: ctr(0), b: HUB, on: true },          // WhatsApp -> agent (live)
  { a: ctr(1), b: HUB },                    // Website chat
  { a: ctr(2), b: HUB },                    // CRM
  { a: HUB, b: ctr(3) },                    // Email
  { a: HUB, b: ctr(4) },                    // ERP
  { a: HUB, b: ctr(5), on: true, dash: true }, // Daily report (dashed, drawn through a mask)
];
const pos = ([x, y]: number[]) => ({ left: `${x / 10}rem`, top: `${y / 10}rem` });

/** Sample conversation (Figma text, word for word; line breaks as in Figma). */
const CHAT = [
  { me: true, lines: ['أبغى أعرف وين طلبي رقم', '1043'] },
  { me: false, lines: ['طلبك خرج للتوصيل،', 'ويوصلك بكرة قبل الساعة 5', 'مساءً.'] },
  { me: true, lines: ['تمام، أقدر أغيّر العنوان؟'] },
  { me: false, lines: ['أكيد. أرسل لي العنوان الجديد', 'وأحدّثه لك الحين.'] },
];
const CHAT_M = [
  { me: true, lines: ['أبغى أعرف وين طلبي رقم 1043'] },
  { me: false, lines: ['طلبك خرج للتوصيل، ويوصلك بكرة قبل الساعة', '5 مساءً.'] },
  { me: true, lines: ['تمام، أقدر أغيّر العنوان؟'] },
  { me: false, lines: ['أكيد. أرسل لي العنوان الجديد وأحدّثه لك الحين.'] },
];
const br = (lines: string[]) => lines.map((l, i) => <React.Fragment key={i}>{i ? <br /> : null}{l}</React.Fragment>);

/** True once the element is well inside the viewport (pulses only run when the drawn map is on screen). */
function useInView<T extends Element>(margin: string) {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => setOn(es.some((e) => e.isIntersecting)), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, on] as const;
}

/** A slow pulse that travels one connection, rests, and fades at both ends (SVG animateMotion, spline eased). */
function Pulse({ path, begin, dur = 7 }: { path: string; begin: number; dur?: number }) {
  return (
    <circle className="s6-pulse" r="4.5">
      <animateMotion path={path} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" calcMode="spline"
        keyPoints="0;1;1" keyTimes="0;0.4;1" keySplines="0.45 0 0.25 1;0 0 1 1" />
      <animate attributeName="opacity" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;0.06;0.33;0.4;1" />
    </circle>
  );
}

function Beam({ a, b, on, dash, i }: BeamDef & { i: number }) {
  const x = Math.min(a[0], b[0]); const y = Math.min(a[1], b[1]);
  const w = Math.abs(a[0] - b[0]); const h = Math.abs(a[1] - b[1]);
  const d = `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
  const id = `s6-dash-m${i}`;
  return (
    <svg className="s6-lines s6-beam-svg" viewBox={`${x} ${y} ${w} ${h}`} style={{ left: `${x / 10}rem`, top: `${y / 10}rem`, width: `${w / 10}rem`, height: `${h / 10}rem` }} aria-hidden="true">
      {dash ? (
        <>
          <defs>
            <mask id={id} maskUnits="userSpaceOnUse" x={x - 10} y={y - 10} width={w + 20} height={h + 20}>
              <path d={d} stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" data-scrub-draw="top 95%" />
            </mask>
          </defs>
          <path className="s6-beam s6-beam--on s6-beam--dash" d={d} mask={`url(#${id})`} />
        </>
      ) : (
        <path className={`s6-beam${on ? ' s6-beam--on' : ''}`} d={d} data-scrub-draw="top 95%" />
      )}
    </svg>
  );
}

function Rows({ m }: { m?: boolean }) {
  const p = m ? 's6m' : 's6';
  return (
    <ul className={`${p}-rows`} data-t="3" data-stagger>
      {ROWS.map((r) => (
        <li key={r.t} className={`${p}-row`}>
          <h3>{r.t}</h3>
          <p>{r.d}</p>
        </li>
      ))}
    </ul>
  );
}

export function S6Ai() {
  const [dRef, dOn] = useInView<HTMLDivElement>('-25% 0px -25% 0px');
  const [mRef, mOn] = useInView<HTMLDivElement>('-20% 0px -20% 0px');
  return (
    <section id="ai" className="sec s6" data-m-section aria-labelledby="s6-h">
      {/* seam (Figma 1401:446): previous section's field over this one, violet edge line */}
      <svg className="s6-seam d-only" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="s6-seam-g" x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
        </linearGradient></defs>
        <path d="M0 0H1440V17.5C1080 17.5 1080 66.5 720 66.5C360 66.5 360 28 0 28Z" fill="var(--field)" />
        <path d="M1440 17.5C1080 17.5 1080 66.5 720 66.5C360 66.5 360 28 0 28" fill="none" stroke="url(#s6-seam-g)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className="s6-seam s6-seam--m m-only" viewBox="0 0 390 36" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="s6m-seam-g" x1="0" x2="390" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
        </linearGradient></defs>
        <path d="M0 0H390V9C292.5 9 292.5 34.2 195 34.2C97.5 34.2 97.5 14.4 0 14.4Z" fill="var(--field)" />
        <path d="M390 9C292.5 9 292.5 34.2 195 34.2C97.5 34.2 97.5 14.4 0 14.4" fill="none" stroke="url(#s6m-seam-g)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* ---------------- desktop ---------------- */}
      <div className="canvas s6-d d-only">
        <h2 id="s6-h" className="s6-h" data-t="2">
          <span className="hl">Less repetition.</span>
          <span className="hl s6-h-2">More progress.</span>
        </h2>
        <p className="s6-body" data-t="3">{BODY}</p>
        <Rows />
        <a className="btn s6-btn" href={CONTACT_HREF} data-t="3" data-magnetic>Explore AI solutions <span className="arr">→</span></a>

        <div className={`s6-map${dOn ? ' is-on' : ''}`} ref={dRef}>
          <span className="glow s6-glow" data-depth="24" />
          {BEAMS.map((bm, i) => <React.Fragment key={i}><Beam i={i} {...bm} /></React.Fragment>)}
          <svg className="s6-lines" viewBox="0 0 760 800" aria-hidden="true">
            <g className="s6-pulses">
              <Pulse path={`M${ctr(0).join(' ')}L${HUB.join(' ')}`} begin={0} />
              <Pulse path={`M${HUB.join(' ')}L${ctr(5).join(' ')}`} begin={3.1} />
            </g>
          </svg>
          {NODES.map((n) => (
            <div key={n.n} className="s6-node" style={pos(n.d)} data-t="5">
              <span className="s6-k">{n.k}</span>
              <span className="s6-n">{n.n}</span>
              {n.live ? <i className="s6-live" aria-hidden="true" /> : null}
            </div>
          ))}
          <div className="s6-hub" data-t="5" data-g="1">
            <span className="s6-hub-w">rizm</span><i className="s6-hub-dot" aria-hidden="true" />
            <span className="s6-hub-k">AI AGENT</span>
            <span className="s6-hub-t">Answers · Routes · Logs</span>
          </div>
          <div className="s6-phone" data-t="4">
            <div className="s6-phone-in">
            <div className="s6-screen">
              <span className="s6-pbar" />
              <span className="s6-av" aria-hidden="true">r</span>
              <span className="s6-pname">RIZM Assistant</span>
              <span className="s6-pon">online</span>
              <span className="s6-ptag">SAMPLE CONVERSATION</span>
              {CHAT.map((b, i) => (
                <p key={i} className={`s6-bub s6-bub${i + 1}${b.me ? ' is-me' : ''}`} lang="ar" dir="rtl">{br(b.lines)}</p>
              ))}
              <span className="s6-input" aria-hidden="true"><span lang="ar" dir="rtl">اكتب رسالتك…</span><i /></span>
            </div>
            </div>
          </div>
        </div>
        <MiniCube x={658} y={880} size={84} rot={8} blur={2} depth={50} />
        <MiniCube x={530} y={40} size={60} rot={-6} blur={4} depth={70} />
      </div>

      {/* ---------------- mobile ---------------- */}
      <div className="mcol s6-m m-only">
        <h2 className="s6m-h" data-t="2">
          <span className="hl">Less repetition.</span>
          <span className="hl s6-h-2">More progress.</span>
        </h2>
        <p className="s6m-body" data-t="3">{BODY}</p>
        <Rows m />
        <a className="btn s6m-btn" href={CONTACT_HREF} data-t="3">Explore AI solutions <span className="arr">→</span></a>

        <div className={`s6m-map${mOn ? ' is-on' : ''}`} ref={mRef}>
          <svg className="s6m-lines" viewBox="0 800 390 420" aria-hidden="true">
            <path className="s6-beam s6-beam--m s6-beam--on" d="M195 978L90 857" data-scrub-draw="top 92%" />
            <path className="s6-beam s6-beam--m" d="M195 978L300 857" data-scrub-draw="top 92%" />
            <path className="s6-beam s6-beam--m" d="M195 978L90 1107" data-scrub-draw="top 92%" />
            <path className="s6-beam s6-beam--m" d="M195 978L300 1107" data-scrub-draw="top 92%" />
            <path className="s6-beam s6-beam--m" d="M195 1038V1197" data-scrub-draw="top 92%" />
            <path className="s6-beam s6-beam--m" d="M160 1197H230" data-scrub-draw="top 92%" />
            <g className="s6-pulses"><Pulse path="M90 857L195 978" begin={0} dur={6} /></g>
          </svg>
          {NODES.map((n) => (
            <div key={n.n} className="s6m-node" style={pos(n.m)} data-t="5">
              <span className="s6-k">{n.k}</span>
              <span className="s6-n">{n.n}</span>
            </div>
          ))}
          <div className="s6m-hub" data-t="5" data-g="1">
            <span className="s6-hub-w">rizm</span>
            <span className="s6-hub-k">AI AGENT</span>
            <span className="s6-hub-t">Answers · Routes · Logs</span>
          </div>
        </div>
        <div className="s6m-chat" data-t="4">
          <span className="s6m-cname">RIZM Assistant</span>
          <span className="s6m-con">online</span>
          <span className="s6m-ctag">SAMPLE CONVERSATION</span>
          {CHAT_M.map((b, i) => (
            <p key={i} className={`s6m-bub s6m-bub${i + 1}${b.me ? ' is-me' : ''}`} lang="ar" dir="rtl">{br(b.lines)}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
export default S6Ai;
