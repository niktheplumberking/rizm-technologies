import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageType } from './Navbar';
import { TexturedDisplayWord } from './TexturedDisplayWord';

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

    const isMobile = window.matchMedia('(max-width: 767px)').matches;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
      premultipliedAlpha: false,
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2));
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
      if (isMobile || !textEl) return;
      const rect = textEl.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
    };

    if (!isMobile) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // Animation Render Loop with Inertia / Damping update for radial highlight
    let animationFrameId: number | null = null;
    let isIntersecting = false;

    const render = () => {
      if (!isIntersecting) {
        animationFrameId = null;
        return;
      }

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

    const startRenderLoop = () => {
      if (animationFrameId === null && isIntersecting) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const stopRenderLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isIntersecting = entry?.isIntersecting ?? false;
        if (isIntersecting) {
          renderer.render(scene, camera);
          startRenderLoop();
        } else {
          stopRenderLoop();
        }
      },
      { rootMargin: '150px' }
    );
    intersectionObserver.observe(container);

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
      // Cube starts smoothly with offset and moves left -> right into place
      tl.fromTo(
        canvasWrapper,
        {
          x: '-25vw',
          opacity: 0,
          scale: 0.85,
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
      tl.fromTo(
        textEl,
        {
          x: isMobile ? -25 : -60,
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
      stopRenderLoop();
      intersectionObserver.disconnect();
      if (!isMobile) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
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
      dir="ltr"
      className="brand-lock-ltr relative w-full md:w-1/2 md:max-w-[50%] select-none pointer-events-none z-20 flex items-center justify-start md:justify-end overflow-visible py-2 px-3 sm:px-8 md:px-0"
    >
      <div className="flex items-center relative overflow-visible brand-lock-ltr">
        {/* Cube Canvas Wrapper: Sitting in front (z-20) with generous bounds */}
        <div
          ref={canvasWrapperRef}
          className="relative z-30 shrink-0 w-[130px] h-[130px] min-[380px]:w-[145px] min-[380px]:h-[145px] sm:w-[200px] sm:h-[200px] md:w-[270px] md:h-[270px] lg:w-[340px] lg:h-[340px] xl:w-[380px] xl:h-[380px] flex items-center justify-center overflow-visible will-change-transform"
        >
          {/* Subtle violet ambient core glow */}
          <div className="absolute w-[120px] h-[120px] sm:w-[180px] sm:h-[180px] md:w-[250px] md:h-[250px] rounded-full bg-[#8B5CF6]/25 blur-3xl pointer-events-none -z-10" />

          {/* ThreeJS Container */}
          <div
            ref={cubeCanvasContainerRef}
            className="w-full h-full flex items-center justify-center overflow-visible pointer-events-none"
          />
        </div>

        {/* Text Container: RIZM (with soft background blur) + Slogan (crisp, right-aligned ending at M) */}
        <div
          ref={textRef}
          className="relative z-20 shrink-0 w-fit -ml-12 min-[360px]:-ml-14 min-[400px]:-ml-16 sm:-ml-18 md:-ml-24 lg:-ml-30 xl:-ml-34 will-change-transform pointer-events-auto cursor-default flex flex-col justify-center items-end"
        >
          {/* Main RIZM Typography Treatment (Soft blurred background metallic branding) */}
          <TexturedDisplayWord
            text="RIZM"
            align="right"
            className="text-[52px] min-[360px]:text-[58px] min-[400px]:text-[66px] sm:text-[110px] md:text-[150px] lg:text-[190px] xl:text-[230px]"
          />

          {/* Slogan Layer: Crisp, 100% unblurred, off-white, right-aligned flush with M and untouched by cube */}
          <div 
            className="relative z-30 mt-0.5 sm:mt-1.5 md:mt-2 lg:mt-2.5 w-full flex justify-end"
            style={{
              filter: 'none',
              backdropFilter: 'none',
              opacity: 1,
            }}
          >
            <span
              className={`block font-semibold uppercase select-none whitespace-nowrap text-[#F5F3EE] ${
                isArabic
                  ? 'text-[7.5px] min-[360px]:text-[8.5px] min-[400px]:text-[9.5px] sm:text-[13px] md:text-[15px] lg:text-[18px] xl:text-[20px] tracking-[0.05em] sm:tracking-[0.08em] md:tracking-[0.10em]'
                  : 'text-[5.5px] min-[360px]:text-[6.5px] min-[400px]:text-[7.5px] sm:text-[11px] md:text-[14px] lg:text-[17px] xl:text-[19px] tracking-[0.08em] min-[360px]:tracking-[0.10em] min-[400px]:tracking-[0.12em] sm:tracking-[0.15em] md:tracking-[0.18em] lg:tracking-[0.22em] xl:tracking-[0.24em]'
              }`}
              style={{
                fontFamily: isArabic ? "'IBM Plex Sans Arabic', 'Geist Mono', sans-serif" : "'Geist Mono', 'JetBrains Mono', ui-monospace, monospace",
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
