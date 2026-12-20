# v5 homepage i18n (English / Arabic)

Status: **copy only, not wired.** `en.ts` holds every user-visible English string of the v5 homepage, word for word
(extracted 20 Dec 2026 from `src/v5/sections/*.tsx`, `ui/Nav.tsx`, `ui/ThemeToggle.tsx`, `site.ts`, `Home.tsx`,
`index.html`). `ar.ts` is the Arabic version, the same shape. The components still hold their own strings. Nothing
in this folder is imported yet.

| File | What it is |
|---|---|
| `en.ts` | `en` (as const) + `Messages` type (literals widened to `string`, keys and tuple lengths kept) |
| `ar.ts` | `ar` … `as const satisfies Messages`: a missing key, an extra key or a heading with a different number of parts fails `tsc` (checked: all three cases fail) |
| `index.ts` | `messages: Record<Lang, Messages>`, `fill()` for `{dock}` / `{value}` placeholders |

Size: 457 string leaves in each file. 162 are identical in `ar.ts` on purpose: brand/product names, numbers, URLs,
terminal/code/log lines, and the Arabic lines the English page already shows (the brand line, the S6 chat, the S5 rail
words, the S2 search query).

Not extracted (stays identical in both languages, lives in the component): the syntax-coloured code-editor body in
`S2Services.tsx` `MockWeb` (`// MindXBridge: Clinical Research Platform` … `hub: 'riyadh-headquarters'`), the `--cmd`
slugs in `S11Brief.tsx`, URL slugs in the S2 address bar, the `rizm` wordmarks/giant footer word, and SVG art.

## How the wiring should work (suggestion, for whoever wires it)

1. **Route**: serve Arabic at `/ar` (better for SEO than `?lang=ar`: its own URL, canonical and `hreflang`). `main.tsx`
   already routes `/` to v5; add `/ar` to the same `Home`, with `lang` from the path. `?lang=ar` can stay a dev shortcut.
2. **Provider**: a tiny `LangContext` (`useT()` returns `messages[lang]`). Sections read `t.s2.services[i].name` instead
   of their local constants. Lists are tuples in the components' own order (SVCS, CASES, NODES, ITEMS …), so wire by
   index and keep ids/positions in the component.
   - `S2Services` MockErp styles the status by `r[3] === 'Cleared'`: compare by row index or a status key, not the
     translated text.
   - React `key`s that use copy (`s.title`, `n.n`, `c.head`, `l.label`) still work, they are unique in both languages.
3. **Document**: on `/ar` set `<html lang="ar" dir="rtl">`, `document.title = t.meta.title`, the meta description,
   `og:title` / `og:description`, `og:locale = ar_SA` (and `en_US` on `/`), `<link rel="alternate" hreflang="ar" href="/ar">`,
   `hreflang="en"` and `x-default` on both pages. Today `index.html` is static English, so either prerender `/ar/index.html`
   or set these at boot before first paint (crawlers that do not run JS will only see the English head otherwise).
   The loader line in `index.html` (`Make your next move`) needs the same swap (`t.meta.loaderTagline`).
4. **FAQ JSON-LD**: build `FAQPage` from `t.s10.items` and add `"inLanguage": "ar"` (or `"en"`).
5. **WhatsApp brief** (`S11Brief`): build the message from `t.s11.message.*` with `fill()`; option labels from
   `t.s11.options.*`. The `--project=` slugs stay English. The old site used Arabic slugs (`cmdAr`), so reusing those
   is a choice for Atif.
6. **Language switch**: the nav marker (`EN · عربي`) and the footer `English | عربي` are plain text now. Make the other
   language a real link (`/` ↔ `/ar`, `hreflang`, `lang` on the link text). New strings needed, not in either file yet
   because they do not exist on the page: an aria-label such as "View this page in Arabic" / «عرض الصفحة بالإنجليزية».
   Drop the "Arabic version in progress" title once `/ar` is live. Add the switch to the mobile menu too: it has none today.

### Font

`index.html` already loads **IBM Plex Sans Arabic** (500/600/700) and `base.css` maps `[lang='ar']` to `--f-ar`
(`'IBM Plex Sans Arabic', 'Noto Sans Arabic', …`). For a full Arabic page add weight 400 for body text:

```
https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap
```

Alternative with a softer, rounder feel: Tajawal (`https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap`).
IBM Plex Sans Arabic is the better match for Manrope and is already in use, so I recommend keeping it.
Only load it on `/ar` at full weight range (the English page needs 700 for the brand line only).

Typography rules for `[dir=rtl]`:
- `letter-spacing: 0` on every Arabic heading. The headings use negative tracking (`.h1--d` −.05em), and that breaks
  the letter joins in Arabic.
- More line-height: Arabic has taller ascenders/descenders. `.h1--d` is 10.4rem on a 10rem line, so use about 1.25 for
  Arabic headings and about 1.7 for body text.
- No `text-transform: uppercase` effect in Arabic. The all-caps labels (TYPE, AI AGENT, EXAMPLE, the S4 stage words)
  carry their weight by size/weight/colour instead. Check the S4 outlined words (`-webkit-text-stroke`) in Arabic: stroked
  Arabic at display size can look heavy at the joins. The design call is Atif's/Nick's.
- Mono elements (`.mono`, terminals) have no Arabic glyphs. Arabic falls back to `--f-ar`. Keep code lines `dir="ltr"`.

### RTL layout: what mirrors, what stays

Desktop sections are absolute-positioned canvases (`.canvas`, 144rem wide, `left:`/`top:` in rem = Figma px / 10) and
mobile columns (`.mcol`, 39rem). `dir="rtl"` does **not** move absolutely positioned boxes. The cleanest way is to switch
the text blocks from `left: X` to `inset-inline-start: X` (it equals `left` in LTR and becomes `right` in RTL, so the
English page does not change), plus `text-align: start`. Inline `style={{ left }}` positions in TSX need
`right` when `dir=rtl` (or `insetInlineStart`).

**Mirror** (reading order matters):
- Nav pill: brand to the right, links order, CTA to the left. The mobile menu aligns right.
- S1: copy block (headline, sub, CTAs, brand line) to the right, hero cube and its reflection to the left. Mini cubes
  mirror x (they are deco, optional). Logo band label to the right, and the marquee scrolls the other way
  (`motion.ts` marquee uses `offsetLeft` and +x).
- S2: window sidebar (Services tabs + selection bar) to the right edge, panel to the left. Dock tile order and the tooltip `--tx`
  (computed `left` from index) mirror. Heading/lead/line align right.
- S3: heading/lead, card stack and project tabs. The floating chips (`CHIPS` x) and their link curves (`.s3-links`
  SVG) mirror together with the flower art (or leave all deco unmirrored, but chips + curves must move as a set).
- S4: stage words and lines (`.s4-w2…4`, `.s4-line2…4`) and the card mirror. The horizon stays.
- S5: heading, body, chips, CTA, note. The step rail reads right to left in Arabic (Map at the right). The console stays LTR.
- S6: copy column (heading, rows, CTA) and node map swap sides. Keep the map's inside layout as is (it is a diagram).
  Mirroring it means flipping the `.s6-lines` SVG and every node x (`760 - x - w`) together.
- S8: the journey (cards 1→5 + copper ribbon) reads right to left: mirror card x (`1440 - cx`) and flip the ribbon SVG
  (`transform: scaleX(-1)`). The card tilts (`--r`) flip sign.
- S10: tabs row (desktop indicator uses `offsetLeft`, which still works), question rows (icon to the left), the "Still not sure"
  block and the blocks/cube deco swap sides. Mobile tab `mx` positions mirror.
- S11: heading block and the "Book" link align right. The terminal frame stays put, but its questions/options are Arabic, so
  give `.s11-g` `dir="rtl"` and keep `.s11-prompt` / `.s11-cmd` `dir="ltr"`.
- S12: footer columns order, brand block to the right, legal row order.
- Arrows: every `→` (`.arr`, S2 "Explore", S3 "View project", S11 "Book") becomes `←` or gets `transform: scaleX(-1)`.
- Keyboard: ArrowLeft/ArrowRight in the S2, S3 and S10 tablists must swap in RTL. In the mobile S2 tab row, `scrollTo({ left })`
  uses `offsetLeft`, but in RTL `scrollLeft` is 0 or negative, so the centring maths needs a RTL branch.

**Stay** (symmetric or not about reading direction):
- Perspective floor (`Floor`), glows, seams (S1/S3/S6/S7/S8/S9/S10/S11/S12 are symmetric or decorative), S4/S5 horizon.
- S7 planet + seals arc: positions stay (symmetric). The DOM order reads from the right in RTL, which is right.
  The shooting star direction can stay.
- S9 globe, Riyadh pin and satellites: symmetric, stay.
- Terminals, code, logs, URLs, JSON, numbers with units: `dir="ltr"` islands (`<bdi>` or `dir="ltr"` on the span).
- Brand marks and logos (`RizmMark`, wordmarks, client/payment logos): never flip.
- The S6 phone chat is already RTL.

## Wording taken from the old site (approved on the live site)

Reused word for word where the same English sentence/term exists in `src/components/*` (`isAr` / `isArabic` branches):
- S1 headline `شريككم في / التحول / الرقمي.` (old `HeroContent.tsx`, the old site also highlights «الرقمي»), the sub line (also used in meta description/og),
  `احجز استشارة` (nav CTA, hero CTA).
- Nav: `الرئيسية`, `استوديو`, `تواصل معنا` (old `Navbar.tsx` / `motion-footer.tsx`).
- S2 heading `اختر الطرق المختصرة، لا المتاهات.` and lead `واجهة واحدة، كل ما تحتاجه.`. Websites / Applications labels, and the
  titles and bodies of Websites, Applications, ERP and AI (old `WindowSelector.tsx`; the English bodies there are identical).
- S3 heading `سجل الأعمال والأنظمة الفائقة` (split into 2 lines) and lead (old `ConnectedPortfolioScene.tsx`).
- S4: stage names (الاستكشاف / التوجيه / التنفيذ / الزخم), card title, lead, body, and the three stage lines (old
  `ConnectedPortfolioScene.tsx` STAGES; the English is identical).
- S11: heading, the three questions, `(اختياري)`, all option labels, the validation error, the WhatsApp message lines,
  `تشغيل الموجز عبر واتساب`, `احجز استشارة تقنية` (old `ProjectBriefTerminal.tsx`, `SovereignCloudSection.tsx`, `motion-footer.tsx`).
- S12: `استوديو رزم`, copyright `شركة رزم للتقنية. جميع الحقوق محفوظة.` (old `motion-footer.tsx`; the year is fixed at 2026
  like the English line).

Everything else is a fresh translation.

## For Atif (native Saudi review): strings I am unsure about

Brand spelling and naming
1. **RIZM vs رزم vs ريزم.** I kept "RIZM" in Latin in new copy, as asked. The old site writes «رزم» (footer, studio) and the
   old WhatsApp message says «فريق ريزم». Which Arabic spelling, if any, is official? The `ar.ts` copy now mixes
   «استوديو رزم» / «شركة رزم للتقنية» / «ريزم» (all old site) with «مساعد RIZM» / «تبني RIZM» (new).
2. **WhatsApp vs واتساب, ZATCA vs زاتكا.** New copy keeps them in Latin, as asked. Reused old-site strings use «واتساب» (S11 run
   button) and «زاتكا» (ERP body). Should it be one style for the whole page?
3. Legal name: English says "RIZM Technology", the old Arabic says «شركة رزم للتقنية». Is that the registered Arabic name?

Tone and meaning
4. S1 «شريككم في التحول الرقمي» (old site, plural «كم») vs other new copy in the singular («موقعك», «فريقك»). Should it be one
   form of address?
5. S2 heading «اختر الطرق المختصرة، لا المتاهات.» (old site): "detours" became "mazes". Keep it, or use «اختصر الطريق، بلا منعطفات.»?
6. S3 heading «سجل الأعمال والأنظمة الفائقة» (old site) is a free rendering of "Architected for Scale, Proven in Production".
   A closer option: «مصمَّمة للتوسّع، ومُثبتة في التشغيل الفعلي.»
7. Old-site S2 bodies are free renderings. The Websites body names MindXBridge, and the Applications body drops "cross-platform
   native". I reused them as instructed. Do they still fit?
8. Footer tagline "Make your next move." → «اصنع خطوتك القادمة.» (also used for the loader). The page already has the
   colloquial brand line «نصنع الخطوة اللي بعدها.». On the Arabic page, should the tagline simply be that line (and the
   second line dropped or shown in English)? The same applies to the hero brand line under the CTAs, which repeats in Arabic.
9. S6 «تكرار أقل. إنجاز أكثر.», S8 «من لفت الانتباه. إلى طلب مدفوع.», S9 «أدواتك. تعمل معًا.», S10 «أسئلتك، وإجاباتنا.»:
   are these punchy enough for headings?
10. S11 option "Replace manual work" is «تقليل العمل اليدوي» ("reduce") in the old site. Reused, but the meaning is weaker.
11. S11 timeline "Timeline" became «موعد البدء» (old site, "start date"). Reused.
12. S3 status "Live" → «مُطلق». Alternatives: «يعمل الآن» / «منشور».
13. S1 band "Relied on by brands" → «علامات تجارية تعتمد علينا». The old site had a longer line («موثوق من قِبل كبرى
    الشركات في جميع أنحاء المنطقة») for "Relied on by brands across the region". It is not reused because the English differs and it claims "biggest companies".
14. FAQ GEO/AEO answer: the expansions in brackets («تحسين الظهور في محركات الذكاء الاصطناعي التوليدي» / «… محركات الإجابة»)
    are my wording. Is there an established Arabic term in the Saudi market?
15. S7 badge "COMMERCE" (Ministry of Commerce) is kept in Latin like the other acronyms. Arabic readers may prefer «وزارة التجارة»
    or Arabic acronyms on the seals. Same question for PDPL / NCA / CST / SAMA / SDAIA.
16. S8 "PROMPT" → «الوصف». «الأمر» is the alternative.

Mock / illustrative content (all flagged EXAMPLE / ILLUSTRATIVE / SAMPLE on the page, kept flagged in Arabic)
17. S2 example boxes: developer-tool chrome (Saved, SSR Ready, Diagnostics, Zustand, node sub-lines, JSON) is kept English
    because a real dev tool would show it that way. Business labels (Riyadh Command Center, KPIs, ERP table, node titles, pentest
    log text) are translated. Is that split right?
18. ERP example rows name real entities (NEOM, Red Sea Global, Diriyah Gate). Translated as «نيوم», «البحر الأحمر الدولية»,
    «هيئة تطوير بوابة الدرعية». Fine in an example, or swap for neutral names (Nick's call)?
19. S5 console lines stay English (terminal). The aria-label is Arabic.
20. S3 MindXBridge chip/type says "Online store" for a research platform in English too. That looks like a source error. I
    translated it as is («متجر إلكتروني»). Please check it in English as well.

## Not covered

- No browser check of the Arabic text in the layout (it is not wired). Line lengths will differ from the English: several
  Arabic heading parts are longer (S5 line 2, S2 SEO title line 2) and may need a font-size step on the fixed canvases.
- Translation is by an AI model, not a native reviewer: items 1 to 20 above are open until Atif signs off.
