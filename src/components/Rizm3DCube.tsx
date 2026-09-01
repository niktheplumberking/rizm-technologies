import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

export const Rizm3DCube: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Dimensions
    const getWidth = () => container.clientWidth || 480;
    const getHeight = () => container.clientHeight || 480;

    let width = getWidth();
    let height = getHeight();

    // Scene
    const scene = new THREE.Scene();

    // Perspective Camera
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 1000);
    camera.position.set(5.2, 3.8, 6.2);
    camera.lookAt(0, 0, 0);

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Renderer with transparent canvas
    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
      premultipliedAlpha: false,
    });
    renderer.setClearColor(0x000000, 0); // 100% transparent canvas background
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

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

      // Specular highlights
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

    // Raycaster & Pointer
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    let isHovering = false;
    const mousePos = new THREE.Vector2(-9999, -9999);

    // Clean neutral studio lighting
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

    // Glass Color definitions: Dark smokey glass with 35% opacity
    const darkSmokyGlassColor = new THREE.Color(0x060913);
    const whiteFrostGlassColor = new THREE.Color(0xf8fafc);
    const darkEdgeColor = new THREE.Color(0xffffff);
    const whiteEdgeColor = new THREE.Color(0xffffff);

    // ONLY 1 Violet Glass Corner Piece
    const violetGlassMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x8b5cf6),
      emissive: new THREE.Color(0x7c3aed),
      emissiveIntensity: 0.75,
      roughness: 0.08,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      reflectivity: 0.95,
    });

    // Geometry & Layout
    const cubieSize = 0.88;
    const spacing = 0.96;
    const geometry = new THREE.BoxGeometry(cubieSize, cubieSize, cubieSize);

    // Target Corner: Top-Front-Right (x=1, y=1, z=1)
    const targetCorner = { x: 1, y: 1, z: 1 };
    let violetCubieMesh: THREE.Mesh | null = null;
    const allCubiesList: THREE.Mesh[] = [];

    interface BlackCubieData {
      mesh: THREE.Mesh;
      material: THREE.MeshPhysicalMaterial;
      edgeMaterial: THREE.LineBasicMaterial;
      hoverFactor: number;
    }
    const blackCubies: BlackCubieData[] = [];

    const defaultVioletLocalPos = new THREE.Vector3(
      targetCorner.x * spacing,
      targetCorner.y * spacing,
      targetCorner.z * spacing
    );
    const pushedVioletLocalPos = new THREE.Vector3(
      targetCorner.x * spacing - 0.22,
      targetCorner.y * spacing - 0.22,
      targetCorner.z * spacing - 0.22
    );

    let currentVioletTarget = defaultVioletLocalPos.clone();

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const isVioletCorner =
            x === targetCorner.x && y === targetCorner.y && z === targetCorner.z;
          const isCenter = x === 0 && y === 0 && z === 0;

          if (isCenter) {
            // Keep center hollow so background view and light passes cleanly through the cube
            continue;
          }

          if (isVioletCorner) {
            // THE 1 SINGLE VIOLET CUBICLE
            const cubie = new THREE.Mesh(geometry, violetGlassMaterial);
            cubie.position.set(x * spacing, y * spacing, z * spacing);
            cubie.userData = { isViolet: true };
            violetCubieMesh = cubie;
            allCubiesList.push(cubie);

            // Glowing violet wireframe edge
            const edges = new THREE.EdgesGeometry(geometry);
            const lineMaterial = new THREE.LineBasicMaterial({
              color: 0xf3e8ff,
              transparent: true,
              opacity: 0.95,
            });
            const wireframe = new THREE.LineSegments(edges, lineMaterial);
            wireframe.userData = { isWireframe: true };
            cubie.add(wireframe);
            cubeGroup.add(cubie);
          } else {
            // ALL OTHER CUBICLES: Dark Glassmorphic texture with 35% opacity
            const mat = new THREE.MeshPhysicalMaterial({
              color: darkSmokyGlassColor.clone(),
              roughness: 0.08,
              metalness: 0.12,
              clearcoat: 1.0,
              clearcoatRoughness: 0.04,
              transparent: true,
              opacity: 0.35, // Exactly 35% opacity glassmorphism
              depthWrite: false, // Critical for seeing through overlapping glass layers and video background
              reflectivity: 0.95,
            });
            const cubie = new THREE.Mesh(geometry, mat);
            cubie.position.set(x * spacing, y * spacing, z * spacing);
            cubie.userData = { isBlack: true };

            // Subtle crisp glass edge lines
            const edges = new THREE.EdgesGeometry(geometry);
            const edgeMat = new THREE.LineBasicMaterial({
              color: darkEdgeColor.clone(),
              transparent: true,
              opacity: 0.35, // Crisp glass outline
            });
            const wireframe = new THREE.LineSegments(edges, edgeMat);
            wireframe.userData = { isWireframe: true };
            cubie.add(wireframe);

            blackCubies.push({
              mesh: cubie,
              material: mat,
              edgeMaterial: edgeMat,
              hoverFactor: 0,
            });
            allCubiesList.push(cubie);
            cubeGroup.add(cubie);
          }
        }
      }
    }

    // Ambient slow rotation axis in SO(3) quaternion space
    const ambientAxis = new THREE.Vector3(0.5, 0.9, 0.3).normalize();

    // Linear push recoil physics state
    const cubeLinearVelocity = new THREE.Vector3(0, 0, 0);
    const cubeOffsetPos = new THREE.Vector3(0, 0, 0);

    // Active continuous GSAP spin tween tracking
    let activeSpinTween: gsap.core.Tween | null = null;

    // Raycast strictly for solid cubie meshes
    const isVioletCubieHit = (clientX: number, clientY: number): boolean => {
      if (!violetCubieMesh) return false;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);

      const intersects = raycaster.intersectObjects(allCubiesList, false);
      if (intersects.length > 0) {
        return intersects[0].object === violetCubieMesh;
      }
      return false;
    };

    // Trigger physical gentle push spin with smooth angular deceleration
    const triggerVioletPush = () => {
      if (!violetCubieMesh) return;

      // 1. Violet cubie socket depress & smooth rebound
      currentVioletTarget = pushedVioletLocalPos.clone();
      setTimeout(() => {
        currentVioletTarget = defaultVioletLocalPos.clone();
      }, 240);

      // 2. Linear displacement: deliberate physical impulse
      const pushDirection = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
      cubeLinearVelocity.add(pushDirection.multiplyScalar(0.062));

      // 3. Physical 3D Torque Dynamics in Camera Space:
      const cubeCenterScreen = new THREE.Vector3();
      cubeGroup.getWorldPosition(cubeCenterScreen);
      cubeCenterScreen.project(camera);

      const violetScreen = new THREE.Vector3();
      violetCubieMesh.getWorldPosition(violetScreen);
      violetScreen.project(camera);

      const dx = violetScreen.x - cubeCenterScreen.x;
      const dy = violetScreen.y - cubeCenterScreen.y;

      const torqueCam = new THREE.Vector3(-dy, dx, 0);

      let torqueWorld: THREE.Vector3;
      if (torqueCam.lengthSq() > 0.0001) {
        torqueCam.normalize();
        torqueWorld = torqueCam.applyQuaternion(camera.quaternion).normalize();
      } else {
        torqueWorld = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion).normalize();
      }

      // Kill any previous active spin tween to ensure a fresh, uninterrupted smooth trajectory
      if (activeSpinTween) {
        activeSpinTween.kill();
        activeSpinTween = null;
      }

      // Gentle, natural spin deceleration with slightly extended duration (~3.75s) and 20% increased rotation
      const spinState = { progress: 0 };
      let lastAngle = 0;
      const totalSpinAngle = 2.4 * Math.PI; // ~432 degrees smooth rotation response

      activeSpinTween = gsap.to(spinState, {
        progress: 1,
        duration: 3.75,
        ease: 'power2.out',
        overwrite: 'auto',
        onUpdate: () => {
          const currentAngle = spinState.progress * totalSpinAngle;
          const deltaAngle = currentAngle - lastAngle;
          lastAngle = currentAngle;
          if (deltaAngle > 0) {
            const qDelta = new THREE.Quaternion().setFromAxisAngle(torqueWorld, deltaAngle);
            cubeGroup.quaternion.premultiply(qDelta);
          }
        },
        onComplete: () => {
          activeSpinTween = null;
        },
      });

      // Violet bloom pulse
      violetGlassMaterial.emissiveIntensity = 1.45;
      setTimeout(() => {
        violetGlassMaterial.emissiveIntensity = 0.75;
      }, 550);
    };

    // Event listeners
    const handlePointerClick = (e: MouseEvent) => {
      if (isVioletCubieHit(e.clientX, e.clientY)) {
        triggerVioletPush();
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mousePos.x = e.clientX - rect.left;
      mousePos.y = e.clientY - rect.top;
      isHovering = true;

      if (isVioletCubieHit(e.clientX, e.clientY)) {
        renderer.domElement.style.cursor = 'pointer';
      } else {
        renderer.domElement.style.cursor = 'default';
      }
    };

    const handlePointerLeave = () => {
      isHovering = false;
      renderer.domElement.style.cursor = 'default';
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = renderer.domElement.getBoundingClientRect();
        mousePos.x = touch.clientX - rect.left;
        mousePos.y = touch.clientY - rect.top;
        isHovering = true;

        if (isVioletCubieHit(touch.clientX, touch.clientY)) {
          triggerVioletPush();
        }
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = renderer.domElement.getBoundingClientRect();
        mousePos.x = touch.clientX - rect.left;
        mousePos.y = touch.clientY - rect.top;
        isHovering = true;
      }
    };

    const handleTouchEnd = () => {
      isHovering = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('click', handlePointerClick);
    domEl.addEventListener('mousemove', handlePointerMove);
    domEl.addEventListener('mouseleave', handlePointerLeave);
    domEl.addEventListener('touchstart', handleTouchStart, { passive: true });
    domEl.addEventListener('touchmove', handleTouchMove, { passive: true });
    domEl.addEventListener('touchend', handleTouchEnd);

    // Initial isometric-style orientation set via Quaternion
    cubeGroup.quaternion.setFromEuler(new THREE.Euler(0.45, -0.65, 0.15));

    let animationFrameId: number | null = null;
    let isIntersecting = false;
    const clock = new THREE.Clock();
    const tempProjPos = new THREE.Vector3();

    const animate = () => {
      if (!isIntersecting) {
        animationFrameId = null;
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsedTime = clock.getElapsedTime();

      // 1. Ambient slow background rotation in SO(3) quaternion space (frame-rate independent to eliminate slowdown glitches)
      if (!reducedMotion.matches) {
        const ambientStepAngle = 0.068 * delta; // Increased by ~25% for a refined, calm idle rotation
        const qAmbientStep = new THREE.Quaternion().setFromAxisAngle(ambientAxis, ambientStepAngle);
        cubeGroup.quaternion.premultiply(qAmbientStep);
      }

      // 2. Spring-damper system for linear recoil
      const springStiffness = 0.04;
      const linearDamping = 0.92;
      cubeLinearVelocity.x += -cubeOffsetPos.x * springStiffness;
      cubeLinearVelocity.y += -cubeOffsetPos.y * springStiffness;
      cubeLinearVelocity.z += -cubeOffsetPos.z * springStiffness;
      cubeLinearVelocity.multiplyScalar(linearDamping);

      cubeOffsetPos.add(cubeLinearVelocity);

      cubeGroup.position.x = cubeOffsetPos.x;
      cubeGroup.position.y = cubeOffsetPos.y + Math.sin(elapsedTime * 0.45) * 0.04;
      cubeGroup.position.z = cubeOffsetPos.z;

      // Violet cubie socket return
      if (violetCubieMesh) {
        violetCubieMesh.position.lerp(currentVioletTarget, 0.15);
      }

      // 4. MOUSE CIRCLE HOVER EFFECT (Glassmorphic transformation):
      if (!isMobile && (isHovering || blackCubies.some((c) => c.hoverFactor > 0.001))) {
        const circleRadius = Math.min(width, height) * 0.26;

        for (let i = 0; i < blackCubies.length; i++) {
          const item = blackCubies[i];
          let targetFactor = 0;

          if (isHovering) {
            item.mesh.getWorldPosition(tempProjPos);
            tempProjPos.project(camera);

            if (tempProjPos.z < 1.0) {
              const screenPxX = ((tempProjPos.x + 1) / 2) * width;
              const screenPxY = ((-tempProjPos.y + 1) / 2) * height;
              const dist = Math.hypot(screenPxX - mousePos.x, screenPxY - mousePos.y);
              if (dist < circleRadius) {
                const t = dist / circleRadius;
                targetFactor = Math.pow(1 - t, 0.8);
              }
            }
          }

          if (Math.abs(item.hoverFactor - targetFactor) > 0.001 || targetFactor > 0) {
            item.hoverFactor = THREE.MathUtils.lerp(item.hoverFactor, targetFactor, 0.18);
            const f = item.hoverFactor;

            // Transform dark 35% glass to luminous white frosted glass on hover
            item.material.color.lerpColors(darkSmokyGlassColor, whiteFrostGlassColor, f);
            item.material.opacity = THREE.MathUtils.lerp(0.35, 0.78, f);
            item.material.roughness = THREE.MathUtils.lerp(0.08, 0.18, f);

            // Edge highlights
            item.edgeMaterial.color.lerpColors(darkEdgeColor, whiteEdgeColor, f);
            item.edgeMaterial.opacity = THREE.MathUtils.lerp(0.35, 0.9, f);
          } else {
            item.hoverFactor = 0;
          }
        }
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    const startAnimateLoop = () => {
      if (animationFrameId === null && isIntersecting) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    const stopAnimateLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    // IntersectionObserver to pause rendering when offscreen
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isIntersecting = entry?.isIntersecting ?? false;
        if (isIntersecting) {
          renderer.render(scene, camera);
          startAnimateLoop();
        } else {
          stopAnimateLoop();
        }
      },
      { rootMargin: '150px' }
    );
    intersectionObserver.observe(container);

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 400;
      const newH = container.clientHeight || 400;
      if (newW === 0 || newH === 0) return;

      width = newW;
      height = newH;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
      if (!isIntersecting) {
        renderer.render(scene, camera);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      if (activeSpinTween) {
        activeSpinTween.kill();
      }
      stopAnimateLoop();
      intersectionObserver.disconnect();
      domEl.removeEventListener('click', handlePointerClick);
      domEl.removeEventListener('mousemove', handlePointerMove);
      domEl.removeEventListener('mouseleave', handlePointerLeave);
      domEl.removeEventListener('touchstart', handleTouchStart);
      domEl.removeEventListener('touchmove', handleTouchMove);
      domEl.removeEventListener('touchend', handleTouchEnd);
      resizeObserver.disconnect();
      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
      pmremGenerator.dispose();
      envRenderTarget.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full max-w-[500px] h-[380px] sm:h-[460px] lg:h-[540px] flex items-center justify-center">
      {/* 3D Canvas element */}
      <div
        ref={containerRef}
        className="w-full h-full select-none"
      />
    </div>
  );
};
