import { directDraft } from '@/lib/enquiryDraft';
import type { Metadata } from 'next';
import React from 'react';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Website privacy notice',
  description: 'What bientechnologies.com collects, how contact form enquiries are processed and how to reach us about privacy.',
  openGraph: { type: 'website', siteName: 'Bien Technologies', url: '/privacy/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: `${SITE.domain}/privacy/` },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="privacy-heading">
        <div className="wrap wrap-narrow">
          <span className="kicker">Legal</span>
          <h1 id="privacy-heading" className="h-page">
            Website privacy notice
          </h1>
          <p className="lede">This notice covers this website. Product workspaces have their own terms.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap wrap-narrow blog-prose" style={{ marginTop: 0 }}>
          <h2>What this website collects</h2>
          <p>
            The website does not set advertising or analytics trackers of its own. Like most websites,
            our hosting provider processes technical request data, such as your IP address and browser
            type, to deliver pages and protect the service.
          </p>
          <p>
            Fonts are loaded from Google Fonts and blog content and images are served by Sanity, so
            your browser makes requests to those providers when you view pages that use them.
          </p>

          <h2>Contact form</h2>
          <p>
            If you send an enquiry, we receive your name, work email, company name, optional phone
            number, enquiry type, product of interest and message. Web3Forms, a third-party form
            service, delivers these details to our inbox. We use them to respond to your enquiry and to
            continue the conversation you asked for.
          </p>

          <h2>Retention and your choices</h2>
          <p>
            Enquiries are kept in our business email. You can ask us what we hold about you, ask us to
            correct it or ask us to delete it, by writing to the address below.
          </p>

          <h2>Product workspaces</h2>
          <p>
            Data that you or your organisation put into Bien Elevate or Bien Vitalis is handled under
            that product&apos;s terms and your organisation&apos;s agreement, not under this website
            notice. Bien Elevate publishes its privacy information on bienelevate.com.
          </p>

          <h2>Privacy contact</h2>
          <p>
            Bien Technologies, {SITE.addressFull}. Email <a href={directDraft('privacy')}>{SITE.email}</a>{' '}
            or telephone <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
