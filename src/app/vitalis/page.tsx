import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { SITE, contactHref } from '@/data/site';
import { SectionHead, CtaBand, Faq } from '@/components/Blocks';
import { VitalisDemo } from '@/components/VitalisDemo';

const description =
  'Monitor websites, APIs and service endpoints, route alerts to on-call teams and coordinate incident communications with Bien Vitalis.';

export const metadata: Metadata = {
  title: 'Bien Vitalis: service monitoring and incident management',
  description,
  alternates: { canonical: `${SITE.domain}/vitalis/` },
};

const SECTIONS = [
  ['overview', 'Overview'],
  ['monitoring', 'Monitoring'],
  ['alerting', 'Alerting and on-call'],
  ['incidents', 'Incidents'],
  ['status', 'Status pages'],
  ['reporting', 'Reporting and automation'],
  ['integrations', 'Integrations'],
  ['faq', 'Questions'],
] as const;

const CAPABILITIES = [
  {
    id: 'monitoring',
    title: 'Monitoring and checks',
    intro: 'Watch services from the outside, including from probes inside your own network.',
    items: [
      'HTTP/1.1, keyword, TCP, UDP, DNS and ICMP checks',
      'WebSocket, gRPC health, SMTP, IMAP, POP3, SFTP and NTP checks',
      'Multi-step API checks and heartbeat monitoring',
      'TLS certificate, domain expiry, DNS change and DNSSEC monitoring',
      'Confirmation re-checks, with quorum across probe locations when more than one is deployed',
      'A basic server agent for CPU, memory, disk and network',
    ],
  },
  {
    id: 'alerting',
    title: 'Alerting and on-call',
    intro: 'Route a confirmed problem to the person who is responsible for it.',
    items: [
      'On-call schedules, overrides and escalation',
      'Grouping and de-duplication to reduce repeated alerts',
      'Email, web push, Slack, Microsoft Teams and signed webhooks, once configured',
      'SMS and voice paging with a supported provider and verified numbers',
    ],
  },
  {
    id: 'incidents',
    title: 'Incident management',
    intro: 'Keep one record of what happened and who did what.',
    items: [
      'Severity, timeline and major-incident mode',
      'Maintenance windows, change freezes and change approvals',
      'Downtime ledger and postmortems',
      'AI summaries and update drafts that a person reviews, where an AI provider is configured',
    ],
  },
  {
    id: 'status',
    title: 'Status pages and communications',
    intro: 'Tell customers what is affected and what happens next.',
    items: [
      'Public status pages with components and incident updates',
      'Custom domains and static snapshots for public pages, with a supported delivery setup',
      'Subscriber notifications once mail delivery is configured',
    ],
  },
  {
    id: 'reporting',
    title: 'Reporting and automation',
    intro: 'Measure reliability and manage configuration as code.',
    items: [
      'Service level objectives with burn-rate tracking',
      'Uptime history and SLA reports in PDF',
      'Command-line tool and Terraform provider covering part of the configuration',
      'MCP access for AI assistants: read tools, and changes proposed for a person to approve',
    ],
  },
];

const FAQS = [
  { q: 'What can Vitalis monitor?', a: 'Websites, APIs and network endpoints, TLS certificates, domains, DNS records, scheduled jobs through heartbeats, and basic server resources.' },
  { q: 'Does it check HTTP/2 or HTTP/3?', a: 'The HTTP monitor uses HTTP/1.1. HTTP/2 verification of a page belongs to the browser-check runner, which needs separate setup. HTTP/3 checks are not available.' },
  { q: 'How are false alerts reduced?', a: 'A failed check is re-checked before alerting. With probes in several locations you can also require agreement between them.' },
  { q: 'Can a status page be private?', a: 'Private pages are not shown to anonymous visitors. Password or single sign-on access to a status page is not available today.' },
  { q: 'What is outside its scope?', a: 'Vitalis is not an application performance monitoring, distributed tracing, log aggregation, general metrics, real-user monitoring or SNMP network management tool.' },
];

export default function VitalisPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="vitalis-heading">
        <div className="wrap split is-wide-right is-center">
          <div>
            <img className="product-logo" src="/brand/vitalis-logo.png" alt="Bien Vitalis" width={132} height={52} />
            <span className="kicker is-vitalis">Digital Service Monitoring &amp; Incident Management</span>
            <h1 id="vitalis-heading" className="h-page">
              Visibility into service health. Clarity during incidents.
            </h1>
            <p className="lede">
              Monitor websites, APIs and critical service endpoints, route actionable alerts to on-call
              teams and coordinate incident communications from one workspace.
            </p>
            <div className="actions">
              <Link className="btn btn-primary" href={contactHref({ product: 'vitalis', type: 'demo' })}>
                Request a demo
              </Link>
              <a className="btn btn-secondary" href="#overview">
                Explore product capabilities
              </a>
            </div>
          </div>
          <VitalisDemo />
        </div>
      </section>

      <nav className="section-tight ruled" aria-label="On this page">
        <div className="wrap link-row" style={{ marginTop: 0 }}>
          {SECTIONS.map(([id, label]) => (
            <a key={id} className="link" href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section className="section warm" id="overview" aria-labelledby="overview-heading">
        <div className="wrap">
          <SectionHead title="One workspace for the whole incident" id="overview-heading">
            Teams often run separate tools for checks, paging and status updates. Vitalis keeps them
            together so the facts follow the incident.
          </SectionHead>
          <div className="columns">
            <div>
              <h3 className="h-item">Detect</h3>
              <p>Scheduled checks from probes you choose, with re-checks before anyone is alerted.</p>
            </div>
            <div>
              <h3 className="h-item">Respond</h3>
              <p>On-call routing, escalation and a shared incident timeline.</p>
            </div>
            <div>
              <h3 className="h-item">Communicate</h3>
              <p>Status page updates and a written record for the review afterwards.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Product capabilities">
        <div className="wrap rows">
          {CAPABILITIES.map((c) => (
            <div key={c.id} id={c.id}>
              <h2 className="h-sub">{c.title}</h2>
              <div>
                <p>{c.intro}</p>
                <ul className="bullets is-vitalis">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section cool" id="integrations" aria-labelledby="integrations-heading">
        <div className="wrap">
          <SectionHead title="Technical integrations" id="integrations-heading">
            Confirm the integrations you depend on during evaluation. Several need provider or network
            configuration.
          </SectionHead>
          <div className="columns">
            <div>
              <h3 className="h-item">APIs and code</h3>
              <p>REST API described with OpenAPI, command-line tool, Terraform provider and signed webhooks.</p>
            </div>
            <div>
              <h3 className="h-item">Migration</h3>
              <p>Importers for on-call configuration from Opsgenie and Grafana OnCall.</p>
            </div>
            <div>
              <h3 className="h-item">Access and network</h3>
              <p>Workspace roles from viewer to administrator, private probes, a published probe address list and protections against server-side request forgery.</p>
            </div>
          </div>
          <div className="link-row">
            <Link className="link" href={contactHref({ product: 'vitalis', type: 'technical' })}>
              Request a technical evaluation
            </Link>
            <Link className="link" href="/platform/">
              Review the architecture
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-heading">
        <div className="wrap split is-wide-right">
          <SectionHead title="Frequently asked questions" id="faq-heading" />
          <Faq items={FAQS} />
        </div>
      </section>

      <CtaBand
        title="See Vitalis against your own services"
        text="Tell us which services matter most and how your on-call team works today."
        primary={['Request a demo', contactHref({ product: 'vitalis', type: 'demo' })]}
      />
    </>
  );
}
