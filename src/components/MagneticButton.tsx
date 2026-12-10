'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRightIcon } from './Icons';

interface MagneticButtonProps {
  href: string;
  label: string;
  external?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({ href, label, external, ariaLabel }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover)').matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = ((e.clientX - r.left) / r.width - 0.5) * 10;
    const dy = ((e.clientY - r.top) / r.height - 0.5) * 8;
    el.style.setProperty('--bx', `${dx.toFixed(1)}px`);
    el.style.setProperty('--by', `${dy.toFixed(1)}px`);
  }

  function handleMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--bx', '0px');
    el.style.setProperty('--by', '0px');
  }

  const inner = (
    <>
      <span className="shimmer" aria-hidden="true" />
      <span>{label}</span>
      <span className="btn-circle" aria-hidden="true">
        <ArrowRightIcon size={16} />
      </span>
    </>
  );

  if (external || href.startsWith('mailto:') || href.startsWith('http')) {
    return (
      <a
        ref={ref}
        className="btn-primary"
        href={href}
        rel={href.startsWith('http') ? 'noopener' : undefined}
        aria-label={ariaLabel}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      ref={ref}
      className="btn-primary"
      href={href}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {inner}
    </Link>
  );
}

