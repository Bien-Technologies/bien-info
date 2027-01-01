import { Closing, Intro } from '@/components/Editorial';
import { checked, comparisons } from '@/data/compare';
import { SITE, OG, elevateUrl, vitalisSignUpUrl } from '@/data/site';
import { notFound } from 'next/navigation';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => comparisons.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const slug = (await params).slug;
  const page = comparisons.find(c => c.slug === slug);
  if (!page) return {};
  const { title, description, keywords } = page;
  const url = '/compare/' + slug + '/';
  return {
    title: { absolute: title }, description, keywords, alternates: { canonical: url },
    openGraph: { ...OG, title, description, url, images: ['/og/bien-enterprise.png'] },
  };
}

export default async function ComparisonPage({ params }: Props) {
  const slug = (await params).slug;
  const page = comparisons.find(c => c.slug === slug);
  if (!page) notFound();
  const ours = page.product === 'elevate' ? 'Bien Elevate' : 'Bien Vitalis';
  const href = page.product === 'elevate' ? '/solutions/' : '/vitalis/';
  const crumbs = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ['Comparisons', '/compare/'], [page.name + ' alternative', '/compare/' + slug + '/']]
      .map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.domain + path })),
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    <Intro beta label="Comparison" title={page.name + ' alternative: ' + ours}>{page.intro}</Intro>
    <section className="editorial">
      <h2>Side by side</h2>
      <div className="copy">
        {page.rows.map(([topic, them, us]) => <div key={topic}>
          <h3>{topic}</h3>
          <p><strong>{page.name}:</strong> {them}</p>
          <p><strong>{ours}:</strong> {us}</p>
        </div>)}
      </div>
    </section>
    <div className="wash"><section className="editorial">
      <h2>Choose {page.name} if</h2>
      <ul>{page.theirs.map(x => <li key={x}>{x}</li>)}</ul>
    </section></div>
    <section className="editorial">
      <h2>Choose {ours} if</h2>
      <div className="copy">
        <ul>{page.ours.map(x => <li key={x}>{x}</li>)}</ul>
        <a href={href}>Explore {ours} →</a>
        <a href="/pricing/">See plans and pricing →</a>
      </div>
    </section>
    <section className="editorial">
      <h2>Sources</h2>
      <div className="copy">
        <p>We have not tested {page.name}; these statements come from its official pages. Checked on {checked}. Plans change, so please confirm current details on the official pages.</p>
        <ul>{page.sources.map(([name, url]) => <li key={url}><a href={url} rel="nofollow noopener" target="_blank">{name}</a></li>)}</ul>
        <p>{page.name} is a trademark of its owner. Bien Technologies is not affiliated with or endorsed by {page.name}.</p>
        <a href="/compare/">All comparisons →</a>
      </div>
    </section>
    <Closing title="See it with your own team" href={'/contact/?product=' + page.product + '&type=demo'}
      signup={page.product === 'elevate' ? elevateUrl('try', 'compare') : vitalisSignUpUrl('compare')} />
  </>;
}
