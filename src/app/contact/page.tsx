import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SITE, elevateUrl } from '@/data/site';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Bien Technologies',
  description:
    'Contact Bien Technologies for product demonstrations, technical evaluations, partnerships and investor enquiries.',
  alternates: { canonical: `${SITE.domain}/contact/` },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="contact-heading">
        <div className="wrap">
          <span className="kicker">Contact Bien Technologies</span>
          <h1 id="contact-heading" className="h-page">
            Let&apos;s discuss your requirements.
          </h1>
          <p className="lede">
            Connect with our team for product demonstrations, technical evaluations, partnerships or
            investor enquiries.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          <ContactForm />
          <aside className="contact-aside" aria-label="Other ways to reach us">
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a className="link" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Telephone</dt>
                <dd>
                  <a className="link" href={SITE.phoneHref}>
                    {SITE.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd>{SITE.addressFull}</dd>
              </div>
              <div>
                <dt>Products</dt>
                <dd className="link-row" style={{ marginTop: 6 }}>
                  <a className="link" href={elevateUrl('home', 'contact')}>
                    Explore Bien Elevate
                  </a>
                  <Link className="link" href="/vitalis/">
                    Explore Bien Vitalis
                  </Link>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
