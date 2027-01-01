import { OG } from '@/data/site';
import { Intro } from '@/components/Editorial';
import { Products } from '@/components/Brand';
export const metadata = {
  title: 'Our company and mission',
  description: 'Learn about Bien Technologies, our mission and the principles behind our AI roleplay and uptime monitoring products, Bien Elevate and Bien Vitalis.',
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', url: '/company/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/company/' },
};
export default function Company() {
  return (
    <>
      <Intro
        label="Company"
        title="About Bien Technologies"
        action={
          <a href="#products" className="btn">
            Explore our products
          </a>
        }
      >
        Bien Technologies builds enterprise AI software for workforce development and digital service
        reliability. Both products are in beta. Bien Elevate supports conversation practice and coaching. Bien Vitalis monitors service
        availability and helps on-call teams manage incidents.
      </Intro>
      <div className="ink">
        <section className="pair">
          <div>
            <h2>Our mission</h2>
            <p>To build AI products that enterprises can rely on every day.</p>
          </div>
          <div>
            <h2>Our vision</h2>
            <p>A future where every organisation can use AI with confidence.</p>
          </div>
        </section>
      </div>
      <section className="editorial">
        <h2>Human oversight</h2>
        <div className="copy">
          <h3>
            When a decision requires approval, an authorised person reviews the recommendation and decides
            whether to proceed.
          </h3>
          <a href="/responsible-ai/">Security and responsible AI →</a>
        </div>
      </section>
      <div className="ruled">
        <Products />
      </div>
    </>
  );
}
