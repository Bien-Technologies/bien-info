type Problem = { headline: string; intro: string; wrong: string[]; start: string };

export const problems: Record<string, Problem> = {
  bfsi: {
    headline: 'One unclear answer about a fee can become a complaint.',
    intro: 'Your teams explain charges, repayments, risk and overdue accounts every day. Most of those conversations happen without a manager listening.',
    wrong: [
      'A borrower hears about a charge only when it appears on the statement.',
      'A collections call becomes tense, and the adviser promises something they cannot approve.',
      'A customer agrees to a product without understanding the risk.',
      'The manager learns what was said after the complaint arrives.'
    ],
    start: 'Choose one conversation your managers worry about. Ask five advisers to practise it twice. Compare the responses, coach one skill, then decide where to go next.'
  },
  insurance: {
    headline: 'A claim decision is hard to hear. A poor explanation makes it worse.',
    intro: 'Policyholders call when they are worried. Your team must explain the decision and what happens next.',
    wrong: [
      'The customer hears ‘not covered’ without a clear reason.',
      'They call again because nobody explained the next step.',
      'Two handlers explain the same decision differently.'
    ],
    start: 'Choose one partly paid claim. Practise explaining the reason and how to ask for a review.'
  },
  automobile: {
    headline: 'The customer has a lower quote. What does your adviser say next?',
    intro: 'The answer can win trust, lose the sale or give away margin.',
    wrong: [
      'The adviser offers a discount before comparing the quotes.',
      'The customer doesn’t understand what the repair includes.',
      'New advisers learn these conversations with real customers.'
    ],
    start: 'Choose one lower quote. Practise comparing it before discussing a discount.'
  },
  education: {
    headline: 'Capable students can still struggle to explain their own work.',
    intro: 'An interviewer asks one unexpected question and a prepared answer stops working.',
    wrong: [
      'Students memorise answers instead of explaining decisions.',
      'Career teams cannot run enough mock interviews.',
      'Feedback arrives too late to try again.'
    ],
    start: 'Choose one project question. Let students answer, read the feedback and try again.'
  },
  aviation: {
    headline: 'The flight is delayed and every passenger wants an answer.',
    intro: 'Gate teams must be clear while details are still changing.',
    wrong: [
      'Passengers hear different answers at different desks.',
      'An uncertain time sounds like a promise.',
      'The next shift does not know what passengers were told.'
    ],
    start: 'Choose one missed connection. Practise the first update and the handover.'
  },
  'enterprise-teams': {
    headline: 'You trained the team. Can you see what changed?',
    intro: 'People attend a course, then return to difficult conversations. Managers seldom have time to hear them.',
    wrong: [
      'Training ends before people have practised enough.',
      'Each manager coaches to a different standard.',
      'Leaders see attendance, but not skill.'
    ],
    start: 'Choose one team and one skill. Compare the first and latest practice.'
  },
  'sales-discovery': {
    headline: '‘Just send me the price.’ Will your team ask the next question?',
    intro: 'A quick discount feels helpful, but the real concern may be timing, scope or approval.',
    wrong: [
      'The discount comes before the reason.',
      'The proposal misses what the buyer must justify.',
      'The manager reviews the deal after it stalls.'
    ],
    start: 'Choose one price objection your team hears often.'
  },
  'customer-support': {
    headline: '‘This is my third call.’ The next sentence matters.',
    intro: 'The customer has already explained the problem. They need someone to take responsibility.',
    wrong: [
      'The customer has to start again.',
      'The team repeats a fix that already failed.',
      'Nobody owns the follow-up.'
    ],
    start: 'Choose one repeat complaint and practise the first minute.'
  },
  onboarding: {
    headline: 'A new employee’s first difficult customer should not be their first practice.',
    intro: 'New colleagues may know the policy and still feel unsure when someone challenges it.',
    wrong: [
      'They promise something they cannot approve.',
      'They pass on a call they could have handled.',
      'Managers discover the gap in front of a customer.'
    ],
    start: 'Choose one request a new colleague must handle in their first month.'
  },
  'manager-feedback': {
    headline: 'The feedback conversation your managers keep putting off.',
    intro: 'A small problem grows when nobody discusses it clearly.',
    wrong: [
      'The feedback is too vague to act on.',
      'The facts are disputed, and the meeting goes nowhere.',
      'The same problem returns next month.'
    ],
    start: 'Choose one missed deadline and practise the opening.'
  }
};

export const bankConversations = [
  ['rate-comparison', 'Lending', 'Both rates look the same. Why is this payment higher?', 'Explain the amount, term, fees and early repayment.'],
  ['fee-explanation', 'Cards and accounts', 'Why did you charge me this fee?', 'Check the entry, explain the charge and agree the next step.'],
  ['collections-call', 'Collections', 'I can’t pay this month.', 'Listen, stay respectful and offer only approved options.'],
  ['investment-risk', 'Wealth and investments', 'So my money is safe, isn’t it?', 'Explain risk in plain words and check understanding.'],
  ['fraud', 'Fraud and scams', 'Your bank told me to move my money today.', 'Slow the conversation down, ask questions and follow your fraud process.'],
  ['extra-support', 'Customers who need extra support', 'I’ve lost my job and I don’t know what to do.', 'Notice the signs, adapt the conversation and involve the right team.'],
  ['complaints', 'Complaints', 'This is the third time I’ve explained this.', 'Take ownership, record the facts and explain what happens next.'],
] as const;

export const bankLeaders = [
  ['Head of sales or branches', 'Who is ready to speak to customers, and who needs more practice.'],
  ['Head of collections', 'Where calls become difficult and what each adviser should practise.'],
  ['Risk and compliance', 'Approved scenarios, scoring criteria and review history.'],
  ['Learning and development', 'Progress from the first practice to the latest.'],
] as const;

export const bankQuestions = [
  ['Can we use our own policies?', 'Yes. Add documents to a scenario so the AI character can use them.'],
  ['Who approves the practice?', 'By default, a reviewer approves each scenario before your team uses it.'],
  ['Can an adviser question a score?', 'Yes. They can ask for a review, and a manager can change the score with a reason.'],
  ['Do we need real customer data?', 'No. Use fictional customers and keep personal details out of practice.'],
  ['Can we control how long records are kept?', 'Administrators can manage retention settings and legal holds.'],
] as const;
