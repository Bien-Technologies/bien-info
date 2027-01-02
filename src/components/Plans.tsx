import { vitalisSignUpUrl, elevateUrl } from '@/data/site';
import { freeForever } from '@/data/trials';
import { review } from '@/data/pilot';
import { CurrencyScope, PlanLink } from './CurrencyScope';
import './pricing.css';
import { siteCopy } from '@/data/siteCopy';

import { catalogue, advice, topUp, coachMinutes, coachMinimum, plusMinimum, type Product } from '@/data/sitePlans';
export { coachMinutes, coachMinimum, plusMinimum } from '@/data/sitePlans';

export function visiblePlans(id: Product) {
  return catalogue[id].filter(plan => plan.enabled || review);
}

function Money({rates, units=1}: {rates:[number,number]; units?:number}) {
  return <><span className="inr">₹{(rates[0]*units).toLocaleString('en-IN')}</span><span className="usd">${(rates[1]*units).toLocaleString('en-US')}</span></>;
}

export function PlanSummary({id}: {id:Product}) {
  const words = siteCopy.plans;
  return (
    <dl className="compact-plans">
      {visiblePlans(id).map(({name, rate, seats}) =>
        <div key={name}>
          <dt>{name}</dt>
          <dd>{Array.isArray(rate)
            ? <><Money rates={rate} />{seats ? words.summarySeat(seats) : words.summaryMonth}</>
            : rate === 'Free' ? (id === 'vitalis' ? words.foreverMonitors : words.forever) : words.custom}</dd>
        </div>)}
    </dl>
  );
}

export function CompactPlans({id}: {id:Product}) {
  return <CurrencyScope><PlanSummary id={id}/></CurrencyScope>;
}

export function Plans({id}: {id:Product}) {
  const words = siteCopy.plans;
  const plans = visiblePlans(id);
  const elevate = id === 'elevate';
  const product = elevate ? words.elevate : words.vitalis;
  const start = elevate ? elevateUrl('try', 'plans') : vitalisSignUpUrl('plans');
  const info = '/contact/?type=information&product=' + id;
  return <section className={'plans ' + id} id={id} aria-labelledby={id+'-heading'}>
    <div className="plan-top">
      <div>
        <h2 id={id+'-heading'}>{product} <small className="beta-label">{words.beta}</small></h2>
        <p>{elevate ? words.elevateIntro : words.vitalisIntro}</p>
        <p>{freeForever} {elevate ? words.elevateFree : words.vitalisFree}</p>
      </div>
    </div>
    {plans.length > 0 ? <>
      <div className="plan-grid">
        {plans.map(plan => {
          const {name, rate, audience, features, seats} = plan;
          const self = rate === 'Free';
          return <article className="plan" key={name}>
            <div><h3>{name}</h3>{name === 'Coach' && <small className="beta-label">{words.growing}</small>}</div>
            {!plan.enabled && <small className="preview-gap">{words.preview}</small>}
            <p>{audience}</p>
            <div className="price">
              <strong>{Array.isArray(rate) ? <Money rates={rate}/> : rate}</strong>
              <span>{Array.isArray(rate) ? seats ? words.seatMonth : words.month : rate === 'Free' ? words.noCard : words.agreement}</span>
            </div>
            <PlanLink trial={self} href={self ? start : info} product={id} plan={name}>
              {self ? words.start : words.ask}
            </PlanLink>
            <ul>
              {name === 'Coach Plus' && <li>{features[0]}</li>}
              {seats && Array.isArray(rate) && <li><b>{words.minimum(seats)}<Money rates={rate} units={seats}/>/month</b></li>}
              {features.slice(name === 'Coach Plus' ? 1 : 0).map(item => <li key={item}>{item}</li>)}
            </ul>
          </article>;
        })}
      </div>
      <div className="plan-guide">
        <h3>{words.guide(elevate ? 'Elevate' : 'Vitalis')}</h3>
        <ul>{advice[id].map(([need, plan]) => <li key={plan}>{need}: <strong>{plan}</strong></li>)}</ul>
      </div>
      {elevate && <p className="plan-note">{words.voiceNote}</p>}
      {elevate && <p className="plan-note">{words.topUpBefore} <Money rates={topUp}/>{words.topUpAfter}</p>}
    </> : <div className="plan-actions">
      <a className="btn" href={start}>{words.start}</a>
      <a href={info}>{words.pricing}</a>
    </div>}
  </section>;
}
