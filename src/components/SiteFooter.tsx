import { Theme } from './Theme';
import { directDraft } from '@/lib/enquiryDraft';
import { SITE } from '@/data/site';
export function SiteFooter() {
  return (
    <footer className="foot">
        <nav aria-label="Explore BIEN">
          <a href="/company/">Company</a>
          <a href="/solutions/">Bien Elevate (Beta)</a>
          <a href="/vitalis/">Bien Vitalis (Beta)</a>
          <a href="/responsible-ai/">Security and responsible AI</a>
          <a href="/pricing/">Pricing</a>
          <a href="/blog/">Blog</a>
          <a href="/beta-pilot/">Beta pilot</a>
          <a href="/contact/">Contact</a>
        </nav>
      <a href="#top">Bien Technologies ↑</a>
      <span>{SITE.city}</span>
      <a href={directDraft()}>{SITE.email}</a>
      <a href="/privacy/">Privacy</a>
      <a href="/accessibility/">Accessibility</a>
      <Theme />
    </footer>
  );
}
