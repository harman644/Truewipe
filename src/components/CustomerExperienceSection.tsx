import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { FAQS, STUDIO_INFO } from '../data/studioData';

interface CustomerExperienceSectionProps {
  onBookNow: () => void;
}

export const CustomerExperienceSection: React.FC<CustomerExperienceSectionProps> = ({
  onBookNow,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section className="py-24 sm:py-32 bg-[#080808] border-t border-[#C6A15B]/15">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Concierge & Consultation Actions */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#C6A15B]" />
              <span className="text-xs tracking-[0.24em] uppercase text-[#D4AF65] font-medium">
                Client Concierge
              </span>
            </div>

            <h2 className="font-serif font-normal text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.08] text-[#F5F2EB] text-balance mb-6">
              TAILORED GUIDANCE.
              <br />
              <span className="gold-gradient-text italic">EFFORTLESS CARE.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#F5F2EB]/75 leading-relaxed mb-8">
              Unsure whether your vehicle needs a single-stage polish, multi-year
              Graphene coating, or full Stealth Matte PPF? Speak directly with our
              detailing team for an honest studio assessment.
            </p>

            <div className="space-y-3">
              <a
                href={`${STUDIO_INFO.socials.whatsappBase}?text=${encodeURIComponent(
                  'Hello TRUE WIPE CAR WASH, I would like a detailing consultation for my vehicle.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full gold-metallic-btn flex items-center justify-between px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Consultation
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={`tel:${STUDIO_INFO.phones[0].raw}`}
                className="w-full flex items-center justify-between px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase border border-[#C6A15B]/40 text-[#D4AF65] hover:bg-[#C6A15B]/10 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="w-4 h-4" />
                  Call to Book · {STUDIO_INFO.phones[0].display}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onBookNow}
                className="w-full flex items-center justify-between px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase border border-[#C6A15B]/20 text-[#F5F2EB]/85 hover:border-[#D4AF65] hover:text-[#D4AF65] transition-colors"
              >
                <span>Submit Online Booking Request</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Frequently Asked Questions */}
          <div className="lg:col-span-7">
            <h3 className="font-serif text-2xl text-[#D4AF65] mb-6">
              Frequently Asked Questions
            </h3>

            <div className="divide-y divide-[#C6A15B]/20 border-y border-[#C6A15B]/20">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.q} className="py-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                    >
                      <span className="font-serif text-xl text-[#F5F2EB] group-hover:text-[#D4AF65] transition-colors">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#C6A15B] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-sm text-[#88847D] leading-relaxed pr-8">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
