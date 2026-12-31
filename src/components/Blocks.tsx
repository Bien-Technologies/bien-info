import React from 'react';
import Link from 'next/link';

export function SectionHead({ kicker, title, id, children }: { kicker?: string; title: string; id?: string; children?: React.ReactNode }) {
  return (
    <div className="section-head">
      {kicker && <span className="kicker">{kicker}</span>}
      <h2 className="h-section" id={id}>
        {title}
      </h2>
      {children && <p className="lede">{children}</p>}
    </div>
  );
}

export function CtaBand({
  title,
  text,
  primary,
  secondary,
}: {
  title: string;
  text: string;
  primary: [string, string];
  secondary?: [string, string];
}) {
  return (
    <section className="section-tight dark">
      <div className="wrap cta-band">
        <div>
          <h2 className="h-section">{title}</h2>
          <p className="muted">{text}</p>
        </div>
        <div className="actions">
          <Link className="btn btn-primary" href={primary[1]}>
            {primary[0]}
          </Link>
          {secondary && (
            <Link className="btn btn-secondary" href={secondary[1]}>
              {secondary[0]}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <div>{item.a}</div>
        </details>
      ))}
    </div>
  );
}
