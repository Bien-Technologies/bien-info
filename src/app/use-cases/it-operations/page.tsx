import { vitalisSignUpUrl, OG } from '@/data/site';
import { CaseBreadcrumb } from '@/components/SearchTrail';
import { Intro } from '@/components/Editorial';
import { outage } from '@/data/useCases';

const title = 'Website outage and incident response | Bien';
const description = 'Find service failures, alert the right person and keep customers informed. See how IT and operations teams use Bien Vitalis.';
const images = [{url: '/og/bien-vitalis-on-call.png', width: 1200, height: 630, alt: 'Bien Vitalis on-call alerting'}];
export const metadata = {
  title: {absolute:title}, description, alternates: {canonical:outage.href},
  openGraph: {...OG, title, description, url:outage.href, images},
  twitter: {card: 'summary_large_image',title,description,images},
};

function Actions() {
  return <div className="actions">
    <a className="btn" href={vitalisSignUpUrl('it-operations')}>Start free</a>
    <a className="second" href="/contact/?product=vitalis&type=demo&industry=it-operations">Book a demo</a>
  </div>;
}

export default function Operations() {
  return <>
    <CaseBreadcrumb path={outage.href} title={outage.name} />
    <Intro beta label="Bien Vitalis" title={outage.text} action={<Actions />}
      visual={<figure className="on-call-art">
        <img className="rotation-art" src="/art/vitalis/on_call.webp" alt="An alert passes to the next responder in the on-call rotation." width={1920} height={800} />
        <img className="rotation-brand" src="/brand/vitalis-dark.webp" alt="Bien Vitalis" width={240} />
      </figure>}>
      The home page loads, but payments fail. The alert goes to someone who has finished their shift. Customers wait for an update.
    </Intro>
    <div className="mint"><section className="editorial">
      <h2>What goes wrong today</h2>
      <ul>
        <li>Checks pass while an important customer task fails.</li>
        <li>An alert is missed, and nobody knows why.</li>
        <li>Three people investigate, but nobody leads.</li>
        <li>Customers hear nothing until the problem is fixed.</li>
      </ul>
    </section></div>
    <section className="editorial">
      <h2>How Bien Vitalis helps</h2>
      <div className="copy">
        <ul>
          <li>Check websites, APIs and journeys with several steps.</li>
          <li>See where an alert went or why it was held back.</li>
          <li>Assign roles and follow one incident timeline.</li>
          <li>Publish updates on a status page.</li>
          <li>See which connected services are affected.</li>
        </ul>
        <a href="/vitalis/">Explore Bien Vitalis →</a>
      </div>
    </section>
    <div className="wash"><section className="editorial">
      <h2>For leaders</h2>
      <div className="copy">
        <p>When you ask what happened, your team can show the timeline, the decisions and the follow-up actions.</p>
        <h3>Reporting <small className="beta-label">Enterprise</small></h3>
        <p>Prepare NIS2, DORA and CERT-In report drafts for your team to review and submit. Drafts are not legal advice.</p>
      </div>
    </section></div>
    <section className="editorial">
      <h2>Start with one service</h2>
      <div className="copy">
        <p>Choose one service your customers depend on. Monitor it, run a practice incident and review the response.</p>
        <a href="/guides/website-uptime-monitoring/">Website monitoring guide →</a>
        <a href="/guides/incident-response-drill/">Incident response drill →</a>
        <a href="/blog/customers-found-the-outage-first/">How to find gaps in your website monitoring →</a>
        <Actions />
      </div>
    </section>
  </>;
}
