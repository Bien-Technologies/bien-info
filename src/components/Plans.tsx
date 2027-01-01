import { vitalisSignUpUrl, elevateUrl } from '@/data/site';
import { trialDays, freeForever } from '@/data/trials';
import { review } from '@/data/pilot';
import { CurrencyScope, PlanLink } from './CurrencyScope';
import './pricing.css';

type Product = 'elevate' | 'vitalis';
type Plan = {
  name: string;
  audience: string;
  rate: [number, number] | 'Free' | 'Custom';
  features: string[];
  seats?: number;
  enabled: boolean;
};

// Monthly beta offers for the public site. Each product manages its own checkout.
export const coachMinutes = 70;
export const plusMinimum = 15;
export const coachMinimum = 5;
const topUp: [number, number] = [1999, 22.99];
const catalogue: Record<Product, Plan[]> = {
  elevate: [
    /* 46 */ {enabled:true, name:'Explore', audience:'Try a conversation and get feedback.', rate:'Free',
      features:[`First ${trialDays} days: 5 practice sessions and 30 voice minutes`, 'Share them with a team of up to five people',
        'Then, for one person: one voice and one text session each month, up to 5 minutes each', 'Review your feedback and try again']},
    /* 47 */ {enabled:true, name:'Practice', audience:'Practise regularly and follow your progress.', rate:[699,7.99],
      features:['For one person', '40 voice minutes each month']},
    /* 48 */ {enabled:true, name:'Coach', audience:'Review sessions, assign practice and coach your team.', rate:[1299,14.99], seats:coachMinimum,
      features:[`${coachMinutes} voice minutes per seat each month`, 'Up to 20 sessions per seat each month', 'Your team shares both allowances']},
    {enabled:true, name:'Coach Plus', audience:'Give larger teams more time to practise.', rate:[2499,28.99], seats:plusMinimum,
      features:['Everything in Coach', '140 voice minutes per seat each month', 'Up to 40 sessions per seat each month', 'Custom roles for managers and administrators']},
    /* 49 */ {enabled:true, name:'Enterprise', audience:'Add single sign-on and organisation-wide controls.', rate:'Custom',
      features:['Voice minutes agreed with your team', 'Limits and access set up with you']},
  ],
  vitalis: [
    {enabled:true, name:'Free', audience:'Keep an eye on your most important services.', rate:'Free',
      features:['3 monitors', 'Checks every 5 minutes', 'Email alerts', '7 days of check history', 'For one person']},
    /* 50 */ {enabled:true, name:'Watch', audience:'Monitor key services and receive alerts.', rate:[499,5.99],
      features:['10 monitors', 'Checks every 2 minutes', '1 status page', '30 days of check history']},
    /* 51 */ {enabled:true, name:'Respond', audience:'Cover more services with faster checks.', rate:[1999,22.99],
      features:['50 monitors', 'Checks every minute', '3 status pages', 'On-call schedules', '90 days of check history']},
    /* 52 */ {enabled:true, name:'Enterprise', audience:'Agree limits, browser checks and report drafts.', rate:'Custom',
      features:['Agree on the number of monitors', 'Choose check intervals with our team']},
  ],
};

const advice: Record<Product, [string, string][]> = {
  elevate: [['Trying it for yourself', 'Explore'], ['Practising regularly on your own', 'Practice'], ['Coaching a team', 'Coach'],
    [`${plusMinimum} or more people who practise often`, 'Coach Plus'], ['Single sign-on or agreed limits', 'Enterprise']],
  vitalis: [['Up to 3 monitors', 'Free'], ['Up to 10 monitors', 'Watch'], ['Up to 50 monitors and faster checks', 'Respond'],
    ['Browser checks or agreed limits', 'Enterprise']],
};

export function visiblePlans(id: Product) {
  return catalogue[id].filter(plan => plan.enabled || review);
}

function Money({rates, units=1}: {rates:[number,number]; units?:number}) {
  return <><span className="inr">₹{(rates[0]*units).toLocaleString('en-IN')}</span><span className="usd">${(rates[1]*units).toLocaleString('en-US')}</span></>;
}

export function PlanSummary({id}: {id:Product}) {
  return (
    <dl className="compact-plans">
      {visiblePlans(id).map(({name, rate, seats}) =>
        <div key={name}>
          <dt>{name}</dt>
          <dd>{Array.isArray(rate)
            ? <><Money rates={rate} />{seats ? ` / seat / month, ${seats} seats minimum` : ' / month'}</>
            : rate === 'Free' ? (id === 'vitalis' ? 'Free forever · 3 monitors' : 'Free forever') : 'Custom · By agreement'}</dd>
        </div>)}
    </dl>
  );
}

export function CompactPlans({id}: {id:Product}) {
  return <CurrencyScope><PlanSummary id={id}/></CurrencyScope>;
}

export function Plans({id}: {id:Product}) {
  const plans = visiblePlans(id);
  const elevate = id === 'elevate';
  const product = elevate ? 'Bien Elevate' : 'Bien Vitalis';
  const start = elevate ? elevateUrl('try', 'plans') : vitalisSignUpUrl('plans');
  const info = '/contact/?type=information&product=' + id;
  return <section className={'plans ' + id} id={id} aria-labelledby={id+'-heading'}>
    <div className="plan-top">
      <div>
        <h2 id={id+'-heading'}>{product} <small className="beta-label">Beta</small></h2>
        <p>{elevate ? 'Create AI roleplays around your team’s goals and coach people using feedback from their practice sessions.' : 'For IT and operations teams responsible for websites, APIs and incident response.'}</p>
        <p>{freeForever} {elevate ? 'Start with extra practice in your first 30 days, then keep practising every month.' : 'Choose a paid plan when you need more monitors or faster checks.'}</p>
      </div>
    </div>
    {plans.length > 0 ? <>
      <div className="plan-grid">
        {plans.map(plan => {
          const {name, rate, audience, features, seats} = plan;
          const self = rate === 'Free';
          return <article className="plan" key={name}>
            <div><h3>{name}</h3>{name === 'Coach' && <small className="beta-label">For growing teams</small>}</div>
            {!plan.enabled && <small className="preview-gap">Awaiting confirmation</small>}
            <p>{audience}</p>
            <div className="price">
              <strong>{Array.isArray(rate) ? <Money rates={rate}/> : rate}</strong>
              <span>{Array.isArray(rate) ? seats ? 'per seat / month' : 'per month' : rate === 'Free' ? 'No credit card required' : 'By agreement'}</span>
            </div>
            <PlanLink trial={self} href={self ? start : info} product={id} plan={name}>
              {self ? 'Start free ↗' : 'Ask about a plan'}
            </PlanLink>
            <ul>
              {name === 'Coach Plus' && <li>{features[0]}</li>}
              {seats && Array.isArray(rate) && <li><b>{seats} seats minimum · <Money rates={rate} units={seats}/>/month</b></li>}
              {features.slice(name === 'Coach Plus' ? 1 : 0).map(item => <li key={item}>{item}</li>)}
            </ul>
          </article>;
        })}
      </div>
      <div className="plan-guide">
        <h3>Which {elevate ? 'Elevate' : 'Vitalis'} plan fits?</h3>
        <ul>{advice[id].map(([need, plan]) => <li key={plan}>{need}: <strong>{plan}</strong></li>)}</ul>
      </div>
      {elevate && <p className="plan-note">Every voice practice is recorded with your agreement. Voice is available where call recording is cleared for your country; you can practise by text instead.</p>}
      {elevate && <p className="plan-note">Need more practice? Add 100 voice minutes for <Money rates={topUp}/>. Ask us to add them.</p>}
    </> : <div className="plan-actions">
      <a className="btn" href={start}>Start free ↗</a>
      <a href={info}>Ask about pricing →</a>
    </div>}
  </section>;
}
