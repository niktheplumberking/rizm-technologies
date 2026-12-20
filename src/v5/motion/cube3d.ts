// The ONE RIZM cube: the real three.js glass cube from the old site (src/components/Rizm3DCube.tsx: 26 glass cubicles,
// hollow centre, one violet corner, click the violet cubicle = push + spin), rebuilt so a single cube lives through the
// whole first visit: it assembles in the intro loader, turns into the flat RIZM mark, turns back to glass and flies onto
// the hero, where it stays live (idle axis spin, hover frost, pointer tilt, violet push with a 720 degree spin).
//
// One fixed, transparent, full-viewport canvas (pointer-events none). The cube is drawn at the z = 0 plane, where one
// screen pixel = `wpp` world units, so any screen box (the loader centre, the hero's .s1-cube box, read every frame so it
// follows scroll and parallax) maps to an exact world position and scale. That is what makes the hand-off 1:1: there is
// no second cube to swap to, the same meshes just change target.
import * as THREE from 'three';
import { gsap } from 'gsap';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const html = document.documentElement;
const DESK = () => window.matchMedia('(min-width: 1100px)').matches;
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

const CUBIE = 0.88, GAP = 0.96, EDGE = 2 * GAP + CUBIE; // whole cube edge in local units
const VIOLET = { x: -1, y: -1, z: 1 };                 // bottom-left, front (the RIZM cell, as in the hero art)
export const HERO_EULER = { x: 0.45, y: -0.65, z: 0.15 }; // the old site's resting angle: front, right and top faces

// Glass look (matched to the approved cube art): clear face centres, bright fresnel rims, glowing bevelled edges and the
// violet cubicle's light bleeding into its neighbours. Values per theme.
type Theme = { tint: string; rim: string; edge: string; a: number; fresA: number; edgeA: number; back: number;
  hover: string; hoverA: number; vio: number; solid: string; glow: number; glowAdd: boolean; vTint: string; vRim: string; vA: number };
const THEMES: Record<'light' | 'dark', Theme> = {
  light: { tint: '#e9e7f2', rim: '#ffffff', edge: '#ffffff', a: 0.3, fresA: 0.34, edgeA: 0.7, back: 0.45,
    hover: '#ffffff', hoverA: 0.35, vio: 0.8, solid: '#0b1026', glow: 0.75, glowAdd: false, vTint: '#6a3cf2', vRim: '#a98bff', vA: 0.94 },
  dark: { tint: '#080b24', rim: '#6d5bc9', edge: '#cdbfff', a: 0.3, fresA: 0.32, edgeA: 0.75, back: 0.45,
    hover: '#d9ceff', hoverA: 0.3, vio: 1.1, solid: '#f5f3ee', glow: 1, glowAdd: true, vTint: '#7c4dff', vRim: '#c9b6ff', vA: 0.95 },
};

const VERT = /* glsl */ `
varying vec3 vN; varying vec3 vV; varying vec3 vL; varying vec3 vP;
void main() {
  vL = position;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vP = mv.xyz; vV = -mv.xyz; vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}`;
const FRAG = /* glsl */ `
uniform vec3 uTint, uRim, uEdge, uVioCol, uVio, uLight;
uniform float uA, uFresA, uEdgeA, uBack, uHalf, uVioK, uVioR, uFade;
varying vec3 vN; varying vec3 vV; varying vec3 vL; varying vec3 vP;
void main() {
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  float fres = pow(1.0 - clamp(abs(dot(n, normalize(vV))), 0.0, 1.0), 2.2);
  vec3 q = abs(vL) / uHalf;
  float mx = max(q.x, max(q.y, q.z)), mn = min(q.x, min(q.y, q.z)), mid = q.x + q.y + q.z - mx - mn;
  float edge = smoothstep(0.87, 0.985, mid);
  float lit = clamp(dot(n, normalize(uLight)) * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = mix(uTint, uRim, fres) * mix(0.72, 1.16, lit);
  float d = length(vP - uVio) / uVioR;
  float vb = uVioK * exp(-d * d * 0.55);
  col = mix(col, uVioCol, clamp(vb, 0.0, 0.8));
  col = mix(col, uEdge, edge);
  float alpha = uA + fres * uFresA + edge * uEdgeA + vb * 0.22;
  if (!gl_FrontFacing) alpha *= uBack;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0) * uFade);
  #include <colorspace_fragment>
}`;
type GlassU = { uTint: { value: THREE.Color }; uRim: { value: THREE.Color }; uEdge: { value: THREE.Color }; uVioCol: { value: THREE.Color };
  uVio: { value: THREE.Vector3 }; uLight: { value: THREE.Vector3 }; uA: { value: number }; uFresA: { value: number }; uEdgeA: { value: number };
  uBack: { value: number }; uHalf: { value: number }; uVioK: { value: number }; uVioR: { value: number }; uFade: { value: number } };

export type Cubie = { mesh: THREE.Mesh; mat: THREE.ShaderMaterial; u: GlassU; home: THREE.Vector3;
  front: boolean; violet: boolean; hover: number; flat: THREE.MeshBasicMaterial | null; asm: { x: number; y: number; z: number; rx: number; ry: number; rz: number; a: number } };

export type RizmCube = {
  canvas: HTMLCanvasElement;
  cubies: Cubie[];
  violet: Cubie;
  /** Euler the loader tweens (radians). In hero mode the live orientation is a quaternion that starts from it. */
  rot: { x: number; y: number; z: number };
  /** 0 = loader pose (screen centre), 1 = hero pose (the .s1-cube box). */
  place: { p: number };
  /** 0 = glass, 1 = the front layer is the solid flat RIZM mark. */
  solid: { v: number };
  loaderEdge: number; // px, the cube edge in the loader (front view = the mark's width)
  startLoader: () => void;
  enterHero: (fadeIn: boolean) => void;
};

let inst: RizmCube | null = null;
export function getCube(): RizmCube { return inst ?? (inst = create()); }

function create(): RizmCube {
  const canvas = document.createElement('canvas');
  canvas.className = 'rz-c3d';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const mobile = !DESK();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', premultipliedAlpha: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const FOV = 24, D = 22;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 400);
  camera.position.set(0, 0, D); camera.lookAt(0, 0, 0);
  // W x H = the reference frame (the viewport when the canvas was sized); CH = the canvas's own height. In the loader the
  // canvas is fixed and CH = H. In the hero it is "docked": moved into the hero section and scrolled by the browser itself,
  // so the cube can't lag or jitter behind native (iOS) scrolling and sits under the copy and buttons. A view offset keeps
  // the docked projection identical to the fixed one, so docking is invisible. Mobile URL-bar height changes are ignored.
  let W = 0, H = 0, CH = 0, wpp = 0, docked = false, rW = 0;
  const dockHost = () => document.querySelector<HTMLElement>('#top');
  const resize = () => {
    const host = docked ? dockHost() : null;
    W = host ? host.clientWidth : window.innerWidth; rW = window.innerWidth;
    H = window.innerHeight;
    if (host) {
      const band = host.querySelector<HTMLElement>('.s1-band');
      CH = Math.max(1, Math.round(band ? band.offsetTop : host.offsetHeight));
      canvas.style.height = CH + 'px';
    } else { CH = H; canvas.style.height = ''; }
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.75 : 2, Math.sqrt(9e6 / Math.max(1, W * CH)));
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, CH, false);
    camera.aspect = W / H;
    if (CH !== H) camera.setViewOffset(W, H, 0, 0, W, CH); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    wpp = (2 * D * Math.tan(THREE.MathUtils.degToRad(FOV / 2))) / H;
  };
  const dock = () => {
    const host = dockHost();
    if (!host || docked) return;
    docked = true; host.prepend(canvas); canvas.classList.add('is-dock'); resize();
  };
  /** The canvas's top-left on screen (fixed: 0,0). */
  const org = { x: 0, y: 0 };
  const readOrg = () => { if (docked) { const r = canvas.getBoundingClientRect(); org.x = r.left; org.y = r.top; } else { org.x = 0; org.y = 0; } };

  const root = new THREE.Group(); scene.add(root);      // screen placement + scale + tilt
  const body = new THREE.Group(); root.add(body);       // orientation (euler in the loader, quaternion in the hero)
  const geo = new RoundedBoxGeometry(CUBIE, CUBIE, CUBIE, 3, 0.07);
  // soft violet glow around the violet cubicle (as in the cube art)
  const gc = document.createElement('canvas'); gc.width = gc.height = 128;
  const gx = gc.getContext('2d')!; const rg = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
  rg.addColorStop(0, 'rgba(139,92,246,0.9)'); rg.addColorStop(0.35, 'rgba(139,92,246,0.35)'); rg.addColorStop(1, 'rgba(139,92,246,0)');
  gx.fillStyle = rg; gx.fillRect(0, 0, 128, 128);
  const glowMat = new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, toneMapped: false });
  const glow = new THREE.Sprite(glowMat); glow.scale.setScalar(3.2);
  const cubies: Cubie[] = [];
  let violet!: Cubie;
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
    if (!x && !y && !z) continue; // hollow centre, light passes through
    const isV = x === VIOLET.x && y === VIOLET.y && z === VIOLET.z;
    const u: GlassU = { uTint: { value: new THREE.Color() }, uRim: { value: new THREE.Color() }, uEdge: { value: new THREE.Color() },
      uVioCol: { value: new THREE.Color('#8b5cf6') }, uVio: { value: new THREE.Vector3() }, uLight: { value: new THREE.Vector3(0.45, 0.8, 0.4) },
      uA: { value: 0 }, uFresA: { value: 0 }, uEdgeA: { value: 0 }, uBack: { value: 0.5 }, uHalf: { value: CUBIE / 2 },
      uVioK: { value: 0 }, uVioR: { value: 1 }, uFade: { value: 1 } };
    const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
      side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    const home = new THREE.Vector3(x * GAP, y * GAP, z * GAP);
    mesh.position.copy(home);
    body.add(mesh);
    // The flat-mark state is an unlit skin (exact brand colour, no lighting or tone mapping) over the front layer.
    let flat: THREE.MeshBasicMaterial | null = null;
    if (z === 1) {
      flat = new THREE.MeshBasicMaterial({ color: isV ? '#8b5cf6' : '#0b1026', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
      const skin = new THREE.Mesh(geo, flat); skin.scale.setScalar(1.002); skin.renderOrder = 2; mesh.add(skin);
    }
    const c: Cubie = { mesh, mat, u, home, front: z === 1, violet: isV, hover: 0, flat, asm: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, a: 1 } };
    cubies.push(c); if (isV) { violet = c; mesh.add(glow); }
  }

  let theme: Theme = THEMES.light;
  const C = { tint: new THREE.Color(), rim: new THREE.Color(), edge: new THREE.Color(), hover: new THREE.Color(), vTint: new THREE.Color(),
    vRim: new THREE.Color(), solid: new THREE.Color() };
  const applyTheme = () => {
    theme = THEMES[html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'];
    C.tint.set(theme.tint); C.rim.set(theme.rim); C.edge.set(theme.edge); C.hover.set(theme.hover);
    C.vTint.set(theme.vTint); C.vRim.set(theme.vRim); C.solid.set(theme.solid);
    glowMat.blending = theme.glowAdd ? THREE.AdditiveBlending : THREE.NormalBlending; glowMat.needsUpdate = true;
  };

  const rot = { x: HERO_EULER.x, y: HERO_EULER.y, z: HERO_EULER.z };
  const place = { p: 1 };
  const solid = { v: 0 };
  const loaderEdge = (DESK() ? 24 : 20) * (parseFloat(getComputedStyle(html).fontSize) || 10);
  let mode: 'loader' | 'hero' | 'off' = 'off';
  const q = new THREE.Quaternion();              // hero orientation (spins accumulate here)
  const tiltQ = new THREE.Quaternion(), tiltE = new THREE.Euler();
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  const axis = new THREE.Vector3(0.5, 0.9, 0.3).normalize();
  const vel = new THREE.Vector3(), off = new THREE.Vector3();
  let vTarget = violet.home.clone();
  const vPushed = violet.home.clone().sub(new THREE.Vector3(Math.sign(VIOLET.x), Math.sign(VIOLET.y), Math.sign(VIOLET.z)).multiplyScalar(0.25));
  let spin: gsap.core.Tween | null = null;
  let pulse = 0;

  // Screen boxes -> world pose. Hero box: the cube sits at the art's centre (x 50 %, y 46 %) at 44 % of the box width.
  const heroEl = () => document.querySelector<HTMLElement>(DESK() ? '.s1-cube' : '.s1m-cube');
  const poseLoader = { x: 0, y: 0, e: 0 }, poseHero = { x: 0, y: 0, e: 0, vis: true };
  const readPoses = () => {
    poseLoader.x = W / 2; poseLoader.y = H * 0.44; poseLoader.e = loaderEdge;
    const el = heroEl();
    if (el) {
      const r = el.getBoundingClientRect();
      poseHero.x = r.left + r.width * 0.5; poseHero.y = r.top + r.height * 0.46; poseHero.e = r.width * 0.44;
      poseHero.vis = r.bottom > -60 && r.top < H + 60 && r.width > 0;
    } else { poseHero.vis = false; }
  };

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), proj = new THREE.Vector3();
  const meshes = cubies.map((c) => c.mesh);
  let mouse = { x: -9999, y: -9999, in: false };
  const hitViolet = (cx: number, cy: number) => {
    if (mode !== 'hero' || !poseHero.vis) return false;
    readOrg();
    ptr.set(((cx - org.x) / W) * 2 - 1, -((cy - org.y) / CH) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const hits = ray.intersectObjects(meshes, false);
    return hits.length > 0 && hits[0].object === violet.mesh;
  };
  const push = () => {
    vTarget = vPushed.clone(); gsap.delayedCall(0.26, () => { vTarget = violet.home.clone(); });
    vel.add(new THREE.Vector3(0, 0, -1).multiplyScalar(0.085 * EDGE));
    // Torque in camera space from where the violet cubicle sits on screen relative to the cube centre (old site physics).
    const cc = new THREE.Vector3(); root.getWorldPosition(cc); cc.project(camera);
    const vs = new THREE.Vector3(); violet.mesh.getWorldPosition(vs); vs.project(camera);
    const t = new THREE.Vector3(-(vs.y - cc.y), vs.x - cc.x, 0);
    const ax = t.lengthSq() > 1e-6 ? t.normalize() : new THREE.Vector3(1, 0, 0);
    spin?.kill();
    const s = { p: 0 }; let last = 0;
    const TOTAL = Math.PI * 4; // 720 degrees, slowing to rest like a pushed real object
    spin = gsap.to(s, { p: 1, duration: 4.6, ease: 'power3.out', onUpdate: () => {
      const a = s.p * TOTAL, d = a - last; last = a;
      if (d > 0) q.premultiply(new THREE.Quaternion().setFromAxisAngle(ax, d));
    }, onComplete: () => { spin = null; } });
    pulse = 1;
  };
  window.addEventListener('click', (e) => { if (hitViolet(e.clientX, e.clientY)) push(); });
  window.addEventListener('pointermove', (e) => {
    mouse = { x: e.clientX, y: e.clientY, in: e.pointerType === 'mouse' };
    if (mode !== 'hero') return;
    html.classList.toggle('c3d-hot', hitViolet(e.clientX, e.clientY));
    if (e.pointerType === 'mouse' && poseHero.vis) {
      tilt.tx = THREE.MathUtils.clamp((e.clientY - poseHero.y) / (poseHero.e * 2.5), -1, 1) * 0.12;
      tilt.ty = THREE.MathUtils.clamp((e.clientX - poseHero.x) / (poseHero.e * 2.5), -1, 1) * 0.16;
    }
  }, { passive: true });
  document.addEventListener('pointerleave', () => { mouse.in = false; tilt.tx = tilt.ty = 0; });

  const vView = new THREE.Vector3();
  const paint = (scale: number) => {
    const f = solid.v;
    violet.mesh.updateWorldMatrix(true, false);
    vView.setFromMatrixPosition(violet.mesh.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
    for (const c of cubies) {
      const a = c.asm.a, u = c.u;
      if (c.flat) { c.flat.opacity = f * a; c.flat.visible = f > 0.001; if (!c.violet) c.flat.color.copy(C.solid); }
      u.uVio.value.copy(vView); u.uVioR.value = GAP * scale;
      u.uFade.value = a * (c.front ? 1 - f * 0.9 : 1);
      if (c.violet) {
        u.uTint.value.copy(C.vTint); u.uRim.value.copy(C.vRim); u.uEdge.value.copy(C.vRim).lerp(C.edge, 0.5);
        u.uA.value = theme.vA; u.uFresA.value = 0.06; u.uEdgeA.value = 0.35; u.uVioK.value = 0; u.uBack.value = 0.9;
        glowMat.opacity = theme.glow * (1 - f) * a * (1 + pulse * 0.6);
        continue;
      }
      const h = c.hover;
      u.uTint.value.copy(C.tint).lerp(C.hover, h); u.uRim.value.copy(C.rim); u.uEdge.value.copy(C.edge);
      u.uA.value = theme.a + theme.hoverA * h; u.uFresA.value = theme.fresA; u.uEdgeA.value = theme.edgeA; u.uBack.value = theme.back;
      u.uVioK.value = theme.vio * (1 - f) * (1 + pulse);
    }
  };

  let cleared = true;
  let elapsed = 0;
  const tick = (_t: number, dms: number) => {
    if (mode === 'off') return;
    const dt = Math.min(dms / 1000, 0.05); elapsed += dt;
    // docked on touch screens: only a width change resizes (the URL bar showing/hiding changes innerHeight while scrolling)
    if (rW !== window.innerWidth || (!(docked && mobile) && H !== window.innerHeight)) resize();
    readPoses(); readOrg();
    const visible = mode === 'loader' || poseHero.vis;
    if (!visible) { if (!cleared) { renderer.clear(); cleared = true; } return; }
    cleared = false;

    // placement: blend the loader box and the live hero box, then convert to world at z = 0
    const p = place.p;
    const sx = poseLoader.x + (poseHero.x - poseLoader.x) * p - org.x;
    const sy = poseLoader.y + (poseHero.y - poseLoader.y) * p - org.y;
    const se = poseLoader.e + (poseHero.e - poseLoader.e) * p;
    const s = (se * wpp) / EDGE;
    root.scale.setScalar(s);

    if (mode === 'hero') {
      if (!REDUCED.matches && !spin) q.premultiply(new THREE.Quaternion().setFromAxisAngle(axis, 0.078 * dt));
      vel.addScaledVector(off, -0.04); vel.multiplyScalar(0.92); off.add(vel);
      tilt.x += (tilt.tx - tilt.x) * 0.06; tilt.y += (tilt.ty - tilt.y) * 0.06;
      tiltQ.setFromEuler(tiltE.set(tilt.x, tilt.y, 0));
      body.quaternion.copy(tiltQ).multiply(q);
      violet.mesh.position.lerp(vTarget, 0.15);
      pulse *= 0.94;
      // hover frost (desktop pointer): cubicles near the pointer turn to bright frosted glass
      const R = se * 0.75;
      for (const c of cubies) {
        if (c.violet) continue;
        let target = 0;
        if (mouse.in) {
          c.mesh.getWorldPosition(proj); proj.project(camera);
          if (proj.z < 1) {
            const d = Math.hypot(((proj.x + 1) / 2) * W + org.x - mouse.x, ((1 - proj.y) / 2) * CH + org.y - mouse.y);
            if (d < R) target = Math.pow(1 - d / R, 0.8);
          }
        }
        c.hover += (target - c.hover) * 0.18;
      }
    } else {
      body.quaternion.setFromEuler(tiltE.set(rot.x, rot.y, rot.z));
      for (const c of cubies) {
        c.mesh.position.set(c.home.x + c.asm.x, c.home.y + c.asm.y, c.home.z + c.asm.z);
        c.mesh.rotation.set(c.asm.rx, c.asm.ry, c.asm.rz);
      }
    }
    const bob = mode === 'hero' && !REDUCED.matches ? Math.sin(elapsed * 0.45) * 0.04 * s : 0;
    root.position.set((sx - W / 2) * wpp + off.x * s, -(sy - H / 2) * wpp + bob + off.y * s, off.z * s);
    paint(s);
    renderer.render(scene, camera);
  };

  const enterHero = (fadeIn: boolean) => {
    q.setFromEuler(new THREE.Euler(rot.x, rot.y, rot.z));
    for (const c of cubies) { c.asm = { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, a: 1 }; c.mesh.position.copy(c.home); c.mesh.rotation.set(0, 0, 0); }
    place.p = 1; solid.v = 0;
    mode = 'hero';
    canvas.classList.remove('is-intro');
    dock();
    html.classList.add('c3d');
    if (fadeIn) { canvas.style.opacity = '0'; requestAnimationFrame(() => { canvas.style.transition = 'opacity .8s ease'; canvas.style.opacity = '1'; }); }
  };

  resize();
  applyTheme();
  new MutationObserver(applyTheme).observe(html, { attributes: true, attributeFilter: ['data-theme'] });
  gsap.ticker.add(tick);

  const startLoader = () => { mode = 'loader'; place.p = 0; canvas.classList.add('is-intro'); };
  return { canvas, cubies, violet, rot, place, solid, loaderEdge, startLoader, enterHero };
}
