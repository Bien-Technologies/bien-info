'use client';

import React, { useState } from 'react';

export interface FaqEntry {
  readonly q: string;
  readonly a: string;
}

export function FaqAccordion({ items, idPrefix = 'faq' }: { items: readonly FaqEntry[]; idPrefix?: string }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <ul className="clarity-list faq-list">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <li key={item.q} className={`clarity-item${isOpen ? ' is-open' : ''}`}>
            <button
              type="button"
              className="clarity-trigger"
              aria-expanded={isOpen}
              aria-controls={`${idPrefix}-panel-${idx}`}
              onClick={() => setOpenIdx((prev) => (prev === idx ? null : idx))}
            >
              <span className="clarity-head-left">
                <span className="clarity-num">0{idx + 1}</span>
                <span className="clarity-q">{item.q}</span>
              </span>
              <span className="clarity-plus" aria-hidden="true">
                +
              </span>
            </button>
            <div className="clarity-body-wrap" id={`${idPrefix}-panel-${idx}`}>
              <div className="clarity-body">
                <p>{item.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
