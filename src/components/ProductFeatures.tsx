import { review } from '@/data/pilot';
import { productApprovals, type ProductApproval } from '@/data/productApprovals';
import './product-features.css';

type Product = 'elevate' | 'vitalis';
type Line = { text: string; id?: ProductApproval; selected?: boolean };
type Point = Line & { title: string; path: string };
const points: Record<Product, Point[]> = {
  elevate: [
    {id: 1, title: 'Two checks on each score', text: 'For scored practice, Elevate checks each criterion twice. A reviewer resolves significant differences.', path: 'M8 4H3v17h13v-3M8 3h13v14H8z M11 10l2 2 5-5'},
    {id: 2, title: 'Based on what was said', text: 'Positive ratings need a quote from the learner’s own words.', path: 'M10 6H4v6h5q0 4-5 6M21 6h-6v6h5q0 4-5 6'},
    {id: 3, title: 'Open to appeal', text: 'A learner can ask another reviewer to look at their result.', path: 'M3 9l5-5M3 9l5 5M4 9h10a6 6 0 010 12H9'},
    {id: 4, title: 'Clear about access', text: 'Learners can see who has opened their practice data.', path: 'M2 12Q12-3 22 12Q12 27 2 12Z M15 12a3 3 0 11-6 0 3 3 0 016 0'},
  ],
  vitalis: [
    {id: 22, title: 'See why an alert was sent', text: 'See which rule matched, who was notified or why an alert was held back.', path: 'M3 17l2-4v-3a7 7 0 0114 0v3l2 4H3M10 20q2 3 4 0'},
    {id: 23, title: 'Prepare regulatory reports', selected: true, text: 'Draft NIS2, DORA and CERT-In incident reports and follow their deadlines. Your team reviews and submits them.', path: 'M5 3h9l5 5v13H5zM14 3v5h5M9 12h6M9 16h4'},
    {id: 24, title: 'Keep planned work clear', text: 'Approve planned changes, schedule maintenance and record downtime.', path: 'M3 5h18v16H3zM8 3v4M16 3v4M3 10h18M9 15l2 2 4-4'},
  ],
};
const groups: Record<Product, Record<string, Line[]>> = {
  elevate: {
    Practise: [
      {text: 'Practise by text or voice with an AI character.'},
      {id: 5, text: 'Interrupt the AI partner during a voice conversation.'},
      {id: 6, text: 'Replay the conversation to see when the character’s mood changed.'},
      {id: 7, text: 'Ask for a hint during guided practice.'},
    ],
    Improve: [
      {text: 'Review your score, criteria and transcript.'},
      {id: 8, text: 'Retry a difficult moment with an AI coach.'},
      {id: 9, text: 'Reflect with coaching questions after a session.'},
      {id: 10, text: 'Managers can follow up on how people used the skill at work.'},
    ],
    Create: [
      {id: 11, text: 'Define the situation, the learner’s goals and how you will assess their response.'},
      {id: 12, text: 'Draft a scenario from documents or call transcripts you have permission to use.'},
      {id: 13, text: 'Ask a colleague to approve a scenario before it is published.'},
    ],
    Manage: [
      {text: 'Assign practice and see which sessions need a review.'},
      {id: 14, text: 'Build practice paths with lessons, roleplays and due dates.'},
      {id: 15, text: 'Compare skills across your team to decide where coaching will help.'},
      {id: 16, text: 'Export reports to CSV, Excel or PDF.'},
      {id: 17, text: 'Configure single sign-on and SCIM user provisioning.', selected: true},
    ],
  },
  vitalis: {
    Monitor: [
      {text: 'Check websites and APIs for availability, response time and expected content.'},
      {id: 25, text: 'Test a sequence of API calls, such as signing in and retrieving an order.'},
      {id: 26, text: 'Track certificates, domains and DNS. Detect when a scheduled job misses a check-in.'},
      {id: 27, text: 'Track CPU, memory and disk use on connected servers.'},
    ],
    Alert: [
      {id: 28, text: 'Send alerts by email, Slack, Microsoft Teams or webhook.'},
      {id: 29, text: 'Set on-call schedules, cover and escalation.', selected: true},
      {id: 30, text: 'Group related alerts and silence planned work.'},
    ],
    Respond: [
      {text: 'Record who acknowledged an incident and follow its timeline.'},
      {id: 31, text: 'Write post-incident reviews with follow-up actions.'},
      {id: 32, text: 'Publish a status page for your customers.'},
    ],
    Improve: [
      {id: 33, text: 'Set service level objectives and schedule reports.'},
      {id: 34, text: 'Import monitors from supported export files.'},
    ],
  },
};

const visible = ({id}: Line) => !id || review || productApprovals[id];

function Labels({id, selected}: Pick<Line, 'id' | 'selected'>) {
  return <>
    {selected && <small className="beta-label">Selected plans</small>}
    {id && !productApprovals[id] && <small className="preview-gap">Awaiting confirmation · {id}</small>}
  </>;
}

export function ProductHighlights({product}: {product: Product}) {
  const items = points[product].filter(visible);
  if (!items.length) return null;
  const elevate = product === 'elevate';
  return <section className="product-highlights">
    <h2>{elevate ? 'Feedback your team can check and question' : 'Trace an alert from the check to the response'}</h2>
    {elevate && <p>Bien Elevate shows what a score is based on and gives people a say in the result.</p>}
    <div className="feature-points">{items.map(point =>
      <article key={point.id}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" aria-hidden="true"><path d={point.path} /></svg>
        <h3>{point.title}</h3>
        <p>{point.text}</p>
        <Labels {...point} />
      </article>)}</div>
    {items.some(item => item.id === 23) && <p><small>Report templates support your process and are not legal advice.</small></p>}
  </section>;
}

export function ProductFeatures({product}: {product: Product}) {
  const items = Object.entries(groups[product]).map(([title, lines]) => ({title, lines: lines.filter(visible)})).filter(group => group.lines.length);
  if (!items.length) return null;
  return <section className="product-features">
    <h2>What you can do with Bien {product === 'elevate' ? 'Elevate' : 'Vitalis'}</h2>
    <p>Available features depend on your plan, workspace settings and role.</p>
    <div className="feature-groups">{items.map(({title,lines}) =>
      <div key={title}>
        <h3>{title}</h3>
        <ul>{lines.map(line => <li key={line.text}>{line.text} <Labels {...line} /></li>)}</ul>
      </div>)}</div>
  </section>;
}

const details = {
  35: ['AI help during an incident', 'With AI assistance enabled, your team can draft customer updates and post-incident reviews. A person reviews the draft before sharing it.'],
  36: ['How Bien Elevate scores practice', 'For scored practice, Elevate checks each criterion twice, changing the order of the checks. Positive ratings need a quote from the learner. When the two assessments differ in an important way, a person decides. A learner can ask another reviewer to look at their result.'],
  37: ['Your data', 'Learners can download their data, ask for it to be deleted and see who has opened it.'],
};

export function ProductDetail({id}: {id: keyof typeof details}) {
  if (!review && !productApprovals[id]) return null;
  const [heading, text] = details[id];
  return <section className="editorial product-detail">
    <h2>{heading}</h2>
    <div><p>{text}</p><Labels id={id} selected={id===35} /></div>
  </section>;
}
