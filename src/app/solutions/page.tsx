import { ProductHighlights, ProductFeatures } from '@/components/ProductFeatures';
import { screensReady, Walkthrough, VoicePractice, MobilePractice } from '@/components/ElevateScreens';
import { Agents } from '@/components/Agents';
import { Plans } from '@/components/Plans';
import { scripts, betaLanguages, elevateLanguages, pendingLanguages } from '@/data/pilot';
import { FUNCTIONS, INDUSTRIES } from '@/data/solutions';
import { Intro, Closing } from '@/components/Editorial';
export const metadata = {
  title: 'Custom AI roleplay for team training and coaching',
  description:
    'Create AI roleplay sessions for the conversations your team faces. Review practice, coach each person and build a path to their next goal with Bien Elevate.',
  openGraph: { type: 'website', siteName: 'Bien Technologies', url: '/solutions/', images: [screensReady ? '/elevate/share.png' : '/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/solutions/' },
};
export default function Solutions() {
  const team = FUNCTIONS[0];
  return (
    <>
      <Intro
        beta
        label="Bien Elevate"
        visual={<VoicePractice />}
        title="Practise the conversations your team faces."
        action={
          <div className="product-next">
            <a className="btn" href="https://bienelevate.com/#/signup">Start free ↗</a>
            <div><a href="/contact/?type=pilot&product=elevate">Apply for the pilot</a>
              <a href="/contact/?product=elevate&type=demo">Book a demo</a></div>
          </div>
        }
      >
        Create your own AI roleplay sessions around a difficult renewal, a complaint or a performance review.
        Set the goals, rehearse the conversation and coach each person on what to try next.
      </Intro>
      <ProductHighlights product="elevate" />
      <Walkthrough />
      <MobilePractice />
      <Agents />
      <ProductFeatures product="elevate" />
      <div className="rose">
        <section className="spot">
          <div>
            <span className="kicker">Enterprise teams</span>
            <h2>Coach your team through a price objection</h2>
            <p>
              Set a goal for the call. Can the rep find out whether the buyer is worried about the upfront cost
              or the total contract value? Review how they responded, then recommend another attempt with a tighter budget.
            </p>
            <a href={'/solutions/' + team.slug + '/'}>Explore enterprise team roleplays →</a>
          </div>
          <a
            className="team-banner"
            href={'/solutions/' + team.slug + '/'}
          >
            <span className="negotiation-art"><img loading="lazy" src="/art/elevate/negotiation.webp" alt="" width={1120} height={747} /></span>
            <blockquote>
              “{team.demo.line}”<cite>Example · {team.demo.counterpart}</cite>
            </blockquote>
          </a>
        </section>
      </div>
      <section className="editorial">
        <h2>Choose your interface language</h2>
        <div className="copy">
          <p>Practice, voice and assessment options depend on your scenario and workspace.</p>
          <ul className="language-list">
            {[...elevateLanguages, ...betaLanguages].map(name => {
              const [code, local] = scripts[name];
              return <li key={name}><span lang={code} dir={code === 'ar' ? 'rtl' : 'ltr'}>{local}</span>
                {name !== local && ' (' + name + ')'} {betaLanguages.includes(name) && <small className="beta-label">Beta{pendingLanguages.includes(name) && " · Awaiting confirmation"}</small>}</li>;
            })}
          </ul>
        </div>
      </section>
      <section className="industry-library">
        <h2>How teams use Elevate in their industry</h2>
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
      <section className="guide-row">
        <p><strong>Buyer’s guide</strong> · Compare roleplay tools using the same sales conversation and scoring criteria.</p>
        <div className="copy">
          <a href="/guides/ai-sales-roleplay/">Evaluate AI sales roleplay →</a>
        </div>
      </section>
      <Plans id="elevate" />
      <Closing
        title="Which conversation should your team practise next?"
        label="Book a demo"
        href="/contact/?product=elevate&type=demo"
      />
    </>
  );
}
