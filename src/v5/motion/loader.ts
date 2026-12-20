// The RIZM cube intro (first visit per session). Pure CSS 3D + GSAP: crisp in light and dark, no video weight.
// Story, one beat at a time, every move one continuous ease (Nick: no pops, no snaps):
//   1. six cubicles fly in from depth and lock into a 2x2x2 cube with its bottom left corner missing,
//   2. the violet cell drops into the gap (the RIZM cell),
//   3. the cube turns to face the visitor and becomes the flat RIZM mark, the wordmark writes in beside the counter,
//   4. exit: the mark turns back into a cube and the camera flies into the violet cell, which floods the screen and
//      opens on the hero. Skip with a click or any key. Under reduced motion it is never shown.
import { gsap } from 'gsap';

const html = document.documentElement;
const $$ = (sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<HTMLElement>(sel));

/** Six faces of one cubicle, lit from the top left: front = the flat mark colour, top lighter, right darker. */
function cubicle(size: number, kind: 'ink' | 'cell'): HTMLElement {
  const c = document.createElement('div');
  c.className = 'ld-c' + (kind === 'cell' ? ' is-cell' : '');
  c.style.width = c.style.height = `${size}rem`;
  c.style.marginLeft = c.style.marginTop = `${-size / 2}rem`;
  const h = size / 2;
  const faces: [string, string][] = [
    ['front', `translateZ(${h}rem)`],
    ['back', `rotateY(180deg) translateZ(${h}rem)`],
    ['right', `rotateY(90deg) translateZ(${h}rem)`],
    ['left', `rotateY(-90deg) translateZ(${h}rem)`],
    ['top', `rotateX(90deg) translateZ(${h}rem)`],
    ['bottom', `rotateX(-90deg) translateZ(${h}rem)`],
  ];
  faces.forEach(([n, tf]) => {
    const f = document.createElement('div');
    f.className = `ld-f ld-${n}`;
    f.style.transform = tf;
    f.innerHTML = '<i class="ld-g"></i><i class="ld-s"></i>';
    c.appendChild(f);
  });
  return c;
}

function styleFaces(root: HTMLElement) {
  const dark = html.getAttribute('data-theme') === 'dark';
  const ink = dark ? '#f5f3ee' : '#0b1026';
  const line = dark ? 'rgba(11,16,38,.16)' : 'rgba(245,243,238,.10)';
  const shade: Record<string, string> = dark
    ? { front: ink, back: '#cfcabe', right: '#b9b5c9', left: '#e4e0d6', top: '#ffffff', bottom: '#a9a6ba' }
    : { front: ink, back: '#141b42', right: '#070b1c', left: '#1b2350', top: '#2a3366', bottom: '#05081a' };
  $$('.ld-c:not(.is-cell) .ld-f', root).forEach((f) => {
    const n = f.className.replace(/.*ld-(\w+)$/, '$1');
    const sol = f.querySelector<HTMLElement>('.ld-s')!;
    sol.style.background = shade[n] ?? ink;
    sol.style.boxShadow = `inset 0 0 0 1px ${line}`;
  });
  const cellShade: Record<string, string> = { front: '#8b5cf6', back: '#6d45d6', right: '#5b37c2', left: '#9d76f8', top: '#b79bff', bottom: '#4a2aa6' };
  $$('.ld-c.is-cell .ld-f', root).forEach((f) => {
    const n = f.className.replace(/.*ld-(\w+)$/, '$1');
    const sol = f.querySelector<HTMLElement>('.ld-s')!;
    sol.style.background = cellShade[n];
    sol.style.boxShadow = 'inset 0 0 0 1px rgba(255,255,255,.18)';
    const g = f.querySelector<HTMLElement>('.ld-g')!;
    g.style.background = 'linear-gradient(135deg, rgba(183,155,255,.85), rgba(139,92,246,.75))';
  });
}

export function runCubeLoader(onHandoff: () => void, onLift: () => void, animate: boolean) {
  const ld = document.querySelector<HTMLElement>('[data-loader]');
  if (!ld || !html.classList.contains('intro') || !animate) {
    if (ld) ld.style.display = 'none';
    html.classList.remove('intro');
    onHandoff();
    return;
  }
  const S = window.matchMedia('(min-width: 1100px)').matches ? 24 : 20; // whole cube, rem
  const c = S / 2;
  const v = S / 3;
  const stage = ld.querySelector<HTMLElement>('.ld-stage')!;
  // Cubicle centres (x right, y down, z toward the viewer). The front and back bottom-left cubicles are missing, so the
  // front view reads exactly as the RIZM mark's L; the violet cell sits in the outer corner with the mark's clearance.
  const slots: [number, number, number][] = [
    [-c / 2, -c / 2, c / 2], [c / 2, -c / 2, c / 2], [c / 2, c / 2, c / 2],
    [-c / 2, -c / 2, -c / 2], [c / 2, -c / 2, -c / 2], [c / 2, c / 2, -c / 2],
  ];
  const cubes = slots.map(() => stage.appendChild(cubicle(c, 'ink')));
  const cell = stage.appendChild(cubicle(v, 'cell'));
  const cellAt: [number, number, number] = [-S / 2 + v / 2, S / 2 - v / 2, S / 2 - v / 2];
  styleFaces(ld);
  const rem = parseFloat(getComputedStyle(html).fontSize) || 10;
  const px = (r: number) => r * rem;

  const word = $$('.ld-word .ch', ld);
  const dot = ld.querySelector('.ld-word .dot');
  const bar = ld.querySelector<HTMLElement>('.ld-bar i');
  const pc = ld.querySelector<HTMLElement>('.ld-pc');
  const t0 = performance.now();
  const MIN = 3300, MAX = 6000;
  window.__rzLenis?.stop();

  // Start: the stage seen from above-front at an angle; cubicles far away, scattered and turned.
  gsap.set(stage, { rotationX: -24, rotationY: -38 });
  cubes.forEach((cb, i) => {
    const [x, y, z] = slots[i];
    const ang = (i / cubes.length) * Math.PI * 2 + 0.6;
    gsap.set(cb, { x: px(x + Math.cos(ang) * 60), y: px(y + Math.sin(ang) * 34), z: px(z - 140), rotationX: 160 - i * 40, rotationY: -120 + i * 55, autoAlpha: 0 });
  });
  gsap.set(cell, { x: px(cellAt[0]), y: px(cellAt[1] - 60), z: px(cellAt[2]), rotationY: 180, autoAlpha: 0 });

  const build = gsap.timeline();
  build.to(ld.querySelector('.ld-glow'), { autoAlpha: 1, duration: 1.4, ease: 'power2.inOut' }, 0);
  cubes.forEach((cb, i) => {
    const [x, y, z] = slots[i];
    build.to(cb, { x: px(x), y: px(y), z: px(z), rotationX: 0, rotationY: 0, autoAlpha: 1, duration: 1.15, ease: 'power3.inOut' }, 0.15 + i * 0.11);
  });
  build.to(stage, { rotationY: 38, duration: 1.8, ease: 'power2.inOut' }, 0.15);
  build.to(cell, { y: px(cellAt[1]), rotationY: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.inOut' }, 1.35);
  // Turn to face the visitor: the cube becomes the flat mark.
  gsap.set(stage, { '--solid': 0 });
  build.to(stage, { rotationX: 0, rotationY: 0, duration: 1.0, ease: 'power3.inOut' }, 1.95);
  build.to(stage, { '--solid': 1, duration: 0.8, ease: 'power2.inOut' }, 2.05);
  build.to(word, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.07 }, 2.2);
  build.fromTo(word, { y: 14 }, { y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.07, immediateRender: false }, 2.2);
  if (dot) build.to(dot, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, 2.55);
  // Progress: real load progress is unknown in a SPA, so it moves toward 90 while the page loads, then to 100.
  const prog = { v: 0 };
  const paint = () => { if (bar) bar.style.transform = `scaleX(${prog.v / 100})`; if (pc) pc.textContent = String(Math.round(prog.v)).padStart(3, '0'); };
  const fill = gsap.to(prog, { v: 90, duration: 2.6, ease: 'power2.out', onUpdate: paint });

  let lifted = false;
  const lift = () => {
    if (lifted) return; lifted = true;
    fill.kill(); build.progress(1);
    onLift(); // the loader still covers the page: the hero takes its start states now, unseen
    const out = gsap.timeline({ onComplete: () => {
      html.classList.remove('intro'); ld.style.display = 'none';
      try { sessionStorage.setItem('rz-intro', '1'); } catch (e) { /* storage blocked: the intro may play again */ }
      window.__rzLenis?.start();
    } });
    out.to(prog, { v: 100, duration: 0.35, ease: 'power2.out', onUpdate: paint }, 0);
    out.to([ld.querySelector('.ld-word'), ld.querySelector('.ld-meta'), ld.querySelector('.ld-skip')], { autoAlpha: 0, y: 12, duration: 0.4, ease: 'power2.in' }, 0.1);
    // The mark turns back into a glass cube and flies into the hero, landing on the hero's cube art (same violet cell,
    // bottom-left front), while the field fades away under it. One continuous move, no cut.
    const target = document.querySelector<HTMLElement>(window.matchMedia('(min-width: 1100px)').matches ? '.s1-cube' : '.s1m-cube');
    const scene = ld.querySelector<HTMLElement>('.ld-scene')!;
    const o = scene.getBoundingClientRect();
    let dx = 0, dy = 0, k = 1;
    if (target) {
      const r = target.getBoundingClientRect();
      dx = r.left + r.width * 0.5 - o.left; dy = r.top + r.height * 0.47 - o.top;
      k = (r.width * 0.6) / (px(S) * 1.45);
    }
    out.to(stage, { rotationX: -20, rotationY: -34, '--solid': 0, duration: 0.8, ease: 'power2.inOut' }, 0.1);
    out.to(scene, { x: dx, y: dy, scale: k, duration: 1.3, ease: 'power3.inOut' }, 0.3);
    out.to([ld.querySelector('.ld-grid'), ld.querySelector('.ld-glow')], { autoAlpha: 0, duration: 0.6, ease: 'power1.out' }, 0.4);
    out.to(ld, { backgroundColor: html.getAttribute('data-theme') === 'dark' ? 'rgba(11,16,38,0)' : 'rgba(245,243,238,0)', duration: 0.8, ease: 'power2.inOut' }, 0.7);
    out.to([...cubes, cell], { autoAlpha: 0, duration: 0.45, ease: 'power1.inOut', stagger: 0.03 }, 1.25);
    out.add(onHandoff, 0.75);
  };
  const ready = () => { const wait = Math.max(0, MIN - (performance.now() - t0)); gsap.delayedCall(wait / 1000, lift); };
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready, { once: true });
  gsap.delayedCall(MAX / 1000, lift);
  const skip = () => lift();
  ld.addEventListener('pointerdown', skip, { once: true });
  window.addEventListener('keydown', skip, { once: true });
}
