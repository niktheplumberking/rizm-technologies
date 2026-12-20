import React, { useLayoutEffect, useRef, useState } from 'react';
import { CONTACT_HREF } from '../site';
import './s2-services.css';

/* S2 Services. Figma: desktop 1366:521 (1440 x 1400), mobile 1382:470 (390 x 941); dark 1381:522 / 1386:470.
   The section uses the Light variable mode in both themes (navy band), so it carries data-theme="light".
   Figma shows one state (SEO, GEO & AEO). The other services' window content is the old site's own copy
   (src/components/WindowSelector.tsx, word for word); Cybersecurity testing has no old-site content, so its copy is the
   approved Figma service page "P10 Cybersecurity testing" (1260:437) hero headline, first lead sentence and sample log. */

type Svc = {
  id: string; name: string; dock: string; slug: string;
  l1: string; l2?: string; body: string; mock: React.FC<{ m?: boolean }>;
};

/* ---------------------------------------------------------------- example mocks (inside the panel's example box) */
function Tag() {
  return <span className="s2x-tag" aria-hidden="true">EXAMPLE</span>;
}

function SearchIcon() {
  return (
    <svg className="s2x-sicon" viewBox="0 0 25 25" fill="none" aria-hidden="true">
      <path d="M9.005 1C11.1263 1.00133 13.1602 1.84511 14.6595 3.3458C16.1588 4.84648 17.0007 6.8812 17 9.0025C16.9993 11.1238 16.1562 13.158 14.656 14.6577C13.1558 16.1575 11.1213 17 9 17C6.8787 17 4.84425 16.1575 3.34403 14.6577C1.84381 13.158 1.00066 11.1238 1 9.0025C0.999337 6.8812 1.84121 4.84648 3.34049 3.3458C4.83978 1.84511 6.8737 1.00133 8.995 1H9.005Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--muted)' }} />
      <path d="M1 1L7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--muted)' }} />
    </svg>
  );
}

/** SEO, GEO & AEO: the Figma state (1366:553 / 1382:490), 1:1. */
function MockSeo({ m }: { m?: boolean }) {
  return (
    <div className="s2x s2x-seo">
      <Tag />
      <div className="s2x-search">
        {!m && <SearchIcon />}
        <p lang="ar" dir="rtl">افضل شركة تطوير مواقع في الرياض</p>
      </div>
      <div className="s2x-ai">
        {m ? <p className="s2x-ai-h">✦ AI answer</p> : (
          <p className="s2x-ai-h"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C9 6 10 7 16 8C10 9 9 10 8 16C7 10 6 9 0 8C6 7 7 6 8 0Z" style={{ fill: 'var(--cell)' }} /></svg>AI answer</p>
        )}
        <p className="s2x-ai-t">RIZM builds bilingual websites, apps and ERP for businesses in Saudi Arabia.</p>
      </div>
      <div className="s2x-res">
        <p className="s2x-res-u">rizm.sa › services</p>
        <p className="s2x-res-t">RIZM | Websites, ERP &amp; AI in Saudi Arabia</p>
      </div>
    </div>
  );
}

/** Websites: old site "TAB 1: WEBSITES" (code editor + live preview of MindXBridge). */
function MockWeb({ m }: { m?: boolean }) {
  return (
    <div className="s2x s2x-web">
      <Tag />
      <p className="s2x-head mono">MindXBridge <span>·</span> git:(main)</p>
      {!m && (
        <div className="s2x-card s2x-code">
          <p className="s2x-code-tab mono"><b>MindXInterface.tsx</b><span>Saved</span></p>
          <pre className="s2x-code-body mono">
            <span className="c">{'// MindXBridge: Clinical Research Platform'}</span>{'\n'}
            <span className="k">import</span>{' { useResearchPrograms } '}<span className="k">from</span>{' '}<span className="s">'@mindx/incubator'</span>;{'\n'}
            {'\n'}
            <span className="k">export function</span>{' '}<span className="f">MindXBridgePortal</span>{'() {'}{'\n'}
            {'  '}<span className="k">const</span>{' { programs, fellows } ='}{'\n'}
            {'    '}<span className="f">useResearchPrograms</span>{'({'}{'\n'}
            {'      hub: '}<span className="s">'riyadh-headquarters'</span>,
          </pre>
          <p className="s2x-code-foot mono"><span>ready - compiled in 184ms</span><span>UTF-8 · TSX</span></p>
        </div>
      )}
      <div className="s2x-card s2x-prev">
        <p className="s2x-prev-bar mono"><span>https://mindxbridge.com</span><span className="s2x-ok">SSR Ready</span></p>
        <img src="/v5/s2/mindxbridge.webp" alt="MindXBridge: Your Complete Research Incubator & Publication Pipeline" width={720} height={450} loading="lazy" decoding="async" />
      </div>
      {m && <p className="s2x-foot mono">ready - compiled in 184ms</p>}
    </div>
  );
}

/** Applications: old site "TAB 2: APPLICATIONS" (state store, app preview, diagnostics). */
function MockApps({ m }: { m?: boolean }) {
  return (
    <div className="s2x s2x-apps">
      <Tag />
      <div className="s2x-card s2x-state">
        <p className="s2x-card-h"><span>State &amp; Network Store</span><span className="s2x-acc">Zustand</span></p>
        <p className="mono"><span className="k">auth.session</span>: <span className="s">"STC_ENTERPRISE_VALID"</span></p>
        <p className="mono"><span className="k">fleet.activeUnits</span>: <span className="n">42</span></p>
        <p className="mono"><span className="k">geo.meshZone</span>: <span className="s">"sa-central-riyadh"</span></p>
        {!m && <p className="mono"><span className="k">offlineSync.queue</span>: <span className="n">0 items</span> (Synced)</p>}
      </div>
      <div className="s2x-phone">
        <p className="s2x-phone-bar mono"><span>9:41</span><span>5G · 100%</span></p>
        <p className="s2x-eyebrow">Enterprise Logistics</p>
        <p className="s2x-phone-t">Riyadh Command Center</p>
        <div className="s2x-kpis">
          <p><span>Active Missions</span><b>184</b></p>
          <p><span>SLA Compliance</span><b>99.8%</b></p>
        </div>
      </div>
      {!m && (
        <div className="s2x-card s2x-diag">
          <p className="s2x-card-h"><span>Diagnostics</span></p>
          <p><span>UI Thread</span><b className="mono">16.6ms (60 FPS)</b></p>
          <p><span>Memory Heap</span><b className="mono">48.2 MB / 512 MB</b></p>
          <p><span>Crash Rate</span><b className="mono">0.00%</b></p>
        </div>
      )}
    </div>
  );
}

/** ERP systems: old site "TAB 3: CUSTOM SYSTEMS" (KPI cards + PO table). */
function MockErp({ m }: { m?: boolean }) {
  const rows = [
    ['PO-2026-9812', 'NEOM Infrastructure Logistics', '4,250,000', 'Cleared'],
    ['PO-2026-9813', 'Red Sea Global Marine Ops', '1,890,000', 'In Transit'],
    ['PO-2026-9814', 'Diriyah Gate Development Authority', '840,000', 'Cleared'],
  ];
  return (
    <div className="s2x s2x-erp">
      <Tag />
      <div className="s2x-kpi3">
        <div className="s2x-card"><span className="mono">Quarterly Volume</span><b>SAR 48.9M</b><i className="s2x-ok">↑ 22.4% vs Q3</i></div>
        <div className="s2x-card"><span className="mono">ZATCA Cleared</span><b>184,290</b>{!m && <i>100% Cryptographically Stamped</i>}</div>
        {!m && <div className="s2x-card"><span className="mono">Gov System Health</span><b>99.99%</b><i>Tier-4 Sovereign DC</i></div>}
      </div>
      <div className="s2x-card s2x-table" role="presentation">
        <p className="s2x-tr s2x-th mono"><span>PO Reference</span>{!m && <span>Enterprise Vendor / Client</span>}<span>Value (SAR)</span><span>Status</span></p>
        {rows.slice(0, m ? 2 : 3).map((r) => (
          <p className="s2x-tr" key={r[0]}><b>{r[0]}</b>{!m && <span>{r[1]}</span>}<span className="mono">{r[2]}</span><span><i className={r[3] === 'Cleared' ? 'is-ok' : 'is-go'}>{r[3]}</i></span></p>
        ))}
      </div>
    </div>
  );
}

/** AI & Automation: old site "TAB 4: AI AUTOMATIONS" (workflow nodes + payload). */
function MockAi({ m }: { m?: boolean }) {
  const nodes = [
    ['Webhook Trigger', 'POST /v1/incoming-lead', '200 OK · 12ms'],
    ['Gov Registry Sync', 'Qiwa / CR / ZATCA verify', 'CR #1010 Valid'],
    ['Gemini Enterprise', 'SLA & Contract Reasoning', 'Confidence 99.4%'],
    ['ERP & Exec Dispatch', 'Upsert DB + WhatsApp', 'Dispatched · 8ms'],
  ];
  return (
    <div className="s2x s2x-ai4">
      <Tag />
      <div className="s2x-flow">
        {nodes.map((n, i) => (
          <div className="s2x-card s2x-node" key={n[0]}>
            <p className="s2x-node-t"><i aria-hidden="true" />{n[0]}</p>
            <p className="s2x-node-s mono">{n[1]}</p>
            <p className={`s2x-node-r mono${i === 2 ? ' s2x-acc' : ' s2x-ok'}`}>{n[2]}</p>
          </div>
        ))}
      </div>
      {!m && (
        <div className="s2x-card s2x-pay">
          <p className="s2x-card-h mono"><span>LIVE PAYLOAD STREAM (JSON)</span><span className="s2x-ok">Pipeline Total: 134ms</span></p>
          <p className="mono s2x-json">{'{"event": "enterprise_lead", "cr_number": "101098412", "ai_risk_score": 0.02, "zatca_cleared": true, "routed_to": "Tier-1 Account Exec"}'}</p>
        </div>
      )}
    </div>
  );
}

/** Cybersecurity testing: Figma P10 (1260:437) "pentest.log · sample" (no old-site content exists for this service). */
function MockSec({ m }: { m?: boolean }) {
  const log = [
    ['09:02', 'SCOPE', '3 hosts, 1 web app, 1 API · approved'],
    ['09:05', 'RECON', 'subdomains found: 14'],
    ['09:31', 'WEB', 'login form: no rate limit'],
    ['10:48', 'API', "user can read other users' orders"],
  ];
  return (
    <div className="s2x s2x-sec">
      <Tag />
      <p className="s2x-head mono">pentest.log · sample</p>
      <div className="s2x-card s2x-log">
        {log.slice(0, m ? 3 : 4).map((l) => (
          <p className="s2x-log-r" key={l[0]}><span className="mono s2x-log-t">{l[0]}</span><span className="mono s2x-log-k">{l[1]}</span><span>{l[2]}</span></p>
        ))}
      </div>
      <p className="s2x-foot">Sample log, not a real client</p>
    </div>
  );
}

const SVCS: Svc[] = [
  { id: 'seo', name: 'SEO, GEO & AEO', dock: 'SEO', slug: 'seo-geo-aeo', l1: 'Be found on Google.', l2: 'And in AI answers.',
    body: 'Help customers find your website on Google, search engines and AI answers through SEO, GEO and AEO.', mock: MockSeo },
  { id: 'web', name: 'Websites', dock: 'Websites', slug: 'website-development', l1: 'Web Engineering', l2: '& Platforms.',
    body: 'High-performance web architecture, modern frontend frameworks, and live reactive code previews.', mock: MockWeb },
  { id: 'apps', name: 'Applications', dock: 'Apps', slug: 'application-development', l1: 'Full-Stack Application', l2: 'Development.',
    body: 'Cross-platform native applications with real-time state inspection, API telemetry, and low-latency client runtimes.', mock: MockApps },
  { id: 'erp', name: 'ERP systems', dock: 'ERP', slug: 'erp-systems', l1: 'Enterprise ERP', l2: '& Core Systems.',
    body: 'Custom enterprise architectures, distributed SQL backends, ZATCA tax compliance, and automated operational pipelines.', mock: MockErp },
  { id: 'ai', name: 'AI & Automation', dock: 'AI', slug: 'ai-automation', l1: 'Autonomous AI Workflow', l2: 'Orchestration.',
    body: 'Visual event-driven workflow engine connecting enterprise LLMs, multi-agent logic, webhooks, and database triggers.', mock: MockAi },
  { id: 'sec', name: 'Cybersecurity testing', dock: 'Security', slug: 'cybersecurity-testing', l1: 'Find the holes', l2: 'before attackers do.',
    body: 'Rizm runs penetration tests on websites, apps, networks and cloud setups for Saudi organisations.', mock: MockSec },
];

/* ---------------------------------------------------------------- dock icons (Figma 1366:573..584, paths 1:1) */
const ICONS: Record<string, React.ReactNode> = {
  seo: <path transform="translate(-18 -8)" d="M51.005 41L60.005 50M44.005 24C46.6567 24.0013 49.1994 25.0558 51.0737 26.9316C52.9481 28.8073 54.0007 31.3508 54 34.0025C53.9993 36.6542 52.9455 39.1971 51.0702 41.072C49.1949 42.9468 46.6517 44 44 44C41.3483 44 38.8051 42.9468 36.9298 41.072C35.0545 39.1971 34.0007 36.6542 34 34.0025C33.9993 31.3508 35.0519 28.8073 36.9263 26.9316C38.8006 25.0558 41.3433 24.0013 43.995 24H44.005Z" />,
  web: <path d="M30.005 16C33.7176 16.0013 37.2776 17.4773 39.9021 20.1032C42.5266 22.7291 44.0007 26.2899 44 30.0025C43.9993 33.7151 42.524 37.2754 39.8986 39.9004C37.2732 42.5253 33.7126 44 30 44C26.2874 44 22.7268 42.5253 20.1014 39.9004C17.476 37.2754 16.0007 33.7151 16 30.0025C15.9993 26.2899 17.4734 22.7291 20.0979 20.1032C22.7224 17.4773 26.2824 16.0013 29.995 16H30.005ZM30.005 16C22.005 24 22.005 36 30.005 44C38.005 36 38.005 24 30.005 16ZM16.005 30H44.005" />,
  apps: <path d="M23 41H29M19 16H33C35 16 36 17 36 19V43C36 45 35 46 33 46H19C17 46 16 45 16 43V19C16 17 17 16 19 16Z" />,
  erp: <path d="M16 16H27V27H16V16ZM33 16H44V27H33V16ZM16 33H27V44H16V33ZM33 33H44V44H33V33Z" />,
  ai: <path d="M32 16C33.5 27 37 30.5 48 32C37 33.5 33.5 37 32 48C30.5 37 27 33.5 16 32C27 30.5 30.5 27 32 16Z" />,
  sec: <path d="M23 31L27.5 35.5L35 27M29 16L42 21V30C42 38 36 44 29 47C22 44 16 38 16 30V21L29 16Z" />,
};

/* The Figma icon paths are drawn top-left of their 68 x 68 tile; these offsets (viewBox units) move each icon's bounding box
   centre onto the tile centre (34, 34). */
const ICON_OFF: Record<string, [number, number]> = { seo: [5, 5], web: [4, 4], apps: [8, 3], erp: [4, 4], ai: [2, 2], sec: [5, 2.5] };

function Panes({ active, m }: { active: number; m?: boolean }) {
  return (
    <div className={m ? 's2m-panes' : 's2-panes'}>
      {SVCS.map((s, i) => {
        const Mock = s.mock;
        const on = i === active;
        return (
          <div key={s.id} id={`s2-pane-${m ? 'm' : 'd'}-${s.id}`} className={`s2-pane${on ? ' is-on' : ''}`} role="tabpanel"
            aria-labelledby={`s2-tab-${m ? 'm' : 'd'}-${s.id}`} aria-hidden={on ? undefined : true} inert={on ? undefined : true}>
            <h3 className="s2-pt"><span className="s2-pt1">{s.l1}</span>{s.l2 && <span className="s2-pt2">{s.l2}</span>}</h3>
            <p className="s2-pb">{s.body}</p>
            <div className="s2-box"><Mock m={m} /></div>
            <a className="s2-pbtn" href={CONTACT_HREF}>Explore {s.dock}<span aria-hidden="true">→</span></a>
          </div>
        );
      })}
    </div>
  );
}

export function S2Services() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const tabsM = useRef<HTMLDivElement>(null);
  const tip = hover ?? active;
  // The tooltip box eases to the width of its new label (measured), so it never snaps.
  const tipRef = useRef<HTMLParagraphElement>(null);
  const [tipW, setTipW] = useState<number | null>(null);
  useLayoutEffect(() => {
    const measure = () => { const sp = tipRef.current?.children[tip] as HTMLElement | undefined; if (sp) setTipW(sp.offsetWidth); };
    measure();
    document.fonts?.ready.then(measure);
  }, [tip]);

  const pick = (i: number) => setActive(i);
  const pickM = (i: number) => {
    setActive(i);
    const row = tabsM.current; const b = row?.children[i] as HTMLElement | undefined;
    if (row && b) row.scrollTo({ left: Math.max(0, b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2), behavior: 'smooth' });
  };
  const onKey = (e: React.KeyboardEvent, go: (i: number) => void, list: HTMLElement | null) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    const home = e.key === 'Home', end = e.key === 'End';
    if (!d && !home && !end) return;
    e.preventDefault();
    const n = home ? 0 : end ? SVCS.length - 1 : (active + d + SVCS.length) % SVCS.length;
    go(n);
    (list?.querySelectorAll<HTMLElement>('[role="tab"]')[n])?.focus();
  };
  const sideRef = useRef<HTMLDivElement>(null);

  return (
    <section id="services" className="sec s2" data-theme="light" data-m-section aria-labelledby="s2-h">
      {/* ---------------- desktop ---------------- */}
      <div className="canvas s2-d d-only">
        <span className="glow s2-glow" data-depth="40" />
        <h2 id="s2-h" className="s2-h" data-t="2">
          <span className="hl">Take shortcuts,</span>
          <span className="hl s2-h2">not detours.</span>
        </h2>
        <p className="s2-lead" data-t="3">One interface, everything you need.</p>

        <div className="s2-win" data-t="4">
          <span className="s2-bar" />
          <span className="s2-dot" style={{ left: '2rem', background: '#ff5f57' }} />
          <span className="s2-dot" style={{ left: '4rem', background: '#febc2e' }} />
          <span className="s2-dot" style={{ left: '6rem', background: '#28c840' }} />
          <p className="s2-url" aria-hidden="true">
            {SVCS.map((s, i) => <span key={s.id} className={i === active ? 'is-on' : ''}>rizm.sa / services / {s.slug}</span>)}
          </p>
          <div className="s2-side" ref={sideRef}>
            <p className="s2-side-h">Services</p>
            <span className="s2-sel" style={{ transform: `translateY(${active * 5.6}rem)` }} aria-hidden="true"><i /></span>
            <div role="tablist" aria-label="Services" aria-orientation="vertical" className="s2-tabs">
              {SVCS.map((s, i) => (
                <button key={s.id} id={`s2-tab-d-${s.id}`} type="button" role="tab" aria-selected={i === active} aria-controls={`s2-pane-d-${s.id}`}
                  tabIndex={i === active ? 0 : -1} className={`s2-tab${i === active ? ' is-on' : ''}`}
                  onClick={() => pick(i)} onKeyDown={(e) => onKey(e, pick, sideRef.current)}>{s.name}</button>
              ))}
            </div>
          </div>
          <span className="s2-div" />
          <div className="s2-panel"><Panes active={active} /></div>
          <span className="s2-win-edge" aria-hidden="true" />
        </div>

        <div className="s2-dock" data-t="5" onMouseLeave={() => setHover(null)}>
          <span className="s2-glass" />
          {SVCS.map((s, i) => (
            <button key={s.id} type="button" className={`s2-tile${i === active ? ' is-on' : ''}`} style={{ left: `${(16 + 84 * i) / 10}rem` }}
              aria-label={s.name} aria-pressed={i === active} aria-controls={`s2-pane-d-${s.id}`}
              onClick={() => pick(i)} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}>
              <span className="s2-tile-in">
                <svg viewBox="0 0 68 68" fill="none" aria-hidden="true">
                  <g strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${ICON_OFF[s.id].join(' ')})`}>{ICONS[s.id]}</g>
                </svg>
              </span>
            </button>
          ))}
          <p className="s2-tip" ref={tipRef} aria-hidden="true"
            style={{ ['--tx' as string]: `${(50 + 84 * tip) / 10}rem`, width: tipW === null ? undefined : `calc(${tipW}px + 2.4rem)` }}>
            {SVCS.map((s, i) => <span key={s.id} className={i === tip ? 'is-on' : ''}>{s.name}</span>)}
          </p>
        </div>
        <p className="s2-line" data-t="3">Websites · Apps · ERP · AI &amp; Automation · Cybersecurity testing</p>
      </div>

      {/* ---------------- mobile ---------------- */}
      <div className="mcol s2-m m-only">
        <h2 className="s2m-h" data-t="2">
          <span className="hl">Take shortcuts,</span>
          <span className="hl s2-h2">not detours.</span>
        </h2>
        <p className="s2m-lead" data-t="3">One interface, everything you need.</p>
        <div className="s2m-win" data-t="4">
          <span className="s2m-bar">
            <i style={{ background: '#ff5f57' }} /><i style={{ background: '#febc2e' }} /><i style={{ background: '#28c840' }} />
          </span>
          <div className="s2m-tabs-wrap">
            <div className="s2m-tabs" ref={tabsM} role="tablist" aria-label="Services" onKeyDown={(e) => onKey(e, pickM, tabsM.current)}>
              {SVCS.map((s, i) => (
                <button key={s.id} id={`s2-tab-m-${s.id}`} type="button" role="tab" aria-selected={i === active} aria-controls={`s2-pane-m-${s.id}`}
                  tabIndex={i === active ? 0 : -1} className={`s2m-tab${i === active ? ' is-on' : ''}`} onClick={() => pickM(i)}>{s.name}</button>
              ))}
            </div>
            <span className="s2m-fade" aria-hidden="true" />
          </div>
          <Panes active={active} m />
        </div>
      </div>
    </section>
  );
}
export default S2Services;
