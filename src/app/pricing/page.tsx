import { Plans } from '@/components/Plans';
import { CurrencyScope } from '@/components/CurrencyScope';
import { Closing } from '@/components/Editorial';

const title = 'Pricing and plans for Bien Elevate and Bien Vitalis';
const description = 'Compare monthly plans for teams practising customer conversations with Bien Elevate or monitoring websites and services with Bien Vitalis.';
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
      <CurrencyScope picker>
        <p>Taxes are added where they apply.</p>
        <p>Features marked <strong>Selected plans</strong> vary by plan. <a href="/contact/?type=information&topic=plan">Ask us which plan fits your team.</a></p>
        <div className="product-pricing">
          <div className="rose"><Plans id="elevate" /></div>
          <div className="mint"><Plans id="vitalis" /></div>
        </div>
      </CurrencyScope>
    </section>
    <section className="editorial"><h2>How to choose</h2><p>For Elevate, consider who needs to practise and how often. For Vitalis, list the services you need to monitor and how quickly you need to detect an outage.</p></section>
    <Closing title="Try a product with your team." label="Explore the beta pilot" href="/beta-pilot/" />
  </>;
}
