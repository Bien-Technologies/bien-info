import { INDUSTRIES } from '@/data/solutions';
import { teams } from '@/data/useCases';
import { siteCopy } from '@/data/siteCopy';

export function IndustryArt({slug}: {slug: string}) {
  return <img src={'/editorial/' + slug + '.svg'} alt="" width={640} height={360} />;
}

export function IndustryTiles({elevate = false}: {elevate?: boolean}) {
  return <section className="industry-strip">
    <div className="industry-heading">
      <h2>{elevate ? siteCopy.discovery.industryPractice : siteCopy.discovery.industryGeneral}</h2>
      <a href="/use-cases/">{siteCopy.discovery.allUseCases} <span aria-hidden="true">→</span></a>
    </div>
    <div className="industry-tiles">
      {INDUSTRIES.map(({name, slug}) =>
        <a key={slug} href={'/solutions/' + slug + '/'}><IndustryArt slug={slug} />{name}</a>)}
    </div>
    {elevate && <nav aria-label={siteCopy.discovery.practiceByTeam}>{teams.map(({name,href}) =>
      <a key={href} href={href}>{name}</a>)}</nav>}
  </section>;
}
