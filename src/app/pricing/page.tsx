import { OG } from '@/data/site';
import { afterTrial } from '@/data/trials';
import { Plans, coachMinutes, coachMinimum } from '@/components/Plans';
import { CurrencyScope } from '@/components/CurrencyScope';
import { Closing } from '@/components/Editorial';
import { siteCopy } from '@/data/siteCopy';

const { title, description } = siteCopy.pricingMetadata;
export const metadata = {
  title: { absolute: title + ' | Bien' }, description, alternates: {canonical: '/pricing/'},
  openGraph: {...OG, title, description, url: '/pricing/', images: ['/og/bien-enterprise.png']},
};

export default function Pricing() {
  const words = siteCopy.pricing;
  return <>
    <section className="pricing-intro">
      <h1>{words.title}</h1>
      <nav aria-label={words.jump}>
        <a href="#elevate">{words.elevate}</a><a href="#vitalis">{words.vitalis}</a>
      </nav>
    </section>
    <section className="price-comparison" aria-label={words.monthlyLabel}>
      <p>{words.monthly}</p>
      <CurrencyScope>
        <div className="product-pricing">
          <div className="rose"><Plans id="elevate" /></div>
          <div className="mint"><Plans id="vitalis" /></div>
        </div>
      </CurrencyScope>
    </section>
    <section className="editorial plan-questions">
      <h2>{words.questions}</h2>
      <div>
      <details><summary>{words.freeQuestion}</summary><p>{words.freeAnswer}</p></details>
      <details><summary>{words.minuteQuestion}</summary><p>{words.minuteAnswer}</p></details>
      <details><summary>{words.conversationsBefore} {coachMinutes} {words.conversationsAfter}</summary><p>{words.conversationsAnswer}</p></details>
      <details><summary>{words.sharingQuestion}</summary><p>{words.sharingAnswer}</p></details>
      <details><summary>{words.currencyQuestion}</summary><p>{words.currencyAnswer}</p></details>
      <details><summary>{afterTrial.question}</summary><p>{afterTrial.answer}</p></details>
      <details><summary>{words.smallQuestion}</summary><p>{words.smallBefore} {coachMinimum === 5 ? words.five : coachMinimum} {words.smallAfter}</p></details>
      </div>
    </section>
    <Closing title={words.closingTitle} label={words.closingAction} href="/beta-pilot/" />
  </>;
}
