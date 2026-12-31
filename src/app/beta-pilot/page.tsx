import { ScreenShot, scoring } from '@/components/ElevateScreens';
import { Closing, Intro } from '@/components/Editorial';
import { scripts, pendingLanguages, betaLanguages, listLanguages, review, vitalisLanguages } from '@/data/pilot';

const url = '/beta-pilot/';
const title = 'Enterprise beta pilot for Elevate and Vitalis';
const description = 'Apply to try Bien Elevate for workplace conversations or Bien Vitalis for uptime monitoring. Review subscription pricing, languages and how to apply.';
export const metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: 'website', siteName: 'Bien Technologies', url, title, description, images: ['/og/bien-enterprise.png'] },
};
const terms = [
  {name:'Pilot length', enabled:false, answer:''},
  {name:'Pilot cost', enabled:false, answer:''},
  {name:'Number of places', enabled:false, answer:''},
  {name:'Support', enabled:false, answer:''},
  {name:'Reply time', enabled:false, answer:''},
  {name:'What data can we use?', enabled:false, answer:''},
  {name:'How can we leave the pilot?', enabled:false, answer:''},
];
const visibleTerms = terms.filter(term=>review || (term.enabled && term.answer));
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
          <div className="screen-row">
            <div className="copy">
              <h3>Bien Elevate <small className="beta-label">Beta</small></h3>
              <p>Sales, support and people teams can practise a pricing discussion, a repeat complaint or a feedback conversation with AI. Review the feedback and try another approach.</p>
              <p>{scoring}</p>
              <a href="/solutions/">Explore Elevate use cases →</a>
            </div>
            <ScreenShot name="feedback" />
          </div>
          <div className="screen-row">
            <h3>Bien Vitalis <small className="beta-label">Beta</small></h3>
            <div className="copy">
              <p>IT and operations teams can check a website or API, follow an alert to the person on call and review how the team responds to an incident.</p>
              <a href="/vitalis/">Explore Vitalis uptime monitoring →</a>
            </div>
          </div>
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
        <section className="review" id="pricing">
          <h2>{terms[1].enabled && terms[1].answer ? 'Plans and pilot costs' : 'Product plans'}</h2>
          <div className="pair">
            <a href="/solutions/#pricing">Bien Elevate plans →</a>
            <a href="/vitalis/#pricing">Bien Vitalis plans →</a>
          </div>
          {visibleTerms.length > 0 && <dl className="pilot-plans">
            {visibleTerms.map(({name,enabled,answer}) =>
              <div key={name}><dt>{name}</dt><dd>{enabled && answer ? answer : <span className="preview-gap">Awaiting confirmation</span>}</dd></div>)}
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
            {betaLanguages.length > 0 && <ul>{betaLanguages.map(name => <li key={name}>Bien Elevate · <span lang={scripts[name][0]}>{scripts[name][1]}</span> (Beta){pendingLanguages.includes(name) && ' · Awaiting confirmation'}</li>)}</ul>}
          </div>
        </section>
      </div>
      <Closing title="What would you like to try?" href={apply} label="Apply for the pilot" />
    </>
  );
}
