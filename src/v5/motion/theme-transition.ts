// The light <-> dark switch: a wave of glass cubes rolls out of the theme toggle across the screen and opens onto the
// REAL page in the new theme (Nick: "something with the cubes, small cubes, big cubes"; one continuous ease, no pops).
//
// How (Chromium, Safari 18+, Firefox 144+): the View Transitions API snapshots the old page; the theme flips under it;
// the live new page (::view-transition-new(root)) is clipped by a path made of one square per grid cell. Each square
// starts as a small cube turned 90 degrees at its cell centre and grows and turns until it fills its cell, in a wave that
// starts at the toggle (distance-ordered, slightly jittered). A single canvas (its own transition group, on top) draws the
// glass body of every cube in flight: its side walls in the new field colour, violet edges, and violet cells leading the
// front. Some cells are 2x2 "big cubes" among the small ones, like the RIZM cube. One clock (the clip animation's
// currentTime) drives both, so the mask and the cubes never drift apart.
// Without View Transitions: the same cubes, filled with the new field colour, cover the page; the theme flips under the
// full cover and the cover dissolves. Reduced motion: the theme switches instantly.
import './theme-transition.css';

export type Theme = 'light' | 'dark';
type Tile = { cx: number; cy: number; s: number; start: number; dx: number; dy: number; spin: number; violet: boolean };

const DUR = 1250; // ms, whole transition
const MINI_OUT = 180; // ms, mini cubes fade out before the snapshot (mini-cube.css .16s)
const SPREAD = 0.56; // share of DUR over which the wave's starts are spread
const LIFE = 1 - SPREAD; // share of DUR one cube takes to grow from nothing to its full cell
const MAX_TILES = 400;
const STEPS = 60; // clip keyframes (the browser interpolates between them)
const VIOLET = '139, 92, 246';
const FIELD: Record<Theme, string> = { light: '245, 243, 238', dark: '11, 16, 38' };
const SIDE: Record<Theme, string> = { light: '255, 255, 255', dark: '20, 27, 66' }; // --surface of the new theme
const INK: Record<Theme, string> = { light: '11, 16, 38', dark: '245, 243, 238' };

let running = false;
export const themeTransitionRunning = () => running;

const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2); // cubic in-out
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** Deterministic noise per cell, so the same screen always gets the same wave. */
function rnd(i: number, j: number, k = 0) {
  const x = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453;
  return x - Math.floor(x);
}

export function buildTiles(w: number, h: number, ox: number, oy: number): Tile[] {
  // Cell size: ~1/20 of the long side, at least 44 px, and never more than MAX_TILES cells.
  let size = Math.max(44, Math.round(Math.max(w, h) / 20));
  while (Math.ceil(w / size) * Math.ceil(h / size) > MAX_TILES) size += 4;
  const cols = Math.ceil(w / size), rows = Math.ceil(h / size);
  // Centre the grid so the cut cells at the edges are even.
  const x0 = (w - cols * size) / 2, y0 = (h - rows * size) / 2;
  const used = new Uint8Array(cols * rows);
  const raw: Omit<Tile, 'start'>[] = [];
  const add = (cx: number, cy: number, s: number, i: number, j: number) => {
    const dx = cx - ox, dy = cy - oy, d = Math.hypot(dx, dy) || 1;
    raw.push({ cx, cy, s, dx: dx / d, dy: dy / d, spin: rnd(i, j, 3) < 0.5 ? 1 : -1, violet: false });
  };
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      if (used[j * cols + i]) continue;
      // Big cubes: a 2x2 block now and then, away from the toggle so the wave starts with small cubes.
      const far = Math.hypot(x0 + (i + 1) * size - ox, y0 + (j + 1) * size - oy) > size * 3;
      if (far && i + 1 < cols && j + 1 < rows && !used[j * cols + i + 1] && !used[(j + 1) * cols + i] && !used[(j + 1) * cols + i + 1] && rnd(i, j) < 0.16) {
        used[j * cols + i] = used[j * cols + i + 1] = used[(j + 1) * cols + i] = used[(j + 1) * cols + i + 1] = 1;
        add(x0 + (i + 1) * size, y0 + (j + 1) * size, size * 2, i, j);
      } else {
        used[j * cols + i] = 1;
        add(x0 + (i + 0.5) * size, y0 + (j + 0.5) * size, size, i, j);
      }
    }
  }
  // Wave order: distance from the toggle to the farthest corner, with a little jitter so the front reads as cubes.
  const far = Math.max(Math.hypot(ox, oy), Math.hypot(w - ox, oy), Math.hypot(ox, h - oy), Math.hypot(w - ox, h - oy));
  let closest = 0, best = Infinity;
  const tiles = raw.map((t, n) => {
    const d = Math.hypot(t.cx - ox, t.cy - oy);
    if (d < best) { best = d; closest = n; }
    const jitter = (rnd(n, 7, 1) - 0.5) * 0.07;
    return { ...t, start: clamp01(d / far + jitter) * SPREAD, violet: rnd(n, 2, 5) < 0.07 };
  });
  tiles[closest].violet = true; // the first cube out of the toggle is the violet cell
  return tiles;
}

/** Local progress of one cube at whole-transition progress u (0..1), eased. */
const local = (t: Tile, u: number) => ease(clamp01((u - t.start) / LIFE));

/** Corners of a cube's front face: side a, turned by r, around the cell centre. */
function corners(t: Tile, q: number) {
  const a = (t.s * (q * 1.035)) / 2; // ends a hair over the cell so neighbours overlap (no hairline seams)
  const r = (1 - q) * (Math.PI / 2) * t.spin;
  const c = Math.cos(r) * a, s = Math.sin(r) * a;
  return [
    [t.cx - c + s, t.cy - s - c], [t.cx + c + s, t.cy + s - c],
    [t.cx + c - s, t.cy + s + c], [t.cx - c - s, t.cy - s + c],
  ];
}

const f1 = (n: number) => Math.round(n * 10) / 10;
function clipPath(tiles: Tile[], u: number) {
  let d = '';
  for (const t of tiles) {
    const p = corners(t, local(t, u));
    d += `M${f1(p[0][0])} ${f1(p[0][1])}L${f1(p[1][0])} ${f1(p[1][1])}L${f1(p[2][0])} ${f1(p[2][1])}L${f1(p[3][0])} ${f1(p[3][1])}Z`;
  }
  return `path('${d}')`;
}

/** Convex hull (monotone chain) of a small point set. */
function hull(pts: number[][]) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: number[][] = [], hi: number[][] = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (hi.length >= 2 && cross(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
  return lo.slice(0, -1).concat(hi.slice(0, -1));
}

function poly(ctx: CanvasRenderingContext2D, pts: number[][]) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
}

/** Draws every cube in flight. cover = fallback mode: the front faces are filled too (no live page under them). */
export function drawCubes(ctx: CanvasRenderingContext2D, tiles: Tile[], u: number, next: Theme, cover: boolean, rev = false) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height); ctx.restore();
  for (const t of tiles) {
    const q = rev ? 1 - local(t, u) : local(t, u);
    if (q <= 0 || (q >= 1 && !cover)) continue;
    const life = Math.sin(Math.PI * q); // 0 at birth and when settled: the glass body comes and goes smoothly
    const front = corners(t, q);
    // Depth: the cube's body trails away from the toggle (it is rolling outward), deepest mid-flight.
    const depth = t.s * 0.3 * life * (0.6 + 0.4 * q);
    const back = front.map(([x, y]) => [x + t.dx * depth, y + t.dy * depth]);
    if (life > 0.01) {
      ctx.globalCompositeOperation = 'source-over';
      poly(ctx, hull(front.concat(back)));
      ctx.fillStyle = t.violet ? `rgba(${VIOLET}, ${0.9 * life})` : `rgba(${SIDE[next]}, ${0.92 * life})`;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(${t.violet ? INK[next] : VIOLET}, ${0.55 * life})`;
      for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(front[k][0], front[k][1]); ctx.lineTo(back[k][0], back[k][1]); ctx.stroke(); }
      poly(ctx, back); ctx.stroke();
    }
    // The front face is the window onto the new page: cut it out of anything drawn under it (or fill it, in cover mode).
    poly(ctx, front);
    if (cover) {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = `rgb(${FIELD[next]})`; ctx.fill();
    } else {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = '#000'; ctx.fill();
    }
    if (life > 0.01) {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = t.violet ? `rgba(${VIOLET}, ${life})` : `rgba(${VIOLET}, ${0.7 * life})`;
      ctx.lineWidth = t.violet ? 1.5 : 1;
      poly(ctx, front); ctx.stroke();
    }
  }
  ctx.globalCompositeOperation = 'source-over';
}

export function makeCanvas(w: number, h: number) {
  const cv = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  cv.className = 'rz-tt-fx';
  cv.setAttribute('aria-hidden', 'true');
  const ctx = cv.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { cv, ctx };
}

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Switches the theme with the cube wave. `apply` performs the real switch (attribute, meta, storage, event) and must
 * update the DOM synchronously. `from` is the toggle the user pressed (the wave starts at its centre).
 * Resolves when the transition has finished. A call while one is running is ignored.
 */
export function runThemeTransition(next: Theme, apply: () => void, from?: Element | null): Promise<void> {
  if (running) return Promise.resolve();
  const html = document.documentElement;
  if (reduced() || document.visibilityState === 'hidden') { apply(); return Promise.resolve(); }
  running = true;
  const w = window.innerWidth, h = window.innerHeight;
  const r = from?.getBoundingClientRect();
  const ox = r && r.width ? r.left + r.width / 2 : w - 60, oy = r && r.height ? r.top + r.height / 2 : 40;
  const tiles = buildTiles(w, h, ox, oy);
  const { cv, ctx } = makeCanvas(w, h);
  const lenis = window.__rzLenis;
  lenis?.stop();
  const done = () => { cv.remove(); html.classList.remove('rz-tt-run', 'rz-mini-off'); lenis?.start(); running = false; };

  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } };
  if (typeof doc.startViewTransition === 'function') {
    // The view transition shows a frozen picture of the old and new page; the CSS-3D mini cubes must not be in it.
    // Fade them out first (MINI_OUT), snapshot, and fade them back in on the live page when the wave is done.
    html.classList.add('rz-mini-off');
    return new Promise<void>((res) => window.setTimeout(res, MINI_OUT)).then(() => {
    html.classList.add('rz-tt-run');
    let vt: { ready: Promise<void>; finished: Promise<void> };
    try {
      vt = doc.startViewTransition(() => { apply(); document.body.appendChild(cv); });
    } catch (e) {
      done(); apply(); return Promise.resolve();
    }
    vt.ready.then(() => {
      const frames: Keyframe[] = [];
      for (let k = 0; k <= STEPS; k++) frames.push({ clipPath: clipPath(tiles, k / STEPS), offset: k / STEPS });
      frames[STEPS].clipPath = 'none'; // the last frame is the whole page, exactly
      const anim = html.animate(frames, { duration: DUR, easing: 'linear', fill: 'forwards', pseudoElement: '::view-transition-new(root)' });
      const tick = () => {
        const u = clamp01(Number(anim.currentTime ?? 0) / DUR);
        drawCubes(ctx, tiles, u, next, false);
        if (anim.playState !== 'finished') requestAnimationFrame(tick);
      };
      tick();
    }).catch(() => { /* transition skipped (e.g. tab hidden): the theme is already applied */ });
    return vt.finished.catch(() => undefined).then(done);
    });
  }

  // Fallback: cubes in the new field colour cover the page, the theme flips under the full cover, the cover dissolves.
  document.body.appendChild(cv);
  return new Promise<void>((resolve) => {
    const t0 = performance.now();
    const cover = (now: number) => {
      const u = clamp01((now - t0) / DUR);
      drawCubes(ctx, tiles, u, next, true);
      if (u < 1) { requestAnimationFrame(cover); return; }
      apply();
      cv.style.transition = 'opacity .45s cubic-bezier(.65, 0, .35, 1)';
      requestAnimationFrame(() => { cv.style.opacity = '0'; });
      window.setTimeout(() => { done(); resolve(); }, 480);
    };
    requestAnimationFrame(cover);
  });
}
