'use client';

import { useState } from 'react';

export function PracticeChoice({ options, feedback }: { options: string[]; feedback: string[] }) {
  const [selected, select] = useState<number>();
  return (
    <section className="editorial">
      <div><span className="kicker">Try the scenario</span><h2>How would you respond?</h2></div>
      <div className="worksheet">
        {options.map((option, i) => (
          <button className="response" key={option} aria-pressed={selected === i}
            onClick={() => select(i)}>{option}</button>
        ))}
        <div aria-live="polite">{selected !== undefined && <p>{feedback[selected]}</p>}</div>
        <details><summary>Read the feedback for every answer</summary>
          {feedback.map((note, i) => <p key={note}>{options[i]}: {note}</p>)}</details>
      </div>
    </section>
  );
}
