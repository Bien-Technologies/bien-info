import { notFound } from 'next/navigation';
import { scenarioPath } from '@/data/workshops';
import { CaseBreadcrumb } from '@/components/SearchTrail';
import { CaseArticle, caseMetadata, PracticeCase } from '@/components/PracticeCase';
import { SOLUTIONS, getSolution } from '@/data/solutions';

export const dynamicParams = false;
export function generateStaticParams() {
  return SOLUTIONS.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };

const descriptions: Record<string,string> = {
  bfsi: 'Help branch, lending, collections and wealth teams practise difficult customer conversations, with manager coaching and your own policies.',
  insurance: 'Help insurance teams practise explaining partial payments, policy exclusions and claim reviews with sample conversations and coaching points.',
  automobile: 'Help dealership teams practise comparing quotes, explaining repair estimates and handling requests for a discount with realistic examples.',
  education: 'Prepare students for job interviews with AI roleplay. Practise explaining project decisions and adapting when an interviewer changes the brief.',
  aviation: 'Help airline teams practise explaining delays, managing rebooking requests and handing over passenger concerns with sample conversations.',
  'enterprise-teams': 'Coach sales, support and management teams with AI roleplay. Explore practice exercises, example conversations and shared scoring criteria.',
};

export async function generateMetadata({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  return caseMetadata(s.slug, s.metaTitle, descriptions[s.slug], '/solutions/' + s.slug + '/');
}

export default async function Solution({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  return <>
    <CaseBreadcrumb title={s.name} path={'/solutions/' + s.slug + '/'} />
    <PracticeCase slug={s.slug} topic={s.headline} example={<>
      <div>
        <span className="kicker">Example conversation</span>
        <h2>{s.demo.scenario}</h2>
        <p><strong>{s.demo.counterpart}</strong> “{s.demo.line}”</p>
        <p><strong>You</strong> “{s.demo.reply}”</p>
      </div>
      <div>
        <h3>Coaching note</h3>
        <p>{s.demo.feedback}</p>
        <h3>Follow-up question</h3>
        <p>{s.prompt}</p>
      </div>
    </>}>
      {s.slug !== 'bfsi' && <section className="case-rounds">
        <h2>Related training scenarios</h2>
        <div>{s.scenarios.map(({title,detail}, i) => (
          <a key={title} href={scenarioPath(s.slug, i)}>
            <h3>{title} →</h3><p>{detail}</p>
          </a>
        ))}</div>
      </section>}
      <div className="wash">
        <section className={s.slug === 'bfsi' ? undefined : 'case-two'}>
          {s.slug !== 'bfsi' && <div><h2>{s.challengeTitle}</h2><p>{s.challenge}</p></div>}
          <div><h3>Teams and roles</h3><p>{s.audience}</p>
            <a className="link" href="/use-cases/">All use cases →</a></div>
        </section>
      </div>
      <section className="link-row" aria-label="Related examples">
        <a href={s.kind === 'industry' ? '/roleplays/' + s.slug + '/' : scenarioPath(s.slug, 0)}>See a practice example →</a>
        <a href="/guides/ai-sales-roleplay/">AI sales roleplay guide →</a>
        <CaseArticle slug={s.slug} />
        {s.slug === 'bfsi' && <a href="/use-cases/it-operations/">Payments or online banking down? See how IT teams respond.</a>}
        <b>Related industries</b>
        {s.related.map(slug => <a href={'/solutions/' + slug + '/'} key={slug}>{getSolution(slug)?.name} →</a>)}
      </section>
    </PracticeCase>
  </>;
}
