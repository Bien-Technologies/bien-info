import { FUNCTIONS, INDUSTRIES } from '@/data/solutions';
import { Intro, Closing } from '@/components/Editorial';
export const metadata = {
  title: 'AI roleplay for sales and customer service training',
  description:
    'Explore Bien Elevate AI roleplay scenarios for sales objection handling, customer service training and manager feedback across five industries.',
  openGraph: { type: 'website', siteName: 'Bien Technologies', url: '/solutions/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/solutions/' },
};
export default function Solutions() {
  const team = FUNCTIONS[0];
  return (
    <>
      <Intro
        beta
        label="Bien Elevate"
        visual={
          <div className="vmark rose">
            <img src="/brand/elevate-mark.png" srcSet="/brand/elevate-mark.svg 2x" alt="Bien Elevate" />
          </div>
        }
        title="AI roleplay for workplace conversations."
        action={
          <a className="btn" href="/contact/?product=elevate&type=demo">
            Book a demo
          </a>
        }
      >
        Employees can rehearse a pricing discussion, respond to a complaint or prepare for a performance
        review with Bien Elevate.
      </Intro>
      <div className="rose">
        <section className="spot">
          <div>
            <span className="kicker">Enterprise teams</span>
            <h2>When a buyer challenges your price</h2>
            <p>
              A buyer may be concerned about the upfront cost, the full contract value or both. Ask the sales
              team to clarify the constraint before proposing a change.
            </p>
            <a href={'/solutions/' + team.slug + '/'}>View the sales example →</a>
          </div>
          <a
            className="team-banner"
            href={'/solutions/' + team.slug + '/'}
            aria-label="Explore the enterprise sales scenario"
          >
            <img src="/editorial/enterprise-teams.svg" alt="" width={640} height={360} />
            <blockquote>
              “{team.demo.line}”<cite>Example · {team.demo.counterpart}</cite>
            </blockquote>
          </a>
        </section>
      </div>
      <section className="industry-library">
        <h2>Choose an industry</h2>
        <div className="industry-grid">
          {INDUSTRIES.map((s) => (
            <a className="industry-story" href={'/solutions/' + s.slug + '/'} key={s.slug}>
              <img src={`/editorial/${s.slug}.svg`} width={640} height={360} alt="" loading="lazy" />
              <h3>
                {s.name} <span aria-hidden="true">→</span>
              </h3>
              <p>{s.summary}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="editorial">
        <h2>Buyer’s guide</h2>
        <div className="copy">
          <a href="/guides/ai-sales-roleplay/">How to evaluate AI sales roleplay software →</a>
        </div>
      </section>
      <Closing
        title="Explore roleplay and feedback in Bien Elevate."
        label="Visit Bien Elevate"
        href="https://bienelevate.com/"
      />
    </>
  );
}
