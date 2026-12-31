import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SITE, contactHref, elevateUrl } from '@/data/site';
import { SectionHead, CtaBand } from '@/components/Blocks';

export const metadata: Metadata = {
  title: { absolute: 'About Bien Technologies' },
  description:
    'Bien Technologies develops AI-focused enterprise software for workplace learning and digital operations from Noida, India.',
  alternates: { canonical: `${SITE.domain}/company/` },
};

export default function CompanyPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="company-heading">
        <div className="wrap">
          <span className="kicker">About Bien Technologies</span>
          <h1 id="company-heading" className="h-page" style={{ maxWidth: '22ch' }}>
            Building enterprise AI software around real business workflows.
          </h1>
          <p className="lede">
            Bien Technologies develops AI-focused enterprise software for workplace learning and
            digital operations. Our approach combines product-focused design, responsible AI and
            reusable engineering foundations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap rows">
          <div>
            <h2 className="h-sub">Mission and product philosophy</h2>
            <div>
              <p>
                We aim to make demanding work easier to prepare for and easier to manage. A product
                earns its place when it fits a task people already do: rehearsing a difficult
                conversation, or finding and fixing a failing service before the effects spread.
              </p>
              <p style={{ marginTop: 14 }}>
                AI is used where it helps with that task, such as playing a counterpart or drafting an
                incident summary. Judgements about people and actions on live systems stay with the
                people accountable for them.
              </p>
            </div>
          </div>

          <div>
            <h2 className="h-sub">Product portfolio</h2>
            <div>
              <p>
                <strong>Bien Elevate</strong> is for conversation practice and coaching.{' '}
                <strong>Bien Vitalis</strong> is for service monitoring and incident management.
              </p>
              <p style={{ marginTop: 14 }}>
                The two serve different users, but the underlying needs are alike: organisations want
                their data kept apart from others, access controlled by role, activity that can be
                audited and feedback that can be understood. Solving those once lets each product
                concentrate on its own domain and leaves room for further AI products.
              </p>
              <div className="link-row">
                <a className="link" href={elevateUrl('home', 'company')}>
                  Explore Bien Elevate
                </a>
                <Link className="link" href="/vitalis/">
                  Explore Bien Vitalis
                </Link>
              </div>
            </div>
          </div>

          <div>
            <h2 className="h-sub">Engineering approach</h2>
            <div>
              <ul className="bullets">
                <li>Shared libraries for identity, tenancy, audit and notifications</li>
                <li>Separate applications and databases for each product</li>
                <li>Interfaces documented and described openly, such as REST with OpenAPI</li>
                <li>Configurable providers, so a workspace is not tied to one AI vendor</li>
              </ul>
              <div className="link-row">
                <Link className="link" href="/platform/">
                  Review the architecture
                </Link>
              </div>
            </div>
          </div>

          <div>
            <h2 className="h-sub">Responsible AI principles</h2>
            <div>
              <ul className="bullets">
                <li>People make decisions that affect people and production systems</li>
                <li>Feedback should be explainable and open to human review</li>
                <li>Data handling is described plainly, including what goes to AI providers</li>
              </ul>
              <div className="link-row">
                <Link className="link" href="/responsible-ai/">
                  Read our approach to responsible AI
                </Link>
              </div>
            </div>
          </div>

          <div>
            <h2 className="h-sub">Where we are</h2>
            <div>
              <address>{SITE.addressFull}</address>
              <p style={{ marginTop: 14 }}>
                For business, partnership and investor conversations, use our contact form or write to{' '}
                <a className="link" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Discuss the company with us"
        text="We welcome conversations with investors, strategic partners and enterprise customers."
        primary={['Make an investor enquiry', contactHref({ type: 'investor' })]}
        secondary={['Discuss a partnership', contactHref({ type: 'partnership' })]}
      />
    </>
  );
}
