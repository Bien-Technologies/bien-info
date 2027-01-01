import { productApprovals } from '@/data/productApprovals';
import { review } from '@/data/pilot';

const agents = [
  {enabled: true, title: 'Roleplay partner', text: 'Plays a customer, buyer or colleague.', icon: 'M3 4h18v13H9l-6 4z M8 9h8 M8 12h4'},
  {id: 18, enabled: productApprovals[18], title: 'Practice coach', text: 'Asks questions that help you plan another attempt.', icon: 'M4 5h16v14H4z M9 10a3 3 0 1 1 3 3v1 M12 16v.1'},
  {id: 19, enabled: productApprovals[19], title: 'Feedback assistant', optional: true, text: 'Drafts feedback for a reviewer to check.', icon: 'M4 12l5 5L20 6'},
  {id: 20, enabled: productApprovals[20], title: 'Scenario assistant', text: 'Drafts practice for your team to edit.', icon: 'M4 4h16v16H4z M8 8h8 M8 12h5 M8 16h3'},
  {id: 21, enabled: productApprovals[21], title: 'Custom agents', text: 'Create your own. By default, a person approves changes in outside tools.', icon: 'M3 7h6m4 0h8M3 17h10m4 0h4 M9 5h4v4H9z M13 15h4v4h-4z'}
];
export const visibleAgents = agents.filter(agent => agent.enabled || review);
export function Agents() {
  return <section id="ai-agents">
    <h2 id="agents">Meet the AI agents in Bien Elevate</h2>
    <ul className="el-agents">{visibleAgents.map(agent =>
      <li key={agent.title}>
        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d={agent.icon}/></svg>
        <strong>{agent.title}</strong><span>{agent.text}</span>
      </li>
    )}</ul>
  </section>;
}

export function AgentReview() {
  const approved = agents.filter(a => a.enabled);
  return approved.length ? <ul>{approved.map(a => <li key={a.title}><b>{a.title}</b> {a.text}</li>)}</ul> : null;
}
