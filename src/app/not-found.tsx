import React from 'react';
import Link from 'next/link';
import { elevateUrl } from '@/data/site';
import { MagneticButton } from '@/components/MagneticButton';
import { ProductBrandLogo } from '@/components/ProductBrandLogo';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/Icons';

export default function NotFound() {
  return (
    <section className="sub-hero" style={{ minHeight: '72vh', display: 'flex', alignItems: 'center' }}>
      <div className="container-x">
        <span className="line-eyebrow">Error 404</span>
        <h1 className="display sub-hero-title">Page not found</h1>
        <p className="sub-hero-lede">
          The page you looked for is not at this address. Choose one of our products or return to the home page.
        </p>

        <div className="hero-actions">
          <MagneticButton href="/" label="Return to home page" />
          <Link className="btn-pill-outline" href="/contact/">
            Contact our team
          </Link>
        </div>

        <div className="cards-3" style={{ marginTop: '44px' }}>
          <article className="info-card">
            <ProductBrandLogo product="skilluna" variant="light" height={32} />
            <p>Courses, skill-gap views, assessments, verifiable certificates and career paths.</p>
            <Link className="inline-link arrow-right" href="/skilluna/" style={{ marginTop: 'auto' }}>
              Explore Bien Skilluna
              <ArrowRightIcon size={14} />
            </Link>
          </article>

          <article className="info-card">
            <ProductBrandLogo product="elevate" variant="light" height={32} />
            <p>Voice-first AI roleplay coaching with Lumora on its own full website.</p>
            <a
              className="inline-link"
              href={elevateUrl('home', 'not-found')}
              rel="noopener"
              aria-label="Explore BienElevate, on bienelevate.com"
              style={{ marginTop: 'auto' }}
            >
              Explore BienElevate
              <ArrowUpRightIcon size={13} />
            </a>
          </article>

          <article className="info-card">
            <ProductBrandLogo product="vitalis" variant="light" height={32} />
            <p>Multi-location uptime, SSL/TLS, domain monitoring, on-call and status pages.</p>
            <Link className="inline-link arrow-right" href="/vitalis/" style={{ marginTop: 'auto' }}>
              Explore Bien Vitalis
              <ArrowRightIcon size={14} />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

