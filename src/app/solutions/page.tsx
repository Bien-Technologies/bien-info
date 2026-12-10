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
  title: 'Industry Solutions & Use Cases: Workforce Learning & AI Voice Roleplay',
  description:
    'Explore how Bien Skilluna and BienElevate prepare frontline teams across BFSI, insurance, automobile dealerships, education, universities, aviation and enterprise sales and support.',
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
    desc: 'Close product knowledge gaps in Skilluna, then practise discovery, value framing and pricing pushback out loud before pipeline calls.',
  },
  {
    title: 'Customer care, claims & collections',
    desc: 'Build steady empathy and policy clarity so agents resolve difficult calls respectfully without escalating tension.',
  },
  {
    title: 'Faster new-hire onboarding',
    desc: 'Replace passive slide decks with guided role plans, verified assessments and private voice rehearsal before day one on the floor.',
  },
  {
    title: 'Managers & campus readiness',
    desc: 'Help people managers rehearse performance reviews and help university cohorts practise placement interviews and vivas privately.',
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
              Ready teams for the moments <span className="iris">your sector depends on.</span>
            </h1>
            <p className="sub-hero-lede">
              Every industry carries its own frontline pressure: transparent banking disclosures, empathetic insurance claims, dealership service estimates, campus placements and delayed airport gates. Explore how Bien Skilluna and BienElevate work together across six sectors.
            </p>
            <div className="hero-actions">
              <MagneticButton href="/contact/?product=suite" label="Book an industry walkthrough" />
              <a
                className="btn-pill-outline"
                href={elevateUrl('enterprise', 'solutions-hub-elevate')}
                rel="noopener"
                aria-label="BienElevate for organisations, on bienelevate.com"
              >
                <span>BienElevate for teams</span>
                <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </div>

          <div className="solutions-hub-pair">
            <div className="hub-pair-card is-skilluna">
              <ProductBrandLogo product="skilluna" variant="light" height={34} eager />
              <p className="hub-pair-title">Build &amp; verify role capability</p>
              <p className="hub-pair-copy">
                Structured courses, skill-gap views, development plans, community and publicly verifiable certificates.
              </p>
            </div>
            <div className="hub-pair-plus" aria-hidden="true">
              +
            </div>
            <div className="hub-pair-card is-elevate">
              <ProductBrandLogo product="elevate" variant="light" height={34} eager />
              <p className="hub-pair-title">Rehearse real conversations out loud</p>
              <p className="hub-pair-copy">
                Voice-first AI roleplay with Lumora tuned to industry situations and your own internal playbooks.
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
              Open any industry playbook to inspect real customer conversations, matching Skilluna learning paths and tailored voice coaching moments.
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
                Share the roles, courses or customer conversations that matter most to your organisation. We will prepare a focused walkthrough for your leadership team.
              </p>
            </div>
            <CopyEmailAction subject="Bien industry solutions walkthrough" />
          </div>
        </div>
      </section>
    </>
  );
}
