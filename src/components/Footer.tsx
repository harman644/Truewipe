import React from 'react';
import { Facebook, Instagram, MessageCircle, Phone } from 'lucide-react';
import { SERVICE_CATEGORIES, STUDIO_INFO } from '../data/studioData';
import { BrandEmblem } from './BrandEmblem';

interface FooterProps {
  onSelectCategory: (category: (typeof SERVICE_CATEGORIES)[number]) => void;
  onOpenPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenPortal }) => {
  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060606] border-t border-[#C6A15B]/25 text-[#F5F2EB]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        {/* Top Brand Statement Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-12 border-b border-[#C6A15B]/20">
          <div className="flex items-center gap-4">
            <BrandEmblem size={56} className="shrink-0" />
            <div>
              <p className="font-serif text-2xl tracking-[0.16em] text-[#F5F2EB]">
                {STUDIO_INFO.brandName}
              </p>
              <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF65] mt-1">
                TRUE WIPE — DRIVEN BY DETAIL. DEFINED BY SHINE.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={STUDIO_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TRUE WIPE Instagram"
              className="w-10 h-10 border border-[#C6A15B]/30 flex items-center justify-center text-[#F5F2EB]/80 hover:text-[#D4AF65] hover:border-[#D4AF65] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={STUDIO_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TRUE WIPE Facebook"
              className="w-10 h-10 border border-[#C6A15B]/30 flex items-center justify-center text-[#F5F2EB]/80 hover:text-[#D4AF65] hover:border-[#D4AF65] transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={STUDIO_INFO.socials.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TRUE WIPE WhatsApp"
              className="w-10 h-10 border border-[#C6A15B]/30 flex items-center justify-center text-[#F5F2EB]/80 hover:text-[#D4AF65] hover:border-[#D4AF65] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12 border-b border-[#C6A15B]/15">
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#D4AF65] font-semibold mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#88847D]">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About True Wipe', href: '#about' },
                { label: 'Services Menu', href: '#services' },
                { label: 'Paint Protection', href: '#paint-protection' },
                { label: 'Studio Gallery', href: '#gallery' },
                { label: 'Book Detailing', href: '#booking' },
                { label: 'Contact & Location', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="hover:text-[#F5F2EB] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#D4AF65] font-semibold mb-4">
              Service Divisions
            </h3>
            <ul className="space-y-2.5 text-sm text-[#88847D]">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="text-left hover:text-[#F5F2EB] transition-colors"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#D4AF65] font-semibold mb-4">
              Booking Contact
            </h3>
            <div className="space-y-2.5 text-sm text-[#88847D]">
              {STUDIO_INFO.phones.map((p) => (
                <a
                  key={p.raw}
                  href={`tel:${p.raw}`}
                  className="flex items-center gap-2 font-mono text-[#F5F2EB]/90 hover:text-[#D4AF65] tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C6A15B]" />
                  {p.display}
                </a>
              ))}
              <p className="pt-2 text-xs text-[#88847D]">
                Hours: {STUDIO_INFO.hours}
                <br />
                {STUDIO_INFO.daysOpen}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#D4AF65] font-semibold mb-4">
              Studio Location
            </h3>
            <p className="text-sm text-[#F5F2EB]/85 leading-relaxed mb-4">
              {STUDIO_INFO.address}
            </p>
            <button
              type="button"
              onClick={onOpenPortal}
              className="text-xs tracking-[0.16em] uppercase text-[#D4AF65] hover:underline underline-offset-4"
            >
              Studio Booking Portal
            </button>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#88847D]">
          <p>© {new Date().getFullYear()} {STUDIO_INFO.brandName}. All rights reserved.</p>
          <p>Raikot Road, Sanghera, Barnala, Punjab, India</p>
        </div>
      </div>
    </footer>
  );
};
