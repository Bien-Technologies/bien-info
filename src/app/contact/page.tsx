import { directDraft } from '@/lib/enquiryDraft';
import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SITE, elevateUrl } from '@/data/site';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Book a product demo or contact us',
  description:
    'Request a demo of Bien Elevate or Bien Vitalis, arrange a technical review or contact Bien Technologies about partnerships and investment.',
  openGraph: { type: 'website', siteName: 'Bien Technologies', url: '/contact/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: `${SITE.domain}/contact/` },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="contact-heading">
        <div className="wrap">
          <span className="kicker">Contact Bien Technologies</span>
          <h1 id="contact-heading" className="h-page">
            Book a demo or contact us
          </h1>
          <p className="lede">
            Request a demonstration of Bien Elevate, Bien Vitalis or both. For a technical review, select
            Technical evaluation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          <ContactForm />
          <aside className="contact-aside" aria-label="Other ways to reach us">
            <h2 className="h-sub">Other ways to reach us</h2>
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a className="link" href={directDraft('general')}>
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
