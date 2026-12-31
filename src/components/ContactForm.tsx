'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/data/site';
import { getSolution } from '@/data/solutions';

// Web3Forms access keys are public by design: they only allow sending to the inbox they were created for.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

/** Add new products here; the form and the contextual links follow. */
export const PRODUCTS = { elevate: 'Bien Elevate', vitalis: 'Bien Vitalis' } as const;
const PRODUCT_CHOICES: Record<string, string> = {
  ...PRODUCTS,
  suite: 'Both products',
  help: 'Help me choose',
};

const TYPES = {
  demo: {
    label: 'Product demonstration',
    product: true,
    placeholder: 'Which scenario should the demonstration cover?',
  },
  information: {
    label: 'Product information',
    product: true,
    placeholder: 'Which feature or subscription would you like to discuss?',
  },
  technical: {
    label: 'Technical evaluation',
    product: true,
    placeholder: 'Which access, data handling or integration requirements should we review?',
  },
  partnership: {
    label: 'Partnership enquiry',
    product: false,
    placeholder: 'What partnership are you proposing?',
  },
  investor: {
    label: 'Investor enquiry',
    product: false,
    placeholder: 'Which investment topic would you like to discuss?',
  },
  general: { label: 'General enquiry', product: false, placeholder: 'Enter your question here…' },
} as const;
type TypeId = keyof typeof TYPES;

// Placeholder and disposable-inbox domains, and throwaway names, that we cannot reply to
const DUMMY_DOMAINS = new Set(
  (
    'example.com example.org example.net test.com test.in abc.com xyz.com asdf.com dummy.com fake.com ' +
    'mailinator.com guerrillamail.com guerrillamail.net sharklasers.com 10minutemail.com temp-mail.org tempmail.com ' +
    'tempmail.net tempmailo.com yopmail.com trashmail.com getnada.com nada.email dispostable.com maildrop.cc ' +
    'throwawaymail.com fakeinbox.com mintemail.com mohmal.com emailondeck.com moakt.com spamgourmet.com mailnesia.com'
  ).split(' '),
);
const DUMMY_NAMES = new Set([
  'test',
  'testing',
  'dummy',
  'fake',
  'abc',
  'abcd',
  'xyz',
  'asdf',
  'qwerty',
  'aaa',
  'na',
  'none',
]);

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;
const PHONE = /^\+?(?:[ \-()]*\d){7,15}[ \-()]*$/;

function validate(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? '').trim();
  const errors: Record<string, string> = {};
  if (!get('name')) errors.name = 'Please enter your full name.';
  const email = get('email').toLowerCase();
  const [local, domain = ''] = email.split('@');
  if (!EMAIL.test(email)) errors.email = 'Please enter a full email address, such as name@company.com.';
  else if (DUMMY_DOMAINS.has(domain) || DUMMY_NAMES.has(local))
    errors.email = 'Enter a work email address where you can receive a reply.';
  if (!get('company')) errors.company = 'Please enter your company name.';
  if (get('phone') && !PHONE.test(get('phone')))
    errors.phone = 'Use 7 to 15 digits. You may add +, spaces, hyphens or brackets.';
  if (!get('message')) errors.message = 'Please write a short message.';
  return errors;
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [type, setType] = useState<TypeId>('general');
  const [product, setProduct] = useState('help');
  const [industry, setIndustry] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const doneRef = useRef<HTMLDivElement>(null);

  // Read ?product=, ?type= and ?industry= from the link that brought the visitor here
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get('product') ?? '';
    const t = q.get('type') ?? '';
    if (Object.hasOwn(PRODUCT_CHOICES, p)) setProduct(p);
    if (Object.hasOwn(TYPES, t)) setType(t as TypeId);
    else if (p) setType('demo');
    if ((t === 'demo' || (!t && p)) && !Object.hasOwn(PRODUCT_CHOICES, p)) setProduct('suite');
    setIndustry(getSolution(q.get('industry') ?? '')?.name ?? '');
  }, []);

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus();
  }, [status]);

  const current = TYPES[type];

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }

    const productName = current.product ? PRODUCT_CHOICES[product] : '';
    data.delete('topic');
    data.delete('interest');
    data.set('enquiry_type', current.label);
    if (productName) data.set('product', productName);
    if (industry && current.product && product === 'elevate') data.set('solution', industry);
    if (!ACCESS_KEY) {
      const subject = [current.label, productName, data.get('solution')].filter(Boolean).join(' · ');
      const body = ['message', 'name', 'company', 'email', 'phone']
        .map((key) => data.get(key))
        .filter(Boolean)
        .join('\n');
      window.location.href =
        'mailto:' +
        SITE.email +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);
      return;
    }
    data.append('access_key', ACCESS_KEY);
    data.append('subject', [current.label, productName, data.get('solution')].filter(Boolean).join(' · '));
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
      setStatus('error'); // the fields keep what the visitor typed
    }
  }

  function field(name: string, label: React.ReactNode, props: React.InputHTMLAttributes<HTMLInputElement>) {
    return (
      <div className="field">
        <label htmlFor={`cf-${name}`}>{label}</label>
        <input
          id={`cf-${name}`}
          name={name}
          aria-invalid={errors[name] ? true : undefined}
          aria-describedby={errors[name] ? `cf-${name}-error` : undefined}
          onChange={() => errors[name] && setErrors(({ [name]: _, ...rest }) => rest)}
          {...props}
        />
        {errors[name] && (
          <p className="field-error" id={`cf-${name}-error`}>
            {errors[name]}
          </p>
        )}
      </div>
    );
  }

  if (status === 'sent') {
    return (
      <div className="form" ref={doneRef} tabIndex={-1} role="status">
        <h2 className="h-sub">Thank you for contacting Bien Technologies.</h2>
        <p className="muted">We received your enquiry and will reply to the email address you provided.</p>
        <button type="button" className="btn btn-secondary" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate aria-labelledby="form-heading">
      <div>
        <h2 id="form-heading" className="h-sub">
          What would you like to discuss?
        </h2>
        <p className="muted">Select an enquiry type so we can direct your request to the appropriate team.</p>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-type">Enquiry type</label>
          <select
            id="cf-type"
            value={type}
            name="topic"
            onChange={(e) => {
              setType(e.target.value as TypeId);
              if (e.target.value === 'demo' && product === 'help') setProduct('suite');
            }}
          >
            {Object.entries(TYPES).map(([id, t]) => (
              <option key={id} value={id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        {current.product && (
          <div className="field">
            <label htmlFor="cf-product">
              {type === 'demo' ? 'Which products would you like to see?' : 'Product of interest'}
            </label>
            <select
              id="cf-product"
              name="interest"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            >
              {Object.entries(PRODUCT_CHOICES)
                .filter(([id]) => id !== 'help' || type !== 'demo' || product === 'help')
                .map(([id, name]) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
            </select>
          </div>
        )}
      </div>

      <div className="form-row">
        {field('name', 'Full name', { autoComplete: 'name', maxLength: 100, required: true })}
        {field('email', 'Work email', {
          type: 'email',
          autoComplete: 'email',
          maxLength: 150,
          required: true,
        })}
      </div>
      <div className="form-row">
        {field('company', 'Company name', { autoComplete: 'organization', maxLength: 120, required: true })}
        {field(
          'phone',
          <>
            Phone number <em>(optional)</em>
          </>,
          { type: 'tel', autoComplete: 'tel', maxLength: 30 },
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-message">Your message</label>
        <textarea
          id="cf-message"
          name="message"
          maxLength={3000}
          required
          placeholder={current.placeholder}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'cf-message-error' : undefined}
          onChange={() => errors.message && setErrors(({ message: _, ...rest }) => rest)}
        />
        {errors.message && (
          <p className="field-error" id="cf-message-error">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people; Web3Forms drops the message if a bot ticks it */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" hidden />

      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending'
          ? 'Sending…'
          : !ACCESS_KEY
            ? 'Open email draft'
            : type === 'demo'
              ? 'Request a demo'
              : 'Submit enquiry'}
      </button>

      {!ACCESS_KEY ? (
        <p className="small">
          Your email app will open a draft. Send it to <a href={'mailto:' + SITE.email}>{SITE.email}</a> to
          complete your enquiry.
        </p>
      ) : (
        <p className="small">
          Your details are delivered to our team by Web3Forms, a third-party form service, and used to respond
          to you. Read our{' '}
          <Link className="link" href="/privacy/">
            privacy notice
          </Link>
          .
        </p>
      )}

      <div role="alert">
        {status === 'error' && (
          <div className="form-status is-bad">
            <strong>We couldn&apos;t send your enquiry.</strong>
            <p>
              Please try again or contact our team by email at{' '}
              <a className="link" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
