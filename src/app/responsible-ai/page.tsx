import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { RESPONSIBLE_AI_PILLARS, RESPONSIBLE_AI_PRODUCT_MATRIX } from '@/data/site';
import { MagneticButton } from '@/components/MagneticButton';
import { CopyEmailAction } from '@/components/CopyEmailAction';
import { ProductBrandLogo, type ProductId } from '@/components/ProductBrandLogo';
import { ArrowRightIcon } from '@/components/Icons';

const ROW_PRODUCT_ID: Record<string, ProductId> = {
  'Bien Skilluna': 'skilluna',
  BienElevate: 'elevate',
  'Bien Vitalis': 'vitalis',
};

export const metadata: Metadata = {
  title: 'Responsible AI and engineering trust',
  description:
    'How Bien Technologies builds Responsible AI across Bien Skilluna, BienElevate and Bien Vitalis: human judgement in front, isolated workspaces, verifiable outputs and honest scope.',
  alternates: { canonical: 'https://bientechnologies.com/responsible-ai/' },
};

export default function ResponsibleAIPage() {
  return (
    <>
      <section className="sub-hero" aria-labelledby="rai-page-heading">
        <div className="container-x sub-hero-grid">
          <div>
            <span className="line-eyebrow">Responsible AI · Trust &amp; Governance</span>
            <h1 id="rai-page-heading" className="display sub-hero-title">
              AI at the core, <span className="iris">people in control.</span>
            </h1>
            <p className="sub-hero-lede">
              Technology that supports human judgement requires architectural discipline, not slogans. Here are the concrete principles and technical safeguards that govern every Bien Technologies product.
            </p>
            <div className="hero-actions">
              <MagneticButton href="/contact/" label="Request an architecture review" />
              <Link className="btn-pill-outline" href="/platform/">
                Inspect shared platform
              </Link>
            </div>
          </div>

          <div className="sub-hero-art">
            <img
              src="/art/responsible-ai-prism.jpg"
              alt="Optical-glass hexagonal prism-shield representing Responsible AI governance"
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
            <span className="center-eyebrow">Six operating commitments</span>
            <h2 className="display section-title">
              How we keep AI <span className="iris">accountable and clear.</span>
            </h2>
            <p className="section-lede">
              Every principle below maps directly to engineering choices in our codebase, identity layer and interface standards.
            </p>
          </div>

          <div className="cards-3" data-reveal>
            {RESPONSIBLE_AI_PILLARS.map((pillar) => (
              <article key={pillar.num} className="info-card">
                <p className="rai-pillar-num">PRINCIPLE {pillar.num}</p>
                <h3>{pillar.title}</h3>
                <p style={{ color: 'var(--brand-deep)', fontWeight: 500 }}>{pillar.summary}</p>
                <p>{pillar.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="rai-matrix-heading">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">Product-by-product accountability</span>
            <h2 id="rai-matrix-heading" className="display section-title">
              Where AI helps, and <span className="iris">where people decide.</span>
            </h2>
          </div>

          <div className="rai-table-wrap" data-reveal>
            <table className="rai-table">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Where AI assists</th>
                  <th scope="col">Human decision &amp; oversight</th>
                  <th scope="col">Architectural safeguard</th>
                </tr>
              </thead>
              <tbody>
                {RESPONSIBLE_AI_PRODUCT_MATRIX.map((row) => (
                  <tr key={row.product}>
                    <td>
                      <span className="product-inline-brand">
                        <ProductBrandLogo product={ROW_PRODUCT_ID[row.product]} variant="symbol" height={24} />
                        <span>{row.product}</span>
                      </span>
                    </td>
                    <td>{row.aiRole}</td>
                    <td>{row.humanControl}</td>
                    <td>{row.safeguard}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="contact-card" style={{ marginTop: '48px' }} data-reveal>
            <div>
              <span className="line-eyebrow">Direct technical transparency</span>
              <h2 className="display contact-card-title">
                Review our <span className="iris">architecture directly.</span>
              </h2>
              <p className="contact-card-copy">
                We do not display unverified compliance badges. If your security, legal or engineering team wants a walkthrough of tenant isolation, identity flows or data boundaries, write to us directly.
              </p>
              <div style={{ marginTop: '16px' }}>
                <Link className="inline-link arrow-right" href="/platform/">
                  Read full platform specification
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </div>
            <CopyEmailAction subject="Responsible AI and architecture review" />
          </div>
        </div>
      </section>
    </>
  );
}
