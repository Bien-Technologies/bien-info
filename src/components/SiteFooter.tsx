import React from 'react';
import Link from 'next/link';
import { SITE, elevateUrl } from '@/data/site';
import { INDUSTRIES, FUNCTIONS } from '@/data/solutions';

export function SiteFooter() {
  const groups: { title: string; links: [string, string][] }[] = [
    {
      title: 'Products',
      links: [
        ['Bien Elevate', elevateUrl('home', 'footer')],
        ['Bien Vitalis', '/vitalis/'],
        ['Shared Platform', '/platform/'],
      ],
    },
    {
      title: 'Solutions',
      links: [
        ['All solutions', '/solutions/'],
        ...[...INDUSTRIES, ...FUNCTIONS].map((s): [string, string] => [s.name, `/solutions/${s.slug}/`]),
      ],
    },
    {
      title: 'Company and resources',
      links: [
        ['About Bien Technologies', '/company/'],
        ['Responsible AI', '/responsible-ai/'],
        ['Blog', '/blog/'],
        ['Contact our team', '/contact/'],
      ],
    },
    {
      title: 'Legal',
      links: [
        ['Privacy', '/privacy/'],
        ['Accessibility', '/accessibility/'],
      ],
    },
  ];

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/brand/bien-logo-dark.svg" alt="Bien Technologies" width={84} height={44} />
            <p>Enterprise AI software for people and operations.</p>
            <address>
              {SITE.addressFull}
              <br />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <br />
              <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
            </address>
          </div>
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-base">© 2026 {SITE.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
