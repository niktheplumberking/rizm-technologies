import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface Brand {
  name: string;
  letter: string;
}

const BRANDS: Brand[] = [
  { name: 'Vortex', letter: 'V' },
  { name: 'Nimbus', letter: 'N' },
  { name: 'Prysma', letter: 'P' },
  { name: 'Cirrus', letter: 'C' },
  { name: 'Kynder', letter: 'K' },
  { name: 'Halcyn', letter: 'H' },
];

export const LogoMarquee: React.FC = () => {
  // Duplicated list for seamless infinite loop (0% to -50%)
  const marqueeItems = [...BRANDS, ...BRANDS];

  const { scrollY } = useScroll();
  const rawY = useTransform(scrollY, [0, 400], [0, 20]);
  const smoothY = useSpring(rawY, { damping: 25, stiffness: 120 });

  return (
    <motion.div
      style={{ y: smoothY }}
      className="w-full pb-8 sm:pb-10 relative z-20 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-6 md:gap-12">
        {/* Left side: Static Text */}
        <div
          id="marquee-label"
          className="text-[#F5F3EE]/50 text-xs sm:text-sm font-normal leading-tight text-center md:text-left shrink-0 select-none"
        >
          <span>Relied on by brands</span>
          <br className="hidden md:inline" />
          <span className="md:inline"> across the region</span>
        </div>

        {/* Right side: Infinite Scrolling Marquee */}
        <div
          className="relative overflow-hidden w-full flex-1 [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <div className="animate-marquee flex items-center gap-14 sm:gap-16 py-1">
            {marqueeItems.map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="flex items-center gap-3 shrink-0 select-none opacity-80 hover:opacity-100 transition-opacity"
              >
                {/* RIZM Styled Mark badge */}
                <div
                  className="w-6 h-6 rounded-md bg-[#141B3A] border border-[#F5F3EE]/15 flex items-center justify-center text-xs font-mono font-bold text-[#F5F3EE] shadow-sm shrink-0"
                >
                  <span className="leading-none text-[11px]">
                    {brand.letter}
                  </span>
                </div>

                {/* Brand Name */}
                <span className="text-sm sm:text-base font-medium text-[#F5F3EE] tracking-tight whitespace-nowrap">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

