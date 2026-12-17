import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface PaintProtectionSectionProps {
  onConsultProtection: (serviceId: string) => void;
}

interface ProtectionOption {
  id: string;
  serviceId: string;
  label: string;
  headline: string;
  summary: string;
  highlights: string[];
  image: string;
}

const PROTECTION_OPTIONS: ProtectionOption[] = [
  {
    id: 'gloss-ppf',
    serviceId: 'gloss-ppf',
    label: 'Gloss PPF',
    headline: 'Optical Mirror Armor',
    summary:
      'High-clarity self-healing polyurethane film that preserves deep factory gloss while absorbing highway stone chips, swirl abrasions, and parking scuffs.',
    highlights: [
      'Self-healing topcoat activates with ambient sunlight',
      'Non-yellowing optical clarity for dark & metallic paints',
      'Pre-cut chassis templates with seamlessly tucked edges',
    ],
    image: STUDIO_IMAGES.ppfShowcase,
  },
  {
    id: 'matte-ppf',
    serviceId: 'matte-ppf',
    label: 'Stealth Matte PPF',
    headline: 'Bespoke Frozen Satin Finish',
    summary:
      'Transforms factory glossy clearcoat into an unmistakable satin stealth aesthetic while delivering complete physical Paint Protection Film resilience.',
    highlights: [
      'Uniform satin sheen without altering factory paint',
      'Full stone-chip, scratch, and UV stain defense',
      'Reversible upgrade ideal for luxury SUVs & sedans',
    ],
    image: STUDIO_IMAGES.ppfShowcase,
  },
  {
    id: 'ceramic-graphene',
    serviceId: 'ceramic-coating',
    label: 'Ceramic & Graphene',
    headline: 'Hydrophobic Liquid Luminance',
    summary:
      'Multi-year SiO2 and carbon-lattice graphene matrices bond directly to clearcoat for effortless washing, UV protection, and intense reflective depth.',
    highlights: [
      'Tight hydrophobic water beading & mud release',
      'Enhanced heat dispersion reducing water spotting',
      'Available in multi-year studio protection packages',
    ],
    image: STUDIO_IMAGES.ceramicBeading,
  },
  {
    id: 'borophene',
    serviceId: 'borophene-coating',
    label: 'Borophene & Custom',
    headline: 'Flagship Surface Engineering',
    summary:
      'Our pinnacle 2D boron-lattice coating and colored TPU films engineered for owners seeking maximum chemical defense and bespoke visual presence.',
    highlights: [
      'Exceptional surface slickness and chemical resilience',
      'Multi-stage machine paint perfection prior to application',
      'Colored & custom PPF options available on consultation',
    ],
    image: STUDIO_IMAGES.hero,
  },
];

export const PaintProtectionSection: React.FC<PaintProtectionSectionProps> = ({
  onConsultProtection,
}) => {
  const [selectedId, setSelectedId] = useState<string>('gloss-ppf');
  const [sliderPos, setSliderPos] = useState<number>(52);

  const activeOption =
    PROTECTION_OPTIONS.find((item) => item.id === selectedId) || PROTECTION_OPTIONS[0];

  return (
    <section
      id="paint-protection"
      className="relative py-24 sm:py-32 bg-[#080808] border-t border-[#C6A15B]/20 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#C6A15B]" />
              <span className="text-xs tracking-[0.24em] uppercase text-[#D4AF65] font-medium">
                Signature Paint Protection
              </span>
            </div>
            <h2 className="font-serif font-normal text-[clamp(2.2rem,4.2vw,3.8rem)] leading-[1.06] text-[#F5F2EB] text-balance">
              PROTECT YOUR INVESTMENT.
              <br />
              <span className="gold-gradient-text italic">PERFECT YOUR FINISH.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#F5F2EB]/75 leading-relaxed">
              Whether you prefer crystal-clear Gloss PPF, frozen Stealth Matte PPF,
              Colored Custom films, or multi-year Ceramic, Graphene, and Borophene
              coatings, every installation is executed in our controlled Barnala studio.
            </p>
          </div>
        </div>

        {/* Interactive Protection Finish Selector */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {PROTECTION_OPTIONS.map((option) => {
            const active = option.id === activeOption.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSelectedId(option.id)}
                className={`px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase border transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#C6A15B] text-[#080808] border-[#C6A15B]'
                    : 'bg-[#111111] text-[#F5F2EB]/80 border-[#C6A15B]/25 hover:border-[#D4AF65]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Main Showcase Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* Interactive Before & After Paint Finish Comparison */}
          <div className="lg:col-span-7 relative border border-[#C6A15B]/30 bg-[#111111] overflow-hidden min-h-[340px] sm:min-h-[430px] select-none">
            {/* AFTER layer (Right / Underlying full image: TRUE WIPE Mirror Gloss) */}
            <div className="relative w-full h-full min-h-[340px] sm:min-h-[430px]">
              <StudioImage
                src={activeOption.image}
                alt={`${activeOption.label} finished vehicle in studio`}
                title={activeOption.label}
                className="w-full h-full object-cover object-center"
              />

              {/* BEFORE layer (Left clipped side showing weathered haze / dullness simulation) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <StudioImage
                  src={activeOption.image}
                  alt="Untreated weathered clearcoat before correction and protection"
                  title="Before Detailing"
                  className="w-full h-full object-cover object-center brightness-75 contrast-75 saturate-50 blur-[0.8px]"
                />
                {/* Subtle micro-swirl visual overlay for Before side */}
                <div
                  className="absolute inset-0 opacity-35 mix-blend-screen pointer-events-none"
                  style={{
                    backgroundImage:
                      'repeating-radial-gradient(circle at 48% 45%, transparent 0, transparent 14px, rgba(255,255,255,0.08) 15px, transparent 16px)',
                  }}
                />
              </div>

              {/* Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-[#D4AF65] shadow-[0_0_16px_rgba(212,175,101,0.7)] pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-[#080808] border border-[#D4AF65] flex items-center justify-center text-[#D4AF65]">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-4 left-4 bg-[#080808]/85 border border-[#C6A15B]/30 px-3 py-1 text-[11px] tracking-[0.16em] uppercase text-[#88847D] pointer-events-none">
                Before · Untreated Haze
              </div>
              <div className="absolute top-4 right-4 bg-[#080808]/85 border border-[#D4AF65]/50 px-3 py-1 text-[11px] tracking-[0.16em] uppercase text-[#D4AF65] pointer-events-none">
                After · {activeOption.label}
              </div>

              {/* Accessible Range Input for Keyboard & Touch Drag */}
              <input
                type="range"
                min={8}
                max={92}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Slide to compare before and after paint finish"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>
          </div>

          {/* Right Specifications & Consultation Panel */}
          <motion.div
            key={activeOption.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-5 bg-[#111111] border border-[#C6A15B]/25 p-7 sm:p-9 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#C6A15B] mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>{activeOption.label}</span>
              </div>

              <h3 className="font-serif text-3xl text-[#F5F2EB] mb-4">
                {activeOption.headline}
              </h3>

              <p className="text-sm text-[#F5F2EB]/80 leading-relaxed mb-7">
                {activeOption.summary}
              </p>

              <ul className="space-y-3.5 border-t border-[#C6A15B]/20 pt-6 mb-8">
                {activeOption.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-[#F5F2EB]/85"
                  >
                    <span className="w-1.5 h-1.5 bg-[#D4AF65] mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => onConsultProtection(activeOption.serviceId)}
                className="w-full gold-metallic-btn inline-flex items-center justify-center gap-2 py-3.5 px-6 text-xs font-semibold tracking-[0.18em] uppercase"
              >
                Book {activeOption.label} Consultation
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`${STUDIO_INFO.socials.whatsappBase}?text=${encodeURIComponent(
                  `Hello TRUE WIPE CAR WASH, I would like a consultation regarding ${activeOption.label} for my vehicle.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 text-xs font-semibold tracking-[0.16em] uppercase border border-[#C6A15B]/40 text-[#D4AF65] hover:border-[#D4AF65] hover:bg-[#C6A15B]/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Ask a Protection Specialist
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
