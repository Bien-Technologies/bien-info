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
    'Shared Bien platform: Spring Boot WebFlux, PostgreSQL per product, Redis, OIDC/SAML SSO, OpenAPI, and WCAG 2.1 AA.',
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
              One foundation for Skilluna, Elevate, and Vitalis: tenant isolation, enterprise sign-in, open APIs, and accessibility.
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
              Architecture we ship today—stated plainly.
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
                Courses, skill gaps, plans, assessments, careers, community, and verifiable certificates.
              </p>
              <Link className="inline-link arrow-right" href="/skilluna/" style={{ marginTop: 'auto' }}>
                Explore Bien Skilluna
                <ArrowRightIcon size={14} />
              </Link>
            </article>

            <article className="info-card">
              <ProductBrandLogo product="elevate" variant="light" height={32} />
              <h3>Conversation practice &amp; rubrics</h3>
              <p>
                Real-time conversation practice with rubric-based session feedback on Bien Elevate. Details on bienelevate.com.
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
                Multi-region quorum, private probes, signed webhooks, CLI, Terraform, importers, and MCP for Vitalis.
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
                SSO, Terraform, or architecture questions—email us directly.
              </p>
            </div>
            <CopyEmailAction subject="Bien Technologies platform architecture" />
          </div>
        </div>
      </section>
    </>
  );
}

