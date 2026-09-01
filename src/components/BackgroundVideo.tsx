import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_115655_b4d9cd77-feed-43cd-a198-af78ebdf1f7a.mp4';
const FADE_DURATION = 0.5; // 0.5 seconds

export const BackgroundVideo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoWrapperRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isResettingRef = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const videoWrapper = videoWrapperRef.current;
    if (!container || !videoWrapper) return;

    const ctx = gsap.context(() => {
      gsap.to(videoWrapper, {
        yPercent: 18,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom top',
          scrub: 0,
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    let animationFrameId: number | null = null;
    let isIntersecting = false;

    const updateFade = () => {
      if (!video || !isIntersecting) {
        animationFrameId = null;
        return;
      }

      if (!isResettingRef.current && video.duration && !isNaN(video.duration)) {
        const currentTime = video.currentTime;
        const duration = video.duration;

        let targetOpacity = 1;

        if (currentTime < FADE_DURATION) {
          // 0.5s fade-in at start
          targetOpacity = Math.min(1, Math.max(0, currentTime / FADE_DURATION));
        } else if (currentTime > duration - FADE_DURATION) {
          // 0.5s fade-out at end
          const timeLeft = Math.max(0, duration - currentTime);
          targetOpacity = Math.min(1, Math.max(0, timeLeft / FADE_DURATION));
        } else {
          targetOpacity = 1;
        }

        video.style.opacity = targetOpacity.toFixed(3);
      }

      animationFrameId = requestAnimationFrame(updateFade);
    };

    const startFadeLoop = () => {
      if (animationFrameId === null && isIntersecting) {
        animationFrameId = requestAnimationFrame(updateFade);
      }
    };

    const stopFadeLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const handleEnded = () => {
      if (isResettingRef.current) return;
      isResettingRef.current = true;
      if (video) {
        video.style.opacity = '0';
        video.pause();
        setTimeout(() => {
          if (video && isIntersecting) {
            video.currentTime = 0;
            video.play().catch(() => {});
            isResettingRef.current = false;
          } else {
            isResettingRef.current = false;
          }
        }, 100);
      }
    };

    // Check near-end fallback for smoother transition
    const handleTimeUpdate = () => {
      if (!video || isResettingRef.current || !video.duration) return;
      if (video.currentTime >= video.duration - 0.05) {
        handleEnded();
      }
    };

    video.addEventListener('ended', handleEnded);
    video.addEventListener('timeupdate', handleTimeUpdate);

    let onUserInteract: (() => void) | null = null;

    // IntersectionObserver to pause video and RAF loop when scrolled away
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isIntersecting = entry?.isIntersecting ?? false;

        if (isIntersecting) {
          video.play().catch(() => {});
          startFadeLoop();
        } else {
          video.pause();
          stopFadeLoop();
        }
      },
      { rootMargin: '100px' }
    );

    observer.observe(container);

    onUserInteract = () => {
      if (video && isIntersecting) {
        video.play().catch(() => {});
      }
      if (onUserInteract) {
        window.removeEventListener('click', onUserInteract);
        window.removeEventListener('touchstart', onUserInteract);
        onUserInteract = null;
      }
    };
    window.addEventListener('click', onUserInteract);
    window.addEventListener('touchstart', onUserInteract);

    return () => {
      stopFadeLoop();
      observer.disconnect();
      if (video) {
        video.removeEventListener('ended', handleEnded);
        video.removeEventListener('timeupdate', handleTimeUpdate);
      }
      if (onUserInteract) {
        window.removeEventListener('click', onUserInteract);
        window.removeEventListener('touchstart', onUserInteract);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute top-0 inset-x-0 h-[calc(100%+280px)] pointer-events-none -z-10 overflow-hidden"
    >
      <div
        ref={videoWrapperRef}
        className="w-full h-full will-change-transform"
        style={{
          maskImage:
            'linear-gradient(to bottom, black 0%, black calc(100% - 340px), rgba(0,0,0,0.85) calc(100% - 240px), rgba(0,0,0,0.3) calc(100% - 100px), transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, black calc(100% - 340px), rgba(0,0,0,0.85) calc(100% - 240px), rgba(0,0,0,0.3) calc(100% - 100px), transparent 100%)',
        }}
      >
        <video
          ref={videoRef}
          src={VIDEO_URL}
          autoPlay
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover transition-none pointer-events-none"
          style={{
            opacity: 0,
            maskImage:
              'linear-gradient(to bottom, black 0%, black calc(100% - 340px), rgba(0,0,0,0.85) calc(100% - 240px), rgba(0,0,0,0.3) calc(100% - 100px), transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, black 0%, black calc(100% - 340px), rgba(0,0,0,0.85) calc(100% - 240px), rgba(0,0,0,0.3) calc(100% - 100px), transparent 100%)',
          }}
          aria-hidden="true"
        />
      </div>
      {/* Subtle dark atmosphere tint */}
      <div className="absolute inset-0 bg-[#07080f]/20 pointer-events-none" />
    </div>
  );
};

