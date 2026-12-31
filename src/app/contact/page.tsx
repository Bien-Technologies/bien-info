import { visiblePlans } from '@/components/Plans';
import { directDraft } from '@/lib/enquiryDraft';
import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SITE, elevateUrl } from '@/data/site';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Apply for the beta pilot or book a demo',
  description:
    'Apply for the Bien Elevate or Bien Vitalis beta pilot, book a 20-minute product demonstration, request a technical review or contact Bien Technologies.',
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
            Apply for the pilot or book a demo
          </h1>
          <p className="lede">
            Choose Bien Elevate, Bien Vitalis or both. You can also request a technical review or send a general enquiry.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap contact-grid">
          <ContactForm plans={{elevate:visiblePlans("elevate").map(p=>p.name), vitalis:visiblePlans("vitalis").map(p=>p.name)}} />
          <aside className="contact-aside" aria-label="Next steps and contact details">
            <div className="contact-next">
              <h2 className="h-sub">What happens next</h2>
              <ol className="next-steps">
                <li>We review your enquiry and the products you’ve selected.</li>
                <li>We contact you to discuss your use case.</li>
                <li>We agree on the next step. If you book a product demo, it lasts 20 minutes.</li>
              </ol>
            </div>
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
                    Explore Bien Elevate (Beta) ↗
                  </a>
                  <Link className="link" href="/vitalis/">
                    Explore Bien Vitalis (Beta)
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
