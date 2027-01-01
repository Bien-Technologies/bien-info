import { OG } from '@/data/site';
import { DelayCalculator } from '@/components/GuideTools';
import { SearchTrail } from '@/components/SearchTrail';
import { Closing, Intro, List } from '@/components/Editorial';

export const metadata = {
  title: { absolute: 'Uptime alert delay calculator and monitoring guide | Bien' },
  description: 'Estimate website monitoring alert delays from your check interval and delivery time. Test API response checks, escalation and recovery.',
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', url: '/guides/website-uptime-monitoring/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/guides/website-uptime-monitoring/' },
};

export default function UptimeGuide() {
  return (
    <>
      <SearchTrail parent={['Bien Vitalis', '/vitalis/']} title={metadata.title.absolute.replace(' | Bien', '')} path={metadata.alternates.canonical} />
      <Intro action={<a className="btn" href="#calculator">Calculate alert delay</a>} beta label="Bien Vitalis · Buyer’s guide" title="How to test a website uptime monitor">
        Test what happens when your website responds but
        customers can’t sign in. Follow the alert from a failed check to the person who confirms recovery.
      </Intro>
      <div className="mint">
        <section className="editorial">
          <h2>Start with a service that looks healthy</h2>
          <div className="copy">
            <p>Use a test environment and a test notification channel. Set up one check for the sign-in
              page and another for a test API that normally returns a known success message.</p>
            <p>Have the test API return “Sign-in unavailable” with HTTP status 200. Leave the page online.
              A status code check alone will miss the change. Check whether the response content rule catches it.</p>
          </div>
        </section>
      </div>
      <List title="Follow the alert across a shift change" rows={[
        { title: 'Measure the delay', detail: 'Record when the response changed, when the monitor detected it and when the alert arrived. The check interval describes part of the wait.' },
        { title: 'Test the backup route', detail: 'Agree on a test window with both responders. Leave the initial alert unacknowledged and check who receives it after the escalation interval.' },
        { title: 'Confirm recovery', detail: 'Restore the expected response. Ask the second responder to verify sign-in with a test account and compare that time with the recovery notification.' },
      ]} />
      <DelayCalculator />
      <div className="wash">
        <section className="editorial">
          <h2>Which check interval fits?</h2>
          <div className="copy">
            <p>A failure just after a five-minute check can go unnoticed for almost five minutes before
              the next scheduled check. Allow time for confirmation, delivery and acknowledgement when
              deciding how quickly your team needs to hear about a failed sign-in.</p>
            <p><a href="/guides/incident-response-drill/">Run the checkout outage drill →</a></p>
            <a href="/vitalis/">Explore uptime monitoring with Bien Vitalis →</a>
          </div>
        </section>
      </div>
      <section className="editorial">
        <h2>Questions to ask during a demo</h2>
        <ul className="buyer-questions">
          <li>Can you see why an alert was not sent?</li>
          <li>Who is contacted if nobody responds?</li>
          <li>Can you see which services are affected?</li>
        </ul>
      </section>
      <Closing title="See Bien Vitalis in a monitoring demo." href="/contact/?product=vitalis&type=demo" />
    </>
  );
}
