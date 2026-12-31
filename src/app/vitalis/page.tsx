import { Intro, Closing, More } from '@/components/Editorial';
export const metadata = {
  title: 'Website and API uptime monitoring with Bien Vitalis',
  description:
    'Monitor website uptime and API responses with Bien Vitalis. Route alerts to on-call teams, coordinate incident response and publish status updates.',
  openGraph: { type: 'website', siteName: 'Bien Technologies', url: '/vitalis/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/vitalis/' },
};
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
    'A delivery attempt alone does not confirm that a responder saw the alert.',
  ],
];
export default function Vitalis() {
  return (
    <>
      <Intro
        beta
        label="Bien Vitalis"
        title="Uptime monitoring and incident response."
        action={
          <>
            <a className="btn" href="https://www.bienvitalis.com/">
              Visit Bien Vitalis
            </a>
            <a className="second" href="/contact/?product=vitalis&type=demo">
              Book a demo
            </a>
          </>
        }
        visual={
          <div className="vmark">
            <img src="/brand/vitalis-mark.png" srcSet="/brand/vitalis-mark.svg 2x" alt="Bien Vitalis" />
          </div>
        }
      >
        Bien Vitalis checks websites and APIs, routes alerts to on-call teams and records how incidents
        progress from acknowledgement to recovery.
      </Intro>
      <div className="mint" id="overview">
        <section className="editorial">
          <h2>A portal can load while sign-in fails</h2>
          <div className="copy">
            <p>
              A successful request to the home page only confirms that page responded. A separate check on the
              authentication endpoint can reveal a failure that prevents customers from signing in.
            </p>
            <a href="/blog/customers-found-the-outage-first/">Read the monitoring guide →</a>
          </div>
        </section>
      </div>
      <section className="steps">
        {topics.map(([id, title, text, question]) => (
          <div id={id} key={id}>
            <h2>{title}</h2>
            <div>
              <p>{text}</p>
              <b>{question}</b>
                <p><a className="link" href={'/guides/incident-response-drill/#' + id}>
                  Try the {title.toLowerCase()} exercise →
                </a></p>
            </div>
          </div>
        ))}
      </section>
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
              'No. Vitalis monitors service availability. Application tracing, log analysis and infrastructure metrics are outside its scope.',
            ],
            [
              'How do we validate escalation?',
              'Use a test endpoint and a planned interruption. Leave the first alert unacknowledged, verify that the backup receives it and check the recovery record.',
            ],
          ]}
        />
      </div>
      <section className="editorial">
        <h2>Buyer’s guide</h2>
        <div className="copy">
          <a href="/guides/website-uptime-monitoring/">How to test a website uptime monitor →</a>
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
