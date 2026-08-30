/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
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

export default function App() {
  const [activePage, setActivePage] = useState<PageType>('home');
  const [lang, setLang] = useState<LanguageType>('en');

  return (
    <SmoothScroll>
      <div
        id="hero-page-wrapper"
        className="relative w-full min-h-screen overflow-x-hidden bg-[#07080f] text-foreground flex flex-col justify-between selection:bg-purple-500/30 selection:text-white"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Main Content Flow */}
        <div className="relative z-10 w-full bg-transparent">
          {/* Main Hero Container */}
          <section
            id="main-app-section"
            className="relative z-10 w-full min-h-screen flex flex-col justify-between overflow-visible"
          >
            {/* Background Video Layer */}
            <BackgroundVideo />

            {/* Top-Centered Glassmorphic Navbar with Rizm Logo and Language Switcher */}
            <Navbar
              activePage={activePage}
              onNavigate={setActivePage}
              lang={lang}
              onLangChange={setLang}
            />

            {/* Dynamic Page Views */}
            {activePage === 'home' && (
              <>
                <HeroContent
                  lang={lang}
                  onContactClick={() => setActivePage('contact')}
                />
                <LogoMarquee lang={lang} />
              </>
            )}

            {activePage === 'rizm-studio' && (
              <RizmStudioPage onBackToHome={() => setActivePage('home')} />
            )}

            {activePage === 'contact' && (
              <ContactPage onBackToHome={() => setActivePage('home')} />
            )}
          </section>

          {/* Home Page Subsections */}
          {activePage === 'home' && (
            <>
              {/* Section 2: Number Ticker + macOS Window Selector */}
              <InteractiveSection lang={lang} />

              {/* Section 3: Connected GSAP Scroll Scene with Main Video Background (Our Past Work -> What We Do 3D Morph) */}
              <ConnectedPortfolioScene lang={lang} />

              {/* Section 4: Sovereign Cloud & Private GPU Mesh (Mux Stream Background) */}
              <SovereignCloudSection
                lang={lang}
                onNavigate={setActivePage}
              />
            </>
          )}
        </div>

        {/* Cinematic Curtain-Reveal Motion Footer */}
        <CinematicFooter
          lang={lang}
          onNavigate={setActivePage}
        />
      </div>
    </SmoothScroll>
  );
}

