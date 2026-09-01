/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BackgroundVideo } from './components/BackgroundVideo';
import { Navbar, PageType, LanguageType } from './components/Navbar';
import { HeroContent } from './components/HeroContent';
import { InteractiveSection } from './components/InteractiveSection';
import { ConnectedPortfolioScene } from './components/ConnectedPortfolioScene';
import { SovereignCloudSection } from './components/SovereignCloudSection';
import { CinematicFooter } from './components/ui/motion-footer';
import { RizmStudioPage } from './components/RizmStudioPage';
import { ContactPage } from './components/ContactPage';
import { LogoMarquee } from './components/LogoMarquee';
import { SmoothScroll } from './components/SmoothScroll';
import { RizmEntryLoader } from './components/ui/RizmEntryLoader';

const getInitialPage = (): PageType => {
  if (typeof window === 'undefined') return 'home';
  const path = (window.location.pathname || '').toLowerCase();
  const search = (window.location.search || '').toLowerCase();

  if (path.includes('studio') || search.includes('studio')) {
    return 'rizm-studio';
  }
  if (path.includes('contact') || search.includes('contact')) {
    return 'contact';
  }
  return 'home';
};

export default function App() {
  const [activePage, setActivePage] = useState<PageType>(getInitialPage);
  const [lang, setLang] = useState<LanguageType>('en');

  // Step 2: Set mobile-performance class on document root below 768px
  useEffect(() => {
    const updatePerformanceMode = () => {
      document.documentElement.classList.toggle(
        'mobile-performance',
        window.matchMedia('(max-width: 767px)').matches
      );
    };

    updatePerformanceMode();
    window.addEventListener('resize', updatePerformanceMode);
    return () => {
      window.removeEventListener('resize', updatePerformanceMode);
    };
  }, []);

  // Handle browser back / forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = (window.location.pathname || '').toLowerCase();
      const search = (window.location.search || '').toLowerCase();

      if (path.includes('studio') || search.includes('studio')) {
        setActivePage('rizm-studio');
      } else if (path.includes('contact') || search.includes('contact')) {
        setActivePage('contact');
      } else {
        setActivePage('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Scroll to top on page switch
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number, options?: { immediate?: boolean }) => void } }).__lenis;
    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo(0, { immediate: true });
    }
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [activePage]);

  const handleNavigate = (page: PageType) => {
    setActivePage(page);
    
    // Update browser URL without reloading (guarded for iframe sandboxes)
    const targetPath = page === 'home' ? '/' : page === 'rizm-studio' ? '/studio' : '/contact';
    if (typeof window !== 'undefined') {
      try {
        if (window.location.pathname !== targetPath) {
          window.history.pushState(null, '', targetPath);
        }
      } catch {
        // Sandboxed iframes may throw SecurityError on pushState; React activePage state maintains the route
      }
    }

    const lenis = (window as unknown as { __lenis?: { scrollTo: (target: number, options?: { immediate?: boolean }) => void } }).__lenis;
    if (lenis && typeof lenis.scrollTo === 'function') {
      lenis.scrollTo(0, { immediate: true });
    }
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  return (
    <SmoothScroll>
      {/* First-visit Session Loading Screen (Self-contained, unmounts automatically) */}
      <RizmEntryLoader />

      <div
        id="hero-page-wrapper"
        className="relative isolate w-full min-h-screen bg-[#07080f] text-foreground selection:bg-purple-500/30 selection:text-white flex flex-col justify-between"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* 1. Home Page View */}
        {activePage === 'home' && (
          <>
            {/* Main Home Content Flow */}
            <main className="relative z-10 w-full flex-1 flex flex-col bg-transparent">
              {/* Main Hero Container */}
              <section
                id="main-app-section"
                className="relative z-10 w-full flex flex-col justify-between overflow-visible min-h-screen"
              >
                {/* 1. Background Video Layer */}
                <BackgroundVideo />

                {/* 2. Top-Centered Glassmorphic Navbar with Rizm Logo and Language Switcher */}
                <Navbar
                  activePage={activePage}
                  onNavigate={handleNavigate}
                  lang={lang}
                  onLangChange={setLang}
                />

                {/* 3. Hero Content & Logo Marquee */}
                <HeroContent
                  lang={lang}
                  onContactClick={() => handleNavigate('contact')}
                />
                <LogoMarquee lang={lang} />
              </section>

              {/* Section 2: Number Ticker + macOS Window Selector */}
              <InteractiveSection lang={lang} />

              {/* Section 3: Connected GSAP Scroll Scene with Main Video Background */}
              <ConnectedPortfolioScene lang={lang} />

              {/* Section 4: Sovereign Cloud & Private GPU Mesh (Mux Stream Background) */}
              <SovereignCloudSection
                lang={lang}
                onNavigate={handleNavigate}
              />
            </main>

            {/* Cinematic Curtain Footer (rendered on Home page) */}
            <CinematicFooter
              lang={lang}
              onNavigate={handleNavigate}
            />
          </>
        )}

        {/* 2. Non-Home Page Views (Opaque Surface) */}
        {activePage !== 'home' && (
          <>
            {/* Top-Centered Glassmorphic Navbar with Rizm Logo and Language Switcher */}
            <Navbar
              activePage={activePage}
              onNavigate={handleNavigate}
              lang={lang}
              onLangChange={setLang}
            />
            <main
              id="route-page"
              className="relative isolate z-20 min-h-[calc(100vh-100px)] w-full bg-[#07080f] flex flex-col items-center justify-center"
            >
              {activePage === 'rizm-studio' && (
                <RizmStudioPage onBackToHome={() => handleNavigate('home')} />
              )}
              {activePage === 'contact' && (
                <ContactPage onBackToHome={() => handleNavigate('home')} />
              )}
            </main>
          </>
        )}
      </div>
    </SmoothScroll>
  );
}

