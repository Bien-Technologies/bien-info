import React from 'react';
import type { IndustrySolution } from '@/data/solutions';

/*
 * Picture of one customer moment: the customer starts unconvinced, then smiles
 * once the better phrasing lands. Timing lives in globals.css (.m-* classes).
 */

/* Simple line icons drawn around (0, 0) */
const INDUSTRY_ICONS: Record<string, React.ReactNode> = {
  bfsi: <path d="M-15 -6L0 -15L15 -6ZM-11 -2V9M-4 -2V9M4 -2V9M11 -2V9M-15 13H15" />,
  insurance: <path d="M0 -16L13 -11V0C13 8 7 13 0 16C-7 13 -13 8 -13 0V-11ZM-6 0L-2 4L6 -5" />,
  automobile: (
    <path d="M-15 7V0L-10 -9H10L15 0V7ZM-15 0H15M-10 7V12M10 7V12M-9 3.5H-6M6 3.5H9" />
  ),
  education: <path d="M-17 -5L0 -13L17 -5L0 3ZM-10 -1V8C-5 13 5 13 10 8V-1M17 -5V6" />,
  aviation: (
    <path d="M0 -16C3 -16 3 -12 3 -10V-4L16 4V8L3 4V10L7 13V16L0 14L-7 16V13L-3 10V4L-16 8V4L-3 -4V-10C-3 -12 -3 -16 0 -16Z" />
  ),
  'enterprise-teams': (
    <path d="M-13 15V-14H5V15M5 -4H14V15M-16 15H17M-8 -8H-6M0 -8H1M-8 -1H-6M0 -1H1M-8 6H-6M0 6H1" />
  ),
};

export function IndustryMomentScene({ industry }: { industry: IndustrySolution }) {
  const { personaName } = industry.livePreview;

  return (
    <svg
      className="moment-scene"
      viewBox="0 0 440 124"
      role="img"
      aria-label={`${personaName} starts out unconvinced, then smiles once your team uses the better phrasing.`}
    >
      <path className="m-flow" d="M108 52H182" />
      <path className="m-flow reverse" d="M258 52H332" />

      {/* Customer */}
      <circle className="m-ring" cx="66" cy="52" r="34" />
      <circle cx="66" cy="52" r="25" fill="#eadec8" />
      <circle cx="57" cy="46" r="3" fill="#172b3a" />
      <circle cx="75" cy="46" r="3" fill="#172b3a" />
      <path className="m-mouth m-frown" d="M56 65Q66 56 76 65" />
      <path className="m-mouth m-smile" d="M55 59Q66 71 77 59" />
      <text className="m-label" x="66" y="109" textAnchor="middle">{personaName}</text>

      {/* Industry */}
      <circle cx="220" cy="52" r="32" fill="#172b3a" />
      <g className="m-icon" transform="translate(220 52)">
        {INDUSTRY_ICONS[industry.slug]}
      </g>
      <text className="m-label" x="220" y="109" textAnchor="middle">{industry.shortName}</text>

      {/* Team member */}
      <circle cx="374" cy="52" r="34" fill="#f5f7f6" stroke="#146f6b" strokeWidth="2.5" />
      <circle cx="374" cy="42" r="11" fill="#146f6b" />
      <path d="M354 72c0-24 40-24 40 0z" fill="#146f6b" />
      <text className="m-label" x="374" y="109" textAnchor="middle">Your team</text>
    </svg>
  );
}
