'use client';

import React, { useEffect, useState } from 'react';
import { siteCopy } from '@/data/siteCopy';

/** Step-through frame for an illustrative product walkthrough. Never autoplays with reduced motion. */
export function DemoFrame({
  label,
  steps,
  title,
  note,
  children,
}: {
  label: string;
  steps: readonly string[];
  title: string;
  note: string;
  children: (step: number) => React.ReactNode;
}) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setStep((s) => (s + 1) % steps.length), 3500);
    return () => window.clearTimeout(timer);
  }, [playing, step, steps.length]);

  function go(next: number) {
    setPlaying(false);
    setStep((next + steps.length) % steps.length);
  }

  return (
    <div className="demo" role="group" aria-label={label}>
      <div className="demo-steps">
        {steps.map((name, i) => (
          <button
            key={name}
            type="button"
            className="demo-step"
            aria-current={i === step ? 'step' : undefined}
            onClick={() => go(i)}
          >
            {i + 1}. {name}
          </button>
        ))}
      </div>
      <div className="console">
        <div className="console-bar">
          <strong>{title}</strong>
          <span className="small">
            {siteCopy.demo.step(step + 1, steps.length)}
          </span>
        </div>
        <div className="console-body" aria-live={playing ? 'off' : 'polite'}>
          {children(step)}
        </div>
        <p className="console-note">{note}</p>
      </div>
      <div className="demo-controls">
        <button type="button" onClick={() => go(step - 1)}>
          {siteCopy.demo.previous}
        </button>
        <button type="button" onClick={() => go(step + 1)}>
          {siteCopy.demo.next}
        </button>
        <button type="button" aria-pressed={playing} onClick={() => setPlaying((p) => !p)}>
          {playing ? siteCopy.demo.pause : siteCopy.demo.play}
        </button>
      </div>
    </div>
  );
}
