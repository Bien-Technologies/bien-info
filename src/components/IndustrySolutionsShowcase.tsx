'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { elevateUrl } from '@/data/site';
import { INDUSTRY_SOLUTIONS } from '@/data/solutions';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from './Icons';
import { ProductBrandLogo } from './ProductBrandLogo';
import { IndustryMomentScene } from './IndustryMomentScene';

export function IndustrySolutionsShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  /* touring = move through industries automatically; paused = freeze everything */
  const [touring, setTouring] = useState(true);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    /* All panels share one grid cell, so the first picture marks where every picture sits */
    const picture = stackRef.current?.querySelector('.moment-scene');
    if (!picture) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 }
    );
    observer.observe(picture);
    return () => observer.disconnect();
  }, []);

  const frozen = paused || !inView;
  const playingTour = touring && !paused;

  return (
    <section id="solutions" className="section section-paper" aria-labelledby="solutions-heading">
      <div className="container-x">
        <div className="section-head-center" data-reveal>
          <span className="center-eyebrow">Solutions by industry &amp; use case</span>
          <h2 id="solutions-heading" className="display section-title">
            Built for the conversations and skills{' '}
            <span className="iris">your industry runs on.</span>
          </h2>
          <p className="section-lede">
            Watch a real customer moment from each industry: the pushback teams face, the BienElevate phrasing that turns it around and the Bien Skilluna track behind it.
          </p>
        </div>

        {/* Industry Selector Pills */}
        <div data-reveal>
          <div className="industry-tabs" role="tablist" aria-label="Explore solutions by industry">
            {INDUSTRY_SOLUTIONS.map((item, idx) => (
              <button
                key={item.slug}
                id={`industry-tab-${item.slug}`}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                aria-controls={`industry-panel-${item.slug}`}
                className={`industry-tab-pill${idx === activeIdx ? ' is-active' : ''}`}
                onClick={() => {
                  setActiveIdx(idx);
                  setTouring(false);
                  setPaused(false);
                }}
              >
                {item.shortName}
                {touring && idx === activeIdx && (
                  <span
                    className="industry-tab-progress"
                    aria-hidden="true"
                    style={{ animationPlayState: frozen || focusInside ? 'paused' : 'running' }}
                    onAnimationEnd={() => setActiveIdx((i) => (i + 1) % INDUSTRY_SOLUTIONS.length)}
                  />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="industry-tour-btn"
            onClick={() => {
              setPaused(playingTour);
              setTouring(true);
            }}
          >
            {playingTour ? 'Pause tour' : 'Play tour'}
          </button>
        </div>

        {/* One playbook card per industry, stacked so the page height never jumps */}
        <div data-reveal>
          <div
            ref={stackRef}
            className={`industry-stack${frozen ? ' is-frozen' : ''}`}
            onFocus={() => setFocusInside(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusInside(false);
            }}
          >
            {INDUSTRY_SOLUTIONS.map((ind, idx) => (
              <div
                key={ind.slug}
                id={`industry-panel-${ind.slug}`}
                role="tabpanel"
                aria-labelledby={`industry-tab-${ind.slug}`}
                className={`industry-theatre${idx === activeIdx ? ' is-active' : ''}`}
              >
                <div className="industry-theatre-copy">
                  <span className="line-eyebrow">{ind.eyebrow}</span>
                  <h3 className="display industry-theatre-title">
                    {ind.headline} <span className="iris">{ind.headlineAccent}</span>
                  </h3>
                  <p className="industry-theatre-lede">{ind.lede}</p>

                  <div className="industry-usecases">
                    {ind.useCases.slice(0, 3).map((uc) => (
                      <div key={uc.title} className="industry-uc-row">
                        <span className="highlight-check" aria-hidden="true">
                          <CheckIcon size={13} />
                        </span>
                        <div>
                          <p className="industry-uc-title">
                            {uc.title}{' '}
                            <span className="industry-uc-role">· {uc.role}</span>
                          </p>
                          <p className="industry-uc-desc">{uc.summary}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="industry-ctas">
                    <Link className="btn-pill-ink" href={`/solutions/${ind.slug}/`}>
                      <span>Explore {ind.shortName} guide</span>
                      <span className="btn-circle" aria-hidden="true">
                        <ArrowRightIcon size={12} />
                      </span>
                    </Link>
                    <a
                      className="inline-link"
                      href={elevateUrl('enterprise', `home-industry-${ind.slug}`)}
                      rel="noopener"
                      aria-label={`BienElevate for ${ind.shortName} teams, on bienelevate.com`}
                    >
                      For teams on bienelevate.com
                      <ArrowUpRightIcon size={13} />
                    </a>
                  </div>
                </div>

                {/* Animated industry moment */}
                <div className="industry-theatre-stage">
                  <div className="sim-bar">
                    <span className="ill-tag">Illustrative {ind.shortName} moment</span>
                  </div>

                  <div className="industry-moment-card">
                    <div className="industry-moment-head">
                      <ProductBrandLogo product="elevate" variant="symbol" height={22} decorative />
                      <div>
                        <p className="industry-moment-label">{ind.livePreview.scenarioLabel}</p>
                        <p className="industry-moment-persona">
                          {ind.livePreview.personaName} · {ind.livePreview.personaRole}
                        </p>
                      </div>
                      <span className="industry-score-chip m-score">
                        Score {ind.livePreview.illustrativeScore}
                      </span>
                    </div>

                    <IndustryMomentScene industry={ind} />

                    <blockquote className="industry-quote m-quote">
                      &ldquo;{ind.livePreview.pushbackQuote}&rdquo;
                    </blockquote>

                    <div className="industry-coaching-box is-cold m-cold">
                      <p className="say-label">✕ Common cold habit</p>
                      <p className="say-text">{ind.livePreview.weakHabit}</p>
                    </div>

                    <div className="industry-coaching-box is-better m-better">
                      <p className="say-label">✓ Say it better · BienElevate coaching</p>
                      <p className="say-text">&ldquo;{ind.livePreview.betterPhrase}&rdquo;</p>
                    </div>
                  </div>

                  <div className="industry-skilluna-bar">
                    <div className="industry-skilluna-top">
                      <ProductBrandLogo product="skilluna" variant="symbol" height={20} decorative />
                      <div>
                        <p className="industry-skilluna-kicker">Paired Bien Skilluna capability track</p>
                        <p className="industry-skilluna-track">{ind.livePreview.skillunaTrack}</p>
                      </div>
                    </div>
                    <div className="industry-stage-pills">
                      {ind.livePreview.skillunaStages.map((stage, sIdx) => (
                        <span
                          key={stage}
                          className={`m-stage${sIdx === 3 ? ' is-verified' : ''}`}
                          style={{ animationDelay: `${7 + sIdx * 0.6}s` }}
                        >
                          0{sIdx + 1} · {stage}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Crawlable SEO Grid of All 6 Dedicated Industry Pages */}
        <div className="industry-seo-grid" data-reveal>
          {INDUSTRY_SOLUTIONS.map((item) => (
            <Link
              key={item.slug}
              href={`/solutions/${item.slug}/`}
              className="industry-seo-card"
            >
              <span className="industry-seo-kicker">{item.shortName}</span>
              <h4>{item.navSub}</h4>
              <span className="industry-seo-link">
                Read solution
                <ArrowRightIcon size={13} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
