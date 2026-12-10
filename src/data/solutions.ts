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
    seoTitle: 'BFSI & Banking Workforce Readiness: Bien Skilluna & BienElevate',
    seoDescription:
      'Prepare bank branches, NBFCs, lending and wealth teams with verified product capability in Bien Skilluna and out-loud AI voice rehearsal in BienElevate.',
    eyebrow: 'Industry solution · BFSI & Banking',
    headline: 'Clear conversations and verified',
    headlineAccent: 'product mastery across every branch.',
    lede: 'In banking, lending and wealth management, one hesitant answer or unclear charge disclosure costs trust immediately. Pair Bien Skilluna for structured product mastery with BienElevate so relationship teams rehearse high-stakes calls out loud before speaking to customers.',
    accent: 'cobalt',
    stakesTitle: 'Why slide decks fail on the branch floor',
    stakesCopy:
      'Financial products change frequently, while customers bring real hesitation around rates, eligibility and repayment pressure. Reading a policy PDF never builds steady tone during a tough collections call or a sensitive loan negotiation.',
    useCases: [
      {
        title: 'Loan and card conversations',
        role: 'Relationship managers & branch teams',
        products: 'both',
        summary:
          'Build crisp product knowledge in Bien Skilluna, then rehearse customer objections around interest, tenure and processing charges with Lumora.',
      },
      {
        title: 'Respectful collections calls',
        role: 'Collections & recovery specialists',
        products: 'elevate',
        summary:
          'Practise calm, firm and empathetic repayment conversations under stress so agents stay composed and transparent with borrowers.',
      },
      {
        title: 'Clear fee and term disclosures',
        role: 'Branch advisors & telesales',
        products: 'both',
        summary:
          'Assess policy understanding with verifiable certificates and rehearse explaining prepayment terms plainly without rushing through fine print.',
      },
      {
        title: 'New-joiner branch ramp-up',
        role: 'L&D leads & regional managers',
        products: 'skilluna',
        summary:
          'Map each new hire against role skill goals, assign guided learning journeys and track readiness across branches from clear manager views.',
      },
    ],
    skillunaImpact: [
      'Map branch, lending and advisory skill gaps against target role profiles',
      'Roll out updated product courses alongside instructor-led refreshers',
      'Issue verifiable completion certificates before teams handle complex products',
    ],
    elevateImpact: [
      'Rehearse loan pitches, wealth discovery and collections calls out loud with Lumora',
      'Turn internal bank guides and standard operating scripts into realistic practice sessions',
      'Receive immediate phrasing feedback on clarity, tone and accurate disclosure',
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
        q: 'How do Bien Skilluna and BienElevate work together for banks and NBFCs?',
        a: 'Bien Skilluna builds and verifies product knowledge, policy clarity and role progression across branches, while BienElevate lets advisors and collections teams rehearse actual customer conversations out loud before going live.',
      },
      {
        q: 'Can financial institutions bring their own internal product guides and policies?',
        a: 'Yes. Organisations can structure their own courses and role frameworks in Bien Skilluna and adapt real internal playbooks and policy guidelines into realistic spoken practice sessions on BienElevate.',
      },
      {
        q: 'Do regional managers get visibility without micromanaging every call?',
        a: 'Yes. Bien Skilluna provides clear manager views of skill-gap progress and verified certificates, while individuals build spoken fluency privately before stepping into live client reviews.',
      },
    ],
  },
  {
    slug: 'insurance',
    shortName: 'Insurance',
    name: 'Insurance',
    navSub: 'Delicate claims, disclosures & renewals',
    seoTitle: 'Insurance Team Training & AI Roleplay: Bien Skilluna & BienElevate',
    seoDescription:
      'Equip life, health, motor and general insurance teams with verifiable policy training in Bien Skilluna and realistic claims and disclosure rehearsal in BienElevate.',
    eyebrow: 'Industry solution · Insurance',
    headline: 'Empathy at claims time. Clarity',
    headlineAccent: 'before a policy is signed.',
    lede: 'Across life, health, motor and general insurance, reputation is won or lost in delicate moments: explaining exclusions honestly, guiding anxious families through claims and handling renewal doubts without pressure.',
    accent: 'amber',
    stakesTitle: 'Every misstated exclusion becomes a future dispute',
    stakesCopy:
      'Advisors and claims desks juggle intricate policy wording alongside emotional customers. Teams need both structured mastery of policy mechanics and safe spoken rehearsal for difficult calls.',
    useCases: [
      {
        title: 'Delicate and disputed claims calls',
        role: 'Claims handlers & customer care',
        products: 'elevate',
        summary:
          'Practise explaining claim documentation, waiting periods and partial approvals calmly while acknowledging customer stress.',
      },
      {
        title: 'Honest policy disclosures',
        role: 'Agents, bancassurance & telesales',
        products: 'both',
        summary:
          'Verify policy knowledge in Bien Skilluna and practise stating waiting periods, riders and exclusions in plain language with Lumora.',
      },
      {
        title: 'Renewal and objection conversations',
        role: 'Retention & renewal specialists',
        products: 'both',
        summary:
          'Compare advisor readiness against renewal role skills and rehearse answering premium-change questions with grounded value framing.',
      },
      {
        title: 'Distributor & advisor certification',
        role: 'Agency & partner L&D teams',
        products: 'skilluna',
        summary:
          'Deliver structured journeys for new advisors and issue certificates backed by a public verification page for transparent proof of completion.',
      },
    ],
    skillunaImpact: [
      'Organise life, health, motor and general product courses in one searchable catalogue',
      'Spot advisor knowledge gaps early through practical assessments before renewal cycles',
      'Back completed distributor training with publicly verifiable certificates',
    ],
    elevateImpact: [
      'Rehearse sensitive claims conversations with an AI partner that responds with natural emotion',
      'Practise clear, unhurried explanation of waiting periods, deductions and riders',
      'Give advisors immediate notes on empathy, accuracy and phrasing alternatives',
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
        q: 'Which insurance lines fit Bien Skilluna and BienElevate?',
        a: 'Teams across life, health, motor and general insurance use both products for advisor onboarding, transparent policy disclosures, renewal handling and delicate claims care.',
      },
      {
        q: 'How does Bien Skilluna help distributed agent networks?',
        a: 'Skilluna combines recommended courses, instructor-led sessions, peer community and verifiable certificates in one accessible experience so distributed advisors stay aligned with current products.',
      },
      {
        q: 'Does AI replace human claims judgement?',
        a: 'No. AI helps teams practise communication and spot learning gaps. Human advisors, underwriters and claims specialists remain in full control of every real customer decision.',
      },
    ],
  },
  {
    slug: 'automobile',
    shortName: 'Automobile',
    name: 'Automobile & Dealerships',
    navSub: 'Showroom walk-ins & service estimates',
    seoTitle: 'Automobile Dealership Training & Roleplay: Bien Skilluna & BienElevate',
    seoDescription:
      'Prepare dealership sales consultants and after-sales service advisors with product mastery in Bien Skilluna and realistic walk-in and estimate rehearsal in BienElevate.',
    eyebrow: 'Industry solution · Automobile',
    headline: 'Turn every showroom walk-in and',
    headlineAccent: 'service bay into lasting loyalty.',
    lede: 'Modern buyers walk into dealerships having already researched trims, EV range and competitor pricing online. Bien Skilluna keeps showroom and workshop teams sharp on every model launch, while BienElevate prepares them to handle trade-in negotiations and service estimates calmly out loud.',
    accent: 'amber',
    stakesTitle: 'Great vehicles still lose deals in five awkward minutes',
    stakesCopy:
      'New model launches, EV transitions and rising workshop expectations leave little margin for guesswork. Dealership groups need fast model readiness across locations alongside real spoken practice for pricing and repair conversations.',
    useCases: [
      {
        title: 'Showroom walk-ins and variant framing',
        role: 'Dealership sales consultants',
        products: 'both',
        summary:
          'Master new trims, safety features and EV comparisons in Bien Skilluna, then rehearse buyer questions and feature value framing with Lumora.',
      },
      {
        title: 'Trade-in and discount negotiations',
        role: 'Sales executives & showroom leads',
        products: 'elevate',
        summary:
          'Practise holding value calmly when a buyer compares competitor discounts or challenges a used-car valuation.',
      },
      {
        title: 'Service-desk repair estimates',
        role: 'After-sales service advisors',
        products: 'both',
        summary:
          'Explain preventive maintenance, genuine parts and labour estimates clearly so vehicle owners trust the workshop recommendation.',
      },
      {
        title: 'Multi-dealership launch certification',
        role: 'OEM & dealer group training leads',
        products: 'skilluna',
        summary:
          'Track launch readiness across every showroom, spot knowledge gaps by dealership and certify sales and service roles quickly.',
      },
    ],
    skillunaImpact: [
      'Launch structured model, EV and after-sales learning journeys across dealer networks',
      'Give dealer principals clear manager views of certified showroom and workshop staff',
      'Help advisors plan career progression from executive to team lead and workshop head',
    ],
    elevateImpact: [
      'Rehearse tough showroom objections, finance queries and trade-in pushback out loud',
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
        q: 'Can OEMs and multi-city dealer groups roll this out across branches?',
        a: 'Yes. Bien Skilluna connects courses, assessments, career paths and manager views across locations, while BienElevate lets sales and service staff rehearse realistic customer scenarios tailored to your vehicles.',
      },
      {
        q: 'How does this help after-sales service advisors?',
        a: 'Service advisors often face price resistance when presenting repair estimates. Rehearsing those conversations out loud helps them explain safety, warranty and parts clearly rather than rushing or discounting.',
      },
      {
        q: 'Is it practical for busy dealership staff with limited desk time?',
        a: 'Yes. Focused learning modules in Skilluna and short spoken rehearsals with instant coaching in BienElevate fit naturally around showroom traffic.',
      },
    ],
  },
  {
    slug: 'education',
    shortName: 'Education & Universities',
    name: 'Education & Universities',
    navSub: 'Admissions, parent talks & campus placements',
    seoTitle: 'Education & University Readiness: Bien Skilluna & BienElevate',
    seoDescription:
      'Support schools, coaching institutes, edtech teams and universities with structured skill pathways in Bien Skilluna and spoken interview, admissions and parent-talk practice in BienElevate.',
    eyebrow: 'Industry solution · Education & Universities',
    headline: 'Prepare students for careers and',
    headlineAccent: 'staff for every family conversation.',
    lede: 'From schools and coaching institutes to universities and placement cells, institutions serve two vital journeys: equipping counsellors and educators for empathetic parent conversations, and preparing students to speak with clarity in vivas and campus interviews.',
    accent: 'cobalt',
    stakesTitle: 'Academic marks alone rarely win the interview room',
    stakesCopy:
      'Capable students often freeze during their first live technical or HR interview, while admissions and teaching staff navigate deeply personal parent expectations every week. Safe, repeatable practice transforms confidence on both sides.',
    useCases: [
      {
        title: 'Campus placement interview practice',
        role: 'Final-year students & placement cells',
        products: 'both',
        summary:
          'Map industry skill gaps in Bien Skilluna and let students rehearse real HR, case and role interviews out loud with instant phrasing feedback.',
      },
      {
        title: 'Academic viva and presentation prep',
        role: 'University cohorts & faculty',
        products: 'elevate',
        summary:
          'Give learners a private space to defend projects, answer follow-up questions and refine spoken clarity before panel assessments.',
      },
      {
        title: 'Admissions counselling conversations',
        role: 'School, edtech & university counsellors',
        products: 'both',
        summary:
          'Align counsellors on programme outcomes in Skilluna and rehearse guiding prospective students and parents honestly through choices and fees.',
      },
      {
        title: 'Sensitive parent-teacher meetings',
        role: 'Educators & academic coordinators',
        products: 'elevate',
        summary:
          'Practise sharing constructive academic or behavioural feedback with care, structure and calm collaboration.',
      },
    ],
    skillunaImpact: [
      'Offer structured skill tracks, recommended courses and peer learning communities',
      'Compare student readiness today against real career role expectations',
      'Issue verifiable skill certificates graduates can share alongside applications',
    ],
    elevateImpact: [
      'Let students rehearse placement interviews and vivas privately until answers feel natural',
      'Prepare admissions counsellors for parent questions around outcomes, curriculum and fees',
      'Help educators rehearse delicate parent-teacher discussions with constructive phrasing',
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
        q: 'Can universities use Bien for both student placement readiness and staff training?',
        a: 'Yes. Placement cells pair Bien Skilluna career tracks and verifiable certificates with BienElevate spoken interview practice, while admissions and faculty teams rehearse parent and prospective-student conversations.',
      },
      {
        q: 'Can students share proof of completed skills with recruiters?',
        a: 'Yes. Certificates completed in Bien Skilluna include a public verification page so recruiters and institutions can confirm completion directly.',
      },
      {
        q: 'Is BienElevate helpful for shy or first-generation interviewees?',
        a: 'Yes. Because learners practise privately out loud with Lumora and receive gentle, concrete phrasing notes, they build poise before facing a real interview panel.',
      },
    ],
  },
  {
    slug: 'aviation',
    shortName: 'Aviation',
    name: 'Aviation & Airport Operations',
    navSub: 'Gate delays, rebooking & de-escalation',
    seoTitle: 'Aviation Frontline Training & Roleplay: Bien Skilluna & BienElevate',
    seoDescription:
      'Prepare airline, airport and ground-handling teams with verifiable procedure mastery in Bien Skilluna and calm, realistic de-escalation rehearsal in BienElevate.',
    eyebrow: 'Industry solution · Aviation',
    headline: 'Calm composure at the gate when',
    headlineAccent: 'every minute is under pressure.',
    lede: 'Airlines, airport teams and ground handlers operate where schedule disruptions, missed connections and anxious travellers collide in full public view. Bien Skilluna keeps procedures and service standards verified across shifts, while BienElevate lets staff rehearse high-stress passenger moments out loud.',
    accent: 'emerald',
    stakesTitle: 'When a flight delays, tone matters as much as policy',
    stakesCopy:
      'Frontline airport teams must apply exact rebooking and care rules while defusing tense queues in seconds. Annual classroom refreshers fade quickly without practical spoken rehearsal.',
    useCases: [
      {
        title: 'Gate delays and missed connections',
        role: 'Gate agents & airport customer care',
        products: 'both',
        summary:
          'Verify rebooking and passenger-rights procedures in Skilluna, then rehearse delivering clear updates to frustrated travellers with Lumora.',
      },
      {
        title: 'High-stress passenger de-escalation',
        role: 'Ground handling & cabin teams',
        products: 'elevate',
        summary:
          'Practise lowering tension respectfully during baggage issues, seating disputes or weather holds without escalating conflict.',
      },
      {
        title: 'Consistent SOP & service certification',
        role: 'Aviation training & quality leads',
        products: 'skilluna',
        summary:
          'Track station-by-station capability across shifts with structured assessments, manager views and verifiable certificates.',
      },
      {
        title: 'Frontline supervisor coaching',
        role: 'Duty managers & station leads',
        products: 'both',
        summary:
          'Prepare new shift leads for escalated passenger hand-offs and concise post-shift team debriefs.',
      },
    ],
    skillunaImpact: [
      'Deliver role-based learning paths across check-in, gate, lounge and ground-handling teams',
      'Surface skill gaps across stations before peak travel seasons',
      'Maintain verifiable completion records backed by structured assessments',
    ],
    elevateImpact: [
      'Rehearse tense gate-delay, baggage and rebooking interactions safely out loud',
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
        q: 'How does voice rehearsal help airport and airline teams?',
        a: 'Frontline aviation staff deal with time-pressured spoken interactions where calmness and clear next steps prevent escalation. Practising those scenarios out loud builds muscle memory before peak travel disruption.',
      },
      {
        q: 'Can station managers track training readiness across multiple shifts?',
        a: 'Yes. Bien Skilluna provides manager views showing role capability, active development plans and verified certificate status across distributed station teams.',
      },
      {
        q: 'Does Bien Technologies also support critical customer-facing portals and booking websites?',
        a: 'Yes. Engineering and operations teams can pair Bien Vitalis to monitor passenger portals, APIs, domains and security certificates from multiple locations.',
      },
    ],
  },
  {
    slug: 'enterprise-teams',
    shortName: 'Enterprise Teams',
    name: 'Enterprise Sales, Support & Leadership',
    navSub: 'Sales, support, retail, healthcare & managers',
    seoTitle: 'Enterprise Sales, Support & Manager Readiness: Bien Skilluna & BienElevate',
    seoDescription:
      'Equip B2B sales, customer support, retail, healthcare, hospitality, telecom and people managers with Bien Skilluna skill pathways and BienElevate AI voice coaching.',
    eyebrow: 'Industry solution · Enterprise & Cross-Sector',
    headline: 'Ready teams across sales, support,',
    headlineAccent: 'retail, healthcare and leadership.',
    lede: 'Every growing organisation shares the same turning points: ramping new hires quickly, sharpening sales discovery, resolving customer friction gracefully and helping new managers run honest performance reviews. Bien Skilluna and BienElevate turn those moments into repeatable team strengths.',
    accent: 'cobalt',
    stakesTitle: 'Growth slows whenever capability lives in only a few people',
    stakesCopy:
      'Whether you run B2B sales, healthcare patient care, hospitality front desks, retail stores, telecom support or IT services, scaling quality depends on turning what your best people know into something every team member can learn, practise and prove.',
    useCases: [
      {
        title: 'Sales discovery and objection handling',
        role: 'Account executives & BDRs',
        products: 'both',
        summary:
          'Pair product and competitive positioning courses in Skilluna with out-loud buyer pushback rehearsal before real pipeline calls.',
      },
      {
        title: 'Customer support & service recovery',
        role: 'Support, retail, telecom & hospitality',
        products: 'both',
        summary:
          'Build calm complaint resolution and front-desk standards across distributed teams with practical assessments and spoken practice.',
      },
      {
        title: 'Healthcare & patient communication',
        role: 'Front-desk & care coordination staff',
        products: 'elevate',
        summary:
          'Practise clear, reassuring spoken communication for appointments, billing clarity and sensitive patient follow-ups.',
      },
      {
        title: 'Manager feedback & new-hire onboarding',
        role: 'People managers & HR leaders',
        products: 'both',
        summary:
          'Guide new hires through structured onboarding plans and help managers practise performance reviews and tough coaching talks privately first.',
      },
    ],
    skillunaImpact: [
      'Unify onboarding, upskilling, career paths, community and instructor-led sessions',
      'Show leaders real skill-gap progress instead of vanity course-completion percentages',
      'Give employees clear internal career pathways backed by verified capability',
    ],
    elevateImpact: [
      'Turn internal sales playbooks, support standards and HR guides into spoken practice',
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
        q: 'Which enterprise functions see the quickest impact?',
        a: 'Sales teams preparing for pricing and discovery calls, customer support teams handling escalations, new-hire onboarding cohorts and first-time managers running performance reviews typically see immediate value.',
      },
      {
        q: 'Does this work for sectors such as retail, healthcare, hospitality, telecom and IT services?',
        a: 'Yes. Both Bien Skilluna and BienElevate adapt cleanly to your own internal roles, guides and customer conversations across customer-facing and internal enterprise functions.',
      },
      {
        q: 'How can our leadership team evaluate the suite?',
        a: 'You can book a direct walkthrough of Bien Skilluna and BienElevate with our team, or try Lumora out loud immediately at no cost on BienElevate.',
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
      'Follow how a team moves from scattered courses to clear skill gaps, guided practice, assessed mastery and publicly verifiable proof.',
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
    product: 'BienElevate',
    category: 'AI Voice Practice & Live Roleplay · Lumora',
    headline: 'Watch a tough conversation become calm readiness.',
    summary:
      'See how individuals and customer-facing teams rehearse real calls out loud with Lumora, get specific phrasing notes in seconds and walk in composed.',
    accent: 'cobalt',
    beats: [
      {
        step: '01',
        label: 'Choose moment',
        title: 'Pick an industry conversation or bring your own team playbook',
        caption:
          'Choose from BFSI, insurance, automobile, education, aviation and enterprise scenarios, or shape practice around your real guidelines.',
        callout: 'Ready scenarios + custom guides',
      },
      {
        step: '02',
        label: 'Speak out loud',
        title: 'Talk naturally while Lumora listens and pushes back',
        caption:
          'No typing multiple-choice scripts. Speak naturally into a realistic dialogue where the other person questions, pauses and pushes back.',
        callout: 'Live spoken voice dialogue',
      },
      {
        step: '03',
        label: 'Hear the debrief',
        title: 'Get specific phrasing coaching seconds after the call',
        caption:
          'See an illustrative score alongside concrete notes on what landed, where tone slipped and sharper phrasing to try next.',
        callout: 'Specific "Say it better" notes',
      },
      {
        step: '04',
        label: 'Walk in ready',
        title: 'Rehearse twice privately before the live customer hears you',
        caption:
          'Teams step into showroom floors, branch desks, claims calls, gates and interviews sounding clear, natural and prepared.',
        callout: 'Composed under live pressure',
      },
    ],
  },
];

export const HOME_FAQS = [
  {
    q: 'How do Bien Skilluna and BienElevate complement each other?',
    a: 'Bien Skilluna builds structured capability through courses, skill-gap views, development plans, assessments, community and verifiable certificates. BienElevate adds out-loud AI voice rehearsal with Lumora so people practise applying that knowledge in real conversations before stepping in front of customers or panels.',
  },
  {
    q: 'Which industries is Bien Technologies built for?',
    a: 'Our solutions support Banking and Financial Services (BFSI), Insurance, Automobile dealerships, Education and Universities, Aviation, and cross-industry enterprise teams across sales, customer support, retail, healthcare, hospitality and people management.',
  },
  {
    q: 'Can our organisation use its own internal policies, courses and playbooks?',
    a: 'Yes. Organisations can structure their own courses, role skills and instructor-led sessions in Bien Skilluna, and turn real internal sales, service or policy guidelines into tailored spoken practice sessions on BienElevate.',
  },
  {
    q: 'How does Bien Technologies keep AI accountable and people in control?',
    a: 'Every product is built around human judgement. AI surfaces skill gaps, recommends learning and offers concrete phrasing notes, while learners, managers and leaders make every hiring, promotion, assessment and customer decision inside private customer workspaces.',
  },
  {
    q: 'Where does Bien Vitalis fit alongside Skilluna and BienElevate?',
    a: 'Bien Vitalis is our dedicated operations and reliability product for teams that need to know quickly when websites, customer portals, domains or security certificates go down. It keeps the digital doors open while Skilluna and BienElevate prepare the people behind them.',
  },
] as const;
