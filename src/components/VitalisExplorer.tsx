'use client';

import React, { useState } from 'react';
import { VITALIS_SCREENS } from '@/data/site';
import { CheckIcon } from './Icons';

export function VitalisExplorer() {
  const [idx, setIdx] = useState(0);
  const current = VITALIS_SCREENS[idx];

  return (
    <div className="explorer-grid" data-reveal>
      <div className="explorer-tabs" role="tablist" aria-label="Bien Vitalis capabilities">
        {VITALIS_SCREENS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={i === idx}
            className={`explorer-tab${i === idx ? ' is-active' : ''}`}
            onClick={() => setIdx(i)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="explorer-stage" role="tabpanel">
        <div className="explorer-media">
          <img
            key={current.id}
            src={current.image}
            alt={current.alt}
            width={1920}
            height={800}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="explorer-body">
          <p className="mono" style={{ fontSize: '11.5px', letterSpacing: '0.1em', color: 'var(--brand-deep)' }}>
            {current.kicker}
          </p>
          <h3 className="display">{current.banner}</h3>
          <p>{current.description}</p>
          <ul className="check-list">
            {current.bullets.map((b) => (
              <li key={b}>
                <span className="highlight-check" aria-hidden="true">
                  <CheckIcon size={13} />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

