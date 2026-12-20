export interface IndustryUseCase {
  title: string;
  role: string;
  products: 'elevate';
  summary: string;
}

export interface IndustryFaq {
  q: string;
  a: string;
}

export interface IndustrySolution {
  slug: string;
  shortName: string;
  name: string;
  navSub: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  lede: string;
  accent: 'amber' | 'cobalt' | 'emerald';
  stakesTitle: string;
  stakesCopy: string;
  useCases: IndustryUseCase[];
  elevateImpact: string[];
  livePreview: {
    scenarioLabel: string;
    personaName: string;
    personaRole: string;
    pushbackQuote: string;
    weakHabit: string;
    betterPhrase: string;
    illustrativeScore: number;
  };
  faqs: IndustryFaq[];
}

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    slug: 'bfsi',
    shortName: 'BFSI & Banking',
    name: 'Banking & Financial Services (BFSI)',
    navSub: 'Loan pitches, collections & clear disclosures',
    seoTitle: 'Banking Conversation Training with AI Roleplay',
    seoDescription:
      'Rehearse fee queries, collections and lending conversations with AI roleplay. Get coaching feedback after every try.',
    eyebrow: 'Industry solution · BFSI & Banking',
    headline: 'Banking conversation practice that',
    headlineAccent: 'makes hard questions easier to answer.',
    lede: 'Fee queries, collections, lending pushback. Your teams rehearse them with AI roleplay and get feedback before a real customer is on the line.',
    accent: 'cobalt',
    stakesTitle: 'Knowing the policy isn’t explaining it',
    stakesCopy:
      'Rates and terms change often, and customers push. Reading the circular does not prepare anyone for that conversation.',
    useCases: [
      {
        title: 'Loan and card conversations',
        role: 'Relationship managers & branch teams',
        products: 'elevate',
        summary:
          'Rehearse fee and tenure objections in Elevate.',
      },
      {
        title: 'Respectful collections calls',
        role: 'Collections & recovery specialists',
        products: 'elevate',
        summary: 'Calm, firm collections practice under stress—empathy and transparency.',
      },
      {
        title: 'Clear fee and term disclosures',
        role: 'Branch advisors & telesales',
        products: 'elevate',
        summary: 'Plain-language prepayment terms in Elevate.',
      },
    ],
    elevateImpact: [
      'Rehearse lending, wealth, and collections dialogs in text, voice, or video',
      'Shape practice from internal guides and operating scripts',
      'Structured feedback on clarity, tone, and disclosure',
    ],
    livePreview: {
      scenarioLabel: 'Home loan fee pushback',
      personaName: 'Arjun Mehta',
      personaRole: 'Prospective borrower',
      pushbackQuote:
        'Another bank offered a lower processing fee. Why are your prepayment terms worded like this?',
      weakHabit: 'Defending defensively or quoting brochure jargon without addressing the real cost.',
      betterPhrase:
        'Let me walk you through the exact schedule line by line so you can compare the total five-year cost clearly.',
      illustrativeScore: 86,
    },
    faqs: [
      {
        q: 'How does Elevate help bank teams?',
        a: 'Elevate rehearses customer conversations with structured feedback before teams go live.',
      },
      {
        q: 'Can we use our own product guides?',
        a: 'For Elevate scenarios, confirm with our team how your playbooks map to practice.',
      },
    ],
  },
  {
    slug: 'insurance',
    shortName: 'Insurance',
    name: 'Insurance',
    navSub: 'Delicate claims, disclosures & renewals',
    seoTitle: 'Insurance Roleplay Practice for Claims & Renewals',
    seoDescription:
      'Practise claims, disclosure and renewal conversations with AI roleplay and get feedback on empathy, accuracy and phrasing.',
    eyebrow: 'Industry solution · Insurance',
    headline: 'Insurance roleplay that prepares advisers',
    headlineAccent: 'for claim-day emotions.',
    lede: 'Partial approvals, exclusions, premium increases. Practise saying the difficult part clearly and kindly before a policyholder hears it.',
    accent: 'amber',
    stakesTitle: 'A clause number isn’t an explanation',
    stakesCopy:
      'Complex wording meets an upset family. Advisers need somewhere safe to practise that moment first.',
    useCases: [
      {
        title: 'Delicate and disputed claims calls',
        role: 'Claims handlers & customer care',
        products: 'elevate',
        summary: 'Claims documentation, waiting periods, and partial approvals—with empathy.',
      },
      {
        title: 'Honest policy disclosures',
        role: 'Agents, bancassurance & telesales',
        products: 'elevate',
        summary:
          'Practise riders and exclusions in plain language in Elevate.',
      },
      {
        title: 'Renewal and objection conversations',
        role: 'Retention & renewal specialists',
        products: 'elevate',
        summary: 'Premium-change answers in Elevate.',
      },
    ],
    elevateImpact: [
      'Claims practice with realistic emotional pushback',
      'Plain-language waiting periods, deductions, and riders',
      'Feedback on empathy, accuracy, and phrasing',
    ],
    livePreview: {
      scenarioLabel: 'Health claim partial-approval call',
      personaName: 'Sunita Kulkarni',
      personaRole: 'Policyholder',
      pushbackQuote:
        'We paid every renewal on time for four years. Why is part of this hospital bill not covered?',
      weakHabit: 'Quoting clause numbers coldly before acknowledging the family situation.',
      betterPhrase:
        'I understand how frustrating that feels right after a hospital stay. Let me explain which two items fall under non-medical consumables and how we can settle the approved amount today.',
      illustrativeScore: 88,
    },
    faqs: [
      {
        q: 'Which insurance lines fit Bien?',
        a: 'Life, health, motor, and general—disclosure, renewal, and claims practice.',
      },
      {
        q: 'Does AI replace claims judgement?',
        a: 'No. Practice supports humans; specialists decide every real claim.',
      },
    ],
  },
  {
    slug: 'automobile',
    shortName: 'Automobile',
    name: 'Automobile & Dealerships',
    navSub: 'Showroom walk-ins & service estimates',
    seoTitle: 'Car Dealership Sales & Service Roleplay Practice',
    seoDescription:
      'Rehearse walk-ins, trade-in negotiations and service estimate pushback with AI roleplay and quick coaching.',
    eyebrow: 'Industry solution · Automobile',
    headline: 'Showroom practice that keeps',
    headlineAccent: 'the price talk steady.',
    lede: 'Discount demands, trade-in gaps, service estimates. Advisers rehearse them between customers and walk back onto the floor ready.',
    accent: 'amber',
    stakesTitle: 'Product knowledge isn’t objection handling',
    stakesCopy:
      'Buyers arrive with rival quotes. Knowing the variant sheet does not stop a nervous discount.',
    useCases: [
      {
        title: 'Showroom walk-ins and variant framing',
        role: 'Dealership sales consultants',
        products: 'elevate',
        summary:
          'Rehearse buyer questions on trims and EV comparisons in Elevate.',
      },
      {
        title: 'Trade-in and discount negotiations',
        role: 'Sales executives & showroom leads',
        products: 'elevate',
        summary: 'Hold value when buyers cite rival discounts or trade-in gaps.',
      },
      {
        title: 'Service-desk repair estimates',
        role: 'After-sales service advisors',
        products: 'elevate',
        summary: 'Service estimates and parts value—clear enough to earn workshop trust.',
      },
    ],
    elevateImpact: [
      'Rehearse showroom objections, finance questions, and trade-in pushback in text, voice, or video',
      'Practise defending service-desk repair estimates clearly without sounding scripted',
      'Deliver concise debriefs in seconds between customer visits on the showroom floor',
    ],
    livePreview: {
      scenarioLabel: 'After-sales service estimate pushback',
      personaName: 'Vikram Nair',
      personaRole: 'Vehicle owner',
      pushbackQuote:
        'My local garage quoted half this amount for brake pads and servicing. Why should I pay dealership rates?',
      weakHabit: 'Dismissing the owner concern or falling straight into a defensive discount.',
      betterPhrase:
        'Fair question. Here is the line-by-line breakdown: genuine brake components carry a warranty, and our diagnostic check includes the fluid flush that prevents rotor wear later.',
      illustrativeScore: 85,
    },
    faqs: [
      {
        q: 'Can dealer groups roll out across branches?',
        a: 'Yes. Teams use Elevate for showroom and service conversations.',
      },
      {
        q: 'Does it fit busy floor staff?',
        a: 'Short, focused Elevate sessions fit between customer visits.',
      },
    ],
  },
  {
    slug: 'education',
    shortName: 'Education & Universities',
    name: 'Education & Universities',
    navSub: 'Admissions, parent talks & campus placements',
    seoTitle: 'Interview & Viva Practice with AI Roleplay',
    seoDescription:
      'Students rehearse placement interviews and vivas, staff rehearse parent conversations, with feedback after every session.',
    eyebrow: 'Industry solution · Education & Universities',
    headline: 'Speaking practice that helps students',
    headlineAccent: 'find their words.',
    lede: 'Placement interviews, vivas, parent meetings. Students and staff rehearse in private and hear what to sharpen before it matters.',
    accent: 'cobalt',
    stakesTitle: 'Good marks aren’t interview confidence',
    stakesCopy:
      'A strong transcript does not answer a follow-up question. Speaking does, and speaking takes practice.',
    useCases: [
      {
        title: 'Campus placement interview practice',
        role: 'Final-year students & placement cells',
        products: 'elevate',
        summary:
          'Students rehearse HR, case, and role interviews in Elevate with phrasing feedback.',
      },
      {
        title: 'Academic viva and presentation prep',
        role: 'University cohorts & faculty',
        products: 'elevate',
        summary: 'Private viva prep—defend projects and sharpen follow-up answers.',
      },
      {
        title: 'Admissions counselling conversations',
        role: 'School, edtech & university counsellors',
        products: 'elevate',
        summary: 'Honest admissions and fee talks in Elevate.',
      },
      {
        title: 'Sensitive parent-teacher meetings',
        role: 'Educators & academic coordinators',
        products: 'elevate',
        summary: 'Constructive parent-teacher feedback—structured and collaborative.',
      },
    ],
    elevateImpact: [
      'Private placement and viva rehearsal',
      'Admissions counsellors rehearse parent questions on fees and outcomes',
      'Educators practise delicate parent-teacher conversations',
    ],
    livePreview: {
      scenarioLabel: 'Campus placement panel follow-up',
      personaName: 'Dr. Kavita Rao',
      personaRole: 'Campus hiring panelist',
      pushbackQuote:
        'Your project looks strong on paper, yet what would you change first if your team had half the timeline?',
      weakHabit: 'Rambling through every technical detail instead of stating a clear trade-off.',
      betterPhrase:
        'I would cut secondary dashboard filters first, ship the core forecasting workflow in week one, and test accuracy with five real users before expanding.',
      illustrativeScore: 87,
    },
    faqs: [
      {
        q: 'Can universities use Bien for students and staff?',
        a: 'Yes. Students rehearse interviews and staff rehearse parent talks in Elevate.',
      },
      {
        q: 'What can students practise?',
        a: 'Placement interviews, vivas and presentations, with coaching after each session.',
      },
    ],
  },
  {
    slug: 'aviation',
    shortName: 'Aviation',
    name: 'Aviation & Airport Operations',
    navSub: 'Gate delays, rebooking & de-escalation',
    seoTitle: 'Airline & Airport De-escalation Practice',
    seoDescription:
      'Rehearse gate delays, missed connections and baggage disputes with AI roleplay and coaching on calm, clear phrasing.',
    eyebrow: 'Industry solution · Aviation',
    headline: 'Passenger-service practice for delays,',
    headlineAccent: 'rebookings and tense moments.',
    lede: 'A cancelled flight and a long queue leave no time to think. Frontline teams rehearse the update and the de-escalation before the shift.',
    accent: 'emerald',
    stakesTitle: 'A policy slide isn’t a calm voice',
    stakesCopy:
      'Teams must apply rebooking rules while a queue gets louder. That is a speaking skill, and it improves with practice.',
    useCases: [
      {
        title: 'Gate delays and missed connections',
        role: 'Gate agents & airport customer care',
        products: 'elevate',
        summary:
          'Rehearse clear updates to frustrated travellers in Elevate.',
      },
      {
        title: 'High-stress passenger de-escalation',
        role: 'Ground handling & cabin teams',
        products: 'elevate',
        summary: 'De-escalate baggage, seating, and weather disputes without inflaming conflict.',
      },
      {
        title: 'Frontline supervisor coaching',
        role: 'Duty managers & station leads',
        products: 'elevate',
        summary: 'Supervisors rehearse escalated hand-offs and post-shift debriefs.',
      },
    ],
    elevateImpact: [
      'Rehearse gate delays, baggage issues, and rebooking in text, voice, or video',
      'Coach steady pacing, clear next steps and empathetic phrasing under pressure',
      'Adapt real airline service guidelines into repeatable pre-shift practice scenarios',
    ],
    livePreview: {
      scenarioLabel: 'Missed-connection gate escalation',
      personaName: 'Rohan Deshmukh',
      personaRole: 'Delayed passenger',
      pushbackQuote:
        'Nobody told us anything for forty minutes and I am about to miss my connecting flight. What are you doing right now?',
      weakHabit: 'Repeating generic policy apologies without giving an immediate concrete action.',
      betterPhrase:
        'You are right to expect clearer updates. I am checking the next confirmed connection right now and will hand you your rebooked boarding pass and meal voucher within three minutes.',
      illustrativeScore: 89,
    },
    faqs: [
      {
        q: 'How does conversation practice help airport teams?',
        a: 'Elevate builds calm phrasing and clear next steps before peak disruption—without live passengers on the line.',
      },
      {
        q: 'What can station teams rehearse?',
        a: 'Gate delays, baggage issues, rebooking and de-escalation, in text, voice, or video.',
      },
    ],
  },
  {
    slug: 'enterprise-teams',
    shortName: 'Enterprise Teams',
    name: 'Enterprise Sales, Support & Leadership',
    navSub: 'Sales, support, retail, healthcare & managers',
    seoTitle: 'Sales, Support & Manager Roleplay Practice',
    seoDescription:
      'Practise price objections, service recovery and feedback conversations with AI roleplay in text, voice or video.',
    eyebrow: 'Industry solution · Enterprise & Cross-Sector',
    headline: 'Objection practice your team can repeat',
    headlineAccent: 'before it matters.',
    lede: 'Discounts, escalations, performance reviews. Sales, support and managers rehearse the conversation with an AI counterpart that pushes back.',
    accent: 'cobalt',
    stakesTitle: 'Watching a call isn’t learning to run one',
    stakesCopy:
      'Shadowing shows what good sounds like. Only saying it yourself, against real pushback, builds it.',
    useCases: [
      {
        title: 'Sales discovery and objection handling',
        role: 'Account executives & BDRs',
        products: 'elevate',
        summary:
          'Buyer pushback practice in Elevate before pipeline calls.',
      },
      {
        title: 'Customer support & service recovery',
        role: 'Support, retail, telecom & hospitality',
        products: 'elevate',
        summary: 'Recovery conversations in Elevate.',
      },
      {
        title: 'Healthcare & patient communication',
        role: 'Front-desk & care coordination staff',
        products: 'elevate',
        summary: 'Appointments, billing, and sensitive follow-ups—clear and reassuring.',
      },
      {
        title: 'Manager feedback & new-hire onboarding',
        role: 'People managers & HR leaders',
        products: 'elevate',
        summary: 'Review and coaching practice in Elevate.',
      },
    ],
    elevateImpact: [
      'Map sales playbooks, support standards, and HR guides into Elevate scenarios',
      'Help new hires reach conversation confidence in days instead of learning on live buyers',
      'Give managers a private partner to rehearse performance reviews and sensitive discussions',
    ],
    livePreview: {
      scenarioLabel: 'Enterprise pricing & term negotiation',
      personaName: 'Priya Raman',
      personaRole: 'Procurement & HR Director',
      pushbackQuote:
        'Based on the scope we discussed, I was expecting closer to fifteen per cent off before we sign.',
      weakHabit: 'Conceding immediately without tying any concession to commitment or scope.',
      betterPhrase:
        'I want to make the numbers work cleanly for your budget. If we agree on a twelve-month term across both teams, I can offer eight per cent off with onboarding included.',
      illustrativeScore: 84,
    },
    faqs: [
      {
        q: 'Which functions see impact first?',
        a: 'Sales discovery, support escalations, onboarding cohorts, and manager feedback conversations.',
      },
      {
        q: 'How do we evaluate the suite?',
        a: 'Book a walkthrough with our team, or start free at bienelevate.com.',
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustrySolution | undefined {
  return INDUSTRY_SOLUTIONS.find((item) => item.slug === slug);
}

export interface CinemaBeat {
  step: string;
  label: string;
  title: string;
  caption: string;
  callout: string;
}

export interface ShowcaseReel {
  id: 'elevate';
  product: string;
  category: string;
  headline: string;
  summary: string;
  accent: 'amber' | 'cobalt';
  beats: CinemaBeat[];
}

export const SHOWCASE_REELS: ShowcaseReel[] = [
  {
    id: 'elevate',
    product: 'Bien Elevate',
    category: 'AI workplace practice',
    headline: 'Watch a tough conversation become calm readiness.',
    summary:
      'Choose a scenario, practise in text, voice, or video, and get structured coaching before go-live.',
    accent: 'cobalt',
    beats: [
      {
        step: '01',
        label: 'Choose moment',
        title: 'Pick a template or custom scenario',
        caption: 'Industry scenarios or your own prompts—role, stakes, difficulty.',
        callout: 'Templates + custom prompts',
      },
      {
        step: '02',
        label: 'Practise',
        title: 'Talk naturally while the AI pushes back',
        caption: 'Real-time dialog that responds to what you say—not a script.',
        callout: 'Text, voice, or video',
      },
      {
        step: '03',
        label: 'Debrief',
        title: 'Get coaching after the session',
        caption: 'Scores and concrete phrasing to use on the next attempt.',
        callout: 'Structured feedback',
      },
      {
        step: '04',
        label: 'Walk in ready',
        title: 'Repeat until the moment feels familiar',
        caption: 'Private practice before customers, panels, or teams hear you.',
        callout: 'Composed under pressure',
      },
    ],
  },
];

export const HOME_FAQS = [
  {
    q: 'What is Bien Elevate?',
    a: 'An AI roleplay practice tool for workplace conversations. You talk in text, voice, or video, the counterpart pushes back, and you get coaching after each session.',
  },
  {
    q: 'Can we try it before talking to sales?',
    a: 'Yes. You can start a practice conversation free at bienelevate.com.',
  },
  {
    q: 'Does it replace our trainers or managers?',
    a: 'No. It adds practice between coaching sessions, so people arrive better prepared.',
  },
  {
    q: 'What does Bien Vitalis watch?',
    a: 'Websites, APIs, SSL certificates, domains and servers, with alerting, on-call schedules and status pages.',
  },
  {
    q: 'Which industries is it for?',
    a: 'Banking and financial services, insurance, automotive, education, aviation, and enterprise sales, support, and management teams—with your own playbooks where you provide them.',
  },
  {
    q: 'Can we use our own content?',
    a: 'Confirm with our team how your internal guidelines map to practice scenarios.',
  },
  {
    q: 'How do you keep AI accountable?',
    a: 'Private workspaces, explainable feedback, and human sign-off on decisions that affect people. See our Responsible AI principles for detail.',
  },
] as const;
