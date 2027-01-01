'use client';
import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!products) return;
    function outside(event: PointerEvent) {
      if (!menu.current?.contains(event.target as Node)) setProducts(false);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [products]);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="mast"
      onKeyDown={(event) => {
        if (products && event.key === 'Escape') {
          setProducts(false);
          toggle.current?.focus();
        } else if (open && event.key === 'Escape') {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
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
          onClick={() => {setProducts(false); setOpen(!open);}}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <div id="items" onClick={e => { if ((e.target as Element).closest("a")) {setOpen(false); setProducts(false);} }}>
          <a href="/company/">Company</a>
          <div ref={menu} className="product-menu"
            onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setProducts(false); }}
            onKeyDown={e => {
              if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
              e.preventDefault();
              setProducts(true);
              const links = Array.from(e.currentTarget.querySelectorAll('a'));
              const index = links.indexOf(document.activeElement as HTMLAnchorElement);
              const next = e.key === 'ArrowDown' ? (index + 1) % links.length : index <= 0 ? links.length - 1 : index - 1;
              requestAnimationFrame(() => links[next].focus());
            }}>
            <button ref={toggle} type="button" aria-controls="product-links" aria-expanded={products}
              onClick={() => setProducts(!products)}>Products <span aria-hidden="true">⌄</span></button>
            <div id="product-links" hidden={!products}>
              <a href="/solutions/">Bien Elevate · Beta</a>
              <a href="/solutions/features/">Bien Elevate features</a>
              <a href="/vitalis/">Bien Vitalis · Beta</a>
            </div>
          </div>
          <a href="/pricing/" aria-current={path === '/pricing/' ? 'page' : undefined}>Pricing</a>
          <a href="/blog/" aria-current={path === '/blog/' ? 'page' : undefined}>Blog</a>
          <a className="btn" href="/beta-pilot/">
            Join the beta pilot
          </a>
        </div>
      </nav>
    </header>
  );
}
