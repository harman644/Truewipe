import React, { useState } from 'react';
import { BrandEmblem } from './BrandEmblem';

interface StudioImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export const StudioImage: React.FC<StudioImageProps> = ({
  src,
  alt,
  title,
  className = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#141414] via-[#0B0B0B] to-[#1A1610] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandEmblem size={48} className="opacity-75 mb-3" />
        <span className="font-serif text-sm tracking-wide text-[#D4AF65]">
          {title || 'TRUE WIPE CAR WASH'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
