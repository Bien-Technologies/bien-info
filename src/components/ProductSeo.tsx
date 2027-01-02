import { SITE } from '@/data/site';
import { siteCopy } from '@/data/siteCopy';

import { PRODUCTS, LABELS } from '@/data/siteProductSeo';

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
    <h2>{siteCopy.discovery.compare}</h2>
    <div className="copy">{p.compare.map(slug => <a key={slug} href={'/compare/' + slug + '/'}>{LABELS[slug]} →</a>)}</div>
  </section>;
}
