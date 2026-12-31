import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SITE, contactHref, elevateUrl } from '@/data/site';
import { SectionHead, CtaBand } from '@/components/Blocks';
import { ElevateDemo } from '@/components/ElevateDemo';
import { VitalisDemo, ServiceChart } from '@/components/VitalisDemo';

export const metadata: Metadata = {
  title: { absolute: 'Bien Technologies | Enterprise AI software for people and operations' },
  description:
    'Bien Technologies builds Bien Elevate for AI conversation practice and coaching, and Bien Vitalis for service monitoring and incident management.',
  alternates: { canonical: `${SITE.domain}/` },
};

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="home-heading">
        <div className="wrap split is-center">
          <div>
            <span className="kicker">Bien Technologies</span>
            <h1 id="home-heading" className="h-display">
              Enterprise AI software for people and operations.
            </h1>
            <p className="lede">
              We build products that help teams strengthen workplace conversations and manage the
              reliability of critical digital services: Bien Elevate and Bien Vitalis.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#products">
                Explore our products
              </a>
              <Link className="btn btn-secondary" href="/contact/">
                Contact our team
              </Link>
            </div>
          </div>

          <div
            className="hero-plane"
            role="img"
            aria-label="Illustration of two product screens: a Bien Elevate coaching conversation and a Bien Vitalis service incident"
          >
            <div className="console">
              <div className="console-bar">
                <strong>Bien Elevate</strong>
                <span className="pill">Practice</span>
              </div>
              <div className="console-body">
                <div className="bubble">
                  <b>AI counterpart</b>Your proposal is above our budget. What is the added value?
                </div>
                <div className="bubble me">
                  <b>You</b>Let me walk through the scope and support included.
                </div>
                <div className="feedback">
                  <strong>Coaching</strong>
                  <p className="muted">Ask which cost matters most to the buyer.</p>
                </div>
              </div>
              <p className="console-note">Illustrative</p>
            </div>
            <div className="console">
              <div className="console-bar">
                <strong>Bien Vitalis</strong>
                <span className="pill warn">Investigating</span>
              </div>
              <div className="console-body">
                <strong>Payments API</strong>
                <ServiceChart />
                <ol className="timeline">
                  <li>
                    <b>Check failed</b>
                  </li>
                  <li>
                    <b>On-call notified</b>
                  </li>
                  <li>
                    <b>Update drafted</b>
                  </li>
                </ol>
              </div>
              <p className="console-note">Illustrative</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="products" aria-labelledby="products-heading">
        <div className="wrap">
          <SectionHead kicker="Product portfolio" title="Two products, one engineering company" id="products-heading">
            Each product solves a distinct operational problem and can be adopted on its own.
          </SectionHead>
          <div className="product-pair">
            <article className="product-block">
              <img src="/brand/bienelevate-logo.png" alt="Bien Elevate" width={101} height={46} />
              <span className="kicker is-elevate">AI Conversation Practice &amp; Coaching</span>
              <h3 className="h-sub">Build confidence through realistic conversation practice.</h3>
              <p>
                Enterprise teams rehearse workplace conversations with AI counterparts, review
                structured feedback and improve through repeated practice.
              </p>
              <ul className="bullets is-elevate">
                <li>Ready-made and custom scenarios</li>
                <li>Rubric-based feedback with human review</li>
                <li>Assignments and team readiness reporting</li>
              </ul>
              <div className="actions">
                <a className="btn btn-primary" href={elevateUrl('home', 'home-portfolio')}>
                  Explore Bien Elevate
                </a>
                <Link className="btn btn-secondary" href={contactHref({ product: 'elevate', type: 'demo' })}>
                  Request a demo
                </Link>
              </div>
            </article>

            <article className="product-block is-vitalis">
              <img src="/brand/vitalis-logo.png" alt="Bien Vitalis" width={117} height={46} />
              <span className="kicker is-vitalis">Digital Service Monitoring &amp; Incident Management</span>
              <h3 className="h-sub">Monitor critical services and coordinate incident response.</h3>
              <p>
                Service monitoring, on-call alerting, incident management and status communications in
                one operational workspace.
              </p>
              <ul className="bullets is-vitalis">
                <li>Website, API and protocol checks</li>
                <li>Schedules and escalation for on-call teams</li>
                <li>Incident timelines and status pages</li>
              </ul>
              <div className="actions">
                <Link className="btn btn-primary" href="/vitalis/">
                  Explore Bien Vitalis
                </Link>
                <Link className="btn btn-secondary" href={contactHref({ product: 'vitalis', type: 'demo' })}>
                  Request a demo
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section warm" aria-labelledby="elevate-flow-heading">
        <div className="wrap split is-wide-right">
          <div>
            <SectionHead kicker="How Elevate works" title="Rehearse, review, repeat" id="elevate-flow-heading">
              A learner chooses a scenario, responds to a realistic objection and uses the feedback in
              the next attempt.
            </SectionHead>
            <Link className="link" href="/solutions/">
              See scenarios by industry
            </Link>
          </div>
          <ElevateDemo />
        </div>
      </section>

      <section className="section" aria-labelledby="vitalis-flow-heading">
        <div className="wrap split is-wide-left">
          <VitalisDemo />
          <div>
            <SectionHead kicker="How Vitalis works" title="From a failed check to a clear update" id="vitalis-flow-heading">
              A monitor detects a problem, the on-call engineer is alerted and the team keeps
              stakeholders informed from the same workspace.
            </SectionHead>
            <Link className="link" href="/vitalis/">
              Review monitoring and incident capabilities
            </Link>
          </div>
        </div>
      </section>

      <section className="section cool" aria-labelledby="foundation-heading">
        <div className="wrap">
          <SectionHead kicker="Shared engineering foundation" title="Built once, applied to each product" id="foundation-heading">
            Common libraries give every Bien product the same approach to access, data boundaries and
            integration.
          </SectionHead>
          <div className="columns">
            <div>
              <h3 className="h-item">Identity and access</h3>
              <p>Role-based permissions, with SAML and OIDC single sign-on configured per workspace.</p>
            </div>
            <div>
              <h3 className="h-item">Workspace separation</h3>
              <p>Database row-level security keeps one organisation&apos;s records apart from another&apos;s.</p>
            </div>
            <div>
              <h3 className="h-item">Separate product data</h3>
              <p>Each product keeps its own database and its own product-specific rules.</p>
            </div>
            <div>
              <h3 className="h-item">Integration interfaces</h3>
              <p>APIs, directory sync, webhooks and MCP, according to the product.</p>
            </div>
          </div>
          <div className="link-row">
            <Link className="link" href="/platform/">
              Review the architecture
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="rai-heading">
        <div className="wrap split">
          <SectionHead kicker="Responsible AI" title="People keep the authority" id="rai-heading">
            Automation prepares information. Your managers, engineers and administrators decide what
            to do with it.
          </SectionHead>
          <div>
            <ul className="bullets">
              <li>Coaching feedback supports learning and can be reviewed by a person.</li>
              <li>Incident drafts from AI are suggestions until an engineer approves them.</li>
              <li>Workspace administrators control roles, providers and retention settings.</li>
            </ul>
            <div className="link-row">
              <Link className="link" href="/responsible-ai/">
                Read our approach to responsible AI
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section warm" aria-labelledby="company-heading">
        <div className="wrap split">
          <SectionHead kicker="The company" title="Software built around real workflows" id="company-heading">
            Bien Technologies develops AI-focused enterprise software for workplace learning and
            digital operations from Noida, India.
          </SectionHead>
          <div>
            <p className="muted">
              Elevate and Vitalis address two moments where preparation matters: a conversation with a
              customer or colleague, and a service that stops working. Both are built on the same
              engineering foundation, which lets the portfolio grow without starting again.
            </p>
            <div className="link-row">
              <Link className="link" href="/company/">
                About Bien Technologies
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Talk to us about your requirements"
        text="Product demonstrations, technical evaluations, partnerships and investor enquiries."
        primary={['Contact our team', '/contact/']}
        secondary={['Request a technical evaluation', contactHref({ type: 'technical' })]}
      />
    </>
  );
}
