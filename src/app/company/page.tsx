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
    'Delhi-NCR product company behind Skilluna, Elevate, and Vitalis on one shared engineering platform.',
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
              A Delhi-NCR product company building Skilluna, Elevate, and Vitalis on one engineering core—with human judgement in front.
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
                Skilluna for learning and proof. Elevate for workplace conversation practice. Vitalis for uptime and ops.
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
                  aria-label="Explore Bien Elevate, on bienelevate.com"
                >
                  <ProductBrandLogo product="elevate" variant="symbol" height={20} decorative />
                  Explore Bien Elevate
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
                Email or call about Skilluna, Elevate, Vitalis, or platform architecture.
              </p>
            </div>
            <CopyEmailAction subject="Bien Technologies enquiry" />
          </div>
        </div>
      </section>
    </>
  );
}

