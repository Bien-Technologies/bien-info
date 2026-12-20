'use client';

import React, { useState } from 'react';
import { ETHOS_PRINCIPLES } from '@/data/site';

export function EthosStage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const meta = ETHOS_PRINCIPLES[activeIdx];

  function selectPrinciple(idx: number, allowCollapse: boolean) {
    setActiveIdx(idx);
    if (allowCollapse) {
      setOpenIdx((prev) => (prev === idx ? null : idx));
    } else {
      setOpenIdx(idx);
    }
  }

  return (
    <section id="company" className="section section-paper" aria-labelledby="clarity-heading">
      <div className="container-x">
        <div className="section-head-center" data-reveal>
          <span className="center-eyebrow">Product philosophy</span>
          <h2 id="clarity-heading" className="display section-title">
            How Bien Technologies <span className="iris">thinks and builds.</span>
          </h2>
          <p className="section-lede">
            &ldquo;Bien&rdquo; means good in French. Select any principle to see how we design practical AI software that leaders trust and teams genuinely enjoy using.
          </p>
        </div>

        <div className="clarity-grid" data-reveal>
          <figure className="studio-stage">
            <div className="studio-top-badge">
              <span className="studio-top-dot" aria-hidden="true" />
              <span>{meta.badge}</span>
            </div>

            {ETHOS_PRINCIPLES.map((item, idx) => (
              <div
                key={item.num}
                className={`ethos-slide${idx === activeIdx ? ' is-active' : ''}`}
                aria-hidden={idx !== activeIdx}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                />
                {idx === 0 && (
                  <svg className="ethos-hud" viewBox="0 0 400 400" aria-hidden="true">
                    <circle className="hud-ring" cx="200" cy="245" r="24" fill="none" stroke="#3c8b78" strokeWidth="1.6" />
                    <circle className="hud-ring delay" cx="200" cy="245" r="24" fill="none" stroke="#146f6b" strokeWidth="1.2" />
                    <path d="M180 245h12M208 245h12M200 225v12M200 253v12" stroke="rgba(22, 125, 120,0.55)" strokeWidth="1.3" strokeLinecap="round" />
                  </svg>
                )}
                {idx === 1 && (
                  <svg className="ethos-hud" viewBox="0 0 400 400" aria-hidden="true">
                    <path className="hud-conduit" d="M190 296 C 188 225, 134 218, 128 148" />
                    <path className="hud-conduit" style={{ animationDelay: '-1.3s', stroke: '#5fb39c' }} d="M212 296 C 216 225, 268 218, 274 148" />
                  </svg>
                )}
                {idx === 2 && (
                  <svg className="ethos-hud" viewBox="0 0 400 400" aria-hidden="true">
                    <ellipse cx="200" cy="252" rx="102" ry="52" fill="none" stroke="rgba(22, 125, 120,0.22)" strokeWidth="1.2" strokeDasharray="4 6" />
                    <ellipse className="hud-dial-arc" cx="200" cy="252" rx="102" ry="52" />
                  </svg>
                )}
                {idx === 3 && (
                  <svg className="ethos-hud" viewBox="0 0 400 400" aria-hidden="true">
                    <path className="hud-bracket" d="M108 124v-20h20M292 124v-20h-20M108 276v20h20M292 276v20h-20" />
                    <path className="hud-aperture-wave" d="M126 198 C 146 198, 154 176, 166 196 C 178 218, 188 152, 206 168 C 224 184, 232 214, 252 204 C 264 198, 272 198, 278 198" />
                  </svg>
                )}
              </div>
            ))}

            <figcaption className="studio-caption">
              <div className="studio-caption-text">
                <strong>{meta.title}</strong>
                <span>{meta.sub}</span>
              </div>

              <div className="ethos-dots" role="group" aria-label="Select product principle visual">
                {ETHOS_PRINCIPLES.map((item, idx) => (
                  <button
                    key={item.num}
                    type="button"
                    className="ethos-dot-btn"
                    aria-pressed={idx === activeIdx}
                    aria-label={`${item.num}: ${item.title}`}
                    onClick={() => selectPrinciple(idx, false)}
                  >
                    {item.num}
                  </button>
                ))}
              </div>
            </figcaption>
          </figure>

          <ul className="clarity-list">
            {ETHOS_PRINCIPLES.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <li key={item.num} className={`clarity-item${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="clarity-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`ethos-panel-${idx}`}
                    onClick={() => selectPrinciple(idx, true)}
                  >
                    <span className="clarity-head-left">
                      <span className="clarity-num">{item.num}</span>
                      <span className="clarity-q">{item.question}</span>
                    </span>
                    <span className="clarity-plus" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div className="clarity-body-wrap" id={`ethos-panel-${idx}`}>
                    <div className="clarity-body">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
