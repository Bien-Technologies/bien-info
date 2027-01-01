'use client';

import { betaLanguages, elevateLanguages, scripts, pendingLanguages } from '@/data/pilot';
import { enquiryDraft } from '@/lib/enquiryDraft';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/data/site';
import { getSolution } from '@/data/solutions';
import { useBillingCountry } from './CurrencyScope';
import { teams } from '@/data/useCases';

// Web3Forms access keys are public by design: they only allow sending to the inbox they were created for.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();

/** Add new products here; the form and the contextual links follow. */
export const PRODUCTS = { elevate: 'Bien Elevate', vitalis: 'Bien Vitalis' } as const;
const PRODUCT_CHOICES: Record<string, string> = {
  ...PRODUCTS,
  suite: 'Both products',
  help: 'Help me choose',
};

const TYPES = {
  pilot: {
    label: 'Beta pilot',
    product: true,
    placeholder: 'Describe the conversation or service your team would like to evaluate.',
  },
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

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;
const PHONE = /^\+?(?:[ \-()]*\d){7,15}[ \-()]*$/;

function validate(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? '').trim();
  const errors: Record<string, string> = {};
  if (!get('name')) errors.name = 'Please enter your full name.';
  const email = get('email').toLowerCase();
  if (!EMAIL.test(email)) errors.email = 'Please enter a full email address, such as name@company.com.';
  if (get('topic') === 'pilot') {
    if (!/^[1-9][0-9]*$/.test(get('team_size'))) errors.team_size = 'Enter the number of people who would participate.';
    if (get('interest') !== 'vitalis' && !data.getAll('languages').length)
      errors.languages = 'Select at least one preferred language for Elevate.';
  }
  if (get('phone') && !PHONE.test(get('phone')))
    errors.phone = 'Use 7 to 15 digits. You may add +, spaces, hyphens or brackets.';
  if (!get('message')) errors.message = get('topic') === 'pilot' ? 'Describe your main use case.' : 'Please write a short message.';
  return errors;
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactForm({plans, children}: {plans: Record<string,string[]>; children: React.ReactNode}) {
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [type, setType] = useState<TypeId>('general');
  const [product, setProduct] = useState('help');
  const {country, select} = useBillingCountry();
  const [plan, setPlan] = useState('');
  const [planQuestion, setPlanQuestion] = useState(false);
  const [industry, setIndustry] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const doneRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const sentBefore = useRef(false);
  // Until the page's script is running, the form cannot be sent: a plain browser submit would put the details in the address.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  // Read ?product=, ?type= and ?industry= from the link that brought the visitor here
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const p = q.get('product') ?? '';
    const t = q.get('type') ?? '';
    const billing = q.get('billingCountry');
    if (t === 'information' && billing && billing !== document.documentElement.dataset.billingCountry) select(billing);
    const selection = q.get('plan') ?? '';
    if (t === 'information' && (p === 'elevate' || p === 'vitalis') && plans[p].includes(selection)) setPlan(selection);
    if (Object.hasOwn(PRODUCT_CHOICES, p)) setProduct(p);
    if (Object.hasOwn(TYPES, t)) setType(t as TypeId);
    else if (p) setType('demo');
    if ((t === 'demo' || t === 'pilot') && (!Object.hasOwn(PRODUCT_CHOICES, p) || p === 'help')) setProduct('suite');
    const slug = q.get('industry') ?? '';
    const team = teams.find(item => item.href === '/roleplays/' + slug + '/');
    const useCase = slug === 'it-operations' ? 'IT and operations' : getSolution(slug)?.name ?? team?.name ?? '';
    setIndustry(useCase);
    if (useCase && !Object.hasOwn(PRODUCT_CHOICES, p)) {
      setProduct(slug === 'it-operations' ? 'vitalis' : 'elevate');
      if (!Object.hasOwn(TYPES, t)) setType('demo');
    }
    setPlanQuestion(q.get('topic') === 'plan');
  }, [plans, select]);

  useEffect(() => {
    if (status === 'sent') {
      sentBefore.current = true;
      doneRef.current?.focus();
    } else if (status === 'idle' && sentBefore.current) {
      sentBefore.current = false;
      headingRef.current?.focus();
    }
  }, [status]);

  const current = TYPES[type];
  const selectedUseCase = industry && current.product &&
    (product === 'suite' || product === (industry === 'IT and operations' ? 'vitalis' : 'elevate')) ? industry : '';
  const heading = type === 'demo' ? 'Book a demo' : type === 'pilot' ? 'Apply for the pilot'
    : type === 'information' && (plan || planQuestion) ? 'Ask about a plan'
    : type === 'general' ? 'Apply for the pilot or book a demo' : current.label;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    const names = Object.keys(found);
    if (names.length) {
      // the first field in page order, whatever order the checks ran in
      form.querySelector<HTMLElement>(names.map(name => '[name="' + name + '"]').join(','))?.focus();
      return;
    }

    const productName = current.product ? (product === 'suite' ? 'Bien Elevate and Bien Vitalis' : PRODUCT_CHOICES[product]) : '';
    const languages = data.getAll('languages');
    if (languages.length) data.set('languages', languages.join(', '));
    data.delete('topic');
    data.delete('interest');
    data.set('enquiry_type', current.label);
    if (type === 'information' && plan) {
      data.set('plan', plan);
      data.set('billingCountry', country);
    }
    if (productName) data.set('product', productName);
    if (selectedUseCase) data.set('solution', selectedUseCase);
    const mail = enquiryDraft(type, data);
    setDraft(mail);
    if (!ACCESS_KEY) {
      window.location.href = mail;
      return;
    }
    data.append('access_key', ACCESS_KEY);
    data.append('subject', [current.label, productName, data.get('plan'), data.get('solution')].filter(Boolean).join(' · '));
    data.append('from_name', `${SITE.name} website`);
    setStatus('sending');

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: controller.signal,
        headers: { Accept: 'application/json' },
        body: data,
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Submission failed');
      form.reset();
      setDraft('');
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timeout);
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

  const interest = selectedUseCase || (current.product ? PRODUCT_CHOICES[product] : current.label);
  const formContent = status === 'sent' ? (
      <div className="form" ref={doneRef} tabIndex={-1} role="status">
        <h2 className="h-sub">{type === 'pilot' ? 'Beta pilot application submitted.' : 'Enquiry submitted.'}</h2>
        <p className="muted">Thank you. Our team will use the email address you provided to follow up.</p>
        <button type="button" className="btn btn-secondary" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
  ) : (
    <form className="form" method="post" onSubmit={handleSubmit} aria-busy={status === 'sending'}
      onChange={() => { setDraft(''); if (status === 'error') setStatus('idle'); }} noValidate aria-labelledby="form-heading">
      <noscript><p>To send an enquiry without JavaScript, email <a href={'mailto:' + SITE.email}>{SITE.email}</a>.</p></noscript>
      <div>
        <h2 id="form-heading" className="h-sub" ref={headingRef} tabIndex={-1}>
          What would you like to discuss?
        </h2>
        <p className="muted" aria-live="polite">Your interest: {interest}</p>
        {type === 'information' && plan && <p aria-live="polite">Your plan: {plan} · Billing country: {country}</p>}
      </div>

      {type === 'information' && plans[product] && <div className="form-row">
        <div className="field">
          <label htmlFor="cf-plan">Your plan</label>
          <select id="cf-plan" value={plan} onChange={e => setPlan(e.target.value)}>
            <option value="">Choose a plan</option>
            {plans[product].map(name => <option key={name}>{name}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="cf-country">Billing country</label>
          <select id="cf-country" value={country} onChange={e => select(e.target.value)}>
            <option>India</option><option>Outside India</option>
          </select>
        </div>
      </div>}
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-type">Enquiry type</label>
          <select
            id="cf-type"
            value={type}
            name="topic"
            onChange={(e) => {
              setType(e.target.value as TypeId);
              setPlanQuestion(false);
              setPlan('');
              setErrors({});
              if (['demo', 'pilot'].includes(e.target.value) && product === 'help') setProduct('suite');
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
              onChange={(e) => { setPlan(''); setProduct(e.target.value); }}
            >
              {Object.entries(PRODUCT_CHOICES)
                .filter(([id]) => id !== 'help' || !['demo', 'pilot'].includes(type))
                .map(([id, name]) => (
                  <option key={id} value={id}>
                    {name}{id === 'elevate' || id === 'vitalis' ? ' (Beta)' : ''}
                  </option>
                ))}
            </select>
          </div>
        )}
      </div>

      <div className="form-row">
        {field('name', 'Full name', { autoComplete: 'name', maxLength: 100, required: true })}
        {field('email', 'Email address', {
          type: 'email',
          autoComplete: 'email',
          maxLength: 150,
          required: true,
        })}
      </div>
      <div className="form-row">
        {field('company', 'Company name (optional)', { autoComplete: 'organization', maxLength: 120 })}
        {field(
          'phone',
          <>
            Phone number <em>(optional)</em>
          </>,
          { type: 'tel', autoComplete: 'tel', maxLength: 30 },
        )}
      </div>

      {type === 'pilot' && (
        <>
          {field('team_size', 'Team size', { type: 'number', inputMode: 'numeric', min: 1, required: true })}
          {product !== 'vitalis' && (
            <fieldset className="pilot-languages" aria-describedby={errors.languages ? 'language-error' : undefined}>
              <legend>Preferred languages for Elevate (choose at least one)</legend>
              <div>
                {[...elevateLanguages, ...betaLanguages].map(language => (
                  <label key={language}>
                    <input type="checkbox" disabled={pendingLanguages.includes(language)} name="languages" value={language}
                      onChange={() => setErrors(({languages, ...rest}) => rest)} />
                    {betaLanguages.includes(language) ? <><span lang={scripts[language][0]}>{scripts[language][1]}</span> <small>Beta{pendingLanguages.includes(language) && ' · Awaiting confirmation'}</small></> : language}
                  </label>
                ))}
              </div>
              {errors.languages && <p id="language-error" className="field-error" role="alert">{errors.languages}</p>}
            </fieldset>
          )}
        </>
      )}
      <div className="field">
        <label htmlFor="cf-message">{type === 'pilot' ? 'Main use case' : 'Your message'}</label>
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

      <button type="submit" className="btn btn-primary" disabled={!ready || status === 'sending'}>
        {status === 'sending'
          ? 'Sending…'
          : !ACCESS_KEY
            ? 'Open email draft'
            : type === 'pilot' ? 'Apply for the pilot' : type === 'demo'
              ? 'Book a demo'
              : 'Submit enquiry'}
      </button>

      {!ACCESS_KEY ? (
        <p className="small">
          Your email app will open a draft. Send it to <a href={draft || 'mailto:' + SITE.email}>{SITE.email}</a> to
          complete your enquiry. <Link className="link" href="/privacy/">Privacy notice</Link>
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
            <strong>We couldn’t confirm submission. Your details are still here.</strong>
            <p>
              Please try again or contact our team by email at{' '}
              <a className="link" href={draft}>
                {SITE.email}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  );

  return <>
    <section className="page-hero" aria-labelledby="contact-heading">
      <div className="wrap">
        <span className="kicker">Contact Bien Technologies</span>
        <h1 id="contact-heading" className="h-page">{heading}</h1>
        <p className="lede">{type === 'demo'
          ? 'In 20 minutes, we’ll work through one situation your team faces.'
          : 'Choose Bien Elevate, Bien Vitalis or both. You can also request a technical review or send a general enquiry.'}</p>
      </div>
    </section>
    <section className="section">
      <div className="wrap contact-grid">
        {formContent}
        {children}
      </div>
    </section>
  </>;
}
