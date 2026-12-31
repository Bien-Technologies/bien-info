/** Editorial diagrams. Decorative, with the scenario described in the adjacent heading. */
export function Scene({index}: {index: number}) {
  return (
    <svg viewBox="0 0 180 146" aria-hidden="true" className="scenario-art">
      <rect width="180" height="146" rx="16" fill={['#e7f3ff','#e5f6ef','#fff1d7','#fce9ee'][index]} />
      <g stroke="#112f6e" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="white">
        {index === 0 && <>
          <path fill="#76baff" d="M34 44h82v70H34z" />
          <path d="M47 31h82v70H47z" />
          <path d="M60 47h44m-44 12h30m-30 13h17" />
          <circle cx="109" cy="80" r="28" fill="#ffdb72" />
          <path d="M130 101l14 14" strokeWidth="10" />
          <path d="M98 73a11 11 0 1 1 17 9q-5 3-5 6m0 6v1" fill="none"/>
        </>}
        {index === 1 && <>
          <path d="M32 36q0-9 9-9h79q9 0 9 9v43q0 9-9 9H68l-20 17V88h-7q-9 0-9-9z"/>
          <path d="M47 46h58M47 58h33M47 70h21"/>
          <path d="M82 69q0-9 9-9h53q9 0 9 9v30q0 9-9 9h-7v13l-18-13H91q-9 0-9-9z" fill="#68d9bc"/>
          <path d="M104 84l9 9 17-18"/>
        </>}
        {index === 2 && <>
          <rect x="35" y="34" width="80" height="86" rx="7" fill="#ffc951"/>
          <rect x="46" y="25" width="80" height="85" rx="7" />
          <path d="M61 47h49M61 60h31M61 73h20" />
          <circle cx="121" cy="93" r="27" fill="#a1d5ff" />
          <path d="M108 93h26m-11-11 11 11-11 11"/>
        </>}
        {index === 3 && <>
          <path d="M38 35h86v66H38z" fill="#ff9aab" transform="rotate(-12 81 68)"/>
          <path d="M58 39h84v76H58z"/>
          <path d="M71 57h55M71 70h25M71 83h15" />
          <path d="M96 100l4-16 40-40 12 12-40 40z" fill="#ffdb72"/>
          <path d="M100 84l12 12m20-44 12 12"/>
        </>}
      </g>
    </svg>
  );
}
