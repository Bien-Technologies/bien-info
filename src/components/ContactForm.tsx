'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/data/site';
import { ArrowRightIcon } from './Icons';

// Web3Forms access keys are public by design: they only allow sending to the inbox they were created for.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
export const HAS_CONTACT_FORM = Boolean(ACCESS_KEY);

export const INTERESTS = ['BienElevate', 'BienVitalis', 'Both products', 'Something else'] as const;
export type Interest = (typeof INTERESTS)[number];

// Browser checks: no blank values, a domain with a dot, and 7 to 15 digits for the optional phone
const NOT_BLANK = String.raw`.*\S.*`;
const EMAIL = String.raw`[^@\s]+@[^@\s]+\.[^@\s]{2,}`;
const PHONE = String.raw`\+?(?:[ \-]*\d){7,15}[ \-]*`;

// Placeholder and disposable-inbox domains, and throwaway names, that we cannot reply to
const DUMMY_DOMAINS = new Set(
  ('example.com example.org example.net test.com test.in abc.com xyz.com asdf.com dummy.com fake.com ' +
    'mailinator.com guerrillamail.com guerrillamail.net sharklasers.com 10minutemail.com temp-mail.org tempmail.com ' +
    'tempmail.net tempmailo.com yopmail.com trashmail.com getnada.com nada.email dispostable.com maildrop.cc ' +
    'throwawaymail.com fakeinbox.com mintemail.com mohmal.com emailondeck.com moakt.com spamgourmet.com mailnesia.com').split(' '),
);
const DUMMY_NAMES = new Set(['test', 'testing', 'dummy', 'fake', 'abc', 'abcd', 'xyz', 'asdf', 'qwerty', 'aaa', 'na', 'none']);

function emailProblem(value: string) {
  const [name, domain = ''] = value.trim().toLowerCase().split('@');
  return DUMMY_DOMAINS.has(domain) || DUMMY_NAMES.has(name)
    ? 'Please use a real email address that we can reply to.'
    : '';
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactForm({ subject, defaultInterest }: { subject: string; defaultInterest: Interest }) {
  const [status, setStatus] = useState<Status>('idle');
  const [interest, setInterest] = useState<Interest>(defaultInterest);

  // The page reads ?product= after it loads, so follow it when it changes
  useEffect(() => setInterest(defaultInterest), [defaultInterest]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append('access_key', ACCESS_KEY as string);
    data.append('subject', subject);
    data.append('from_name', `${SITE.name} website`);
    setStatus('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Submission failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="contact-form cx-form" onSubmit={handleSubmit} aria-labelledby="contact-form-heading">
      <h2 id="contact-form-heading" className="display">
        Talk to our team
      </h2>

      <div className="contact-form-row">
        <label>
          Full name
          <input type="text" name="name" autoComplete="name" maxLength={100} pattern={NOT_BLANK} title="Please enter your name." required />
        </label>
        <label>
          Work email
          <input
            type="email"
            name="email"
            autoComplete="email"
            maxLength={150}
            pattern={EMAIL}
            title="Please enter a full email address, such as name@company.com."
            onChange={(e) => e.target.setCustomValidity(emailProblem(e.target.value))}
            required
          />
        </label>
      </div>

      <div className="contact-form-row">
        <label>
          Company
          <input
            type="text"
            name="company"
            autoComplete="organization"
            maxLength={120}
            pattern={NOT_BLANK}
            title="Please enter your company name."
            required
          />
        </label>
        <label>
          <span>
            Phone <em>(optional)</em>
          </span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            maxLength={30}
            pattern={PHONE}
            title="Use 7 to 15 digits. You may add +, spaces or hyphens."
          />
        </label>
      </div>

      <label>
        I am interested in
        <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value as Interest)}>
          {INTERESTS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>

      <label>
        How can we help?
        <textarea
          name="message"
          rows={4}
          maxLength={3000}
          onChange={(e) =>
            e.target.setCustomValidity(e.target.value && !e.target.value.trim() ? 'Please write a message.' : '')
          }
          placeholder="Your team size, the conversations you want to practise, or the systems you need to monitor."
          required
        />
      </label>

      {/* Honeypot: hidden from people, bots tick it and Web3Forms drops the message */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" hidden />

      <button type="submit" className="btn-pill-ink contact-form-submit" disabled={status === 'sending'}>
        <span>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</span>
        <span className="btn-circle" aria-hidden="true">
          <ArrowRightIcon size={12} />
        </span>
      </button>

      <p className="cx-consent">
        We use these details only to reply to you. See our <Link href="/privacy/">privacy policy</Link>.
      </p>

      <p role="status" className="cx-status">
        {status === 'sent' && 'Thank you. Your enquiry has been sent and we will reply by email.'}
        {status === 'error' && (
          <>
            The enquiry could not be sent. Please email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> instead.
          </>
        )}
      </p>
    </form>
  );
}
