import { elevateUrl } from '@/data/site';
import { siteCopy } from '@/data/siteCopy';
import type { ReactNode } from 'react';
import { Hexagons } from './Brand';

export function Intro({
  label,
  title,
  children,
  action,
  visual,
  beta = false,
}: {
  label: string;
  title: string;
  children: ReactNode;
  action?: ReactNode;
  visual?: ReactNode;
  beta?: boolean;
}) {
  return (
    <div className="intro">
      <section>
        <div>
          <span className="kicker">
            {label} {beta && <small className="beta-label">{siteCopy.shell.beta}</small>}
          </span>
          <h1>{title}</h1>
          <div className="lede">{children}</div>
          {action && <div className="actions">{action}</div>}
        </div>
        {visual ?? <Hexagons />}
      </section>
    </div>
  );
}
export function Closing({
  title,
  href,
  label = 'Book a demo',
  signup = false,
}: {
  title: string;
  href: string;
  label?: string;
  signup?: boolean | string;
}) {
  return (
    <div className="close">
      <section>
        <h2>{title}</h2>
        {signup && <a className="btn" href={typeof signup === 'string' ? signup : elevateUrl('try', 'closing')}>{siteCopy.shell.start}</a>}
        <a className="btn" href={href}>
          {label}
        </a>
      </section>
    </div>
  );
}
export function List({ title, rows }: { title: string; rows: { title: string; detail: string }[] }) {
  return (
    <section className="editorial">
      <h2>{title}</h2>
      <div>
        {rows.map((row) => (
          <div className="entry" key={row.title}>
            <h3>{row.title}</h3>
            <p>{row.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function More({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <section className="editorial">
      <h2>{title}</h2>
      <div>
        {items.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
