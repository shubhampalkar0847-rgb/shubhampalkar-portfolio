import React from 'react';
import { getMediaDimensions, withBase } from '../lib/paths';

interface PictureReactProps {
  base: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  draggable?: boolean;
}

export const PictureReact: React.FC<PictureReactProps> = ({
  base,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  draggable,
}) => {
  const { width, height } = getMediaDimensions(base);
  const avifSrc = withBase(`${base}.avif`);
  const webpSrc = withBase(`${base}.webp`);

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={avifSrc} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrc} sizes={sizes} />
      <img
        src={webpSrc}
        alt={alt}
        width={width}
        height={height}
        className={imgClassName}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        draggable={draggable}
      />
    </picture>
  );
};
