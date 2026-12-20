import type { Metadata } from 'next';
import { FaqAccordion } from '@/components/FaqAccordion';
import React from 'react';
import Link from 'next/link';
import { VITALIS_NOT_IN_SCOPE } from '@/data/site';
import { MagneticButton } from '@/components/MagneticButton';
import { VitalisExplorer } from '@/components/VitalisExplorer';
import { CopyEmailAction } from '@/components/CopyEmailAction';
import { ProductBrandLogo } from '@/components/ProductBrandLogo';
import { ArrowRightIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Website, API & SSL Monitoring with On-Call: Bien Vitalis',
  description:
    'Monitor websites, APIs and SSL certificates, alert whoever is on call and keep customers updated with a status page.',
  alternates: { canonical: 'https://bientechnologies.com/vitalis/' },
};

const VITALIS_FAQS = [
  {
    q: 'What can Vitalis monitor?',
    a: 'Websites, APIs, SSL certificates, domains and servers, including TCP, DNS, ICMP and heartbeat checks.',
  },
  {
    q: 'How do you avoid false alarms?',
    a: 'A failure is confirmed from more than one region before anyone is alerted.',
  },
  {
    q: 'Who gets told when something breaks?',
    a: 'Whoever your on-call schedule names, with escalation if nobody acknowledges.',
  },
  {
    q: 'Can customers see what is happening?',
    a: 'Yes. You can publish a public or private status page and post updates during an incident.',
  },
];

const THREE_STEPS = [
  {
    num: '01',
    title: 'Watch',
    desc: 'HTTP(S), APIs, TCP, DNS, ICMP, SSL/TLS, and domains—from multi-region and private probes.',
  },
  {
    num: '02',
    title: 'Alert',
    desc: 'Quorum confirmation, then grouped alerts through schedules, overrides, and escalations.',
  },
  {
    num: '03',
    title: 'Communicate',
    desc: 'Incidents, maintenance, postmortems, status pages, and SLO reports in one workspace.',
  },
] as const;

export default function VitalisPage() {
  return (
    <>
      <section className="sub-hero" aria-labelledby="vitalis-heading">
        <div className="container-x sub-hero-grid">
          <div>
            <div style={{ marginBottom: '18px' }}>
              <ProductBrandLogo product="vitalis" variant="light" height={44} eager />
            </div>
            <span className="line-eyebrow">Website, API, SSL and uptime monitoring</span>
            <h1 id="vitalis-heading" className="display sub-hero-title">
              3:10 AM. <span className="iris">Your API stops answering.</span>
            </h1>
            <p className="sub-hero-lede">
              Vitalis spots the failure, alerts whoever is on call, and helps you tell customers what is happening.
            </p>
            <div className="hero-actions">
              <MagneticButton href="/contact/?product=vitalis" label="See how it works" />
              <Link className="btn-pill-outline" href="/platform/">
                Inspect shared platform
              </Link>
            </div>
          </div>

          <div className="sub-hero-art" style={{ background: 'var(--vitalis-dark)', padding: '12px' }}>
            <img
              src="/art/vitalis/pulse.webp"
              alt="Bien Vitalis heartbeat trace monitoring website and portal uptime"
              width={1920}
              height={800}
              style={{ borderRadius: '18px', mixBlendMode: 'normal', maxHeight: '280px', width: '100%', objectFit: 'cover' }}
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* The problem & three steps */}
      <section className="section">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">Hearing it from a customer is hearing it late</span>
            <h2 className="display section-title">
              Caught. Paged. <span className="iris">Customers told.</span>
            </h2>
            <p className="section-lede">
              A page loads but the login behind it does not. A certificate expires on a Sunday. Vitalis is built to tell you first.
            </p>
          </div>

          <div className="cards-3" data-reveal>
            {THREE_STEPS.map((step) => (
              <article key={step.num} className="info-card is-tinted">
                <span className="mono" style={{ fontSize: '12px', color: 'var(--brand-deep)', letterSpacing: '0.1em' }}>
                  STEP {step.num}
                </span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 8-screen capability explorer */}
      <section className="section section-soft" aria-labelledby="vitalis-cap-heading">
        <div className="container-x">
          <div className="section-head-center" data-reveal>
            <span className="center-eyebrow">In product scope today</span>
            <h2 id="vitalis-cap-heading" className="display section-title">
              One place from first alert <span className="iris">to final update.</span>
            </h2>
            <p className="section-lede">
              Checks and certificates, on-call and incidents, status pages and SLOs. Fewer tools to stitch together.
            </p>
          </div>

          <VitalisExplorer />
        </div>
      </section>

      <section className="section" aria-labelledby="vitalis-faq-heading">
        <div className="container-x faq-layout">
          <div data-reveal>
            <span className="line-eyebrow">Common questions</span>
            <h2 id="vitalis-faq-heading" className="display section-title" style={{ textAlign: 'left' }}>
              Before you <span className="iris">trust an alert.</span>
            </h2>
          </div>
          <div data-reveal>
            <FaqAccordion items={VITALIS_FAQS} idPrefix="vitalis-faq" />
          </div>
        </div>
      </section>

      {/* Honest scope boundaries */}
      <section className="section" aria-labelledby="vitalis-not-heading">
        <div className="container-x">
          <div className="cards-2" data-reveal>
            <article className="info-card">
              <span className="mono" style={{ fontSize: '11.5px', color: 'var(--brand-deep)', letterSpacing: '0.08em' }}>
                HONEST SCOPE BOUNDARIES
              </span>
              <h2 id="vitalis-not-heading" className="display" style={{ fontSize: '28px' }}>
                What Bien Vitalis is not
              </h2>
              <p>
                Good tools say where they stop. Vitalis watches from the outside and does not try to be:
              </p>
              <ul className="check-list">
                {VITALIS_NOT_IN_SCOPE.map((item) => (
                  <li key={item}>
                    <span className="mono" style={{ color: 'var(--haze)' }}>
                      &times;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="info-card is-tinted">
              <span className="mono" style={{ fontSize: '11.5px', color: 'var(--brand-deep)', letterSpacing: '0.08em' }}>
                AUTOMATION &amp; AI ASSISTANTS
              </span>
              <h2 className="display" style={{ fontSize: '28px' }}>
                OpenAPI, CLI, Terraform and MCP
              </h2>
              <p>
                OpenAPI, CLI, and Terraform for monitors and escalations. Opsgenie and Grafana OnCall importers. MCP for AI assistants.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: '14px' }}>
                <Link className="inline-link arrow-right" href="/platform/">
                  Read shared platform details
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </article>
          </div>

          <div className="contact-card" style={{ marginTop: '44px' }} data-reveal>
            <div>
              <span className="line-eyebrow">Send us a message to start</span>
              <h2 className="display contact-card-title">
                Hear it from your monitor, <span className="iris">not your inbox.</span>
              </h2>
              <p className="contact-card-copy">
                Tell us what you cannot afford to lose. We will show you how Vitalis watches it.
              </p>
            </div>
            <CopyEmailAction subject="Bien Vitalis demo" />
          </div>
        </div>
      </section>
    </>
  );
}

