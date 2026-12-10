import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SITE, elevateUrl } from '@/data/site';
import { MagneticButton } from '@/components/MagneticButton';
import { EthosStage } from '@/components/EthosStage';
import { CopyEmailAction } from '@/components/CopyEmailAction';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/Icons';
import { ProductBrandLogo } from '@/components/ProductBrandLogo';

export const metadata: Metadata = {
  title: 'About Bien Technologies',
  description:
    'Bien Technologies is a software product company in Delhi-NCR, India, building Bien Skilluna, BienElevate and Bien Vitalis on one shared engineering platform.',
  alternates: { canonical: 'https://bientechnologies.com/company/' },
};

export default function CompanyPage() {
  return (
    <>
      <section className="sub-hero" aria-labelledby="company-heading">
        <div className="container-x sub-hero-grid">
          <div>
            <span className="line-eyebrow">About Bien Technologies</span>
            <h1 id="company-heading" className="display sub-hero-title">
              Useful first. <span className="iris">Impressive second.</span>
            </h1>
            <p className="sub-hero-lede">
              &ldquo;Bien&rdquo; means good in French. Based in Delhi-NCR, India, we design and build focused software platforms that respect human judgement, stay clear about what they do and share one disciplined engineering core.
            </p>
            <div className="hero-actions">
              <MagneticButton href="/contact/" label="Talk to the Bien team" />
              <Link className="btn-pill-outline" href="/responsible-ai/">
                Responsible AI principles
              </Link>
            </div>
          </div>

          <div className="sub-hero-art">
            <img
              src="/art/light-neural-synapse-v2.jpg"
              alt="Blown-glass sapphire and aqua 3D neural constellation representing Bien Technologies"
              width={1024}
              height={1024}
              loading="eager"
            />
          </div>
        </div>
      </section>

      <EthosStage />

      <section className="section section-soft">
        <div className="container-x">
          <div className="cards-2" data-reveal>
            <article className="info-card">
              <span className="mono" style={{ fontSize: '11.5px', color: 'var(--brand-deep)', letterSpacing: '0.08em' }}>
                PRODUCT FAMILY
              </span>
              <h3>Three products on one platform</h3>
              <p>
                We build software across learning capability (Bien Skilluna), out-loud voice rehearsal (BienElevate) and operational reliability (Bien Vitalis). More products are on the way.
              </p>
              <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '12px 20px', alignItems: 'center' }}>
                <Link className="inline-link arrow-right" href="/skilluna/">
                  <ProductBrandLogo product="skilluna" variant="symbol" height={20} decorative />
                  Bien Skilluna
                  <ArrowRightIcon size={14} />
                </Link>
                <a
                  className="inline-link"
                  href={elevateUrl('home', 'company')}
                  rel="noopener"
                  aria-label="Explore BienElevate, on bienelevate.com"
                >
                  <ProductBrandLogo product="elevate" variant="symbol" height={20} decorative />
                  Explore BienElevate
                  <ArrowUpRightIcon size={13} />
                </a>
                <Link className="inline-link arrow-right" href="/vitalis/">
                  <ProductBrandLogo product="vitalis" variant="symbol" height={20} decorative />
                  Bien Vitalis
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </article>

            <article className="info-card is-tinted">
              <span className="mono" style={{ fontSize: '11.5px', color: 'var(--brand-deep)', letterSpacing: '0.08em' }}>
                LOCATION &amp; CONTACT
              </span>
              <h3>Delhi-NCR office</h3>
              <address style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '15px', color: 'var(--slate)' }}>
                {SITE.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <p style={{ marginTop: '8px' }}>
                Email: <a className="inline-link" href={`mailto:${SITE.email}`}>{SITE.email}</a>
                <br />
                Phone: <a className="inline-link" href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              </p>
            </article>
          </div>

          <div className="contact-card" style={{ marginTop: '44px' }} data-reveal>
            <div>
              <span className="line-eyebrow">Building for what comes next</span>
              <h2 className="display contact-card-title">
                Start a direct <span className="iris">conversation.</span>
              </h2>
              <p className="contact-card-copy">
                Reach our team directly by email or telephone to discuss Bien Skilluna, Bien Vitalis or our shared platform.
              </p>
            </div>
            <CopyEmailAction subject="Bien Technologies enquiry" />
          </div>
        </div>
      </section>
    </>
  );
}

