'use client';

import React, { useState } from 'react';
import { SwitchIcon } from './Icons';

export function SkillunaPreviewCard() {
  const [certMode, setCertMode] = useState(false);

  return (
    <div className="skilluna-frame">
      <div className="skilluna-top">
        <span className="ill-tag">{certMode ? 'Illustrative proof' : 'Illustrative skill gap'}</span>
        <button
          type="button"
          className="skilluna-switch"
          aria-pressed={certMode}
          onClick={() => setCertMode((v) => !v)}
        >
          <span>{certMode ? 'Skill gap view' : 'Certificate view'}</span>
          <SwitchIcon size={11} />
        </button>
      </div>

      {!certMode ? (
        <div className="skilluna-mini-body">
          <div>
            <p className="skilluna-mini-title">Know the gap. Then close it.</p>
            <p className="skilluna-mini-copy">
              Compare Today against Goal skills, then step through Learn, Practise, Assess and Certify.
            </p>
            <div className="skilluna-mini-pills">
              <span>Learn</span>
              <span>Practise</span>
              <span>Assess</span>
              <span>Certify</span>
            </div>
          </div>

          <svg
            viewBox="0 0 120 112"
            width={92}
            height={86}
            role="img"
            aria-label="Illustrative skill gap polygon comparing today versus goal"
          >
            <polygon
              points="60,8 104,33 104,81 60,106 16,81 16,33"
              fill="#ffffff"
              stroke="#d8e8fc"
              strokeWidth="1.2"
            />
            <polygon
              points="60,16 98,38 94,76 60,96 24,74 28,38"
              fill="rgba(245, 184, 28, 0.16)"
              stroke="#b57b00"
              strokeWidth="1.6"
            />
            <polygon
              points="60,30 86,44 82,70 60,82 36,68 40,42"
              fill="rgba(22, 185, 232, 0.25)"
              stroke="#0a6cd8"
              strokeWidth="1.6"
            />
          </svg>
        </div>
      ) : (
        <div className="skilluna-mini-body">
          <div>
            <p className="skilluna-mini-title">Proof that learning landed</p>
            <p className="skilluna-mini-copy">
              Certificates carry a public verification page alongside career paths and manager views.
            </p>
            <div className="skilluna-mini-pills">
              <span>Verified</span>
              <span>Public page</span>
              <span>Career path</span>
            </div>
          </div>

          <img
            src="/art/skilluna-3d.jpg"
            alt="Bien Skilluna 3D glass capability prisms"
            width={94}
            height={94}
            style={{ width: '92px', height: '92px', objectFit: 'contain', mixBlendMode: 'multiply' }}
            loading="lazy"
            decoding="async"
          />
        </div>
      )}
    </div>
  );
}
