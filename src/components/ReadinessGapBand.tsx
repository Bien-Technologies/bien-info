'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { READINESS_GAPS } from '@/data/site';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';
import { ProductBrandLogo } from './ProductBrandLogo';
import { GapScene } from './GapScene';

export function ReadinessGapBand() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="why-bien"
      className={`midnight-band on-dark${paused ? ' is-paused' : ''}`}
      aria-labelledby="gap-heading"
    >
      <div className="container-x midnight-inner">
        <div className="midnight-head" data-reveal>
          <span className="center-eyebrow">Why Bien is different</span>
          <h2 id="gap-heading" className="display section-title">
            Most software ticks a box. <span className="warm-accent">Bien builds readiness.</span>
          </h2>
          <p className="section-lede">
            Training portals count clicks and generic AI tools promise shortcuts. Watch each conventional approach turn into the way Bien Technologies builds.
          </p>
        </div>

        <div className="gap-cards-grid" data-reveal>
          {READINESS_GAPS.map((item) => (
            <article key={item.id} className="gap-card">
              <span className="gap-num">
                {item.num} · {item.gapName}
              </span>

              <GapScene id={item.id} productLabel={item.productLabel} />

              <p className="gap-instead">Instead of: {item.symptomTitle}</p>
              <h3>{item.closedTitle}</h3>
              <p>{item.closedCopy}</p>

              <div className="gap-brand-row">
                {item.product === 'bien' ? (
                  <img
                    src="/brand/bien-logo-dark.svg"
                    alt="Bien Technologies"
                    width={118}
                    height={26}
                    style={{ height: '24px', width: 'auto' }}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <ProductBrandLogo product={item.product} variant="dark" height={28} />
                )}
              </div>

              <div className="gap-card-foot">
                <span className="gap-proof">{item.proofPoint}</span>
                {item.external ? (
                  <a
                    className="inline-link"
                    href={item.href}
                    rel="noopener"
                    aria-label={item.ariaLabel}
                    style={{ color: '#fdba74', borderColor: 'rgba(253, 186, 116, 0.35)' }}
                  >
                    {item.ctaLabel}
                    <ArrowUpRightIcon size={12} />
                  </a>
                ) : (
                  <Link
                    className="inline-link arrow-right"
                    href={item.href}
                    style={{ color: '#fdba74', borderColor: 'rgba(253, 186, 116, 0.35)' }}
                  >
                    {item.ctaLabel}
                    <ArrowRightIcon size={13} />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <button type="button" className="gap-pause-btn" onClick={() => setPaused((p) => !p)}>
          {paused ? 'Play animation' : 'Pause animation'}
        </button>
      </div>
    </section>
  );
}
