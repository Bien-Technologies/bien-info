import type { Metadata } from 'next';
import React from 'react';
import { SITE, contactHref } from '@/data/site';
import { SectionHead, CtaBand, Faq } from '@/components/Blocks';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';

export const metadata: Metadata = {
  title: 'Shared platform and architecture',
  description:
    'How Bien Elevate and Bien Vitalis share libraries for identity, workspace separation, data management and integration.',
  alternates: { canonical: `${SITE.domain}/platform/` },
};

const DETAIL = [
  { q: 'Application stack', a: 'Java services built with Spring Boot and WebFlux, PostgreSQL for product data and Redis for short-lived state and coordination.' },
  { q: 'Identity and tokens', a: 'Each application embeds the shared identity library and signs its own access tokens. SAML and OIDC single sign-on, with just-in-time provisioning, is set up per workspace.' },
  { q: 'Workspace isolation', a: 'Workspace-scoped tables carry a workspace identifier and have PostgreSQL row-level security. Customers share a database within a product; separation is enforced by the database and the application.' },
  { q: 'Roles', a: 'Elevate: platform, workspace and organisation administrators, learning managers and learners. Vitalis: administrator, SRE, on-call, change approver, status editor and viewer.' },
  { q: 'AI providers', a: 'Model and speech providers are chosen in provider settings and can differ by workspace. Features that need AI are unavailable until a provider is configured.' },
  { q: 'Deployment', a: 'Network access, mail, messaging, telephony and AI providers affect which features are active. We review these with you during a technical evaluation.' },
];

export default function PlatformPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="platform-heading">
        <div className="wrap">
          <span className="kicker">Shared platform</span>
          <h1 id="platform-heading" className="h-page" style={{ maxWidth: '24ch' }}>
            A shared engineering foundation for enterprise AI products.
          </h1>
          <p className="lede">
            Bien products use a common set of engineering capabilities for identity, workspace
            isolation, data management and integrations, while retaining product-specific
            functionality.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="arch-heading">
        <div className="wrap split is-wide-right">
          <SectionHead title="Architecture at a glance" id="arch-heading">
            Two applications, common libraries compiled into each, and separate data stores. Select
            any block to trace its connections.
          </SectionHead>
          <ArchitectureDiagram />
        </div>
      </section>

      <section className="section warm" aria-labelledby="detail-heading">
        <div className="wrap split is-wide-right">
          <SectionHead title="Detail for technical evaluators" id="detail-heading" />
          <Faq items={DETAIL} />
        </div>
      </section>

      <CtaBand
        title="Bring us your technical questions"
        text="Architecture, identity, data handling, integrations and deployment considerations."
        primary={['Contact our engineering team', contactHref({ type: 'technical' })]}
      />
    </>
  );
}
