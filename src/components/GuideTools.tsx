'use client';

import { useState } from 'react';
import { siteCopy } from '@/data/siteCopy';

const criteria = siteCopy.scorecard.criteria;

export function RoleplayScorecard() {
  const [marks, setMarks] = useState<boolean[]>(Array(6).fill(false));
  const count = (attempt: number) => marks.slice(attempt * 3, attempt * 3 + 3).filter(Boolean).length;
  return (
    <section className="editorial" id="scorecard">
      <div>
        <h2>{siteCopy.scorecard.title}</h2>
        <p>{siteCopy.scorecard.description}</p>
      </div>
      <div className="worksheet">
        {[0, 1].map(attempt => (
          <fieldset key={attempt}>
            <legend>{attempt ? siteCopy.scorecard.second : siteCopy.scorecard.first}</legend>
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
        <output>{siteCopy.scorecard.count(count(0), count(1))}</output>
        <button type="button" onClick={() => setMarks(Array(6).fill(false))}>{siteCopy.scorecard.clear}</button>
        <p>{siteCopy.scorecard.note}</p>
      </div>
    </section>
  );
}

const fields = siteCopy.calculator.fields;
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
        <h2>{siteCopy.calculator.title}</h2>
        <p>{siteCopy.calculator.description}</p>
      </div>
      <div className="worksheet">
        {fields.map((field, i) => (
          <label key={field}>{field} {siteCopy.calculator.seconds}
            <input type="number" inputMode="numeric" min={i ? 0 : 1} max={86400} required
              value={values[i]} onChange={event => {
                const next = [...values];
                next[i] = event.target.value;
                setValues(next);
              }} />
          </label>
        ))}
        <output>{valid
          ? siteCopy.calculator.estimate(duration(minimum), duration(interval + minimum))
          : siteCopy.calculator.invalid}</output>
        <p>{siteCopy.calculator.note}</p>
      </div>
    </section>
  );
}
