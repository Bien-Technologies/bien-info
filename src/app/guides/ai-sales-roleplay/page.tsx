import { OG } from '@/data/site';
import { RoleplayScorecard } from '@/components/GuideTools';
import { SearchTrail } from '@/components/SearchTrail';
import { Closing, Intro, List } from '@/components/Editorial';

export const metadata = {
  title: { absolute: 'AI sales roleplay scorecard and evaluation guide | Bien' },
  description: 'Use a free sales roleplay scorecard to assess two pricing conversations. Evaluate objection handling, discovery questions and AI coaching feedback.',
  openGraph: { ...OG, type: 'website', siteName: 'Bien Technologies', url: '/guides/ai-sales-roleplay/', images: ['/og/bien-og-1200x630.png'] },
  alternates: { canonical: '/guides/ai-sales-roleplay/' },
};

export default function SalesRoleplayGuide() {
  return (
    <>
      <SearchTrail parent={['Elevate use cases', '/solutions/']} title={metadata.title.absolute.replace(' | Bien', '')} path={metadata.alternates.canonical} />
      <Intro action={<a className="btn" href="#scorecard">Use the scorecard</a>} beta label="Bien Elevate · Buyer’s guide" title="How to evaluate AI sales roleplay software">
        Bring a difficult pricing conversation to the demo. Can a rep use the feedback to handle the same objection differently on a second attempt?
      </Intro>
      <div className="rose">
        <section className="editorial">
          <h2>Give the buyer a reason to hesitate</h2>
          <div className="copy">
            <p>Start with “We like the proposal, but the price is too high.” Give the buyer a private
              constraint. The annual budget is sufficient, but the initial payment exceeds this quarter’s limit.</p>
            <p>Keep that detail from the rep. A useful opening question would be “Is it the total cost or
              the amount due now that’s holding this up?” An immediate discount misses the issue.</p>
          </div>
        </section>
      </div>
      <List title="Run the exercise twice" rows={[
        { title: 'Record the opening response', detail: 'Have a manager write down the rep’s opening question and whether the buyer disclosed the constraint. Do this before reading the AI feedback.' },
        { title: 'Check the coaching advice', detail: 'Look for the moment the rep offered a discount or skipped a question. Can the rep identify one specific change to try without help from a manager?' },
        { title: 'Change the buying constraint', detail: 'This time the buyer can pay upfront, but the annual total is too high. Listen for a question that uncovers the new constraint before the rep proposes terms.' },
      ]} />
      <RoleplayScorecard />
      <div className="wash">
        <section className="editorial">
          <h2>What should count as progress?</h2>
          <div className="copy">
            <p>Keep a short record for each attempt. Note the question asked, the constraint uncovered
              and the next step agreed. If the score rises but the rep still discounts before asking about
              the budget, flag that example for review.</p>
            <p><a href="/solutions/automobile/">Practise a dealership price objection →</a></p>
            <a href="/solutions/enterprise-teams/">Explore the Bien Elevate sales scenario →</a>
          </div>
        </section>
      </div>
      <section className="editorial">
        <h2>Questions to ask during a demo</h2>
        <ul className="buyer-questions">
          <li>Can you see the evidence behind a score?</li>
          <li>What happens when the AI is unsure?</li>
          <li>Can a learner question a result?</li>
          <li>Who can open a recording?</li>
        </ul>
      </section>
      <Closing title="See Bien Elevate in a sales training demo." href="/contact/?product=elevate&type=demo" />
    </>
  );
}
