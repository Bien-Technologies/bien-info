'use client';

import React, { useState } from 'react';

type BranchKey = 'tl' | 'bl' | 'tr' | 'br' | null;

export function SynapseSection() {
  const [lit, setLit] = useState<BranchKey>(null);

  return (
    <section id="architecture" className="section section-soft" aria-labelledby="synapse-heading">
      <div className="container-x">
        <div className="section-head-center" data-reveal>
          <span className="center-eyebrow">What is Bien Technologies</span>
          <h2 id="synapse-heading" className="display section-title">
            Intelligence that moves <span className="iris">business forward.</span>
          </h2>
          <p className="section-lede">
            &ldquo;Bien&rdquo; means good in French. We design calm, accessible interfaces and engineer the learning intelligence, applied voice AI and distributed monitoring systems beneath them so every layer works as one.
          </p>
        </div>

        <div className="synapse-stage" data-reveal>
          <svg
            className="synapse-fibers"
            viewBox="0 0 1180 460"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g className={`syn-branch${lit === 'tl' ? ' is-lit' : ''}`}>
              <path className="syn-path-base" d="M590 230 C 480 210, 420 120, 326 112" />
              <path className="syn-path-pulse" d="M590 230 C 480 210, 420 120, 326 112" />
            </g>
            <g className={`syn-branch${lit === 'bl' ? ' is-lit' : ''}`}>
              <path className="syn-path-base" d="M590 230 C 480 250, 420 340, 326 348" />
              <path
                className="syn-path-pulse"
                style={{ animationDelay: '-1.1s' }}
                d="M590 230 C 480 250, 420 340, 326 348"
              />
            </g>
            <g className={`syn-branch${lit === 'tr' ? ' is-lit' : ''}`}>
              <path className="syn-path-base" d="M590 230 C 700 210, 760 120, 854 112" />
              <path
                className="syn-path-pulse"
                style={{ animationDelay: '-2.1s' }}
                d="M590 230 C 700 210, 760 120, 854 112"
              />
            </g>
            <g className={`syn-branch${lit === 'br' ? ' is-lit' : ''}`}>
              <path className="syn-path-base" d="M590 230 C 700 250, 760 340, 854 348" />
              <path
                className="syn-path-pulse"
                style={{ animationDelay: '-3.2s' }}
                d="M590 230 C 700 250, 760 340, 854 348"
              />
            </g>
          </svg>

          <div className="synapse-layout">
            <div className="synapse-col">
              <article
                className="synapse-point"
                onMouseEnter={() => setLit('tl')}
                onMouseLeave={() => setLit(null)}
              >
                <div className="point-head">
                  <span className="point-dot" aria-hidden="true" />
                  <h3 className="point-title">Structured capability &amp; skills</h3>
                </div>
                <p className="point-desc">
                  Bien Skilluna maps skill gaps against role goals, connects recommended courses and backs completed capability with verifiable certificates.
                </p>
              </article>

              <article
                className="synapse-point"
                onMouseEnter={() => setLit('bl')}
                onMouseLeave={() => setLit(null)}
              >
                <div className="point-head">
                  <span className="point-dot" style={{ background: 'var(--aqua)' }} aria-hidden="true" />
                  <h3 className="point-title">Applied voice AI &amp; agents</h3>
                </div>
                <p className="point-desc">
                  Real-time spoken dialogue with Lumora (Agent 01) on BienElevate, natural pushback, structured coaching debriefs and MCP server support.
                </p>
              </article>
            </div>

            <div className={`synapse-center${lit ? ' is-active' : ''}`}>
              <span className="synapse-glow" aria-hidden="true" />
              <span className="synapse-pulse-ring" aria-hidden="true" />
              <span className="synapse-pulse-ring ring-2" aria-hidden="true" />
              <img
                className="synapse-img"
                src="/art/light-neural-synapse-v2.jpg"
                alt="Blown-glass sapphire and crystal-aqua 3D neural constellation with faceted diamond core isolated on pure white"
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="synapse-col">
              <article
                className="synapse-point"
                onMouseEnter={() => setLit('tr')}
                onMouseLeave={() => setLit(null)}
              >
                <div className="point-head">
                  <span className="point-dot" style={{ background: 'var(--mint)' }} aria-hidden="true" />
                  <h3 className="point-title">Multi-region quorum checks</h3>
                </div>
                <p className="point-desc">
                  Bien Vitalis confirms website, portal, TCP, DNS, ICMP, SSL/TLS and domain checks across locations before paging on-call engineers.
                </p>
              </article>

              <article
                className="synapse-point"
                onMouseEnter={() => setLit('br')}
                onMouseLeave={() => setLit(null)}
              >
                <div className="point-head">
                  <span className="point-dot" style={{ background: 'var(--brand-deep)' }} aria-hidden="true" />
                  <h3 className="point-title">Shared reactive foundation</h3>
                </div>
                <p className="point-desc">
                  Spring Boot and WebFlux, separate PostgreSQL per product, Redis, OIDC/SAML SSO, ES256 signed tokens, OpenAPI and WCAG 2.1 AA design.
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

