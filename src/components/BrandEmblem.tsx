import React from 'react';

interface BrandEmblemProps {
  size?: number;
  className?: string;
}

/**
 * Bespoke TRUE WIPE CAR WASH black-and-gold circular emblem:
 * Obsidian field, metallic gold rings, subtle crown crest, and central TW monogram.
 */
export const BrandEmblem: React.FC<BrandEmblemProps> = ({ size = 44, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="TRUE WIPE CAR WASH Emblem"
    >
      <defs>
        <linearGradient id="twGoldGrad" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E6C4" />
          <stop offset="45%" stopColor="#D4AF65" />
          <stop offset="100%" stopColor="#9C7838" />
        </linearGradient>
        <radialGradient id="twObsidianBg" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#1A1A1A" />
          <stop offset="100%" stopColor="#070707" />
        </radialGradient>
      </defs>

      {/* Outer black circular seal & metallic gold border */}
      <circle cx="60" cy="60" r="57" fill="url(#twObsidianBg)" stroke="url(#twGoldGrad)" strokeWidth="2.4" />
      <circle cx="60" cy="60" r="51" stroke="url(#twGoldGrad)" strokeWidth="0.9" strokeOpacity="0.65" />

      {/* Royal crown crest at top */}
      <path
        d="M44 35L47.5 23L54.5 29.5L60 20L65.5 29.5L72.5 23L76 35H44Z"
        stroke="url(#twGoldGrad)"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="url(#twGoldGrad)"
        fillOpacity="0.16"
      />
      <line x1="45" y1="38.5" x2="75" y2="38.5" stroke="url(#twGoldGrad)" strokeWidth="1.4" strokeLinecap="round" />

      {/* Central architectural TW monogram */}
      <path
        d="M31 49H56M43.5 49V76"
        stroke="url(#twGoldGrad)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M55 51L62.5 76L70 57L77.5 76L86 51"
        stroke="url(#twGoldGrad)"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Sleek automotive silhouette contour arc */}
      <path
        d="M27 83C42 78.5 78 78.5 93 83"
        stroke="url(#twGoldGrad)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M37 87.5H83"
        stroke="url(#twGoldGrad)"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
};
