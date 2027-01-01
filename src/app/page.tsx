import { SITE, OG } from '@/data/site';
import { IndustryTiles } from '@/components/IndustryTiles';
import { visibleAgents } from '@/components/Agents';
import { ApprovalIllustration, Hexagons, Products } from '@/components/Brand';
const title = 'Bien Technologies | AI products for enterprises';
const description = 'Bien Elevate for AI roleplay and Bien Vitalis for uptime monitoring. Free forever to start, with no credit card required.';
const images = ['/og/bien-enterprise.png'];
export const metadata = {
  title: { absolute: title }, description,
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', title, description, url: '/', images },
  twitter: { card: 'summary_large_image', title, description, images },
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      {/* the name search engines show for this site */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.domain + '/',
      }) }} />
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
              <a className="btn" href="/pricing/">
                Start free
              </a>
              <a className="second" href="#products">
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
              We’re an enterprise AI product company. Each of our products is built for one important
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
              <h3><a href="/use-cases/">Are customers getting the same clear answer from every team?</a></h3>
              <p>Help people practise important conversations using your own policies and standards.</p>
            </dd>
          </div>
          <div>
            <dt>People leaders</dt>
            <dd>
              <h3><a href="/solutions/#managers">Do you know who needs coaching before a customer tells you?</a></h3>
              <p>See practice results, find the skill to work on and recommend what comes next.</p>
            </dd>
          </div>
          <div>
            <dt>Technology leaders</dt>
            <dd>
              <h3><a href="/use-cases/it-operations/">Would you know about an outage before your customers?</a></h3>
              <p>Find failures, alert the right person and keep everyone informed.</p>
            </dd>
          </div>
        </dl>
      </section>
      <div className="wash">
        <section className="editorial">
          <h2>How people review the work</h2>
          <div className="copy">
            <p>AI can suggest, draft and score. Your people can check the reason, change the result and decide what happens next.</p>
            <a href="/responsible-ai/">Security and human review →</a>
          </div>
        </section>
      </div>
      <div className="close">
        <section>
          <div>
            <h2>Join our beta pilot.</h2>
            <p>We’re inviting a small group of organisations to use Bien Elevate and Bien Vitalis early and help shape what comes next.</p>
          </div>
          <a className="btn" href="/contact/?type=pilot">
            Apply for the pilot
          </a>
        </section>
      </div>
    </>
  );
}
