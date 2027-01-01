import { FeatureGroups } from './FeatureGroups';
import { review } from '@/data/pilot';
import { productApprovals, type ProductApproval } from '@/data/productApprovals';
import './product-features.css';

type Product = 'elevate' | 'vitalis';
type Line = { text: string; id?: ProductApproval; selected?: boolean; enterprise?: boolean };
type Point = Line & { title: string; path: string };
const points: Record<Product, Point[]> = {
  elevate: [
    {id: 1, title: 'Two checks on each score', text: 'For scored practice, Elevate checks each criterion twice. A reviewer resolves significant differences.', path: 'M8 4H3v17h13v-3M8 3h13v14H8z M11 10l2 2 5-5'},
    {id: 2, title: 'Based on what was said', text: 'Positive ratings need a quote from the learner’s own words.', path: 'M10 6H4v6h5q0 4-5 6M21 6h-6v6h5q0 4-5 6'},
    {id: 3, title: 'Open to appeal', text: 'A learner can ask another reviewer to look at their result.', path: 'M3 9l5-5M3 9l5 5M4 9h10a6 6 0 010 12H9'},
    {id: 4, title: 'Clear about access', text: 'Learners can see who has opened their practice data.', path: 'M2 12Q12-3 22 12Q12 27 2 12Z M15 12a3 3 0 11-6 0 3 3 0 016 0'},
  ],
  vitalis: [
    {id: 22, title: 'Clear alert history', text: 'See where an alert went or why it was held back.', path: 'M3 17l2-4v-3a7 7 0 0114 0v3l2 4H3M10 20q2 3 4 0'},
    {id: 'dependencyMap', title: 'See what is affected', text: 'Keep services and their dependencies on one map.', path: 'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4'},
    {id: 24, title: 'Plan changes together', text: 'Put changes, approvals and freezes on one calendar.', path: 'M3 5h18v16H3zM8 3v4M16 3v4M3 10h18M9 15l2 2 4-4'},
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
      {id: 'providerStatus', text: 'Follow your cloud and payment providers’ status'},
      {id: 'draftCheck', text: 'Draft a check from plain language', selected: true},
      {id: 'internalChecks', text: 'Run checks inside your network', selected: true},
      {id: 'browserJourneys', text: 'Browser journeys', enterprise: true},
    ],
    Alert: [
      {id: 28, text: 'Send alerts by email, Slack, Microsoft Teams or webhook.'},
      {id: 29, text: 'Set on-call schedules, cover and escalation.', selected: true},
      {id: 30, text: 'Group related alerts and silence planned work.'},
      {id: 'alertIntake', text: 'Receive alerts from your existing monitoring tools'},
      {id: 'routeTest', text: 'Test which route an alert would take'},
    ],
    Respond: [
      {text: 'Record who acknowledged an incident and follow its timeline.'},
      {id: 31, text: 'Write post-incident reviews with follow-up actions.'},
      {id: 32, text: 'Publish a status page for your customers.', selected: true},
      {id: 'incidentRoles', text: 'Assign incident roles'},
      {id: 'aiInvestigation', text: 'Investigate with AI', selected: true},
      {id: 'privateStatus', text: 'Private status pages and custom domains', selected: true},
    ],
    Improve: [
      {id: 33, text: 'Set service level objectives and schedule reports.'},
      {id: 23, text: 'NIS2, DORA and CERT-In report drafts', enterprise: true},
      {id: 'downtimeRecord', text: 'Downtime record'},
      {id: 'wallboards', text: 'Wallboards'},
      {id: 'clientWorkspaces', text: 'Client workspaces for service providers', selected: true},
      {id: 'apiAndCli', text: 'Public API and command line tool'},
    ],
  },
};

const visible = ({id}: Pick<Line, 'id'>) => !id || review || productApprovals[id];

function Labels({id, selected, enterprise}: Omit<Line, 'text'>) {
  return <>
    {selected && <small className="beta-label">Selected plans</small>}
    {enterprise && <small className="beta-label">Enterprise</small>}
    {id && !productApprovals[id] && <small className="preview-gap">Awaiting confirmation · {id}</small>}
  </>;
}

export function ProductHighlights({product}: {product: Product}) {
  const items = points[product].filter(visible);
  if (!items.length) return null;
  const elevate = product === 'elevate';
  return <section className="product-highlights">
    <h2>{elevate ? 'Feedback your team can check and question' : 'Know why an alert was sent, and why it wasn’t'}</h2>
    {elevate && <p>Bien Elevate shows what a score is based on and gives people a say in the result.</p>}
    <div className="feature-points">{items.map(point =>
      <article key={point.id}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" aria-hidden="true"><path d={point.path} /></svg>
        <h3>{point.title}</h3>
        <p>{point.text}</p>
        <Labels {...point} />
      </article>)}</div>
  </section>;
}

export function ProductFeatures({product}: {product: Product}) {
  const items = Object.entries(groups[product]).map(([title, lines]) => ({title, lines: lines.filter(visible)})).filter(group => group.lines.length);
  if (!items.length) return null;
  return <section className="product-features">
    <h2>What you can do with Bien {product === 'elevate' ? 'Elevate' : 'Vitalis'}</h2>
    <p>Available features depend on your plan, workspace settings and role.</p>
    <FeatureGroups expandDesktop={product === 'vitalis'}>{items.map(({title,lines}, index) =>
      <details key={title} open={index === 0}>
        <summary>{title}</summary>
        <ul>{lines.map(line => <li key={line.text}>{line.text} <Labels {...line} /></li>)}</ul>
        {lines.some(line => line.id === 23) && <p><small>Report templates support your process and are not legal advice.</small></p>}
      </details>)}</FeatureGroups>
    {product === 'vitalis' && visible({id: 'integrations'}) &&
      <p>Works with Slack, Microsoft Teams, Google Chat, Discord, PagerDuty, ServiceNow, Jira Service Management, Datadog, Splunk and webhooks.</p>}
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
