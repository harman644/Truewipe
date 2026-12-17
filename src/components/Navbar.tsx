import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { BrandEmblem } from './BrandEmblem';
import { STUDIO_INFO } from '../data/studioData';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Paint Protection', href: '#paint-protection' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080808]/95 backdrop-blur-md border-b border-[#C6A15B]/20 py-3'
            : 'bg-gradient-to-b from-[#080808]/85 to-transparent py-4'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Lockup */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF65]"
          >
            <BrandEmblem size={38} className="transition-transform duration-300 group-hover:scale-105" />
            <span className="font-serif text-lg sm:text-xl tracking-[0.18em] font-semibold text-[#F5F2EB] whitespace-nowrap">
              TRUE WIPE
            </span>
          </a>

          {/* Zone 2: Clean Typography Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="relative py-1 text-[13px] font-medium tracking-[0.12em] uppercase text-[#F5F2EB]/85 hover:text-[#D4AF65] transition-colors whitespace-nowrap shrink-0 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#D4AF65] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Gold-Outline CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase border border-[#C6A15B] text-[#D4AF65] hover:bg-[#C6A15B] hover:text-[#080808] transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF65]"
            >
              Book Detailing
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#C6A15B]/35 text-[#F5F2EB] hover:border-[#D4AF65] hover:text-[#D4AF65] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-lg flex flex-col justify-between p-6 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#C6A15B]/20 pb-4">
              <div className="flex items-center gap-3">
                <BrandEmblem size={36} />
                <span className="font-serif text-lg tracking-[0.18em] text-[#F5F2EB]">
                  TRUE WIPE
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 flex items-center justify-center border border-[#C6A15B]/35 text-[#F5F2EB]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto py-8" aria-label="Mobile">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.25 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="font-serif text-3xl tracking-wide text-[#F5F2EB] hover:text-[#D4AF65] transition-colors py-1"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-[#C6A15B]/20 pt-5 space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="w-full gold-metallic-btn py-3.5 text-xs font-semibold tracking-[0.18em] uppercase"
              >
                Book Your Detailing
              </button>
              <div className="flex items-center justify-between text-xs text-[#88847D]">
                <span>{STUDIO_INFO.shortAddress}</span>
                <a
                  href={`tel:${STUDIO_INFO.phones[0].raw}`}
                  className="inline-flex items-center gap-1.5 text-[#D4AF65] font-mono tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {STUDIO_INFO.phones[0].display}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
