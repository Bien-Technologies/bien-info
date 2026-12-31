import { Plans } from '@/components/Plans';
import { review, listLanguages, vitalisLanguages } from '@/data/pilot';
import { Intro, Closing, More } from '@/components/Editorial';
export const metadata = {
  title: 'Website and API uptime monitoring with Bien Vitalis',
  description:
    'Monitor website uptime and API responses with Bien Vitalis. Route alerts to on-call teams, coordinate incident response and publish status updates.',
  openGraph: { type: 'website', siteName: 'Bien Technologies', url: '/vitalis/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/vitalis/' },
};
const incidentHelp = false;
const topics = [
  [
    'monitoring',
    'Endpoint monitoring',
    'Configure checks for the endpoints your customers depend on. For HTTP services, specify the status code or response content that indicates success.',
    'For example, a payment API may return an error in the response body even when the HTTP status is 200.',
  ],
  [
    'alerting',
    'On-call escalation',
    'Use the on-call schedule to identify the first responder. Set an escalation interval for alerts that remain unacknowledged.',
    'Test the handover between shifts, including backup coverage.',
  ],
  [
    'incidents',
    'Incident coordination',
    'The incident record shows who acknowledged the issue and when. Use it to coordinate the investigation and document recovery.',
    'Verify the affected customer task before closing the incident.',
  ],
  [
    'status',
    'Public status updates',
    'Publish the affected service, the impact on customers and the time of the next update. Keep investigation notes in the internal record.',
    'Distinguish the next update time from an estimated recovery time.',
  ],
  [
    'reporting',
    'Incident review',
    'Compare the time of the first failed check with acknowledgement and recovery. This separates delays in reaching a responder from time spent restoring service.',
    'Use that distinction to decide whether to change the escalation policy or the recovery procedure.',
  ],
  [
    'integrations',
    'Notification channels',
    'Select a supported destination for each team and test delivery with the person on call. Confirm the backup route if the primary channel is unavailable.',
    'Ask the responder to acknowledge the alert, so everyone knows it was seen.',
  ],
];
export default function Vitalis() {
  return (
    <>
      <Intro
        beta
        label="Bien Vitalis"
        title="Uptime monitoring and incident response."
        visual={
          <figure className="on-call-art">
            <img className="rotation-art" src="/art/vitalis/on_call.webp" alt="An on-call alert passes to the next responder in the rotation." width={1920} height={800} />
            <img className="rotation-brand" src="/brand/vitalis-dark.webp" alt="Bien Vitalis" width={240} />
          </figure>
        }
        action={
          <div className="product-next">
            <a className="btn" href="/contact/?type=pilot&product=vitalis">Apply for the pilot</a>
            <div><a href="https://www.bienvitalis.com/sign-up">Start a free trial ↗</a>
              <a href="/contact/?product=vitalis&type=demo">Book a demo</a></div>
          </div>
        }
      >
        Bien Vitalis checks websites and APIs, routes alerts to on-call teams and records how incidents
        progress from acknowledgement to recovery.
      </Intro>
      <div className="mint" id="overview">
        <section className="editorial">
          <h2>Check the services your customers use</h2>
          <div className="copy">
            <p>
              Monitor important steps such as sign-in and payment, as well as your homepage.
            </p>

            <a href="/blog/customers-found-the-outage-first/">Read the monitoring guide →</a>
          </div>
        </section>
      </div>
      {(incidentHelp || review) && <section className="editorial"><h2>AI help during an incident</h2><div><p>Bien Vitalis can draft an incident note or suggest an acknowledgement. A person approves it.</p>{!incidentHelp && <small className="preview-gap">Awaiting confirmation</small>}</div></section>}
      <section className="steps">
        {topics.map(([id, title, text, question]) => (
          <div id={id} key={id}>
            <h2>{title}</h2>
            <div>
              <p>{text}</p>
              <p>{question}</p>
                <p><a className="link" href={'/guides/incident-response-drill/#' + id}>
                  Try the {title.toLowerCase()} exercise →
                </a></p>
            </div>
          </div>
        ))}
      </section>
      <section className="editorial"><h2>Available languages</h2>
        <p>Bien Vitalis supports {listLanguages(vitalisLanguages)}.</p>
      </section>
      <Plans id="vitalis" />
      <div id="faq" className="wash">
        <More
          title="Planning a pilot"
          items={[
            [
              'Which checks should we include?',
              'Start with an HTTP response check and a TLS certificate check for the same service. Confirm which additional checks your workspace supports.',
            ],
            [
              'Does Vitalis provide application performance monitoring?',
              'Vitalis focuses on availability, alerts and incident response. You can use it alongside your tools for application tracing, log analysis and infrastructure metrics.',
            ],
            [
              'How do we validate escalation?',
              'Use a test endpoint and a planned interruption. Leave the first alert unacknowledged, verify that the backup receives it and check the recovery record.',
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
      <Closing
        title="Review monitoring coverage and escalation rules."
        label="Request a technical review"
        href="/contact/?product=vitalis&type=technical"
      />
    </>
  );
}
