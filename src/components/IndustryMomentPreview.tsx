'use client';

import React, { useState } from 'react';
import type { IndustrySolution } from '@/data/solutions';
import { SwitchIcon } from './Icons';
import { ProductBrandLogo } from './ProductBrandLogo';

export function IndustryMomentPreview({ industry }: { industry: IndustrySolution }) {
  const [showBetter, setShowBetter] = useState(true);
  const { livePreview } = industry;

  return (
    <div className="industry-theatre-stage">
      <div className="sim-bar">
        <span className="ill-tag">Illustrative {industry.shortName} moment</span>
        <button
          type="button"
          className="sim-toggle-btn"
          aria-pressed={showBetter}
          onClick={() => setShowBetter((v) => !v)}
        >
          <span>{showBetter ? 'See cold habit' : 'See Elevate phrasing'}</span>
          <SwitchIcon size={11} />
        </button>
      </div>

      <div className="industry-moment-card">
        <div className="industry-moment-head">
          <ProductBrandLogo product="elevate" variant="symbol" height={22} decorative />
          <div>
            <p className="industry-moment-label">{livePreview.scenarioLabel}</p>
            <p className="industry-moment-persona">
              {livePreview.personaName} · {livePreview.personaRole}
            </p>
          </div>
          <span className="industry-score-chip">Score {livePreview.illustrativeScore}</span>
        </div>

        <blockquote className="industry-quote">&ldquo;{livePreview.pushbackQuote}&rdquo;</blockquote>

        <div className={`industry-coaching-box${showBetter ? ' is-better' : ' is-cold'}`}>
          <p className="say-label">
            {showBetter ? 'Say it better · Bien Elevate coaching' : 'Common cold-call habit'}
          </p>
          <p className="say-text">
            {showBetter ? `“${livePreview.betterPhrase}”` : livePreview.weakHabit}
          </p>
        </div>
      </div>

      <div className="industry-skilluna-bar">
        <div className="industry-skilluna-top">
          <ProductBrandLogo product="skilluna" variant="symbol" height={20} decorative />
          <div>
            <p className="industry-skilluna-kicker">Paired Bien Skilluna capability track</p>
            <p className="industry-skilluna-track">{livePreview.skillunaTrack}</p>
          </div>
        </div>
        <div className="industry-stage-pills">
          {livePreview.skillunaStages.map((stage, sIdx) => (
            <span key={stage} className={sIdx === 3 ? 'is-verified' : ''}>
              0{sIdx + 1} · {stage}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
