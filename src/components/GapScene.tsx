import React from 'react';
import type { ReadinessGapCard } from '@/data/site';

/*
 * Looping picture for one readiness gap: the conventional approach (.scene-before)
 * dissolves into the Bien approach (.scene-after). Timing lives in globals.css.
 */

const DESCRIPTIONS: Record<ReadinessGapCard['id'], string> = {
  rehearsal:
    'Animation: someone silently reading a script turns into live conversation practice, followed by a phrasing tip.',
  trust:
    'Animation: a black box giving an unexplained score turns into a suggestion with its reasons shown, which a person approves inside a private workspace.',
};

function RehearsalBefore() {
  return (
    <>
      <rect className="s-box" x="76" y="46" width="104" height="108" rx="10" />
      <rect className="s-reader" x="84" y="58" width="88" height="14" rx="4" />
      {[65, 81, 97, 113, 129].map((y, i) => (
        <path key={y} className="s-line" d={`M90 ${y}h${i % 2 ? 60 : 76}`} />
      ))}
      <g className="s-bob">
        <rect className="s-box" x="200" y="62" width="58" height="34" rx="17" />
        <text className="s-text dim big" x="229" y="83" textAnchor="middle">…</text>
      </g>
      <text className="s-text dim" x="160" y="172" textAnchor="middle">Reading, never speaking</text>
    </>
  );
}

function RehearsalAfter() {
  const wave = [12, 22, 34, 18, 42, 26, 38, 16, 30, 20, 10];
  return (
    <>
      <g className="s-pop">
        <rect x="124" y="40" width="148" height="28" rx="14" fill="#1d3566" />
        <text className="s-text" x="198" y="58" textAnchor="middle">“Why so expensive?”</text>
      </g>

      <circle cx="42" cy="90" r="13" fill="#fdba74" />
      <path d="M20 125c0-30 44-30 44 0z" fill="#fdba74" />
      <text className="s-text small" x="42" y="138" textAnchor="middle">You</text>

      <circle className="s-halo" cx="278" cy="104" r="24" />
      <circle cx="278" cy="104" r="18" fill="#3b93f7" />
      <path d="M278 94l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" />
      <text className="s-text small" x="278" y="138" textAnchor="middle">Elevate</text>

      {wave.map((h, i) => (
        <rect
          key={i}
          className="s-talk"
          style={{ animationDelay: `${-i * 0.13}s` }}
          x={93 + i * 13}
          y={104 - h / 2}
          width="5"
          height={h}
          rx="2.5"
          fill={i < 6 ? '#fdba74' : '#38bdf8'}
        />
      ))}

      <g className="s-pop late">
        <rect x="48" y="146" width="224" height="28" rx="14" fill="#0f3b34" stroke="#22c79a" strokeOpacity="0.6" />
        <text className="s-text green" x="160" y="164" textAnchor="middle">✓ Tip: lead with the outcome</text>
      </g>
    </>
  );
}

function TrustBefore() {
  return (
    <>
      <path className="s-flow dim" d="M30 100H108" />
      <path className="s-flow dim" d="M212 100H290" />
      <rect x="112" y="52" width="96" height="96" rx="16" fill="#02040a" stroke="#64748b" strokeWidth="1.5" />
      <text className="s-question" x="160" y="117" textAnchor="middle">?</text>
      <text className="s-text dim small" x="56" y="88" textAnchor="middle">Your data</text>
      <text className="s-text dim small" x="262" y="88" textAnchor="middle">Score: 42</text>
      <text className="s-text dim" x="160" y="172" textAnchor="middle">No explanation why</text>
    </>
  );
}

function TrustAfter() {
  return (
    <>
      <rect className="s-private" x="10" y="38" width="300" height="118" rx="16" />

      <rect x="24" y="50" width="150" height="94" rx="12" fill="#1d3566" />
      <text className="s-text" x="38" y="70">Suggestion + why</text>
      {[88, 108, 128].map((y, i) => (
        <g key={y} className="s-reason" style={{ animationDelay: `${i * 0.3}s` }}>
          <circle cx="42" cy={y} r="4.5" fill="#22c79a" />
          <path d={`M54 ${y}h${[98, 74, 86][i]}`} stroke="#9ec5f8" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}

      <path className="s-flow" d="M180 97H222" />

      <circle cx="258" cy="80" r="14" fill="#fdba74" />
      <path d="M234 117c0-32 48-32 48 0z" fill="#fdba74" />
      <g className="s-pop late">
        <circle cx="282" cy="68" r="12" fill="#22c79a" />
        <path d="M276 68l4 4 8-8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text className="s-text small" x="258" y="136" textAnchor="middle">You decide</text>

      <text className="s-text green" x="160" y="173" textAnchor="middle">Private workspace</text>
    </>
  );
}

const SCENES = {
  rehearsal: [RehearsalBefore, RehearsalAfter],
  trust: [TrustBefore, TrustAfter],
} as const;

export function GapScene({ id, productLabel }: { id: ReadinessGapCard['id']; productLabel: string }) {
  const [Before, After] = SCENES[id];

  return (
    <div className="gap-scene">
      <div className="gap-scene-labels" aria-hidden="true">
        <span className="gap-state-pill scene-before">Conventional</span>
        <span className="gap-state-pill is-bien scene-after">With {productLabel}</span>
      </div>
      <svg viewBox="0 0 320 180" role="img" aria-label={DESCRIPTIONS[id]}>
        <g className="scene-before">
          <Before />
        </g>
        <g className="scene-after">
          <After />
        </g>
      </svg>
    </div>
  );
}
