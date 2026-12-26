import React, { useState } from 'react';
import { Building2 } from 'lucide-react';
import { safeAssetOrHttpUrl } from '../lib/validation';

interface CampusImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function CampusImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'Image placeholder',
  loading = 'lazy',
}: CampusImageProps) {
  const [failed, setFailed] = useState(false);
  const validSrc = safeAssetOrHttpUrl(src);

  if (!validSrc || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2342]/10 via-[#F8F9FC] to-[#B88A2E]/15 text-navy p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 text-navy/40 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-ink-muted">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={validSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
