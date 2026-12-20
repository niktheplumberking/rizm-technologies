import React, { useEffect, useRef, useState } from 'react';
import { CONTACT_HREF } from '../site';
import { BlockButton } from '../ui/BlockButton';
import { MiniCube } from '../ui/Cube';
import './s5-security.css';

/** S5 Security. Figma: desktop 1373:437 (1440 x 1641), mobile 1383:451 (390 x 1269); dark 1381:646 / 1386:546.
 *  The scan console is labelled ILLUSTRATIVE in Figma; its lines are the exact Figma lines, typed in one after another
 *  when the console enters the screen. */
const BODY = 'We test your website, application, or ERP for weak permissions, vulnerable APIs, and exposed data. Then help your team review fixes and verify the results.';
const CHIPS = ['Permissions', 'APIs', 'Authentication', 'Account isolation'];
const NOTE = 'Assessments start with written authorization, agreed targets, and testing limits. A test report is not a certification.';
const STEPS = [
  { en: 'Map', ar: 'نرسم' },
  { en: 'Test', ar: 'نفحص' },
  { en: 'Explain', ar: 'نوضّح' },
  { en: 'Fix', ar: 'نعالج' },
  { en: 'Retest', ar: 'نعيد الفحص' },
];
/** tone: c = command (white, typed), a = arrow (violet), o = output (white 60 %), w = warning, w2 = warning 80 %, ok = green */
type Line = { t: string; tone: 'c' | 'a' | 'o' | 'w' | 'w2' | 'ok'; y: number };
const LINES_D: Line[] = [
  { t: '$ rizm scan --target app.example.sa', tone: 'c', y: 92 },
  { t: '→ mapping screens, roles, APIs …', tone: 'a', y: 128 },
  { t: '  /customer/portal      role: customer', tone: 'o', y: 164 },
  { t: '  /admin/dashboard      role: admin', tone: 'o', y: 200 },
  { t: '  /api/orders           role-bound', tone: 'o', y: 236 },
  { t: '! /api/orders?id=1043  readable by customer_B', tone: 'w', y: 272 },
  { t: '  severity: high · account isolation', tone: 'w2', y: 308 },
  { t: '→ fix: scope query to session owner', tone: 'a', y: 356 },
  { t: '$ rizm retest /api/orders', tone: 'c', y: 406 },
  { t: '✓ access denied for customer_B', tone: 'ok', y: 442 },
  { t: '✓ finding closed · report updated', tone: 'ok', y: 478 },
];
const LINES_M: Line[] = [
  { t: '$ rizm scan --target app.example.sa', tone: 'c', y: 140 },
  { t: '→ mapping screens, roles, APIs …', tone: 'a', y: 165 },
  { t: '  /customer/portal   role: customer', tone: 'o', y: 190 },
  { t: '  /admin/dashboard   role: admin', tone: 'o', y: 215 },
  { t: '  /api/orders        role-bound', tone: 'o', y: 240 },
  { t: '! /api/orders?id=1043', tone: 'w', y: 265 },
  { t: '  readable by customer_B', tone: 'w', y: 290 },
  { t: '  severity: high · account isolation', tone: 'w2', y: 315 },
  { t: '→ fix: scope query to session owner', tone: 'a', y: 350 },
  { t: '$ rizm retest /api/orders', tone: 'c', y: 383 },
  { t: '✓ access denied for customer_B', tone: 'ok', y: 408 },
  { t: '✓ finding closed · report updated', tone: 'ok', y: 433 },
];

/** Typing schedule: commands type at 26 ms a character, output lines print faster; a beat after each command and before
 *  the finding. Returns per-line delay/duration (s) and the moment the run ends. */
function schedule(lines: Line[]) {
  let t = 0.55; // after the console has settled in
  const out = lines.map((l, i) => {
    const n = l.t.length;
    const dur = l.tone === 'c' ? n * 0.026 : Math.min(0.4, 0.1 + n * 0.006);
    const d = t;
    t += dur + (l.tone === 'c' ? 0.3 : 0.12) + (lines[i + 1]?.tone === 'w' && l.tone !== 'w' ? 0.25 : 0);
    return { d, dur, n };
  });
  return { out, end: t };
}
const SCH_D = schedule(LINES_D);
const SCH_M = schedule(LINES_M);
const firstWarn = (lines: Line[]) => lines.findIndex((l) => l.tone === 'w');

/** Plays once when the console is a third on screen. Without motion (reduced motion / no JS) everything is shown. */
function useOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setOn(true); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setOn(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

/** Desktop fit pass (20 Dec): the console is 54rem tall instead of Figma's 62rem, so its line spacing is 90 % of Figma's
 *  (rows keep the Figma order, font and line height; the first row stays at Figma y 92). */
const KY_D = 0.9;
const lineY = (y: number, ky: number) => (92 + (y - 92) * ky) / 10;

function ConsoleLines({ lines, sch, cls, ky = 1 }: { lines: Line[]; sch: ReturnType<typeof schedule>; cls: string; ky?: number }) {
  const w = firstWarn(lines);
  return (
    <>
      <span className={`${cls}-hit`} aria-hidden="true" style={{ ['--d' as string]: `${sch.out[w].d}s` }} />
      {lines.map((l, i) => (
        <span key={i} className={`s5-ln s5-ln--${l.tone} ${cls}-ln`} style={{ top: `${ky === 1 ? l.y / 10 : lineY(l.y, ky)}rem`, ['--d' as string]: `${sch.out[i].d}s`, ['--t' as string]: `${sch.out[i].dur}s`, ['--n' as string]: sch.out[i].n }}>{l.t}</span>
      ))}
    </>
  );
}

function Heading({ m }: { m?: boolean }) {
  return (
    <h2 id={m ? undefined : 's5-h'} className={m ? 's5m-h' : 's5-h'} data-t="2">
      <span className="hl s5-h1">Built it with AI?</span>
      <span className="hl s5-h2">Find the gaps before they expose your data.</span>
    </h2>
  );
}

export function S5Security() {
  const [dRef, dOn] = useOnce<HTMLDivElement>();
  const [mRef, mOn] = useOnce<HTMLDivElement>();
  return (
    <section id="security" className="sec s5" data-m-section aria-labelledby="s5-h">
      {/* horizon continuing from S4 (full width, parallax) */}
      <span className="s5-horizon d-only" aria-hidden="true" data-depth="20" />
      <span className="s5-horizon s5-horizon--m m-only" aria-hidden="true" data-depth="14" />

      {/* ---------------- desktop ---------------- */}
      <div className="canvas s5-d d-only">
        <MiniCube x={62} y={472} size={96} rot={-8} depth={55} />
        <MiniCube x={1334} y={244} size={72} rot={10} blur={3} depth={70} />
        <MiniCube x={1306} y={980} size={108} rot={6} depth={45} />
        <MiniCube x={60} y={1090} size={60} rot={-12} blur={4} depth={80} />
        <Heading />
        <p className="s5-body" data-t="3">{BODY}</p>
        <ul className="s5-chips" data-t="5" data-stagger>
          {CHIPS.map((c) => <li key={c} className="s5-chip">{c}</li>)}
        </ul>

        <div className="s5-con-wrap" data-t="4" ref={dRef}>
          <div className={`s5-con${dOn ? ' is-on' : ''}`} role="img" aria-label="Illustrative permission check: a scan maps screens, roles and APIs, finds that /api/orders?id=1043 is readable by another customer (severity high, account isolation), scopes the query to the session owner, and a retest confirms access is denied and the finding is closed.">
            <span className="s5-bar" />
            <span className="s5-dot s5-dot1" /><span className="s5-dot s5-dot2" /><span className="s5-dot s5-dot3" />
            <span className="s5-title">permission-check — demo</span>
            <span className="s5-tag">ILLUSTRATIVE</span>
            <div className="s5-rail" style={{ ['--end' as string]: `${SCH_D.end - 0.55}s` }}>
              <span className="s5-rail-line" />
              {STEPS.map((s, i) => (
                <span key={s.en} className={`s5-step s5-step${i + 1}${i === 4 ? ' is-cur' : ''}`}>
                  <i className="s5-step-dot" />
                  <b>{s.en}</b>
                  <span lang="ar" dir="rtl">{s.ar}</span>
                </span>
              ))}
            </div>
            <span className="s5-div" />
            <ConsoleLines lines={LINES_D} sch={SCH_D} cls="s5" ky={KY_D} />
            <span className="s5-cursor" style={{ ['--d' as string]: `${SCH_D.end}s` }} />
          </div>
        </div>

        <div className="s5-cta" data-t="3">
          <BlockButton href={CONTACT_HREF} width={520}>Request a security assessment</BlockButton>
        </div>
        <p className="s5-note" data-t="3">{NOTE}</p>
      </div>

      {/* ---------------- mobile ---------------- */}
      <div className="mcol s5-m m-only">
        <MiniCube x={337.5} y={87.5} size={45} rot={10} blur={2} depth={30} />
        <Heading m />
        <p className="s5m-body" data-t="3">{BODY}</p>
        <ul className="s5m-chips" data-t="5" data-stagger>
          {CHIPS.map((c, i) => <li key={c} className={`s5-chip s5m-chip s5m-chip${i + 1}`}>{c}</li>)}
        </ul>
        <div className="s5m-con-wrap" data-t="4" ref={mRef}>
          <div className={`s5-con s5m-con${mOn ? ' is-on' : ''}`} role="img" aria-label="Illustrative permission check: a scan maps screens, roles and APIs, finds that /api/orders?id=1043 is readable by another customer (severity high, account isolation), scopes the query to the session owner, and a retest confirms access is denied and the finding is closed.">
            <span className="s5-bar" />
            <span className="s5-dot s5-dot1" /><span className="s5-dot s5-dot2" /><span className="s5-dot s5-dot3" />
            <span className="s5-tag">ILLUSTRATIVE</span>
            <div className="s5m-rail" style={{ ['--end' as string]: `${SCH_M.end - 0.55}s` }}>
              <span className="s5m-rail-line" />
              {STEPS.map((s, i) => (
                <span key={s.en} className={`s5m-step s5m-step${i + 1}${i === 4 ? ' is-cur' : ''}`}>
                  <i className="s5-step-dot" />
                  <b>{s.en}</b>
                </span>
              ))}
            </div>
            <ConsoleLines lines={LINES_M} sch={SCH_M} cls="s5m" />
          </div>
        </div>
        <div className="s5m-cta" data-t="3">
          <BlockButton href={CONTACT_HREF} width={350} small className="s5m-bb">Request a security assessment</BlockButton>
        </div>
        <p className="s5m-note" data-t="3">{NOTE}</p>
      </div>
    </section>
  );
}
export default S5Security;
