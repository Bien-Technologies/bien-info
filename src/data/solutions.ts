export interface IndustryUseCase {
  title: string;
  role: string;
  products: 'skilluna' | 'elevate' | 'both';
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
  skillunaImpact: string[];
  elevateImpact: string[];
  livePreview: {
    scenarioLabel: string;
    personaName: string;
    personaRole: string;
    pushbackQuote: string;
    weakHabit: string;
    betterPhrase: string;
    skillunaTrack: string;
    skillunaStages: string[];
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
    seoTitle: 'BFSI & Banking: Skilluna & Elevate',
    seoDescription:
      'Branch and lending teams: verified capability in Skilluna and customer conversation practice in Elevate.',
    eyebrow: 'Industry solution · BFSI & Banking',
    headline: 'Clear conversations and verified',
    headlineAccent: 'product mastery across every branch.',
    lede: 'One unclear disclosure costs trust. Skilluna builds product mastery; Elevate rehearses lending, collections, and branch conversations before go-live.',
    accent: 'cobalt',
    stakesTitle: 'Why slide decks fail on the branch floor',
    stakesCopy:
      'Rates and policies shift often; customers bring real pressure. Slide decks rarely prepare teams for collections or loan negotiations.',
    useCases: [
      {
        title: 'Loan and card conversations',
        role: 'Relationship managers & branch teams',
        products: 'both',
        summary:
          'Build product knowledge in Skilluna, then rehearse fee and tenure objections in Elevate.',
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
        products: 'both',
        summary: 'Certificates in Skilluna; plain-language prepayment terms in Elevate.',
      },
      {
        title: 'New-joiner branch ramp-up',
        role: 'L&D leads & regional managers',
        products: 'skilluna',
        summary: 'Role plans, guided journeys, and branch readiness in manager views.',
      },
    ],
    skillunaImpact: [
      'Map branch, lending and advisory skill gaps against target role profiles',
      'Roll out updated product courses alongside instructor-led refreshers',
      'Issue verifiable completion certificates before teams handle complex products',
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
      skillunaTrack: 'Retail Lending & Transparent Advisory',
      skillunaStages: ['Product rules', 'Fee clarity', 'Assessed', 'Certified'],
      illustrativeScore: 86,
    },
    faqs: [
      {
        q: 'How do Skilluna and Elevate work together for banks?',
        a: 'Skilluna verifies product and policy knowledge. Elevate rehearses customer conversations with structured feedback before teams go live.',
      },
      {
        q: 'Can we use our own product guides?',
        a: 'Yes in Skilluna for courses and roles. For Elevate scenarios, confirm with our team how your playbooks map to practice.',
      },
    ],
  },
  {
    slug: 'insurance',
    shortName: 'Insurance',
    name: 'Insurance',
    navSub: 'Delicate claims, disclosures & renewals',
    seoTitle: 'Insurance Training & Roleplay: Skilluna & Elevate',
    seoDescription:
      'Life, health, motor, and general insurance: policy mastery in Skilluna and claims or disclosure practice in Elevate.',
    eyebrow: 'Industry solution · Insurance',
    headline: 'Empathy at claims time. Clarity',
    headlineAccent: 'before a policy is signed.',
    lede: 'Claims, disclosures, and renewals need empathy and accuracy. Skilluna builds policy mastery; Elevate rehearses the calls that protect trust.',
    accent: 'amber',
    stakesTitle: 'Every misstated exclusion becomes a future dispute',
    stakesCopy:
      'Complex wording meets emotional customers. Teams need verified policy knowledge and safe practice for hard conversations.',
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
        products: 'both',
        summary:
          'Verify policy knowledge in Skilluna; practise riders and exclusions in plain language in Elevate.',
      },
      {
        title: 'Renewal and objection conversations',
        role: 'Retention & renewal specialists',
        products: 'both',
        summary: 'Renewal skill gaps in Skilluna; premium-change answers in Elevate.',
      },
      {
        title: 'Distributor & advisor certification',
        role: 'Agency & partner L&D teams',
        products: 'skilluna',
        summary: 'Advisor journeys and publicly verifiable completion certificates.',
      },
    ],
    skillunaImpact: [
      'Organise life, health, motor and general product courses in one searchable catalogue',
      'Spot advisor knowledge gaps early through practical assessments before renewal cycles',
      'Back completed distributor training with publicly verifiable certificates',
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
      skillunaTrack: 'Claims Empathy & Policy Disclosure',
      skillunaStages: ['Coverage map', 'Claims care', 'Assessed', 'Certified'],
      illustrativeScore: 88,
    },
    faqs: [
      {
        q: 'Which insurance lines fit Bien?',
        a: 'Life, health, motor, and general—onboarding, disclosures, renewals, and claims practice.',
      },
      {
        q: 'Does AI replace claims judgement?',
        a: 'No. Practice and learning support humans; specialists decide every real claim.',
      },
    ],
  },
  {
    slug: 'automobile',
    shortName: 'Automobile',
    name: 'Automobile & Dealerships',
    navSub: 'Showroom walk-ins & service estimates',
    seoTitle: 'Dealership Training & Roleplay: Skilluna & Elevate',
    seoDescription:
      'Showroom and service advisors: model knowledge in Skilluna and walk-in or estimate conversations in Elevate.',
    eyebrow: 'Industry solution · Automobile',
    headline: 'Turn every showroom walk-in and',
    headlineAccent: 'service bay into lasting loyalty.',
    lede: 'Buyers arrive informed. Skilluna keeps teams current on models and service; Elevate rehearses trade-ins and estimate conversations.',
    accent: 'amber',
    stakesTitle: 'Great vehicles still lose deals in five awkward minutes',
    stakesCopy:
      'Launches and EV shifts leave little margin for guesswork. Networks need fast readiness plus practice for price and repair talks.',
    useCases: [
      {
        title: 'Showroom walk-ins and variant framing',
        role: 'Dealership sales consultants',
        products: 'both',
        summary:
          'Master trims and EV comparisons in Skilluna; rehearse buyer questions in Elevate.',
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
        products: 'both',
        summary: 'Service estimates and parts value—clear enough to earn workshop trust.',
      },
      {
        title: 'Multi-dealership launch certification',
        role: 'OEM & dealer group training leads',
        products: 'skilluna',
        summary: 'Launch readiness and certification across showrooms and workshops.',
      },
    ],
    skillunaImpact: [
      'Launch structured model, EV and after-sales learning journeys across dealer networks',
      'Give dealer principals clear manager views of certified showroom and workshop staff',
      'Help advisors plan career progression from executive to team lead and workshop head',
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
      skillunaTrack: 'Dealership Advisory & Model Launch Readiness',
      skillunaStages: ['Model craft', 'Value framing', 'Assessed', 'Certified'],
      illustrativeScore: 85,
    },
    faqs: [
      {
        q: 'Can dealer groups roll out across branches?',
        a: 'Yes—Skilluna for learning and manager views; Elevate for showroom and service conversations.',
      },
      {
        q: 'Does it fit busy floor staff?',
        a: 'Short Skilluna modules and focused Elevate sessions fit between customer visits.',
      },
    ],
  },
  {
    slug: 'education',
    shortName: 'Education & Universities',
    name: 'Education & Universities',
    navSub: 'Admissions, parent talks & campus placements',
    seoTitle: 'Education & Universities: Skilluna & Elevate',
    seoDescription:
      'Schools and universities: skill pathways in Skilluna and placement, admissions, or parent conversations in Elevate.',
    eyebrow: 'Industry solution · Education & Universities',
    headline: 'Prepare students for careers and',
    headlineAccent: 'staff for every family conversation.',
    lede: 'Counsellors need parent conversations; students need interview clarity. Skilluna tracks skills; Elevate rehearses vivas and panels privately.',
    accent: 'cobalt',
    stakesTitle: 'Academic marks alone rarely win the interview room',
    stakesCopy:
      'Strong grades do not guarantee interview poise. Staff and students need safe, repeatable conversation practice.',
    useCases: [
      {
        title: 'Campus placement interview practice',
        role: 'Final-year students & placement cells',
        products: 'both',
        summary:
          'Map skill gaps in Skilluna; students rehearse HR, case, and role interviews in Elevate with phrasing feedback.',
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
        products: 'both',
        summary: 'Programme alignment in Skilluna; honest admissions and fee talks in Elevate.',
      },
      {
        title: 'Sensitive parent-teacher meetings',
        role: 'Educators & academic coordinators',
        products: 'elevate',
        summary: 'Constructive parent-teacher feedback—structured and collaborative.',
      },
    ],
    skillunaImpact: [
      'Offer structured skill tracks, recommended courses and peer learning communities',
      'Compare student readiness today against real career role expectations',
      'Issue verifiable skill certificates graduates can share alongside applications',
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
      skillunaTrack: 'Career Readiness & Placement Pathway',
      skillunaStages: ['Core skills', 'Mock viva', 'Assessed', 'Verified'],
      illustrativeScore: 87,
    },
    faqs: [
      {
        q: 'Can universities use Bien for students and staff?',
        a: 'Yes—placement paths and certificates in Skilluna; interviews and parent talks in Elevate.',
      },
      {
        q: 'Can graduates share verified skills?',
        a: 'Skilluna certificates include a public verification page for recruiters.',
      },
    ],
  },
  {
    slug: 'aviation',
    shortName: 'Aviation',
    name: 'Aviation & Airport Operations',
    navSub: 'Gate delays, rebooking & de-escalation',
    seoTitle: 'Aviation Frontline: Skilluna & Elevate',
    seoDescription:
      'Airport and airline teams: verified procedures in Skilluna and de-escalation practice in Elevate.',
    eyebrow: 'Industry solution · Aviation',
    headline: 'Calm composure at the gate when',
    headlineAccent: 'every minute is under pressure.',
    lede: 'Delays and missed connections happen in public. Skilluna verifies procedures; Elevate rehearses calm passenger updates and de-escalation.',
    accent: 'emerald',
    stakesTitle: 'When a flight delays, tone matters as much as policy',
    stakesCopy:
      'Teams must apply rebooking rules while defusing queues in seconds. Classroom refreshers fade without practice.',
    useCases: [
      {
        title: 'Gate delays and missed connections',
        role: 'Gate agents & airport customer care',
        products: 'both',
        summary:
          'Verify procedures in Skilluna; rehearse clear updates to frustrated travellers in Elevate.',
      },
      {
        title: 'High-stress passenger de-escalation',
        role: 'Ground handling & cabin teams',
        products: 'elevate',
        summary: 'De-escalate baggage, seating, and weather disputes without inflaming conflict.',
      },
      {
        title: 'Consistent SOP & service certification',
        role: 'Aviation training & quality leads',
        products: 'skilluna',
        summary: 'SOP assessments, manager views, and certificates by station and shift.',
      },
      {
        title: 'Frontline supervisor coaching',
        role: 'Duty managers & station leads',
        products: 'both',
        summary: 'Supervisors rehearse escalated hand-offs and post-shift debriefs.',
      },
    ],
    skillunaImpact: [
      'Deliver role-based learning paths across check-in, gate, lounge and ground-handling teams',
      'Surface skill gaps across stations before peak travel seasons',
      'Maintain verifiable completion records backed by structured assessments',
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
      skillunaTrack: 'Station Service & De-escalation Readiness',
      skillunaStages: ['Care rules', 'De-escalate', 'Assessed', 'Certified'],
      illustrativeScore: 89,
    },
    faqs: [
      {
        q: 'How does conversation practice help airport teams?',
        a: 'Elevate builds calm phrasing and clear next steps before peak disruption—without live passengers on the line.',
      },
      {
        q: 'Can managers track readiness across shifts?',
        a: 'Skilluna manager views show capability, plans, and verified certificates by team.',
      },
    ],
  },
  {
    slug: 'enterprise-teams',
    shortName: 'Enterprise Teams',
    name: 'Enterprise Sales, Support & Leadership',
    navSub: 'Sales, support, retail, healthcare & managers',
    seoTitle: 'Enterprise Sales, Support & Managers: Skilluna & Elevate',
    seoDescription:
      'B2B sales, support, retail, healthcare, and managers: Skilluna pathways plus Elevate roleplay in text, voice, or video.',
    eyebrow: 'Industry solution · Enterprise & Cross-Sector',
    headline: 'Ready teams across sales, support,',
    headlineAccent: 'retail, healthcare and leadership.',
    lede: 'Onboarding, sales, support, and management conversations scale poorly when expertise stays in a few people. Skilluna and Elevate make readiness repeatable.',
    accent: 'cobalt',
    stakesTitle: 'Growth slows whenever capability lives in only a few people',
    stakesCopy:
      'Scaling quality means every team member can learn, practise, and prove—not only your top performers.',
    useCases: [
      {
        title: 'Sales discovery and objection handling',
        role: 'Account executives & BDRs',
        products: 'both',
        summary:
          'Product courses in Skilluna; buyer pushback practice in Elevate before pipeline calls.',
      },
      {
        title: 'Customer support & service recovery',
        role: 'Support, retail, telecom & hospitality',
        products: 'both',
        summary: 'Support standards in Skilluna; recovery conversations in Elevate.',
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
        products: 'both',
        summary: 'Onboarding plans in Skilluna; review and coaching practice in Elevate.',
      },
    ],
    skillunaImpact: [
      'Unify onboarding, upskilling, career paths, community and instructor-led sessions',
      'Show leaders real skill-gap progress instead of vanity course-completion percentages',
      'Give employees clear internal career pathways backed by verified capability',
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
      skillunaTrack: 'Consultative Enterprise Sales & Negotiation',
      skillunaStages: ['Discovery', 'Value case', 'Assessed', 'Certified'],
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
  id: 'skilluna' | 'elevate';
  product: string;
  category: string;
  headline: string;
  summary: string;
  accent: 'amber' | 'cobalt';
  beats: CinemaBeat[];
}

export const SHOWCASE_REELS: ShowcaseReel[] = [
  {
    id: 'skilluna',
    product: 'Bien Skilluna',
    category: 'Learning, Skills & Verified Capability',
    headline: 'Watch training turn into visible capability.',
    summary:
      'From courses to skill gaps, assessment, and certificates anyone can verify.',
    accent: 'amber',
    beats: [
      {
        step: '01',
        label: 'Spot the gap',
        title: 'See where capability sits today versus target role goals',
        caption:
          'Managers and learners view real role strengths and priority gaps side by side instead of guessing from course completions.',
        callout: 'Today vs. Target Role view',
      },
      {
        step: '02',
        label: 'Guide learning',
        title: 'Match every learner to the right courses and peer sessions',
        caption:
          'Recommended modules, instructor-led sessions and community learning line up directly with each active development plan.',
        callout: 'Personalised plan + community',
      },
      {
        step: '03',
        label: 'Assess mastery',
        title: 'Check practical understanding, not passive attendance',
        caption:
          'Learners apply skills through structured assessments so progress reflects real readiness for the next challenge.',
        callout: 'Assessed role readiness',
      },
      {
        step: '04',
        label: 'Prove & grow',
        title: 'Issue verifiable certificates and open clear career paths',
        caption:
          'Completed journeys earn a certificate with a public verification page and reveal clear stepping stones toward the next role.',
        callout: 'Public verification + career path',
      },
    ],
  },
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
    q: 'How do Skilluna and Elevate work together?',
    a: 'Bien Skilluna builds and verifies knowledge and skills. Bien Elevate lets people practise applying that knowledge in realistic workplace conversations with structured feedback.',
  },
  {
    q: 'Which industries do you support?',
    a: 'Banking and financial services, insurance, automotive, education, aviation, and enterprise sales, support, and management teams—with your own courses and playbooks where you provide them.',
  },
  {
    q: 'Can we use our own content?',
    a: 'Organisations can structure courses and roles in Bien Skilluna. For Elevate, confirm with our team how your internal guidelines map to practice scenarios.',
  },
  {
    q: 'How do you keep AI accountable?',
    a: 'Private workspaces, explainable feedback, and human sign-off on decisions that affect people. See our Responsible AI principles for detail.',
  },
] as const;
