import { SITE } from '@/data/site';
import { trialSummary, vitalisFree } from '@/data/trials';

const PRODUCTS = {
  elevate: {
    name: 'Bien Elevate', category: 'BusinessApplication', url: 'https://bienelevate.com/',
    description: 'AI conversation practice and coaching for enterprise teams. ' + trialSummary,
    compare: ['yoodli-alternative', 'second-nature-alternative', 'ai-roleplay-tools'],
  },
  vitalis: {
    name: 'Bien Vitalis', category: 'DeveloperApplication', url: 'https://www.bienvitalis.com/',
    description: 'Uptime monitoring, on-call alerts, incident management and public status updates. Status pages and on-call are on paid plans. ' + vitalisFree,
    compare: ['uptimerobot-alternative', 'better-stack-alternative', 'uptime-monitoring-tools'],
  },
};

const LABELS: Record<string, string> = {
  'yoodli-alternative': 'Bien Elevate and Yoodli',
  'second-nature-alternative': 'Bien Elevate and Second Nature',
  'ai-roleplay-tools': 'AI roleplay tools in India and worldwide',
  'uptimerobot-alternative': 'Bien Vitalis and UptimeRobot',
  'better-stack-alternative': 'Bien Vitalis and Better Stack',
  'uptime-monitoring-tools': 'Uptime monitoring tools in India and worldwide',
};

/** Structured data for the one product a page is about, and the way to its comparisons. */
export function ProductSeo({ id }: { id: keyof typeof PRODUCTS }) {
  const p = PRODUCTS[id];
  const data = {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: p.name,
    applicationCategory: p.category, operatingSystem: 'Web', url: p.url, description: p.description,
    publisher: { '@id': `${SITE.domain}/#organization` },
  };
  return <section className="editorial">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    <h2>Compare your options</h2>
    <div className="copy">{p.compare.map(slug => <a key={slug} href={'/compare/' + slug + '/'}>{LABELS[slug]} →</a>)}</div>
  </section>;
}
