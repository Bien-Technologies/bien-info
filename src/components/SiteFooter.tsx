import { industryLinks } from '@/data/useCases';
import { Theme } from './Theme';
import { directDraft } from '@/lib/enquiryDraft';
import { SITE } from '@/data/site';
export function SiteFooter() {
  return (
    <footer className="foot">
      <nav className="footer-groups" aria-label="Explore BIEN">
        <div>
          <h2>Products</h2>
          <a href="/solutions/">Bien Elevate</a>
          <a href="/solutions/features/">Elevate features</a>
          <a href="/vitalis/">Bien Vitalis</a>
          <a href="/pricing/">Pricing</a>
        </div>
        <div>
          <h2>Use cases</h2>
          {industryLinks.map(({href,name}) => <a key={href} href={href}>{name}</a>)}
          <a href="/solutions/enterprise-teams/">Enterprise teams</a>
          <a href="/use-cases/">All use cases</a>
        </div>
        <div>
          <h2>Resources</h2>
          <a href="/blog/">Blog</a>
          <a href="/guides/ai-sales-roleplay/">AI sales roleplay guide</a>
          <a href="/use-cases/it-operations/">IT and operations</a>
          <a href="/guides/website-uptime-monitoring/">Website monitoring guide</a>
          <a href="/guides/incident-response-drill/">Incident response drill</a>
          <a href="/compare/">Compare tools</a>
        </div>
        <div>
          <h2>Company</h2>
          <a href="/company/">Company</a>
          <a href="/responsible-ai/">Security and responsible AI</a>
          <a href="/beta-pilot/">Beta pilot</a>
          <a href="/contact/">Contact</a>
        </div>
      </nav>
      <div className="footer-bar">
        <div><a href="#top">Bien Technologies ↑</a>
          <span>{SITE.city}</span></div>
        <div><a href={directDraft()}>{SITE.email}</a>
          <a href="/privacy/">Privacy</a>
          <a href="/accessibility/">Accessibility</a></div>
        <Theme />
      </div>
    </footer>
  );
}
