/* English copy of the v5 homepage, extracted word for word from src/v5 (sections, ui, site.ts) and index.html on
 * 20 Dec 2026. Not wired yet: the components still hold their own strings (see README.md in this folder).
 * Heading parts: where the JSX splits a heading into <span className="hl"> lines (or <br />), the parts are a tuple in
 * the same order, so the layout can stay the same. Tuples are fixed-length: ar.ts must use the same number of parts.
 * Placeholders: {dock}, {value} are filled in by the component. */

export const en = {
  /* index.html <head> + static loader + Home.tsx */
  meta: {
    title: 'RIZM | Digital transformation partner for Saudi businesses',
    description:
      'The all in one Saudi businesses solutions platform for smart, cost effective, revenue driving technology integrations. Websites, applications, ERP, AI and automation, cybersecurity testing.',
    ogTitle: 'RIZM | Digital transformation partner',
    ogDescription: 'The all in one Saudi businesses solutions platform for smart, cost effective, revenue driving technology integrations.',
    /** index.html loader: <div class="ld-meta"><span>…</span> */
    loaderTagline: 'Make your next move',
    /** Home.tsx sr-only skip link */
    skipToContent: 'Skip to content',
  },

  /* ui/Nav.tsx + site.ts NAV */
  nav: {
    links: ['Home', 'Services', 'Work', 'Studio', 'Contact'],
    mainAria: 'Main',
    homeAria: 'RIZM home',
    wordmark: 'rizm',
    /** desktop pill language marker: "<current> · <other>" */
    langCurrent: 'EN',
    langOther: 'عربي',
    langOtherTitle: 'Arabic version in progress',
    cta: 'Schedule a Consult',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    /** mobile menu, lang="ar" line */
    menuTagline: 'نصنع الخطوة اللي بعدها.',
  },

  /* ui/ThemeToggle.tsx */
  theme: {
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
  },

  /* S1Hero.tsx */
  s1: {
    sectionAria: 'RIZM',
    /** 3 .hl lines; the last one is wrapped in .grad */
    headline: ['Your digital', 'transformation', 'partner.'],
    sub: 'The all in one Saudi businesses solutions platform for smart, cost effective, revenue driving technology integrations.',
    cta: 'Schedule a Consult',
    whatsapp: 'Message us on WhatsApp',
    /** lang="ar" brand line under the CTAs (already Arabic on the English page) */
    tagline: 'نصنع الخطوة اللي بعدها.',
    bandLabel: 'Relied on by brands',
    /** logo alts, LOGOS order */
    logoAlts: ['Court Hub', 'Brain Tech', 'Dan Cafe', 'Hisba', 'Health Steps', 'Soot'],
  },

  /* S2Services.tsx */
  s2: {
    heading: ['Take shortcuts,', 'not detours.'],
    lead: 'One interface, everything you need.',
    sideHeading: 'Services',
    tablistAria: 'Services',
    /** "Explore {dock}" button in each pane */
    explore: 'Explore {dock}',
    /** URL bar: "rizm.sa / services / <slug>" (slug stays Latin) */
    urlPrefix: 'rizm.sa / services / ',
    line: 'Websites · Apps · ERP · AI & Automation · Cybersecurity testing',
    exampleTag: 'EXAMPLE',
    /** SVCS order: seo, web, apps, erp, ai, sec. name = tab/tooltip/aria, dock = "Explore {dock}", title = [l1, l2] */
    services: [
      { name: 'SEO, GEO & AEO', dock: 'SEO', title: ['Be found on Google.', 'And in AI answers.'],
        body: 'Help customers find your website on Google, search engines and AI answers through SEO, GEO and AEO.' },
      { name: 'Websites', dock: 'Websites', title: ['Web Engineering', '& Platforms.'],
        body: 'High-performance web architecture, modern frontend frameworks, and live reactive code previews.' },
      { name: 'Applications', dock: 'Apps', title: ['Full-Stack Application', 'Development.'],
        body: 'Cross-platform native applications with real-time state inspection, API telemetry, and low-latency client runtimes.' },
      { name: 'ERP systems', dock: 'ERP', title: ['Enterprise ERP', '& Core Systems.'],
        body: 'Custom enterprise architectures, distributed SQL backends, ZATCA tax compliance, and automated operational pipelines.' },
      { name: 'AI & Automation', dock: 'AI', title: ['Autonomous AI Workflow', 'Orchestration.'],
        body: 'Visual event-driven workflow engine connecting enterprise LLMs, multi-agent logic, webhooks, and database triggers.' },
      { name: 'Cybersecurity testing', dock: 'Security', title: ['Find the holes', 'before attackers do.'],
        body: 'Rizm runs penetration tests on websites, apps, networks and cloud setups for Saudi organisations.' },
    ],
    /** Text inside the EXAMPLE boxes. The MockWeb code-editor body (syntax-coloured <pre>) is not extracted: it is code
     *  and stays identical in both languages. */
    mocks: {
      seo: {
        query: 'افضل شركة تطوير مواقع في الرياض',
        aiHeading: 'AI answer',
        aiText: 'RIZM builds bilingual websites, apps and ERP for businesses in Saudi Arabia.',
        resultUrl: 'rizm.sa › services',
        resultTitle: 'RIZM | Websites, ERP & AI in Saudi Arabia',
      },
      web: {
        head: 'MindXBridge · git:(main)',
        file: 'MindXInterface.tsx',
        saved: 'Saved',
        compiled: 'ready - compiled in 184ms',
        encoding: 'UTF-8 · TSX',
        url: 'https://mindxbridge.com',
        ssr: 'SSR Ready',
        imgAlt: 'MindXBridge: Your Complete Research Incubator & Publication Pipeline',
      },
      apps: {
        stateTitle: 'State & Network Store',
        stateLib: 'Zustand',
        queueValue: '0 items',
        queueSynced: '(Synced)',
        phoneTime: '9:41',
        phoneSignal: '5G · 100%',
        eyebrow: 'Enterprise Logistics',
        title: 'Riyadh Command Center',
        kpis: [
          { label: 'Active Missions', value: '184' },
          { label: 'SLA Compliance', value: '99.8%' },
        ],
        diagTitle: 'Diagnostics',
        diag: [
          { label: 'UI Thread', value: '16.6ms (60 FPS)' },
          { label: 'Memory Heap', value: '48.2 MB / 512 MB' },
          { label: 'Crash Rate', value: '0.00%' },
        ],
      },
      erp: {
        kpis: [
          { label: 'Quarterly Volume', value: 'SAR 48.9M', note: '↑ 22.4% vs Q3' },
          { label: 'ZATCA Cleared', value: '184,290', note: '100% Cryptographically Stamped' },
          { label: 'Gov System Health', value: '99.99%', note: 'Tier-4 Sovereign DC' },
        ],
        columns: ['PO Reference', 'Enterprise Vendor / Client', 'Value (SAR)', 'Status'],
        /** [reference, vendor, value, status]. The component styles status by comparing to 'Cleared': wire by index. */
        rows: [
          ['PO-2026-9812', 'NEOM Infrastructure Logistics', '4,250,000', 'Cleared'],
          ['PO-2026-9813', 'Red Sea Global Marine Ops', '1,890,000', 'In Transit'],
          ['PO-2026-9814', 'Diriyah Gate Development Authority', '840,000', 'Cleared'],
        ],
      },
      ai: {
        /** [title, sub (mono), result (mono)] */
        nodes: [
          ['Webhook Trigger', 'POST /v1/incoming-lead', '200 OK · 12ms'],
          ['Gov Registry Sync', 'Qiwa / CR / ZATCA verify', 'CR #1010 Valid'],
          ['Gemini Enterprise', 'SLA & Contract Reasoning', 'Confidence 99.4%'],
          ['ERP & Exec Dispatch', 'Upsert DB + WhatsApp', 'Dispatched · 8ms'],
        ],
        payloadTitle: 'LIVE PAYLOAD STREAM (JSON)',
        payloadTotal: 'Pipeline Total: 134ms',
        payload: '{"event": "enterprise_lead", "cr_number": "101098412", "ai_risk_score": 0.02, "zatca_cleared": true, "routed_to": "Tier-1 Account Exec"}',
      },
      sec: {
        head: 'pentest.log · sample',
        /** [time, key, text] */
        log: [
          ['09:02', 'SCOPE', '3 hosts, 1 web app, 1 API · approved'],
          ['09:05', 'RECON', 'subdomains found: 14'],
          ['09:31', 'WEB', 'login form: no rate limit'],
          ['10:48', 'API', "user can read other users' orders"],
        ],
        foot: 'Sample log, not a real client',
      },
    },
  },

  /* S3Work.tsx */
  s3: {
    heading: ['Architected for Scale,', 'Proven in Production.'],
    lead: 'A continuous showcase of enterprise engines, spatial interfaces, and sovereign infrastructure.',
    tablistAria: 'Projects',
    rowLabels: { type: 'TYPE', features: 'FEATURES', status: 'STATUS' },
    viewProject: 'View project',
    /** CASES order: Court Hub, MindXBridge, MindXBridge Academy. short = mobile tab label */
    cases: [
      { name: 'Court Hub', short: 'Court Hub', desc: 'Booking platform with payments and an admin dashboard.', type: 'Web app',
        feat: 'Bookings · Payments · Admin', status: 'Live', alt: 'Court Hub website: premium padel courts and a curated shop' },
      { name: 'MindXBridge', short: 'MindXBridge', desc: 'Research and medical education platform, Jeddah', type: 'Online store',
        feat: 'SEO · GEO · Arabic content', status: 'Live', alt: 'MindXBridge website: Your Complete Research Incubator & Publication Pipeline' },
      { name: 'MindXBridge Academy', short: 'Academy', desc: 'Research and medical education platform, Jeddah', type: 'Online academy',
        feat: 'SEO · GEO · Arabic content', status: 'Live', alt: 'MindXBridge Academy website: Build your knowledge. Shape your next step.' },
    ],
    /** floating desktop chips (name + sub) and mobile chips (name only), CHIPS / CHIPS_M order */
    chips: [
      { name: 'Court Hub', sub: 'Booking platform' },
      { name: 'MindXBridge', sub: 'Online store' },
      { name: 'MindXBridge Academy', sub: 'Online academy' },
    ],
    chipsMobile: ['Court Hub', 'MindXBridge', 'Academy'],
  },

  /* S4Process.tsx */
  s4: {
    srHeading: 'How we work: Discovery, Direction, Delivery, Momentum',
    metalWord: 'DISCOVERY',
    card: {
      title: 'Start with the facts.',
      lead: 'We listen closely, map the real problem, and turn uncertainty into a focused plan.',
      body: 'We align on the problem, the people affected, and the outcome worth pursuing before a solution is chosen.',
    },
    stages: [
      { word: 'DIRECTION', line: 'We shape the product, workflows, and technical decisions around what the business actually needs.' },
      { word: 'DELIVERY', line: 'We build, connect, and test in focused iterations—keeping progress visible from first sprint to release.' },
      { word: 'MOMENTUM', line: 'We launch with confidence, learn from real use, and keep the system moving as the business grows.' },
    ],
  },

  /* S5Security.tsx */
  s5: {
    heading: ['Built it with AI?', 'Find the gaps before they expose your data.'],
    body: 'We test your website, application, or ERP for weak permissions, vulnerable APIs, and exposed data. Then help your team review fixes and verify the results.',
    chips: ['Permissions', 'APIs', 'Authentication', 'Account isolation'],
    note: 'Assessments start with written authorization, agreed targets, and testing limits. A test report is not a certification.',
    cta: 'Request a security assessment',
    consoleTitle: 'permission-check — demo',
    consoleTag: 'ILLUSTRATIVE',
    consoleAria:
      'Illustrative permission check: a scan maps screens, roles and APIs, finds that /api/orders?id=1043 is readable by another customer (severity high, account isolation), scopes the query to the session owner, and a retest confirms access is denied and the finding is closed.',
    /** the rail shows both languages on the English page: <b>{en}</b> <span lang="ar">{ar}</span> */
    steps: [
      { en: 'Map', ar: 'نرسم' },
      { en: 'Test', ar: 'نفحص' },
      { en: 'Explain', ar: 'نوضّح' },
      { en: 'Fix', ar: 'نعالج' },
      { en: 'Retest', ar: 'نعيد الفحص' },
    ],
    /** console lines (terminal output, leading spaces are significant) */
    linesDesktop: [
      '$ rizm scan --target app.example.sa',
      '→ mapping screens, roles, APIs …',
      '  /customer/portal      role: customer',
      '  /admin/dashboard      role: admin',
      '  /api/orders           role-bound',
      '! /api/orders?id=1043  readable by customer_B',
      '  severity: high · account isolation',
      '→ fix: scope query to session owner',
      '$ rizm retest /api/orders',
      '✓ access denied for customer_B',
      '✓ finding closed · report updated',
    ],
    linesMobile: [
      '$ rizm scan --target app.example.sa',
      '→ mapping screens, roles, APIs …',
      '  /customer/portal   role: customer',
      '  /admin/dashboard   role: admin',
      '  /api/orders        role-bound',
      '! /api/orders?id=1043',
      '  readable by customer_B',
      '  severity: high · account isolation',
      '→ fix: scope query to session owner',
      '$ rizm retest /api/orders',
      '✓ access denied for customer_B',
      '✓ finding closed · report updated',
    ],
  },

  /* S6Ai.tsx */
  s6: {
    heading: ['Less repetition.', 'More progress.'],
    body: 'AI assistants and automations built around how your team already works. Customers get answers faster. Your people stop copying data between tools.',
    rows: [
      { title: 'Assistants in Arabic and English', body: 'On WhatsApp and your website, trained on your own services and policies.' },
      { title: 'Workflows that connect your tools', body: 'Orders, bookings and leads move between your systems without manual entry.' },
      { title: 'Reports that build themselves', body: 'Daily and weekly summaries, sent to the people who need them.' },
    ],
    cta: 'Explore AI solutions',
    /** NODES order: [kind, name] */
    nodes: [
      ['CHANNEL', 'WhatsApp'],
      ['CHANNEL', 'Website chat'],
      ['SYSTEM', 'CRM'],
      ['SYSTEM', 'Email'],
      ['SYSTEM', 'ERP'],
      ['OUTPUT', 'Daily report'],
    ],
    hub: { word: 'rizm', kind: 'AI AGENT', tasks: 'Answers · Routes · Logs' },
    phone: { name: 'RIZM Assistant', status: 'online', tag: 'SAMPLE CONVERSATION', input: 'اكتب رسالتك…' },
    /** sample chat, already Arabic on the English page. Bubbles alternate customer / assistant; inner arrays = <br /> lines */
    chatDesktop: [
      ['أبغى أعرف وين طلبي رقم', '1043'],
      ['طلبك خرج للتوصيل،', 'ويوصلك بكرة قبل الساعة 5', 'مساءً.'],
      ['تمام، أقدر أغيّر العنوان؟'],
      ['أكيد. أرسل لي العنوان الجديد', 'وأحدّثه لك الحين.'],
    ],
    chatMobile: [
      ['أبغى أعرف وين طلبي رقم 1043'],
      ['طلبك خرج للتوصيل، ويوصلك بكرة قبل الساعة', '5 مساءً.'],
      ['تمام، أقدر أغيّر العنوان؟'],
      ['أكيد. أرسل لي العنوان الجديد وأحدّثه لك الحين.'],
    ],
  },

  /* S7Trust.tsx */
  s7: {
    heading: ['Trust starts', 'with how we work.'],
    lead: 'Data protection, security, and sector requirements inform the project from the start.',
    note: 'Requirements are assessed against our role, the client’s sector, and the service scope. Registrations and certifications require verified evidence; a test report is not a certification.',
    /** SEALS order. code = badge text (regulator acronyms) */
    seals: [
      { code: ['PDPL'], title: 'Data protection', body: 'Clear roles. Only the data you need.' },
      { code: ['NCA'], title: 'Cybersecurity', body: 'Controls appropriate to your project.' },
      { code: ['CST'], title: 'Hosting & operations', body: 'Processing locations and responsibilities.' },
      { code: ['ZATCA', 'SAMA'], title: 'Invoicing & payments', body: 'Integrations with defined requirements.' },
      { code: ['COMMERCE', 'PDPL'], title: 'Responsible marketing', body: 'Accurate content and appropriate consent.' },
      { code: ['SDAIA'], title: 'Responsible AI', body: 'Approved knowledge. Permissions. Oversight.' },
    ],
  },

  /* S8Studio.tsx */
  s8: {
    heading: ['From attention.', 'To a paid order.'],
    lead: 'We create images and video with AI, publish and reach your audience. An AI sales agent trained on your products and brand voice takes it from the first question to the sale.',
    cta: 'Discover the studio',
    caption: 'Illustrative journey · from idea to sale',
    cards: {
      create: { label: 'AI CREATION', title: 'Create the content', time: '00:15', promptKey: 'PROMPT',
        prompt: 'Premium headphones. Golden light. Cinematic motion.', tools: 'Higgsfield · Runway · Adobe Firefly' },
      publish: { label: 'PUBLISHING', title: 'Publish everywhere', ready: 'Ready to publish', pct: '100 %',
        chips: ['Instagram', 'TikTok', 'YouTube'] },
      ads: { label: 'PAID ADS', title: 'Run the ads', value: '24,800', reach: 'Reach', delta: '+ 32 %' },
      agent: { label: 'AI SALES AGENT', title: 'Sell in the chat', agent: 'Your AI agent', msg1: 'Complete your order', paid: 'Paid.',
        msg3: 'Thank you! Order confirmed.' },
      pay: { label: 'PAYMENT', title: 'Get paid', amount: '1,250 SAR', received: '✓ Payment received', confirmed: 'Order confirmed' },
    },
    payAlts: ['mada', 'Visa', 'stc pay'],
  },

  /* S9Integrations.tsx */
  s9: {
    heading: ['Your tools.', 'Working together.'],
    lead: 'From a campaign to a conversation, and from your system to payment. Connections built around your business journey.',
    note: 'Examples of tools we work with. Availability depends on each project.',
    toolsAria: 'Examples of tools',
    /** satellite names (img alt or word), DESK order */
    tools: ['Visa', 'mada', 'Mastercard', 'WhatsApp', 'stc pay', 'tabby', 'Meta', 'tamara'],
  },

  /* S10Faq.tsx (also the FAQPage JSON-LD: name = q, acceptedAnswer.text = a) */
  s10: {
    heading: 'Questions, answered.',
    headingMobile: ['Questions,', 'answered.'],
    tablistAria: 'Question topics',
    tabs: { all: 'All', cost: 'Cost & time', lang: 'Languages', pay: 'Payments', sec: 'Security' },
    /** ITEMS order: cost, time, lang, pay, geo, sec */
    items: [
      { q: 'How much does a website cost in Saudi Arabia?',
        a: 'Every project is priced after a short discovery call, based on pages, features and integrations. You get a written scope and quote before work starts.' },
      { q: 'How long does it take to build a website?',
        a: 'A company website usually takes a few weeks from approved design to launch. Stores and custom features take longer. You get dates with the quote.' },
      { q: 'Do you build Arabic and English websites?',
        a: 'Yes. Arabic is built first, right-to-left, with its own page titles and URLs. English pages are full versions, not machine translations.' },
      { q: 'Can you connect my site to mada, Tabby and ZATCA e-invoicing?',
        a: 'Yes. We connect your checkout to the payment and instalment providers you choose, such as mada and Tabby, and link your invoices to ZATCA e-invoicing. Provider accounts and approvals stay in your company\'s name.' },
      { q: 'What are GEO and AEO?',
        a: 'GEO (generative engine optimization) and AEO (answer engine optimization) help your business show up when people ask AI assistants and answer boxes instead of scrolling search results. We structure your pages, facts and FAQs so those tools can find and quote you.' },
      { q: 'Do you test security before launch?',
        a: 'Yes. Before launch we check permissions, APIs, logins and account isolation, fix what we find and test again. Deeper assessments start with written authorization and agreed limits, and a test report is not a certification.' },
    ],
    stillTitle: 'Still not sure?',
    stillBody: 'Tell us what you want to build. We reply on WhatsApp in Arabic or English.',
    /** the mobile button prefixes this with "●  " (decoration, not copy) */
    whatsapp: 'Message us on WhatsApp',
  },

  /* S11Brief.tsx */
  s11: {
    heading: ['Have a question', 'or project in your mind?'],
    headingMobile: ['Have a question', 'or project in', 'your mind?'],
    barTitle: 'rizm brief',
    prompt: 'rizm@saudi:~$',
    promptCmd: 'configure --brief',
    questions: { project: 'What are you building?', solve: 'What should this solve?', timeline: 'When do you want to move?' },
    optional: '(optional)',
    /** option labels in PROJECT / SOLVE / TIMELINE order (the --cmd slugs stay Latin) */
    options: {
      project: ['Website or digital product', 'Business system', 'AI automation', 'Payment integration'],
      solve: ['Replace manual work', 'Connect existing systems', 'Improve the customer journey', 'Launch a new service'],
      timeline: ['As soon as possible', 'Within 1 to 3 months', 'Still exploring'],
    },
    cmdTitle: 'rizm brief',
    /** "  # --project=[select above]" */
    selectAbove: '[select above]',
    error: 'Select answers for the first two questions to proceed.',
    run: 'Run brief in WhatsApp',
    /** the WhatsApp message the brief opens (lines joined with \n) */
    message: {
      greeting: 'Hello RIZM, I would like to discuss a new project.',
      projectType: 'Project type: {value}',
      priority: 'Priority: {value}',
      timeline: 'Timeline: {value}',
    },
    book: 'Book a Technical Consultation',
    cta: 'A website, an application, a system, or an idea waiting to happen. Let’s start a conversation.',
  },

  /* S12Footer.tsx */
  s12: {
    footerAria: 'Footer',
    wordmark: 'rizm',
    tagline: 'Make your next move.',
    /** lang="ar" brand line (already Arabic on the English page) */
    taglineAr: 'نصنع الخطوة اللي بعدها.',
    /** COLS order; About and Insights are plain text (no page yet) */
    cols: [
      { head: 'SERVICES', items: ['Websites', 'Applications', 'ERP', 'AI & Automation', 'SEO, GEO & AEO', 'Cybersecurity testing'] },
      { head: 'COMPANY', items: ['About', 'Work', 'RIZM Studio', 'Insights'] },
      { head: 'CONTACT', items: ['WhatsApp', 'Book a call', 'rizm.sa'] },
    ],
    copyright: '© 2026 RIZM Technology. All rights reserved.',
    copyrightMobile: '© 2026 RIZM Technology.',
    credit: 'Designed & built by Plumber King Agency',
    legal: 'Privacy · Terms',
    /** "<current> | <other>" */
    langCurrent: 'English',
    langOther: 'عربي',
    langOtherTitle: 'Arabic version in progress',
  },
} as const;

/** Widens literal types to string but keeps object keys and tuple lengths, so a translation must have exactly the same
 *  shape (same keys, same number of heading parts / list items) and nothing extra. */
type Widen<T> = T extends string
  ? string
  : T extends readonly unknown[]
    ? { readonly [K in keyof T]: Widen<T[K]> }
    : T extends object
      ? { readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type Messages = Widen<typeof en>;
