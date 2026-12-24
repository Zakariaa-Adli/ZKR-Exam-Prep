'use client';

import Image from 'next/image';

interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
  compact?: boolean;
}

/**
 * Official ZKR monogram rendered from `public/logo/ZKR-Monochrome Black.jpg`.
 * Uses blend modes so the exact monochrome mark integrates cleanly on both light and dark surfaces.
 */
export function BrandLogo({ size = 30, showWordmark = true, compact = false }: BrandLogoProps) {
  return (
    <span className="brand-lockup">
      <span
        className="brand-mark-frame"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <Image
          src="/logo/ZKR-Monochrome Black.jpg"
          alt="ZKR ExamPrep"
          width={size}
          height={size}
          className="brand-mark-img"
          priority
        />
      </span>
      {showWordmark && (
        <span className="brand-text">
          <span className="brand-name-strong">ZKR</span>
          <span className="brand-name-light">ExamPrep</span>
          {!compact && <span className="brand-tag">Verified</span>}
        </span>
      )}
    </span>
  );
}
