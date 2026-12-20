import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { waLink } from '../site';
import { CubeArt } from '../ui/Cube';
import { ScrollTrigger } from '../motion/motion';
import './s10-faq.css';

/* Copy is word for word from Figma. Questions: S10 frames 1377:437 / 1385:520. Answers: the open item's answer is S10's
 * own text (1377:455); "How long..." and "Do you build Arabic..." are the answers to the same questions in the Figma page
 * "P04 Website design Riyadh" (1261:1740, and the sibling answer of 1261:1742). The other three questions have no answer
 * anywhere in Figma or in the old site; their answers (20 Dec) are written from the site's own S2/S5 copy and wait for
 * Atif's check before launch. */
type Tab = 'all' | 'cost' | 'lang' | 'pay' | 'sec';
type Item = { id: string; q: string; a?: string; tab?: Exclude<Tab, 'all'>; m2?: boolean };
const ITEMS: Item[] = [
  { id: 'cost', q: 'How much does a website cost in Saudi Arabia?', tab: 'cost',
    a: 'Every project is priced after a short discovery call, based on pages, features and integrations. You get a written scope and quote before work starts.' },
  { id: 'time', q: 'How long does it take to build a website?', tab: 'cost', m2: true,
    a: 'A company website usually takes a few weeks from approved design to launch. Stores and custom features take longer. You get dates with the quote.' },
  { id: 'lang', q: 'Do you build Arabic and English websites?', tab: 'lang', m2: true,
    a: 'Yes. Arabic is built first, right-to-left, with its own page titles and URLs. English pages are full versions, not machine translations.' },
  { id: 'pay', q: 'Can you connect my site to mada, Tabby and ZATCA e-invoicing?', tab: 'pay', m2: true,
    a: 'Yes. We connect your checkout to the payment and instalment providers you choose, such as mada and Tabby, and link your invoices to ZATCA e-invoicing. Provider accounts and approvals stay in your company\'s name.' },
  { id: 'geo', q: 'What are GEO and AEO?',
    a: 'GEO (generative engine optimization) and AEO (answer engine optimization) help your business show up when people ask AI assistants and answer boxes instead of scrolling search results. We structure your pages, facts and FAQs so those tools can find and quote you.' },
  { id: 'sec', q: 'Do you test security before launch?', tab: 'sec',
    a: 'Yes. Before launch we check permissions, APIs, logins and account isolation, fix what we find and test again. Deeper assessments start with written authorization and agreed limits, and a test report is not a certification.' },
];
const TABS: { id: Tab; label: string; mx: number; my: number }[] = [
  { id: 'all', label: 'All', mx: 20, my: 244 },
  { id: 'cost', label: 'Cost & time', mx: 72, my: 244 },
  { id: 'lang', label: 'Languages', mx: 180, my: 244 },
  { id: 'pay', label: 'Payments', mx: 20, my: 288 },
  { id: 'sec', label: 'Security', mx: 118, my: 288 },
];
const inTab = (t: Tab) => ITEMS.filter((i) => t === 'all' || i.tab === t);
const firstOpen = (t: Tab) => inTab(t).find((i) => i.a)?.id ?? null;

const JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: ITEMS.filter((i) => i.a).map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});

/** Measures layout changes (accordion, filter) and tells ScrollTrigger once they settle, so later reveals stay in step. */
function useRefreshAfter(dep: unknown) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 700);
    return () => window.clearTimeout(id);
  }, [dep]);
}

function Tabs({ tab, setTab, size }: { tab: Tab; setTab: (t: Tab) => void; size: 'd' | 'm' }) {
  const list = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState<{ x: number; w: number } | null>(null);
  const measure = useCallback(() => {
    const el = list.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (el) setInd({ x: el.offsetLeft, w: el.offsetWidth });
  }, []);
  useLayoutEffect(() => { measure(); }, [tab, measure]);
  useEffect(() => {
    if (!list.current) return;
    const ro = new ResizeObserver(measure);
    ro.observe(list.current);
    return () => ro.disconnect();
  }, [measure]);
  const onKey = (e: React.KeyboardEvent) => {
    const i = TABS.findIndex((t) => t.id === tab);
    const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : -2;
    if (n === -2) return;
    e.preventDefault();
    const next = TABS[(n + TABS.length) % TABS.length];
    setTab(next.id);
    list.current?.querySelector<HTMLElement>(`[data-tab="${next.id}"]`)?.focus();
  };
  return (
    <div ref={list} className={`s10-tabs s10-tabs--${size}`} role="tablist" aria-label="Question topics" onKeyDown={onKey} data-t="5">
      {size === 'd' && ind && <span className="s10-ind" aria-hidden="true" style={{ transform: `translateX(${ind.x}px)`, width: ind.w }} />}
      {TABS.map((t) => (
        <button key={t.id} type="button" role="tab" data-tab={t.id} id={`s10-${size}-tab-${t.id}`} aria-selected={tab === t.id}
          aria-controls={`s10-${size}-panel`} tabIndex={tab === t.id ? 0 : -1} className="s10-tab" onClick={() => setTab(t.id)}
          style={size === 'm' ? { left: `${(t.mx - 20) / 10}rem`, top: `${(t.my - 244) / 10}rem` } : undefined}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

function Faq({ item, open, toggle, size }: { item: Item; open: boolean; toggle: () => void; size: 'd' | 'm' }) {
  const pid = `s10-${size}-a-${item.id}`;
  const qid = `s10-${size}-q-${item.id}`;
  const icon = <span className="s10-ic" aria-hidden="true"><i /><i /></span>;
  if (!item.a) {
    return (
      <div className={`s10-item is-static${item.m2 ? ' is-2' : ''}`}>
        <h3 className="s10-q"><span className="s10-qt">{item.q}</span>{icon}</h3>
      </div>
    );
  }
  return (
    <div className={`s10-item${open ? ' is-open' : ''}${item.m2 ? ' is-2' : ''}`}>
      <h3 className="s10-h">
        <button type="button" id={qid} className="s10-q" aria-expanded={open} aria-controls={pid} onClick={toggle}>
          <span className="s10-qt">{item.q}</span>{icon}
        </button>
      </h3>
      <div className="s10-a" id={pid} role="region" aria-labelledby={qid} inert={!open || undefined}>
        <div className="s10-a-in"><p>{item.a}</p></div>
      </div>
    </div>
  );
}

function List({ tab, openId, setOpen, size }: { tab: Tab; openId: string | null; setOpen: (id: string | null) => void; size: 'd' | 'm' }) {
  return (
    <div className="s10-panel" id={`s10-${size}-panel`} role="tabpanel" aria-labelledby={`s10-${size}-tab-${tab}`}>
      <ul className="s10-list" data-t="4" data-stagger>
        {inTab(tab).map((it) => (
          <li key={it.id}>
            <div className="s10-li" key={tab}>
              <Faq item={it} size={size} open={openId === it.id} toggle={() => setOpen(openId === it.id ? null : it.id)} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const STILL = 'Tell us what you want to build. We reply on WhatsApp in Arabic or English.';

/** S10 FAQ. Figma: desktop 1377:437 (1440 x 1320), mobile 1385:520 (390 x 1264); dark 1381:901 / 1386:761. */
export function S10Faq() {
  const [tab, setTabState] = useState<Tab>('all');
  const [openId, setOpen] = useState<string | null>('cost');
  const setTab = (t: Tab) => { setTabState(t); setOpen(firstOpen(t)); };
  useRefreshAfter(`${tab}:${openId}`);
  return (
    <section id="faq" className="sec s10" data-m-section aria-labelledby="s10-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      {/* seam: S9's navy (S9 is forced Light mode in both themes), stepped like cube blocks, violet edge + one cell */}
      <span className="s10-seam-w" data-theme="light" aria-hidden="true">
        <svg className="s10-seam d-only" viewBox="0 0 1440 110" preserveAspectRatio="none">
          <defs><linearGradient id="s10-seam-g" x1="0" x2="1440" y1="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
          </linearGradient></defs>
          <path d="M0 0H1440V72H1360V56H1280V24H1200V40H1120V56H1040V80H960V48H880V72H800V32H720V48H640V24H560V32H480V48H400V24H320V48H240V64H160V32H80V40H0V0Z" fill="var(--inverse)" />
          <path d="M1440 72H1360V56H1280V24H1200V40H1120V56H1040V80H960V48H880V72H800V32H720V48H640V24H560V32H480V48H400V24H320V48H240V64H160V32H80V40H0" fill="none" stroke="url(#s10-seam-g)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <rect x="1010" y="88" width="22" height="22" rx="4" fill="var(--cell)" />
        </svg>
        <svg className="s10-seam s10-seam--m m-only" viewBox="0 0 390 53" preserveAspectRatio="none">
          <defs><linearGradient id="s10m-seam-g" x1="0" x2="390" y1="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" stopOpacity=".15" /><stop offset=".5" stopColor="#9E7AFA" stopOpacity=".95" /><stop offset="1" stopColor="#8B5CF6" stopOpacity=".15" />
          </linearGradient></defs>
          <path d="M0 0H390V24H351V36H312V16H273V24H234V12H195V32H156V16H117V20H78V36H39V28H0V0Z" fill="var(--inverse)" />
          <path d="M390 24H351V36H312V16H273V24H234V12H195V32H156V16H117V20H78V36H39V28H0" fill="none" stroke="url(#s10m-seam-g)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <rect x="60" y="41" width="12" height="12" rx="3" fill="var(--cell)" />
        </svg>
      </span>

      {/* ---------------- desktop ---------------- */}
      <div className="canvas s10-d d-only">
        <span className="deco s10-blocks" data-depth="50" aria-hidden="true">
          <span className="s10-blocks-in" data-float="12"><span className="s10-rot s10-rot--b"><CubeArt art="blocks" solid={60} /></span></span>
        </span>
        <span className="deco s10-cube" data-depth="35" aria-hidden="true">
          <span className="s10-cube-in" data-float="9"><span className="s10-rot s10-rot--c"><CubeArt solid={60} /></span></span>
        </span>
        <h2 id="s10-title" className="s10-h2" data-t="2"><span className="hl">Questions, answered.</span></h2>
        <Tabs tab={tab} setTab={setTab} size="d" />
        <div className="s10-col">
          <List tab={tab} openId={openId} setOpen={setOpen} size="d" />
          <div className="s10-still" data-t="4">
            <p className="s10-still-t">Still not sure?</p>
            <p className="s10-still-b">{STILL}</p>
            <a className="btn s10-wa" href={waLink()} target="_blank" rel="noopener noreferrer" data-magnetic><i aria-hidden="true" />Message us on WhatsApp</a>
          </div>
        </div>
      </div>

      {/* ---------------- mobile ---------------- */}
      <div className="mcol s10-m m-only">
        <span className="deco s10m-blocks" data-depth="20" aria-hidden="true">
          <span className="s10m-blocks-in" data-float="6"><CubeArt art="blocks" solid={60} /></span>
        </span>
        <h2 className="s10m-h2" data-t="2"><span className="hl">Questions,</span><span className="hl">answered.</span></h2>
        <Tabs tab={tab} setTab={setTab} size="m" />
        <div className="s10m-col">
          <List tab={tab} openId={openId} setOpen={setOpen} size="m" />
          <div className="s10-still s10m-still" data-t="4">
            <p className="s10-still-t">Still not sure?</p>
            <p className="s10-still-b">{STILL}</p>
            <a className="btn s10-wa" href={waLink()} target="_blank" rel="noopener noreferrer">●  Message us on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
export default S10Faq;
