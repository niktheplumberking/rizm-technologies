import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { LanguageType } from './Navbar';

const LOGO_IMAGES = [
  {
    name: 'Court Hub',
    src: '/ChatGPT Image Aug 30, 2026, 08_41_26 PM.png',
  },
  {
    name: 'Partner Logo 2',
    src: '/ChatGPT Image Aug 30, 2026, 08_41_39 PM.png',
  },
  {
    name: 'Partner Logo 3',
    src: '/ChatGPT Image Aug 30, 2026, 08_41_43 PM.png',
  },
  {
    name: 'Partner Logo 4',
    src: '/ChatGPT Image Aug 30, 2026, 08_41_48 PM.png',
  },
  {
    name: 'Partner Logo 5',
    src: '/ChatGPT Image Aug 30, 2026, 08_41_51 PM.png',
  },
  {
    name: 'Brain Tech Logo',
    src: '/ChatGPT Image Aug 30, 2026, 08_49_47 PM.png',
  },
];

interface LogoMarqueeProps {
  lang?: LanguageType;
}

export const LogoMarquee: React.FC<LogoMarqueeProps> = ({ lang = 'en' }) => {
  const isArabic = lang === 'ar';
  const { scrollY } = useScroll();
  const rawY = useTransform(scrollY, [0, 400], [0, 20]);
  const smoothY = useSpring(rawY, { damping: 25, stiffness: 120 });

  const renderLogoSequence = (isAriaHidden = false) => (
    <div
      className="flex items-center gap-12 sm:gap-16 md:gap-20 shrink-0 pr-12 sm:pr-16 md:pr-20 py-1"
      aria-hidden={isAriaHidden ? 'true' : undefined}
    >
      {LOGO_IMAGES.map((logo, index) => (
        <div
          key={`${logo.name}-${index}-${isAriaHidden ? 'dup' : 'orig'}`}
          className="flex items-center justify-center h-12 sm:h-14 md:h-16 shrink-0 select-none"
        >
          <img
            src={logo.src}
            alt={isAriaHidden ? '' : logo.name}
            className="max-h-11 sm:max-h-13 md:max-h-14 w-auto max-w-[170px] sm:max-w-[205px] md:max-w-[240px] object-contain opacity-80 hover:opacity-100 transition-opacity duration-200 pointer-events-none select-none brightness-100"
            loading="eager"
            decoding="async"
            draggable={false}
          />
        </div>
      ))}
    </div>
  );

  return (
    <motion.div
      style={{ y: smoothY }}
      className="w-full pb-8 sm:pb-10 relative z-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
        {/* Left side: Trust Label */}
        <div
          id="marquee-label"
          className={`text-[#F5F3EE]/60 text-xs sm:text-sm font-normal leading-snug shrink-0 select-none ${
            isArabic ? 'text-center lg:text-right' : 'text-center lg:text-left'
          }`}
        >
          {isArabic ? (
            <>
              <span>موثوق من قِبل كبرى الشركات</span>
              <br className="hidden lg:inline" />
              <span className="lg:inline"> في جميع أنحاء المنطقة</span>
            </>
          ) : (
            <>
              <span>Relied on by brands</span>
              <br className="hidden lg:inline" />
              <span className="lg:inline"> across the region</span>
            </>
          )}
        </div>

        {/* Right side: Infinite Scrolling Seamless Logo Marquee */}
        <div className="relative overflow-hidden w-full flex-1 [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]">
          <div className="animate-marquee flex items-center w-max">
            {/* Primary accessible sequence */}
            {renderLogoSequence(false)}
            {/* Exactly identical duplicate sequence for 100% seamless infinite loop */}
            {renderLogoSequence(true)}
          </div>
        </div>
      </div>
    </motion.div>
  );
};


