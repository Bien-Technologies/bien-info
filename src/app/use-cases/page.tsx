import { OG } from '@/data/site';
import { problems } from '@/data/problems';
import { SearchTrail } from '@/components/SearchTrail';
import { Closing } from '@/components/Editorial';
import { IndustryArt } from '@/components/IndustryTiles';
import { INDUSTRIES } from '@/data/solutions';
import { operations, teams } from '@/data/useCases';

const title = 'AI roleplay and monitoring use cases';
const description = 'Explore AI practice for sales, support, banking, insurance, automotive, education and aviation teams, and guides for IT operations.';
export const metadata = {
  title, description, alternates: { canonical: '/use-cases/' },
  openGraph: { ...OG, title, description, type: 'website', siteName: 'Bien Technologies', url: '/use-cases/', images: ['/og/bien-enterprise.png'] },
};

export default function UseCases() {
  return <>
    <SearchTrail title="Use cases" path="/use-cases/" />
    <div className="case-hub">
      <section>
        <h1 className="h-page">What problem do you need to solve?</h1>
        <p>Explore practice conversations by industry or team, and practical guides for running reliable services.</p>
        <h2>By industry</h2>
        <div className="case-cards">
          {INDUSTRIES.map(({slug, name}) => <article key={slug}>
            <IndustryArt slug={slug} />
            <h3>{name}</h3>
            <p>{problems[slug].headline}</p>
            <a href={'/solutions/' + slug + '/'} aria-label={'See how teams use it in ' + name}>See how teams use it</a>
            <a href={'/roleplays/' + slug + '/'} aria-label={'See a practice example for ' + name}>See a practice example</a>
          </article>)}
        </div>
      </section>
      <div className="wash"><section id="teams">
        <h2>By team</h2>
        <div className="case-cards">{teams.map(({name,href}) =>
          <a key={href} href={href}><h3>{name}</h3><p>{problems[href.split('/')[2]].headline}</p></a>)}</div>
      </section></div>
      <section id="it-operations">
        <h2>For IT and operations</h2>
        <div className="case-cards">{operations.map(({name,href,text}) =>
          <a key={href} href={href}><h3>{name}</h3><p>{text}</p></a>)}</div>
      </section>
    </div>
    <Closing title="Don’t see your industry? Bring us a conversation your team wants to practise." href="/contact/?product=elevate&type=demo" />
  </>;
}
