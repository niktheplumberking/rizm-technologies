// English <-> Arabic switch (Nick 20 Dec): the same glass-cube wave as the theme switch. The two languages are two pages
// ("/" and "/ar", the Arabic one mirrored right-to-left), so the wave runs in two halves around the page load:
//  1. here: cubes roll out of the language link and cover the screen in the field colour, then the browser navigates;
//  2. on the new page: index.html holds a plain cover of the same colour from the first paint (html.rz-lt-hold); the page
//     restores the reader's place (same section, same depth), waits for the live hero cube and the fonts, then the cubes
//     roll away from the mirrored link and open onto the mirrored page.
// Nobody is sent back to the top and nothing half-loaded (a stand-in cube picture, unstyled text) is ever seen.
import { buildTiles, drawCubes, makeCanvas, type Theme } from './theme-transition';

const KEY = 'rz-lt';
const DUR = 950; // ms, each half
type Saved = { id: string; frac: number; ox: number; oy: number; t: number };

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const theme = (): Theme => (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
const homePath = (p: string) => (/^\/ar\/?$/i.test(p) ? '/ar' : p === '/' || p === '/index.html' ? '/' : null);

/** The section at the top of the screen (under the nav) and how far into it the reader is. */
function place(): { id: string; frac: number } {
  const secs = [...document.querySelectorAll<HTMLElement>('main > section[id], main > footer[id]')];
  const y = 96;
  for (const s of secs) {
    const r = s.getBoundingClientRect();
    if (r.bottom > y) return { id: s.id, frac: Math.max(0, Math.min(1, (y - r.top) / (r.height || 1))) };
  }
  return { id: '', frac: 0 };
}

let busy = false;
/** Plays the covering half of the wave from the link, then navigates. */
function leave(href: string, from: Element) {
  if (busy) return; busy = true;
  const w = innerWidth, h = innerHeight;
  const r = from.getBoundingClientRect();
  const ox = r.left + r.width / 2, oy = r.top + r.height / 2;
  const p = place();
  try { sessionStorage.setItem(KEY, JSON.stringify({ ...p, ox: w - ox, oy, t: Date.now() } satisfies Saved)); } catch (e) { /* no storage: plain navigation */ }
  window.__rzLenis?.stop();
  const tiles = buildTiles(w, h, ox, oy);
  const { cv, ctx } = makeCanvas(w, h);
  cv.style.viewTransitionName = 'none';
  document.body.appendChild(cv);
  const t0 = performance.now(), th = theme();
  const frame = (now: number) => {
    const u = Math.min(1, (now - t0) / DUR);
    drawCubes(ctx, tiles, u, th, true);
    if (u < 1) requestAnimationFrame(frame); else location.assign(href);
  };
  requestAnimationFrame(frame);
}

/** Intercepts the language links (nav + footer) so they leave with the wave. */
export function armLangSwitch() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a[hreflang]') as HTMLAnchorElement | null;
    if (!a) return;
    const url = new URL(a.href, location.href);
    const to = homePath(url.pathname), here = homePath(location.pathname);
    if (url.origin !== location.origin || !to || to === here || reduced()) return;
    e.preventDefault();
    leave(url.pathname + url.search, a);
  });
}

function saved(): Saved | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Saved;
    return Date.now() - s.t < 15000 ? s : null;
  } catch (e) { return null; }
}

/** New page, before the motion module plans anything: jump to the reader's place (so reveals above it start finished). */
export function restoreLangPlace() {
  const s = saved();
  if (!s || !s.id) return;
  const sec = document.getElementById(s.id);
  if (!sec) return;
  const top = sec.getBoundingClientRect().top + scrollY;
  window.scrollTo(0, Math.max(0, Math.round(top + s.frac * sec.offsetHeight - 96)));
}

/** New page, after the motion module is up: the revealing half of the wave, once the page is really ready. */
export function revealLang() {
  const html = document.documentElement;
  const s = saved();
  try { sessionStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  if (!html.classList.contains('rz-lt-hold')) { html.classList.remove('rz-mini-off'); return; }
  if (!s || reduced()) { html.classList.remove('rz-lt-hold', 'rz-mini-off'); return; }
  const heroVisible = (() => { const h = document.getElementById('top'); return !!h && h.getBoundingClientRect().bottom > 0; })();
  const cubeReady = new Promise<void>((res) => {
    if (!heroVisible || !html.classList.contains('c3d-ok') || html.classList.contains('c3d')) { res(); return; }
    const mo = new MutationObserver(() => { if (html.classList.contains('c3d') || !html.classList.contains('c3d-ok')) { mo.disconnect(); res(); } });
    mo.observe(html, { attributes: true, attributeFilter: ['class'] });
  });
  const fonts = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts?.ready ?? Promise.resolve();
  const cap = new Promise<void>((res) => setTimeout(res, 2500));
  Promise.race([Promise.all([cubeReady, fonts]).then(() => undefined), cap]).then(() => {
    // two frames so the live cube has drawn at least once under the cover
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const w = innerWidth, h = innerHeight;
      const tiles = buildTiles(w, h, Math.max(0, Math.min(w, s.ox)), Math.max(0, Math.min(h, s.oy)));
      const { cv, ctx } = makeCanvas(w, h);
      cv.style.viewTransitionName = 'none';
      document.body.appendChild(cv);
      const th = theme();
      drawCubes(ctx, tiles, 0, th, true, true); // full cover, identical to the hold layer
      html.classList.remove('rz-lt-hold');
      window.__rzLenis?.stop();
      const t0 = performance.now();
      const frame = (now: number) => {
        const u = Math.min(1, (now - t0) / DUR);
        drawCubes(ctx, tiles, u, th, true, true);
        if (u < 1) requestAnimationFrame(frame); else { cv.remove(); html.classList.remove('rz-mini-off'); window.__rzLenis?.start(); }
      };
      requestAnimationFrame(frame);
    }));
  });
}
