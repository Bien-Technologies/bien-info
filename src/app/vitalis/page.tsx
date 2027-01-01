import { ProductSeo } from '@/components/ProductSeo';
import { vitalisSignUpUrl, OG } from '@/data/site';
import { vitalisFree } from '@/data/trials';
import { ProductHighlights, ProductFeatures, ProductDetail } from '@/components/ProductFeatures';
import { CompactPlans } from '@/components/Plans';
import { listLanguages, vitalisLanguages } from '@/data/pilot';
import { Intro, Closing, More } from '@/components/Editorial';
export const metadata = {
  title: { absolute: 'Uptime monitoring and incident response | Bien Technologies' },
  description:
    'Start free with Bien Vitalis. Monitor websites, APIs and servers, trace alerts and coordinate incident response with your on-call team.',
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', url: '/vitalis/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/vitalis/' },
};
const exercises = [
  ['monitoring', 'Endpoint checks'],
  ['alerting', 'Escalation'],
  ['incidents', 'Coordination'],
  ['status', 'Status updates'],
  ['reporting', 'Incident review'],
  ['integrations', 'Notifications'],
];
export default function Vitalis() {
  return (
    <>
      <Intro
        beta
        label="Bien Vitalis"
        title="Find service problems early and respond together."
        visual={
          <figure className="on-call-art">
            <img className="rotation-art" src="/art/vitalis/on_call.webp" alt="An on-call alert passes to the next responder in the rotation." width={1920} height={800} />
            <img className="rotation-brand" src="/brand/vitalis-dark.webp" alt="Bien Vitalis" width={240} />
          </figure>
        }
        action={
          <div className="product-next">
            <a className="btn" href={vitalisSignUpUrl('vitalis')}>Start free ↗</a>
            <div><a href="/contact/?type=pilot&product=vitalis">Apply for the pilot</a>
              <a href="/contact/?product=vitalis&type=demo">Book a demo</a></div>
          </div>
        }
      >
        Catch a failed API call, alert the right person on call and keep customers informed as your team restores service.
      </Intro>
      <div className="mint" id="overview">
        <section className="editorial">
          <h2>Check the services your customers use</h2>
          <div className="copy">
            <p>
              A checkout page can load even when orders fail. Test the API calls behind the page and check the response at each step.
            </p>

            <a href="/blog/customers-found-the-outage-first/">How to find gaps in your website monitoring →</a>
          </div>
        </section>
      </div>
      <ProductHighlights product="vitalis" />
      <ProductFeatures product="vitalis" />
      <div className="plan-key"><p>Features marked <strong>Selected plans</strong> vary by plan. <a className="link" href="/contact/?type=information&amp;topic=plan&amp;product=vitalis">Ask us which plan fits your team.</a></p></div>
      <ProductDetail id={35} />
      <section className="practical-exercises">
        <h2>Practical exercises</h2>
        <nav aria-label="Practical exercises">
          {exercises.map(([id, title]) => <a key={id} id={id} href={'/guides/incident-response-drill/#' + id}>{title}</a>)}
          <a href="/use-cases/it-operations/">IT and operations</a>
          <a href="/use-cases/#it-operations">See all use cases</a>
        </nav>
      </section>
      <section id="pricing" className="vitalis-pricing" aria-labelledby="pricing-heading">
        <h2 id="pricing-heading">Bien Vitalis plans</h2>
        <p>{vitalisFree}</p>
        <CompactPlans id="vitalis" />
        <a className="btn" href={vitalisSignUpUrl('vitalis-pricing')}>Start free ↗</a>
        <a className="second" href="/pricing/#vitalis">Compare plans</a>
        <p>Available in {listLanguages(vitalisLanguages)}.</p>
      </section>
      <div id="faq" className="wash">
        <More
          title="Planning a pilot"
          items={[
            [
              'Which checks should we include?',
              'Choose a website or API your customers rely on. Check its availability, response time and expected content.',
            ],
            [
              'Does Vitalis provide application performance monitoring?',
              'Vitalis focuses on availability, alerts and incident response. You can use it alongside your tools for application tracing, log analysis and infrastructure metrics.',
            ],
            [
              'How do we validate escalation?',
              'Use a test endpoint and a planned interruption. Leave an alert unacknowledged, verify that the backup receives it and check the recovery record.',
            ],
          ]}
        />
      </div>
      <section className="guide-row">
        <p><strong>Buyer’s guide</strong> · Check monitoring coverage, alert timing and escalation before choosing a plan.</p>
        <div className="copy">
          <a href="/guides/website-uptime-monitoring/">Test a website uptime monitor →</a>
        </div>
      </section>
      <ProductSeo id="vitalis" />
      <Closing
        title="Review monitoring coverage and escalation rules."
        label="Request a technical review"
        href="/contact/?product=vitalis&type=technical"
      />
    </>
  );
}
