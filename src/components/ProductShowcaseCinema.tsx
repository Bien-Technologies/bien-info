'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { elevateUrl, SKILLUNA_STEPS } from '@/data/site';
import { SHOWCASE_REELS } from '@/data/solutions';
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, ShieldCheckIcon } from './Icons';
import { ProductBrandLogo } from './ProductBrandLogo';

const BEAT_DURATION_MS = 4800;

export function ProductShowcaseCinema() {
  const [reelIdx, setReelIdx] = useState(0);
  const [beatIdx, setBeatIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);

  const reel = SHOWCASE_REELS[reelIdx];
  const beat = reel.beats[beatIdx];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !playing || hovered) return;

    const timer = window.setInterval(() => {
      setBeatIdx((prev) => (prev + 1) % 4);
    }, BEAT_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [playing, hovered, reelIdx]);

  function selectReel(idx: number) {
    setReelIdx(idx);
    setBeatIdx(0);
  }

  return (
    <section
      id="showcase-cinema"
      className="section section-white"
      aria-labelledby="cinema-heading"
    >
      <div className="container-x">
        <div className="section-head-center" data-reveal>
          <span className="center-eyebrow">Watch it work · Flagship showcase</span>
          <h2 id="cinema-heading" className="display section-title">
            See how capability and composure{' '}
            <span className="iris">actually come together.</span>
          </h2>
          <p className="section-lede">
            Watch either flagship product play through a real four-step journey, or click any scene to inspect how teams move from learning into live confidence.
          </p>
        </div>

        {/* Flagship Reel Switcher: Bien Skilluna vs BienElevate */}
        <div className="cinema-switcher" role="tablist" aria-label="Choose flagship product walkthrough" data-reveal>
          {SHOWCASE_REELS.map((item, idx) => {
            const active = idx === reelIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-accent={item.accent}
                className={`cinema-reel-btn${active ? ' is-active' : ''}`}
                onClick={() => selectReel(idx)}
              >
                <span className="cinema-reel-icon" aria-hidden="true">
                  <ProductBrandLogo product={item.id} variant="symbol" height={24} decorative />
                </span>
                <span className="cinema-reel-meta">
                  <span className="cinema-reel-cat">{item.category}</span>
                  <strong>{item.product}</strong>
                </span>
                <span className="cinema-reel-pill">
                  {active ? 'Now showing' : 'Watch reel'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Watchable Cinema Stage */}
        <div
          className="cinema-shell"
          data-accent={reel.accent}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          data-reveal
        >
          <div className="cinema-topbar">
            <div className="cinema-brand-pair">
              <ProductBrandLogo product={reel.id} variant="light" height={32} />
              <span className="cinema-scene-badge">
                Scene {beat.step} of 04 · {beat.callout}
              </span>
            </div>

            <div className="cinema-controls">
              <span className="ill-tag">Illustrative walkthrough</span>
              <button
                type="button"
                className="cinema-play-btn"
                aria-pressed={!playing}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? 'Pause reel' : 'Play reel'}
              </button>
            </div>
          </div>

          <div className="cinema-body">
            {/* Left: Visual Story Viewport (Watchable Animated Stage) */}
            <div className="cinema-viewport" key={`${reel.id}-${beatIdx}`}>
              {reel.id === 'skilluna' && (
                <div className="cinema-scene-card is-skilluna">
                  {/* Top Progress Loop */}
                  <div className="cinema-loop-strip">
                    {SKILLUNA_STEPS.map((st, sIdx) => (
                      <div
                        key={st.name}
                        className={`cinema-loop-pill${sIdx <= beatIdx ? ' is-done' : ''}${sIdx === beatIdx ? ' is-current' : ''}`}
                      >
                        <span>{st.num}</span>
                        <strong>{st.name}</strong>
                      </div>
                    ))}
                  </div>

                  {beatIdx === 0 && (
                    <div className="cinema-visual-grid">
                      <div className="cinema-radar-box">
                        <svg
                          viewBox="0 0 180 156"
                          width={176}
                          height={152}
                          role="img"
                          aria-label="Illustrative skill comparison showing Today versus Target Role"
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
                            fill="rgba(224, 142, 27, 0.16)"
                            stroke="#a85800"
                            strokeWidth="1.8"
                          />
                          <polygon
                            points="90,50 118,68 112,94 90,110 62,92 66,62"
                            fill="rgba(10, 108, 216, 0.24)"
                            stroke="#0a6cd8"
                            strokeWidth="2.2"
                          />
                        </svg>
                        <div className="radar-legend">
                          <span>
                            <i className="radar-dot today" aria-hidden="true" />
                            Today
                          </span>
                          <span>
                            <i className="radar-dot goal" aria-hidden="true" />
                            Target role
                          </span>
                        </div>
                      </div>

                      <div className="cinema-metrics-stack">
                        <p className="cinema-mini-kicker">Priority skill gaps spotted</p>
                        <div className="cinema-bar-row">
                          <div className="cinema-bar-label">
                            <span>Client discovery</span>
                            <strong>Gap: 2 levels</strong>
                          </div>
                          <div className="cinema-bar-track">
                            <div className="cinema-bar-fill is-amber" style={{ width: '48%' }} />
                          </div>
                        </div>
                        <div className="cinema-bar-row">
                          <div className="cinema-bar-label">
                            <span>Policy &amp; disclosure clarity</span>
                            <strong>Gap: 1 level</strong>
                          </div>
                          <div className="cinema-bar-track">
                            <div className="cinema-bar-fill is-cobalt" style={{ width: '68%' }} />
                          </div>
                        </div>
                        <div className="cinema-bar-row">
                          <div className="cinema-bar-label">
                            <span>Product mastery</span>
                            <strong>On track</strong>
                          </div>
                          <div className="cinema-bar-track">
                            <div className="cinema-bar-fill is-mint" style={{ width: '86%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {beatIdx === 1 && (
                    <div className="cinema-cards-stack">
                      <div className="cinema-course-row is-highlighted">
                        <span className="cinema-badge-sm is-amber">Recommended next</span>
                        <h4>Structured Discovery &amp; Value Framing</h4>
                        <p>Matched directly to your open role gap · 25 min guided course</p>
                      </div>
                      <div className="cinema-course-row">
                        <span className="cinema-badge-sm is-cobalt">Instructor-led session</span>
                        <h4>Live Peer Clinic: Handling Pricing Pushback</h4>
                        <p>Scheduled with regional cohort and manager feedback</p>
                      </div>
                      <div className="cinema-course-row">
                        <span className="cinema-badge-sm is-mint">Peer community</span>
                        <h4>Shared notes from senior advisors across branches</h4>
                        <p>Real examples discussed together so nobody grows alone</p>
                      </div>
                    </div>
                  )}

                  {beatIdx === 2 && (
                    <div className="cinema-visual-grid">
                      <div className="cinema-radar-box">
                        <svg
                          viewBox="0 0 180 156"
                          width={176}
                          height={152}
                          role="img"
                          aria-label="Illustrative skill comparison showing assessed progress closing the gap"
                        >
                          <polygon
                            points="90,14 150,48 150,112 90,146 30,112 30,48"
                            fill="none"
                            stroke="#dbe4f2"
                            strokeWidth="1.2"
                          />
                          <polygon
                            points="90,22 142,54 138,106 90,136 40,104 42,54"
                            fill="rgba(224, 142, 27, 0.14)"
                            stroke="#a85800"
                            strokeWidth="1.6"
                          />
                          <polygon
                            points="90,25 139,55 135,104 90,132 43,102 45,55"
                            fill="rgba(10, 125, 92, 0.25)"
                            stroke="#0a7d5c"
                            strokeWidth="2.3"
                          />
                        </svg>
                        <div className="radar-legend">
                          <span>
                            <i className="radar-dot" style={{ background: 'var(--mint)' }} aria-hidden="true" />
                            Assessed mastery
                          </span>
                          <span>
                            <i className="radar-dot goal" aria-hidden="true" />
                            Target role
                          </span>
                        </div>
                      </div>

                      <div className="cinema-metrics-stack">
                        <p className="cinema-mini-kicker">Practical assessment complete</p>
                        <div className="cinema-check-card">
                          <CheckIcon size={16} />
                          <div>
                            <strong>Scenario check passed</strong>
                            <p>Demonstrated clear explanation of terms and role criteria.</p>
                          </div>
                        </div>
                        <div className="cinema-check-card">
                          <CheckIcon size={16} />
                          <div>
                            <strong>Manager view updated</strong>
                            <p>Team readiness view reflects assessed progress immediately.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {beatIdx === 3 && (
                    <div className="cinema-cert-showcase">
                      <div className="cinema-cert-card">
                        <span className="cert-verified">
                          <ShieldCheckIcon size={13} />
                          Verified · Public verification page
                        </span>
                        <h4>Certificate of Assessed Capability</h4>
                        <p>
                          Issued upon completing courses, practical tasks and role assessment. Anyone can verify authenticity directly online.
                        </p>
                      </div>
                      <div className="cinema-career-strip">
                        <span className="career-node is-done">Current role</span>
                        <span className="career-line" aria-hidden="true" />
                        <span className="career-node is-active">Verified ready</span>
                        <span className="career-line" aria-hidden="true" />
                        <span className="career-node">Next career step</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {reel.id === 'elevate' && (
                <div className="cinema-scene-card is-elevate">
                  <div className="cinema-loop-strip is-3">
                    {['Choose moment', 'Speak out loud', 'Get debrief', 'Walk in ready'].map((label, sIdx) => (
                      <div
                        key={label}
                        className={`cinema-loop-pill${sIdx <= beatIdx ? ' is-done' : ''}${sIdx === beatIdx ? ' is-current' : ''}`}
                      >
                        <span>0{sIdx + 1}</span>
                        <strong>{label}</strong>
                      </div>
                    ))}
                  </div>

                  {beatIdx === 0 && (
                    <div className="cinema-cards-stack">
                      <p className="cinema-mini-kicker">Ready-made scenarios across industries</p>
                      <div className="cinema-scenario-pills">
                        <span className="is-lit">BFSI loan &amp; fee pushback</span>
                        <span>Insurance claims call</span>
                        <span>Auto service estimate</span>
                        <span>University placement viva</span>
                        <span>Aviation gate delay</span>
                        <span>Performance review</span>
                      </div>
                      <div className="cinema-course-row is-highlighted">
                        <span className="cinema-badge-sm is-cobalt">Custom team guides</span>
                        <h4>Bring your own internal playbooks and policies</h4>
                        <p>Turn real product guidelines and customer situations into spoken practice quickly.</p>
                      </div>
                    </div>
                  )}

                  {beatIdx === 1 && (
                    <div className="cinema-voice-stage">
                      <div className="cinema-persona-bar">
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
                          <p className="persona-name">Priya Raman · HR Director</p>
                          <p className="persona-role">Lumora (Agent 01) · Listening &amp; responding live</p>
                        </div>
                        <div className="voice-wave" aria-hidden="true">
                          {[14, 24, 34, 20, 38, 28, 18, 32, 22, 16].map((h, idx) => (
                            <span
                              key={idx}
                              style={{
                                height: `${h}px`,
                                animationDelay: `${idx * 110}ms`,
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="cinema-dialogue-stack">
                        <div className="dialogue-bubble is-lumora">
                          <span>Lumora pushes back</span>
                          <p>&ldquo;Based on the scope, I was expecting closer to fifteen per cent off.&rdquo;</p>
                        </div>
                        <div className="dialogue-bubble is-user">
                          <span>You speak naturally out loud</span>
                          <p>&ldquo;Let us align on the twelve-month rollout first so I can show where we can adjust pricing fairly.&rdquo;</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {beatIdx === 2 && (
                    <div className="cinema-debrief-view">
                      <div className="score-pill-box">
                        <svg
                          viewBox="0 0 64 64"
                          width={54}
                          height={54}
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
                          <p className="display" style={{ fontSize: '26px', lineHeight: 1 }}>
                            84
                          </p>
                          <p style={{ marginTop: '3px', fontSize: '12px', fontWeight: 600, color: 'var(--mint)' }}>
                            Illustrative debrief score · returned in seconds
                          </p>
                        </div>
                      </div>

                      <div className="cinema-check-card">
                        <CheckIcon size={16} />
                        <div>
                          <strong>What landed well</strong>
                          <p>You stayed calm when challenged on price and avoided conceding immediately.</p>
                        </div>
                      </div>

                      <div className="say-better-box">
                        <p className="say-label">Say it better next time</p>
                        <p className="say-text">
                          &ldquo;If we agree on a 12-month term across both teams, I can offer 8% off with onboarding included.&rdquo;
                        </p>
                      </div>
                    </div>
                  )}

                  {beatIdx === 3 && (
                    <div className="cinema-compare-grid">
                      <div className="cinema-compare-box is-before">
                        <span>Walking in cold</span>
                        <h4>Hesitant under pushback</h4>
                        <p>Rushing past objections, discounting too early or leaning on vague brochure phrases.</p>
                      </div>
                      <div className="cinema-compare-box is-after">
                        <span>After two private rehearsals</span>
                        <h4>Clear, calm and composed</h4>
                        <p>Natural pacing, transparent trade-offs and steady answers ready before the real call begins.</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right: Interactive 4-Beat Story Scrubber + CTAs */}
            <div className="cinema-rail">
              <h3 className="display cinema-headline">{reel.headline}</h3>
              <p className="cinema-summary">{reel.summary}</p>

              <div className="cinema-beats" role="tablist" aria-label={`${reel.product} story scenes`}>
                {reel.beats.map((b, idx) => {
                  const active = idx === beatIdx;
                  return (
                    <button
                      key={b.step}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`cinema-beat-btn${active ? ' is-active' : ''}`}
                      onClick={() => setBeatIdx(idx)}
                    >
                      <div className="cinema-beat-head">
                        <span className="cinema-beat-num">{b.step}</span>
                        <strong>{b.title}</strong>
                      </div>
                      {active && <p className="cinema-beat-caption">{b.caption}</p>}
                      <span className="cinema-beat-progress" aria-hidden="true">
                        <span
                          className={
                            active && playing && !hovered ? 'is-animating' : active ? 'is-held' : ''
                          }
                        />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="cinema-ctas">
                {reel.id === 'skilluna' ? (
                  <>
                    <Link className="btn-pill-ink" href="/skilluna/">
                      <span>Explore Bien Skilluna</span>
                      <span className="btn-circle" aria-hidden="true">
                        <ArrowRightIcon size={12} />
                      </span>
                    </Link>
                    <Link className="inline-link arrow-right" href="/contact/?product=skilluna">
                      Request a walkthrough
                      <ArrowRightIcon size={14} />
                    </Link>
                  </>
                ) : (
                  <>
                    <a
                      className="btn-pill-ink"
                      href={elevateUrl('home', 'home-cinema-elevate')}
                      rel="noopener"
                      aria-label="Explore BienElevate, on bienelevate.com"
                    >
                      <span>Explore BienElevate</span>
                      <span className="btn-circle" aria-hidden="true">
                        <ArrowUpRightIcon size={12} />
                      </span>
                    </a>
                    <a
                      className="inline-link"
                      href={elevateUrl('try', 'home-cinema-try')}
                      rel="noopener"
                      aria-label="Try Lumora free, on vocixa.com"
                    >
                      Try Lumora free
                      <ArrowUpRightIcon size={13} />
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
