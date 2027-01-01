import { notFound } from 'next/navigation';
import { getSolution } from '@/data/solutions';
import { scenarioPath, industries, teamCases } from '@/data/workshops';
import { Closing } from '@/components/Editorial';
import { PracticeChoice } from '@/components/PracticeChoice';
import { CaseBreadcrumb } from '@/components/SearchTrail';

import { CaseArticle, caseMetadata, PracticeCase } from '@/components/PracticeCase';

const descriptions: Record<string,string> = {
  bfsi: 'Practise banking conversations with fictional customers. Explore sample replies for fees, lending, collections, scams, complaints and investment risk.',
  insurance: 'Practise claims and renewal conversations with fictional policyholders. Find example replies for document checks, exclusions and premium changes.',
  automobile: 'Help sales and service advisers compare cars and respond to trade-in offers, repair estimates and price objections with sample replies.',
  education: 'Prepare students for graduate job interviews with project questions and examples. Practise responding to reviewers and parents in admissions meetings.',
  aviation: 'Give airline teams example replies for flight delays, missed connections and baggage complaints. Practise updates and handovers with a duty manager.',
  'sales-discovery': 'Help sales teams practise a price discussion with a buyer. Try a response, explore approval limits and review what the buyer needs.',
  'customer-support': 'Help support teams practise a repeat complaint with a customer who still needs an invoice. Explore sample responses and agree a follow-up.',
  onboarding: 'Help new employees handle requests they cannot approve. Practise explaining who decides, how to request a review and when to follow up.',
  'manager-feedback': 'Help people managers practise a disputed performance review. Check evidence with an employee and agree how to record changing deadlines.',
};

export const dynamicParams = false;
export function generateStaticParams() {
  return [...teamCases.map(t => t.slug), ...Object.keys(industries)].map(slug => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };

function workshop(slug: string) {
  const team = teamCases.find(item => item.slug === slug);
  const industry = industries[slug];
  const content = team || industry;
  const parent = getSolution(team ? 'enterprise-teams' : slug);
  if (!parent || !content) notFound();
  return { team, industry, parent, content, path: '/roleplays/' + slug + '/' };
}

export async function generateMetadata({params}: Props) {
  const { content, parent, path } = workshop((await params).slug);
  return caseMetadata(parent.slug, path === '/roleplays/aviation/' ? 'Airline service roleplay for flight disruptions' : content.title, descriptions[(await params).slug], path);
}

export default async function Workshop({params}: Props) {
  const {slug} = await params;
  const {team, industry, parent, content, path} = workshop(slug);
  const back = '/solutions/' + parent.slug + '/';
  const related = <section className="link-row" aria-label="More roleplays">
    <a href={back}>{parent.name} →</a>
    {teamCases.map((item, i) => item !== team &&
      <a key={item.slug} href={scenarioPath('enterprise-teams', i)}>
        {getSolution('enterprise-teams')!.scenarios[i].title} →
      </a>)}
    <a href="/solutions/">Bien Elevate →</a>
    <CaseArticle slug={slug} />
  </section>;

  if (team) return <>
    <CaseBreadcrumb path={path} title={content.title} />
    <PracticeCase slug={slug} topic={team.title} example={<>
      <div>
        <h2>Example conversation</h2>
        <p>{team.brief}</p>
        <p><b>{team.role}</b> {team.heading}</p>
      </div>
      <div className="case-dialogue">
        <p><b>You</b>“{team.answer}”</p>
        <p><b>{team.role}</b>“{team.turn}”</p>
        <p><b>You</b>“{team.close}”</p>
      </div>
    </>}>
      <PracticeChoice options={team.options} feedback={team.feedback} />
      <div className="wash">
        <section className="case-two">
          <div>
            <h2>Review the conversation</h2>
            <p>{team.review}</p>
            <h3>Try a different constraint</h3><p>{team.retry}</p>
            {slug === 'sales-discovery' && <a className="link" href="/guides/ai-sales-roleplay/#scorecard">Score two attempts →</a>}
          </div>
          <figure className={'turn-map ' + team.slug}>
            <figcaption>{team.role}</figcaption>
            <blockquote>{team.heading}</blockquote>
            <ol>{team.visual.map((step, index) => (
              <li key={step} className={index === team.focus ? 'decision' : ''}>{step}</li>
            ))}</ol>
          </figure>
        </section>
      </div>
      {related}
    </PracticeCase>
  </>;

  return <>
    <CaseBreadcrumb path={path} title={content.title} />
    <div className="rose">
      <section className="workshop-lead">
        <div>
          <a className="link" href={back}>← {parent.name}</a> <small className="beta-label">Elevate Beta</small>
          <h1>{content.title}</h1>
          <p>{content.brief}</p>
        </div>
        <img src={'/editorial/' + parent.slug + '.svg'} alt="" width="640" height="360" />
      </section>
    </div>
    <section className="link-row" aria-label="Jump to an exercise">
      {industry.rounds.map(([id], i) => <a key={id} href={'#'+id}>{parent.scenarios[i].title}</a>)}
    </section>
    {industry.rounds.map(([id, line, reply, variation], i) => (
      <div key={id} className={i % 2 ? '' : 'wash'}>
        <section id={id} className="editorial exercise">
          <div><span className="kicker">Exercise {i+1}</span><h2>{parent.scenarios[i].title}</h2>
            <p>{parent.scenarios[i].detail}</p></div>
          <div className="copy">
            <h3>{industry.speakers?.[id] ?? industry.role}</h3><p>“{line}”</p>
            <h3>Example reply</h3><p>“{reply}”</p>
            <h3>Second round</h3><p>{variation}</p>
          </div>
        </section>
      </div>
    ))}
    {related}
    <Closing title="See how to create a practice session for your team." href={'/contact/?product=elevate&type=demo&industry=' + parent.slug} />
  </>;
}
