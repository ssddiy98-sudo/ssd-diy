import { useState } from 'react';
import { BiIcon } from './BiIcon';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  scale?: number;
  fit?: 'cover' | 'contain';
  studioBlend?: boolean;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  scale = 1,
  fit = 'cover',
  studioBlend = false,
  loading = 'lazy',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#F7F5F0] via-[#FFFEFA] to-[#70258F]/10 flex flex-col items-center justify-center p-4 text-center"
        role="img"
        aria-label={alt}
      >
        <BiIcon name="palette" className="text-3xl text-[#70258F]/60 mb-2" />
        <span className="text-xs font-medium text-[#102C59]/80 line-clamp-2">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  const fitClass = fit === 'contain' ? 'object-contain p-3 sm:p-3.5' : 'object-cover';
  const blendClass = studioBlend ? 'mix-blend-multiply' : '';

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{
        objectPosition,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
      }}
      className={`w-full h-full ${fitClass} ${blendClass} ${className}`}
    />
  );
}
