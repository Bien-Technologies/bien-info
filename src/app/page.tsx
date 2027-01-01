import { IndustryTiles } from '@/components/IndustryTiles';
import { visibleAgents } from '@/components/Agents';
import { ApprovalIllustration, Hexagons, Products } from '@/components/Brand';
const title = 'Bien Technologies | AI products for enterprises';
const description = 'Explore AI roleplay for workplace conversations with Bien Elevate and uptime monitoring with Bien Vitalis. Apply for the Bien Technologies beta pilot.';
const images = ['/og/bien-enterprise.png'];
export const metadata = {
  title: { absolute: title }, description,
  openGraph: { type: 'website', siteName: 'Bien Technologies', title, description, url: '/', images },
  twitter: { card: 'summary_large_image', title, description, images },
  alternates: { canonical: '/' },
};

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
              Bien Technologies creates software with AI agents that help organisations develop their teams,
              run dependable services and make better decisions.
            </p>
            <div className="actions">
              <a className="btn" href="#products">
                Explore our products
              </a>
              <a className="second" href="/beta-pilot/">
                Join the beta pilot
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
          <p>Our agents help with everyday tasks and suggest the next step. When an action needs approval, a person decides.</p>
          {visibleAgents.length >= 2 && <a className="agent-link" href="/solutions/#ai-agents">Meet the agents in Bien Elevate →</a>}
        </section>
      </div>
      <Products />
      <div id="about">
        <Hexagons />
        <section>
          <div>
            <h2>About Bien Technologies</h2>
            <p>
              We're an enterprise AI product company. Each of our products is built for one important
              area of business, and all of them share the same standards for security and ease of use.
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
      <IndustryTiles />
      <section id="who">
        <h2>Priorities for enterprise leaders</h2>
        <dl>
          <div>
            <dt>Business leaders</dt>
            <dd>
              <h3>Where can we improve the customer experience?</h3>
              <p>
                Our products help you decide where to invest in team training and where to improve service reliability.</p>
            </dd>
          </div>
          <div>
            <dt>People leaders</dt>
            <dd>
              <h3>Where do teams need more practice?</h3>
              <p>
                With Bien Elevate, managers can review team practice sessions and recommend what each person should practise next.</p>
            </dd>
          </div>
          <div>
            <dt>Technology leaders</dt>
            <dd>
              <h3>How do we keep services running well?</h3>
              <p>Bien Vitalis helps you route alerts to the person on call and check who has acknowledged an incident.</p>
            </dd>
          </div>
        </dl>
      </section>
      <div className="wash">
        <section className="editorial">
          <h2>How people review the work</h2>
          <div className="copy">
            <p>In Bien Elevate, teams can review feedback after a practice conversation. In Bien Vitalis, the person on call can acknowledge an alert and follow the response through to recovery.</p>
            <p>When an action needs approval, a person decides whether to proceed.</p>
            <a href="/responsible-ai/">Security and human review →</a>
          </div>
        </section>
      </div>
      <div className="close">
        <section>
          <div>
            <h2>Join our beta pilot.</h2>
            <p>We're inviting a small group of organisations to use Bien Elevate and Bien Vitalis early and help shape what comes next.</p>
          </div>
          <a className="btn" href="/contact/?type=pilot">
            Apply for the pilot
          </a>
        </section>
      </div>
    </>
  );
}
