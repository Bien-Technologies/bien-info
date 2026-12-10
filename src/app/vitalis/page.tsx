import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { VITALIS_NOT_IN_SCOPE } from '@/data/site';
import { MagneticButton } from '@/components/MagneticButton';
import { VitalisExplorer } from '@/components/VitalisExplorer';
import { CopyEmailAction } from '@/components/CopyEmailAction';
import { ProductBrandLogo } from '@/components/ProductBrandLogo';
import { ArrowRightIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Bien Vitalis: Intelligent monitoring and uptime reliability',
  description:
    'Website, portal, SSL/TLS, domain and uptime monitoring from multiple locations, with alerting, on-call, incidents, maintenance, status pages and SLOs in one place.',
  alternates: { canonical: 'https://bientechnologies.com/vitalis/' },
};

const THREE_STEPS = [
  {
    num: '01',
    title: 'Watch',
    desc: 'Check websites, portals, multi-step APIs, TCP, DNS, ICMP, SSL/TLS certificates and domain renewals from multiple locations and private probes.',
  },
  {
    num: '02',
    title: 'Alert',
    desc: 'Confirm failures by quorum and re-checks, then route grouped alerts through on-call schedules, overrides and escalation policies.',
  },
  {
    num: '03',
    title: 'Communicate',
    desc: 'Run incident timelines, maintenance windows, change freezes, postmortems, public or private status pages and SLO reports from one workspace.',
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
            <span className="line-eyebrow">Intelligent monitoring · Uninterrupted reliability</span>
            <h1 id="vitalis-heading" className="display sub-hero-title">
              Downtime happens. <span className="iris">Know quickly.</span>
            </h1>
            <p className="sub-hero-lede">
              Website, portal, SSL/TLS, domain and uptime monitoring for teams that need to know first, with alerting, on-call, incidents, maintenance, status pages and SLOs in one place.
            </p>
            <div className="hero-actions">
              <MagneticButton href="/contact/?product=vitalis" label="See Bien Vitalis in action" />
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
            <span className="center-eyebrow">Is it down, or is it just you</span>
            <h2 className="display section-title">
              Watch, alert and <span className="iris">communicate clearly.</span>
            </h2>
            <p className="section-lede">
              A customer reports an outage before your team sees it. A certificate expires unnoticed. Nobody knows who is on call. Bien Vitalis connects every step from detection to status update.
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
              Every capability <span className="iris">under one roof.</span>
            </h2>
            <p className="section-lede">
              Inspect checks, certificates, quorum probes, on-call rotations, incidents, status pages, SLOs and monitoring-as-code automation.
            </p>
          </div>

          <VitalisExplorer />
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
                Saying plainly what a product leaves out saves engineering teams evaluation time. Bien Vitalis is focused strictly on external reliability and incident coordination:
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
                Keep monitors, escalation policies and status components versioned alongside your infrastructure. Import existing rotations from Opsgenie and Grafana OnCall, display live operations on TV and web wallboards, and connect AI assistants cleanly through the Bien Vitalis MCP server.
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
                See Bien Vitalis <span className="iris">in action.</span>
              </h2>
              <p className="contact-card-copy">
                Tell us which websites, portals, APIs or domains matter most to your team and we will arrange a direct walkthrough.
              </p>
            </div>
            <CopyEmailAction subject="Bien Vitalis demo" />
          </div>
        </div>
      </section>
    </>
  );
}

