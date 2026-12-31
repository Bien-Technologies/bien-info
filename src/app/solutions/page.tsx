import { FUNCTIONS, INDUSTRIES } from '@/data/solutions';
import { Intro, Closing } from '@/components/Editorial';
export const metadata = {
  title: 'Workplace conversation practice with Bien Elevate',
  description:
    'Explore practice scenarios for enterprise teams, banking, insurance, automotive, education and aviation.',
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
            <img src="/brand/elevate-mark.png" alt="Bien Elevate" />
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
      <Closing
        title="Explore roleplay and feedback in Bien Elevate."
        label="Visit Bien Elevate"
        href="https://bienelevate.com/"
      />
    </>
  );
}
