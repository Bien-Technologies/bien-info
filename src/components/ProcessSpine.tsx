'use client';

import React, { useEffect, useRef } from 'react';

const STEPS = [
  {
    num: '01',
    tag: 'Map',
    title: 'Start with real roles and frontline moments',
    desc: 'Focus on the skills, product knowledge and customer conversations that matter most to your teams instead of generic content libraries.',
    flipped: false,
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#c2410c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 10h18M9 10v10" />
      </svg>
    ),
  },
  {
    num: '02',
    tag: 'Tailor',
    title: 'Bring in your own courses, policies and playbooks',
    desc: 'Organise structured learning journeys and role profiles in Bien Skilluna while turning internal guidelines into realistic voice practice on BienElevate.',
    flipped: true,
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0a6cd8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M8 7v10M16 7v10M4 10v4M20 10v4" />
      </svg>
    ),
  },
  {
    num: '03',
    tag: 'Practise',
    title: 'Let people learn together and rehearse privately',
    desc: 'Learners combine guided courses, instructor-led clinics and peer community with out-loud voice rehearsal so confidence grows before live calls.',
    flipped: false,
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0a7d5c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
      </svg>
    ),
  },
  {
    num: '04',
    tag: 'Prove',
    title: 'See real readiness across every location and team',
    desc: 'Verify mastery with assessments and publicly verifiable certificates while managers track progress and support clear career growth.',
    flipped: true,
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0d1b3e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 4.5 6.5v5.2c0 4.6 3.2 8.7 7.5 9.8 4.3-1.1 7.5-5.2 7.5-9.8V6.5L12 3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
] as const;

export function ProcessSpine() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const fill = fillRef.current;
    if (!wrap || !fill) return;

    const rows = Array.from(wrap.querySelectorAll<HTMLElement>('[data-step-row]'));

    function sync() {
      if (!wrap || !fill) return;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const triggerY = vh * 0.68;
      const progress = (triggerY - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.min(1, Math.max(0, progress));
      fill.style.height = `${(clamped * 100).toFixed(1)}%`;

      rows.forEach((row) => {
        const r = row.getBoundingClientRect();
        row.classList.toggle('is-reached', r.top + r.height * 0.5 <= triggerY + 24);
      });
    }

    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  return (
    <section id="how-we-build" className="section section-white" aria-labelledby="steps-heading">
      <div className="container-x">
        <div className="section-head-center" data-reveal>
          <span className="center-eyebrow">How teams roll out Bien</span>
          <h2 id="steps-heading" className="display section-title">
            From first priority to ready teams in <span className="iris">four calm stages.</span>
          </h2>
          <p className="section-lede">
            No months-long implementation theatre. Start with one high-value team or role and expand cleanly as capability becomes visible.
          </p>
        </div>

        <div className="zigzag-wrap" ref={wrapRef}>
          <div className="spine-track" aria-hidden="true">
            <div className="spine-fill" ref={fillRef} />
          </div>

          {STEPS.map((step) => (
            <div
              key={step.num}
              className={`zigzag-row${step.flipped ? ' is-flipped' : ''}`}
              data-step-row
              data-reveal={step.flipped ? 'right' : 'left'}
            >
              <span className="spine-node" aria-hidden="true" />
              <div className="zigzag-card">
                <div className="zigzag-icon-tile" aria-hidden="true">
                  {step.icon}
                </div>
                <div className="zigzag-num-group">
                  <p className="zigzag-num">{step.num}</p>
                  <p className="zigzag-tag">{step.tag}</p>
                </div>
              </div>
              <div className="zigzag-copy">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
