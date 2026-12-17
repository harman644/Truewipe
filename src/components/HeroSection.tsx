import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  onExploreServices: () => void;
  onBookDetailing: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreServices,
  onBookDetailing,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen w-full flex items-end pb-20 sm:pb-24 pt-28 overflow-hidden bg-[#080808]"
    >
      {/* Background Studio Image with Slow Cinematic Zoom & Parallax */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 pointer-events-none"
      >
        <motion.div
          initial={{ scale: 1.09 }}
          animate={{ scale: 1.01 }}
          transition={{ duration: 10, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <StudioImage
            src={STUDIO_IMAGES.hero}
            alt="Obsidian black luxury Range Rover SUV inside TRUE WIPE CAR WASH detailing studio"
            title="TRUE WIPE CAR WASH"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Measured Contrast Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/55 to-[#080808]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/45 to-transparent" />
      </motion.div>

      {/* Main Hero Editorial Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-[1280px] mx-auto w-full px-5 sm:px-8"
      >
        <div className="max-w-3xl">
          {/* Studio Regional Kicker & Animated Gold Accent Line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 mb-6"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-[#D4AF65] to-[#C6A15B]/30"
            />
            <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-[#D4AF65] font-medium">
              {STUDIO_INFO.brandName} · {STUDIO_INFO.shortAddress}
            </p>
          </motion.div>

          {/* Hero Statement Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-normal text-[clamp(2.6rem,5.5vw,5rem)] leading-[1.03] tracking-[0.02em] text-[#F5F2EB] text-balance mb-6"
          >
            BEYOND CLEAN.
            <br />
            <span className="gold-gradient-text italic font-medium">
              BEYOND ORDINARY.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#F5F2EB]/85 max-w-2xl leading-relaxed mb-9 font-normal tracking-[0.01em]"
          >
            Precision detailing. Exceptional shine. Lasting protection. Experience
            premium automotive care at TRUE WIPE CAR WASH.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onBookDetailing}
              className="gold-metallic-btn inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
            >
              Book Your Detailing
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase border border-[#F5F2EB]/30 text-[#F5F2EB] hover:border-[#D4AF65] hover:text-[#D4AF65] bg-[#080808]/40 backdrop-blur-sm transition-all duration-200 whitespace-nowrap"
            >
              Explore Our Services
            </button>
          </motion.div>
        </div>

        {/* Bottom Studio Hours & Scroll Indicator Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-14 pt-6 border-t border-[#C6A15B]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#88847D]"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 tracking-wider">
            <span className="text-[#F5F2EB]/90">{STUDIO_INFO.hours}</span>
            <span aria-hidden="true" className="text-[#C6A15B]">·</span>
            <span>Sanghera, Barnala, Punjab</span>
            <span aria-hidden="true" className="text-[#C6A15B]">·</span>
            <span className="font-mono tabular-nums text-[#D4AF65]">
              99214-00015 / 99151-07272
            </span>
          </div>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 uppercase tracking-[0.2em] text-[11px] text-[#D4AF65] hover:text-[#F5F2EB] transition-colors self-start sm:self-auto"
          >
            <span>Scroll to Studio</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};
