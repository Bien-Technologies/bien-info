import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SITE, elevateUrl } from '@/data/site';
import { HOME_FAQS } from '@/data/solutions';
import { MagneticButton } from '@/components/MagneticButton';
import { HeroOrbStage } from '@/components/HeroOrbStage';
import { ProductShowcaseCinema } from '@/components/ProductShowcaseCinema';
import { IndustrySolutionsShowcase } from '@/components/IndustrySolutionsShowcase';
import { ReadinessGapBand } from '@/components/ReadinessGapBand';
import { SkillunaPreviewCard } from '@/components/SkillunaPreviewCard';
import { ResponsibleAISection } from '@/components/ResponsibleAISection';
import { ProcessSpine } from '@/components/ProcessSpine';
import { EthosStage } from '@/components/EthosStage';
import { FaqAccordion } from '@/components/FaqAccordion';
import { CopyEmailAction } from '@/components/CopyEmailAction';
import { ScrollChapterRail } from '@/components/ScrollChapterRail';
import { ProductBrandLogo } from '@/components/ProductBrandLogo';
import { ArrowRightIcon, ArrowUpRightIcon, PlayCircleIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Bien Technologies: Workforce Learning, AI Voice Roleplay & Practical AI',
  description:
    'Bien Technologies builds Bien Skilluna for verified skills and learning and BienElevate for out-loud AI voice roleplay across BFSI, insurance, automobile, education, aviation and enterprise teams.',
  alternates: { canonical: 'https://bientechnologies.com/' },
};

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      {/* HERO: Warm Alabaster + Flagship Skilluna & BienElevate Value + Single Signal Vermilion CTA */}
      <section className="hero" id="hero-section" aria-labelledby="hero-heading">
        <div className="hero-wash wash-1" aria-hidden="true" />
        <div className="hero-wash wash-2" aria-hidden="true" />
        <div className="hero-wash wash-3" aria-hidden="true" />

        <div className="container-x hero-grid">
          <div>
            <span className="line-eyebrow">Workforce learning, voice readiness &amp; practical AI</span>

            <h1 id="hero-heading" className="display hero-title">
              <span className="word-mask">
                <span className="word-inner" style={{ '--d': '40ms' } as React.CSSProperties}>
                  Build the skill.
                </span>
              </span>
              <br />
              <span className="word-mask">
                <span className="word-inner" style={{ '--d': '130ms' } as React.CSSProperties}>
                  Rehearse the{' '}
                </span>
              </span>
              <span className="word-mask">
                <span className="word-inner iris" style={{ '--d': '220ms' } as React.CSSProperties}>
                  moment.
                </span>
              </span>
            </h1>

            <p className="hero-lede">
              Most training stops at slides and tick-boxes. Bien Technologies pairs Bien Skilluna for structured learning and verified skills with BienElevate for out-loud AI voice rehearsal, so teams walk into customer calls, branches, showrooms and interviews genuinely ready.
            </p>

            <div className="hero-actions">
              <MagneticButton href="/contact/?product=suite" label="Book a suite walkthrough" />

              <a className="btn-pill-outline" href="#showcase-cinema">
                <PlayCircleIcon size={16} />
                <span>Watch how it works</span>
              </a>
            </div>

            <div className="hero-subline">
              <span>
                <i aria-hidden="true" />
                {SITE.ethos}
              </span>
              <span>
                <i aria-hidden="true" />
                AI at the core, people in control
              </span>
            </div>

            <a className="hero-scroll-hook" href="#showcase-cinema">
              <span>Watch Bien Skilluna and BienElevate in action</span>
              <span className="cue-arrow" aria-hidden="true">
                &darr;
              </span>
            </a>
          </div>

          <HeroOrbStage />
        </div>
      </section>

      {/* SECTION 1: WATCHABLE AUTO-PLAYING PRODUCT SHOWCASE CINEMA */}
      <ProductShowcaseCinema />

      {/* SECTION 2: SEO & BUYER-FRIENDLY INDUSTRY SOLUTIONS & REAL USE CASES */}
      <IndustrySolutionsShowcase />

      {/* SECTION 3: MIDNIGHT PATTERN-INTERRUPT BAND: WHY BIEN IS DIFFERENT */}
      <ReadinessGapBand />

      {/* SECTION 4: FLAGSHIP DUO SPOTLIGHT (SKILLUNA + BIENELEVATE) + SECONDARY OPERATIONS BAND (VITALIS) */}
      <section id="products" className="section section-white" aria-labelledby="products-heading">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">Flagship product suite</span>
            <h2 id="products-heading" className="display section-title">
              Two flagship products for{' '}
              <span className="iris">human readiness.</span>
            </h2>
            <p className="section-lede">
              Use Bien Skilluna and BienElevate independently or together: build measurable role capability in Skilluna, then practise applying it in realistic spoken conversations with Lumora.
            </p>
          </div>

          <div className="products-grid-2">
            {/* Flagship 01: Bien Skilluna */}
            <article className="product-glass-card is-skilluna" data-reveal style={{ '--rd': '30ms' } as React.CSSProperties}>
              <div className="product-head">
                <ProductBrandLogo product="skilluna" variant="light" height={40} />
                <span className="status-badge is-gold">
                  <i aria-hidden="true" />
                  Flagship · Learning &amp; Skills
                </span>
              </div>

              <h3 className="display product-tagline">Turn learning into capability.</h3>
              <p className="product-desc">
                Courses, smart recommendations, skill-gap views, development plans, assessments, verifiable certificates, career paths, community and manager views in one coherent home.
              </p>

              <div className="product-well">
                <SkillunaPreviewCard />
              </div>

              <ul className="product-beats">
                <li>
                  <span className="beat-num">01</span>
                  <span>
                    <strong>Close skill gaps visibly:</strong> compare where teams stand today against target role goals.
                  </span>
                </li>
                <li>
                  <span className="beat-num">02</span>
                  <span>
                    <strong>Grow together:</strong> combine recommended courses, instructor-led sessions and peer community.
                  </span>
                </li>
                <li>
                  <span className="beat-num">03</span>
                  <span>
                    <strong>Prove learning landed:</strong> back completed journeys with certificates anyone can verify online.
                  </span>
                </li>
              </ul>

              <div className="product-links">
                <Link className="inline-link arrow-right" href="/skilluna/">
                  Explore Bien Skilluna
                  <ArrowRightIcon size={14} />
                </Link>
                <Link className="inline-link arrow-right" href="/contact/?product=skilluna">
                  Request a walkthrough
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </article>

            {/* Flagship 02: BienElevate */}
            <article className="product-glass-card" data-reveal style={{ '--rd': '110ms' } as React.CSSProperties}>
              <div className="product-head">
                <ProductBrandLogo product="elevate" variant="light" height={40} />
                <span className="status-badge">
                  <i aria-hidden="true" />
                  Flagship · AI Voice Roleplay
                </span>
              </div>

              <h3 className="display product-tagline">Talk it through. Walk in ready.</h3>
              <p className="product-desc">
                An AI roleplay coach you speak to out loud. Lumora (Agent 01) plays the buyer, customer, parent or interviewer, pushes back naturally and returns specific phrasing coaching in seconds.
              </p>

              <div className="product-well">
                <div className="elevate-mini">
                  <div className="persona-box">
                    <div className="persona-top">
                      <img
                        className="persona-img"
                        src="/art/elevate/priya-card.webp"
                        alt="Priya Raman, illustrative HR Director voice partner on BienElevate"
                        width={42}
                        height={42}
                        loading="lazy"
                        decoding="async"
                      />
                      <div>
                        <p className="persona-name">Priya Raman</p>
                        <p className="persona-role">HR Director</p>
                      </div>
                    </div>
                    <p className="persona-quote">
                      &ldquo;Based on the scope, I was expecting closer to fifteen.&rdquo;
                    </p>
                    <span className="ill-tag">Illustrative</span>
                  </div>

                  <div className="debrief-stack">
                    <div className="score-pill-box">
                      <svg
                        viewBox="0 0 64 64"
                        width={40}
                        height={40}
                        style={{ transform: 'rotate(-90deg)', flexShrink: 0 }}
                        aria-hidden="true"
                      >
                        <circle cx="32" cy="32" r="26" stroke="#eef3fa" strokeWidth="7" fill="none" />
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          stroke="#0a6cd8"
                          strokeWidth="7"
                          fill="none"
                          strokeLinecap="round"
                          strokeDasharray="163.36"
                          strokeDashoffset="26.1"
                        />
                      </svg>
                      <div>
                        <p className="display" style={{ fontSize: '21px', lineHeight: 1 }}>
                          84
                        </p>
                        <p style={{ marginTop: '2px', fontSize: '10.5px', fontWeight: 600, color: 'var(--mint)' }}>
                          Debrief score
                        </p>
                      </div>
                    </div>
                    <div className="say-better-box">
                      <p className="say-label">Say it better</p>
                      <p className="say-text">
                        &ldquo;If we agree on a 12-month term, I can offer 8% off.&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <ul className="product-beats">
                <li>
                  <span className="beat-num">01</span>
                  <span>
                    <strong>Choose the real moment:</strong> practise loans, claims, showroom talks, interviews or custom team scenarios.
                  </span>
                </li>
                <li>
                  <span className="beat-num">02</span>
                  <span>
                    <strong>Speak naturally out loud:</strong> handle realistic pushback privately before customers hear you.
                  </span>
                </li>
                <li>
                  <span className="beat-num">03</span>
                  <span>
                    <strong>Sharpen in seconds:</strong> receive clear coaching notes on tone, clarity and sharper phrasing.
                  </span>
                </li>
              </ul>

              <div className="product-links">
                <a
                  className="inline-link"
                  href={elevateUrl('home', 'home-elevate')}
                  rel="noopener"
                  aria-label="Explore BienElevate, on bienelevate.com"
                >
                  Explore BienElevate
                  <ArrowUpRightIcon size={13} />
                </a>
                <a
                  className="inline-link"
                  href={elevateUrl('try', 'home-elevate-try')}
                  rel="noopener"
                  aria-label="Try it free, on vocixa.com"
                >
                  Try it free
                  <ArrowUpRightIcon size={13} />
                </a>
                <a
                  className="inline-link"
                  href={elevateUrl('enterprise', 'home-elevate-enterprise')}
                  rel="noopener"
                  aria-label="For organisations, on bienelevate.com"
                >
                  For organisations
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>
            </article>
          </div>

          {/* Secondary Category Strip: Operations & Reliability (Bien Vitalis) */}
          <aside className="vitalis-secondary-band" aria-label="Operations and reliability product" data-reveal>
            <div className="vitalis-sec-brand">
              <span className="status-badge is-mint">
                <i aria-hidden="true" />
                Also from Bien · Operations &amp; Reliability
              </span>
              <ProductBrandLogo product="vitalis" variant="light" height={34} />
            </div>

            <div className="vitalis-sec-copy">
              <h3 className="display">Downtime happens. Know before your customers do.</h3>
              <p>
                Built for engineering and operations teams: keep websites, customer portals, domains and security certificates watched from multiple locations, with calm alerting, on-call schedules and public status pages.
              </p>
            </div>

            <div className="vitalis-sec-actions">
              <Link className="btn-pill-ink" href="/vitalis/">
                <span>Explore Bien Vitalis</span>
                <span className="btn-circle" aria-hidden="true">
                  <ArrowRightIcon size={12} />
                </span>
              </Link>
              <Link className="inline-link arrow-right" href="/platform/">
                IT &amp; shared platform specs
                <ArrowRightIcon size={13} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* SECTION 5: EXECUTIVE RESPONSIBLE AI INSPECTOR */}
      <ResponsibleAISection />

      {/* SECTION 6: HOW TEAMS ROLL OUT BIEN + PRODUCT PHILOSOPHY */}
      <ProcessSpine />
      <EthosStage />

      {/* SECTION 7: HIGH-INTENT BUYER FAQ (SEO + CLARITY) */}
      <section id="faq" className="section section-white" aria-labelledby="faq-heading">
        <div className="container-x faq-layout">
          <div data-reveal>
            <span className="line-eyebrow">Common questions</span>
            <h2 id="faq-heading" className="display section-title" style={{ textAlign: 'left' }}>
              Straight answers before{' '}
              <span className="iris">you book a call.</span>
            </h2>
            <p className="section-lede" style={{ textAlign: 'left' }}>
              Evaluating Bien Skilluna, BienElevate or Bien Vitalis for your organisation? Here is what leadership and L&amp;D teams ask us first.
            </p>
            <div style={{ marginTop: '24px', display: 'flex', flexWrap: 'wrap', gap: '12px 20px', alignItems: 'center' }}>
              <Link className="inline-link arrow-right" href="/solutions/">
                Explore all industry solutions
                <ArrowRightIcon size={14} />
              </Link>
              <Link className="inline-link arrow-right" href="/contact/?product=suite">
                Ask our team directly
                <ArrowRightIcon size={14} />
              </Link>
            </div>
          </div>

          <div data-reveal>
            <FaqAccordion items={HOME_FAQS} idPrefix="home-faq" />
          </div>
        </div>
      </section>

      {/* SECTION 8: DIRECT CONTACT STRIP WITH COMPLETE OFFICE ADDRESS */}
      <section id="contact" className="contact-strip-sec" aria-labelledby="contact-heading">
        <div className="container-x">
          <div className="contact-card" data-reveal>
            <div>
              <span className="line-eyebrow">Talk directly to the team</span>
              <h2 id="contact-heading" className="display contact-card-title">
                Ready to see Bien on <span className="iris">your real scenarios?</span>
              </h2>
              <p className="contact-card-copy">
                Write or call the people designing and building Bien Technologies. We will walk you through Bien Skilluna, BienElevate or your industry use cases directly without a sales maze.
              </p>
              <p className="contact-office-line">
                <strong>Office:</strong> {SITE.addressFull}
              </p>
            </div>

            <CopyEmailAction subject="Bien Skilluna and BienElevate walkthrough" />
          </div>
        </div>
      </section>

      {/* ZEIGARNIK FLOATING SECTION PROGRESS RAIL (DESKTOP) */}
      <ScrollChapterRail />
    </>
  );
}
