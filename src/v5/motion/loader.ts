// The RIZM cube intro (first visit per session), driving the ONE live three.js cube (cube3d.ts). Every move is one
// continuous ease (Nick: no pops, no snaps):
//   1. the 26 glass cubicles fly in from depth and lock into the RIZM cube while it turns,
//   2. the violet cubicle drops into its corner (bottom left, front),
//   3. the cube turns to face the visitor and its front layer becomes the solid flat RIZM mark; the wordmark writes in,
//   4. exit: the mark turns back to glass, turns to the hero angle and flies onto the hero, where the same cube stays
//      live. Skip with a click or any key. Under reduced motion it is never shown.
// three.js loads in parallel with the loader's first beat; if WebGL is unavailable the loader just fades and the hero
// keeps its still cube art.
import { gsap } from 'gsap';
import type { RizmCube } from './cube3d';

const html = document.documentElement;
const $$ = (sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<HTMLElement>(sel));
const HERO_EULER = { x: 0.45, y: -0.65, z: 0.15 }; // same as cube3d.ts (kept here so three.js stays out of this chunk)

let cubeP: Promise<RizmCube | null> | null = null;
/** Loads three.js + builds the cube once. Resolves null when WebGL is not available. */
export function loadCube(): Promise<RizmCube | null> {
  return cubeP ?? (cubeP = import('./cube3d').then((m) => m.getCube()).catch(() => null));
}

/** Plain visit (no intro): the live cube fades in over the hero's still art once three.js is ready. */
export function heroCubeOnly() {
  const go = () => loadCube().then((c) => c?.enterHero(true));
  if ('requestIdleCallback' in window) (window as any).requestIdleCallback(go, { timeout: 1200 }); else setTimeout(go, 300);
}

export function runCubeLoader(onHandoff: () => void, onLift: () => void, animate: boolean) {
  const ld = document.querySelector<HTMLElement>('[data-loader]');
  if (!ld || !html.classList.contains('intro') || !animate) {
    if (ld) ld.style.display = 'none';
    html.classList.remove('intro');
    onHandoff();
    heroCubeOnly();
    return;
  }
  const word = $$('.ld-word .ch', ld);
  const dot = ld.querySelector('.ld-word .dot');
  const bar = ld.querySelector<HTMLElement>('.ld-bar i');
  const pc = ld.querySelector<HTMLElement>('.ld-pc');
  const t0 = performance.now();
  const MIN = 3300, MAX = 7000;
  window.__rzLenis?.stop();

  gsap.to(ld.querySelector('.ld-glow'), { autoAlpha: 1, duration: 1.4, ease: 'power2.inOut' });
  // Progress: real load progress is unknown in a SPA, so it moves toward 90 while the page loads, then to 100.
  const prog = { v: 0 };
  const paint = () => { if (bar) bar.style.transform = `scaleX(${prog.v / 100})`; if (pc) pc.textContent = String(Math.round(prog.v)).padStart(3, '0'); };
  const fill = gsap.to(prog, { v: 90, duration: 2.8, ease: 'power2.out', onUpdate: paint });

  let cube: RizmCube | null = null;
  let build: gsap.core.Timeline | null = null;
  let tBuild = 0;
  let lifted = false;

  const startBuild = (c: RizmCube) => {
    cube = c; tBuild = performance.now();
    c.startLoader();
    // Start: seen from above at an angle; every cubicle far away in depth, scattered and turned, invisible.
    Object.assign(c.rot, { x: -0.5, y: -0.75, z: 0 });
    c.solid.v = 0;
    const order = c.cubies.filter((k) => !k.violet).sort((a, b) => (b.home.z - a.home.z) || (b.home.y - a.home.y) || (a.home.x - b.home.x));
    order.forEach((k, i) => {
      const ang = (i / order.length) * Math.PI * 2 + 0.6;
      Object.assign(k.asm, { x: Math.cos(ang) * 9, y: Math.sin(ang) * 5.5, z: -26 - (i % 5) * 3, rx: 2.6 - (i % 7) * 0.7, ry: -2 + (i % 5) * 0.9, rz: 0, a: 0 });
    });
    Object.assign(c.violet.asm, { x: 0, y: 5, z: 0, rx: 0, ry: Math.PI, rz: 0, a: 0 });

    build = gsap.timeline();
    order.forEach((k, i) => {
      build!.to(k.asm, { x: 0, y: 0, z: 0, rx: 0, ry: 0, a: 1, duration: 1.15, ease: 'power3.inOut' }, 0.1 + i * 0.045);
    });
    build.to(c.rot, { x: -0.42, y: 0.7, duration: 2.0, ease: 'power2.inOut' }, 0.1);
    build.to(c.violet.asm, { y: 0, ry: 0, a: 1, duration: 0.85, ease: 'power3.inOut' }, 1.35);
    // Turn to face the visitor: the front layer becomes the flat RIZM mark.
    build.to(c.rot, { x: 0, y: 0, z: 0, duration: 1.0, ease: 'power3.inOut' }, 2.05);
    build.to(c.solid, { v: 1, duration: 0.6, ease: 'power2.inOut' }, 2.55);
    build.fromTo(word, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.07 }, 2.35);
    if (dot) build.to(dot, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, 2.7);
  };

  const lift = () => {
    if (lifted) return; lifted = true;
    fill.kill();
    onLift(); // the loader still covers the page: the hero takes its start states now, unseen
    const finish = () => {
      html.classList.remove('intro'); ld.style.display = 'none';
      try { sessionStorage.setItem('rz-intro', '1'); } catch (e) { /* storage blocked: the intro may play again */ }
      window.__rzLenis?.start();
    };
    const out = gsap.timeline({ onComplete: () => { cube?.enterHero(false); finish(); } });
    out.to(prog, { v: 100, duration: 0.35, ease: 'power2.out', onUpdate: paint }, 0);
    out.to([ld.querySelector('.ld-word'), ld.querySelector('.ld-meta'), ld.querySelector('.ld-skip')], { autoAlpha: 0, y: 12, duration: 0.4, ease: 'power2.in' }, 0.1);
    out.to([ld.querySelector('.ld-grid'), ld.querySelector('.ld-glow')], { autoAlpha: 0, duration: 0.6, ease: 'power1.out' }, 0.4);
    out.to(ld, { backgroundColor: html.getAttribute('data-theme') === 'dark' ? 'rgba(11,16,38,0)' : 'rgba(245,243,238,0)', duration: 0.8, ease: 'power2.inOut' }, 0.7);
    out.add(onHandoff, 0.75);
    if (cube) {
      // Skipped mid-build: the cubicles finish their flight quickly as part of the exit instead of jumping.
      if (build && build.progress() < 1) build.timeScale(Math.max(1, (build.duration() - build.time()) / 0.6));
      html.classList.add('c3d'); // the hero's still art hides under the loader; the live cube takes its place
      // The mark turns back into glass, turns to the hero angle and flies onto the hero cube's box: one continuous move.
      out.to(cube.solid, { v: 0, duration: 0.55, ease: 'power2.inOut' }, 0.2);
      out.to(cube.rot, { x: HERO_EULER.x, y: HERO_EULER.y, z: HERO_EULER.z, duration: 1.35, ease: 'power2.inOut' }, 0.45);
      out.to(cube.place, { p: 1, duration: 1.35, ease: 'power3.inOut' }, 0.45);
    } else {
      out.to({}, { duration: 1.3 }, 0.3); // no WebGL: the hero keeps its still cube art
    }
  };

  loadCube().then((c) => {
    if (lifted) { c?.enterHero(true); return; }
    if (c) startBuild(c);
  });
  // Lift once the page has loaded and the build has had its full time (MIN from the first cubicle); never after MAX.
  const ready = () => {
    const tick = () => {
      const since = performance.now() - (cube ? tBuild : t0);
      if (cube && since >= MIN) lift(); else gsap.delayedCall(Math.max(0.05, (MIN - since) / 1000), tick);
    };
    tick();
  };
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready, { once: true });
  gsap.delayedCall(MAX / 1000, lift);
  const skip = () => lift();
  ld.addEventListener('pointerdown', skip, { once: true });
  window.addEventListener('keydown', skip, { once: true });
}
