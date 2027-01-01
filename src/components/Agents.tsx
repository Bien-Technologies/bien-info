import { productApprovals } from '@/data/productApprovals';
import { review } from '@/data/pilot';

const agents = [
  {enabled: true, title: 'Roleplay partner', text: 'Plays a customer, buyer or colleague so your team can practise a realistic conversation.', icon: 'M3 4h18v13H9l-6 4z M8 9h8 M8 12h4'},
  {id: 18, enabled: productApprovals[18], title: 'Practice coach', text: 'Asks questions after a session to help each person reflect on what to try next.', icon: 'M4 5h16v14H4z M9 10a3 3 0 1 1 3 3v1 M12 16v.1'},
  {id: 19, enabled: productApprovals[19], title: 'Feedback assistant', optional: true, text: 'Drafts follow-up feedback. A reviewer decides what the learner sees.', icon: 'M4 12l5 5L20 6'},
  {id: 20, enabled: productApprovals[20], title: 'Scenario assistant', text: 'Drafts practice scenarios for your team to review and edit.', icon: 'M4 4h16v16H4z M8 8h8 M8 12h5 M8 16h3'},
  {id: 21, enabled: productApprovals[21], title: 'Custom agents', text: 'Create agents for your own needs. By default, actions that change data in other tools require human approval. Your workspace can configure this policy.', icon: 'M3 7h6m4 0h8M3 17h10m4 0h4 M9 5h4v4H9z M13 15h4v4h-4z'}
];
export const visibleAgents = agents.filter(agent => agent.enabled || review);
export function Agents() {
  if (!visibleAgents.length) return null;
  return <section className="agents" id="agents">
    <h2>{visibleAgents.length === 1 ? 'Meet your AI roleplay partner' : 'Meet the AI agents in Bien Elevate'}</h2>
    <p>{visibleAgents.length === 1 ? 'Practise with a character who responds to what you say.' : 'Turn a call transcript into a scenario, rehearse with an AI partner and use coaching questions to plan another attempt.'}</p>
    <div className="agent-grid" data-count={visibleAgents.length}>{visibleAgents.map(agent =>
      <article key={agent.title} className={agent === agents[0] ? 'partner' : ''}>
        <div>
          <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d={agent.icon}/></svg>
          <h3>{agent.title} {agent.optional && <small className="beta-label">Optional</small>}</h3>
          <p>{agent.text}</p>
          {!agent.enabled && <small className="preview-gap">Awaiting confirmation · {agent.id}</small>}
        </div>
      </article>
    )}</div>
  </section>;
}

export function AgentReview() {
  const approved = agents.filter(a => a.enabled);
  return approved.length ? <ul>{approved.map(a => <li key={a.title}><b>{a.title}</b> {a.text}</li>)}</ul> : null;
}
