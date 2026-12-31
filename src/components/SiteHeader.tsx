'use client';
import { useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
export function SiteHeader() {
  const home = usePathname() === '/';
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="mast"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <nav aria-label="Main navigation" className={open ? 'mast-nav open' : 'mast-nav'}>
        <a href="/">
          <img className="brand" src="/brand/bien-logo-vivid.svg" alt="Bien Technologies" />
        </a>
        <button
          id="menu"
          type="button"
          ref={trigger}
          aria-expanded={open}
          aria-controls="items"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <div id="items" onClick={() => setOpen(false)}>
          <a href={home ? '#about' : '/company/'}>Company</a>
          <a href="/#products">Products</a>
          <a href="/blog/">Insights</a>
          <a className="btn" href="/contact/?type=demo">
            Book a demo
          </a>
        </div>
      </nav>
    </header>
  );
}
