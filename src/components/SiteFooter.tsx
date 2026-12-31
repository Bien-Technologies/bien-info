'use client';
import { directDraft } from '@/lib/enquiryDraft';
import { usePathname } from 'next/navigation';
import { SITE } from '@/data/site';
export function SiteFooter() {
  const home = usePathname() === '/';
  return (
    <footer className="foot">
      {!home && (
        <nav aria-label="Explore BIEN">
          <a href="/company/">Company</a>
          <a href="/solutions/">Solutions</a>
          <a href="/vitalis/">Bien Vitalis</a>
          <a href="/responsible-ai/">Security and responsible AI</a>
          <a href="/blog/">Blog</a>
          <a href="/contact/">Contact</a>
        </nav>
      )}
      <a href="#top">Bien Technologies ↑</a>
      <span>{SITE.city}</span>
      <a href={directDraft()}>{SITE.email}</a>
      <a href="/privacy/">Privacy</a>
      <a href="/accessibility/">Accessibility</a>
    </footer>
  );
}
