import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageType } from './Navbar';

gsap.registerPlugin(ScrollTrigger);

interface ScrollCubeRevealProps {
  lang?: LanguageType;
}

export const ScrollCubeReveal: React.FC<ScrollCubeRevealProps> = ({
  lang = 'en',
}) => {
  const isArabic = lang === 'ar';
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasWrapperRef = useRef<HTMLDivElement | null>(null);
  const cubeCanvasContainerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({
    targetX: 200,
    targetY: 80,
    currentX: 200,
    currentY: 80,
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvasContainer = cubeCanvasContainerRef.current;
    const canvasWrapper = canvasWrapperRef.current;
    const textEl = textRef.current;

    if (!container || !canvasContainer || !canvasWrapper || !textEl) return;

    // --- THREE.JS CUBE SETUP (Ample canvas sizing to prevent any 3D rotation clipping) ---
    const getWidth = () => canvasContainer.clientWidth || 440;
    const getHeight = () => canvasContainer.clientHeight || 440;

    let width = getWidth();
    let height = getHeight();

    const scene = new THREE.Scene();

    // Camera: Ample frustum distance so full 3D rotated diagonal bounding sphere is contained
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      premultipliedAlpha: false,
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    canvasContainer.appendChild(renderer.domElement);

    // Neutral environment reflections for glass sheen
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    const envCanvas = document.createElement('canvas');
    envCanvas.width = 512;
    envCanvas.height = 256;
    const ctx = envCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 512, 256);
      grad.addColorStop(0, '#05070e');
      grad.addColorStop(0.5, '#1e293b');
      grad.addColorStop(0.85, '#94a3b8');
      grad.addColorStop(1, '#ffffff');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 256);

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(160, 60, 35, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(360, 190, 25, 0, Math.PI * 2);
      ctx.fill();
    }
    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    const envRenderTarget = pmremGenerator.fromEquirectangular(envTexture);
    scene.environment = envRenderTarget.texture;

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 4.0);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe2e8f0, 2.4);
    fillLight.position.set(-6, -4, -4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 3.8);
    rimLight.position.set(-5, 6, -6);
    scene.add(rimLight);

    // Cube Group
    const cubeGroup = new THREE.Group();
    scene.add(cubeGroup);

    // Glass Material & Geometry definitions (exact matching hero cube)
    const darkSmokyGlassColor = new THREE.Color(0x060913);
    const darkEdgeColor = new THREE.Color(0xffffff);

    // Violet Glass Material for the corner piece
    const violetGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x8b5cf6),
      emissive: new THREE.Color(0x7c3aed),
      emissiveIntensity: 0.85,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      reflectivity: 0.95,
    });

    const cubieSize = 0.88;
    const spacing = 0.96;
    const geometry = new THREE.BoxGeometry(cubieSize, cubieSize, cubieSize);

    // Target Corner: Bottom-Front-Left (x = -1, y = -1, z = 1)
    // When the cube faces directly front toward the viewer, the purple corner sits at the bottom-left!
    const targetCorner = { x: -1, y: -1, z: 1 };

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          if (x === 0 && y === 0 && z === 0) continue; // Hollow core

          const isVioletCorner =
            x === targetCorner.x && y === targetCorner.y && z === targetCorner.z;

          if (isVioletCorner) {
            const cubie = new THREE.Mesh(geometry, violetGlassMaterial);
            cubie.position.set(x * spacing, y * spacing, z * spacing);

            const edges = new THREE.EdgesGeometry(geometry);
            const lineMaterial = new THREE.LineBasicMaterial({
              color: 0xf3e8ff,
              transparent: true,
              opacity: 0.95,
            });
            const wireframe = new THREE.LineSegments(edges, lineMaterial);
            cubie.add(wireframe);
            cubeGroup.add(cubie);
          } else {
            const mat = new THREE.MeshPhysicalMaterial({
              color: darkSmokyGlassColor.clone(),
              roughness: 0.08,
              metalness: 0.12,
              clearcoat: 1.0,
              clearcoatRoughness: 0.04,
              transparent: true,
              opacity: 0.35,
              depthWrite: false,
              reflectivity: 0.95,
            });
            const cubie = new THREE.Mesh(geometry, mat);
            cubie.position.set(x * spacing, y * spacing, z * spacing);

            const edges = new THREE.EdgesGeometry(geometry);
            const edgeMat = new THREE.LineBasicMaterial({
              color: darkEdgeColor.clone(),
              transparent: true,
              opacity: 0.35,
            });
            const wireframe = new THREE.LineSegments(edges, edgeMat);
            cubie.add(wireframe);
            cubeGroup.add(cubie);
          }
        }
      }
    }

    // Mouse Movement Tracking with Smooth Inertia / Damping on RIZM highlight
    const handleMouseMove = (e: MouseEvent) => {
      if (!textEl) return;
      const rect = textEl.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Animation Render Loop with Inertia / Damping update for radial highlight
    let animationFrameId: number;
    const render = () => {
      // Smooth lerp mouse position with slight damping
      const m = mouseRef.current;
      m.currentX += (m.targetX - m.currentX) * 0.08;
      m.currentY += (m.targetY - m.currentY) * 0.08;

      if (textEl) {
        textEl.style.setProperty('--mouse-x', `${m.currentX.toFixed(1)}px`);
        textEl.style.setProperty('--mouse-y', `${m.currentY.toFixed(1)}px`);
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    // --- GSAP SCROLL-DRIVEN TIMELINE ---
    // Initial Cube Rotation state (in motion with 3D momentum when entering from left)
    const rotProxy = {
      x: 0.95,
      y: -2.8,
      z: -0.65,
    };

    cubeGroup.rotation.set(rotProxy.x, rotProxy.y, rotProxy.z);

    const ctxGsap = gsap.context(() => {
      // Trigger when the cube container itself enters into viewport view from the stats ticker
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 95%', // Starts entering as container rises into lower viewport
          end: 'top 20%', // Fully arrives in final position at viewport upper third
          scrub: 1, // Smooth pure scroll scrubbed control (reverses on scroll up)
        },
      });

      // 1. CUBE ENTRANCE & 3D ROTATION:
      // Cube starts fully off-screen to the left (-55vw) and moves left -> right into place
      tl.fromTo(
        canvasWrapper,
        {
          x: '-55vw',
          opacity: 0,
          scale: 0.82,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          ease: 'power2.out',
          duration: 0.55,
        },
        0
      );

      // Cube 3D rotation aligns smoothly from rolling 3D orientation to clean front-facing (0, 0, 0)
      tl.to(
        rotProxy,
        {
          x: 0,
          y: 0,
          z: 0,
          ease: 'power2.out',
          duration: 0.55,
          onUpdate: () => {
            cubeGroup.rotation.set(rotProxy.x, rotProxy.y, rotProxy.z);
          },
        },
        0
      );

      // 2. RIZM WORD & SLOGAN REVEAL OUT FROM BEHIND THE CUBE:
      // Slides out from behind the cube and settles early (starts at 0.28, finishes by 0.50)
      // Note: No filter blur on textEl itself to ensure the slogan remains 100% crisp and unblurred.
      tl.fromTo(
        textEl,
        {
          x: -120,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          duration: 0.24,
        },
        0.28
      );
    }, container);

    // Handle Resize
    const handleResize = () => {
      if (!canvasContainer) return;
      const newWidth = getWidth();
      const newHeight = getHeight();
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      ctxGsap.revert();
      pmremGenerator.dispose();
      renderer.dispose();
      if (canvasContainer.contains(renderer.domElement)) {
        canvasContainer.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="scroll-cube-reveal-section"
      className="relative w-full select-none pointer-events-none z-20 flex items-center justify-end overflow-visible py-4"
    >
      <div className="flex items-center relative overflow-visible">
        {/* Cube Canvas Wrapper: Sitting in front (z-20) with generous bounds to prevent rotation clipping */}
        <div
          ref={canvasWrapperRef}
          className="relative z-20 shrink-0 w-[190px] h-[190px] sm:w-[260px] sm:h-[260px] md:w-[330px] md:h-[330px] lg:w-[390px] lg:h-[390px] xl:w-[430px] xl:h-[430px] flex items-center justify-center overflow-visible will-change-transform"
        >
          {/* Subtle violet ambient core glow */}
          <div className="absolute w-[180px] h-[180px] sm:w-[240px] sm:h-[240px] md:w-[300px] md:h-[300px] rounded-full bg-[#8B5CF6]/25 blur-3xl pointer-events-none -z-10" />

          {/* ThreeJS Container */}
          <div
            ref={cubeCanvasContainerRef}
            className="w-full h-full flex items-center justify-center overflow-visible pointer-events-none"
          />
        </div>

      {/* Text Container: RIZM (with its soft background blur) + Slogan (crisp, right-aligned, below cube's bounds) */}
      <div
        ref={textRef}
        className="relative z-20 shrink-0 w-fit -ml-12 sm:-ml-18 md:-ml-26 lg:-ml-34 xl:-ml-40 will-change-transform pointer-events-auto cursor-default flex flex-col justify-center items-end"
      >
        {/* Main RIZM Typography Treatment (Soft blurred background metallic branding) */}
        <div className="relative w-fit">
          {/* Base Neutral Grey/Silver Metallic Text Layer */}
          <span
            className="block text-[96px] sm:text-[132px] md:text-[172px] lg:text-[216px] xl:text-[252px] font-black tracking-[-0.06em] leading-none select-none uppercase"
            style={{
              fontFamily: "'Geist', 'Plus Jakarta Sans', -apple-system, sans-serif",
              color: 'transparent',
              WebkitTextStroke: '0.75px rgba(210, 215, 230, 0.12)',
              backgroundImage:
                'linear-gradient(180deg, rgba(185, 192, 208, 0.62) 0%, rgba(125, 132, 150, 0.38) 48%, rgba(55, 60, 78, 0.16) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              filter: 'blur(1.6px) drop-shadow(0px 4px 18px rgba(0, 0, 0, 0.5))',
            }}
          >
            RIZM
          </span>

          {/* Mouse-Follow Radial Metallic Highlight Overlay (Clipped to letterforms with inertia) */}
          <span
            aria-hidden="true"
            className="absolute inset-0 block text-[96px] sm:text-[132px] md:text-[172px] lg:text-[216px] xl:text-[252px] font-black tracking-[-0.06em] leading-none select-none uppercase pointer-events-none"
            style={{
              fontFamily: "'Geist', 'Plus Jakarta Sans', -apple-system, sans-serif",
              color: 'transparent',
              backgroundImage:
                'radial-gradient(circle 220px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 255, 255, 0.45) 0%, rgba(180, 180, 190, 0.18) 20%, transparent 45%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              filter: 'blur(1.6px)',
              mixBlendMode: 'screen',
            }}
          >
            RIZM
          </span>
        </div>

        {/* Slogan Layer: Crisp, 100% unblurred, off-white, positioned tightly below RIZM, anchored to right edge and spanning the clear space past the cube */}
        <div 
          className="relative z-30 mt-1 sm:mt-1.5 md:mt-2 lg:mt-2.5 w-full pl-12 sm:pl-18 md:pl-26 lg:pl-34 xl:pl-40 flex justify-end"
          style={{
            filter: 'none',
            backdropFilter: 'none',
            opacity: 1,
          }}
        >
          <span
            className="block text-[11px] sm:text-[13.5px] md:text-[16px] lg:text-[19px] xl:text-[21px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] md:tracking-[0.22em] lg:tracking-[0.24em] xl:tracking-[0.25em] uppercase select-none whitespace-nowrap text-[#F5F3EE]"
            style={{
              fontFamily: "'Geist Mono', 'JetBrains Mono', ui-monospace, monospace",
              color: '#F5F3EE',
              filter: 'none',
              backdropFilter: 'none',
              opacity: 1,
              textShadow: 'none',
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
            }}
          >
            {isArabic ? 'شريككم التقني السعودي' : 'YOUR SAUDI TECHNOLOGY PARTNER'}
          </span>
        </div>
      </div>
      </div>
    </div>
  );
};
