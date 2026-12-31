import { ProductHighlights, ProductFeatures } from '@/components/ProductFeatures';
import { screensReady, Walkthrough, VoicePractice } from '@/components/ElevateScreens';
import { Agents } from '@/components/Agents';
import { Plans } from '@/components/Plans';
import { scripts, betaLanguages, elevateLanguages, pendingLanguages } from '@/data/pilot';
import { FUNCTIONS, INDUSTRIES } from '@/data/solutions';
import { Intro, Closing } from '@/components/Editorial';
export const metadata = {
  title: 'AI roleplay for sales and customer service training',
  description:
    'Explore Bien Elevate AI roleplay scenarios for sales objection handling, customer service training and manager feedback across five industries.',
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
        title="AI roleplay for workplace conversations."
        action={
          <div className="product-next">
            <a className="btn" href="/contact/?type=pilot&product=elevate">Apply for the pilot</a>
            <div><a href="https://bienelevate.com/#/signup">Start free ↗</a>
              <a href="/contact/?product=elevate&type=demo">Book a demo</a></div>
          </div>
        }
      >
        Employees can rehearse a pricing discussion, respond to a complaint or prepare for a performance
        review with Bien Elevate.
      </Intro>
      <ProductHighlights product="elevate" />
      <Walkthrough />
      <Agents />
      <ProductFeatures product="elevate" />
      <div className="rose">
        <section className="spot">
          <div>
            <span className="kicker">Enterprise teams</span>
            <h2>Prepare for pricing conversations</h2>
            <p>
              A buyer may be concerned about the upfront cost, the full contract value or both. Ask the sales
              team to clarify the constraint before proposing a change.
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
        <h2>Practise in your language</h2>
        <div className="copy">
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
      <section className="guide-row">
        <p><strong>Buyer’s guide</strong> · Compare roleplay tools using the same sales conversation and scoring criteria.</p>
        <div className="copy">
          <a href="/guides/ai-sales-roleplay/">Evaluate AI sales roleplay →</a>
        </div>
      </section>
      <Plans id="elevate" />
      <Closing
        title="Explore roleplay and feedback in Bien Elevate."
        label="Visit Bien Elevate"
        href="https://bienelevate.com/"
      />
    </>
  );
}
