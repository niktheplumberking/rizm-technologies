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

  useEffect(() => {
    const container = containerRef.current;
    const canvasContainer = cubeCanvasContainerRef.current;
    const canvasWrapper = canvasWrapperRef.current;
    const textEl = textRef.current;

    if (!container || !canvasContainer || !canvasWrapper || !textEl) return;

    // --- THREE.JS CUBE SETUP (Matching Hero Rizm3DCube exactly) ---
    const getWidth = () => canvasContainer.clientWidth || 240;
    const getHeight = () => canvasContainer.clientHeight || 240;

    let width = getWidth();
    let height = getHeight();

    const scene = new THREE.Scene();

    // Camera: Straight perspective aiming directly down the Z-axis
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5.6);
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

    // Animation Render Loop
    let animationFrameId: number;
    const render = () => {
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
      // Find the parent interactive section as trigger if available
      const sectionTrigger =
        document.getElementById('interactive-stats-window-section') || container;

      // Create master scroll-driven timeline scrubbed to user's scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionTrigger,
          start: 'top 30%', // Starts smoothly as user scrolls down from stats ticker into the flower area
          end: 'center 35%', // Completes when the flower and upper area is centered
          scrub: 1, // Smooth momentum tracking with pure scroll control (no autoplay, no snapping)
        },
      });

      // 1. CUBE ENTRANCE & 3D ROTATION:
      // Cube moves from off-screen left into its final position on the left
      tl.fromTo(
        canvasWrapper,
        {
          xPercent: -130,
          opacity: 0,
          scale: 0.8,
        },
        {
          xPercent: 0,
          opacity: 1,
          scale: 1,
          ease: 'power2.out',
          duration: 0.7,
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
          duration: 0.7,
          onUpdate: () => {
            cubeGroup.rotation.set(rotProxy.x, rotProxy.y, rotProxy.z);
          },
        },
        0
      );

      // 2. RIZM WORD REVEAL OUT FROM BEHIND THE CUBE:
      // Once cube approaches rest position, RIZM slides out from behind the cube (left-to-right)
      // and fades in smoothly, leaving roughly half of 'R' hidden behind the right edge of the cube.
      tl.fromTo(
        textEl,
        {
          x: -140,
          opacity: 0,
          filter: 'blur(8px)',
        },
        {
          x: 0,
          opacity: 1,
          filter: 'blur(0px)',
          ease: 'power2.out',
          duration: 0.45,
        },
        0.55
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
      className="relative w-full select-none pointer-events-none z-20 flex items-center justify-start overflow-visible py-4"
    >
      <div className="flex items-center relative overflow-visible">
        {/* Cube Canvas Wrapper: Sitting in front (z-20) */}
        <div
          ref={canvasWrapperRef}
          className="relative z-20 shrink-0 w-[145px] h-[145px] sm:w-[195px] sm:h-[195px] md:w-[245px] md:h-[245px] lg:w-[285px] lg:h-[285px] xl:w-[310px] xl:h-[310px] flex items-center justify-center will-change-transform"
        >
          {/* Subtle violet ambient core glow */}
          <div className="absolute w-[160px] h-[160px] sm:w-[210px] sm:h-[210px] md:w-[260px] md:h-[260px] rounded-full bg-[#8B5CF6]/20 blur-2xl pointer-events-none -z-10" />

          {/* ThreeJS Container */}
          <div
            ref={cubeCanvasContainerRef}
            className="w-full h-full flex items-center justify-center"
          />
        </div>

        {/* Giant RIZM Typography Treatment (Exact Footer Texture & Gradient): Sitting behind the cube (z-10) */}
        <div
          ref={textRef}
          className="relative z-10 shrink-0 -ml-10 sm:-ml-16 md:-ml-20 lg:-ml-26 xl:-ml-32 will-change-transform"
        >
          <span
            className="block text-[56px] sm:text-[76px] md:text-[100px] lg:text-[124px] xl:text-[145px] font-black tracking-[-0.06em] leading-none select-none uppercase"
            style={{
              fontFamily: "'Geist', 'Plus Jakarta Sans', -apple-system, sans-serif",
              color: 'transparent',
              WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.22)',
              backgroundImage:
                'linear-gradient(180deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.22) 55%, rgba(255, 255, 255, 0.03) 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              filter: 'drop-shadow(0px 0px 30px rgba(139, 92, 246, 0.4))',
            }}
          >
            RIZM
          </span>
        </div>
      </div>
    </div>
  );
};
