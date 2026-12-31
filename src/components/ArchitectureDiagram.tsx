'use client';

import React, { useState } from 'react';

const NODES = {
  elevate: {
    title: 'Bien Elevate',
    sub: 'Practice and coaching application',
    links: ['libraries', 'identity', 'workspace', 'elevateData', 'interfaces'],
    detail: 'Spring Boot application with its own database. It embeds the shared libraries, including identity, and calls the AI providers configured for a workspace.',
  },
  vitalis: {
    title: 'Bien Vitalis',
    sub: 'Monitoring and incident application',
    links: ['libraries', 'identity', 'workspace', 'vitalisData', 'interfaces'],
    detail: 'Spring Boot services with probe workers that run checks. It embeds the shared libraries and keeps its data separately from Elevate.',
  },
  libraries: {
    title: 'Shared libraries',
    sub: 'Tenancy, roles, audit, notifications',
    links: ['elevate', 'vitalis'],
    detail: 'Common capabilities are compiled into each product. They are libraries, so the products do not depend on one central Bien service to run.',
  },
  identity: {
    title: 'Identity and access',
    sub: 'Sign-in, SSO, roles',
    links: ['elevate', 'vitalis'],
    detail: 'Each product uses the shared identity library and issues its own signed tokens. SAML and OIDC single sign-on is configured per workspace. There is no single login across Bien products.',
  },
  workspace: {
    title: 'Workspace boundary',
    sub: 'Row-level security',
    links: ['elevate', 'vitalis', 'elevateData', 'vitalisData'],
    detail: 'Workspace records carry a workspace identifier and PostgreSQL row-level security enforces it on workspace-scoped tables. This is logical separation, not a database per customer.',
  },
  interfaces: {
    title: 'Integration interfaces',
    sub: 'Differ by product',
    links: ['elevate', 'vitalis'],
    detail: 'Elevate: SAML, OIDC, SCIM, SFTP user sync, xAPI and MCP. Vitalis: REST API, signed webhooks, CLI, Terraform, MCP and on-call importers.',
  },
  elevateData: {
    title: 'Elevate data store',
    sub: 'PostgreSQL and file storage',
    links: ['elevate', 'workspace'],
    detail: 'Scenarios, sessions, transcripts, recordings and feedback. Transcripts and recordings are encrypted by the application and follow workspace retention settings.',
  },
  vitalisData: {
    title: 'Vitalis data store',
    sub: 'PostgreSQL',
    links: ['vitalis', 'workspace'],
    detail: 'Monitors, check results, on-call schedules, incidents and status page content, with retention and erasure tooling.',
  },
} as const;

type Id = keyof typeof NODES;

const ROWS: Id[][] = [
  ['elevate', 'vitalis'],
  ['libraries', 'identity'],
  ['workspace', 'interfaces'],
  ['elevateData', 'vitalisData'],
];

export function ArchitectureDiagram() {
  const [active, setActive] = useState<Id | null>(null);
  const linked: readonly string[] = active ? [active, ...NODES[active].links] : [];

  return (
    <div>
      <div className={`arch${active ? ' has-focus' : ''}`}>
        {ROWS.map((row) => (
          <div className="arch-row" key={row[0]}>
            {row.map((id) => (
              <button
                key={id}
                type="button"
                className={`arch-node${linked.includes(id) ? ' is-linked' : ''}`}
                aria-pressed={active === id}
                aria-controls="arch-detail"
                onClick={() => setActive(active === id ? null : id)}
              >
                <strong>{NODES[id].title}</strong>
                <span>{NODES[id].sub}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
      <p className="arch-detail" id="arch-detail" aria-live="polite">
        {active ? NODES[active].detail : 'Select a block to see what it does and what it connects to.'}
      </p>
    </div>
  );
}
