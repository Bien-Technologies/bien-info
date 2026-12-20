'use client';

import React, { useState, useRef, useEffect } from 'react';
import { SITE } from '@/data/site';
import { ArrowRightIcon, CheckIcon } from './Icons';

interface CopyEmailActionProps {
  subject?: string;
  compact?: boolean;
  hasForm?: boolean;
}

export function CopyEmailAction({
  subject = 'Bien Technologies enquiry',
  compact = false,
  hasForm = false,
}: CopyEmailActionProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function confirmCopied() {
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 4200);
  }

  function handleCopy() {
    const email = SITE.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(confirmCopied, confirmCopied);
    } else {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // Clipboard fallback best effort
      }
      document.body.removeChild(ta);
      confirmCopied();
    }
  }

  const mailHref = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

  return (
    <div className={compact ? 'contact-actions-box is-compact' : 'contact-actions-box'}>
      <a className="contact-email-btn" href={mailHref}>
        <span>{SITE.email}</span>
        <span className="btn-circle" aria-hidden="true">
          <ArrowRightIcon size={15} />
        </span>
      </a>

      <div className="contact-sub-row">
        <button
          type="button"
          className="contact-sub-btn"
          aria-pressed={copied}
          onClick={handleCopy}
        >
          <span>{copied ? 'Copied email' : 'Copy email address'}</span>
        </button>
        <a className="contact-sub-btn" href={SITE.phoneHref}>
          {SITE.phoneDisplay}
        </a>
      </div>

      <div className="contact-status" role="status" aria-live="polite">
        {copied ? (
          <span className="done-pill">
            <CheckIcon size={13} />
            Done: {SITE.email} copied to clipboard
          </span>
        ) : (
          hasForm
            ? 'Prefer not to use your mail app? Use the form below.'
            : 'Direct email and phone only. No form that vanishes into a queue.'
        )}
      </div>
    </div>
  );
}

