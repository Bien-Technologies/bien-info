import { ApprovalIllustration, Hexagons, Products } from '@/components/Brand';
export const metadata = { title: { absolute: 'Bien Technologies | AI roleplay and uptime monitoring' }, openGraph: { type: 'website', siteName: 'Bien Technologies', url: '/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/' } };
export default function Home() {
  return (
    <>
      <div className="lead">
        <section className="hero">
          <div>
            <h1>
              <span>AI products</span> <span>built for the way</span> <em>enterprises work.</em>
            </h1>
            <p>
              Bien Technologies helps teams prepare for complex customer conversations and keep digital
              services available.
            </p>
            <div className="actions">
              <a className="btn" href="#products">
                Explore our products
              </a>
              <a className="second" href="/contact/?type=demo">
                Book a demo
              </a>
            </div>
          </div>
          <ApprovalIllustration />
        </section>
      </div>
      <div id="belief">
        <section>
          <h2>
            AI agents for enterprise work, <em>with people in control.</em>
          </h2>
        </section>
      </div>
      <Products />
      <div id="about">
        <Hexagons />
        <section>
          <div>
            <h2>About Bien Technologies</h2>
            <p>
              Bien Technologies builds enterprise AI software for workforce development and digital service
              reliability.
            </p>
          </div>
          <div className="aims">
            <h3>Our mission</h3>
            <p>To build AI products that enterprises can rely on every day.</p>
            <h3>Our vision</h3>
            <p>A future where every organisation can use AI with confidence.</p>
          </div>
          <a href="/company/">More about us</a>
        </section>
      </div>
      <section id="who">
        <h2>Priorities for enterprise leaders</h2>
        <dl>
          <div>
            <dt>Business leaders</dt>
            <dd>
              <h3>What disrupts the customer experience?</h3>
              <p>
                Review recurring complaints alongside service interruptions to decide where to invest in
                training or reliability.
              </p>
            </dd>
          </div>
          <div>
            <dt>People leaders</dt>
            <dd>
              <h3>Where do teams need more practice?</h3>
              <p>
                Use session feedback to focus coaching on specific skills, such as clarifying a customer’s
                objection.
              </p>
            </dd>
          </div>
          <div>
            <dt>Technology leaders</dt>
            <dd>
              <h3>Who responds when a service fails?</h3>
              <p>Route alerts to the on-call team and track who acknowledged each incident.</p>
            </dd>
          </div>
        </dl>
      </section>
      <div className="close">
        <section>
          <h2>See how Bien Elevate and Bien Vitalis work.</h2>
          <a className="btn" href="/contact/?type=demo">
            Book a demo
          </a>
        </section>
      </div>
    </>
  );
}
