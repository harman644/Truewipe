import React from 'react';
import { MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

export const WhatsAppFloat: React.FC = () => {
  return (
    <a
      href={`${STUDIO_INFO.socials.whatsappBase}?text=${encodeURIComponent(
        'Hello TRUE WIPE CAR WASH, I would like to inquire about detailing and car wash services.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with TRUE WIPE CAR WASH"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 bg-[#111111]/95 border border-[#C6A15B]/70 text-[#D4AF65] hover:bg-[#C6A15B] hover:text-[#080808] shadow-xl backdrop-blur-md transition-all duration-200"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-[0.15em] uppercase whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};
