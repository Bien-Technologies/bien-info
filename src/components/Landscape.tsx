import { OG, elevateUrl, vitalisSignUpUrl } from '@/data/site';
import { Closing, Intro } from '@/components/Editorial';
import { checked } from '@/data/compare';
import { landscapes, type Tool } from '@/data/landscape';

type Id = keyof typeof landscapes;

export function landscapeMetadata(id: Id) {
  const { title, description, keywords } = landscapes[id];
  const url = '/compare/' + id + '/';
  return {
    title: { absolute: title }, description, keywords, alternates: { canonical: url },
    openGraph: { ...OG, title, description, url, images: ['/og/bien-enterprise.png'] },
  };
}

function Tools({ heading, tools }: { heading: string; tools: Tool[] }) {
  return <section className="editorial">
    <h2>{heading}</h2>
    <div className="copy">
      {tools.map(([name, url, what, free, price]) => <div key={name}>
        <h3><a href={url} rel="nofollow noopener" target="_blank">{name}</a></h3>
        <p>{what}.</p>
        <p><strong>Free:</strong> {free}. <strong>Paid:</strong> {price}.</p>
      </div>)}
    </div>
  </section>;
}

export function Landscape({ id }: { id: Id }) {
  const page = landscapes[id];
  const elevate = page.href.startsWith('/solutions');
  return <>
    <Intro beta label="Comparisons" title={page.heading}>
      A starting list, not a ranking. We have not tested these products: each name links to the official page we read.
    </Intro>
    <Tools heading="Tools from India" tools={page.india} />
    <div className="wash"><Tools heading="International tools" tools={page.world} /></div>
    <section className="editorial">
      <h2>Where {page.ours} fits</h2>
      <div className="copy">
        <p>{elevate
          ? 'Bien Elevate suits teams whose managers review practice and assign what comes next. It is free to start, with paid plans from ₹699 or $7.99 a month.'
          : 'Bien Vitalis suits teams that want a clear path from a failed check to the person who responds. It is free for one person and 3 monitors, with paid plans from ₹499 or $5.99 a month.'}</p>
        <p>Checked on {checked}. Plans change, so please confirm current details on the official pages.</p>
        <p>Product names are trademarks of their owners. Bien Technologies is not affiliated with or endorsed by them.</p>
        <a href={page.href}>Explore {page.ours} →</a>
        <a href="/pricing/">See plans and pricing →</a>
        <a href="/compare/">All comparisons →</a>
      </div>
    </section>
    <Closing title="See it with your own team" href={'/contact/?product=' + (elevate ? 'elevate' : 'vitalis') + '&type=demo'}
      signup={elevate ? elevateUrl('try', 'tool-list') : vitalisSignUpUrl('tool-list')} />
  </>;
}
