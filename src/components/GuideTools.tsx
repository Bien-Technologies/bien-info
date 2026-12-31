'use client';

import { useState } from 'react';

const criteria = [
  'Asked which part of the price was a concern',
  'Confirmed the buyer’s constraint before proposing terms',
  'Agreed a next step that addressed that constraint',
];

export function RoleplayScorecard() {
  const [marks, setMarks] = useState<boolean[]>(Array(6).fill(false));
  const count = (attempt: number) => marks.slice(attempt * 3, attempt * 3 + 3).filter(Boolean).length;
  return (
    <section className="editorial" id="scorecard">
      <div>
        <h2>Sales roleplay scorecard</h2>
        <p>Tick only what you heard. Have a second reviewer score the same two attempts independently,
          then discuss the exact words behind any disagreement.</p>
      </div>
      <div className="worksheet">
        {[0, 1].map(attempt => (
          <fieldset key={attempt}>
            <legend>{attempt ? 'Second attempt · annual cost' : 'First attempt · payment timing'}</legend>
            {criteria.map((criterion, i) => {
              const key = 3 * attempt + i;
              return (
                <label key={key}>
                  <input type="checkbox" checked={marks[key]} onChange={() =>
                    setMarks(prev => prev.map((mark, j) => j === key ? !mark : mark))} />
                  {criterion}
                </label>
              );
            })}
          </fieldset>
        ))}
        <output>First attempt {count(0)}/3 · Second attempt {count(1)}/3</output>
        <button type="button" onClick={() => setMarks(Array(6).fill(false))}>Clear scorecard</button>
        <p>This worksheet stays in this tab and clears on reload.</p>
      </div>
    </section>
  );
}

const fields = ['Check interval', 'Confirmation time', 'Notification delivery time'];
function duration(seconds: number) {
  return [Math.floor(seconds / 60) ? Math.floor(seconds / 60) + ' min' : '',
    seconds % 60 || !seconds ? seconds % 60 + ' sec' : ''].filter(Boolean).join(' ');
}

export function DelayCalculator() {
  const [values, setValues] = useState(['300', '30', '10']);
  const [interval, confirmation, delivery] = values.map(Number);
  const valid = values.every((value, i) =>
    value !== '' && Number.isInteger(Number(value)) && Number(value) >= (i ? 0 : 1) && Number(value) <= 86400);
  const minimum = confirmation + delivery;
  return (
    <section className="editorial" id="calculator">
      <div>
        <h2>Uptime alert delay calculator</h2>
        <p>Enter your own timings in seconds. The example assumes regular checks, a continuing failure
          and fixed confirmation and delivery times. It excludes missed checks and the time to acknowledge an alert.</p>
      </div>
      <div className="worksheet">
        {fields.map((field, i) => (
          <label key={field}>{field} (seconds)
            <input type="number" inputMode="numeric" min={i ? 0 : 1} max={86400} required
              value={values[i]} onChange={event => {
                const next = [...values];
                next[i] = event.target.value;
                setValues(next);
              }} />
          </label>
        ))}
        <output>{valid
          ? 'Estimated time to alert: ' + duration(minimum) + ' to ' + duration(interval + minimum)
          : 'Use whole seconds up to 86,400. The interval must be positive and other times at least zero.'}</output>
        <p>Add confirmation and delivery time to the wait for the next check, which can take up to one interval.
          These are planning estimates, not a service guarantee.</p>
      </div>
    </section>
  );
}
