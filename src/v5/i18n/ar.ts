import type { Messages } from './en';

/* Arabic copy of the v5 homepage: same shape as en.ts (checked by `satisfies Messages`: a missing, extra or
 * wrongly-sized key fails the type check). Modern Standard Arabic for Saudi business readers. Brand and product names
 * stay Latin; numbers stay Western digits.
 * `// old site` = wording reused from the approved live site (src/components/*, isAr/isArabic branches), as asked.
 * Everything else is a fresh translation, 20 Dec 2026, waiting for Atif's review (README.md lists the open questions).
 * Terminal / code / log tokens that are code stay identical to en.ts on purpose. */

export const ar = {
  meta: {
    title: 'RIZM | شريك التحول الرقمي للشركات السعودية',
    // old site (hero sub) + fresh service list
    description:
      'المنصة المتكاملة لحلول الأعمال السعودية لتكاملات تقنية ذكية، فعالة من حيث التكلفة، ودافعة للإيرادات. مواقع إلكترونية، وتطبيقات، وأنظمة ERP، وذكاء اصطناعي وأتمتة، واختبارات الأمن السيبراني.',
    ogTitle: 'RIZM | شريك التحول الرقمي',
    ogDescription: 'المنصة المتكاملة لحلول الأعمال السعودية لتكاملات تقنية ذكية، فعالة من حيث التكلفة، ودافعة للإيرادات.', // old site
    loaderTagline: 'اصنع خطوتك القادمة', // same as s12.tagline (see README)
    skipToContent: 'تخطَّ إلى المحتوى',
  },

  nav: {
    links: ['الرئيسية', 'الخدمات', 'أعمالنا', 'استوديو', 'تواصل معنا'], // old site: الرئيسية, استوديو, تواصل معنا
    mainAria: 'القائمة الرئيسية',
    homeAria: 'الصفحة الرئيسية لـ RIZM',
    wordmark: 'rizm',
    langCurrent: 'عربي',
    langOther: 'EN',
    langOtherTitle: 'النسخة الإنجليزية',
    cta: 'احجز استشارة', // old site
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    menuTagline: 'نصنع الخطوة اللي بعدها.',
  },

  theme: {
    toDark: 'التبديل إلى الوضع الداكن',
    toLight: 'التبديل إلى الوضع الفاتح',
  },

  s1: {
    sectionAria: 'RIZM',
    headline: ['شريككم في', 'التحول', 'الرقمي.'], // old site (الرقمي highlighted there too)
    sub: 'المنصة المتكاملة لحلول الأعمال السعودية لتكاملات تقنية ذكية، فعالة من حيث التكلفة، ودافعة للإيرادات.', // old site
    cta: 'احجز استشارة', // old site
    whatsapp: 'راسلنا على WhatsApp',
    tagline: 'نصنع الخطوة اللي بعدها.',
    bandLabel: 'علامات تجارية تعتمد علينا',
    logoAlts: ['Court Hub', 'Brain Tech', 'Dan Cafe', 'Hisba', 'Health Steps', 'Soot'],
  },

  s2: {
    heading: ['اختر الطرق المختصرة،', 'لا المتاهات.'], // old site
    lead: 'واجهة واحدة، كل ما تحتاجه.', // old site
    sideHeading: 'الخدمات',
    tablistAria: 'الخدمات',
    explore: 'استكشف {dock}',
    urlPrefix: 'rizm.sa / services / ',
    line: 'المواقع · التطبيقات · ERP · الذكاء الاصطناعي والأتمتة · اختبارات الأمن السيبراني',
    exampleTag: 'مثال',
    services: [
      { name: 'SEO وGEO وAEO', dock: 'SEO', title: ['اظهر في نتائج Google.', 'وفي إجابات الذكاء الاصطناعي.'],
        body: 'ساعد عملاءك على الوصول إلى موقعك عبر Google ومحركات البحث وإجابات الذكاء الاصطناعي، من خلال SEO وGEO وAEO.' },
      // old site: label, title, body
      { name: 'مواقع الويب', dock: 'مواقع الويب', title: ['تطوير وتصميم', 'المواقع الرقمية.'],
        body: 'بيئة هندسية متكاملة لتطوير المنصات الرقمية المتقدمة مثل مشروع MindXBridge مع اختبار حي للشفرة البرمجية.' },
      // old site: label, title, body
      { name: 'التطبيقات', dock: 'التطبيقات', title: ['هندسة تطبيقات', 'الهواتف والأنظمة.'],
        body: 'بناء تطبيقات متجاوبة ذات كفاءة معمارية عالية، أدوات مراقبة الأداء اللحظية، واجهات برمجة التطبيقات وقواعد البيانات.' },
      // old site: title, body (the label is new: "ERP systems")
      { name: 'أنظمة ERP', dock: 'ERP', title: ['أنظمة إدارة الموارد', 'والمنشآت المؤسسية.'],
        body: 'أنظمة مؤسسية شاملة تدعم الامتثال مع زاتكا، إدارة سلاسل الإمداد، وإشراف العمليات بدقة وموثوقية عالية.' },
      // old site: title, body (the label is new: "AI & Automation")
      { name: 'الذكاء الاصطناعي والأتمتة', dock: 'الذكاء الاصطناعي', title: ['مسارات الأتمتة الذكية', 'والتدفقات.'],
        body: 'بناء مسارات عمل مؤتمتة متقدمة تربط نماذج الذكاء الاصطناعي، قواعد البيانات، البوابات الحكومية، ونقاط الربط اللحظية.' },
      { name: 'اختبارات الأمن السيبراني', dock: 'الأمن السيبراني', title: ['اكتشف الثغرات', 'قبل أن يكتشفها المهاجمون.'],
        body: 'تُجري RIZM اختبارات الاختراق للمواقع والتطبيقات والشبكات والبيئات السحابية للجهات السعودية.' },
    ],
    mocks: {
      seo: {
        query: 'افضل شركة تطوير مواقع في الرياض',
        aiHeading: 'إجابة الذكاء الاصطناعي',
        aiText: 'تبني RIZM مواقع وتطبيقات وأنظمة ERP ثنائية اللغة للشركات في المملكة العربية السعودية.',
        resultUrl: 'rizm.sa › services',
        resultTitle: 'RIZM | مواقع وأنظمة ERP وذكاء اصطناعي في السعودية',
      },
      web: { // developer-tool chrome: kept as in en.ts, only the image alt is translated
        head: 'MindXBridge · git:(main)',
        file: 'MindXInterface.tsx',
        saved: 'Saved',
        compiled: 'ready - compiled in 184ms',
        encoding: 'UTF-8 · TSX',
        url: 'https://mindxbridge.com',
        ssr: 'SSR Ready',
        imgAlt: 'MindXBridge: حاضنتك المتكاملة للأبحاث ومسار النشر',
      },
      apps: {
        stateTitle: 'State & Network Store',
        stateLib: 'Zustand',
        queueValue: '0 items',
        queueSynced: '(Synced)',
        phoneTime: '9:41',
        phoneSignal: '5G · 100%',
        eyebrow: 'لوجستيات المؤسسات',
        title: 'مركز قيادة الرياض',
        kpis: [
          { label: 'المهام النشطة', value: '184' },
          { label: 'الالتزام بـ SLA', value: '99.8%' },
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
          { label: 'الحجم الربعي', value: '48.9M ر.س', note: '↑ 22.4% مقارنة بالربع الثالث' },
          { label: 'معتمدة من ZATCA', value: '184,290', note: '100% بختم تشفيري' },
          { label: 'جاهزية الأنظمة الحكومية', value: '99.99%', note: 'مركز بيانات سيادي Tier-4' },
        ],
        columns: ['مرجع أمر الشراء', 'المورّد / العميل', 'القيمة (ر.س)', 'الحالة'],
        rows: [
          ['PO-2026-9812', 'نيوم - لوجستيات البنية التحتية', '4,250,000', 'تم التخليص'],
          ['PO-2026-9813', 'البحر الأحمر الدولية - العمليات البحرية', '1,890,000', 'قيد النقل'],
          ['PO-2026-9814', 'هيئة تطوير بوابة الدرعية', '840,000', 'تم التخليص'],
        ],
      },
      ai: {
        nodes: [
          ['مشغّل Webhook', 'POST /v1/incoming-lead', '200 OK · 12ms'],
          ['مزامنة السجلات الحكومية', 'Qiwa / CR / ZATCA verify', 'CR #1010 Valid'],
          ['Gemini Enterprise', 'SLA & Contract Reasoning', 'Confidence 99.4%'],
          ['الإرسال إلى ERP والمسؤولين', 'Upsert DB + WhatsApp', 'Dispatched · 8ms'],
        ],
        payloadTitle: 'بث البيانات المباشر (JSON)',
        payloadTotal: 'إجمالي المسار: 134ms',
        payload: '{"event": "enterprise_lead", "cr_number": "101098412", "ai_risk_score": 0.02, "zatca_cleared": true, "routed_to": "Tier-1 Account Exec"}',
      },
      sec: {
        head: 'pentest.log · sample',
        log: [
          ['09:02', 'SCOPE', '3 خوادم، تطبيق ويب واحد، API واحد · معتمد'],
          ['09:05', 'RECON', 'نطاقات فرعية مكتشفة: 14'],
          ['09:31', 'WEB', 'نموذج الدخول: بلا حد لعدد المحاولات'],
          ['10:48', 'API', 'يستطيع المستخدم قراءة طلبات مستخدمين آخرين'],
        ],
        foot: 'سجل توضيحي، وليس لعميل حقيقي',
      },
    },
  },

  s3: {
    heading: ['سجل الأعمال', 'والأنظمة الفائقة.'], // old site ("سجل الأعمال والأنظمة الفائقة"), split in two lines
    lead: 'مجموعة مختارة من البنى التحتية والتطبيقات الرقمية الفائقة المنفذة بدقة هندسية عالية.', // old site
    tablistAria: 'المشاريع',
    rowLabels: { type: 'النوع', features: 'المزايا', status: 'الحالة' },
    viewProject: 'عرض المشروع',
    cases: [
      { name: 'Court Hub', short: 'Court Hub', desc: 'منصة حجوزات مع مدفوعات ولوحة تحكم إدارية.', type: 'تطبيق ويب',
        feat: 'الحجوزات · المدفوعات · الإدارة', status: 'مُطلق', alt: 'موقع Court Hub: ملاعب بادل مميزة ومتجر منتقى' },
      { name: 'MindXBridge', short: 'MindXBridge', desc: 'منصة للأبحاث والتعليم الطبي، جدة', type: 'متجر إلكتروني',
        feat: 'SEO · GEO · محتوى عربي', status: 'مُطلق', alt: 'موقع MindXBridge: حاضنتك المتكاملة للأبحاث ومسار النشر' },
      { name: 'MindXBridge Academy', short: 'الأكاديمية', desc: 'منصة للأبحاث والتعليم الطبي، جدة', type: 'أكاديمية إلكترونية',
        feat: 'SEO · GEO · محتوى عربي', status: 'مُطلق', alt: 'موقع MindXBridge Academy: ابنِ معرفتك، وشكّل خطوتك التالية.' },
    ],
    chips: [
      { name: 'Court Hub', sub: 'منصة حجوزات' },
      { name: 'MindXBridge', sub: 'متجر إلكتروني' },
      { name: 'MindXBridge Academy', sub: 'أكاديمية إلكترونية' },
    ],
    chipsMobile: ['Court Hub', 'MindXBridge', 'الأكاديمية'],
  },

  s4: {
    srHeading: 'كيف نعمل: الاستكشاف، التوجيه، التنفيذ، الزخم', // stage names: old site
    metalWord: 'الاستكشاف', // old site
    card: {
      title: 'البداية من الحقائق.', // old site
      lead: 'نستمع بعناية، ونحدد جوهر التحدي، ونحول الغموض إلى خطة عمل واضحة.', // old site
      body: 'نوحد الرؤية حول جوهر التحدي، وأصحاب المصلحة، والنتيجة المنشودة قبل اختيار أي حل تقني.', // old site
    },
    stages: [ // old site (words and lines)
      { word: 'التوجيه', line: 'نشكل المنتج وتدفقات العمل والقرارات التقنية وفق الاحتياجات الفعلية للأعمال.' },
      { word: 'التنفيذ', line: 'نبني ونربط ونختبر في دورات عمل مركزة — لنحافظ على وضوح التقدم من أول مرحلة حتى الإطلاق.' },
      { word: 'الزخم', line: 'نطلق بثقة، ونتعلم من الاستخدام الواقعي، ونواصل تطوير النظام مع نمو الأعمال.' },
    ],
  },

  s5: {
    heading: ['بنيته بالذكاء الاصطناعي؟', 'اكتشف الثغرات قبل أن تكشف بياناتك.'],
    body: 'نختبر موقعك أو تطبيقك أو نظام ERP لديك بحثًا عن صلاحيات ضعيفة، وواجهات API معرّضة للاختراق، وبيانات مكشوفة. ثم نساعد فريقك على مراجعة الإصلاحات والتحقق من النتائج.',
    chips: ['الصلاحيات', 'واجهات API', 'المصادقة', 'عزل الحسابات'],
    note: 'تبدأ التقييمات بتفويض كتابي، وأهداف متفق عليها، وحدود واضحة للاختبار. تقرير الاختبار ليس شهادة اعتماد.',
    cta: 'اطلب تقييمًا أمنيًا',
    consoleTitle: 'permission-check — demo',
    consoleTag: 'توضيحي',
    consoleAria:
      'فحص صلاحيات توضيحي: يرسم الفحص خريطة الشاشات والأدوار وواجهات API، ويكتشف أن /api/orders?id=1043 يمكن لعميل آخر قراءته (خطورة عالية، عزل الحسابات)، ثم يُقيَّد الاستعلام بمالك الجلسة، ويؤكد إعادة الفحص أن الوصول مرفوض وأن الملاحظة أُغلقت.',
    steps: [
      { en: 'Map', ar: 'نرسم' },
      { en: 'Test', ar: 'نفحص' },
      { en: 'Explain', ar: 'نوضّح' },
      { en: 'Fix', ar: 'نعالج' },
      { en: 'Retest', ar: 'نعيد الفحص' },
    ],
    linesDesktop: [ // terminal output: kept as in en.ts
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

  s6: {
    heading: ['تكرار أقل.', 'إنجاز أكثر.'],
    body: 'مساعدات ذكية وأتمتة مبنية حول طريقة عمل فريقك الحالية. يحصل عملاؤك على إجابات أسرع، ويتوقف فريقك عن نسخ البيانات بين الأدوات.',
    rows: [
      { title: 'مساعدات بالعربية والإنجليزية', body: 'على WhatsApp وموقعك الإلكتروني، مدرّبة على خدماتك وسياساتك.' },
      { title: 'سير عمل يربط أدواتك', body: 'تنتقل الطلبات والحجوزات والعملاء المحتملون بين أنظمتك دون إدخال يدوي.' },
      { title: 'تقارير تُعدّ نفسها', body: 'ملخصات يومية وأسبوعية تصل إلى الأشخاص المعنيين بها.' },
    ],
    cta: 'استكشف حلول الذكاء الاصطناعي',
    nodes: [
      ['قناة', 'WhatsApp'],
      ['قناة', 'محادثة الموقع'],
      ['نظام', 'CRM'],
      ['نظام', 'البريد الإلكتروني'],
      ['نظام', 'ERP'],
      ['مُخرَج', 'التقرير اليومي'],
    ],
    hub: { word: 'rizm', kind: 'وكيل ذكاء اصطناعي', tasks: 'يجيب · يوجّه · يوثّق' },
    phone: { name: 'مساعد RIZM', status: 'متصل', tag: 'محادثة توضيحية', input: 'اكتب رسالتك…' },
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

  s7: {
    heading: ['الثقة تبدأ', 'من طريقة عملنا.'],
    lead: 'حماية البيانات والأمن ومتطلبات القطاع توجّه المشروع منذ البداية.',
    note: 'تُقيَّم المتطلبات وفقًا لدورنا، وقطاع العميل، ونطاق الخدمة. وتتطلب التسجيلات والشهادات أدلة موثّقة، وتقرير الاختبار ليس شهادة اعتماد.',
    seals: [
      { code: ['PDPL'], title: 'حماية البيانات', body: 'أدوار واضحة، والبيانات التي تحتاجها فقط.' },
      { code: ['NCA'], title: 'الأمن السيبراني', body: 'ضوابط تتناسب مع مشروعك.' },
      { code: ['CST'], title: 'الاستضافة والتشغيل', body: 'مواقع المعالجة والمسؤوليات.' },
      { code: ['ZATCA', 'SAMA'], title: 'الفوترة والمدفوعات', body: 'تكاملات بمتطلبات محددة.' },
      { code: ['COMMERCE', 'PDPL'], title: 'التسويق المسؤول', body: 'محتوى دقيق وموافقة مناسبة.' },
      { code: ['SDAIA'], title: 'الذكاء الاصطناعي المسؤول', body: 'معرفة معتمدة. صلاحيات. إشراف.' },
    ],
  },

  s8: {
    heading: ['من لفت الانتباه.', 'إلى طلب مدفوع.'],
    lead: 'نصنع الصور والفيديو بالذكاء الاصطناعي، وننشرها لنصل إلى جمهورك. ووكيل مبيعات ذكي مدرّب على منتجاتك ونبرة علامتك يرافق العميل من أول سؤال حتى إتمام البيع.',
    cta: 'اكتشف الاستوديو',
    caption: 'رحلة توضيحية · من الفكرة إلى البيع',
    cards: {
      create: { label: 'الإنشاء بالذكاء الاصطناعي', title: 'اصنع المحتوى', time: '00:15', promptKey: 'الوصف',
        prompt: 'سماعات فاخرة. إضاءة ذهبية. حركة سينمائية.', tools: 'Higgsfield · Runway · Adobe Firefly' },
      publish: { label: 'النشر', title: 'انشر في كل مكان', ready: 'جاهز للنشر', pct: '100 %',
        chips: ['Instagram', 'TikTok', 'YouTube'] },
      ads: { label: 'الإعلانات المدفوعة', title: 'شغّل الإعلانات', value: '24,800', reach: 'الوصول', delta: '+ 32 %' },
      agent: { label: 'وكيل المبيعات الذكي', title: 'بِع داخل المحادثة', agent: 'وكيلك الذكي', msg1: 'أكمل طلبك', paid: 'تم الدفع.',
        msg3: 'شكرًا لك! تم تأكيد الطلب.' },
      pay: { label: 'الدفع', title: 'استلم مدفوعاتك', amount: '1,250 ر.س', received: '✓ تم استلام الدفعة', confirmed: 'تم تأكيد الطلب' },
    },
    payAlts: ['mada', 'Visa', 'stc pay'],
  },

  s9: {
    heading: ['أدواتك.', 'تعمل معًا.'],
    lead: 'من الحملة إلى المحادثة، ومن نظامك إلى الدفع. تكاملات مبنية حول رحلة عملك.',
    note: 'أمثلة على أدوات نعمل بها. ويختلف توفرها حسب كل مشروع.',
    toolsAria: 'أمثلة على الأدوات',
    tools: ['Visa', 'mada', 'Mastercard', 'WhatsApp', 'stc pay', 'tabby', 'Meta', 'tamara'],
  },

  s10: {
    heading: 'أسئلتك، وإجاباتنا.',
    headingMobile: ['أسئلتك،', 'وإجاباتنا.'],
    tablistAria: 'موضوعات الأسئلة',
    tabs: { all: 'الكل', cost: 'التكلفة والمدة', lang: 'اللغات', pay: 'المدفوعات', sec: 'الأمن' },
    items: [
      { q: 'كم تكلفة الموقع الإلكتروني في السعودية؟',
        a: 'نسعّر كل مشروع بعد مكالمة استكشافية قصيرة، بناءً على عدد الصفحات والمزايا والتكاملات. وتحصل على نطاق عمل وعرض سعر مكتوبين قبل بدء العمل.' },
      { q: 'كم يستغرق بناء موقع إلكتروني؟',
        a: 'يستغرق موقع الشركة عادةً بضعة أسابيع من اعتماد التصميم حتى الإطلاق، وتحتاج المتاجر والمزايا المخصّصة وقتًا أطول. وتحصل على المواعيد مع عرض السعر.' },
      { q: 'هل تبنون مواقع باللغتين العربية والإنجليزية؟',
        a: 'نعم. نبني النسخة العربية أولًا، من اليمين إلى اليسار، بعناوين صفحات وروابط خاصة بها. والصفحات الإنجليزية نسخ كاملة، وليست ترجمة آلية.' },
      { q: 'هل يمكنكم ربط موقعي بـ mada وTabby والفوترة الإلكترونية من ZATCA؟',
        a: 'نعم. نربط صفحة الدفع في موقعك بمزوّدي الدفع والتقسيط الذين تختارهم، مثل mada وTabby، ونربط فواتيرك بنظام الفوترة الإلكترونية من ZATCA. وتبقى حسابات المزوّدين وموافقاتهم باسم شركتك.' },
      { q: 'ما المقصود بـ GEO وAEO؟',
        a: 'يساعد GEO (تحسين الظهور في محركات الذكاء الاصطناعي التوليدي) وAEO (تحسين الظهور في محركات الإجابة) نشاطك التجاري على الظهور عندما يسأل الناس مساعدات الذكاء الاصطناعي وصناديق الإجابات بدلًا من تصفّح نتائج البحث. ونرتّب صفحاتك ومعلوماتك وأسئلتك الشائعة بحيث تجدك هذه الأدوات وتقتبس منك.' },
      { q: 'هل تختبرون الأمان قبل الإطلاق؟',
        a: 'نعم. قبل الإطلاق نفحص الصلاحيات وواجهات API وتسجيل الدخول وعزل الحسابات، ونعالج ما نجده ثم نعيد الاختبار. وتبدأ التقييمات الأعمق بتفويض كتابي وحدود متفق عليها، وتقرير الاختبار ليس شهادة اعتماد.' },
    ],
    stillTitle: 'ما زلت متردّدًا؟',
    stillBody: 'أخبرنا بما تريد بناءه، ونردّ عليك عبر WhatsApp بالعربية أو الإنجليزية.',
    whatsapp: 'راسلنا على WhatsApp',
  },

  s11: {
    heading: ['هل لديك استفسار', 'أو مشروع في بالك؟'], // old site ("هل لديك استفسار أو مشروع في بالك؟")
    headingMobile: ['هل لديك استفسار', 'أو مشروع', 'في بالك؟'], // old site
    barTitle: 'rizm brief',
    prompt: 'rizm@saudi:~$',
    promptCmd: 'configure --brief',
    // old site (all three questions and "(اختياري)")
    questions: { project: 'ماذا تريد أن نبني؟', solve: 'ما المشكلة التي يجب أن يحلها؟', timeline: 'متى تريد البدء؟' },
    optional: '(اختياري)',
    options: { // old site (labelAr)
      project: ['موقع أو منتج رقمي', 'نظام أعمال', 'أتمتة بالذكاء الاصطناعي', 'ربط بوابات الدفع'],
      solve: ['تقليل العمل اليدوي', 'ربط الأنظمة الحالية', 'تحسين رحلة العميل', 'إطلاق خدمة جديدة'],
      timeline: ['في أقرب وقت', 'خلال شهر إلى ثلاثة أشهر', 'ما زلت أستكشف الخيارات'],
    },
    cmdTitle: 'rizm brief',
    selectAbove: '[اختر من الأعلى]',
    error: 'اختر إجابة للسؤالين الأول والثاني للمتابعة.', // old site
    run: 'تشغيل الموجز عبر واتساب', // old site (writes واتساب in Arabic, see README)
    message: { // old site
      greeting: 'مرحباً فريق ريزم، أود مناقشة مشروع جديد.',
      projectType: 'نوع المشروع: {value}',
      priority: 'الأولوية: {value}',
      timeline: 'موعد البدء: {value}',
    },
    book: 'احجز استشارة تقنية', // old site
    cta: 'موقع إلكتروني، أو تطبيق، أو نظام، أو فكرة تنتظر التنفيذ. لنبدأ الحديث.',
  },

  s12: {
    footerAria: 'تذييل الصفحة',
    wordmark: 'rizm',
    tagline: 'اصنع خطوتك القادمة.',
    taglineAr: 'نصنع الخطوة اللي بعدها.',
    cols: [
      { head: 'الخدمات', items: ['مواقع الويب', 'التطبيقات', 'ERP', 'الذكاء الاصطناعي والأتمتة', 'SEO وGEO وAEO', 'اختبارات الأمن السيبراني'] },
      { head: 'الشركة', items: ['من نحن', 'أعمالنا', 'استوديو رزم', 'رؤى'] }, // استوديو رزم: old site
      { head: 'تواصل معنا', items: ['WhatsApp', 'احجز مكالمة', 'rizm.sa'] },
    ],
    copyright: '© 2026 شركة رزم للتقنية. جميع الحقوق محفوظة.', // old site (year fixed like the English line)
    copyrightMobile: '© 2026 شركة رزم للتقنية.',
    credit: 'تصميم وتطوير Plumber King Agency',
    legal: 'الخصوصية · الشروط',
    langCurrent: 'عربي',
    langOther: 'English',
    langOtherTitle: 'النسخة الإنجليزية',
  },
} as const satisfies Messages;
