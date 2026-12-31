'use client';
import { usePathname } from 'next/navigation';
import { SITE } from '@/data/site';
export function SiteFooter() {
  const home = usePathname() === '/';
  return (
    <footer className="foot">
      {!home && (
        <nav aria-label="Explore BIEN">
          <a href="/company/">Company</a>
          <a href="/solutions/">Elevate use cases</a>
          <a href="/vitalis/">Bien Vitalis</a>
          <a href="/responsible-ai/">Security and responsible AI</a>
          <a href="/blog/">Insights</a>
          <a href="/contact/">Contact</a>
        </nav>
      )}
      <a href="#top">Bien Technologies ↑</a>
      <span>{SITE.city}</span>
      <a href={'mailto:' + SITE.email}>{SITE.email}</a>
      <a href="/privacy/">Privacy</a>
      <a href="/accessibility/">Accessibility</a>
    </footer>
  );
}
