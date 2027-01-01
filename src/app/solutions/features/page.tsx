import { ProductShot } from '@/components/ProductShot';
import { SearchTrail } from '@/components/SearchTrail';
import { betaLanguages, elevateLanguages, scripts } from '@/data/pilot';
import './features.css';

const title = 'Bien Elevate features';
const description = 'Everything your team can use to practise, coach and improve. Availability depends on your plan, workspace settings and role.';
const path = '/solutions/features/';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: 'website', siteName: 'Bien Technologies', title, description, url: path, images: ['/elevate/share.png'] },
};

type Feature = string | [string, 'Enterprise' | 'On request'];
type Group = {
  title: string;
  items: Feature[];
  picture?: 'phone-recording-transcript' | 'phone-progress';
  languages?: boolean;
};

const groups: Group[] = [
  {
    title: 'Practise',
    items: [
      'Voice and text practice',
      'Recommended and similar practice',
      'Guided, independent and adaptive practice',
      'Private warm-ups',
      'Conversations with several AI characters',
      'Hints during guided practice',
      'Saved scenarios',
      ['Video practice', 'Enterprise'],
    ],
  },
  {
    title: 'Feedback and progress',
    picture: 'phone-recording-transcript',
    items: [
      'Replay with key moments',
      'Mood changes in the conversation',
      'Retry a moment',
      'Reflection questions',
      'Skill evidence and credentials',
      'Session and clip sharing',
    ],
  },
  {
    title: 'Coaching',
    picture: 'phone-progress',
    items: [
      'Session reviews and comments',
      'Coaching plans',
      'Practice paths, due dates and reminders',
      'Team skills view',
      'Progress across practice sessions',
      'Work check-ins',
      'Reviewer calibration',
    ],
  },
  {
    title: 'Your content',
    items: [
      'Company documents in scenarios',
      "Learners’ own files and web pages",
      'Scoring criteria',
      'Scenario approval',
      ['Recorded call transcripts', 'On request'],
      ['Scenarios from call transcripts', 'On request'],
    ],
  },
  {
    title: 'Accessibility and languages',
    languages: true,
    items: [
      'Captions and transcripts',
      'Extra time and longer pauses',
      'Type a line during a call',
      'Correct misheard words',
      'Calls without video for slower connections',
    ],
  },
  {
    title: 'Administration and connections',
    items: [
      ['Single sign-on', 'Enterprise'],
      'SCIM user provisioning',
      'Retention settings and legal holds',
      'Access reviews and audit history',
      'CSV, Excel and PDF exports',
      'Dashboards and wallboards',
      'Slack and Microsoft Teams notifications',
      ['Learning platform connection with cmi5 and xAPI', 'On request'],
    ],
  },
];

export default function Features() {
  return (
    <section className="elevate-directory">
      <SearchTrail parent={['Bien Elevate', '/solutions/']} title={title} path={path} />
      <a className="link" href="/solutions/">← Bien Elevate</a> <small className="beta-label">Beta</small>
      <h1 className="h-page">{title}</h1>
      <p className="lede">{description}</p>
      <p>On request means we set this up with you.</p>
      <div className="directory-list">
        {groups.map(({title, items, picture, languages}, index) => (
          <details key={title} open={index === 0}>
            <summary>{title}</summary>
            <div className={picture ? 'directory-illustrated' : undefined}>
              <ul className="directory-items">
                {items.map(item => {
                  const [text, label] = typeof item === 'string' ? [item] : item;
                  return <li key={text}>{text} {label && <small className="beta-label">{label}</small>}</li>;
                })}
              </ul>
              {picture && <div className="directory-shot" data-screen={picture}><ProductShot name={picture} /></div>}
              {languages && <>
                <h2>Interface languages</h2>
                <ul className="language-list">
                  {[...elevateLanguages, ...betaLanguages].map(name => {
                    const [code, local] = scripts[name];
                    return <li key={code}>
                      <bdi lang={code}>{local}</bdi>{name !== local && ' (' + name + ')'}
                      {betaLanguages.includes(name) && <> <small className="beta-label">Beta</small></>}
                    </li>;
                  })}
                </ul>
              </>}
            </div>
          </details>
        ))}
      </div>
      <div className="directory-actions">
        <a className="link" href="/guides/ai-sales-roleplay/">Evaluate AI sales roleplay →</a>
        <a className="btn" href="https://bienelevate.com/#/signup">Start a free trial ↗</a>
        <a className="second" href="/contact/?product=elevate&type=demo">Book a demo</a>
      </div>
    </section>
  );
}
