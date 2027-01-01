import { OG } from '@/data/site';
import { afterTrial } from '@/data/trials';
import { Plans, coachMinutes, coachMinimum } from '@/components/Plans';
import { CurrencyScope } from '@/components/CurrencyScope';
import { Closing } from '@/components/Editorial';

const title = 'Bien Elevate and Bien Vitalis pricing';
const description = 'Compare monthly plans for AI roleplay and monitoring. Both products are free forever to start, with no credit card required.';
export const metadata = {
  title: { absolute: title + ' | Bien' }, description, alternates: {canonical: '/pricing/'},
  openGraph: {...OG, title, description, url: '/pricing/', images: ['/og/bien-enterprise.png']},
};

export default function Pricing() {
  return <>
    <section className="pricing-intro">
      <h1>Plans and pricing</h1>
      <nav aria-label="Jump to product plans">
        <a href="#elevate">Bien Elevate ↓</a><a href="#vitalis">Bien Vitalis ↓</a>
      </nav>
    </section>
    <section className="price-comparison" aria-label="Monthly plans">
      <p>Pay monthly. No yearly contract. Enterprise terms are agreed separately.</p>
      <CurrencyScope>
        <div className="product-pricing">
          <div className="rose"><Plans id="elevate" /></div>
          <div className="mint"><Plans id="vitalis" /></div>
        </div>
      </CurrencyScope>
    </section>
    <section className="editorial plan-questions">
      <h2>Questions about plans</h2>
      <div>
      <details><summary>Is the free plan really free?</summary><p>Yes. Both products have a free plan with no end date, and you don’t need a credit card to sign up.</p></details>
      <details><summary>What counts as a voice minute?</summary><p>Time spent in a voice practice conversation.</p></details>
      <details><summary>How many conversations can I have with {coachMinutes} minutes?</summary><p>About ten conversations of seven minutes each.</p></details>
      <details><summary>Can our team share minutes?</summary><p>Yes. Coach and Coach Plus teams share their minutes.</p></details>
      <details><summary>Do I pay in INR or USD?</summary><p>Customers billed in India pay in INR. Customers billed elsewhere pay in USD. Plans and limits are the same.</p></details>
      <details><summary>{afterTrial.question}</summary><p>{afterTrial.answer}</p></details>
      <details><summary>Can we start small?</summary><p>Yes. Start free with either product. When your team is ready, Coach starts with {coachMinimum === 5 ? 'five' : coachMinimum} seats.</p></details>
      </div>
    </section>
    <Closing title="Try a product with your team." label="Explore the beta pilot" href="/beta-pilot/" />
  </>;
}
