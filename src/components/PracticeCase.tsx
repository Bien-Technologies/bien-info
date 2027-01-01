import type { ReactNode } from 'react';
import { bankConversations, bankLeaders, bankQuestions, problems } from '@/data/problems';
import { contactHref, OG, elevateUrl } from '@/data/site';
import { ProductShot } from './ProductShot';
import './practice-case.css';

const articles: Record<string, [string, string]> = {
  fees: ['collections-call-first-thirty-seconds', 'How to practise a conversation about a disputed fee'],
  decision: ['roleplay-practice-that-feels-real', 'Designing AI roleplay scenarios around a decision'],
  complaint: ['new-hire-first-difficult-customer', 'Preparing new hires for a repeat customer complaint'],
  feedback: ['feedback-conversation-managers-postpone', 'How managers can discuss deadlines constructively'],
};

export function CaseArticle({slug}: {slug: string}) {
  const key = slug === 'bfsi' ? 'fees'
    : ['aviation', 'customer-support', 'onboarding'].includes(slug) ? 'complaint'
    : ['manager-feedback', 'enterprise-teams'].includes(slug) ? 'feedback' : 'decision';
  const [article,title] = articles[key];
  return <a href={'/blog/' + article + '/'}>{title} →</a>;
}

export function caseMetadata(slug: string, title: string, description: string, path: string) {
  const images = ['/editorial/' + slug + '.png'];
  const full = title + ' | Bien';
  return {
    title: {absolute: full}, description, alternates: {canonical: path},
    openGraph: {...OG, type: 'website' as const, title: full, description, url: path, images},
    twitter: {card: 'summary_large_image' as const, title: full, description, images},
  };
}

function CaseActions({slug, pilot = false}: {slug: string; pilot?: boolean}) {
  const link = (type:string) => contactHref({product:'elevate',type,industry:slug});
  return <div className="case-actions">
    <a className="btn" href={link('demo')}>Book a demo</a>
    <a className="second" href={elevateUrl('try', 'roleplay')}>Start free</a>
    {pilot && <a className="link" href={link('pilot')}>Apply for the pilot</a>}
  </div>;
}

function BankTopics() {
  return <section>
    <h2>Which conversation worries you most?</h2>
    <div className="bank-topics">
      {bankConversations.map(([id,topic,line,skill]) =>
        id === 'rate-comparison' ? <div key={id} className="lending">
          <h3>{topic}</h3><p>“{line}”</p><p>{skill}</p>
          <a className="link" href="/roleplays/bfsi/#rate-comparison">Rate comparison</a>{' · '}
          <a className="link" href="/roleplays/bfsi/#fee-explanation">Fee explanation</a>{' · '}
          <a className="link" href="/roleplays/bfsi/#disclosure">Disclosure</a>
        </div> : <a key={id} href={'/roleplays/bfsi/#' + id}>
          <h3>{topic} →</h3>
          <p>“{line}”</p><p>{skill}</p>
        </a>)}
    </div>
  </section>;
}

function BankLeaders() {
  return <section className="case-two">
    <div>
      <h2>What each leader can see</h2>
      <dl>{bankLeaders.map(([role,detail]) =>
        <div key={role}><dt>{role}</dt><dd>{detail}</dd></div>)}</dl>
    </div>
    <ProductShot name="web-my-team" />
  </section>;
}

function BankContext() {
  const faq = {
    '@context':'https://schema.org', '@type':'FAQPage',
    mainEntity:bankQuestions.map(([name,text])=>({
      '@type':'Question', name, acceptedAnswer: {'@type':'Answer', text},
    })),
  };
  return <>
    <div className="wash"><section>
      <h2>Why it matters</h2>
      <p>Complaints are a daily reality for financial services firms.</p>
      <div className="bank-sources">
        <p>India: 1.33 million complaints received under the RBI Ombudsman scheme in 2024-25. <a className="link" href="https://www.rbi.org.in/Scripts/PublicationsView.aspx?id=23441">RBI annual report</a></p>
        <p>UK: 1.74 million complaints received by financial services firms in the second half of 2025. <a className="link" href="https://www.fca.org.uk/data/complaints-data/aggregate-complaints-data-2025-h2">FCA complaints data</a></p>
      </div>
    </section></div>
    <section className="case-two bank-questions">
      <h2>Questions banks ask</h2>
      <div>{bankQuestions.map(([question,answer]) =>
        <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faq)}} />
    </section>
  </>;
}

export function PracticeCase({slug,topic,example,children}: {
  slug:string; topic:string; example:ReactNode; children:ReactNode;
}) {
  const {headline,intro,wrong,start} = problems[slug];
  const banking = slug === 'bfsi';
  const picture = banking || slug === 'insurance' ? 'web-feedback'
    : ['aviation','automobile'].includes(slug) ? 'phone-text-practice'
    : slug === 'education' ? 'phone-feedback' : 'web-my-team';
  const helps = banking ? [
    'Practise before speaking to a customer, by voice or text.',
    'Add your own policies, scripts and product guides.',
    'Set the points an adviser must cover and the mistake they must avoid.',
    'Show feedback with the adviser’s own words as evidence.',
    'See which adviser needs coaching, and on which skill.',
    'Assign practice with a due date and follow progress.',
  ] : [
    'Practise the conversation with AI before it happens for real.',
    'Add your own policies and guides, so practice matches how you work.',
    slug === 'education' ? 'See which skills students need to practise before the interview.'
      : 'See who needs coaching and recommend what to practise next.',
  ];
  return <div className={banking ? 'practice-case banking' : 'practice-case'}>
    <section className="case-opening">
      <span className="kicker">{topic}</span>
      <h1>{headline}</h1>
      <p>{intro}</p>
      <CaseActions slug={slug} pilot />
    </section>
    <div className="rose"><section>
      <h2>What goes wrong today</h2>
      <ul className="case-risks">{wrong.map(text => <li key={text}>{text}</li>)}</ul>
    </section></div>
    {banking && <BankTopics />}
    <section className={'case-two' + (picture.startsWith('phone') ? ' case-phone' : '')}>
      <div>
        <h2>How Bien Elevate helps</h2>
        <ul>{helps.map(point => <li key={point}>{point}</li>)}</ul>
      </div>
      <ProductShot name={picture} />
    </section>
    <div className="wash"><section className="case-two case-example">{example}</section></div>
    {banking && <BankLeaders />}
    <section className="case-two case-start"><h2>Start with one conversation</h2><p>{start}</p></section>
    {banking && <BankContext />}
    {children}
    <div className="close"><section>
      <h2>{banking ? 'Which customer conversation should we practise with you?' : 'Bring a conversation from your team to the demo.'}</h2>
      <CaseActions slug={slug} />
    </section></div>
  </div>;
}
