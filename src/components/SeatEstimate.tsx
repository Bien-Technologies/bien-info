'use client';
import { useState } from 'react';

export function SeatEstimate({min,rates}:{min:number;rates:[number,number]}) {
  const [value,setValue] = useState(String(min));
  const count = Number(value);
  return <div className="seat-estimate">
    <label htmlFor="coach-seats">Estimate your Coach subscription</label>
    <div><input id="coach-seats" type="number" inputMode="numeric" min={min} value={value}
      onChange={e=>setValue(e.target.value)} aria-label="Coach seats" /> seats</div>
    <output htmlFor="coach-seats">{Number.isSafeInteger(count) && count >= min ?
      <><span className="inr">₹{(rates[0]*count).toLocaleString('en-IN')}</span>
      <span className="usd">${(rates[1]*count).toLocaleString('en-US')}</span> / month</>
      : 'Enter at least '+min+' whole seats.'}</output>
  </div>;
}
