import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackVariant?: 'hero' | 'card' | 'avatar';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'card',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (fallbackVariant === 'avatar') {
      const initials = (fallbackLabel || alt)
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

      return (
        <div
          aria-label={alt}
          className={`${className} flex items-center justify-center bg-light-surface-variant text-light-primary font-label text-label-md font-bold select-none`}
        >
          {initials}
        </div>
      );
    }

    if (fallbackVariant === 'hero') {
      return (
        <div
          aria-label={alt}
          className={`${className} bg-gradient-to-br from-matte-slate via-dark-surface-container-high to-dark-on-primary/40`}
        />
      );
    }

    return (
      <div
        aria-label={alt}
        className={`${className} flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-dark-surface-container-low to-matte-slate text-dark-on-surface-variant`}
      >
        <Dumbbell className="w-8 h-8 text-dark-primary" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="font-mono text-label-sm px-4 text-center">{fallbackLabel}</span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
