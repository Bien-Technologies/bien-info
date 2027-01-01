import { OG } from '@/data/site';
import { trialSummary, vitalisFree } from '@/data/trials';
import { CurrencyScope } from '@/components/CurrencyScope';
import { PlanSummary } from '@/components/Plans';
import { ScreenShot, scoring } from '@/components/ElevateScreens';
import { Closing, Intro } from '@/components/Editorial';
import { pendingLanguages, betaLanguages, listLanguages, vitalisLanguages } from '@/data/pilot';

const url = '/beta-pilot/';
const title = 'Enterprise beta pilot for Elevate and Vitalis';
const description = 'Apply to try Bien Elevate for workplace conversations or Bien Vitalis for uptime monitoring. Compare monthly plans, languages and how to apply.';
export const metadata = {
  title: {absolute: title + ' | Bien'}, description, alternates: { canonical: url },
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', url, title, description, images: ['/og/bien-enterprise.png'] },
};
const terms = [
  /* 53 */ {name:'Pilot length', enabled:false, answer:''},
  /* 54 */ {name:'Pilot cost', enabled:false, answer:''},
  /* 55 */ {name:'Number of places', enabled:false, answer:''},
  /* 56 */ {name:'Support', enabled:false, answer:''},
  /* 57 */ {name:'Reply time', enabled:false, answer:''},
  /* 58 */ {name:'What data can we use?', enabled:false, answer:''},
  /* 59 */ {name:'How can we leave the pilot?', enabled:false, answer:''},
];
const visibleTerms = terms.filter(term=>term.enabled && term.answer.trim());
const apply = '/contact/?type=pilot';

export default function BetaPilot() {
  return (
    <>
      <Intro label="Bien Technologies" title="Join our beta pilot."
        action={<a className="btn" href={apply}>Apply for the pilot</a>}>
        Bring a real use case from your organisation. Try Bien Elevate, Bien Vitalis or both and help shape what comes next.
      </Intro>
      <div className="wash">
        <section className="review">
          <h2>Who it’s for and what you can try</h2>
          <div className="pilot-products">
            <div className="copy">
              <h3>Bien Elevate <small className="beta-label">Beta</small></h3>
              <p>Bring a conversation your team finds difficult. Create a practice session around it, rehearse with AI and use the feedback to plan your next coaching session.</p>
              <p>{scoring}</p>
              <a href="/solutions/">Explore Elevate use cases →</a>
            </div>
            <div className="copy">
              <h3>Bien Vitalis <small className="beta-label">Beta</small></h3>
              <p>IT and operations teams can check a website or API, follow an alert to the person on call and review how the team responds to an incident.</p>
              <a href="/vitalis/">Explore Vitalis uptime monitoring →</a>
            </div>
          </div>
          <ScreenShot name="feedback" />
        </section>
      </div>
      <section className="editorial">
        <h2>What we ask of you</h2>
        <div className="copy">
          <h3>A named contact</h3><p>Choose someone who can coordinate the pilot with us.</p>
          <h3>A real use case</h3><p>Pick a conversation or a service your team knows well and tell us what you want to evaluate.</p>
          <h3>Regular feedback</h3><p>Tell us what helped and what would make the product more useful.</p>
        </div>
      </section>
      <div className="wash">
        <section className="review pilot-pricing" id="pricing" aria-label="Product plans">
          {visibleTerms.length > 0 && <h2>Product plans and pilot terms</h2>}
          <CurrencyScope>
            <h3>Bien Elevate</h3><p>{trialSummary}</p><PlanSummary id="elevate"/>
            <h3>Bien Vitalis</h3><p>{vitalisFree}</p><PlanSummary id="vitalis"/>
          </CurrencyScope>
          <div className="pilot-links">
            <a href="/solutions/#pricing">Bien Elevate plans →</a>
            <a href="/vitalis/#pricing">Bien Vitalis plans →</a>
          </div>
          {visibleTerms.length > 0 && <dl className="pilot-plans">
            {visibleTerms.map(({name,answer}) =>
              <div key={name}><dt>{name}</dt><dd>{answer}</dd></div>)}
          </dl>}
        </section>
      </div>
      <section className="editorial">
        <h2>How it works</h2>
        <ol className="pilot-steps">
          <li><b>Apply.</b> Choose your product and describe your team and use case.</li>
          <li><b>Talk to us.</b> Discuss your goals and which plan fits your team.</li>
          <li><b>Set up.</b> Choose participants and set up your workspace.</li>
          <li><b>Use the product.</b> Try your use case and note what happens.</li>
          <li><b>Review the results together.</b> Discuss your observations and what should change.</li>
        </ol>
      </section>
      <div className="wash">
        <section className="editorial">
          <h2>What beta means</h2>
          <div className="copy">
            <p>Features may change during the pilot. People should check important AI feedback before acting on it.</p>
            <p><a href="/responsible-ai/">Review security and human approval →</a></p>
            <h3>Which languages are available?</h3>
            <p>Both products support {listLanguages(vitalisLanguages)}.</p>
            {betaLanguages.length > 0 && <p>The Elevate interface is also available in {listLanguages(betaLanguages)} (Beta). Practice, voice and assessment options depend on the scenario and workspace. {betaLanguages.some(name => pendingLanguages.includes(name)) && <span className="preview-gap">Awaiting confirmation</span>}</p>}
          </div>
        </section>
      </div>
      <Closing title="What would you like to try?" href={apply} label="Apply for the pilot" />
    </>
  );
}
