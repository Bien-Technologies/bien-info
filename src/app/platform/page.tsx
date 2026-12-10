import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { PLATFORM_SPECS } from '@/data/site';
import { MagneticButton } from '@/components/MagneticButton';
import { CopyEmailAction } from '@/components/CopyEmailAction';
import { ProductBrandLogo } from '@/components/ProductBrandLogo';
import { ArrowRightIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Shared platform and engineering architecture',
  description:
    'How Bien Skilluna, BienElevate and Bien Vitalis are engineered on one reactive Java platform: Spring Boot WebFlux, PostgreSQL per product, Redis, OIDC/SAML SSO, ES256 tokens, OpenAPI and WCAG 2.1 AA.',
  alternates: { canonical: 'https://bientechnologies.com/platform/' },
};

export default function PlatformPage() {
  return (
    <>
      <section className="sub-hero" aria-labelledby="platform-heading">
        <div className="container-x sub-hero-grid">
          <div>
            <span className="line-eyebrow">Shared technology platform</span>
            <h1 id="platform-heading" className="display sub-hero-title">
              How every Bien product <span className="iris">is built.</span>
            </h1>
            <p className="sub-hero-lede">
              Bien Skilluna, BienElevate and Bien Vitalis run on one shared engineering foundation designed for tenant isolation, explicit identity control, open APIs and calm accessibility.
            </p>
            <div className="hero-actions">
              <MagneticButton href="/contact/" label="Talk to our engineering team" />
              <Link className="btn-pill-outline" href="/responsible-ai/">
                Responsible AI framework
              </Link>
            </div>
          </div>

          <div className="sub-hero-art">
            <img
              src="/art/icon-3d-core.jpg"
              alt="Three isometric stacked optical-glass platform layers pierced by a luminous sapphire beam"
              width={1024}
              height={1024}
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">Specification sheet</span>
            <h2 className="display section-title">
              Verified architecture, <span className="iris">plainly stated.</span>
            </h2>
            <p className="section-lede">
              Every line below reflects what is built in the platform today, with no buzzword filler and no unverified third-party claims.
            </p>
          </div>

          <dl className="spec-list" data-reveal>
            {PLATFORM_SPECS.map((row) => (
              <div key={row.label} className="spec-row">
                <dt className="spec-key">{row.label}</dt>
                <dd className="spec-val">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="cards-3" style={{ marginTop: '48px' }} data-reveal>
            <article className="info-card is-tinted">
              <ProductBrandLogo product="skilluna" variant="light" height={32} />
              <h3>Capability &amp; verification</h3>
              <p>
                Structured courses, recommendations, skill-gap views, development plans, assessments, career paths, community and verifiable certificates backed by non-guessable identifiers.
              </p>
              <Link className="inline-link arrow-right" href="/skilluna/" style={{ marginTop: 'auto' }}>
                Explore Bien Skilluna
                <ArrowRightIcon size={14} />
              </Link>
            </article>

            <article className="info-card">
              <ProductBrandLogo product="elevate" variant="light" height={32} />
              <h3>Real-time voice &amp; rubrics</h3>
              <p>
                Real-time voice conversation with rubric-based scoring powered by Lumora (Agent 01). Full product details live on bienelevate.com.
              </p>
              <Link className="inline-link arrow-right" href="/#products" style={{ marginTop: 'auto' }}>
                See product overview
                <ArrowRightIcon size={14} />
              </Link>
            </article>

            <article className="info-card is-tinted">
              <ProductBrandLogo product="vitalis" variant="light" height={32} />
              <h3>Quorum &amp; automation</h3>
              <p>
                Multi-region quorum probes, confirmation re-checks, private probes, published egress IPs, default SSRF blocklist, signed webhooks, CLI, Terraform provider, importers and MCP server.
              </p>
              <Link className="inline-link arrow-right" href="/vitalis/" style={{ marginTop: 'auto' }}>
                Explore Bien Vitalis
                <ArrowRightIcon size={14} />
              </Link>
            </article>
          </div>

          <div className="contact-card" style={{ marginTop: '48px' }} data-reveal>
            <div>
              <span className="line-eyebrow">Engineering questions</span>
              <h2 className="display contact-card-title">
                Ask the people <span className="iris">who built it.</span>
              </h2>
              <p className="contact-card-copy">
                Whether you need SSO setup guidance, Terraform details or an architecture walkthrough, write to us directly.
              </p>
            </div>
            <CopyEmailAction subject="Bien Technologies platform architecture" />
          </div>
        </div>
      </section>
    </>
  );
}

