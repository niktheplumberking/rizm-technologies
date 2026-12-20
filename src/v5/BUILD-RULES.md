# RIZM homepage v5: build rules (read fully before writing a section)

Nick approved the Figma design on 19 Dec 2026. The build must be **1:1 with Figma** in light and dark, desktop and
mobile, with the plumber-site motion (Lenis + GSAP reveals + parallax). Nothing invented: copy is taken **word for
word** from the Figma text layers. No notes, labels or placeholders that are not in Figma.

## Figma
- File `QbPRX8MU5AA6peTerdP5gg`, page `1212:437`. Figma session id `137007e0-f8b3-4e94-ac77-d2336dda6703` (pass it as
  `sessionId` to every Figma tool). Load the figma-design-to-code skill guidance before `get_design_context`.
- Frames: LIGHT desktop `1366:437`, DARK desktop `1381:437`, LIGHT mobile `1382:437`, DARK mobile `1386:437`.
- Section ids (light desktop / dark desktop / light mobile / dark mobile):
  - S2 Services `1366:521` / `1381:522` / `1382:470` / `1386:470`
  - S3 Work `1370:437` / `1381:589` / `1382:503` / `1386:503`
  - S4 Process `1371:437` / `1381:631` / `1383:437` / `1386:532`
  - S5 Security `1373:437` / `1381:646` / `1383:451` / `1386:546`
  - S6 AI `1373:495` / `1381:704` / `1383:498` / `1386:593`
  - S7 Trust `1374:437` / `1381:775` / `1383:553` / `1386:648`
  - S8 Studio `1375:437` / `1381:812` / `1385:437` / `1386:678`
  - S9 Integrations `1376:437` / `1381:866` / `1385:489` / `1386:730`
  - S10 FAQ `1377:437` / `1381:901` / `1385:520` / `1386:761`
  - S11 Brief `1378:437` / `1381:952` / `1385:564` / `1386:805`
  - S12 Footer `1378:501` / `1381:1016` / `1385:621` / `1386:862`
- Some sections use an explicit variable mode (Light) even in the dark frame: S2, S7, S9 (navy "inverse" sections in both
  themes), S4 and S12 in dark. Put `data-theme="light"` on such a section (tokens re-scope), then add the dark-only
  overrides you find in the dark frame (fills that are not variables, e.g. S4 dark fill `#0b1026`, S12 dark gradient).
- Compare light vs dark per node (fills, opacity, blend, image hash) with `use_figma` (read only). Never edit the Figma
  file. Never use Figma AI image generation (it costs Nick's credits).

## Stack and files
- Vite + React 19 + TypeScript. Your section = `src/v5/sections/S<n><Name>.tsx` (default export, auto-registered by
  `Home.tsx` in number order) + `src/v5/sections/s<n>-<name>.css` imported by it. Assets in `public/v5/s<n>/`.
- **Do not edit shared files** (`styles/base.css`, `Home.tsx`, `motion/*`, `ui/*`, `index.html`). If you need a shared
  change, say so in your report. Reuse: `ui/BlockButton.tsx` (3D block button), `ui/Cube.tsx` (`CubeArt`, `MiniCube`),
  `ui/Floor.tsx` (perspective floor), `site.ts` (`waLink()`, `CONTACT_HREF`). See `sections/S1Hero.tsx` + `s1-hero.css`
  as the reference implementation of every rule below.
- Prefix every class with your section (`.s7-...`), so nothing collides. Section root:
  `<section id="..." className="sec s7" data-m-section aria-labelledby="...">`.
- Plain CSS (no Tailwind). Colours only through tokens (`var(--ink)`, `var(--field)` ...; list at the top of
  `styles/base.css`); a hard-coded colour only where Figma has a hard-coded colour.

## Scale (the most important rule)
- **1rem = 10 Figma px**, on both layouts. Figma `104px` -> `10.4rem`. index.html sets the root size.
- Desktop (>= 1100 px wide) renders the 1440 frame: wrap it in `<div className="canvas d-only">` (144rem wide) and
  place things with `position:absolute` at Figma x/y (rem = px/10), exactly like S1. Height = the Figma section height.
- Mobile (< 1100 px) renders the 390 frame: `<div className="mcol m-only">` (39rem wide, centred). Same rule.
- Backgrounds that must bleed past the 1440/390 canvas (section fill, full-width seams, horizons) go on the section
  itself or on full-width absolutely positioned layers, not on the canvas.
- `.d-only` / `.m-only` only ever hide; do not give them a display value (use your own class for display).
- Text: real HTML text (h2/p/ul), not images. Keep Figma line breaks where the layer is one text per line (use one
  heading with `<span className="hl">` lines, like S1's H1). `white-space: nowrap` where Figma auto-width text.
- Fonts: Manrope (variable) is loaded; Arabic = `var(--f-ar)` (IBM Plex Sans Arabic; Figma used Noto as stand-in);
  mono = `var(--f-mono)` (Geist Mono). Map Figma weights: Medium 500, SemiBold 600, Bold 700, ExtraBold 800.

## Assets
- Prefer code: gradients/glows as CSS radial-gradients (read the stops in the design-context SVGs), simple shapes as
  inline SVG with token colours (`fill="var(--inverse)"`, `style={{ stopColor: 'var(--field)' }}`), so dark mode works.
- Raster art already in `public/v5/art/`: `cube-light/dark`, `flower-light/dark`, `blocks-light/dark` (.webp). Use
  `CubeArt art="flower"` etc. Light/dark pairs use classes `th-l` / `th-d` (the hidden one is never fetched).
- Anything else raster (logos, screenshots, seals with images, globe art): download the image from the
  `get_design_context` asset URL (temporary; curl it immediately), convert to WebP with Python PIL (quality 86-90,
  max 2x the displayed size), save in `public/v5/s<n>/`. Light and dark variants if the hash differs.
- Seams (`seam` frames at a section top): inline SVG. Fill = the PREVIOUS section's colour token (Figma explicit mode =
  previous section's mode), violet gradient edge line, `vectorEffect="non-scaling-stroke"`; full width; desktop and
  mobile versions. Cube-block seams = rects in the previous section colour.

## Motion (the plumber-site engine; read `motion/motion.ts` once)
Mark up, do not write GSAP for entrances. Inside `data-m-section`:
- `data-t="2"` = section headline (masked line reveal; give lines `<span className="hl">`), G1.
- `data-t="3"` = lead/body/buttons (rise). `data-t="1"` = eyebrow. `data-t="4"` = cards/panels/media (side ones slide in
  from their side, big ones scale). `data-t="5"` = chips/pills/small accents (pop). `data-stagger` on a list = its
  children reveal one after another. `data-g="1|2|3"` forces the priority group. `data-fx="frame|fade|pop|..."` forces
  an effect.
- Parallax: `data-depth="n"` on decorative layers (mini cubes, glows, orbits, art) drifts +n -> -n px while the section
  crosses the screen. Use it generously on decoration (Nick wants parallax across the whole page), never on text.
- Idle life: `data-float="n"` on the INNER element of a floating object (bob n px). `MiniCube` does both for you.
- Signatures available: `data-scrub-draw` on an SVG path (draws with scroll), `data-draw` (draws once on enter),
  `data-sheen` (CSS var `--sheen` scrubbed 120% -> -20%: use it in a background-position for metallic words),
  `data-star` + `data-star-path` + `data-star-head` (+ `data-star-tail`) for the S7 shooting star, `data-count`,
  `data-marquee` + `data-marquee-track` (x3 copies), `data-magnetic` on buttons.
- Interactive UI (tabs, dock switcher, accordion, terminal) = React state + CSS transitions (ease
  `var(--ease)` / `var(--ease-io)`, 0.35-0.7 s). Nick's rule: every motion is ONE continuous controlled ease, never a
  pop, snap or half-stop; nothing flashes; no element covers text.
- Never animate a property that motion.ts writes on the same element (transform/opacity on `data-t` elements; `translate`
  on parallax wrappers). Put hover/idle transforms on an inner element.

## Accessibility and quality
- Semantic HTML, one h2 per section, alt text for meaningful images (alt="" for decoration), buttons are `<button>`,
  links are `<a>`. Visible focus. Tap targets >= 44 px on mobile (padding/::after, without changing the look).
- Contrast: body text AA. External links `target="_blank" rel="noopener noreferrer"`.
- No console errors. `npx tsc --noEmit -p .` must be clean for your files.

## How to check your work (each agent uses its OWN output folder and port)
```
cd /home/user/niktheplumberking/rizm-technologies
npx vite build --outDir /tmp/rz-<you>/dist --emptyOutDir
npx vite preview --outDir /tmp/rz-<you>/dist --port <your port> --strictPort &
```
Screenshot with Playwright (`require('playwright')`, chromium preinstalled) at 1440x900 and 390x844, light and dark
(`localStorage.setItem('rz-theme','dark')` in an init script), URL `/?nointro` (skips the intro loader). Scroll through
the page first so reveals have played, then screenshot your section (element screenshot). Compare against Figma
`get_screenshot` of the same node side by side; fix every visible difference (position, size, colour, font, missing
element). Other agents are building other sections at the same time: if the build breaks in a file that is not yours,
wait a minute and retry; never edit their files. Do not run git (the lead commits).

## Report back
Files you created, every asset and where it came from, what is 1:1 and what is not (and why), interactive behaviour
built, any copy you could not take from Figma, anything you need changed in shared files.
