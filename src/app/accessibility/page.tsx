import type { Metadata } from 'next';
import React from 'react';
import { SITE } from '@/data/site';
import { MagneticButton } from '@/components/MagneticButton';

export const metadata: Metadata = {
  title: 'Accessibility statement (Draft, to be reviewed)',
  description:
    'Draft accessibility statement for bientechnologies.com and Bien Technologies products, targeting WCAG 2.1 AA.',
  alternates: { canonical: 'https://bientechnologies.com/accessibility/' },
};

export default function AccessibilityPage() {
  return (
    <>
      <section className="sub-hero" aria-labelledby="a11y-heading">
        <div className="container-x">
          <span className="line-eyebrow">Accessibility</span>
          <h1 id="a11y-heading" className="display sub-hero-title">
            Accessibility statement
          </h1>
          <p className="draft-banner">
            <strong>Draft, to be reviewed:</strong> This accessibility statement is a plain placeholder prepared for review by Bien Technologies.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x prose-stack">
          <h2>Our target standard</h2>
          <p>
            Bien Technologies targets Web Content Accessibility Guidelines (WCAG) 2.1 Level AA across our products (Bien Skilluna, BienElevate and Bien Vitalis) and across this website.
          </p>

          <h2>Measures built into this site</h2>
          <p>
            Every page provides a skip-to-content link, semantic header, navigation, main and footer landmarks, single h1 heading hierarchy, visible keyboard focus outlines, Escape-key closing for menus, descriptive link labels for external destinations, colour contrast meeting AA thresholds and full support for the prefers-reduced-motion media setting.
          </p>

          <h2>Report an accessibility issue</h2>
          <p>
            If any part of this website or a Bien product is difficult to read or operate with assistive technology or keyboard navigation, please contact us at {SITE.email} or {SITE.phoneDisplay}.
          </p>

          <div style={{ marginTop: '12px' }}>
            <MagneticButton href="/contact/" label="Report an accessibility barrier" />
          </div>
        </div>
      </section>
    </>
  );
}

