'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SUITE_HIGHLIGHT_TABS, SKILLUNA_STEPS } from '@/data/site';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, ShieldCheckIcon, SwitchIcon } from './Icons';
import { ProductBrandLogo } from './ProductBrandLogo';

export function SuiteHighlight() {
  const [lens, setLens] = useState<'product' | 'goal'>('product');
  const [activeIdx, setActiveIdx] = useState(0);
  const [skillClosed, setSkillClosed] = useState(false);
  const [quorumConfirmed, setQuorumConfirmed] = useState(true);

  const current = SUITE_HIGHLIGHT_TABS[activeIdx];

  return (
    <section id="highlight" className="section section-paper" aria-labelledby="highlight-heading">
      <div className="container-x">
        <div className="section-head-center" data-reveal>
          <span className="center-eyebrow">Main highlight · Connected suite</span>
          <h2 id="highlight-heading" className="display section-title">
            One platform for skills, <span className="iris">rehearsal and reliability.</span>
          </h2>
          <p className="section-lede">
            Explore the Bien suite through the lens that matches how you lead: switch by product or by organisational goal, and test each live workflow preview below.
          </p>
        </div>

        {/* Dual-Lens Switcher (Disprz / Cornerstone Pattern) */}
        <div className="lens-toggle-wrap" data-reveal>
          <div className="lens-toggle" role="group" aria-label="Choose browsing lens">
            <button
              type="button"
              className={`lens-btn${lens === 'product' ? ' is-active' : ''}`}
              aria-pressed={lens === 'product'}
              onClick={() => setLens('product')}
            >
              Explore by product
            </button>
            <button
              type="button"
              className={`lens-btn${lens === 'goal' ? ' is-active' : ''}`}
              aria-pressed={lens === 'goal'}
              onClick={() => setLens('goal')}
            >
              Explore by leadership goal
            </button>
          </div>
        </div>

        <div className="highlight-shell" data-reveal>
          <div className="highlight-tabs" role="tablist" aria-label="Bien Technologies suite pillars">
            {SUITE_HIGHLIGHT_TABS.map((tab, i) => {
              const active = i === activeIdx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`highlight-panel-${tab.id}`}
                  id={`highlight-tab-${tab.id}`}
                  data-accent={tab.accent}
                  className={`highlight-tab${active ? ' is-active' : ''}`}
                  onClick={() => setActiveIdx(i)}
                >
                  <div className="highlight-tab-top">
                    <span className="highlight-tab-num">PILLAR {tab.index}</span>
                    <span className="highlight-tab-pillar">
                      {lens === 'product' ? tab.pillarLabel : tab.product}
                    </span>
                  </div>
                  <div className="highlight-tab-brand">
                    <ProductBrandLogo product={tab.id} variant="symbol" height={24} />
                    <p className="highlight-tab-name">
                      {lens === 'product' ? tab.product : tab.goalLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            key={current.id}
            id={`highlight-panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`highlight-tab-${current.id}`}
            className="highlight-panel"
          >
            <div>
              <div style={{ marginBottom: '12px' }}>
                <ProductBrandLogo product={current.id} variant="light" height={34} />
              </div>
              <span className="line-eyebrow">{current.pillarLabel}</span>
              <h3 className="display highlight-headline">{current.headline}</h3>
              <p className="highlight-summary">{current.summary}</p>

              <ul className="highlight-bullets">
                {current.bullets.map((bullet) => (
                  <li key={bullet}>
                    <span className="highlight-check" aria-hidden="true">
                      <CheckIcon size={13} />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="highlight-ctas">
                {current.primaryCta.external ? (
                  <a
                    className="btn-pill-ink"
                    href={current.primaryCta.href}
                    rel="noopener"
                    aria-label={current.primaryCta.ariaLabel}
                  >
                    <span>{current.primaryCta.label}</span>
                    <span className="btn-circle" aria-hidden="true">
                      <ArrowUpRightIcon size={12} />
                    </span>
                  </a>
                ) : (
                  <Link className="btn-pill-ink" href={current.primaryCta.href}>
                    <span>{current.primaryCta.label}</span>
                    <span className="btn-circle" aria-hidden="true">
                      <ArrowRightIcon size={12} />
                    </span>
                  </Link>
                )}

                {current.secondaryCta.external ? (
                  <a
                    className="inline-link"
                    href={current.secondaryCta.href}
                    rel="noopener"
                    aria-label={current.secondaryCta.ariaLabel}
                  >
                    {current.secondaryCta.label}
                    <ArrowUpRightIcon size={13} />
                  </a>
                ) : (
                  <Link className="inline-link arrow-right" href={current.secondaryCta.href}>
                    {current.secondaryCta.label}
                    <ArrowRightIcon size={14} />
                  </Link>
                )}
              </div>
            </div>

            {/* Interactive Micro-Simulation Stage per Pillar */}
            <div className="highlight-stage">
              {current.id === 'skilluna' && (
                <div>
                  <div className="sim-bar">
                    <span className="ill-tag">Illustrative skill-gap preview</span>
                    <button
                      type="button"
                      className="sim-toggle-btn"
                      aria-pressed={skillClosed}
                      onClick={() => setSkillClosed((v) => !v)}
                    >
                      <span>{skillClosed ? 'Reset to Day 1' : 'Simulate plan completion'}</span>
                      <SwitchIcon size={11} />
                    </button>
                  </div>

                  <div className="skill-steps-strip">
                    {SKILLUNA_STEPS.map((s, idx) => (
                      <div
                        key={s.name}
                        className={`skill-step-chip${skillClosed || idx < 2 ? ' is-lit' : ''}`}
                      >
                        <span>{s.num}</span>
                        <strong>{s.name}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="skill-visual-split">
                    <div className="radar-well">
                      <svg
                        viewBox="0 0 180 156"
                        width={168}
                        height={146}
                        role="img"
                        aria-label="Illustrative hexagonal skill gap radar showing capability moving toward goal"
                      >
                        <polygon
                          points="90,14 150,48 150,112 90,146 30,112 30,48"
                          fill="none"
                          stroke="#dbe4f2"
                          strokeWidth="1.2"
                        />
                        <polygon
                          points="90,38 130,60 130,100 90,122 50,100 50,60"
                          fill="none"
                          stroke="#e6edf7"
                          strokeWidth="1"
                        />
                        <polygon
                          points="90,22 142,54 138,106 90,136 40,104 42,54"
                          fill="rgba(224, 142, 27, 0.14)"
                          stroke="#a85800"
                          strokeWidth="1.7"
                        />
                        <polygon
                          className="radar-poly-anim"
                          points={
                            skillClosed
                              ? '90,26 138,56 134,104 90,131 45,101 48,56'
                              : '90,46 122,66 116,96 90,112 58,94 64,60'
                          }
                          fill={skillClosed ? 'rgba(10, 125, 92, 0.24)' : 'rgba(10, 108, 216, 0.22)'}
                          stroke={skillClosed ? '#0a7d5c' : '#0a6cd8'}
                          strokeWidth="2"
                        />
                      </svg>
                      <div className="radar-legend">
                        <span>
                          <i
                            className="radar-dot today"
                            style={{ background: skillClosed ? 'var(--mint)' : 'var(--brand)' }}
                            aria-hidden="true"
                          />
                          {skillClosed ? 'Assessed' : 'Today'}
                        </span>
                        <span>
                          <i className="radar-dot goal" aria-hidden="true" />
                          Goal
                        </span>
                      </div>
                    </div>

                    <div className="cert-well">
                      <img
                        className="cert-thumb"
                        src="/art/skilluna-3d.jpg"
                        alt="Bien Skilluna ascending optical-glass capability sculpture"
                        width={256}
                        height={256}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="cert-verified">
                        <ShieldCheckIcon size={13} />
                        {skillClosed ? 'Certificate verified' : 'Public verification page'}
                      </span>
                      <p className="cert-title">
                        {skillClosed ? 'Gap closed and verified' : 'Proof that learning landed'}
                      </p>
                      <p className="cert-sub">
                        Development plans, assessments and certificates backed by a public page to verify them.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {current.id === 'elevate' && (
                <div>
                  <div className="sim-bar">
                    <span className="ill-tag">Illustrative debrief moment</span>
                    <span className="mono" style={{ fontSize: '11px', color: 'var(--brand-deep)' }}>
                      Agent 01 · Lumora
                    </span>
                  </div>
                  <div className="elevate-mini">
                    <div className="persona-box">
                      <div className="persona-top">
                        <img
                          className="persona-img"
                          src="/art/elevate/priya-card.webp"
                          alt="Priya Raman, illustrative HR Director voice partner on BienElevate"
                          width={46}
                          height={46}
                          loading="lazy"
                          decoding="async"
                        />
                        <div>
                          <p className="persona-name">Priya Raman</p>
                          <p className="persona-role">HR Director</p>
                        </div>
                      </div>
                      <p className="persona-quote">
                        &ldquo;Based on the scope, I was expecting closer to fifteen.&rdquo;
                      </p>
                      <span className="ill-tag">Illustrative</span>
                    </div>

                    <div className="debrief-stack">
                      <div className="score-pill-box">
                        <svg
                          viewBox="0 0 64 64"
                          width={44}
                          height={44}
                          style={{ transform: 'rotate(-90deg)', flexShrink: 0 }}
                          aria-hidden="true"
                        >
                          <circle cx="32" cy="32" r="26" stroke="#eef3fa" strokeWidth="7" fill="none" />
                          <circle
                            cx="32"
                            cy="32"
                            r="26"
                            stroke="#0a6cd8"
                            strokeWidth="7"
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray="163.36"
                            strokeDashoffset="26.1"
                          />
                        </svg>
                        <div>
                          <p className="display" style={{ fontSize: '22px', lineHeight: 1 }}>
                            84
                          </p>
                          <p style={{ marginTop: '3px', fontSize: '11px', fontWeight: 600, color: 'var(--mint)' }}>
                            Illustrative score
                          </p>
                        </div>
                      </div>
                      <div className="say-better-box">
                        <p className="say-label">Say it better</p>
                        <p className="say-text">
                          &ldquo;If we agree on a 12-month term, I can offer 8% off.&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="scope-note">
                    BienElevate has its own complete website at bienelevate.com. Try Lumora out loud free with no credit card.
                  </p>
                </div>
              )}

              {current.id === 'vitalis' && (
                <div>
                  <div className="sim-bar">
                    <span className="ill-tag">Illustrative quorum logic</span>
                    <button
                      type="button"
                      className="sim-toggle-btn"
                      aria-pressed={quorumConfirmed}
                      onClick={() => setQuorumConfirmed((v) => !v)}
                    >
                      <span>{quorumConfirmed ? 'Test single-node blip' : 'Test quorum outage'}</span>
                      <SwitchIcon size={11} />
                    </button>
                  </div>
                  <div className="vitalis-frame on-dark" style={{ minHeight: '220px' }}>
                    <img
                      className="vitalis-layer"
                      src={quorumConfirmed ? '/art/vitalis/locations.webp' : '/art/vitalis/pulse.webp'}
                      alt="Bien Vitalis multi-region probe verification visual"
                      width={1920}
                      height={800}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="vitalis-veil" aria-hidden="true" />
                    <div className="vitalis-top">
                      <span className="vitalis-tag">
                        {quorumConfirmed ? 'Quorum confirmed · Alert routed' : 'Single probe blip · Held cleanly'}
                      </span>
                    </div>
                    <div className="vitalis-bottom">
                      <div className="vitalis-copy-box">
                        <p className="vitalis-kicker">MULTI-REGION · RE-CHECK · ON-CALL</p>
                        <p className="vitalis-title">
                          {quorumConfirmed
                            ? 'Real outage verified across probes'
                            : 'One noisy location wakes nobody'}
                        </p>
                        <p className="vitalis-desc">
                          {quorumConfirmed
                            ? 'Escalates immediately to the active rotation and updates the status page.'
                            : 'Confirmation re-checks filter transient local network hiccups automatically.'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="scope-note">
                    Focused scope: not an APM, logs platform, general metrics store, RUM or SNMP tool.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
