import { Audiences } from '@/components/Audiences';
import { ProductShot } from '@/components/ProductShot';
import { Agents } from '@/components/Agents';
import { CompactPlans } from '@/components/Plans';
import { FUNCTIONS, INDUSTRIES } from '@/data/solutions';
import './elevate.css';

const title = 'AI roleplay and coaching for sales and support teams';
const description = 'Practise conversations with AI, build practice from company documents and coach your team, on the web and on your phone.';
export const metadata = {
  title, description,
  openGraph: { title, description, type: 'website', siteName: 'Bien Technologies', url: '/solutions/', images: ['/elevate/share.png'] },
  alternates: { canonical: '/solutions/' },
};
const signup = 'https://bienelevate.com/#/signup';
const menu = [
  ['#managers','Managers'], ['#your-content','Your content'], ['#practice-on-the-go','On the go'],
  ['#ai-agents','AI agents'], ['#pricing','Plans'], ['/solutions/features/','All features'],
];
function Actions() {
  return <div className="el-actions">
    <a className="btn" href={signup}>Start free</a>
    <a className="second" href="/contact/?product=elevate&type=demo">Book a demo</a>
  </div>;
}
export default function Solutions() {
  return <div className="el-page">
    <section className="el-hero">
      <div>
        <strong>Bien Elevate <small className="beta-label">Beta</small></strong>
        <h1>Practise important conversations before they happen.</h1>
        <p>Your team practises with AI, gets clear feedback and tries again. Managers can see what to coach next.</p>
        <Actions />
        <a className="link" href="/contact/?type=pilot&product=elevate">Apply for the pilot</a>
        <p className="el-note">Voice practice is recorded with your agreement. You can practise by text instead.</p>
      </div>
      <ProductShot name="web-voice-practice" phone="phone-text-practice" priority />
    </section>
    <nav className="el-nav" aria-label="Explore Bien Elevate">
      <div>{menu.map(([href,label])=><a key={href} href={href}>{label}</a>)}</div>
    </nav>
    <div className="wash"><section id="managers">
      <h2>One place to practise, coach and improve</h2>
      <Audiences>
        <>
          <ul>
            <li>Review your team's practice sessions and adjust a score with a reason.</li>
            <li>Recommend the next practice, or assign it with a due date.</li>
            <li>Create practice paths with lessons and conversations.</li>
            <li>Write a coaching plan and see who needs support.</li>
          </ul>
          <ProductShot name="web-my-team" phone="phone-my-team" />
        </>
        <>
          <ul>
            <li>Get recommended practice with a clear reason for each suggestion.</li>
            <li>Find similar conversations that build the same skill.</li>
            <li>Warm up privately, without a score.</li>
            <li>See what to improve and try that moment again.</li>
          </ul>
          <ProductShot name="web-feedback" phone="phone-feedback" />
        </>
        <>
          <ul>
            <li>Create scenarios and practice paths for your teams.</li>
            <li>Set the criteria each conversation is scored against.</li>
            <li>Approve scenarios before people use them.</li>
            <li>Export reports and manage access.</li>
          </ul>
          <ProductShot name="web-scenario-brief" />
        </>
      </Audiences>
    </section></div>
    <section id="your-content">
      <h2>Build practice from the way your company works</h2>
      <div className="el-cards">
        <article><h3>Company documents</h3><p>Add product guides, policies or sales material for the AI character to use in the conversation.</p></article>
        <article><h3>Recorded calls <small className="beta-label">On request</small></h3><p>Upload a call recording, get a transcript and coaching feedback, then practise what to improve.</p></article>
        <article><h3>AI drafts</h3><p>Describe a situation and get a scenario your team can review and edit.</p></article>
      </div>
      <p className="el-note">Recorded calls need permission from everyone on the call. Currently available in India. On request means we set this up with you.</p>
    </section>
    <div className="wash"><section id="practice-on-the-go">
      <h2 id="mobile-practice-title">Practice on the go</h2>
      <p>Prepare before a meeting, review feedback between calls and keep learning away from your desk.</p>
      <figure>
        <div className="el-devices">
          <div><div className="el-pair"><ProductShot grouped name="phone-text-practice" /><ProductShot grouped name="phone-feedback" /></div>
            <div><h3>Phone</h3><p>Practise by voice or text and review your feedback.</p></div></div>
          <div><ProductShot grouped name="car-coaching-summary" /><div><h3>Car</h3><p>Listen to a finished practice or coaching summary on a compatible Android car screen.</p></div></div>
          <div><ProductShot grouped name="watch-my-practice" /><div><h3>Watch</h3><p>See whether you have practised today, then start on your iPhone.</p></div></div>
        </div>
        <figcaption>Bien Elevate, beta. Sample data.</figcaption>
      </figure>
      <a className="second" href="/contact/?product=elevate&type=information">Ask about the mobile app</a>
    </section></div>
    <Agents />
    <div className="wash"><section id="feedback">
      <h2>Feedback your team can check and question</h2>
      <ul className="el-reasons">
        <li>AI checks each score twice.</li><li>Positive ratings need the learner's own words.</li>
        <li>Learners can ask for another review.</li><li>Learners can see who opened their data.</li>
      </ul>
      <a className="link" href="/responsible-ai/">How scoring and privacy work</a>
    </section></div>
    <section id="pricing">
      <h2 id="pricing-heading">Start free, then choose a plan for your team</h2>
      <CompactPlans id="elevate" />
      <div className="el-actions"><a className="btn" href="/pricing/">Compare plans</a><a className="second" href={signup}>Start free</a></div>
      <div className="el-industries">{[...INDUSTRIES,...FUNCTIONS].map(s=><a className="link" key={s.slug} href={'/solutions/'+s.slug+'/'}>{s.name}</a>)}</div>
      <p>Available in 12 interface languages, seven in beta.</p>
    </section>
    <div className="el-end"><section><h2>Which conversation should your team practise next?</h2><Actions /></section></div>
  </div>;
}
