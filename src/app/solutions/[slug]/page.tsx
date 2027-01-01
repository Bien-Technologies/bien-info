import { scenarioPath } from '@/data/workshops';
import { CaseBreadcrumb } from '@/components/SearchTrail';
import { Scene } from '@/components/Scene';
import { notFound } from 'next/navigation';
import { SOLUTIONS, getSolution } from '@/data/solutions';
import { contactHref } from '@/data/site';
import { Intro, Closing } from '@/components/Editorial';
export const dynamicParams = false;
export function generateStaticParams() {
  return SOLUTIONS.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const url = '/solutions/' + s.slug + '/';
  const images = ['/editorial/' + s.slug + '.png'];
  return {
    title: s.metaTitle,
    openGraph: { type: 'website', title: s.metaTitle, description: s.summary.length < 120 ? 'Bien Elevate roleplay training. ' + s.summary : s.summary.replace('campus placements with AI interview roleplay', 'placements with AI roleplay'), url, images },
    twitter: { card: 'summary_large_image', title: s.metaTitle, description: s.summary.length < 120 ? 'Bien Elevate roleplay training. ' + s.summary : s.summary.replace('campus placements with AI interview roleplay', 'placements with AI roleplay'), images },
    description: s.summary.length < 120 ? 'Bien Elevate roleplay training. ' + s.summary : s.summary.replace('campus placements with AI interview roleplay', 'placements with AI roleplay'),
    alternates: { canonical: url },
  };
}
export default async function Solution({ params }: Props) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const related = s.related;
  const demo = contactHref({ product: 'elevate', type: 'demo', industry: s.slug });
  return (
    <>
      <CaseBreadcrumb title={s.name} path={'/solutions/' + s.slug + '/'} />
      <Intro
        beta
        label={'Bien Elevate · ' + s.name}
        title={s.headline}
        action={
          <>
            <a className="btn" href={'/contact/?type=pilot&product=elevate&industry=' + s.slug}>
              Apply for the pilot
            </a>
            <a className="second" href="https://bienelevate.com/#/signup">
              Start free
            </a>
          <a href={demo}>Book a demo</a>
          </>
        }
        visual={
          <div className="industry-banner">
            <img src={`/editorial/${s.slug}.svg`} width={640} height={360} alt="" />
            <blockquote className="quote">
              <span className="kicker">Example · {s.demo.counterpart}</span>“{s.demo.line}”
            </blockquote>
          </div>
        }
      >
        {s.summary}
      </Intro>
      <div className="wash">
        <section className="editorial">
          <div>
            <span className="kicker">Scenario</span>
            <h2>{s.demo.scenario}</h2>
          </div>
          <div className="copy">
            <h3>One way to respond</h3>
            <p>“{s.demo.reply}”</p>
            <h3>Coaching note</h3>
            <p>{s.demo.feedback}</p>
            <h3>Follow-up question</h3>
            <p>{s.prompt}</p>
          </div>
        </section>
      </div>
      <section className="case-library">
        <h2>Related training scenarios</h2>
        <div className="case-links">
          {s.scenarios.map((item, i) => (
            <a key={item.title} href={scenarioPath(s.slug, i)}>
              <Scene index={i} />
              <div>
                <h3>{item.title} <span aria-hidden="true">→</span></h3>
                <p>{item.detail}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
      <div className="rose">
        <section className="editorial">
          <h2>{s.challengeTitle}</h2>
          <div className="copy">
            <p>{s.challenge}</p>
            <h3>Teams and roles</h3>
            <p>{s.audience}</p>
            <a href="/use-cases/">All Elevate use cases →</a>
          </div>
        </section>
      </div>
      <section className="link-row">
        <a href={s.kind === 'industry' ? '/roleplays/' + s.slug + '/' : scenarioPath(s.slug, 0)}>See a practice example →</a>
        <a href="/guides/ai-sales-roleplay/">Evaluate a practice conversation →</a>
        <b>Related industries</b>
        {related.map((slug) => (
          <a href={'/solutions/' + slug + '/'} key={slug}>
            {getSolution(slug)?.name} →
          </a>
        ))}
      </section>
      <Closing signup title="Bring a conversation from your industry to the demo." href={demo} />
    </>
  );
}
