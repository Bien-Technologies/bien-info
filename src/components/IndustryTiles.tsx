import { INDUSTRIES } from '@/data/solutions';
import { teams } from '@/data/useCases';

export function IndustryArt({slug}: {slug: string}) {
  return <img src={'/editorial/' + slug + '.svg'} alt="" width={640} height={360} />;
}

export function IndustryTiles({elevate = false}: {elevate?: boolean}) {
  return <section className="industry-strip">
    <div className="industry-heading">
      <h2>{elevate ? 'Practice for your industry and team' : 'Made for the way your industry works'}</h2>
      <a href="/use-cases/">See all use cases <span aria-hidden="true">→</span></a>
    </div>
    <div className="industry-tiles">
      {INDUSTRIES.map(({name, slug}) =>
        <a key={slug} href={'/solutions/' + slug + '/'}><IndustryArt slug={slug} />{name}</a>)}
    </div>
    {elevate && <nav aria-label="Practice by team">{teams.map(({name,href}) =>
      <a key={href} href={href}>{name}</a>)}</nav>}
  </section>;
}
