// Mini cubes dodge the pointer: when the cursor comes close, a mini cube slides a little away from it on a soft spring
// (at most MAX_REM, with a small extra spin) and drifts back when the cursor leaves. Desktop fine pointers only, never
// under prefers-reduced-motion.
// Writes ONLY the individual CSS `translate` and `rotate` properties of `.mini-flee` (the middle wrapper of MiniCube),
// which nothing else animates: parallax owns `translate` on the outer `.mini`, the idle float owns `transform` on `.mini-in`.
// Positions are read from the outer `.mini` (never from the element we move), once per frame, only for minis on screen.

const MAX_REM = 3.4;          // furthest a cube ever moves from home
const REACH_REM = 16;         // pointer distance (from the cube's edge) where the dodge starts
const SPIN_DEG = 9;           // extra turn at full dodge
const K = 90;                 // spring stiffness (1/s^2)
const DAMP = 2 * Math.sqrt(K) * 0.82; // a touch under critical: smooth, one soft overshoot at most

type Item = { el: HTMLElement; host: HTMLElement; x: number; y: number; vx: number; vy: number; on: boolean; moved: boolean };

let armed = false;

export function armMiniFlee() {
  if (armed || typeof window === 'undefined') return;
  armed = true;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ok = () => fine.matches && !still.matches;

  let items: Item[] = [];
  let io: IntersectionObserver | null = null;
  let px = 0, py = 0, inside = false;
  let raf = 0, last = 0;

  const collect = () => {
    io?.disconnect();
    const known = new Map(items.map((it) => [it.el, it]));
    items = Array.from(document.querySelectorAll<HTMLElement>('.mini-flee')).map((el) => known.get(el)
      ?? { el, host: (el.parentElement as HTMLElement) ?? el, x: 0, y: 0, vx: 0, vy: 0, on: false, moved: false });
    const byHost = new Map(items.map((it) => [it.host, it]));
    io = new IntersectionObserver((es) => es.forEach((e) => { const it = byHost.get(e.target as HTMLElement); if (it) it.on = e.isIntersecting; if (it?.on && inside) wake(); }),
      { rootMargin: '25% 0px' });
    items.forEach((it) => io!.observe(it.host));
  };

  const reset = (it: Item) => { it.x = it.y = it.vx = it.vy = 0; it.moved = false; it.el.style.translate = ''; it.el.style.rotate = ''; };

  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(0.034, last ? (now - last) / 1000 : 0.016);
    last = now;
    if (!ok()) { items.forEach(reset); return; }
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
    const max = MAX_REM * rem, reach = REACH_REM * rem;
    const live = items.filter((it) => it.on || it.moved);
    // read: every rect first (one style/layout pass), then write
    const rects = inside ? live.map((it) => it.host.getBoundingClientRect()) : [];
    let busy = false;
    live.forEach((it, i) => {
      let tx = 0, ty = 0;
      const r = rects[i];
      if (r && r.width > 0) {
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = cx - px, dy = cy - py;
        const d = Math.hypot(dx, dy) || 0.001;
        const edge = Math.max(0, d - r.width * 0.3);       // distance to the cube's body, not its box centre
        const f = Math.max(0, 1 - edge / reach);
        const push = max * f * f * (3 - 2 * f);           // smoothstep: eases in, never snaps
        tx = (dx / d) * push; ty = (dy / d) * push;
      }
      it.vx += (K * (tx - it.x) - DAMP * it.vx) * dt;
      it.vy += (K * (ty - it.y) - DAMP * it.vy) * dt;
      it.x += it.vx * dt; it.y += it.vy * dt;
      const len = Math.hypot(it.x, it.y);
      if (len > max * 1.08) { it.x *= (max * 1.08) / len; it.y *= (max * 1.08) / len; } // hard cap, even mid-overshoot
      const settled = Math.abs(it.x) < 0.05 && Math.abs(it.y) < 0.05 && Math.abs(it.vx) < 0.5 && Math.abs(it.vy) < 0.5;
      if (settled && tx === 0 && ty === 0) { if (it.moved) reset(it); return; }
      busy = true; it.moved = true;
      it.el.style.translate = `${it.x.toFixed(2)}px ${it.y.toFixed(2)}px`;
      it.el.style.rotate = `${((it.x / max) * SPIN_DEG + (it.vx / max) * 1.2).toFixed(2)}deg`;
    });
    if (busy || (inside && live.length)) wake(); else last = 0;
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    if (!ok()) return;
    if (!items.length || items.some((it) => !it.el.isConnected) || document.querySelectorAll('.mini-flee').length !== items.length) collect();
    px = e.clientX; py = e.clientY;
    if (!inside) last = 0;
    inside = true;
    wake();
  };
  const onLeave = () => { inside = false; wake(); };

  window.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  window.addEventListener('blur', onLeave);
  still.addEventListener?.('change', () => { if (!ok()) items.forEach(reset); });
}
