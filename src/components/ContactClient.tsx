'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE, elevateUrl } from '@/data/site';
import { getIndustryBySlug } from '@/data/solutions';
import { MagneticButton } from './MagneticButton';
import { CopyEmailAction } from './CopyEmailAction';
import { ProductBrandLogo } from './ProductBrandLogo';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

export function ContactClient() {
  const [product, setProduct] = useState<string | null>(null);
  const [industrySlug, setIndustrySlug] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setProduct(params.get('product'));
    setIndustrySlug(params.get('industry'));
  }, []);

  const industry = industrySlug ? getIndustryBySlug(industrySlug) : undefined;
  const isVitalis = product === 'vitalis';
  const isSkilluna = product === 'skilluna';
  const isSuite = product === 'suite';

  const subject = industry
    ? `${industry.shortName} suite walkthrough`
    : isSuite
      ? 'Bien Skilluna and BienElevate walkthrough'
      : isSkilluna
        ? 'Bien Skilluna walkthrough'
        : isVitalis
          ? 'Bien Vitalis demo'
          : 'Bien Technologies enquiry';

  const contextHeading = industry
    ? `Book a ${industry.shortName} walkthrough`
    : isSuite
      ? 'Book a Bien Skilluna & BienElevate walkthrough'
      : isSkilluna
        ? 'Request a Bien Skilluna walkthrough'
        : isVitalis
          ? 'Request a Bien Vitalis walkthrough'
          : 'Talk directly with the team';

  const contextCopy = industry
    ? `Tell us about your ${industry.shortName} teams, courses or customer conversations. We will prepare a focused session showing Bien Skilluna and BienElevate on real scenarios from your sector.`
    : isSuite
      ? 'Share your learning goals, roles or high-stakes team conversations. We reply directly and arrange a focused live walkthrough of Bien Skilluna and BienElevate.'
      : isSkilluna
        ? 'Send us an email about your learning programmes, skill mapping or certificate verification goals. We will arrange a focused walkthrough.'
        : isVitalis
          ? 'Send us an email with the websites, portals or certificates you want to monitor. We reply directly without routing you through a ticketing queue.'
          : 'Write or call the people designing and building Bien Technologies. No contact form that pretends to submit into a black box.';

  const mailtoPrimary = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

  return (
    <>
      <section className="sub-hero" aria-labelledby="contact-page-heading">
        <div className="container-x sub-hero-grid">
          <div>
            <span className="line-eyebrow">Direct contact</span>
            <h1 id="contact-page-heading" className="display sub-hero-title">
              {contextHeading}
            </h1>
            <p className="sub-hero-lede">{contextCopy}</p>
            <div className="hero-actions">
              <MagneticButton href={mailtoPrimary} label={`Email ${SITE.email}`} external />
              <a className="btn-pill-outline" href={SITE.phoneHref}>
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <CopyEmailAction subject={subject} />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="cards-3">
            <article className="info-card is-tinted">
              <ProductBrandLogo product="skilluna" variant="light" height={32} />
              <h3>Bien Skilluna walkthrough</h3>
              <p>
                See courses, recommendations, skill-gap views, development plans, verifiable certificates, career paths and manager views in action.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: '12px' }}>
                <a
                  className="inline-link arrow-right"
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent('Bien Skilluna walkthrough')}`}
                >
                  Email about Bien Skilluna
                  <ArrowRightIcon size={14} />
                </a>
              </div>
            </article>

            <article className="info-card is-tinted">
              <ProductBrandLogo product="elevate" variant="light" height={32} />
              <h3>BienElevate voice roleplay</h3>
              <p>
                Book an enterprise voice roleplay demo or try speaking out loud with Lumora free immediately on BienElevate.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '10px 18px' }}>
                <a
                  className="inline-link"
                  href={elevateUrl('contact', 'contact-elevate-demo')}
                  rel="noopener"
                  aria-label="Book a team demo, on bienelevate.com"
                >
                  Book a team demo
                  <ArrowUpRightIcon size={13} />
                </a>
                <a
                  className="inline-link"
                  href={elevateUrl('try', 'contact-elevate-try')}
                  rel="noopener"
                  aria-label="Try it free, on vocixa.com"
                >
                  Try it free
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>
            </article>

            <article className="info-card">
              <ProductBrandLogo product="vitalis" variant="light" height={32} />
              <h3>Bien Vitalis operations demo</h3>
              <p>
                Walk through multi-location uptime checks, SSL and domain tracking, on-call rotations, status pages and SLO reporting.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: '12px' }}>
                <a
                  className="inline-link arrow-right"
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent('Bien Vitalis demo')}`}
                >
                  Email about Bien Vitalis
                  <ArrowRightIcon size={14} />
                </a>
              </div>
            </article>
          </div>

          <div className="cards-2" style={{ marginTop: '28px' }}>
            <article className="info-card">
              <span className="mono" style={{ fontSize: '11.5px', color: 'var(--brand-deep)', letterSpacing: '0.08em' }}>
                REGISTERED OFFICE
              </span>
              <h3>Delhi-NCR studio &amp; office</h3>
              <address style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '15px', color: 'var(--slate)' }}>
                {SITE.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </article>

            <article className="info-card">
              <span className="mono" style={{ fontSize: '11.5px', color: 'var(--brand-deep)', letterSpacing: '0.08em' }}>
                SOLUTIONS &amp; RESPONSIBLE AI
              </span>
              <h3>Industry playbooks &amp; IT reviews</h3>
              <p>
                Explore sector playbooks across BFSI, insurance, automobile, education, aviation and enterprise teams, or review our Responsible AI and technical platform documentation.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '12px 18px' }}>
                <Link className="inline-link arrow-right" href="/solutions/">
                  Industry solutions
                  <ArrowRightIcon size={14} />
                </Link>
                <Link className="inline-link arrow-right" href="/responsible-ai/">
                  Responsible AI
                  <ArrowRightIcon size={14} />
                </Link>
                <Link className="inline-link arrow-right" href="/platform/">
                  IT platform specs
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
