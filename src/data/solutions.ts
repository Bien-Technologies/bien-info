export interface Solution {
  slug: string;
  name: string;
  kind: 'industry' | 'function';
  headline: string;
  summary: string;
  metaTitle: string;
  challengeTitle: string;
  challenge: string;
  audience: string;
  scenarios: { title: string; detail: string }[];
  workflow: { title: string; detail: string }[];
  demo: { scenario: string; counterpart: string; line: string; reply: string; feedback: string };
  related: string[];
  cta: string;
}

export const SOLUTIONS: Solution[] = [
  {
    slug: 'bfsi',
    name: 'Banking and financial services',
    kind: 'industry',
    headline: 'Prepare banking teams for complex customer conversations.',
    summary: 'Practise lending discussions, fee explanations, collections calls and disclosures.',
    metaTitle: 'Conversation practice for banking and financial services',
    challengeTitle: 'Accurate information still has to be said clearly',
    challenge:
      'Customers compare rates, question charges and react to overdue notices. Staff need to explain terms correctly and stay courteous while the conversation is under strain.',
    audience: 'Relationship managers, branch advisers, telesales and collections teams, and the people who train them.',
    scenarios: [
      { title: 'Lending discussion', detail: 'A borrower compares your processing fee and prepayment terms with another lender.' },
      { title: 'Fee explanation', detail: 'A customer disputes a charge that appears on a statement.' },
      { title: 'Collections call', detail: 'A customer with an overdue instalment explains a change in circumstances.' },
      { title: 'Disclosure', detail: 'An adviser states the material terms of a product without rushing past them.' },
    ],
    workflow: [
      { title: 'Build from your own material', detail: 'Add approved scripts and product notes to a scenario, then review and publish it.' },
      { title: 'Practise the difficult turn', detail: 'The counterpart questions the figure or the wording and the adviser responds.' },
      { title: 'Check the explanation', detail: 'A rubric you define assesses clarity, tone and whether required points were covered.' },
    ],
    demo: {
      scenario: 'Home loan prepayment terms',
      counterpart: 'Prospective borrower',
      line: 'Another lender quoted a lower processing fee. Why should I accept these prepayment terms?',
      reply: 'Let us compare the full cost over your expected tenure. I will set out each charge and when it would apply.',
      feedback: 'You moved the comparison to total cost. State the prepayment condition itself before moving on.',
    },
    related: ['insurance', 'enterprise-teams'],
    cta: 'Request a banking demo',
  },
  {
    slug: 'insurance',
    name: 'Insurance',
    kind: 'industry',
    headline: 'Help insurance teams communicate clearly during critical customer moments.',
    summary: 'Practise claim explanations, exclusions, renewals and sensitive calls.',
    metaTitle: 'Conversation practice for insurance teams',
    challengeTitle: 'Policy wording meets a personal situation',
    challenge:
      'A partial settlement or an exclusion often reaches a policyholder at a stressful time. Advisers have to acknowledge the situation and explain the policy without promising an outcome.',
    audience: 'Claims handlers, customer care, agents, bancassurance staff and renewal teams.',
    scenarios: [
      { title: 'Claim explanation', detail: 'A policyholder asks why part of a hospital bill was not payable.' },
      { title: 'Policy exclusion', detail: 'A customer learns that a condition has a waiting period.' },
      { title: 'Renewal conversation', detail: 'A long-standing customer questions a higher premium.' },
      { title: 'Sensitive call', detail: 'A family member calls about a claim after a bereavement.' },
    ],
    workflow: [
      { title: 'Define the situation', detail: 'Set the persona, the policy context and what the adviser may and may not say.' },
      { title: 'Rehearse the explanation', detail: 'The counterpart pushes for reassurance the adviser cannot give.' },
      { title: 'Review and repeat', detail: 'Feedback highlights empathy, plain language and unsupported promises.' },
    ],
    demo: {
      scenario: 'Partial claim settlement',
      counterpart: 'Policyholder',
      line: 'We have paid every renewal on time. Why is part of this bill not covered?',
      reply: 'I understand why that is frustrating. I will take you through the items that were not payable and how to ask for a review.',
      feedback: 'You acknowledged the concern and offered a review route. Name the policy condition in plain words as well.',
    },
    related: ['bfsi', 'enterprise-teams'],
    cta: 'Request an insurance demo',
  },
  {
    slug: 'automobile',
    name: 'Automotive',
    kind: 'industry',
    headline: 'Prepare dealership teams for every stage of the customer journey.',
    summary: 'Practise vehicle comparisons, trade-in discussions, service estimates and objections.',
    metaTitle: 'Conversation practice for automotive dealerships',
    challengeTitle: 'Buyers arrive informed and compare quickly',
    challenge:
      'Customers bring rival quotes, online valuations and a second opinion on repair costs. Product knowledge helps only if the adviser can explain it calmly.',
    audience: 'Sales consultants, showroom leads and after-sales service advisers.',
    scenarios: [
      { title: 'Vehicle comparison', detail: 'A family is weighing two variants, one of them electric.' },
      { title: 'Trade-in negotiation', detail: 'The owner expected a higher value for the current car.' },
      { title: 'Service estimate', detail: 'A vehicle owner says a local garage quoted less.' },
      { title: 'Price objection', detail: 'A buyer asks for a discount the adviser is not authorised to give.' },
    ],
    workflow: [
      { title: 'Choose a showroom or workshop moment', detail: 'Set up the customer, the vehicle and the concern.' },
      { title: 'Talk it through', detail: 'Use text practice, or voice where your plan and providers support it.' },
      { title: 'Refine one habit', detail: 'Use the feedback to improve how value or a next step is explained.' },
    ],
    demo: {
      scenario: 'Service estimate discussion',
      counterpart: 'Vehicle owner',
      line: 'My local garage quoted much less for this work. Why should I pay your rate?',
      reply: 'Fair question. Let me show you the parts and labour in this estimate so you can compare the same scope.',
      feedback: 'You offered a like-for-like comparison without discounting. Ask what the other quote included.',
    },
    related: ['enterprise-teams', 'insurance'],
    cta: 'Explore automotive use cases with us',
  },
  {
    slug: 'education',
    name: 'Education',
    kind: 'industry',
    headline: 'Support realistic speaking practice for students and educators.',
    summary: 'Practise placement interviews, presentations, admissions counselling and faculty conversations.',
    metaTitle: 'Speaking practice for students and educators',
    challengeTitle: 'Speaking confidence comes from speaking',
    challenge:
      'Students can know their subject and still struggle with a follow-up question. Counsellors and faculty face their own difficult conversations with parents and applicants.',
    audience: 'Placement cells, final-year students, faculty, academic coordinators and admissions counsellors.',
    scenarios: [
      { title: 'Placement interview', detail: 'A panellist probes a project decision.' },
      { title: 'Academic presentation', detail: 'A reviewer challenges the method or the conclusion.' },
      { title: 'Admissions counselling', detail: 'A parent asks about fees and likely outcomes.' },
      { title: 'Parent and faculty meeting', detail: 'A concern about progress needs a constructive discussion.' },
    ],
    workflow: [
      { title: 'Set the cohort task', detail: 'Assign scenarios to a group and set a date.' },
      { title: 'Practise privately', detail: 'Learners answer follow-up questions at their own pace.' },
      { title: 'See progress', detail: 'Educators review completion and readiness across the cohort.' },
    ],
    demo: {
      scenario: 'Placement interview follow-up',
      counterpart: 'Hiring panellist',
      line: 'What would you change first if your team had half the time for this project?',
      reply: 'I would keep the core forecasting workflow, defer the dashboard filters and test with a few users in the first week.',
      feedback: 'You named a clear trade-off. Add one sentence on how you would measure whether it worked.',
    },
    related: ['enterprise-teams', 'aviation'],
    cta: 'Request an education walkthrough',
  },
  {
    slug: 'aviation',
    name: 'Aviation',
    kind: 'industry',
    headline: 'Prepare aviation teams for complex passenger conversations.',
    summary: 'Practise delay updates, rebooking explanations, escalations and supervisor handoffs.',
    metaTitle: 'Passenger conversation practice for aviation teams',
    challengeTitle: 'Disruption leaves little time to compose an answer',
    challenge:
      'Frontline staff have to give an accurate update, explain the rebooking rules and keep a queue calm, often before all the information is available.',
    audience: 'Gate and check-in agents, ground handling teams, cabin teams and duty managers.',
    scenarios: [
      { title: 'Delay communication', detail: 'A passenger wants a departure time that is not yet confirmed.' },
      { title: 'Rebooking explanation', detail: 'A missed connection leaves two imperfect options.' },
      { title: 'Passenger escalation', detail: 'A baggage dispute becomes heated at the desk.' },
      { title: 'Supervisor handoff', detail: 'An agent hands a case to a duty manager without making the passenger repeat it.' },
    ],
    workflow: [
      { title: 'Model your procedures', detail: 'Include the service guidance staff are expected to follow.' },
      { title: 'Rehearse under pressure', detail: 'The counterpart interrupts, doubts the update and asks for more.' },
      { title: 'Debrief', detail: 'Feedback looks at clear next steps and statements that over-commit.' },
    ],
    demo: {
      scenario: 'Missed connection at the gate',
      counterpart: 'Delayed passenger',
      line: 'Nobody has told us anything and I am about to miss my connection. What are you doing right now?',
      reply: 'You should have had an update. I am checking the next connection now and will tell you what I can confirm.',
      feedback: 'You gave an immediate action and avoided an unconfirmed promise. Say when you will next update them.',
    },
    related: ['enterprise-teams', 'education'],
    cta: 'Request an aviation walkthrough',
  },
  {
    slug: 'enterprise-teams',
    name: 'Enterprise teams',
    kind: 'function',
    headline: 'Strengthen critical conversations across enterprise teams.',
    summary: 'Cross-industry practice for sales discovery, support, onboarding and manager feedback.',
    metaTitle: 'Conversation practice for sales, support, onboarding and managers',
    challengeTitle: 'Observing a good conversation is not the same as holding one',
    challenge:
      'Shadowing and slide decks show what good looks like. People still need repeated practice against a counterpart who does not follow the script.',
    audience: 'Sales and customer support leaders, people managers, and learning and development teams.',
    scenarios: [
      { title: 'Sales discovery', detail: 'A buyer gives short answers and raises budget early.' },
      { title: 'Customer support', detail: 'A customer has contacted you three times about the same issue.' },
      { title: 'Onboarding', detail: 'A new hire handles a first difficult request before going live.' },
      { title: 'Manager feedback', detail: 'A team member disagrees with an assessment.' },
    ],
    workflow: [
      { title: 'Turn playbooks into scenarios', detail: 'Author a scenario, attach documents and approve it for the team.' },
      { title: 'Assign and practise', detail: 'Send assignments with reminders; learners repeat until comfortable.' },
      { title: 'Coach with context', detail: 'Managers review readiness and reports, and can review AI evaluations.' },
    ],
    demo: {
      scenario: 'Enterprise pricing discussion',
      counterpart: 'Procurement lead',
      line: 'Your proposal is above our current budget. Can you explain the additional value?',
      reply: 'Let me walk through the scope and the support included, so we can compare the options clearly.',
      feedback: 'You acknowledged the concern and offered a next step. Ask which cost component matters most to the buyer.',
    },
    related: ['bfsi', 'automobile'],
    cta: "Discuss your team's requirements",
  },
];

export const INDUSTRIES = SOLUTIONS.filter((s) => s.kind === 'industry');
export const FUNCTIONS = SOLUTIONS.filter((s) => s.kind === 'function');

export function getSolution(slug: string) {
  return SOLUTIONS.find((s) => s.slug === slug);
}
