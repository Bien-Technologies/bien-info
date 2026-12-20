import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SITE, elevateUrl } from '@/data/site';
import { INDUSTRY_SOLUTIONS } from '@/data/solutions';
import { MagneticButton } from '@/components/MagneticButton';
import { ProductBrandLogo } from '@/components/ProductBrandLogo';
import { CopyEmailAction } from '@/components/CopyEmailAction';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'AI Roleplay Practice by Industry',
  description:
    'Six sector guides—BFSI, insurance, automobile, education, aviation, and enterprise—with Elevate conversation practice.',
  alternates: { canonical: 'https://bientechnologies.com/solutions/' },
};

const SOLUTIONS_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Solutions', item: `${SITE.domain}/solutions/` },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'Bien Technologies Industry Solutions',
      itemListElement: INDUSTRY_SOLUTIONS.map((ind, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: ind.name,
        url: `${SITE.domain}/solutions/${ind.slug}/`,
      })),
    },
  ],
};

const FUNCTIONAL_GOALS = [
  {
    title: 'Sales & revenue teams',
    desc: 'Hear the price objection in practice, not for the first time on a live deal.',
  },
  {
    title: 'Customer care, claims & collections',
    desc: 'Stay calm and clear when the caller is neither.',
  },
  {
    title: 'Faster new-hire onboarding',
    desc: 'Let new hires make their first mistakes where no customer can hear.',
  },
  {
    title: 'Managers & campus readiness',
    desc: 'Rehearse the review or the interview you keep putting off.',
  },
] as const;

export default function SolutionsHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SOLUTIONS_JSON_LD) }}
      />

      <section className="sub-hero" aria-labelledby="solutions-hub-heading">
        <div className="container-x sub-hero-grid">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Solutions</span>
            </nav>

            <span className="line-eyebrow">Industry solutions &amp; use cases</span>
            <h1 id="solutions-hub-heading" className="display sub-hero-title">
              Practice for the calls <span className="iris">your sector cannot fumble.</span>
            </h1>
            <p className="sub-hero-lede">
              Banking, insurance, automotive, education, aviation and enterprise teams rehearse their own hard moments in Bien Elevate.
            </p>
            <div className="hero-actions">
              <MagneticButton href="/contact/?product=suite" label="Book an industry walkthrough" />
              <a
                className="btn-pill-outline"
                href={elevateUrl('enterprise', 'solutions-hub-elevate')}
                rel="noopener"
                aria-label="Bien Elevate for organisations, on bienelevate.com"
              >
                <span>Bien Elevate for teams</span>
                <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </div>

          <div className="solutions-hub-pair">
            <div className="hub-pair-card is-elevate">
              <ProductBrandLogo product="elevate" variant="light" height={34} eager />
              <p className="hub-pair-title">Rehearse real workplace conversations</p>
              <p className="hub-pair-copy">
                AI workplace roleplay—text, voice, or video—with coaching after each session.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Six Dedicated SEO Industry Solutions */}
      <section className="section section-white" aria-labelledby="industries-list-heading">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">Choose your industry</span>
            <h2 id="industries-list-heading" className="display section-title">
              Six sectors. <span className="iris">Concrete everyday use cases.</span>
            </h2>
            <p className="section-lede">
              Pick your sector and see the conversations your team can rehearse.
            </p>
          </div>

          <div className="solutions-cards-grid" data-reveal>
            {INDUSTRY_SOLUTIONS.map((ind) => (
              <article key={ind.slug} className={`solution-hub-card accent-${ind.accent}`}>
                <span className="solution-hub-eyebrow">{ind.shortName}</span>
                <h3 className="display solution-hub-title">{ind.name}</h3>
                <p className="solution-hub-desc">{ind.lede}</p>

                <ul className="solution-hub-list">
                  {ind.useCases.slice(0, 3).map((uc) => (
                    <li key={uc.title}>
                      <span className="highlight-check" aria-hidden="true">
                        <CheckIcon size={12} />
                      </span>
                      <span>{uc.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="solution-hub-foot">
                  <Link className="btn-pill-ink" href={`/solutions/${ind.slug}/`}>
                    <span>Open {ind.shortName} guide</span>
                    <span className="btn-circle" aria-hidden="true">
                      <ArrowRightIcon size={12} />
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-Industry Functional Use Cases */}
      <section className="section section-soft" aria-labelledby="functions-heading">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">By team goal</span>
            <h2 id="functions-heading" className="display section-title">
              Built for every team that <span className="iris">meets the real world.</span>
            </h2>
          </div>

          <div className="cards-4" data-reveal>
            {FUNCTIONAL_GOALS.map((goal) => (
              <article key={goal.title} className="info-card">
                <h3>{goal.title}</h3>
                <p>{goal.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-strip-sec">
        <div className="container-x">
          <div className="contact-card" data-reveal>
            <div>
              <span className="line-eyebrow">Your industry, your playbooks</span>
              <h2 className="display contact-card-title">
                See Bien shaped around <span className="iris">your real team.</span>
              </h2>
              <p className="contact-card-copy">
                Name the conversation your team dreads. We will show you how to practise it.
              </p>
            </div>
            <CopyEmailAction subject="Bien industry solutions walkthrough" />
          </div>
        </div>
      </section>
    </>
  );
}
