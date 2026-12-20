'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE, elevateUrl } from '@/data/site';
import { getIndustryBySlug } from '@/data/solutions';
import { CopyEmailAction } from './CopyEmailAction';
import { ContactForm, HAS_CONTACT_FORM, type Interest } from './ContactForm';
import { ProductBrandLogo } from './ProductBrandLogo';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';
import { FaqAccordion } from './FaqAccordion';

const NEXT_STEPS = [
  { title: 'Tell us what you need', desc: 'A few lines about your team, your conversations or your systems is enough.' },
  { title: 'We reply by email', desc: 'A person on our team reads it and writes back with any questions.' },
  { title: 'See it on your scenario', desc: 'We walk you through the product using the situation you described.' },
];

const CONTACT_FAQS = [
  {
    q: 'What should I include in my message?',
    a: 'Your company, team size, which product you are looking at and the conversation or system that matters most to you.',
  },
  {
    q: 'Can I try BienElevate before talking to you?',
    a: 'Yes. You can start a practice conversation free at bienelevate.com.',
  },
  {
    q: 'What happens to my details?',
    a: 'We use them only to reply to you. The privacy policy explains how the form is handled.',
  },
];

export function ContactClient() {
  const [product, setProduct] = useState<string | null>(null);
  const [industrySlug, setIndustrySlug] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setProduct(params.get('product'));
    setIndustrySlug(params.get('industry'));
  }, []);

  const industry = industrySlug ? getIndustryBySlug(industrySlug) : undefined;
  const isVitalis = product === 'vitalis';
  const isSuite = product === 'suite';

  const subject = industry
    ? `${industry.shortName} suite walkthrough`
    : isSuite
      ? 'Bien Elevate walkthrough'
      : isVitalis
          ? 'Bien Vitalis demo'
          : 'Bien Technologies enquiry';

  const contextHeading = industry
    ? `Book a ${industry.shortName} walkthrough`
    : isSuite
      ? 'Book a Bien Elevate walkthrough'
      : isVitalis
          ? 'Request a Bien Vitalis walkthrough'
          : 'Talk directly with the team';

  const contextCopy = industry
    ? `Tell us about your ${industry.shortName} teams and frontline conversations—we will prepare a focused Elevate session.`
    : isSuite
      ? 'Share your roles and practice goals. We reply directly and arrange an Elevate walkthrough.'
      : isVitalis
          ? 'Email what you need monitored—sites, portals, or certificates. Direct reply, no ticket queue.'
          : HAS_CONTACT_FORM
            ? 'Email, call, or send your query using the form below.'
            : 'Email or call the team directly. No contact form black box.';

  const interest: Interest = isVitalis
    ? 'BienVitalis'
    : product === 'suite' && !industry
      ? 'Both products'
      : 'BienElevate';

  return (
    <>
      <section className="cx-hero" aria-labelledby="contact-page-heading">
        <div className="container-x cx-grid">
          <div className="cx-intro">
            <span className="cx-eyebrow">Contact Bien Technologies</span>
            <h1 id="contact-page-heading" className="display cx-title">
              {contextHeading}
            </h1>
            <p className="cx-lede">{contextCopy}</p>

            <ol className="cx-steps">
              {NEXT_STEPS.map((step, i) => (
                <li key={step.title}>
                  <span className="cx-step-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h2>{step.title}</h2>
                    <p>{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <dl className="cx-direct">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`}>{SITE.email}</a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
                </dd>
              </div>
            </dl>
          </div>

          {HAS_CONTACT_FORM ? (
            <ContactForm subject={subject} defaultInterest={interest} />
          ) : (
            <div className="cx-form">
              <CopyEmailAction subject={subject} />
            </div>
          )}
        </div>
      </section>

      <section className="section section-white" aria-labelledby="contact-products-heading">
        <div className="container-x">
          <div className="section-head-center">
            <span className="center-eyebrow">Our products</span>
            <h2 id="contact-products-heading" className="display section-title">
              Know what you are <span className="iris">looking for?</span>
            </h2>
          </div>
          <div className="cards-2 cx-products">
            <article className="info-card is-tinted">
              <ProductBrandLogo product="elevate" variant="light" height={36} />
              <h3>AI roleplay practice for your team</h3>
              <p>Rehearse sales, service and manager conversations, with coaching after every try.</p>
              <div className="cx-links">
                <a
                  className="inline-link"
                  href={elevateUrl('contact', 'contact-elevate-demo')}
                  rel="noopener"
                  aria-label="Book a team demo, on bienelevate.com"
                >
                  Book a team demo
                  <ArrowUpRightIcon size={13} />
                </a>
                <a
                  className="inline-link"
                  href={elevateUrl('try', 'contact-elevate-try')}
                  rel="noopener"
                  aria-label="Start free, on bienelevate.com"
                >
                  Start free
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>
            </article>

            <article className="info-card is-tinted">
              <ProductBrandLogo product="vitalis" variant="light" height={36} />
              <h3>Uptime monitoring and on-call</h3>
              <p>Websites, APIs and certificates watched, with alerting, incidents and status pages.</p>
              <div className="cx-links">
                <Link className="inline-link arrow-right" href="/vitalis/">
                  Explore Bien Vitalis
                  <ArrowRightIcon size={14} />
                </Link>
                <a
                  className="inline-link arrow-right"
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent('Bien Vitalis demo')}`}
                >
                  Email about a demo
                  <ArrowRightIcon size={14} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-faq-heading">
        <div className="container-x faq-layout">
          <div>
            <span className="line-eyebrow">Before you write</span>
            <h2 id="contact-faq-heading" className="display section-title" style={{ textAlign: 'left' }}>
              Common <span className="iris">questions.</span>
            </h2>

            <h3 className="cx-office-title">Office</h3>
            <address className="cx-address">
              {SITE.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <div className="cx-links">
              <Link className="inline-link arrow-right" href="/solutions/">
                Industry solutions
                <ArrowRightIcon size={14} />
              </Link>
              <Link className="inline-link arrow-right" href="/responsible-ai/">
                Responsible AI
                <ArrowRightIcon size={14} />
              </Link>
              <Link className="inline-link arrow-right" href="/platform/">
                IT platform specs
                <ArrowRightIcon size={14} />
              </Link>
            </div>
          </div>
          <div>
            <FaqAccordion items={CONTACT_FAQS} idPrefix="contact-faq" />
          </div>
        </div>
      </section>
    </>
  );
}
