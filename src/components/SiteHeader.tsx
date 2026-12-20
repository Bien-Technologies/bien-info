'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { INDUSTRIES, FUNCTIONS } from '@/data/solutions';
import { elevateUrl } from '@/data/site';

type Menu = 'products' | 'solutions' | null;

const PRODUCT_LINKS = [
  { href: elevateUrl('home', 'nav'), title: 'Bien Elevate', sub: 'AI Conversation Practice & Coaching. Opens bienelevate.com.' },
  { href: '/vitalis/', title: 'Bien Vitalis', sub: 'Digital Service Monitoring & Incident Management' },
  { href: '/platform/', title: 'Shared Platform', sub: 'Architecture and engineering foundation' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<Menu>(null);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;

  useEffect(() => {
    setMenu(null);
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      if (menu) {
        navRef.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setMenu(null);
      }
      if (open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    function onPointer(e: MouseEvent) {
      if (!navRef.current?.contains(e.target as Node)) setMenu(null);
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [menu, open]);

  const current = (prefix: string) => (path.startsWith(prefix) ? ' is-current' : '');

  const solutionLinks = [
    { href: '/solutions/', title: 'All solutions', sub: 'Industries and business functions' },
    ...[...INDUSTRIES, ...FUNCTIONS].map((s) => ({ href: `/solutions/${s.slug}/`, title: s.name, sub: '' })),
  ];

  function dropdown(id: Exclude<Menu, null>, label: string, active: boolean, links: { href: string; title: string; sub: string }[]) {
    return (
      <div className="nav-item">
        <button
          type="button"
          className={`nav-link${active ? ' is-current' : ''}`}
          aria-expanded={menu === id}
          aria-controls={`menu-${id}`}
          onClick={() => setMenu(menu === id ? null : id)}
        >
          {label}
          <span aria-hidden="true">▾</span>
        </button>
        <ul className="nav-menu" id={`menu-${id}`} hidden={menu !== id}>
          {links.map((l) => (
            <li key={l.title}>
              <Link href={l.href} onClick={() => setMenu(null)}>
                <strong>{l.title}</strong>
                {l.sub && <span>{l.sub}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link className="nav-brand" href="/" aria-label="Bien Technologies home">
          <img src="/brand/bien-logo-vivid.svg" alt="Bien Technologies" width={76} height={40} />
        </Link>

        <nav className="nav-links" aria-label="Main" ref={navRef}>
          {dropdown('products', 'Products', Boolean(current('/vitalis/') || current('/platform/')), PRODUCT_LINKS)}
          {dropdown('solutions', 'Solutions', Boolean(current('/solutions/')), solutionLinks)}
          <Link className={`nav-link${current('/responsible-ai/')}`} href="/responsible-ai/">
            Responsible AI
          </Link>
          <Link className={`nav-link${current('/blog/')}`} href="/blog/">
            Resources
          </Link>
          <Link className={`nav-link${current('/company/')}`} href="/company/">
            About Bien Technologies
          </Link>
        </nav>

        <div className="nav-end">
          <Link className="btn btn-primary nav-cta" href="/contact/">
            Contact our team
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile" hidden={!open}>
        <div className="wrap" onClick={(e) => (e.target as Element).closest('a') && setOpen(false)}>
          <h2>Products</h2>
          {PRODUCT_LINKS.map((l) => (
            <Link key={l.title} href={l.href}>
              {l.title}
            </Link>
          ))}
          <h2>Solutions</h2>
          {solutionLinks.map((l) => (
            <Link key={l.title} href={l.href}>
              {l.title}
            </Link>
          ))}
          <h2>Company</h2>
          <Link href="/company/">About Bien Technologies</Link>
          <Link href="/responsible-ai/">Responsible AI</Link>
          <Link href="/blog/">Resources</Link>
          <Link className="btn btn-primary" href="/contact/">
            Contact our team
          </Link>
        </div>
      </nav>
    </header>
  );
}
