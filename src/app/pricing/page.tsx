import { trialDays, afterTrial } from '@/data/trials';
import { Plans, coachMinutes, plusMinimum, coachMinimum } from '@/components/Plans';
import { CurrencyScope } from '@/components/CurrencyScope';
import { Closing } from '@/components/Editorial';

const title = 'Bien Elevate and Bien Vitalis pricing';
const description = 'Compare monthly plans for AI roleplay and monitoring. Try Elevate or Vitalis free for 30 days. Keep practising free on Elevate after your trial.';
export const metadata = {
  title: { absolute: title + ' | Bien' }, description, alternates: {canonical: '/pricing/'},
  openGraph: {title, description, url: '/pricing/', images: ['/og/bien-enterprise.png']},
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
    <section className="editorial plan-guide" aria-label="Plan recommendations">
      <p>Practising on your own? Choose Practice.</p>
      <p>Coaching a team? Choose Coach.</p>
      <p>Have {plusMinimum} or more people who practise often? Choose Coach Plus.</p>
      <p>Need single sign-on or agreed limits? Choose Enterprise.</p>
      <p>Monitoring a few services? Choose Watch.</p>
      <p>Need more monitors and faster checks? Choose Respond.</p>
    </section>
    <section className="editorial plan-questions">
      <h2>Questions about plans</h2>
      <details><summary>What counts as a voice minute?</summary><p>Time spent in a voice practice conversation.</p></details>
      <details><summary>How many conversations can I have with {coachMinutes} minutes?</summary><p>About ten conversations of seven minutes each.</p></details>
      <details><summary>Can our team share minutes?</summary><p>Yes. Coach and Coach Plus teams share their minutes.</p></details>
      <details><summary>Do I pay in INR or USD?</summary><p>Customers billed in India pay in INR. Customers billed elsewhere pay in USD. Plans and limits are the same.</p></details>
      <details><summary>{afterTrial.question}</summary><p>{afterTrial.answer}</p></details>
      <details><summary>Can we start small?</summary><p>Yes. Coach starts with {coachMinimum === 5 ? 'five' : coachMinimum} seats. You can also try Elevate free for {trialDays} days.</p></details>
    </section>
    <Closing title="Try a product with your team." label="Explore the beta pilot" href="/beta-pilot/" />
  </>;
}
