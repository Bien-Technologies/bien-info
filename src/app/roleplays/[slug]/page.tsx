import { notFound } from 'next/navigation';
import { getSolution } from '@/data/solutions';
import { scenarioPath, industries, teamCases } from '@/data/workshops';
import { Closing } from '@/components/Editorial';
import { PracticeChoice } from '@/components/PracticeChoice';
import { CaseBreadcrumb } from '@/components/SearchTrail';

const reading: Record<string, [string,string]> = {
  bfsi: ['collections-call-first-thirty-seconds', 'The opening of a collections call'],
  insurance: ['roleplay-practice-that-feels-real', 'Realistic roleplay practice'],
  automobile: ['roleplay-practice-that-feels-real', 'Realistic roleplay practice'],
  education: ['roleplay-practice-that-feels-real', 'Realistic roleplay practice'],
  aviation: ['new-hire-first-difficult-customer', 'Handling a difficult customer conversation'],
  'sales-discovery': ['roleplay-practice-that-feels-real', 'Realistic roleplay practice'],
  'customer-support': ['new-hire-first-difficult-customer', 'Handling a difficult customer conversation'],
  onboarding: ['new-hire-first-difficult-customer', 'A new hire’s first difficult customer'],
  'manager-feedback': ['feedback-conversation-managers-postpone', 'The feedback conversation managers postpone'],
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
  const images = ['/editorial/' + parent.slug + '.png'];
  const title = content.title;
  const description = content.brief.replace('Your goal is to uncover', 'Find out').replace('the relevant term', 'the term').replace('a fictional departure board', 'a sample departure board');
  return { title, description, alternates: {canonical: path},
    openGraph: {title, description, url: path, images}, twitter: {card: 'summary_large_image', title, description, images} };
}

export default async function Workshop({params}: Props) {
  const {team, industry, parent, content, path} = workshop((await params).slug);
  const article = reading[team?.slug ?? parent.slug];
  const back = '/solutions/' + parent.slug + '/';
  return (
    <>
      <CaseBreadcrumb path={path} title={content.title} />
      <div className="rose">
        <section className="workshop-lead">
          <div>
            <a className="link" href={back}>← {parent.name}</a> <small className="beta-label">Elevate Beta</small>
            <h1>{content.title}</h1>
            <p>{content.brief}</p>
          </div>
          {team ? (
            <figure className={'turn-map ' + team.slug}>
              <figcaption>{team.role}</figcaption>
              <blockquote>{team.heading}</blockquote>
              <ol>{team.visual.map((step, index) => (
                <li key={step} className={index === team.focus ? 'decision' : ''}>{step}</li>
              ))}</ol>
            </figure>
          ) : (
            <img src={'/editorial/' + parent.slug + '.svg'} alt="" width="640" height="360" />
          )}
        </section>
      </div>
      {team ? (
        <>
          <PracticeChoice options={team.options} feedback={team.feedback} />
          <div className="wash">
            <section className="editorial">
              <h2>One way to continue</h2>
              <div className="case-dialogue">
                <p><b>You</b>“{team.answer}”</p>
                <p><b>{team.role}</b>“{team.turn}”</p>
                <p><b>You</b>“{team.close}”</p>
              </div>
            </section>
          </div>
          <section className="editorial">
            <h2>Review the conversation</h2>
            <div className="copy"><p>{team.review}</p><h3>Try a different constraint</h3><p>{team.retry}</p>
              {team.slug === 'sales-discovery' && <a href="/guides/ai-sales-roleplay/#scorecard">Score two attempts →</a>}
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="link-row" aria-label="Jump to an exercise">
            {industry.rounds.map(([id], i) => <a key={id} href={'#'+id}>{parent.scenarios[i].title}</a>)}
          </section>
          {industry.rounds.map(([id, line, reply, variation], i) => (
            <div key={id} className={i % 2 ? '' : 'wash'}>
              <section id={id} className="editorial exercise">
                <div><span className="kicker">Exercise {i+1}</span><h2>{parent.scenarios[i].title}</h2>
                  <p>{parent.scenarios[i].detail}</p></div>
                <div className="copy">
                  <h3>{industry.role}</h3><p>“{line}”</p>
                  <h3>Example reply</h3><p>“{reply}”</p>
                  <h3>Second round</h3><p>{variation}</p>
                </div>
              </section>
            </div>
          ))}
        </>
      )}
      <section className="link-row">
        <b>More roleplays</b>
        {teamCases.map((item, i) => item !== team &&
          <a key={item.slug} href={scenarioPath('enterprise-teams', i)}>
            {getSolution('enterprise-teams')!.scenarios[i].title} →
          </a>)}
        <a href="/solutions/">Bien Elevate →</a>
        {article && <a href={'/blog/' + article[0] + '/'}>{article[1]} →</a>}
      </section>
      <Closing title="See how to create a practice session for your team." href={'/contact/?product=elevate&type=demo&industry=' + parent.slug} />
    </>
  );
}
