'use client';

import React from 'react';
import { DemoFrame } from './DemoFrame';

const STEPS = ['Detect', 'Confirm', 'Alert', 'Acknowledge', 'Publish update'];

const EVENTS = [
  ['Check failed', 'Availability check for Payments API failed.'],
  ['Failure confirmed', 'A re-check from a second probe location also failed.'],
  ['On-call engineer notified', 'Alert routed by the on-call schedule.'],
  ['Incident acknowledged', 'Engineer took ownership. Status: Investigating.'],
  ['Status update published', 'Posted to the status page.'],
] as const;

export function ServiceChart() {
  return (
    <svg className="chart" viewBox="0 0 320 64" role="img" aria-label="Response time chart that rises sharply and then fails">
      <path d="M0 63.5H320" stroke="#e2e4ec" />
      <polyline
        fill="none"
        stroke="#0b6b52"
        strokeWidth="2"
        points="0,46 20,44 40,47 60,43 80,45 100,42 120,46 140,44 160,45 180,41 200,43 220,38"
      />
      <polyline fill="none" stroke="#a8231c" strokeWidth="2" points="220,38 240,14 260,8 280,8" />
      <g fill="#a8231c">
        <circle cx="300" cy="8" r="3" />
        <circle cx="314" cy="8" r="3" />
      </g>
    </svg>
  );
}

export function VitalisDemo() {
  return (
    <DemoFrame
      label="Bien Vitalis incident walkthrough"
      steps={STEPS}
      title="Bien Vitalis · Payments API"
      note="Illustrative example, not live monitoring data. Multi-location confirmation needs probes in more than one location."
    >
      {(step) => (
        <>
          <div className="monitor-row">
            <strong>Payments API</strong>
            <span className={`pill ${step < 1 ? 'warn' : 'bad'}`}>
              {step < 1 ? 'Check failing' : step < 3 ? 'Down' : 'Investigating'}
            </span>
          </div>
          <ServiceChart />
          <ol className="timeline">
            {EVENTS.slice(0, step + 1).map(([title, detail]) => (
              <li key={title}>
                <b>{title}</b>
                <div className="muted">{detail}</div>
              </li>
            ))}
          </ol>
          {step === 4 && (
            <div className="feedback">
              Some payment requests are affected. We are investigating and will share an update when
              more information is available.
            </div>
          )}
        </>
      )}
    </DemoFrame>
  );
}
