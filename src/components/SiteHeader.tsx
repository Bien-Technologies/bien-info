'use client';
import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import type { Destination } from '@/data/useCases';

export function SiteHeader({groups}: {groups: {title: string; links: Destination[]}[]}) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const usingPointer = useRef(false);
  const nav = useRef<HTMLElement>(null);
  const current = (href: string) => path.replace(/\/$/, '') === href.replace(/\/$/, '') ? 'page' : undefined;
  useEffect(() => {
    function outside(event: MouseEvent) {
      if (!nav.current?.contains(event.target as Node)) {
        setOpen(false);
        setActive(null);
      }
    }
    document.addEventListener('click', outside);
    return () => document.removeEventListener('click', outside);
  }, []);
  function disclosure(id: string, label: string, children: React.ReactNode) {
    const expanded = active === id;
    return <div className={'product-menu ' + id + '-menu'}
      onBlur={e => {
        // Pointer focus moves before click. Collapsing here would shift the next target.
        if (!usingPointer.current && expanded && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setActive(null);
      }}
      onKeyDown={e => {
        if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
        e.preventDefault();
        setActive(id);
        const links = Array.from(e.currentTarget.querySelectorAll('a'));
        const i = links.indexOf(document.activeElement as HTMLAnchorElement);
        const next = e.key === 'ArrowDown' ? (i + 1) % links.length : i <= 0 ? links.length - 1 : i - 1;
        requestAnimationFrame(() => links[next].focus());
      }}>
      <button type="button" aria-controls={id + '-links'} aria-expanded={expanded}
        onClick={() => setActive(expanded ? null : id)}>{label} <span aria-hidden="true">⌄</span></button>
      <div id={id + '-links'} hidden={!expanded}>{children}</div>
    </div>;
  }
  return (
    <header className="mast" ref={nav}
      onPointerDownCapture={() => { usingPointer.current = true; }}
      onKeyDownCapture={() => { usingPointer.current = false; }}
      onKeyDown={event => {
        if (event.key !== 'Escape') return;
        if (active) {
          nav.current?.querySelector<HTMLButtonElement>('button[aria-controls="' + active + '-links"]')?.focus();
          setActive(null);
        } else if (open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}>
      <nav aria-label="Main navigation" className={open ? 'mast-nav open' : 'mast-nav'}>
        <a href="/">
          <span className="brand-pair" role="img" aria-label="Bien Technologies"><img className="brand" src="/brand/bien-logo-vivid.svg" alt="" /><img className="brand" src="/brand/bien-logo-dark.svg" alt="" /></span>
        </a>
        <button
          id="menu"
          type="button"
          ref={trigger}
          aria-expanded={open}
          aria-controls="items"
          onClick={() => {setActive(null); setOpen(!open);}}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <div id="items" onClick={e => { if ((e.target as Element).closest("a")) {setOpen(false); setActive(null);} }}>
          <a href="/company/" aria-current={current('/company/')}>Company</a>
          {disclosure('product', 'Products', <>
            <a href="/solutions/" aria-current={current('/solutions/')}>Bien Elevate · Beta</a>
            <a href="/solutions/features/" aria-current={current('/solutions/features/')}>Bien Elevate features</a>
            <a href="/vitalis/" aria-current={current('/vitalis/')}>Bien Vitalis · Beta</a>
          </>)}
          {disclosure('use-case', 'Use cases', <>
            {groups.map(({title, links}) => <div key={title} role="group" aria-label={title}>
              <strong>{title}</strong>
              {links.map(({href,name}) => <a key={href} href={href} aria-current={current(href)}>{name}</a>)}
            </div>)}
            <a href="/use-cases/" aria-current={current('/use-cases/')}>See all use cases <span aria-hidden="true">→</span></a>
          </>)}
          <a href="/pricing/" aria-current={current('/pricing/')}>Pricing</a>
          <a href="/blog/" aria-current={current('/blog/')}>Blog</a>
          <a href="/beta-pilot/" aria-current={current('/beta-pilot/')}>Beta pilot</a>
          <a className="btn" href="/pricing/">
            Start free
          </a>
        </div>
      </nav>
    </header>
  );
}
