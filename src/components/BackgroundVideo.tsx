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
    if (!video) return;

    let animationFrameId: number;

    const updateFade = () => {
      if (!video) return;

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

    const handleEnded = () => {
      if (isResettingRef.current) return;
      isResettingRef.current = true;
      if (video) {
        video.style.opacity = '0';
        video.pause();
        setTimeout(() => {
          if (video) {
            video.currentTime = 0;
            video.play().catch(() => {});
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
    animationFrameId = requestAnimationFrame(updateFade);

    // Ensure video plays
    video.play().catch(() => {
      const onUserInteract = () => {
        video.play().catch(() => {});
        window.removeEventListener('click', onUserInteract);
        window.removeEventListener('touchstart', onUserInteract);
      };
      window.addEventListener('click', onUserInteract);
      window.addEventListener('touchstart', onUserInteract);
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (video) {
        video.removeEventListener('ended', handleEnded);
        video.removeEventListener('timeupdate', handleTimeUpdate);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
      <div ref={videoWrapperRef} className="w-full h-full will-change-transform">
        <video
          ref={videoRef}
          src={VIDEO_URL}
          autoPlay
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover transition-none pointer-events-none"
          style={{ opacity: 0 }}
          aria-hidden="true"
        />
      </div>
      {/* Subtle overlay & smooth seamless gradient blend at the bottom matching subsequent sections */}
      <div className="absolute inset-0 bg-[#07080f]/20 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#07080f] via-[#07080f]/80 to-transparent pointer-events-none" />
    </div>
  );
};

