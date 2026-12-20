import type { Metadata } from 'next';
import React from 'react';
import { SITE } from '@/data/site';
import { MagneticButton } from '@/components/MagneticButton';

export const metadata: Metadata = {
  title: 'Privacy policy (Draft, to be reviewed)',
  description:
    'Draft privacy policy notice for bientechnologies.com, awaiting formal legal review by Bien Technologies.',
  alternates: { canonical: 'https://bientechnologies.com/privacy/' },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="sub-hero" aria-labelledby="privacy-heading">
        <div className="container-x">
          <span className="line-eyebrow">Legal notice</span>
          <h1 id="privacy-heading" className="display sub-hero-title">
            Privacy policy
          </h1>
          <p className="draft-banner">
            <strong>Draft, to be reviewed:</strong> This page is a plain placeholder prepared for legal review by Bien Technologies before final sign-off.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x prose-stack">
          <h2>What this website collects</h2>
          <p>
            This site does not use advertising trackers or hidden lead-capture forms. Email and phone enquiries go directly to our team. If you use the form on our contact page, the details you enter (name, work email, company, optional phone number, product interest and message) are sent to our inbox through Web3Forms, a third-party form service.
          </p>

          <h2>Product workspaces</h2>
          <p>
            Elevate and Vitalis workspaces are tenant-isolated with separate databases per product and role-based access. Product privacy notices and DPAs apply when you create a workspace.
          </p>

          <h2>Contact for privacy questions</h2>
          <p>
            Bien Technologies, {SITE.addressFull}. Email {SITE.email} or telephone {SITE.phoneDisplay}.
          </p>

          <div style={{ marginTop: '12px' }}>
            <MagneticButton href="/contact/" label="Contact Bien Technologies" />
          </div>
        </div>
      </section>
    </>
  );
}

