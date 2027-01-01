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
  prompt: string;
  demo: { scenario: string; counterpart: string; line: string; reply: string; feedback: string };
  related: string[];
}

export const SOLUTIONS: Solution[] = [
  {
    slug: 'bfsi',
    name: 'Banking and financial services',
    kind: 'industry',
    headline: 'Banking and financial services training with AI roleplay',
    summary:
      'Help lending teams explain how charges apply, respond to disputes and recognise when a case needs further review.',
    metaTitle: 'AI roleplay training for banking teams',
    challengeTitle: 'Separate upfront fees from early repayment costs',
    challenge:
      'A borrower comparing offers may focus on the processing fee. Ask advisers to explain which costs apply at the start of the loan and which depend on when the borrower repays it.',
    audience:
      'Relationship managers, branch advisers, telesales and collections teams, and the people who train them.',
    scenarios: [
      {
        title: 'Rate comparison',
        detail: 'A borrower asks why two loans with similar rates have different monthly payments.',
      },
      { title: 'Fee explanation', detail: 'A customer disputes a charge that appears on a statement.' },
      {
        title: 'Collections call',
        detail: 'A customer with an overdue instalment explains a change in circumstances.',
      },
      {
        title: 'Disclosure',
        detail: 'An adviser states the material terms of a product without rushing past them.',
      },
      { title: 'Wealth and investments', detail: 'A customer assumes an investment cannot lose value.' },
      { title: 'Fraud and scams', detail: 'A caller is under pressure to move money.' },
      { title: 'Customers who need extra support', detail: 'A customer struggling after a job loss asks for help.' },
      { title: 'Complaints', detail: 'A customer has explained the same problem to several people.' },
    ],
    prompt: 'What would you check before explaining a prepayment condition to a borrower?',
    demo: {
      scenario: 'Home loan prepayment terms',
      counterpart: 'Prospective borrower',
      line: 'Another lender quoted a lower processing fee. Why should I accept these prepayment terms?',
      reply:
        'The processing fee and the early repayment terms cover different costs. May I check the repayment date you have in mind before we compare the two offers?',
      feedback:
        'The adviser asked about the repayment date. The next step is to verify the applicable terms against the loan documents.',
    },
    related: ['insurance', 'automobile'],
  },
  {
    slug: 'insurance',
    name: 'Insurance',
    kind: 'industry',
    headline: 'Insurance claims training with AI roleplay',
    summary:
      'Prepare claims teams to explain a coverage decision, identify missing information and describe how a policyholder can request a review.',
    metaTitle: 'Insurance claims training with AI roleplay',
    challengeTitle: 'Distinguish a coverage decision from a pending review',
    challenge:
      'A policyholder needs to know which items the insurer assessed, which remain under review and what information could change the decision.',
    audience: 'Claims handlers, customer care, agents, bancassurance staff and renewal teams.',
    scenarios: [
      {
        title: 'Supporting documents',
        detail: 'A claimant asks which records the insurer still needs.',
      },
      { title: 'Policy exclusion', detail: 'A customer learns that a condition has a waiting period.' },
      { title: 'Renewal conversation', detail: 'A long-standing customer questions a higher premium.' },
      { title: 'Policy update', detail: 'A caller asks how to add a family member to a policy.' },
    ],
    prompt: 'How would you distinguish a policy exclusion from a document that is still missing?',
    demo: {
      scenario: 'Partial claim settlement',
      counterpart: 'Policyholder',
      line: 'We have paid every renewal on time. Why is part of this bill not covered?',
      reply:
        'I understand why that is frustrating. I will take you through the items that were not payable and how to ask for a review.',
      feedback:
        'The adviser offered a route to review. Explain the policy condition that applies to each disputed item before discussing next steps.',
    },
    related: ['bfsi', 'aviation'],
  },
  {
    slug: 'automobile',
    name: 'Automotive',
    kind: 'industry',
    headline: 'Automotive sales and service training with AI roleplay',
    summary:
      'Train showroom and service advisers to compare offers, explain repair costs and respond to requests for a discount.',
    metaTitle: 'Automotive sales and service adviser training',
    challengeTitle: 'Make the scope of work clear',
    challenge:
      'Two estimates may cover different parts, labour or warranty terms. Establish what each quote includes before discussing the price difference.',
    audience: 'Sales consultants, showroom leads and after-sales service advisers.',
    scenarios: [
      { title: 'Vehicle comparison', detail: 'A family is weighing two variants, one of them electric.' },
      { title: 'Trade-in negotiation', detail: 'The owner expected a higher value for the current car.' },
      { title: 'Service estimate', detail: 'A customer asks which items in the estimate are optional.' },
      {
        title: 'Price objection',
        detail: 'A buyer asks for a discount the adviser is not authorised to give.',
      },
    ],
    prompt: 'How would you respond if the customer had a verbal quote but nothing in writing?',
    demo: {
      scenario: 'Service estimate discussion',
      counterpart: 'Vehicle owner',
      line: 'My local garage quoted much less for this work. Why should I pay your rate?',
      reply:
        'Could we compare the parts and labour on both estimates? That will help us identify where the prices differ.',
      feedback:
        'The adviser requested both estimates before discussing price. Explain each difference in terms the customer can verify.',
    },
    related: ['bfsi', 'insurance'],
  },
  {
    slug: 'education',
    name: 'Education',
    kind: 'industry',
    headline: 'AI roleplay for graduate job interviews in education',
    summary:
      'Help students prepare for job interviews with AI interview roleplay. Practise explaining project decisions and adapting when an interviewer changes the brief.',
    metaTitle: 'AI mock interview practice for students',
    challengeTitle: 'Assess the reasoning behind a project decision',
    challenge:
      'A prepared project summary can obscure how a student made a decision. Change one constraint and ask what the student would keep, defer or measure.',
    audience:
      'Careers teams, final-year students, faculty, academic coordinators and admissions counsellors.',
    scenarios: [
      {
        title: 'Graduate job interview',
        detail: 'An interviewer asks the candidate to distinguish their contribution from the team’s work.',
      },
      { title: 'Academic presentation', detail: 'A reviewer challenges the method or the conclusion.' },
      { title: 'Admissions counselling', detail: 'A parent asks about fees and likely outcomes.' },
      {
        title: 'Parent and faculty meeting',
        detail: 'A parent asks what evidence the faculty used to assess progress.',
      },
    ],
    prompt: 'Which result would show that the change was worth making?',
    demo: {
      scenario: 'Graduate job interview follow-up',
      counterpart: 'Interviewer',
      line: 'What would you change if your team had half the time for this project?',
      reply:
        'I would keep the core forecasting workflow, defer the dashboard filters and test with a few users during the opening week.',
      feedback:
        'The candidate identified a trade-off and a test. Explain why the forecasting feature takes priority over the filters.',
    },
    related: ['automobile', 'aviation'],
  },
  {
    slug: 'aviation',
    name: 'Aviation',
    kind: 'industry',
    headline: 'Aviation customer service training with AI roleplay',
    summary:
      'Prepare gate and ground staff to explain rebooking options, handle escalations and give accurate updates while details are still changing.',
    metaTitle: 'Airline customer service training for ground staff',
    challengeTitle: 'Set expectations while a connection is uncertain',
    challenge:
      'A passenger may need to decide whether to wait at the gate or speak to another team. Give a confirmed update, identify who is checking alternatives and agree when to follow up.',
    audience: 'Gate and check-in agents, ground handling teams, cabin teams and duty managers.',
    scenarios: [
      {
        title: 'Delay communication',
        detail: 'A passenger wants a departure time that is not yet confirmed.',
      },
      {
        title: 'Rebooking explanation',
        detail: 'A passenger asks how two alternative routes affect arrival time.',
      },
      { title: 'Passenger escalation', detail: 'A baggage dispute becomes heated at the desk.' },
      {
        title: 'Supervisor handoff',
        detail:
          'A gate supervisor briefs the duty manager on the passenger’s request and the options already discussed.',
      },
    ],
    prompt: 'What would you tell the passenger if no alternative had been confirmed by the agreed time?',
    demo: {
      scenario: 'Missed connection at the gate',
      counterpart: 'Passenger',
      line: 'Nobody has told us anything and I am about to miss my connection. What are you doing right now?',
      reply:
        'I understand you’re concerned about the connection. I’m checking the flight status and available alternatives now. I’ll update you here in ten minutes.',
      feedback:
        'The response gives a time and place for the update without promising a seat on another flight.',
    },
    related: ['education', 'insurance'],
  },
  {
    slug: 'enterprise-teams',
    name: 'Enterprise teams',
    kind: 'function',
    headline: 'AI roleplay for enterprise sales and customer service training',
    summary:
      'Use AI roleplay in onboarding and sales coaching to practise budget discussions, review responses with a manager and test a different approach.',
    metaTitle: 'AI roleplay training for sales and service teams',
    challengeTitle: 'What to listen for during a sales review',
    challenge:
      'Ask the sales representative to identify the budget constraint in the buyer’s own words. Review whether the response addressed that constraint before discussing a discount.',
    audience: 'Sales and customer support leaders, people managers, and learning and development teams.',
    scenarios: [
      { title: 'Sales discovery', detail: 'A buyer gives short answers and raises budget early.' },
      { title: 'Customer support', detail: 'A customer has contacted you three times about the same issue.' },
      { title: 'Onboarding', detail: 'A new colleague receives a request outside their approval authority.' },
      { title: 'Manager feedback', detail: 'A team member disagrees with an assessment.' },
    ],
    prompt:
      'How would your response change if the buyer needs a lower initial cost rather than a lower total price?',
    demo: {
      scenario: 'Enterprise pricing discussion',
      counterpart: 'Procurement lead',
      line: 'Your proposal is above our current budget. Can you explain the additional value?',
      reply:
        'Which part of the proposal exceeds your budget? We can compare the cost of implementation and ongoing support against the services you need.',
      feedback:
        'The representative clarified the cost concern before offering a concession. The buyer also asked about value. Link the relevant service to a business priority they have identified.',
    },
    related: ['bfsi', 'automobile'],
  },
];

export const INDUSTRIES = SOLUTIONS.filter((s) => s.kind === 'industry');
export const FUNCTIONS = SOLUTIONS.filter((s) => s.kind === 'function');

export function getSolution(slug: string) {
  return SOLUTIONS.find((s) => s.slug === slug);
}
