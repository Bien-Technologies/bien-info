import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE, elevateUrl } from '@/data/site';
import { INDUSTRY_SOLUTIONS, getIndustryBySlug } from '@/data/solutions';
import { MagneticButton } from '@/components/MagneticButton';
import { ProductBrandLogo } from '@/components/ProductBrandLogo';
import { IndustryMomentPreview } from '@/components/IndustryMomentPreview';
import { FaqAccordion } from '@/components/FaqAccordion';
import { CopyEmailAction } from '@/components/CopyEmailAction';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from '@/components/Icons';

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRY_SOLUTIONS.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) return { title: 'Industry Solution' };

  return {
    title: ind.seoTitle,
    description: ind.seoDescription,
    alternates: { canonical: `${SITE.domain}/solutions/${ind.slug}/` },
    openGraph: {
      title: ind.seoTitle,
      description: ind.seoDescription,
      url: `${SITE.domain}/solutions/${ind.slug}/`,
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  const otherIndustries = INDUSTRY_SOLUTIONS.filter((item) => item.slug !== ind.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: `${SITE.domain}/solutions/` },
          {
            '@type': 'ListItem',
            position: 3,
            name: ind.name,
            item: `${SITE.domain}/solutions/${ind.slug}/`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: ind.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Industry Hero + Watchable Live Moment Preview */}
      <section className="sub-hero" aria-labelledby="ind-hero-heading">
        <div className="container-x sub-hero-grid">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/solutions/">Solutions</Link>
              <span aria-hidden="true">/</span>
              <span>{ind.shortName}</span>
            </nav>

            <span className="line-eyebrow">{ind.eyebrow}</span>
            <h1 id="ind-hero-heading" className="display sub-hero-title">
              {ind.headline} <span className="iris">{ind.headlineAccent}</span>
            </h1>
            <p className="sub-hero-lede">{ind.lede}</p>

            <div className="hero-actions">
              <MagneticButton
                href={`/contact/?product=suite&industry=${ind.slug}`}
                label={`Book a ${ind.shortName} walkthrough`}
              />
              <a
                className="btn-pill-outline"
                href={elevateUrl('enterprise', `solution-${ind.slug}-hero`)}
                rel="noopener"
                aria-label={`Explore BienElevate for ${ind.shortName}, on bienelevate.com`}
              >
                <span>Explore BienElevate</span>
                <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </div>

          <IndustryMomentPreview industry={ind} />
        </div>
      </section>

      {/* Real-World Use Cases in This Sector */}
      <section className="section section-white" aria-labelledby="ind-usecases-heading">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">Frontline use cases</span>
            <h2 id="ind-usecases-heading" className="display section-title">
              {ind.stakesTitle}
            </h2>
            <p className="section-lede">{ind.stakesCopy}</p>
          </div>

          <div className="cards-2" style={{ marginTop: '44px' }} data-reveal>
            {ind.useCases.map((uc) => (
              <article key={uc.title} className="info-card">
                <div className="uc-card-top">
                  <span className="uc-role-pill">{uc.role}</span>
                  <span className={`uc-prod-pill is-${uc.products}`}>
                    {uc.products === 'both'
                      ? 'Skilluna + BienElevate'
                      : uc.products === 'skilluna'
                        ? 'Bien Skilluna'
                        : 'BienElevate'}
                  </span>
                </div>
                <h3>{uc.title}</h3>
                <p>{uc.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Side-by-Side Flagship Pairing: Skilluna + BienElevate */}
      <section className="section section-soft" aria-labelledby="ind-pairing-heading">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">Connected readiness suite</span>
            <h2 id="ind-pairing-heading" className="display section-title">
              How Bien Skilluna and BienElevate{' '}
              <span className="iris">work together in {ind.shortName}.</span>
            </h2>
          </div>

          <div className="cards-2" style={{ marginTop: '44px' }} data-reveal>
            <article className="info-card is-tinted">
              <ProductBrandLogo product="skilluna" variant="light" height={34} />
              <h3 style={{ marginTop: '6px' }}>Structured skills &amp; verified proof</h3>
              <ul className="solution-hub-list">
                {ind.skillunaImpact.map((point) => (
                  <li key={point}>
                    <span className="highlight-check" aria-hidden="true">
                      <CheckIcon size={12} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 'auto', paddingTop: '14px' }}>
                <Link className="inline-link arrow-right" href="/skilluna/">
                  Explore Bien Skilluna
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </article>

            <article className="info-card">
              <ProductBrandLogo product="elevate" variant="light" height={34} />
              <h3 style={{ marginTop: '6px' }}>Out-loud voice practice with Lumora</h3>
              <ul className="solution-hub-list">
                {ind.elevateImpact.map((point) => (
                  <li key={point}>
                    <span className="highlight-check" aria-hidden="true">
                      <CheckIcon size={12} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '14px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px 20px',
                }}
              >
                <a
                  className="inline-link"
                  href={elevateUrl('enterprise', `solution-${ind.slug}-elevate`)}
                  rel="noopener"
                  aria-label={`BienElevate for ${ind.shortName}, on bienelevate.com`}
                >
                  Explore on bienelevate.com
                  <ArrowUpRightIcon size={13} />
                </a>
                <a
                  className="inline-link"
                  href={elevateUrl('try', `solution-${ind.slug}-try`)}
                  rel="noopener"
                  aria-label="Try Lumora free, on vocixa.com"
                >
                  Try Lumora free
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Industry-Specific SEO FAQs */}
      <section className="section section-white" aria-labelledby="ind-faq-heading">
        <div className="container-x faq-layout">
          <div data-reveal>
            <span className="line-eyebrow">{ind.shortName} questions</span>
            <h2 id="ind-faq-heading" className="display section-title" style={{ textAlign: 'left' }}>
              Practical answers for <span className="iris">{ind.shortName} leaders.</span>
            </h2>
            <p className="section-lede" style={{ textAlign: 'left' }}>
              Want to see your own internal scenarios or training guides inside Bien? Reach our team directly for a live session.
            </p>
          </div>

          <div data-reveal>
            <FaqAccordion items={ind.faqs} idPrefix={`faq-${ind.slug}`} />
          </div>
        </div>
      </section>

      {/* Cross-Industry SEO Mesh */}
      <section className="section section-paper" aria-labelledby="other-ind-heading">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">More industry playbooks</span>
            <h2 id="other-ind-heading" className="display section-title">
              Explore other sectors <span className="iris">served by Bien.</span>
            </h2>
          </div>

          <div className="industry-seo-grid" style={{ marginTop: '36px' }} data-reveal>
            {otherIndustries.map((item) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}/`}
                className="industry-seo-card"
              >
                <span className="industry-seo-kicker">{item.shortName}</span>
                <h4>{item.navSub}</h4>
                <span className="industry-seo-link">
                  Read solution
                  <ArrowRightIcon size={13} />
                </span>
              </Link>
            ))}
          </div>

          <div className="contact-card" style={{ marginTop: '52px' }} data-reveal>
            <div>
              <span className="line-eyebrow">Direct team walkthrough</span>
              <h2 className="display contact-card-title">
                Bring {ind.shortName} readiness <span className="iris">to your team.</span>
              </h2>
              <p className="contact-card-copy">
                Write or call our Delhi-NCR team directly to see Bien Skilluna and BienElevate configured around your real frontline moments.
              </p>
            </div>
            <CopyEmailAction subject={`${ind.shortName} walkthrough enquiry`} />
          </div>
        </div>
      </section>
    </>
  );
}
