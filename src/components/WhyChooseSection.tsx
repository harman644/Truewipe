import React from 'react';
import { motion } from 'framer-motion';
import { WHY_CHOOSE_PILLARS } from '../data/studioData';

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-[#0B0B0B] border-t border-[#C6A15B]/15">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-10 bg-[#C6A15B]" />
            <span className="text-xs tracking-[0.24em] uppercase text-[#D4AF65] font-medium">
              The TRUE WIPE Standard
            </span>
          </div>
          <h2 className="font-serif font-normal text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.08] text-[#F5F2EB] text-balance">
            EXCELLENCE IN
            <br />
            <span className="gold-gradient-text italic">EVERY DETAIL.</span>
          </h2>
        </div>

        {/* Asymmetric Luxury Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`bg-[#111111] border border-[#C6A15B]/20 hover:border-[#D4AF65]/60 p-7 transition-colors flex flex-col justify-between ${
                idx === 0 ? 'lg:col-span-2 bg-gradient-to-br from-[#141414] to-[#0D0D0D]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#D4AF65] tabular-nums">
                    {pillar.number}
                  </span>
                  <span className="h-[1px] w-12 bg-[#C6A15B]/35" />
                </div>
                <h3 className="font-serif text-2xl text-[#F5F2EB] mb-3 leading-snug">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-sm text-[#88847D] leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
