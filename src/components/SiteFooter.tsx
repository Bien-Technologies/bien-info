import { industryLinks } from '@/data/useCases';
import { Theme } from './Theme';
import { directDraft } from '@/lib/enquiryDraft';
import { SITE } from '@/data/site';
import { siteCopy } from '@/data/siteCopy';
export function SiteFooter() {
  const words = siteCopy.footer;
  return (
    <footer className="foot">
      <nav className="footer-groups" aria-label={words.label}>
        <div>
          <h2>{words.products}</h2>
          <a href="/solutions/">{words.elevate}</a>
          <a href="/solutions/features/">{words.elevateFeatures}</a>
          <a href="/vitalis/">{words.vitalis}</a>
          <a href="/pricing/">{words.pricing}</a>
        </div>
        <div>
          <h2>{words.useCases}</h2>
          {industryLinks.map(({href,name}) => <a key={href} href={href}>{name}</a>)}
          <a href="/solutions/enterprise-teams/">{words.enterprise}</a>
          <a href="/use-cases/">{words.allUseCases}</a>
        </div>
        <div>
          <h2>{words.resources}</h2>
          <a href="/blog/">{words.blog}</a>
          <a href="/guides/ai-sales-roleplay/">{words.roleplayGuide}</a>
          <a href="/use-cases/it-operations/">{words.operations}</a>
          <a href="/guides/website-uptime-monitoring/">{words.monitoringGuide}</a>
          <a href="/guides/incident-response-drill/">{words.incidentGuide}</a>
          <a href="/compare/">{words.compare}</a>
        </div>
        <div>
          <h2>{words.company}</h2>
          <a href="/company/">{words.company}</a>
          <a href="/responsible-ai/">{words.security}</a>
          <a href="/beta-pilot/">{words.pilot}</a>
          <a href="/contact/">{words.contact}</a>
        </div>
      </nav>
      <div className="footer-bar">
        <div><a href="#top">{words.top}</a>
          <span>{SITE.city}</span></div>
        <div><a href={directDraft()}>{SITE.email}</a>
          <a href="/privacy/">{words.privacy}</a>
          <a href="/accessibility/">{words.accessibility}</a></div>
        <Theme />
      </div>
    </footer>
  );
}
