'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { RESPONSIBLE_AI_PILLARS, type GovernanceCategory } from '@/data/site';
import { ArrowRightIcon, ShieldCheckIcon } from './Icons';

const FILTERS: Array<{ id: GovernanceCategory; label: string }> = [
  { id: 'all', label: 'All six principles' },
  { id: 'human', label: 'Human judgement' },
  { id: 'isolation', label: 'Privacy & workspaces' },
  { id: 'verification', label: 'Proof & clarity' },
];

export function ResponsibleAISection() {
  const [filter, setFilter] = useState<GovernanceCategory>('all');

  const orbitStroke =
    filter === 'human'
      ? '#c2410c'
      : filter === 'isolation'
        ? '#0a6cd8'
        : filter === 'verification'
          ? '#0a7d5c'
          : '#16b9e8';

  return (
    <section id="responsible-ai" className="section section-soft" aria-labelledby="rai-heading">
      <div className="container-x">
        <div className="section-head-center" data-reveal>
          <span className="center-eyebrow">Responsible AI · Trust &amp; Accountability</span>
          <h2 id="rai-heading" className="display section-title">
            Practical AI, <span className="iris">with people firmly in control.</span>
          </h2>
          <p className="section-lede">
            Great leaders ask how AI handles privacy, fairness and human sign-off before bringing it to their teams. Filter our principles below to see how Bien keeps every product transparent and calm.
          </p>
        </div>

        <div className="rai-filter-bar" role="group" aria-label="Filter Responsible AI principles" data-reveal>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`rai-filter-btn${filter === f.id ? ' is-active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="rai-grid">
          <div className="rai-stage-card" data-reveal="left">
            <div className="rai-prism-wrap">
              <svg className="rai-gyro-svg" viewBox="0 0 400 400" aria-hidden="true">
                <circle
                  cx="200"
                  cy="200"
                  r="164"
                  fill="none"
                  stroke="rgba(13, 27, 62, 0.1)"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                />
                <g className="rai-gyro-orbit">
                  <circle
                    cx="200"
                    cy="200"
                    r="142"
                    fill="none"
                    stroke={orbitStroke}
                    strokeWidth="2"
                    strokeDasharray="64 148"
                    strokeLinecap="round"
                  />
                  <circle cx="200" cy="58" r="4.5" fill={orbitStroke} />
                  <circle cx="342" cy="200" r="3.5" fill="#0a7d5c" />
                </g>
              </svg>
              <img
                className="rai-prism-img"
                src="/art/responsible-ai-prism.jpg"
                alt="Translucent crystal glass prism-shield and precision optical rings representing Responsible AI governance"
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="rai-trust-note">
              <strong>
                <ShieldCheckIcon size={18} />
                Clear commitments, zero inflated badges
              </strong>
              <p>
                We publish only what is real and verifiable today. Whenever your IT or procurement team wants deeper technical and security specifications, we share them directly.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 20px', alignItems: 'center' }}>
              <Link className="btn-pill-ink" href="/responsible-ai/">
                <span>Read Responsible AI framework</span>
                <span className="btn-circle" aria-hidden="true">
                  <ArrowRightIcon size={12} />
                </span>
              </Link>
              <Link className="inline-link arrow-right" href="/platform/">
                Technical specs for IT teams
                <ArrowRightIcon size={14} />
              </Link>
            </div>
          </div>

          <div className="rai-pillars-grid" data-reveal="right">
            {RESPONSIBLE_AI_PILLARS.map((pillar) => {
              const matches = filter === 'all' || pillar.category === filter;
              const cls =
                filter === 'all'
                  ? 'rai-pillar-card'
                  : matches
                    ? 'rai-pillar-card is-highlighted'
                    : 'rai-pillar-card is-dimmed';
              return (
                <article key={pillar.num} className={cls}>
                  <p className="rai-pillar-num">PRINCIPLE {pillar.num}</p>
                  <h3 className="rai-pillar-title">{pillar.title}</h3>
                  <p className="rai-pillar-summary">{pillar.summary}</p>
                  <p className="rai-pillar-detail">{pillar.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
