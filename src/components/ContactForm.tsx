'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/data/site';

// Web3Forms access keys are public by design: they only allow sending to the inbox they were created for.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
export const HAS_CONTACT_FORM = Boolean(ACCESS_KEY);

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactForm({ subject }: { subject: string }) {
  const [status, setStatus] = useState<Status>('idle');

  if (!ACCESS_KEY) return null;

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
    <section className="section section-white" aria-labelledby="contact-form-heading">
      <div className="container-x">
        <form className="info-card contact-form" onSubmit={handleSubmit}>
          <h2 id="contact-form-heading" className="display">
            Send us your query
          </h2>

          <div className="contact-form-row">
            <label>
              Name
              <input type="text" name="name" autoComplete="name" maxLength={100} required />
            </label>
            <label>
              Email
              <input type="email" name="email" autoComplete="email" maxLength={150} required />
            </label>
          </div>

          <label>
            Message
            <textarea name="message" rows={5} maxLength={3000} required />
          </label>

          {/* Honeypot: hidden from people, bots tick it and Web3Forms drops the message */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" hidden />

          <p>
            We use these details only to reply to you. See our <Link href="/privacy/">privacy policy</Link>.
          </p>

          <button type="submit" className="btn-pill-ink contact-form-submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>

          <p role="status">
            {status === 'sent' && 'Thank you. Your message has been sent and we will reply by email.'}
            {status === 'error' && (
              <>
                The message could not be sent. Please email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> instead.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
