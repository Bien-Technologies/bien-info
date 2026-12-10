import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SKILLUNA_STEPS } from '@/data/site';
import { MagneticButton } from '@/components/MagneticButton';
import { SkillunaExplorer } from '@/components/SkillunaExplorer';
import { CopyEmailAction } from '@/components/CopyEmailAction';
import { ProductBrandLogo } from '@/components/ProductBrandLogo';
import { ArrowRightIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Bien Skilluna: Turn learning into capability',
  description:
    'Bien Skilluna connects courses, recommendations, skill-gap views, development plans, assessments, verifiable certificates, career paths, community and manager views in one place.',
  alternates: { canonical: 'https://bientechnologies.com/skilluna/' },
};

export default function SkillunaPage() {
  return (
    <>
      <section className="sub-hero" aria-labelledby="skilluna-heading">
        <div className="container-x sub-hero-grid">
          <div>
            <div style={{ marginBottom: '18px' }}>
              <ProductBrandLogo product="skilluna" variant="light" height={44} eager />
            </div>
            <span className="line-eyebrow">Learning &amp; capability platform</span>
            <h1 id="skilluna-heading" className="display sub-hero-title">
              Turn learning into <span className="iris">capability.</span>
            </h1>
            <p className="sub-hero-lede">
              Courses, assessments and certificates in one learning experience. Connect training directly to skill-gap views, development plans, career paths, community and manager views.
            </p>
            <div className="hero-actions">
              <MagneticButton href="/contact/?product=skilluna" label="Request a Skilluna walkthrough" />
              <Link className="btn-pill-outline" href="/responsible-ai/">
                Responsible AI governance
              </Link>
            </div>
          </div>

          <div className="sub-hero-art">
            <img
              src="/art/skilluna-3d.jpg"
              alt="Bien Skilluna ascending optical-glass capability sculpture"
              width={1024}
              height={1024}
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Four-beat progression */}
      <section className="section">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">Learning is the strategy</span>
            <h2 className="display section-title">
              Is your training <span className="iris">changing anything?</span>
            </h2>
            <p className="section-lede">
              Connect learning to skills, roles and development plans through a clear four-stage loop where every step leads naturally to the next.
            </p>
          </div>

          <div className="cards-4" data-reveal>
            {SKILLUNA_STEPS.map((step) => (
              <article key={step.num} className="info-card is-tinted">
                <span className="mono" style={{ fontSize: '12px', color: 'var(--brand-deep)', letterSpacing: '0.1em' }}>
                  STEP {step.num}
                </span>
                <h3>{step.name}</h3>
                <p>{step.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 6-module capability explorer */}
      <section className="section section-soft" aria-labelledby="skilluna-modules-heading">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">What is inside Bien Skilluna</span>
            <h2 id="skilluna-modules-heading" className="display section-title">
              Know the gap. <span className="iris">Then close it.</span>
            </h2>
            <p className="section-lede">
              Explore how courses, skill-gap views, verifiable certificates, career paths and community work together on one shared platform.
            </p>
          </div>

          <SkillunaExplorer />
        </div>
      </section>

      {/* Shared foundation note */}
      <section className="section">
        <div className="container-x">
          <div className="contact-card" data-reveal>
            <div>
              <span className="line-eyebrow">Built on the shared Bien platform</span>
              <h2 className="display contact-card-title">
                Ready to see <span className="iris">Bien Skilluna?</span>
              </h2>
              <p className="contact-card-copy">
                Backed by isolated customer workspaces, separate PostgreSQL storage, OIDC and SAML single sign-on, explicit roles and WCAG 2.1 AA accessibility.
              </p>
              <div style={{ marginTop: '18px' }}>
                <Link className="inline-link arrow-right" href="/platform/">
                  Read full platform architecture
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </div>

            <CopyEmailAction subject="Bien Skilluna walkthrough" />
          </div>
        </div>
      </section>
    </>
  );
}
