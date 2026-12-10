'use client';

import React, { useState } from 'react';
import { SKILLUNA_MODULES } from '@/data/site';
import { CheckIcon, ShieldCheckIcon } from './Icons';

export function SkillunaExplorer() {
  const [idx, setIdx] = useState(0);
  const current = SKILLUNA_MODULES[idx];

  return (
    <div className="explorer-grid" data-reveal>
      <div className="explorer-tabs" role="tablist" aria-label="Bien Skilluna capabilities">
        {SKILLUNA_MODULES.map((mod, i) => (
          <button
            key={mod.id}
            type="button"
            role="tab"
            aria-selected={i === idx}
            className={`explorer-tab${i === idx ? ' is-active' : ''}`}
            onClick={() => setIdx(i)}
          >
            <span className="mono" style={{ opacity: 0.72, marginRight: '8px', fontSize: '12px' }}>
              {mod.num}
            </span>
            {mod.label}
          </button>
        ))}
      </div>

      <div className="explorer-stage" role="tabpanel">
        <div
          style={{
            padding: '26px 28px',
            background: 'linear-gradient(135deg, #f7faff 0%, #eaf3ff 100%)',
            borderBottom: '1px solid var(--line)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div>
            <span className="ill-tag">Illustrative capability schematic</span>
            <p className="mono" style={{ marginTop: '8px', fontSize: '12px', color: 'var(--brand-deep)', letterSpacing: '0.08em' }}>
              MODULE {current.num} · {current.label.toUpperCase()}
            </p>
          </div>
          <span className="cert-verified">
            <ShieldCheckIcon size={14} />
            Shared Bien platform
          </span>
        </div>

        <div className="explorer-body">
          <h3 className="display">{current.headline}</h3>
          <p>{current.summary}</p>
          <ul className="check-list">
            {current.details.map((d) => (
              <li key={d}>
                <span className="highlight-check" aria-hidden="true">
                  <CheckIcon size={13} />
                </span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
