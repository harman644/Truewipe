import React from 'react';
import { motion } from 'framer-motion';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { BrandEmblem } from './BrandEmblem';
import { StudioImage } from './StudioImage';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#080808] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Asymmetric Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex"
          >
            <div className="relative w-full h-[420px] sm:h-[520px] lg:h-full min-h-[460px] overflow-hidden border border-[#C6A15B]/25 bg-[#111111]">
              <StudioImage
                src={STUDIO_IMAGES.about}
                alt="Master automotive detailer hand-buffing glossy black paintwork under studio lighting"
                title="Precision Craftsmanship"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-[#C6A15B]/30 pt-4">
                <span className="text-xs tracking-[0.2em] uppercase text-[#D4AF65]">
                  Barnala Flagship Studio
                </span>
                <span className="text-xs text-[#F5F2EB]/80">Raikot Road, Sanghera</span>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Brand Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-10 bg-[#C6A15B]" />
                <span className="text-xs tracking-[0.24em] uppercase text-[#D4AF65] font-medium">
                  The Philosophy
                </span>
              </div>

              <h2 className="font-serif font-normal text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.08] text-[#F5F2EB] text-balance mb-7">
                WHERE DETAIL
                <br />
                <span className="gold-gradient-text italic">MEETS PERFECTION.</span>
              </h2>

              <p className="text-base sm:text-lg text-[#F5F2EB]/85 leading-relaxed max-w-2xl mb-8">
                At TRUE WIPE CAR WASH, we believe every vehicle deserves exceptional care.
                From precision washing to advanced paint protection, our team combines
                professional techniques, premium products, and attention to detail to bring
                out the best in every automobile.
              </p>

              {/* Editorial Ivory Contrast Statement Block */}
              <div className="bg-[#F5F2EB] text-[#080808] p-7 sm:p-9 my-8 border border-[#C6A15B]/40">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="font-serif text-2xl sm:text-3xl leading-[1.2] tracking-tight font-medium text-[#080808]">
                      “WE DON’T JUST WASH CARS.
                      <br />
                      WE PRESERVE THEIR BEAUTY.”
                    </p>
                    <p className="mt-4 text-xs tracking-[0.18em] uppercase text-[#5C5549] font-medium">
                      {STUDIO_INFO.brandName} · {STUDIO_INFO.shortAddress}
                    </p>
                  </div>
                  <BrandEmblem size={52} className="shrink-0 hidden sm:block" />
                </div>
              </div>
            </div>

            {/* Studio Standards Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#C6A15B]/20">
              <div>
                <p className="font-serif text-2xl text-[#D4AF65] mb-1">pH-Neutral</p>
                <p className="text-xs text-[#88847D] leading-relaxed">
                  Clearcoat-safe chemistry & filtered water on every wash bay
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#D4AF65] mb-1">40+ Services</p>
                <p className="text-xs text-[#88847D] leading-relaxed">
                  Complete car wash, deep detailing, correction, PPF & coatings
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#D4AF65] mb-1">Dedicated Bays</p>
                <p className="text-xs text-[#88847D] leading-relaxed">
                  Calibrated high-CRI lighting for swirl-free optical perfection
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
