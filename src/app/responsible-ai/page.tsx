import { OG } from '@/data/site';
import { ProductDetail } from '@/components/ProductFeatures';
import { RecordingNotice, scoring } from '@/components/ElevateScreens';
import { AgentReview } from '@/components/Agents';
import { Intro, Closing } from '@/components/Editorial';
export const metadata = {
  title: 'Security and responsible AI',
  description:
    'Review workspace access, data separation, AI providers, decision records and human approval in Bien Elevate and Bien Vitalis before a technical review.',
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', url: '/responsible-ai/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/responsible-ai/' },
};
const topics = [
  [
    'Who can access your workspace?',
    'Access to an evaluation depends on the workspace and the reviewer’s permissions. Learners cannot sign off on their own evaluations.',
    'Vitalis separates permissions to view incidents, manage them and approve post-incident reports.',
    'Confirm the roles assigned to learners, managers, responders and administrators, including any support access.',
  ],
  [
    'How is customer data separated?',
    'Workspace access rules restrict which practice feedback a user can retrieve.',
    'The active workspace determines which incident records and post-incident reports a user can access.',
    'Workspace separation is logical. Verify storage locations, backups, exports and privileged access separately.',
  ],
  [
    'How does provider selection work?',
    'Elevate uses the configured model provider to process practice feedback.',
    'Routine availability checks run independently of AI assistance. Where enabled, AI assistance uses a configured provider.',
    'A workspace configuration or a platform default can determine the provider. Confirm the provider, processing region, data sent, retention and training terms before using sensitive information.',
  ],
  [
    'Which decisions are recorded?',
    'Evaluation records identify the reviewer, decision and time. Access to session recordings has a separate history.',
    'For post-incident reports, the review record identifies who approved the report or requested changes and when.',
    'Check which events are available to your reviewers, who can export them and how long they are kept.',
  ],
  [
    'When is approval required?',
    'The review policy determines which evaluations require a reviewer. An eligible reviewer can confirm or adjust an evaluation.',
    'Post-incident reports require approval before publication. This requirement does not extend to routine checks or alert routing.',
    'Confirm which steps need sign-off in the workflow you plan to use. A review requirement for one record does not apply to every action.',
  ],
];
export default function Security() {
  return (
    <>
      <span id="platform-heading" />
      <Intro
        label="For IT and security teams"
        title="Security and responsible AI"
        action={
          <a className="btn" href="/contact/?type=technical">
            Request a technical review
          </a>
        }
      >
        Compare access controls, data flows and approval requirements for Bien Elevate and Bien Vitalis.
        Provider settings and review policies can vary by workspace.
      </Intro>
      <section className="jump" id="matrix-heading" aria-label="Review topics">
        {['AI agents', 'Access', 'Customer data', 'AI providers', 'Records', 'Human approval'].map(
          (label, i) => (
            <a
              key={label}
              href={'#' + ['agents', 'access', 'data', 'providers', 'records', 'approval'][i]}
            >
              {label}
            </a>
          ),
        )}
      </section>
      <section className="editorial" id="agents">
        <h2>AI agents and human approval</h2>
        <div className="copy">
          <p>Our agents help with everyday tasks and suggest the next step. When an action needs approval, a person decides.</p>
          <h3>Bien Elevate</h3><AgentReview />
          <p>{scoring}</p><RecordingNotice />
          <p>Both products are in beta. Check important AI feedback before acting on it.</p>
          <p>In Elevate practice you are talking to AI: the character&apos;s words and voice are AI-generated, not a real person. AI feedback can be wrong, so a person should make decisions about people.</p>
        </div>
      </section>
      <ProductDetail id={36} />
      <ProductDetail id={37} />
      <span id="architecture" />
      {topics.map(([heading, e, v], i) => (
        <div key={heading}>
          <section className="review" id={['access', 'data', 'providers', 'records', 'approval'][i]}>
            <h2>{heading}</h2>
            <div className="pair">
              <div>
                <h3>Bien Elevate</h3>
                <p>{e}</p>
              </div>
              <div>
                <h3>Bien Vitalis</h3>
                <p>{v}</p>
              </div>
            </div>

          </section>
        </div>
      ))}
      <div className="wash" id="practice-heading">
        <section className="editorial" id="detail-heading">
          <h2>Plan your technical review</h2>
          <div className="copy">
            <p>
              Choose a workflow and identify the records it uses, the people who can view them and the
              decisions that need approval. Bring your identity, retention and data handling requirements to
              the technical review.
            </p>
            <ul>{topics.map(([heading, , , limit]) => <li key={heading}>{limit}</li>)}</ul>
            <p><a href="/blog/questions-before-buying-workplace-ai/">Questions to ask before buying workplace AI</a></p>
            <p>
              For enquiries submitted on this website, read the <a href="/privacy/">website privacy notice</a>
              .
            </p>
          </div>
        </section>
      </div>
      <Closing
        title="Review your deployment requirements."
        href="/contact/?type=technical"
        label="Request a technical review"
      />
    </>
  );
}
