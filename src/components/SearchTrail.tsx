import { SITE } from '@/data/site';

export function SearchTrail({ parent, title, path }: {
  parent?: [string, string];
  title: string;
  path: string;
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...(parent ? [parent] : []), [title, path]].map(([name, route], index) => ({
      '@type': 'ListItem', position: index + 1, name, item: SITE.domain + route,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, '\\u003c'),
  }} />;
}

export function CaseBreadcrumb({title, path}: {title:string; path:string}) {
  return <>
    <SearchTrail parent={['Use cases', '/use-cases/']} title={title} path={path} />
    <nav className="case-trail" aria-label="Breadcrumb">
      <a href="/">Home</a><span aria-hidden="true">/</span>
      <a href="/use-cases/">Use cases</a><span aria-hidden="true">/</span>
      <span aria-current="page">{title}</span>
    </nav>
  </>;
}
