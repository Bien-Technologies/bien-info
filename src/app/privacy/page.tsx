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
            This informational website for Bien Technologies does not run advertising trackers and does not use hidden lead-capture forms. When you choose to email {SITE.email} or call {SITE.phoneDisplay}, your message is handled directly by our team to respond to your enquiry.
          </p>

          <h2>Product workspaces</h2>
          <p>
            Customer workspaces in Bien Skilluna, BienElevate and Bien Vitalis are tenant-isolated with separate PostgreSQL databases per product and explicit role permissions. Product-specific privacy notices and data-processing agreements apply when an organisation creates a workspace.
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

