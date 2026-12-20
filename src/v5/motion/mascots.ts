// S2 -> S3 seam mascots: Clawd (Claude Code), Codex and the RIZM block run on the stepped seam line.
// Geometry is read from the live seam <svg> (its viewBox, its line path and its rendered box), never hard-coded px:
// the path is preserveAspectRatio="none", so x maps to % of the section width and y to the svg's rendered height.
// Every move is planned on the step segments: feet land on a horizontal segment, risers are jumped with a ballistic arc
// (quadratic up / down, the same gravity everywhere) whose height is raised until the feet clear every step under them.
// Three short scenes; a random one (never the same twice in a row) plays when the seam enters the view, at most once per
// REPLAY_MS. Paused off-screen. prefers-reduced-motion: the three stand still on the steps, nothing runs.
import { gsap } from 'gsap';

type Step = { x0: number; x1: number; y: number };
type Geo = { W: number; H: number; rem: number; lift: number; steps: Step[]; cell: { x: number; y: number; s: number } | null; mobile: boolean };
type Name = 'claude' | 'codex' | 'rizm';

const REPLAY_MS = 12000;
const SCENES = 3;
const GRAV = 105;     // gravity in character heights per s^2 (Codex height is the reference)
const CROSS_S = 4.4;  // a plain run crosses the seam in about this many seconds

/* ------------------------------------------------------------------ geometry */

/** Horizontal segments of an M/H/V path, in viewBox units, sorted left to right. */
function parseSteps(d: string): Step[] {
  const out: Step[] = [];
  let x = 0; let y = 0;
  const re = /([MHV])\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+))?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const v = parseFloat(m[2]);
    if (m[1] === 'M') { x = v; y = parseFloat(m[3]); }
    else if (m[1] === 'V') y = v;
    else { out.push({ x0: Math.min(x, v), x1: Math.max(x, v), y }); x = v; }
  }
  return out.sort((a, b) => a.x0 - b.x0);
}

function readGeo(sec: HTMLElement, host: HTMLElement): (Geo & { box: { l: number; t: number } }) | null {
  const svg = Array.from(sec.querySelectorAll<SVGSVGElement>('.s3-seam')).find((s) => s.getClientRects().length > 0);
  const line = svg?.querySelectorAll('path')[1];
  if (!svg || !line) return null;
  const vb = (svg.getAttribute('viewBox') || '').split(/\s+/).map(Number);
  const r = svg.getBoundingClientRect(); const hr = host.getBoundingClientRect();
  if (!r.width || vb.length !== 4) return null;
  const sx = r.width / vb[2]; const sy = r.height / vb[3];
  const steps = parseSteps(line.getAttribute('d') || '').map((s) => ({ x0: s.x0 * sx, x1: s.x1 * sx, y: s.y * sy }));
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
  const sw = parseFloat(line.getAttribute('stroke-width') || '2');
  const mobile = svg.classList.contains('s3-seam--m');
  const cellEl = sec.querySelector<HTMLElement>(mobile ? '.s3m-seam-cell' : '.s3-seam-cell');
  const cr = cellEl && cellEl.getClientRects().length ? cellEl.getBoundingClientRect() : null;
  return {
    W: r.width, H: r.height, rem, lift: sw / 2, steps, mobile,
    cell: cr ? { x: cr.left - r.left + cr.width / 2, y: cr.top - r.top + cr.height / 2, s: cr.width } : null,
    box: { l: r.left - hr.left, t: r.top - hr.top },
  };
}

/* ------------------------------------------------------------------ actors */

class Actor {
  x = 0; y = 0; t = 0;
  w: number; h: number; half: number; feet: number; mirror: boolean;
  private sqFree = 0;
  private rec: gsap.core.Tween | null = null;
  face: HTMLElement; sq: HTMLElement;
  constructor(public el: HTMLElement, public tl: gsap.core.Timeline, public g: Geo, public grav: number, public v: number) {
    this.face = el.querySelector('.mz-face') as HTMLElement;
    this.sq = el.querySelector('.mz-sq') as HTMLElement;
    const r = (el.querySelector('svg') as SVGSVGElement).getBoundingClientRect();
    this.w = r.width; this.h = r.height;
    this.mirror = el.dataset.a !== 'rizm';
    gsap.set(el, { xPercent: -50, yPercent: -100 }); // the feet point: bottom centre of the svg
    this.half = r.width * 0.4; // body half-width: standing room on a step
    this.feet = r.width * 0.24; // feet half-span: what must clear a step corner in a jump
  }
  /* ground */
  idx(x: number) { const s = this.g.steps; for (let i = 0; i < s.length; i++) if (x < s[i].x1) return i; return s.length - 1; }
  ground(x: number) { return this.g.steps[this.idx(x)].y - this.g.lift; }
  /** Highest ground (smallest y) under the span [a, b]. */
  top(a: number, b: number) { let y = Infinity; for (const s of this.g.steps) if (s.x1 > a && s.x0 < b) y = Math.min(y, s.y); return (y === Infinity ? this.g.steps[this.idx(a)].y : y) - this.g.lift; }
  safe(i: number): [number, number] {
    const s = this.g.steps; const m = this.g.rem * 0.1;
    return [i === 0 ? -Infinity : s[i].x0 + this.half + m, i === s.length - 1 ? Infinity : s[i].x1 - this.half - m];
  }
  /** A standing spot on step i (frac 0..1 across its safe zone). */
  spot(i: number, frac = 0.5) { const [a, b] = this.safe(Math.max(0, Math.min(this.g.steps.length - 1, i))); const s = this.g.steps[i];
    const lo = Number.isFinite(a) ? a : s.x0; const hi = Number.isFinite(b) ? b : s.x1; return lo <= hi ? lo + (hi - lo) * frac : (s.x0 + s.x1) / 2; }

  state(s: string, at = this.t) { this.tl.set(this.el, { attr: { 'data-s': s } }, at); return this; }
  place(x: number, dir = 1) {
    this.x = x; this.y = this.ground(x);
    const eyes = this.el.querySelector('.mz-look');
    if (eyes) this.tl.set(eyes, { x: !this.mirror && dir < 0 ? -2.2 : 0 }, this.t);
    this.tl.set(this.el, { x: this.x, y: this.y, autoAlpha: 1 }, this.t).set(this.face, { scaleX: this.mirror ? dir : 1, rotation: 0 }, this.t)
      .set(this.sq, { scaleX: 1, scaleY: 1 }, this.t);
    return this.state('idle');
  }
  at(t: number) { this.t = t; return this; }
  wait(d: number) { this.state('idle'); this.t += d; return this; }
  /** Face left / right. The RIZM block is the brand mark, so it is never mirrored: its eyes glance instead. */
  turn(dir: number) {
    if (this.mirror) this.tl.to(this.face, { scaleX: dir, duration: 0.16, ease: 'power2.inOut' }, this.t);
    else this.tl.to(this.el.querySelector('.mz-look'), { x: dir < 0 ? -2.2 : 0, duration: 0.16, ease: 'power2.inOut' }, this.t);
    this.t += 0.16; return this;
  }

  private squash(at: number, sx: number, sy: number, d: number, ease = 'power2.out') {
    const tw = gsap.to(this.sq, { scaleX: sx, scaleY: sy, duration: d, ease, overwrite: false, immediateRender: false });
    this.tl.add(tw, at);
    return tw;
  }
  /** Shorten the previous landing recovery so it never fights the next squash. */
  private claim(at: number) {
    if (this.rec && at < this.sqFree + 0.2) {
      const start = this.rec.startTime();
      this.rec.duration(Math.max(0.02, at - start));
    }
    this.rec = null;
  }

  /** Ballistic jump from the current x to xb. Height above the higher end is raised until the body clears every step. */
  jump(xb: number, o: { h?: number; flip?: number; antic?: number; cap?: number } = {}) {
    const xa = this.x; const y1 = this.y; const y2 = this.ground(xb); const g = this.grav;
    let h = o.h ?? this.h * 0.24; let tu = 0; let td = 0; let topY = 0;
    const cap = o.cap ?? Infinity;
    for (let k = 0; k < 40; k++) {
      topY = Math.min(y1, y2) - h; tu = Math.sqrt((2 * (y1 - topY)) / g); td = Math.sqrt((2 * (y2 - topY)) / g);
      const T = tu + td; let ok = true;
      for (let i = 1; i < 40 && ok; i++) {
        const t = (T * i) / 40; const cx = xa + ((xb - xa) * t) / T;
        const cy = t < tu ? y1 - (y1 - topY) * (1 - (1 - t / tu) ** 2) : topY + (y2 - topY) * ((t - tu) / td) ** 2;
        if (cy > this.top(cx - this.feet, cx + this.feet) + 0.5) ok = false;
      }
      if (ok || h >= cap) break;
      h = Math.min(cap, h * 1.12 + this.g.rem * 0.1);
    }
    const T = tu + td; const t0 = this.t; const an = o.antic ?? 0.08;
    // anticipation: crouch just before take-off (while still moving if running)
    const aStart = Math.max(t0 - an, this.sqFree);
    this.claim(aStart);
    if (t0 - aStart > 0.02) this.squash(aStart, 1.12, 0.84, t0 - aStart, 'power1.in');
    this.state('air', t0);
    this.tl.to(this.el, { x: xb, duration: T, ease: 'none' }, t0)
      .to(this.el, { y: topY, duration: tu, ease: 'power1.out' }, t0)
      .to(this.el, { y: y2, duration: td, ease: 'power1.in' }, t0 + tu);
    this.squash(t0, 0.92, 1.1, Math.min(0.1, tu), 'power2.out');
    this.squash(t0 + Math.min(0.1, tu), 1, 1, Math.max(0.05, tu - 0.1) + td * 0.4, 'sine.inOut');
    if (o.flip) this.tl.to(this.face, { rotation: `+=${360 * o.flip}`, duration: T * 0.86, ease: 'power1.inOut' }, t0 + T * 0.07);
    // landing: squash scaled by the fall, then a springy recovery
    const fall = Math.max(0, y2 - topY); const amt = Math.min(0.24, 0.09 + (fall / this.h) * 0.05);
    const tl0 = t0 + T;
    this.squash(tl0, 1 + amt * 0.75, 1 - amt, 0.06, 'power2.out');
    this.rec = this.squash(tl0 + 0.06, 1, 1, 0.24, 'back.out(2.2)');
    this.sqFree = tl0 + 0.06;
    this.x = xb; this.y = y2; this.t = tl0;
    return this;
  }
  /** Small hop on the spot (cheer). */
  hop(h = this.h * 0.45) { return this.jump(this.x, { h, antic: 0.1 }); }

  private flat(x: number, ease: string, d: number) {
    if (Math.abs(x - this.x) < 0.5) return;
    this.state('run');
    this.tl.to(this.el, { x, duration: d, ease }, this.t);
    this.x = x; this.t += d;
  }
  /** Run along the steps to tx, jumping every riser on the way. Starts and stops with a smooth speed ramp. */
  runTo(tx: number, o: { v?: number; from?: boolean; stop?: boolean } = {}) {
    const v = o.v ?? this.v; const dir = Math.sign(tx - this.x); if (!dir) return this;
    const fromRest = o.from !== false; const stop = o.stop !== false;
    const s = this.g.steps; const iT = this.idx(tx);
    type Op = { k: 'f'; x: number } | { k: 'j'; x: number };
    const ops: Op[] = [];
    let cx = this.x; let ci = this.idx(cx); let cy = s[ci].y;
    while (ci !== iT) {
      let j = ci + dir;
      if (s[j].y === cy) { ci = j; continue; }
      while (j !== iT && this.safe(j)[0] > this.safe(j)[1]) j += dir;
      const r = dir > 0 ? s[ci].x1 : s[ci].x0; const rl = dir > 0 ? s[j].x0 : s[j].x1;
      // take-off and landing distances that keep the run speed through the jump (refined by the clearance loop in jump())
      const y1 = s[ci].y; const y2 = s[j].y; const hh = this.h * 0.24; const topY = Math.min(y1, y2) - hh;
      const tu = Math.sqrt((2 * (y1 - topY)) / this.grav); const td = Math.sqrt((2 * (y2 - topY)) / this.grav);
      const [a0, a1] = this.safe(ci); const [b0, b1] = this.safe(j);
      let xa = r - dir * Math.max(v * tu, this.half * 0.9); xa = Math.min(a1, Math.max(a0, xa));
      if (dir * (xa - cx) < 0) xa = cx;
      let xb = rl + dir * Math.max(v * td, this.half * 1.05); xb = Math.min(b1, Math.max(b0, xb));
      if (j === iT && dir * (xb - tx) > 0) xb = tx;
      ops.push({ k: 'f', x: xa }, { k: 'j', x: xb });
      cx = xb; ci = j; cy = s[j].y;
    }
    ops.push({ k: 'f', x: tx });
    const first = ops.findIndex((p) => p.k === 'f');
    let last = -1; for (let i = ops.length - 1; i >= 0; i--) if (ops[i].k === 'f') { last = i; break; }
    ops.forEach((p, i) => {
      if (p.k === 'j') { this.jump(p.x); return; }
      const d = Math.abs(p.x - this.x) / v;
      const a = fromRest && i === first; const b = stop && i === last;
      if (a && b) this.flat(p.x, 'sine.inOut', d * 1.57);
      else if (a) this.flat(p.x, 'power1.in', d * 2);
      else if (b) this.flat(p.x, 'power1.out', d * 2);
      else this.flat(p.x, 'none', d);
    });
    if (stop) this.state('idle');
    return this;
  }
}

/* ------------------------------------------------------------------ props (cube, spark, dizzy stars) */

type Hold = { t0: number; t1: number; a: Actor };

function sceneKit(layer: HTMLElement, g: Geo, tl: gsap.core.Timeline) {
  const get = (n: Name) => layer.querySelector<HTMLElement>(`[data-a="${n}"]`)!;
  const ref = get('codex').querySelector('svg')!.getBoundingClientRect().height || g.rem * 3.6;
  const grav = GRAV * ref; const v = g.W / CROSS_S;
  const A = { claude: new Actor(get('claude'), tl, g, grav, v), codex: new Actor(get('codex'), tl, g, grav, v), rizm: new Actor(get('rizm'), tl, g, grav, v) };
  const cube = layer.querySelector<HTMLElement>('.mz-cube')!;
  const spark = layer.querySelector<HTMLElement>('.mz-spark')!;
  const dizzy = layer.querySelector<HTMLElement>('.mz-dizzy')!;
  const holds: Hold[] = [];
  const cs = (g.cell?.s ?? g.rem * 1.6) * (g.mobile ? 1 : 0.8);
  gsap.set(cube, { width: cs, height: cs, xPercent: -50, yPercent: -50, autoAlpha: 0, x: -100, y: 0, scale: 1 });
  gsap.set([spark, dizzy], { xPercent: -50, yPercent: -50, autoAlpha: 0 });
  const headOf = (a: Actor) => {
    const x = gsap.getProperty(a.el, 'x') as number; const y = gsap.getProperty(a.el, 'y') as number;
    const sy = gsap.getProperty(a.sq, 'scaleY') as number;
    return { x, y: y - a.h * sy - cs * 0.5 - g.rem * 0.15 };
  };
  // carried cube follows its holder each rendered frame (works when the timeline is seeked, too)
  tl.eventCallback('onUpdate', () => {
    const t = tl.time();
    const hd = holds.find((h) => t >= h.t0 && t < h.t1);
    if (hd) { const p = headOf(hd.a); gsap.set(cube, { x: p.x, y: p.y }); }
  });
  const hold = (a: Actor, t0: number, t1: number) => { holds.push({ t0, t1, a }); };
  /** Toss the cube from one actor's head to another's (or to a point). Arc peak above the higher end. */
  const toss = (t0: number, from: { x: number; y: number }, to: { x: number; y: number }, d: number, lift = g.rem * 1.0) => {
    const top = Math.min(from.y, to.y) - lift;
    tl.fromTo(cube, { x: from.x }, { x: to.x, duration: d, ease: 'none', immediateRender: false }, t0)
      .fromTo(cube, { y: from.y }, { y: top, duration: d * 0.45, ease: 'power1.out', immediateRender: false }, t0)
      .to(cube, { y: to.y, duration: d * 0.55, ease: 'power1.in' }, t0 + d * 0.45)
      .to(cube, { rotation: '+=180', duration: d, ease: 'power1.inOut' }, t0);
  };
  const headAt = (a: Actor) => ({ x: a.x, y: a.y - a.h - cs * 0.5 - g.rem * 0.15 });
  const burst = (t: number, x: number, y: number, s = 1) => {
    tl.set(spark, { x, y, scale: 0.2, rotation: 0, autoAlpha: 1 }, t)
      .to(spark, { scale: 1.15 * s, rotation: 45, duration: 0.28, ease: 'power2.out' }, t)
      .to(spark, { autoAlpha: 0, duration: 0.2, ease: 'power1.in' }, t + 0.18);
  };
  return { A, cube, spark, dizzy, hold, toss, headAt, burst, cs };
}

/* ------------------------------------------------------------------ scenes */

type Kit = ReturnType<typeof sceneKit>;
const off = (g: Geo, a: Actor, side: -1 | 1, n = 1) => (side < 0 ? -a.w * (0.6 + n * 0.6) : g.W + a.w * (0.6 + n * 0.6));

/** 1. Shortcut race: Codex and Clawd hop every step; RIZM stops, crouches, and leaps over them to win. */
function sceneRace(k: Kit, g: Geo) {
  const { claude, codex, rizm } = k.A; const n = g.steps.length;
  codex.place(off(g, codex, -1, 0)); claude.place(off(g, claude, -1, 1)); rizm.place(off(g, rizm, -1, 2));
  codex.at(0).runTo(off(g, codex, 1, 0), { v: codex.v * 0.84 });
  claude.at(0.12).runTo(off(g, claude, 1, 1), { v: claude.v * 0.8 });
  // RIZM: runs in, stops on a step about a quarter in, looks ahead, crouches long, then one big leap.
  const iS = Math.max(1, Math.round(n * 0.22)); const iL = Math.min(n - 2, Math.round(n * 0.8));
  rizm.at(0.3).runTo(rizm.spot(iS, 0.55), { v: rizm.v * 0.95 }).wait(0.45);
  rizm.hop(rizm.h * 0.25).wait(0.25);
  rizm.jump(rizm.spot(iL, 0.4), { h: rizm.h * 1.2, cap: rizm.h * 1.3, flip: 1, antic: 0.24 }).wait(0.1);
  rizm.turn(-1).wait(0.12).turn(1).runTo(off(g, rizm, 1, 0), { v: rizm.v * 1.15 });
  return Math.max(codex.t, claude.t, rizm.t);
}

/** 2. Clawd misjudges the tallest riser, bonks and falls back; Codex pulls it up while RIZM pushes; high five. */
function sceneTrip(k: Kit, g: Geo) {
  const { claude, codex, rizm } = k.A; const s = g.steps; const tl = claude.tl;
  // tallest up-riser (going right) in the middle 70% of the seam
  let ri = Math.round(s.length / 2); let best = -1;
  for (let i = 1; i < s.length - 2; i++) { const up = s[i].y - s[i + 1].y; const mid = s[i].x1 / g.W; if (mid > 0.2 && mid < 0.8 && up > best) { best = up; ri = i; } }
  const r = s[ri].x1; const lowY = s[ri].y - g.lift;
  claude.place(off(g, claude, -1, 0)); codex.place(off(g, codex, -1, 1)); rizm.place(off(g, rizm, -1, 2));
  // Clawd runs up to just before the riser
  const xa = Math.min(claude.safe(ri)[1], r - claude.half * 1.15);
  claude.at(0).runTo(xa, { stop: false });
  // too-short jump: rises, meets the wall below the step top, bounces back and lands hard, tilted
  const t0 = claude.t; const hitY = lowY - Math.max(claude.h * 0.25, (s[ri].y - s[ri + 1].y) * 0.4); const wallX = r - claude.half * 0.98;
  // pivot on the back feet for the fall, so the tilted body rests on the step instead of sinking through it
  tl.set(claude.face, { transformOrigin: '18.75% 100%' }, t0)
    .set(claude.el, { attr: { 'data-s': 'air' } }, t0)
    .to(claude.sq, { scaleX: 1.1, scaleY: 0.86, duration: 0.07, ease: 'power1.in' }, t0 - 0.07)
    .to(claude.sq, { scaleX: 0.94, scaleY: 1.08, duration: 0.1, ease: 'power2.out' }, t0)
    .to(claude.el, { x: wallX, duration: 0.16, ease: 'power1.out' }, t0)
    .to(claude.el, { y: hitY, duration: 0.16, ease: 'power1.out' }, t0)
    // bonk: flattened against the wall
    .to(claude.sq, { scaleX: 0.78, scaleY: 1.12, duration: 0.05, ease: 'power2.out' }, t0 + 0.16)
    .to(claude.sq, { scaleX: 1, scaleY: 1, duration: 0.2, ease: 'power2.out' }, t0 + 0.21);
  k.burst(t0 + 0.16, r - g.rem * 0.1, hitY - claude.h * 0.55, 0.7);
  const back = claude.spot(ri, 0.9);
  tl.to(claude.el, { x: back, duration: 0.42, ease: 'power1.out' }, t0 + 0.17)
    .to(claude.el, { y: hitY - claude.h * 0.2, duration: 0.12, ease: 'power1.out' }, t0 + 0.17)
    .to(claude.el, { y: lowY, duration: 0.3, ease: 'power1.in' }, t0 + 0.29)
    .to(claude.face, { rotation: -16, duration: 0.42, ease: 'power1.out' }, t0 + 0.17)
    .to(claude.sq, { scaleX: 1.2, scaleY: 0.76, duration: 0.07, ease: 'power2.out' }, t0 + 0.59)
    .to(claude.sq, { scaleX: 1, scaleY: 1, duration: 0.3, ease: 'back.out(2)' }, t0 + 0.66)
    .set(claude.el, { attr: { 'data-s': 'dazed' } }, t0 + 0.59);
  claude.x = back; claude.y = lowY; claude.t = t0 + 0.59;
  // dizzy stars over Clawd's head
  const dz = t0 + 0.62;
  tl.set(k.dizzy, { x: back, y: lowY - claude.h * 1.15, autoAlpha: 1, rotation: 0, scale: 0.6 }, dz)
    .to(k.dizzy, { scale: 1, duration: 0.2, ease: 'back.out(2)' }, dz)
    .to(k.dizzy, { rotation: 360, duration: 1.2, ease: 'none' }, dz);
  // Codex arrives, jumps onto the high step past Clawd, turns round
  const hi = ri + 1; const cX = codex.spot(hi, 0.82);
  codex.at(0.9).runTo(cX).turn(-1);
  // RIZM arrives behind Clawd, on the step before (there is no room for two on one step on a phone)
  rizm.at(1.25).runTo(rizm.spot(ri - 1, 0.95), { v: rizm.v * 0.95 }).wait(0.1);
  const lift = Math.max(codex.t, rizm.t, dz + 1.0) + 0.15;
  tl.to(k.dizzy, { autoAlpha: 0, scale: 0.6, duration: 0.18, ease: 'power1.in' }, lift - 0.1);
  // Codex leans to reach down, RIZM crouches and pushes; Clawd straightens and is lifted onto the high step
  tl.set(codex.face, { transformOrigin: '50% 100%' }, lift - 0.2) // lean on the feet, not through the step
    .to(codex.face, { rotation: -14, duration: 0.18, ease: 'power2.out' }, lift - 0.2)
    .to(codex.face, { rotation: 0, duration: 0.3, ease: 'back.out(2)' }, lift + 0.05)
    .set(codex.face, { transformOrigin: '50% 55%' }, lift + 0.36)
    .to(claude.face, { rotation: 0, duration: 0.2, ease: 'power2.out' }, lift - 0.15)
    .set(claude.face, { transformOrigin: '50% 55%' }, lift + 0.06);
  rizm.at(lift - 0.2);
  tl.to(rizm.sq, { scaleX: 1.16, scaleY: 0.8, duration: 0.18, ease: 'power1.in' }, lift - 0.2)
    .to(rizm.sq, { scaleX: 0.9, scaleY: 1.14, duration: 0.12, ease: 'power2.out' }, lift - 0.02)
    .to(rizm.sq, { scaleX: 1, scaleY: 1, duration: 0.3, ease: 'back.out(2)' }, lift + 0.1);
  claude.at(lift).jump(claude.spot(hi, 0.45), { h: claude.h * 0.35, antic: 0.12 }).wait(0.15);
  // Codex yanks and hops back one step to make room (still facing Clawd)
  if (hi + 1 < s.length) codex.at(lift + 0.02).jump(codex.spot(hi + 1, 0.3), { h: codex.h * 0.28 }).wait(0.1);
  // high five: Clawd and Codex hop towards each other, a spark at the top
  const hf = Math.max(claude.t, codex.t) + 0.05;
  claude.at(hf).hop(claude.h * 0.5); codex.at(hf).hop(codex.h * 0.42);
  const hfPeak = hf + Math.sqrt((2 * claude.h * 0.5) / claude.grav);
  k.burst(hfPeak, (claude.x + codex.x) / 2, Math.min(claude.y - claude.h * 1.45, codex.y - codex.h * 1.3), 1);
  rizm.at(hf + 0.05).hop(rizm.h * 0.4);
  // everyone off to the right: Codex first, then Clawd, then RIZM climbs and follows
  const go = Math.max(claude.t, codex.t, rizm.t) + 0.25;
  codex.at(go).turn(1).runTo(off(g, codex, 1, 0));
  claude.at(go + 0.3).runTo(off(g, claude, 1, 0));
  rizm.at(go + 0.45).runTo(off(g, rizm, 1, 1));
  return Math.max(codex.t, claude.t, rizm.t);
}

/** 3. Relay: Codex brings the violet cell, tosses it to Clawd, Clawd runs it to RIZM, RIZM plants it in the seam cell. */
function sceneRelay(k: Kit, g: Geo) {
  const { claude, codex, rizm } = k.A; const s = g.steps; const tl = claude.tl;
  const cell = g.cell ?? { x: (s[Math.floor(s.length / 3)].x0 + s[Math.floor(s.length / 3)].x1) / 2, y: s[Math.floor(s.length / 3)].y + g.rem, s: g.rem * 2 };
  const iR = rizm.idx(cell.x); const iC = Math.min(s.length - 3, iR + Math.max(2, Math.round(s.length * 0.17)));
  const iX = Math.min(s.length - 1, iC + 2);
  // RIZM waits just left of the cell (so it slams the cube forward and down into it); Clawd further right
  const rX = Math.min(rizm.spot(iR, 0.2), cell.x - rizm.half * 0.4);
  claude.place(off(g, claude, -1, 0)); rizm.place(off(g, rizm, -1, 1)); codex.place(off(g, codex, 1, 0), -1);
  claude.at(0).runTo(claude.spot(iC, 0.35)).wait(0.1);
  rizm.at(0.35).runTo(rX).wait(0.1);
  // Codex runs in from the right carrying the cube
  tl.set(k.cube, { autoAlpha: 1, rotation: 0, scale: 1 }, 0);
  codex.at(0.1).runTo(codex.spot(iX, 0.5));
  // toss 1: Codex -> Clawd
  const t1 = Math.max(codex.t, claude.t) + 0.15;
  k.hold(codex, 0, t1);
  tl.to(codex.sq, { scaleX: 1.12, scaleY: 0.86, duration: 0.1, ease: 'power1.in' }, t1 - 0.1)
    .to(codex.sq, { scaleX: 1, scaleY: 1, duration: 0.3, ease: 'back.out(2)' }, t1);
  const d1 = 0.55; const p1 = k.headAt(codex); const q1 = k.headAt(claude);
  k.toss(t1, p1, q1, d1);
  tl.to(claude.sq, { scaleX: 1.12, scaleY: 0.85, duration: 0.07, ease: 'power2.out' }, t1 + d1)
    .to(claude.sq, { scaleX: 1, scaleY: 1, duration: 0.25, ease: 'back.out(2)' }, t1 + d1 + 0.07);
  codex.at(t1 + 0.15).hop(codex.h * 0.35);
  // Clawd turns and runs the cube left to RIZM
  const t2 = t1 + d1 + 0.12;
  claude.at(t2).turn(-1).runTo(claude.spot(iR + 1, 0.55));
  const t3 = claude.t + 0.08;
  k.hold(claude, t1 + d1, t3);
  rizm.at(Math.max(rizm.t, t3 - 0.5)).turn(1);
  // toss 2: Clawd -> RIZM (short, low)
  tl.to(claude.sq, { scaleX: 1.12, scaleY: 0.86, duration: 0.08, ease: 'power1.in' }, t3 - 0.08)
    .to(claude.sq, { scaleX: 1, scaleY: 1, duration: 0.3, ease: 'back.out(2)' }, t3);
  const d2 = 0.45; k.toss(t3, k.headAt(claude), k.headAt(rizm), d2, g.rem * 0.9);
  tl.to(rizm.sq, { scaleX: 1.12, scaleY: 0.85, duration: 0.07, ease: 'power2.out' }, t3 + d2)
    .to(rizm.sq, { scaleX: 1, scaleY: 1, duration: 0.25, ease: 'back.out(2)' }, t3 + d2 + 0.07);
  // RIZM hops with it and slams it down through the line into the seam cell
  const t4 = t3 + d2 + 0.3;
  rizm.at(t4).hop(rizm.h * 0.75);
  const tp = t4 + Math.sqrt((2 * rizm.h * 0.75) / rizm.grav); // RIZM's peak
  k.hold(rizm, t3 + d2, tp);
  const slam = 0.32; const from = k.headAt(rizm); from.y -= rizm.h * 0.75;
  tl.fromTo(k.cube, { x: from.x, y: from.y }, { x: cell.x, duration: slam, ease: 'power1.in', immediateRender: false }, tp)
    .fromTo(k.cube, { y: from.y }, { y: cell.y, duration: slam, ease: 'power2.in', immediateRender: false }, tp)
    .to(k.cube, { rotation: 0, scale: cell.s / k.cs, duration: slam, ease: 'power1.inOut' }, tp)
    .set(k.cube, { autoAlpha: 0 }, tp + slam);
  const cellEl = rizm.el.closest('.rz')?.querySelector<HTMLElement>(g.mobile ? '.s3m-seam-cell' : '.s3-seam-cell');
  if (cellEl) {
    tl.fromTo(cellEl, { scale: 1 }, { scale: 1.45, duration: 0.1, ease: 'power2.out', immediateRender: false }, tp + slam)
      .to(cellEl, { scale: 1, duration: 0.45, ease: 'elastic.out(1, 0.45)' }, tp + slam + 0.1)
      .set(cellEl, { clearProps: 'transform' }, tp + slam + 0.56);
  }
  k.burst(tp + slam, cell.x, cell.y, 1.1);
  // cheer, then everybody leaves right (Codex first)
  const ch = tp + slam + 0.15;
  claude.at(ch).turn(1).hop(claude.h * 0.4); codex.at(ch + 0.08).hop(codex.h * 0.4); rizm.at(Math.max(rizm.t, ch + 0.15)).hop(rizm.h * 0.4);
  const go = Math.max(claude.t, codex.t, rizm.t) + 0.3;
  codex.at(go).turn(1).runTo(off(g, codex, 1, 0), { v: codex.v * 1.2 });
  claude.at(go + 0.15).runTo(off(g, claude, 1, 1), { v: claude.v * 1.2 });
  rizm.at(go + 0.3).runTo(off(g, rizm, 1, 2), { v: rizm.v * 1.2 });
  return Math.max(codex.t, claude.t, rizm.t);
}

const BUILD = [sceneRace, sceneTrip, sceneRelay];

/** Reduced motion: the three stand on three steps near the right end, facing each other a little. */
function stand(layer: HTMLElement, g: Geo) {
  const tl = gsap.timeline({ paused: true });
  const k = sceneKit(layer, g, tl); const n = g.steps.length; const i = Math.max(0, n - (g.mobile ? 4 : 6));
  k.A.claude.place(k.A.claude.spot(i, 0.5)); k.A.codex.place(k.A.codex.spot(i + 1, 0.5), -1); k.A.rizm.place(k.A.rizm.spot(i + 2, 0.5), -1);
  tl.progress(1);
  return tl;
}

/* ------------------------------------------------------------------ mount */

export function mountMascots(layer: HTMLElement, sec: HTMLElement, host: HTMLElement): () => void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('no-motion');
  const forced = Number(new URLSearchParams(location.search).get('mascot')) || 0;
  let g: Geo | null = null; let tl: gsap.core.Timeline | null = null;
  let inView = false; let forcedOnce = 0; let lastStart = -Infinity; let lastScene = -1; let key = '';
  const actors = () => Array.from(layer.querySelectorAll<HTMLElement>('.mz-a'));
  const hideAll = () => { gsap.set(actors(), { autoAlpha: 0 }); gsap.set(layer.querySelectorAll('.mz-cube, .mz-spark, .mz-dizzy'), { autoAlpha: 0 }); };

  const layout = () => {
    const ng = readGeo(sec, host);
    if (!ng) { layer.style.display = 'none'; return; }
    layer.style.display = '';
    Object.assign(layer.style, { left: `${ng.box.l}px`, top: `${ng.box.t}px`, width: `${ng.W}px`, height: `${ng.H}px` });
    const k = `${Math.round(ng.W)}x${Math.round(ng.H)}`;
    if (k === key && g) return; // only moved: positions inside the layer are still right
    key = k; g = ng;
    if (tl) { tl.kill(); tl = null; }
    if (reduce) { stand(layer, g); return; }
    hideAll();
    if (inView) start(true);
  };

  const start = (force = false) => {
    if (!g || reduce) return;
    const now = performance.now();
    if (tl && tl.isActive()) return;
    if (!force && now - lastStart < REPLAY_MS) return;
    const pick = forcedOnce || forced; forcedOnce = 0;
    let n = pick ? pick - 1 : Math.floor(Math.random() * SCENES);
    if (!pick && n === lastScene) n = (n + 1 + Math.floor(Math.random() * (SCENES - 1))) % SCENES;
    lastScene = n; lastStart = now;
    tl?.kill(); hideAll();
    const t = gsap.timeline({ paused: true, onComplete: () => { hideAll(); actors().forEach((a) => a.setAttribute('data-s', 'off')); } });
    const kit = sceneKit(layer, g, t);
    BUILD[n](kit, g);
    tl = t; layer.dataset.scene = String(n + 1);
    t.play(0);
  };

  const io = new IntersectionObserver((es) => {
    const e = es[es.length - 1]; inView = e.isIntersecting;
    layer.classList.toggle('is-paused', !inView);
    if (!inView) { tl?.pause(); return; }
    if (tl && tl.progress() > 0 && tl.progress() < 1) { tl.resume(); return; }
    start();
  }, { rootMargin: '0px 0px -12% 0px' });

  layout();
  const watch = () => { io.disconnect(); sec.querySelectorAll('.s3-seam').forEach((s) => io.observe(s)); };
  watch();
  const ro = new ResizeObserver(() => layout());
  ro.observe(host); ro.observe(sec);
  const onScale = () => layout();
  window.addEventListener('rz:scale', onScale);
  window.addEventListener('resize', onScale);
  document.fonts?.ready.then(() => layout());
  // test hook: window.__rzMascots.play(n) restarts with scene n; .tl() returns the running timeline (for frame checks)
  (window as unknown as { __rzMascots?: object }).__rzMascots = {
    play: (n: number) => { if (!g || reduce || !BUILD[n - 1]) return 0; tl?.kill(); tl = null; lastStart = -Infinity; forcedOnce = n; start(true); return tl ? (tl as gsap.core.Timeline).duration() : 0; },
    tl: () => tl,
  };
  return () => {
    io.disconnect(); ro.disconnect(); window.removeEventListener('rz:scale', onScale); window.removeEventListener('resize', onScale);
    tl?.kill(); delete (window as unknown as { __rzMascots?: object }).__rzMascots;
  };
}
