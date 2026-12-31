import { directDraft } from '@/lib/enquiryDraft';
import type { Metadata } from 'next';
import React from 'react';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Accessibility statement',
  description: 'The accessibility target for bientechnologies.com, what has been checked, known limitations and how to report a problem.',
  openGraph: { type: 'website', siteName: 'Bien Technologies', url: '/accessibility/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: `${SITE.domain}/accessibility/` },
};

export default function AccessibilityPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="a11y-heading">
        <div className="wrap wrap-narrow">
          <span className="kicker">Accessibility</span>
          <h1 id="a11y-heading" className="h-page">
            Accessibility statement
          </h1>
          <p className="lede">We want everyone to be able to use this website.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap wrap-narrow blog-prose" style={{ marginTop: 0 }}>
          <h2>Target</h2>
          <p>
            We design this website towards WCAG 2.1 level AA. It has not had an independent audit and
            we do not claim conformance.
          </p>

          <h2>Keyboard support</h2>
          <p>
            Menus, walkthroughs, the architecture diagram and the contact form can be used with a
            keyboard. A skip link leads to the main content, focus is visible and Escape closes the
            navigation menus.
          </p>

          <h2>Screen readers</h2>
          <p>
            Pages use headings and landmarks, form fields have labels and errors are linked to their
            fields.
          </p>

          <h2>Reduced motion</h2>
          <p>
            Walkthroughs never start on their own and can be paused. If your device asks for reduced
            motion, transitions are turned off.
          </p>

          <h2>Known limitations</h2>
          <ul>
            <li>We have not completed testing with screen reader users.</li>
            <li>Images and diagrams inside older blog articles may have brief descriptions.</li>
            <li>External sites, including bienelevate.com, are outside this statement.</li>
          </ul>

          <h2>Feedback</h2>
          <p>
            Tell us about a barrier at <a href={directDraft('accessibility')}>{SITE.email}</a> or{' '}
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>. Include the page address and what you were
            trying to do.
          </p>
        </div>
      </section>
    </>
  );
}
