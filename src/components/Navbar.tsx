import React from 'react';
import { RizmLogotype } from './RizmLogo';
import { LiquidButton } from './ui/liquid-glass-button';

export type PageType = 'home' | 'rizm-studio' | 'contact';
export type LanguageType = 'en' | 'ar';

interface NavbarProps {
  activePage: PageType;
  onNavigate: (page: PageType) => void;
  lang: LanguageType;
  onLangChange: (lang: LanguageType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  lang,
  onLangChange,
}) => {
  const isArabic = lang === 'ar';

  const navItems: { id: PageType; labelEn: string; labelAr: string }[] = [
    { id: 'home', labelEn: 'Home', labelAr: 'الرئيسية' },
    { id: 'rizm-studio', labelEn: 'Studio', labelAr: 'استوديو' },
    { id: 'contact', labelEn: 'Contact Us', labelAr: 'اتصل بنا' },
  ];

  return (
    <>
      <header className="w-full pt-4 sm:pt-7 relative z-40 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        {/* Clean 2-Section Header: Left (Rizm Logo) | Right (Nav Capsule) */}
        <div className="w-full flex items-center justify-between gap-3 relative min-h-[44px] sm:min-h-[48px]">
          {/* Left: Official Rizm Logo */}
          <div className="flex items-center z-10 shrink-0">
            <RizmLogotype
              height={26}
              onClick={() => onNavigate('home')}
              className="cursor-pointer hover:opacity-90 transition-opacity"
            />
          </div>

          {/* Right: Liquid Glass Navigation Capsule (Right-Aligned for generous space) */}
          <div className="flex items-center justify-end z-10">
            <nav
              id="top-centered-navbar"
              aria-label="Main Navigation"
              className="rounded-full bg-black/50 backdrop-blur-2xl border border-white/20 p-1 sm:p-1.5 flex items-center gap-1 sm:gap-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
            >
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                const label = isArabic ? item.labelAr : item.labelEn;
                return (
                  <LiquidButton
                    key={item.id}
                    id={`nav-${item.id}-btn`}
                    type="button"
                    size="default"
                    onClick={() => onNavigate(item.id)}
                    className={`!rounded-full px-3 py-1.5 sm:px-6 sm:py-2 text-xs sm:text-base font-normal tracking-normal transition-all duration-300 cursor-pointer whitespace-nowrap select-none flex items-center justify-center ${
                      isActive
                        ? 'text-white border border-[#8B5CF6] !bg-[#8B5CF6]/25 shadow-[0_0_16px_rgba(139,92,246,0.5),inset_0_0_8px_rgba(139,92,246,0.25)] font-medium'
                        : 'text-white/80 hover:text-white border border-transparent hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>{label}</span>
                  </LiquidButton>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Floating Bottom-Right English / Arabic Language Switcher Capsule */}
      <aside
        id="floating-lang-switcher"
        aria-label="Language Selector"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center select-none"
      >
        <div
          id="lang-toggle-capsule"
          className="rounded-full bg-black/65 backdrop-blur-2xl border border-white/20 p-1 sm:p-1.5 flex items-center gap-1 shadow-[0_8px_32px_rgba(0,0,0,0.75)] hover:border-white/35 transition-colors"
        >
          <LiquidButton
            type="button"
            id="lang-en-btn"
            size="sm"
            onClick={() => onLangChange('en')}
            className={`!rounded-full px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer select-none ${
              lang === 'en'
                ? 'text-white border border-[#8B5CF6] !bg-[#8B5CF6]/30 shadow-[0_0_14px_rgba(139,92,246,0.5)] font-semibold'
                : 'text-white/70 hover:text-white border border-transparent hover:bg-white/[0.08]'
            }`}
          >
            EN
          </LiquidButton>
          <LiquidButton
            type="button"
            id="lang-ar-btn"
            size="sm"
            onClick={() => onLangChange('ar')}
            className={`!rounded-full px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer select-none ${
              lang === 'ar'
                ? 'text-white border border-[#8B5CF6] !bg-[#8B5CF6]/30 shadow-[0_0_14px_rgba(139,92,246,0.5)] font-semibold'
                : 'text-white/70 hover:text-white border border-transparent hover:bg-white/[0.08]'
            }`}
          >
            AR
          </LiquidButton>
        </div>
      </aside>
    </>
  );
};

