import { directDraft } from '@/lib/enquiryDraft';
import type { Metadata } from 'next';
import React from 'react';
import { SITE, OG } from '@/data/site';

export const metadata: Metadata = {
  title: 'Website privacy notice',
  description: 'How Bien Technologies handles website visits, theme preferences, contact forms and beta pilot enquiries, and how to contact us about your privacy.',
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', url: '/privacy/', images: ['/og/bien-og-1200x630.png'] },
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
            Vercel hosts our website. It processes technical request data, such as your IP address, browser
            information and requested pages, to deliver and protect the site. We do not run advertising or
            analytics trackers on this website.
          </p>
          <p>
            We host our fonts on this website. We use Sanity to manage editorial content. When an article
            includes images hosted by Sanity, your browser requests them from Sanity’s image service.
          </p>
          <p>Your browser stores your theme choice on this device so the site can use it on your next visit. We also store your chosen billing country in your browser. You can select System in the footer to follow your device settings.</p>
          <h2>Contact and pilot enquiries</h2>
          <p>
            We use your name, email address, message and enquiry details to respond to you. You may also
            provide your organisation and phone number. Pilot applications include the product, team size,
            use case and, for Elevate, preferred languages.
          </p>
          <p>
            When you submit the form online, Web3Forms delivers your enquiry to our team. If you use an
            email link or open a draft instead, your email provider sends the message when you choose to send it.
          </p>

          <h2>Retention and your choices</h2>
          <p>
            Enquiries are kept in our business email. You can ask us what we hold about you, ask us to
            correct it or ask us to delete it, by writing to the address below.
          </p>

          <h2>Product workspaces</h2>
          <p>
            Data that you or your organisation put into Bien Elevate or Bien Vitalis is handled under
            that product’s terms and your organisation’s agreement, not under this website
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
