import React from 'react';
import { RizmLogotype } from './RizmLogo';
import { LiquidButton } from '@/components/ui/liquid-glass-button';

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
    <header className="w-full pt-5 sm:pt-7 relative z-50 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
      {/* 3-Section Header Bar: Left (Rizm Logo) | Center (Nav Capsule) | Right (Language Capsule) */}
      <div className="w-full flex items-center justify-between relative min-h-[48px]">
        {/* Left: Official Rizm Logo (aligned with main title) */}
        <div className="flex items-center z-10">
          <RizmLogotype
            height={26}
            onClick={() => onNavigate('home')}
            className="cursor-pointer hover:opacity-90 transition-opacity"
          />
        </div>

        {/* Center: Liquid Glass Navigation Capsule */}
        <div className="md:absolute md:left-1/2 md:-translate-x-1/2 flex items-center justify-center">
          <nav
            id="top-centered-navbar"
            aria-label="Main Navigation"
            className="rounded-full bg-black/40 backdrop-blur-2xl border border-white/20 p-1 sm:p-1.5 flex items-center gap-1 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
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
                  className={`!rounded-full px-4 py-1.5 sm:px-6 sm:py-2 text-xs sm:text-base font-normal tracking-normal transition-all duration-300 cursor-pointer whitespace-nowrap select-none flex items-center justify-center ${
                    isActive
                      ? 'text-white border border-[#8B5CF6] !bg-[#8B5CF6]/20 shadow-[0_0_16px_rgba(139,92,246,0.5),inset_0_0_8px_rgba(139,92,246,0.25)] font-medium'
                      : 'text-white/80 hover:text-white border border-transparent hover:bg-white/[0.06]'
                  }`}
                >
                  <span>{label}</span>
                </LiquidButton>
              );
            })}
          </nav>
        </div>

        {/* Right: English / Arabic Toggle Switch in Liquid Glass */}
        <div className="flex items-center z-10">
          <div
            id="lang-toggle-capsule"
            aria-label="Language Selector"
            className="rounded-full bg-black/40 backdrop-blur-2xl border border-white/20 p-1 sm:p-1.5 flex items-center gap-1 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
          >
            <LiquidButton
              type="button"
              id="lang-en-btn"
              size="sm"
              onClick={() => onLangChange('en')}
              className={`!rounded-full px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer select-none ${
                lang === 'en'
                  ? 'text-white border border-[#8B5CF6] !bg-[#8B5CF6]/25 shadow-[0_0_12px_rgba(139,92,246,0.45)]'
                  : 'text-white/70 hover:text-white border border-transparent hover:bg-white/[0.06]'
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
                  ? 'text-white border border-[#8B5CF6] !bg-[#8B5CF6]/25 shadow-[0_0_12px_rgba(139,92,246,0.45)]'
                  : 'text-white/70 hover:text-white border border-transparent hover:bg-white/[0.06]'
              }`}
            >
              AR
            </LiquidButton>
          </div>
        </div>
      </div>
    </header>
  );
};

