'use client';

import React, { useState } from 'react';
import { SwitchIcon } from './Icons';

const COPY = {
  checks: {
    tag: 'Checks view',
    nextLabel: 'On-call view',
    kicker: 'HTTP · TCP · DNS · ICMP · SSL',
    title: 'Verified from multiple locations',
    desc: 'Quorum rules out single-probe noise before an alert reaches your team.',
  },
  oncall: {
    tag: 'On-call view',
    nextLabel: 'Checks view',
    kicker: 'ON-CALL · INCIDENTS · STATUS · SLOS',
    title: 'Tell the right person first',
    desc: 'Schedules, escalations, maintenance windows and status pages stay connected.',
  },
} as const;

export function VitalisPreviewCard() {
  const [onCall, setOnCall] = useState(false);
  const data = onCall ? COPY.oncall : COPY.checks;

  return (
    <div className="vitalis-frame on-dark">
      <img
        className={`vitalis-layer${onCall ? ' is-hidden' : ''}`}
        src="/art/vitalis/checks.webp"
        alt="Bien Vitalis multi-protocol website, TLS and domain check artwork"
        width={1920}
        height={800}
        loading="lazy"
        decoding="async"
      />
      <img
        className={`vitalis-layer${onCall ? '' : ' is-hidden'}`}
        src="/art/vitalis/on_call.webp"
        alt="Bien Vitalis on-call routing and incident response artwork"
        width={1920}
        height={800}
        loading="lazy"
        decoding="async"
      />
      <div className="vitalis-veil" aria-hidden="true" />

      <div className="vitalis-top">
        <span className="vitalis-tag">{data.tag}</span>
        <button
          type="button"
          className="vitalis-toggle"
          aria-pressed={onCall}
          onClick={() => setOnCall((prev) => !prev)}
        >
          <span>{data.nextLabel}</span>
          <SwitchIcon size={11} />
        </button>
      </div>

      <div className="vitalis-bottom">
        <div className="vitalis-copy-box">
          <p className="vitalis-kicker">{data.kicker}</p>
          <p className="vitalis-title">{data.title}</p>
          <p className="vitalis-desc">{data.desc}</p>
        </div>
      </div>
    </div>
  );
}

