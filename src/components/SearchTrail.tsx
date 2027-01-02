import { SITE } from '@/data/site';
import { siteCopy } from '@/data/siteCopy';

export function SearchTrail({ parent, title, path }: {
  parent?: [string, string];
  title: string;
  path: string;
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [[siteCopy.discovery.home, '/'], ...(parent ? [parent] : []), [title, path]].map(([name, route], index) => ({
      '@type': 'ListItem', position: index + 1, name, item: SITE.domain + route,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, '\\u003c'),
  }} />;
}

export function CaseBreadcrumb({title, path}: {title:string; path:string}) {
  return <>
    <SearchTrail parent={[siteCopy.discovery.useCases, '/use-cases/']} title={title} path={path} />
    <nav className="case-trail" aria-label={siteCopy.discovery.breadcrumb}>
      <a href="/">{siteCopy.discovery.home}</a><span aria-hidden="true">/</span>
      <a href="/use-cases/">{siteCopy.discovery.useCases}</a><span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  </>;
}
