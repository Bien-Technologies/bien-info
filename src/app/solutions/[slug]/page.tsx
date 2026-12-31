import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE, contactHref, elevateUrl } from '@/data/site';
import { SOLUTIONS, getSolution } from '@/data/solutions';
import { SectionHead, CtaBand } from '@/components/Blocks';

export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSolution((await params).slug);
  if (!s) return { title: 'Solutions' };
  const url = `${SITE.domain}/solutions/${s.slug}/`;
  return {
    title: s.metaTitle,
    description: s.summary,
    alternates: { canonical: url },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const demoHref = contactHref({ product: 'elevate', type: 'demo', industry: s.slug });

  return (
    <>
      <section className="page-hero" aria-labelledby="solution-heading">
        <div className="wrap split is-center">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/solutions/">Solutions</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{s.name}</span>
            </nav>
            <span className="kicker is-elevate">
              {s.kind === 'industry' ? 'Industry solution' : 'Business function solution'} · Bien Elevate
            </span>
            <h1 id="solution-heading" className="h-page">
              {s.headline}
            </h1>
            <p className="lede">{s.summary}</p>
            <div className="actions">
              <Link className="btn btn-primary" href={demoHref}>
                {s.cta}
              </Link>
              <a className="btn btn-secondary" href={elevateUrl('home', `solution-${s.slug}`)}>
                Explore Bien Elevate
              </a>
            </div>
          </div>

          <figure className="console">
            <div className="console-bar">
              <strong>{s.demo.scenario}</strong>
              <span className="pill">Practice</span>
            </div>
            <div className="console-body">
              <div className="bubble">
                <b>{s.demo.counterpart} (AI)</b>
                {s.demo.line}
              </div>
              <div className="bubble me">
                <b>Your response</b>
                {s.demo.reply}
              </div>
              <div className="feedback">
                <strong>Coaching feedback</strong>
                <p className="muted">{s.demo.feedback}</p>
              </div>
            </div>
            <figcaption className="console-note">Illustrative example, not customer data.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="challenge-heading">
        <div className="wrap split">
          <SectionHead title={s.challengeTitle} id="challenge-heading">
            {s.challenge}
          </SectionHead>
          <div>
            <h3 className="h-item">Who it is for</h3>
            <p className="muted">{s.audience}</p>
          </div>
        </div>
      </section>

      <section className="section warm" aria-labelledby="scenarios-heading">
        <div className="wrap">
          <SectionHead title="Practical scenarios" id="scenarios-heading" />
          <div className="columns">
            {s.scenarios.map((item) => (
              <div key={item.title}>
                <h3 className="h-item">{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="workflow-heading">
        <div className="wrap split">
          <SectionHead title="How the practice works" id="workflow-heading" />
          <ol className="steps">
            {s.workflow.map((w) => (
              <li key={w.title}>
                <strong>{w.title}</strong>
                <p>{w.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-tight ruled" aria-labelledby="related-heading">
        <div className="wrap">
          <h2 className="h-sub" id="related-heading">
            Related solutions
          </h2>
          <div className="link-row">
            {s.related.map((slug) => (
              <Link key={slug} className="link" href={`/solutions/${slug}/`}>
                {getSolution(slug)?.name}
              </Link>
            ))}
            <Link className="link" href="/solutions/">
              All solutions
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Plan practice for ${s.name.toLowerCase()}`}
        text="Tell us the conversations your team finds hardest and we will prepare a walkthrough around them."
        primary={[s.cta, demoHref]}
      />
    </>
  );
}
