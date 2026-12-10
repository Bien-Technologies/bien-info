'use client';

import React from 'react';

const CAPABILITIES = [
  {
    kicker: '01 · Applied AI & Learning',
    title: 'Skills & Voice Systems',
    desc: 'Skill-gap mapping, career plans and verifiable certificates in Bien Skilluna alongside out-loud voice rehearsal with Lumora (Agent 01).',
    image: '/art/icon-3d-voice.jpg',
    alt: '3D frosted sapphire and aqua acoustic glass arcs embracing a floating faceted crystal gem',
    tint: 'tint-amber',
    delay: '40ms',
  },
  {
    kicker: '02 · Reliability',
    title: 'Multi-Region Quorum',
    desc: 'Continuous HTTP/2, HTTP/3, TCP, DNS, ICMP, SSL/TLS and RDAP domain checks verified across probe locations before triggering on-call alerts.',
    image: '/art/icon-3d-quorum.jpg',
    alt: '3D translucent crystal aqua and sapphire intersecting rings orbiting a frosted pearl core with mint beacons',
    tint: 'tint-aqua',
    delay: '130ms',
  },
  {
    kicker: '03 · Foundation',
    title: 'Reactive Shared Core',
    desc: 'Spring Boot and WebFlux, tenant-isolated PostgreSQL, Redis, OIDC/SAML SSO, ES256 signed tokens, OpenAPI, MCP and Terraform shared cleanly.',
    image: '/art/icon-3d-core.jpg',
    alt: 'Three isometric stacked frosted glass layers transitioning from ice aqua to cobalt sapphire pierced by a luminous beam',
    tint: 'tint-iris',
    delay: '220ms',
  },
] as const;

export function CapabilitiesGrid() {
  function handleMove(e: React.MouseEvent<HTMLElement>) {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover)').matches
    ) {
      return;
    }
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    card.style.setProperty('--rx', `${((0.5 - py) * 7).toFixed(2)}deg`);
    card.style.setProperty('--ry', `${((px - 0.5) * 7).toFixed(2)}deg`);
  }

  function handleLeave(e: React.MouseEvent<HTMLElement>) {
    const card = e.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  }

  return (
    <section id="capabilities" className="section section-paper" style={{ paddingTop: '36px' }} aria-labelledby="cap-heading">
      <div className="container-x">
        <div className="section-head-center" data-reveal>
          <span className="center-eyebrow">Core capabilities</span>
          <h2 id="cap-heading" className="display section-title">
            Precision engineering in <span className="iris">every layer.</span>
          </h2>
          <p className="section-lede">
            Technology that supports human judgement depends on owning the entire craft, from optical clarity on screen to resilient distributed services.
          </p>
        </div>

        <div className="glass-cards-grid">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.kicker}
              className="pastel-card-scene"
              data-reveal
              style={{ '--rd': cap.delay } as React.CSSProperties}
            >
              <article
                className={`pastel-card ${cap.tint}`}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
              >
                <div className="sculpture-stage">
                  <img
                    className="sculpture-img"
                    src={cap.image}
                    alt={cap.alt}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="pastel-kicker">{cap.kicker}</p>
                <h3 className="pastel-title">{cap.title}</h3>
                <p className="pastel-desc">{cap.desc}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
