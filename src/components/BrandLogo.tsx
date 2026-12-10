import { useState } from 'react';

interface BrandLogoProps {
  /** Optional path to the official uploaded NAVAYORA logo image (e.g. "/navayora-logo.png"). */
  logoSrc?: string;
  className?: string;
}

export function BrandLogo({ logoSrc, className = '' }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  if (logoSrc && !imageError) {
    return (
      <img
        src={logoSrc}
        alt="NAVAYORA"
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={`h-8 w-auto object-contain select-none ${className}`}
      />
    );
  }

  return (
    <span
      className={`font-display text-lg sm:text-xl font-bold tracking-[0.16em] text-[#111827] dark:text-white whitespace-nowrap shrink-0 select-none transition-colors duration-200 ${className}`}
    >
      NAVAYORA
    </span>
  );
}
