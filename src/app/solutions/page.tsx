import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SITE, contactHref, elevateUrl } from '@/data/site';
import { INDUSTRIES, FUNCTIONS, type Solution } from '@/data/solutions';
import { SectionHead, CtaBand } from '@/components/Blocks';

export const metadata: Metadata = {
  title: 'Solutions by industry and team',
  description:
    'How teams in banking, insurance, automotive, education, aviation and across the enterprise use Bien Elevate.',
  alternates: { canonical: `${SITE.domain}/solutions/` },
};

function List({ items }: { items: Solution[] }) {
  return (
    <div className="rows">
      {items.map((s) => (
        <div key={s.slug}>
          <h3 className="h-item">{s.name}</h3>
          <div>
            <p>{s.summary}</p>
            <Link className="link" href={`/solutions/${s.slug}/`}>
              View {s.name.toLowerCase()} scenarios
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="solutions-heading">
        <div className="wrap">
          <span className="kicker is-elevate">Applications of Bien Elevate</span>
          <h1 id="solutions-heading" className="h-page">
            Conversation practice for your industry and team.
          </h1>
          <p className="lede">
            Each solution applies Elevate to the scenarios a particular audience faces, with practice,
            structured feedback and manager visibility.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href={elevateUrl('home', 'solutions')}>
              Explore Bien Elevate
            </a>
            <Link className="btn btn-secondary" href={contactHref({ product: 'elevate', type: 'demo' })}>
              Request a demo
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="industries-heading">
        <div className="wrap">
          <SectionHead title="Industry verticals" id="industries-heading">
            Scenarios shaped by the products, rules and customers of a sector.
          </SectionHead>
          <List items={INDUSTRIES} />
        </div>
      </section>

      <section className="section warm" aria-labelledby="functions-heading">
        <div className="wrap">
          <SectionHead title="Cross-industry business functions" id="functions-heading">
            Capabilities most organisations need, whatever they sell.
          </SectionHead>
          <List items={FUNCTIONS} />
        </div>
      </section>

      <CtaBand
        title="Have a scenario that is not listed?"
        text="Authors can create custom scenarios. Tell us what your team needs to practise."
        primary={["Discuss your team's requirements", contactHref({ product: 'elevate', type: 'demo' })]}
      />
    </>
  );
}
