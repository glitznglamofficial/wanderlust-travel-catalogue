import { useEffect, useState } from 'react';
import { IMAGE_FALLBACKS } from '../data/wanderlustData';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackSrc?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
  sizes?: string;
  srcSet?: string;
  decorative?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackSrc,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  width,
  height,
  sizes,
  srcSet,
  decorative = false,
}: ResilientImageProps) {
  const [failedStage, setFailedStage] = useState<'none' | 'fallback' | 'empty'>('none');
  const resolvedFallback = fallbackSrc ?? IMAGE_FALLBACKS[src];

  useEffect(() => {
    setFailedStage('none');
  }, [src]);

  const activeSrc = failedStage === 'fallback' && resolvedFallback ? resolvedFallback : src;

  const handleError = () => {
    if (failedStage === 'none' && resolvedFallback && resolvedFallback !== src) {
      setFailedStage('fallback');
    } else {
      setFailedStage('empty');
    }
  };

  if (failedStage === 'empty') {
    return (
      <div
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : alt}
        aria-hidden={decorative ? true : undefined}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-deep-navy via-light-primary-container to-light-secondary text-dark-on-surface p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl text-dark-secondary mb-2" aria-hidden="true">
          landscape
        </span>
        {!decorative && (
          <span className="font-mono text-mono-sm text-dark-on-surface-variant max-w-xs">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={decorative ? '' : alt}
      aria-hidden={decorative ? true : undefined}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      width={width}
      height={height}
      sizes={sizes}
      srcSet={srcSet}
      onError={handleError}
      className={className}
    />
  );
}
