import React, { useEffect, useRef, useState } from 'react';
import { CONTACT_HREF } from '../site';
import { Floor } from '../ui/Floor';
import { CubeArt, MiniCube } from '../ui/Cube';
import { Mascots } from '../ui/Mascots';
import './s3-work.css';

/* S3 Work. Figma: desktop 1370:437 (1440 x 1788), mobile 1382:503 (390 x 1269); dark 1381:589 / 1386:503.
   Court Hub card copy = Figma 1370:452. The two cards behind (1370:448, 1370:444) only carry their name in Figma, so their
   front-face copy comes from the approved Figma pages: chip subtitles (1398:505 "Online store", 1398:511 "Online academy"),
   P12 Our work (1263:867: "Research and medical education platform, Jeddah", "SEO · GEO · Arabic content") and the
   sites from P14 (1264:437: mindxbridge.com · mindxbridge.academy). Screenshots: Figma image fills (1370:474, 1264:479, 1264:480). */

type Case = { id: string; name: string; short: string; long?: boolean; desc: string; type: string; feat: string; status: string; img: string; alt: string; href: string; ext?: boolean };
const CASES: Case[] = [
  { id: 'ch', name: 'Court Hub', short: 'Court Hub', desc: 'Booking platform with payments and an admin dashboard.', type: 'Web app', feat: 'Bookings · Payments · Admin', status: 'Live',
    img: 'court-hub', alt: 'Court Hub website: premium padel courts and a curated shop', href: CONTACT_HREF },
  { id: 'mxb', name: 'MindXBridge', short: 'MindXBridge', desc: 'Research and medical education platform, Jeddah', type: 'Online store', feat: 'SEO · GEO · Arabic content', status: 'Live',
    img: 'mindxbridge', alt: 'MindXBridge website: Your Complete Research Incubator & Publication Pipeline', href: 'https://mindxbridge.com', ext: true },
  { id: 'mxa', name: 'MindXBridge Academy', short: 'Academy', long: true, desc: 'Research and medical education platform, Jeddah', type: 'Online academy', feat: 'SEO · GEO · Arabic content', status: 'Live',
    img: 'academy', alt: 'MindXBridge Academy website: Build your knowledge. Shape your next step.', href: 'https://mindxbridge.academy', ext: true },
];
const CHIPS = [
  { name: 'Court Hub', sub: 'Booking platform', x: 148.17, y: 154.04, r: 3 },
  { name: 'MindXBridge', sub: 'Online store', x: 1061.62, y: 115.75, r: -3 },
  { name: 'MindXBridge Academy', sub: 'Online academy', x: 1011.57, y: 353.83, r: -3 },
];
const CHIPS_M = [
  { name: 'Court Hub', x: 14.99, y: 42.78, r: 3 },
  { name: 'MindXBridge', x: 250.86, y: 66.75, r: -3 },
  { name: 'Academy', x: 236.87, y: 197.36, r: -3 },
];
const SHUFFLE_MS = 900;

function Rows({ c }: { c: Case }) {
  return (
    <dl className="s3-rows">
      <div><dt>TYPE</dt><dd>{c.type}</dd></div>
      <div><dt>FEATURES</dt><dd>{c.feat}</dd></div>
      <div><dt>STATUS</dt><dd>{c.status}</dd></div>
    </dl>
  );
}
const ext = (c: Case) => (c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {});

function Seam({ m }: { m?: boolean }) {
  return m ? (
    <svg className="s3-seam s3-seam--m m-only" viewBox="0 0 390 45" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="s3m-seam-g" x1="0" x2="390" y1="28" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
      </linearGradient></defs>
      <path d="M0 0H390V28H351V12H312V20H273V32H234V44H195V28H156V36H117V16H78V24H39V12H0V0Z" fill="#0B1026" stroke="#000" vectorEffect="non-scaling-stroke" />
      <path d="M390 28H351V12H312V20H273V32H234V44H195V28H156V36H117V16H78V24H39V12H0" fill="none" stroke="url(#s3m-seam-g)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  ) : (
    <svg className="s3-seam d-only" viewBox="0 0 1440 89" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="s3-seam-g" x1="0" x2="1440" y1="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
      </linearGradient></defs>
      <path d="M0 0H1440V32H1360V56H1280V24H1200V48H1120V64H1040V32H960V48H880V80H800V56H720V24H640V40H560V64H480V88H400V56H320V72H240V32H160V48H80V24H0V0Z" fill="#0B1026" />
      <path d="M1440 32H1360V56H1280V24H1200V48H1120V64H1040V32H960V48H880V80H800V56H720V24H640V40H560V64H480V88H400V56H320V72H240V32H160V48H80V24H0" fill="none" stroke="url(#s3-seam-g)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function S3Work() {
  // order[rank] = case index; rank 0 is the front card. Selecting moves that card to the front, the rest keep their order.
  const [order, setOrder] = useState<number[]>([0, 1, 2]);
  const [moving, setMoving] = useState<number | null>(null);
  const busy = useRef(false);
  const pending = useRef<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const tabsD = useRef<HTMLDivElement>(null);
  const tabsM = useRef<HTMLDivElement>(null);
  const front = order[0];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const orderRef = useRef(order);
  // One shuffle at a time: a click during a shuffle is queued (the last one wins) and runs when it settles.
  const select = (k: number) => {
    if (busy.current) { pending.current = k; return; }
    const o = orderRef.current;
    if (o[0] === k) return;
    const next = [k, ...o.filter((x) => x !== k)];
    orderRef.current = next;
    busy.current = true;
    setOrder(next);
    setMoving(k);
    timer.current = window.setTimeout(() => {
      busy.current = false; setMoving(null);
      const p = pending.current; pending.current = null;
      if (p !== null) select(p);
    }, SHUFFLE_MS);
  };
  const onKey = (e: React.KeyboardEvent, list: HTMLElement | null) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    const home = e.key === 'Home', end = e.key === 'End';
    if (!d && !home && !end) return;
    e.preventDefault();
    const n = home ? 0 : end ? CASES.length - 1 : (front + d + CASES.length) % CASES.length;
    select(n);
    list?.querySelectorAll<HTMLElement>('[role="tab"]')[n]?.focus();
  };

  return (
    <section id="work" className="sec s3" data-m-section aria-labelledby="s3-h">
      <Seam />
      <Seam m />
      <Mascots />
      {/* ---------------- desktop ---------------- */}
      <div className="canvas s3-d d-only">
        <span className="deco s3-seam-cell" />
        <div className="deco s3-floor"><Floor id="s3f" className="s3-floor-svg" /></div>
        <span className="deco s3-orbit s3-orbit1" data-depth="18">
          <svg viewBox="0 0 760 170" fill="none" aria-hidden="true">
            <defs><linearGradient id="s3-o1" x1="0" y1="85" x2="760" y2="85" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" stopOpacity="0" /><stop offset=".5" stopColor="#8B5CF6" stopOpacity=".55" /><stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
            </linearGradient></defs>
            <ellipse cx="380" cy="85" rx="379.25" ry="84.25" stroke="url(#s3-o1)" strokeWidth="1.5" />
          </svg>
        </span>
        <span className="deco s3-orbit s3-orbit2" data-depth="44">
          <svg viewBox="0 0 620 120" fill="none" aria-hidden="true">
            <defs><linearGradient id="s3-o2" x1="0" y1="60" x2="620" y2="60" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" stopOpacity="0" /><stop offset=".5" stopColor="#8B5CF6" stopOpacity=".35" /><stop offset="1" stopColor="#8B5CF6" stopOpacity="0" />
            </linearGradient></defs>
            <ellipse cx="310" cy="60" rx="309.25" ry="59.25" stroke="url(#s3-o2)" strokeWidth="1.5" />
          </svg>
        </span>
        <div className="deco s3-flower" data-t="4" data-fx="fade" data-g="1" data-depth="30"><CubeArt art="flower" solid={60} /></div>
        <svg className="deco s3-links" viewBox="0 0 1440 420" fill="none" aria-hidden="true" data-depth="24">
          <path d="M1010 393C865 393 865 250 840 250" />
          <path d="M1060 153C890 153 890 250 840 250" />
          <path d="M306 183C513 183 513 250 600 250" />
        </svg>
        {CHIPS.map((c, i) => (
          <span key={c.name} className="deco s3-chip-w" style={{ left: `${c.x / 10}rem`, top: `${c.y / 10}rem` }} data-t="5" data-depth="24">
            <span className="s3-chip-f" style={{ animationDelay: `${-i * 1.7}s` }}>
              <span className="s3-chip" style={{ transform: `rotate(${c.r}deg)` }}><i /><span><b>{c.name}</b><small>{c.sub}</small></span></span>
            </span>
          </span>
        ))}
        <MiniCube x={253.64} y={367.18} size={78} rot={10} depth={50} />
        <MiniCube x={1225.58} y={263.11} size={60} rot={-12} blur={1.5} depth={60} />
        <MiniCube x={537.03} y={61.7} size={51} rot={-6} blur={2.5} depth={70} />
        <MiniCube x={121.72} y={1440} size={105} rot={6} depth={40} />
        <MiniCube x={1264.05} y={1430} size={84} rot={-9} blur={1} depth={55} />

        <h2 id="s3-h" className="s3-h" data-t="2">
          <span className="hl">Architected for Scale,</span>
          <span className="hl s3-h2">Proven in Production.</span>
        </h2>
        <p className="s3-lead" data-t="3">A continuous showcase of enterprise engines, spatial interfaces, and sovereign infrastructure.</p>

        {/* fit pass: the tab row sits above the stack so tabs and cards are on screen together (Figma had it below) */}
        <div className="s3-tabs" role="tablist" aria-label="Projects" ref={tabsD} onKeyDown={(e) => onKey(e, tabsD.current)} data-t="3">
          {CASES.map((c, i) => (
            <button key={c.id} id={`s3-tab-d-${c.id}`} type="button" role="tab" aria-selected={front === i} aria-controls="s3-panel-d"
              tabIndex={front === i ? 0 : -1} className={`s3-tab${front === i ? ' is-on' : ''}`} onClick={() => select(i)}>
              <i aria-hidden="true" />{c.name}
            </button>
          ))}
        </div>
        <div className="s3-stack" data-t="4" id="s3-panel-d" role="tabpanel" aria-labelledby={`s3-tab-d-${CASES[front].id}`}>
          {CASES.map((c, i) => {
            const rank = order.indexOf(i);
            return (
              <article key={c.id} className={`s3-card s3-r${rank}${moving === i ? ' is-rise' : ''}`} style={{ zIndex: 3 - rank }}
                aria-hidden={rank ? true : undefined} inert={rank ? true : undefined} aria-label={c.name}>
                <p className="s3-lab" aria-hidden="true">{c.name}</p>
                <div className={`s3-face${c.long ? ' is-long' : ''}`}>
                  <h3 className="s3-t">{c.name}</h3>
                  <p className="s3-desc">{c.desc}</p>
                  <Rows c={c} />
                  <a className="s3-btn" href={c.href} {...ext(c)}>View project  <span aria-hidden="true">→</span></a>
                  <div className="s3-browser">
                    <span className="s3-browser-bar"><i /><i /><i /></span>
                    <img src={`/v5/s3/${c.img}.webp`} alt={c.alt} width={1376} height={860} loading="lazy" decoding="async" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* ---------------- mobile ---------------- */}
      <div className="mcol s3-m m-only">
        <span className="deco s3m-seam-cell" />
        <div className="deco s3m-floor"><Floor id="s3mf" className="s3-floor-svg" /></div>
        <div className="deco s3m-flower" data-t="4" data-fx="fade" data-g="1" data-depth="20"><CubeArt art="flower" solid={62} /></div>
        {CHIPS_M.map((c, i) => (
          <span key={c.name} className="deco s3-chip-w" style={{ left: `${c.x / 10}rem`, top: `${c.y / 10}rem` }} data-t="5" data-depth="16">
            <span className="s3-chip-f" style={{ animationDelay: `${-i * 1.7}s` }}>
              <span className="s3-chip s3-chip--m" style={{ transform: `rotate(${c.r}deg)` }}><i /><b>{c.name}</b></span>
            </span>
          </span>
        ))}
        <MiniCube x={15.87} y={201.72} size={42} rot={8} depth={28} />
        <MiniCube x={333.54} y={1189.68} size={51} rot={-10} depth={24} />
        <h2 className="s3m-h" data-t="2">
          <span className="hl">Architected for Scale,</span>
          <span className="hl s3-h2">Proven in Production.</span>
        </h2>
        <p className="s3m-lead" data-t="3">A continuous showcase of enterprise engines, spatial interfaces, and sovereign infrastructure.</p>
        <div className="s3m-card" data-t="4" id="s3-panel-m" role="tabpanel" aria-labelledby={`s3-tab-m-${CASES[front].id}`}>
          {CASES.map((c, i) => (
            <div key={c.id} className={`s3m-face${front === i ? ' is-on' : ''}${c.long ? ' is-long' : ''}`} aria-hidden={front === i ? undefined : true} inert={front === i ? undefined : true}>
              <h3 className="s3m-t">{c.name}</h3>
              <p className="s3m-desc">{c.desc}</p>
              <img className="s3m-shot" src={`/v5/s3/${c.img}.webp`} alt={c.alt} width={1376} height={860} loading="lazy" decoding="async" />
              <Rows c={c} />
              <a className="s3m-btn" href={c.href} {...ext(c)}>View project  <span aria-hidden="true">→</span></a>
            </div>
          ))}
        </div>
        <div className="s3m-tabs" role="tablist" aria-label="Projects" ref={tabsM} onKeyDown={(e) => onKey(e, tabsM.current)} data-t="3">
          {CASES.map((c, i) => (
            <button key={c.id} id={`s3-tab-m-${c.id}`} type="button" role="tab" aria-selected={front === i} aria-controls="s3-panel-m"
              tabIndex={front === i ? 0 : -1} className={`s3m-tab${front === i ? ' is-on' : ''}`} onClick={() => select(i)}>{c.short}</button>
          ))}
        </div>
      </div>
    </section>
  );
}
export default S3Work;
