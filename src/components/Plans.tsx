import { review } from '@/data/pilot';
import { SeatEstimate } from './SeatEstimate';

type Product = 'elevate' | 'vitalis';
type Plan = {
  name: string;
  audience: string;
  rate: [number, number] | 'Free' | 'Custom';
  features: string[];
  seats?: number;
  approval?: 'Tax included' | 'Tax excluded' | 'Free' | 'By agreement';
};

// The server only sends approved entries to public builds.
const catalogue: Record<Product, Plan[]> = {
  elevate: [
    {name:'Explore', audience:'Try AI roleplay', rate:'Free',
      features:['Keep five 5-minute sessions for life and get one more on each monthly signup anniversary, with no rollover.', 'Voice and text share the same allowance.']},
    {name:'Practice', audience:'Practise on your own', rate:[399,9],
      features:['8 sessions each month', '10 minutes per session', 'For one person']},
    {name:'Coach', audience:'Coach a team', rate:[699,15], seats:5,
      features:['20 sessions per seat', '150 voice minutes per seat', 'Shared monthly allowance']},
    {name:'Enterprise', audience:'Set organisation-wide terms', rate:'Custom',
      features:['Discuss single sign-on', 'Agree on workspace access', 'Set usage limits with our team']},
  ],
  vitalis: [
    {name:'Watch', audience:'Monitor essential services', rate:[299,5],
      features:['10 monitors', 'Checks every 2 minutes']},
    {name:'Respond', audience:'Check more services more often', rate:[999,19],
      features:['50 monitors', 'Checks every minute']},
    {name:'Enterprise', audience:'Set your monitoring requirements', rate:'Custom',
      features:['Agree on the number of monitors', 'Choose check intervals with our team']},
  ],
};

export function visiblePlans(id: Product) {
  return catalogue[id].filter(p => p.approval);
}

function Money({rates, units=1}: {rates:[number,number]; units?:number}) {
  return <><span className="inr">₹{(rates[0]*units).toLocaleString('en-IN')}</span><span className="usd">${(rates[1]*units).toLocaleString('en-US')}</span></>;
}

export function Plans({id, overview=false}: {id:Product; overview?:boolean}) {
  const plans = visiblePlans(id);
  const team = plans.find(p => p.seats);
  const elevate = id === 'elevate';
  const product = elevate ? 'Bien Elevate' : 'Bien Vitalis';
  const start = elevate ? 'https://bienelevate.com/#/signup' : 'https://www.bienvitalis.com/sign-up';
  const info = '/contact/?type=information&product=' + id;
  const heading = overview ? id : 'pricing';
  return <section className={'plans ' + id} id={heading} aria-labelledby={heading+'-heading'}>
    <div className="plan-top">
      <div>
        <h2 id={heading+'-heading'}>{product} <small className="beta-label">Beta</small></h2>
        {overview && <p>{elevate ? 'For sales, support and people teams preparing for difficult conversations.' : 'For IT and operations teams responsible for websites, APIs and incident response.'}</p>}
        <p>{elevate ? 'Start free, practise on your own or choose a paid plan for your team.' : 'Start a free trial, then choose a paid plan by monitor count and check frequency.'}</p>
      </div>
      {plans.some(p => Array.isArray(p.rate)) && <fieldset className="currencies">
        <legend>Monthly billing</legend>
        <label><input type="radio" name={id+'-currency'} value="INR" defaultChecked />₹ INR</label>
        <label><input type="radio" name={id+'-currency'} value="USD" />$ USD</label>
      </fieldset>}
    </div>
    {plans.length > 0 ? <>
      <div className="plan-grid">
        {plans.map(plan => {
          const {name, rate, audience, features, approval, seats} = plan;
          const trial = !elevate && rate !== 'Custom';
          const self = rate === 'Free' || trial;
          return <article className="plan" key={name}>
            <h3>{name}</h3>
            <p>{audience}</p>
            <div className="price">
              <strong>{Array.isArray(rate) ? <Money rates={rate}/> : rate}</strong>
              <span>{Array.isArray(rate) ? seats ? 'per seat / month' : 'per month' : rate === 'Free' ? 'No subscription fee' : 'By agreement'}</span>
            </div>
            <a className={self ? 'btn' : 'second'} href={self ? start : info + "&plan=" + name}>
              {trial ? 'Start a free trial ↗' : rate === 'Free' ? 'Start free ↗' : rate === 'Custom' ? 'Talk to sales' : 'Ask about '+name}
            </a>
            <ul>
              {seats && Array.isArray(rate) && <li><b>{seats} seats minimum · <Money rates={rate} units={seats}/>/month</b></li>}
              {features.map(item => <li key={item}>{item}</li>)}
            </ul>
            {!approval ? <small className="preview-gap">Awaiting confirmation</small> : Array.isArray(rate) && <small>{approval}</small>}
          </article>;
        })}
      </div>
      {team?.seats && Array.isArray(team.rate) && <SeatEstimate min={team.seats} rates={team.rate}/>}
      {review && plans.some(p=>!p.approval) && <p className="plan-note">
        {!elevate && '* SMS, WhatsApp and voice alerts use a separate prepaid balance. '}
        <span className="preview-gap">[Tax inclusion awaiting confirmation]</span>
      </p>}
    </> : <div className="plan-actions">
      <a className="btn" href={start}>{elevate ? 'Start free' : 'Start a free trial'} ↗</a>
      <a href={info}>Ask about {product} pricing</a>
    </div>}
    {review && !plans.length && <p className="preview-gap">Plan details and pricing · Awaiting confirmation</p>}
  </section>;
}
