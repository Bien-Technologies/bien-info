import { OG } from '@/data/site';
import { Closing } from '@/components/Editorial';
import { SearchTrail } from '@/components/SearchTrail';

const title = 'On-call incident response drill for an API outage';
const description = 'Run a tabletop exercise with an API failure, a missed alert and a shift handover. Practise writing a status update and checking recovery.';
const path = '/guides/incident-response-drill/';
const images = ['/editorial/customers-found-the-outage-first.png'];
export const metadata = { title: {absolute: title + ' | Bien'}, description, alternates: {canonical: path},
  openGraph: {...OG, title, description, url: path, images}, twitter: {card: 'summary_large_image', images} };

const moments = [
  ['monitoring', '09:00', 'A failed checkout', 'The home page loads. A test order reaches the payment step, but the checkout API returns an error message with a successful HTTP status.', 'Ask the responder which signal would catch the problem. Check the expected response content as well as the status code.'],
  ['alerting', '09:02', 'The opening alert goes unanswered', 'The primary responder has just finished a shift. The alert went to the old rota. The incoming responder has seen nothing.', 'Name the backup and the point at which they should be contacted. Record who actually acknowledges the alert.'],
  ['integrations', '09:05', 'The team channel is unavailable', 'The backup receives an email, but the usual team channel is inaccessible. Two colleagues begin investigating separately.', 'Agree on a working channel and one incident owner. Have both colleagues confirm the current owner and next check.'],
  ['incidents', '09:08', 'The handover', 'The incident owner needs to brief a colleague. Checkout fails for the test account. Browsing still works. The cause remains unknown.', 'Read back the affected task, current evidence and next action. Leave unverified explanations out of the handover.'],
  ['status', '09:10', 'Customers need an update', 'Example update: “Some customers cannot complete checkout. We’re investigating and will post another update by 09:25.”', 'Ask a colleague to read the message as a customer. Can they tell what is affected and when they will hear more?'],
  ['reporting', '09:18', 'The endpoint recovers', 'The response content looks normal again. The initial test order still fails. A second test order succeeds at 09:21.', 'Verify the original customer task before announcing recovery. Record the difference between the initial healthy response and the verified order.'],
];
export default function Drill() {
  return <>
    <SearchTrail parent={['Bien Vitalis', '/vitalis/']} title={title} path={path} />
    <div className="mint"><section className="workshop-lead">
      <div><a className="link" href="/vitalis/">← Bien Vitalis</a> <small className="beta-label">Beta</small>
        <h1>{title}</h1><p>Assign a responder, a facilitator and a communications lead. Read one event at a time.
        Use a test channel and fictional orders. All times below are examples.</p></div>
      <figure className="turn-map incident"><figcaption>Example timeline</figcaption>
        <blockquote>When did checkout work again?</blockquote>
        <ol><li>09:00<br/>Failure</li><li>09:18<br/>API healthy</li><li className="decision">09:21<br/>Order verified</li></ol>
      </figure>
    </section></div>
    {moments.map(([id,time,heading,text,task],i) =>
      <div key={id} className={i%2 ? 'wash' : ''}><section id={id} className="editorial exercise">
        <div><span className="kicker">{time}</span><h2>{heading}</h2></div>
        <div className="copy"><p>{text}</p><h3>Team decision</h3><p>{task}</p></div>
      </section></div>)}
    <section className="editorial"><h2>Debrief the exercise</h2><div className="copy">
      <p>Compare the time spent reaching a responder with the time spent verifying recovery.
      Assign one owner to correct the rota and one to improve the checkout test. Repeat the handover on the next shift.</p>
      <a href="/guides/website-uptime-monitoring/#calculator">Estimate your alert delay →</a>
    </div></section>
    <Closing title="Review your monitoring priorities with Bien Vitalis." href="/contact/?product=vitalis&type=demo" />
  </>;
}
