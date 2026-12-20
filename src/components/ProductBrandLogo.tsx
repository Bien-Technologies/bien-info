import React from 'react';

export type ProductId = 'elevate' | 'vitalis';

interface ProductBrandLogoProps {
  product: ProductId;
  variant?: 'light' | 'dark' | 'symbol';
  height?: number;
  eager?: boolean;
  decorative?: boolean;
}

export function ProductBrandLogo({
  product,
  variant = 'light',
  height = 36,
  eager = false,
  decorative = false,
}: ProductBrandLogoProps) {
  const loading = eager ? 'eager' : 'lazy';

  if (variant === 'symbol') {
    const src =
      product === 'elevate'
          ? '/brand/bienelevate-symbol.png'
          : '/brand/vitalis-symbol.png';
    const alt = decorative
      ? ''
      : product === 'elevate'
          ? 'Bien Elevate symbol'
          : 'Bien Vitalis symbol';
    const w = product === 'vitalis' ? Math.round(height * 1.38) : Math.round(height * 1.05);

    return (
      <img
        src={src}
        alt={alt}
        aria-hidden={decorative ? true : undefined}
        width={w}
        height={height}
        style={{ height: `${height}px`, width: 'auto', objectFit: 'contain' }}
        loading={loading}
        decoding="async"
      />
    );
  }

  if (product === 'elevate') {
    const src = variant === 'dark' ? '/brand/bienelevate-logo-dark.png' : '/brand/bienelevate-logo.png';
    return (
      <img
        src={src}
        alt="Bien Elevate"
        width={Math.round(height * 2.2)}
        height={height}
        style={{ height: `${height}px`, width: 'auto', objectFit: 'contain' }}
        loading={loading}
        decoding="async"
      />
    );
  }

  const src = variant === 'dark' ? '/brand/vitalis-logo-dark.png' : '/brand/vitalis-logo.png';
  return (
      <img
        src={src}
        alt="Bien Vitalis"
        width={Math.round(height * 2.54)}
        height={height}
        style={{ height: `${height}px`, width: 'auto', objectFit: 'contain' }}
        loading={loading}
        decoding="async"
      />
    );
}
