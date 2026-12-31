import { Plans } from '@/components/Plans';
import { Closing } from '@/components/Editorial';

const title = 'Pricing and plans for Bien Elevate and Bien Vitalis';
const description = 'Start free with Bien Elevate or try Bien Vitalis with a free trial. Compare paid plans for AI roleplay and uptime monitoring and ask about pricing.';
export const metadata = {
  title, description, alternates: {canonical: '/pricing/'},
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
    <div className="product-pricing">
      <div className="rose"><Plans id="elevate" overview /></div>
      <div className="mint"><Plans id="vitalis" overview /></div>
    </div>
    <section className="editorial"><h2>How to choose</h2><p>For Elevate, consider who needs to practise and how often. For Vitalis, list the services you need to monitor and how quickly you need to detect an outage.</p></section>
    <Closing title="Try a product with your team." label="Explore the beta pilot" href="/beta-pilot/" />
  </>;
}
