import React from 'react';

export type ProductId = 'skilluna' | 'elevate' | 'vitalis';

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
      product === 'skilluna'
        ? '/brand/skilluna-symbol.png'
        : product === 'elevate'
          ? '/brand/bienelevate-symbol.png'
          : '/brand/vitalis-symbol.png';
    const alt = decorative
      ? ''
      : product === 'skilluna'
        ? 'Bien Skilluna symbol'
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

  if (product === 'vitalis') {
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

  // Bien Skilluna lockup: authentic extracted symbol + exact official BIEN wordmark geometry
  const isDark = variant === 'dark';
  const bienColor = isDark ? '#FFFFFF' : '#0C3178';
  const subColor = isDark ? '#B9BCC6' : '#6D6E70';
  const divColor = isDark ? 'rgba(255, 255, 255, 0.72)' : '#0C3178';
  const symH = height;
  const bienSvgH = Math.round(height * 0.48);
  const subSize = Math.max(11, Math.round(height * 0.34));

  return (
    <span
      className="skilluna-brand-lockup"
      style={{ height: `${height}px`, gap: `${Math.round(height * 0.24)}px` }}
      role="img"
      aria-label="Bien Skilluna"
    >
      <img
        src="/brand/skilluna-symbol.png"
        alt=""
        width={Math.round(symH * 1.04)}
        height={symH}
        style={{ height: `${symH}px`, width: 'auto', objectFit: 'contain' }}
        loading={loading}
        decoding="async"
      />
      <span
        aria-hidden="true"
        style={{
          width: '1.5px',
          height: `${Math.round(height * 0.82)}px`,
          backgroundColor: divColor,
          flexShrink: 0,
        }}
      />
      <span
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          lineHeight: 1,
          gap: `${Math.max(2, Math.round(height * 0.08))}px`,
        }}
      >
        <svg
          height={bienSvgH}
          viewBox="0 0 465 198"
          fill="none"
          style={{ width: 'auto', height: `${bienSvgH}px`, display: 'block' }}
        >
          <g transform="translate(-442.622 -121.469) scale(3.33333)">
            <path
              fill={bienColor}
              d="M152.5883 56.2422C148.1737 56.2422 144.2020 57.5710 140.6732 60.2141L140.6732 36.4407L132.7866 36.4407L132.7866 78.0440L132.9012 78.0440C133.4012 83.2444 135.5014 87.5018 139.2159 90.8450C142.9163 94.1737 147.3879 95.8453 152.6025 95.8453C158.2029 95.8453 162.9033 93.9452 166.6893 90.1448C170.4897 86.3589 172.3898 81.6584 172.3898 76.0580C172.3898 70.4435 170.4897 65.7286 166.7037 61.9426C162.9175 58.1425 158.2174 56.2422 152.5883 56.2422ZM152.6025 64.2143C156.0171 64.2143 158.8458 65.3431 161.1033 67.6003C163.3747 69.8575 164.5035 72.6865 164.5035 76.0867C164.5035 79.4868 163.3747 82.3158 161.1033 84.5730C158.8458 86.8303 156.0171 87.9590 152.6025 87.9590C149.2024 87.9590 146.3592 86.8303 144.0875 84.5730C141.8161 82.3158 140.6732 79.4868 140.6732 76.0867C140.6732 72.6865 141.8161 69.8575 144.0875 67.6003C146.3592 65.3431 149.2024 64.2143 152.6025 64.2143Z"
            />
            <path
              fill={bienColor}
              d="M176.7327 55.9851L176.7327 95.5023L184.6334 95.5023L184.6334 55.9851L176.7327 55.9851ZM176.7327 42.0984L176.7327 49.9847L184.6334 49.9847L184.6334 42.0984L176.7327 42.0984Z"
            />
            <path
              fill={bienColor}
              d="M197.6059 80.0727L223.2365 80.0727L228.1796 72.1148C227.2368 67.3860 224.9651 63.5570 221.3934 60.6282C217.8218 57.6995 213.6358 56.2422 208.8067 56.2422C203.1922 56.2422 198.4776 58.1425 194.6913 61.9285C190.8912 65.7286 188.9909 70.4290 188.9909 76.0439C188.9909 81.6443 190.8768 86.3302 194.6485 90.1020C198.4203 93.8880 203.1063 95.7880 208.6925 95.8167L208.6925 95.9309L226.6080 95.9309L226.6080 87.9590L208.8067 87.9590C206.2924 87.9590 204.0066 87.2302 201.9492 85.7874C199.9062 84.3443 198.4631 82.4442 197.6059 80.0727ZM208.8067 64.2143C211.3642 64.2143 213.6500 64.9287 215.6646 66.3573C217.6931 67.8001 219.1217 69.7147 219.9792 72.1006L197.6059 72.1006C198.4631 69.7291 199.9062 67.8288 201.9492 66.3859C204.0066 64.9428 206.2924 64.2143 208.8067 64.2143Z"
            />
            <path
              fill={bienColor}
              d="M252.3387 55.9851C246.7241 55.9851 242.0095 57.8851 238.2233 61.6714C234.4231 65.4573 232.5228 70.1577 232.5228 75.7581L232.5228 95.5023L240.4094 95.5023L240.4094 75.7437C240.4094 72.3293 241.5378 69.4862 243.8095 67.2287C246.0667 64.9715 248.9099 63.8430 252.3387 63.8430C255.7533 63.8430 258.5820 64.9859 260.8395 67.2573C263.1109 69.5290 264.2397 72.3577 264.2397 75.7437L264.2397 95.5023L272.1259 95.5023L272.1259 75.7581C272.1259 70.1577 270.2259 65.4573 266.4541 61.6714C262.6681 57.8851 257.9677 55.9851 252.3387 55.9851Z"
            />
          </g>
        </svg>
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: `${subSize}px`,
            fontWeight: 600,
            letterSpacing: '0.015em',
            color: subColor,
            lineHeight: 1,
          }}
        >
          skilluna
        </span>
      </span>
    </span>
  );
}
