export const SITE = {
  name: 'Bien Technologies',
  domain: 'https://bientechnologies.com',
  email: 'sales@bientechnologies.com',
  phoneDisplay: '+91-9615681568',
  phoneHref: 'tel:+919615681568',
  city: 'New Delhi and Noida, India',
  addressShort: 'iThum IT Park, Sector 62, Noida, India',
  addressLines: [
    'Unit B-516, Level-5, Tower B, iThum IT Park',
    'A-40, Sector 62, Noida, Uttar Pradesh 201301',
    'India',
  ],
  addressFull:
    'Unit B-516, Level-5, Tower B, iThum IT Park, A-40, Sector 62, Noida, Uttar Pradesh 201301, India',
  tagline: 'Practical AI, thoughtfully built.',
  ethos: 'Useful first. Impressive second.',
} as const;

export type ElevateDest = 'home' | 'try' | 'enterprise' | 'contact';

const ELEVATE_BASE: Record<ElevateDest, string> = {
  home: 'https://bienelevate.com/',
  try: 'https://vocixa.com/',
  enterprise: 'https://bienelevate.com/enterprise/',
  contact: 'https://bienelevate.com/contact/',
};

export function elevateUrl(dest: ElevateDest, slot: string): string {
  return `${ELEVATE_BASE[dest]}?utm_source=bientechnologies.com&utm_medium=referral&utm_content=${encodeURIComponent(slot)}`;
}

export interface HeroHookSignal {
  id: 'skilluna' | 'elevate';
  shortLabel: string;
  product: string;
  accent: 'amber' | 'cobalt';
  gapLine: string;
  readyLine: string;
  href: string;
  external?: boolean;
  ariaLabel?: string;
}

export const HERO_HOOK_SIGNALS: HeroHookSignal[] = [
  {
    id: 'skilluna',
    shortLabel: 'Build capability',
    product: 'Bien Skilluna',
    accent: 'amber',
    gapLine: 'Training completes on paper, yet managers still cannot see who is role-ready.',
    readyLine: 'Skill-gap views, guided plans, assessments, career paths and public certificate proof.',
    href: '/skilluna/',
  },
  {
    id: 'elevate',
    shortLabel: 'Rehearse out loud',
    product: 'BienElevate',
    accent: 'cobalt',
    gapLine: 'Teams walk into sales pitches, claims calls and interviews without a real dry run.',
    readyLine: 'Speak out loud with Lumora, handle realistic pushback and get clear phrasing advice in seconds.',
    href: elevateUrl('home', 'hero-signal'),
    external: true,
    ariaLabel: 'Explore BienElevate, on bienelevate.com',
  },
];

export interface ReadinessGapCard {
  id: 'capability' | 'rehearsal' | 'trust';
  num: string;
  gapName: string;
  product: 'skilluna' | 'elevate' | 'bien';
  productLabel: string;
  accent: 'amber' | 'cobalt' | 'emerald';
  symptomTitle: string;
  symptomCopy: string;
  closedTitle: string;
  closedCopy: string;
  proofPoint: string;
  href: string;
  ctaLabel: string;
  external?: boolean;
  ariaLabel?: string;
}

export const READINESS_GAPS: ReadinessGapCard[] = [
  {
    id: 'capability',
    num: '01',
    gapName: 'Passive courses vs. real capability',
    product: 'skilluna',
    productLabel: 'Bien Skilluna',
    accent: 'amber',
    symptomTitle: 'Most learning tools stop at video views and tick-boxes.',
    symptomCopy:
      'Teams finish disconnected modules, yet nobody can tell how current skills compare against role goals or what to learn next.',
    closedTitle: 'Turn learning into visible, verifiable capability.',
    closedCopy:
      'Bien Skilluna links courses, skill-gap views, development plans, peer community, career paths and certificates anyone can verify publicly.',
    proofPoint: 'Learn · Practise · Assess · Certify',
    href: '/skilluna/',
    ctaLabel: 'Explore Bien Skilluna',
  },
  {
    id: 'rehearsal',
    num: '02',
    gapName: 'Reading scripts vs. speaking ready',
    product: 'elevate',
    productLabel: 'BienElevate',
    accent: 'cobalt',
    symptomTitle: 'Reading a playbook never prepares you for a live pushback.',
    symptomCopy:
      'People rehearse matches and presentations, yet still step into customer escalations, loan negotiations and interviews completely cold.',
    closedTitle: 'Practise out loud before the real stakes arrive.',
    closedCopy:
      'Lumora (Agent 01) plays the customer, buyer or panelist, responds naturally in voice and gives concrete phrasing advice in seconds.',
    proofPoint: 'Choose · Speak · Debrief',
    href: elevateUrl('home', 'home-gap-elevate'),
    ctaLabel: 'Explore BienElevate',
    external: true,
    ariaLabel: 'Explore BienElevate, on bienelevate.com',
  },
  {
    id: 'trust',
    num: '03',
    gapName: 'Black-box hype vs. human judgement',
    product: 'bien',
    productLabel: 'Bien standard',
    accent: 'emerald',
    symptomTitle: 'Flashy AI tools promise magic while hiding how decisions happen.',
    symptomCopy:
      'Leaders cannot adopt tools that invent claims, score people without explanation or mix private organisational data across workspaces.',
    closedTitle: 'Practical AI built with people firmly in control.',
    closedCopy:
      'Every Bien product explains its feedback plainly, protects private customer workspaces and keeps human leaders and learners in front.',
    proofPoint: 'Private · Explainable · Human-led',
    href: '/responsible-ai/',
    ctaLabel: 'Read Responsible AI',
  },
];

export interface HighlightTab {
  id: 'skilluna' | 'elevate' | 'vitalis';
  index: string;
  product: string;
  goalLabel: string;
  pillarLabel: string;
  accent: 'amber' | 'cobalt' | 'emerald';
  headline: string;
  summary: string;
  bullets: string[];
  primaryCta: {
    label: string;
    href: string;
    external?: boolean;
    ariaLabel?: string;
  };
  secondaryCta: {
    label: string;
    href: string;
    external?: boolean;
    ariaLabel?: string;
  };
}

export const SUITE_HIGHLIGHT_TABS: HighlightTab[] = [
  {
    id: 'skilluna',
    index: '01',
    product: 'Bien Skilluna',
    goalLabel: 'Build & prove team skills',
    pillarLabel: 'Learning & capability',
    accent: 'amber',
    headline: 'Turn learning into capability.',
    summary:
      'Connect courses, skill-gap views, development plans, assessments, verifiable certificates, career paths and community in one learning experience.',
    bullets: [
      'Four-stage capability loop: Learn, Practise, Assess and Certify',
      'Skill-gap views comparing today against target role goals',
      'Certificates published with a public page to verify them',
      'Course recommendations, instructor-led sessions and manager views',
    ],
    primaryCta: {
      label: 'Explore Bien Skilluna',
      href: '/skilluna/',
    },
    secondaryCta: {
      label: 'Request a walkthrough',
      href: '/contact/?product=skilluna',
    },
  },
  {
    id: 'elevate',
    index: '02',
    product: 'BienElevate',
    goalLabel: 'Rehearse high-stakes talks',
    pillarLabel: 'Voice AI rehearsal',
    accent: 'cobalt',
    headline: 'Talk it through. Walk in ready.',
    summary:
      'An AI roleplay coach you talk to out loud. Lumora (Agent 01) plays the other person, pushes back naturally and gives specific coaching in seconds.',
    bullets: [
      'Choose the conversation, say it out loud and get the debrief',
      'Voice-first rehearsal for interviews, pitches and workplace talks',
      'Specific phrasing feedback in seconds for any industry or role',
      'Free to try with no credit card on its own dedicated site',
    ],
    primaryCta: {
      label: 'Explore BienElevate',
      href: elevateUrl('home', 'home-highlight'),
      external: true,
      ariaLabel: 'Explore BienElevate, on bienelevate.com',
    },
    secondaryCta: {
      label: 'Try it free',
      href: elevateUrl('try', 'home-highlight-try'),
      external: true,
      ariaLabel: 'Try it free, on vocixa.com',
    },
  },
  {
    id: 'vitalis',
    index: '03',
    product: 'Bien Vitalis',
    goalLabel: 'Protect customer uptime',
    pillarLabel: 'Uptime & reliability',
    accent: 'emerald',
    headline: 'Downtime happens. Know quickly.',
    summary:
      'Website, portal, SSL/TLS, domain and uptime monitoring from multiple locations, with alerting, on-call, incidents, maintenance, status pages and SLOs.',
    bullets: [
      'Multi-region probe quorum rules out single-location false alarms',
      'HTTP/2, HTTP/3, multi-step API, TCP, DNS, ICMP, SSL and RDAP checks',
      'On-call schedules, escalations, incidents, postmortems and status pages',
      'OpenAPI REST API, CLI, Terraform provider and MCP server included',
    ],
    primaryCta: {
      label: 'Explore Bien Vitalis',
      href: '/vitalis/',
    },
    secondaryCta: {
      label: 'See Bien Vitalis in action',
      href: '/contact/?product=vitalis',
    },
  },
];

export interface SkillunaModule {
  id: string;
  num: string;
  label: string;
  headline: string;
  summary: string;
  details: string[];
}

export const SKILLUNA_STEPS = [
  { num: '01', name: 'Learn', note: 'Structured courses and guided journeys matched to role priorities.' },
  { num: '02', name: 'Practise', note: 'Applied learning activities and instructor-led sessions with peers.' },
  { num: '03', name: 'Assess', note: 'Check real understanding and compare today against goal skills.' },
  { num: '04', name: 'Certify', note: 'Issue certificates backed by a public page to verify completion.' },
] as const;

export const SKILLUNA_MODULES: SkillunaModule[] = [
  {
    id: 'capability',
    num: '01',
    label: 'Learning journeys',
    headline: 'Turn learning into capability.',
    summary:
      'Courses, assessments and certificates brought together in one coherent learning experience rather than scattered portals.',
    details: [
      'Guided progression from Learn to Practise, Assess and Certify',
      'Courses, journeys and community arranged in one place',
      'Built for organisations treating learning as core strategy',
    ],
  },
  {
    id: 'skill-gap',
    num: '02',
    label: 'Skill gaps & plans',
    headline: 'Know the gap. Then close it.',
    summary:
      'Skill-gap views compare where capability sits today against role goals, feeding development plans that point clearly to the next step.',
    details: [
      'Visual Today versus Goal comparison across target skills',
      'Actionable development plans linked directly to learning paths',
      'Connects training investment to measurable skills and roles',
    ],
  },
  {
    id: 'catalogue',
    num: '03',
    label: 'Course catalogue',
    headline: 'Your next skill starts here.',
    summary:
      'A structured course catalogue with recommendations that helps people find the right module without hunting through static lists.',
    details: [
      'Organised catalogue with recommended next courses highlighted',
      'Aligned to role needs and active development plans',
      'Clear navigation designed for comfortable everyday reading',
    ],
  },
  {
    id: 'certificate',
    num: '04',
    label: 'Verifiable certificates',
    headline: 'Proof that learning landed.',
    summary:
      'Recognise completed assessments and journeys with certificates that carry a public verification page.',
    details: [
      'Public verification page confirms authentic completion',
      'Tied to assessed capability rather than passive attendance',
      'Unique verification codes that anyone can confirm cleanly',
    ],
  },
  {
    id: 'career',
    num: '05',
    label: 'Career paths',
    headline: 'See where you can go next.',
    summary:
      'Let people explore internal roles, compare required skills against their current profile and plan a realistic career path.',
    details: [
      'Side-by-side skill comparison from current role to next role',
      'Transparent stepping stones linking learning to mobility',
      'Shared view for learners and managers planning growth together',
    ],
  },
  {
    id: 'together',
    num: '06',
    label: 'Community & managers',
    headline: 'Nobody grows alone.',
    summary:
      'Combine self-paced study with peer community, instructor-led sessions and manager views so progress stays supported across teams.',
    details: [
      'Community discussions and shared learning spaces',
      'Instructor-led sessions scheduled alongside digital courses',
      'Manager views showing team progress and development alignment',
    ],
  },
];

export interface VitalisScreen {
  id: string;
  label: string;
  banner: string;
  kicker: string;
  description: string;
  bullets: string[];
  image: string;
  alt: string;
}

export const VITALIS_SCREENS: VitalisScreen[] = [
  {
    id: 'checks',
    label: 'Multi-protocol checks',
    banner: 'One monitor, many checks.',
    kicker: 'HTTP/2 · HTTP/3 · API · TCP · DNS · ICMP',
    description:
      'Run HTTP(S) and keyword checks, multi-step API workflows, redirect chain validation, HTTP/2 and HTTP/3, TCP, ICMP, DNS and heartbeat checks from one monitor.',
    bullets: [
      'HTTP(S), keyword validation and redirect chain inspection',
      'Multi-step API checks alongside HTTP/2 and HTTP/3 support',
      'TCP port, ICMP ping, DNS record and heartbeat monitoring',
    ],
    image: '/art/vitalis/checks.webp',
    alt: 'Bien Vitalis illustration showing one monitor connected to HTTP, Keyword, TCP, DNS, ICMP, SSL and Domain checks',
  },
  {
    id: 'certificates',
    label: 'Certificates & domains',
    banner: 'Certificates expire. Plan ahead.',
    kicker: 'TLS · OCSP · HSTS · CAA · RDAP · DNSSEC',
    description:
      'Track expiry, certificate chain and hostname validity, weak protocols and ciphers, OCSP, HSTS and security headers, CAA, RDAP domain expiry, DNS drift and DNSSEC.',
    bullets: [
      'Expiry alerts, chain integrity, hostname checks and weak cipher flags',
      'OCSP, HSTS, security headers and CAA record verification',
      'Domain expiry via RDAP, DNS drift detection and DNSSEC checks',
    ],
    image: '/art/vitalis/certificates.webp',
    alt: 'Bien Vitalis illustration of a certificate shield with padlock and expiry progress ring',
  },
  {
    id: 'locations',
    label: 'Probe network',
    banner: 'Checked from where it matters.',
    kicker: 'QUORUM · PRIVATE PROBES · EGRESS IPS · SSRF',
    description:
      'Multi-region probes with quorum and confirmation re-checks ensure one noisy location never wakes anyone up, alongside private probes inside your own network.',
    bullets: [
      'Multi-location quorum with confirmation re-checks before alerting',
      'Private probes for internal portals behind firewalls',
      'Published egress IPs for allow-lists and SSRF blocklist on by default',
    ],
    image: '/art/vitalis/locations.webp',
    alt: 'Bien Vitalis illustration of a globe showing distributed probe check points',
  },
  {
    id: 'on_call',
    label: 'Alerting & on-call',
    banner: 'The right person gets the alert.',
    kicker: 'SCHEDULES · ESCALATIONS · VOICE · IMPORTERS',
    description:
      'Route grouped alerts across email, in-app, web push, Slack, Microsoft Teams, signed webhooks, SMS and voice paging with acknowledge, schedules and overrides.',
    bullets: [
      'Email, in-app, web push, Slack, Microsoft Teams, webhooks, SMS and voice',
      'On-call schedules, overrides, escalation policies and alert grouping',
      'Direct importers from Opsgenie and Grafana OnCall',
    ],
    image: '/art/vitalis/on_call.webp',
    alt: 'Bien Vitalis illustration of an on-call team rotation arranged around an alert bell',
  },
  {
    id: 'incident',
    label: 'Incidents & maintenance',
    banner: 'From alert to postmortem.',
    kicker: 'ALERT · INVESTIGATE · RESOLVE · POSTMORTEM',
    description:
      'Coordinate severity levels, major-incident mode, live timelines and structured postmortems alongside maintenance windows, change freezes and a downtime ledger.',
    bullets: [
      'Severity tracking, major-incident mode, timeline and postmortems',
      'Planned maintenance windows and change-freeze protection',
      'Clear downtime ledger tying outages to resolution notes',
    ],
    image: '/art/vitalis/incident.webp',
    alt: 'Bien Vitalis illustration tracing alert, investigate, resolve and postmortem stages',
  },
  {
    id: 'status_page',
    label: 'Status pages',
    banner: 'Tell people what is happening.',
    kicker: 'PUBLIC · PRIVATE · CUSTOM DOMAINS · SNAPSHOTS',
    description:
      'Publish public or private status pages with custom domains, subscriber updates, clean themes and static snapshots so customers hear from you first.',
    bullets: [
      'Public and private status pages with custom domains',
      'Subscriber notifications and branded light or dark themes',
      'Static snapshots for resilient communication during incidents',
    ],
    image: '/art/vitalis/status_page.webp',
    alt: 'Bien Vitalis illustration of a status page showing service component health',
  },
  {
    id: 'objectives',
    label: 'SLOs & SLA reports',
    banner: 'Reliability you can measure.',
    kicker: 'SLOS · BURN RATE · UPTIME · SLA REPORTS',
    description:
      'Define service level objectives with burn-rate tracking and generate clear uptime and SLA reports for engineering reviews and stakeholders.',
    bullets: [
      'Service level objectives with error-budget burn-rate monitoring',
      'Clean uptime histories and exportable SLA reports',
      'TV and web wallboard views for live operations screens',
    ],
    image: '/art/vitalis/objectives.webp',
    alt: 'Bien Vitalis illustration of an SLO reliability gauge and uptime trend bars',
  },
  {
    id: 'pulse',
    label: 'Automation & MCP',
    banner: 'Monitoring as code and AI-ready.',
    kicker: 'OPENAPI · CLI · TERRAFORM · MCP · WALLBOARD',
    description:
      'Manage monitors and schedules via a public OpenAPI REST API, CLI and Terraform provider, plus an MCP server so AI assistants can work cleanly with Bien Vitalis.',
    bullets: [
      'Public REST API documented with OpenAPI and signed webhooks',
      'Monitoring as code with a dedicated CLI and Terraform provider',
      'MCP server for AI assistants plus TV and web wallboards',
    ],
    image: '/art/vitalis/pulse.webp',
    alt: 'Bien Vitalis illustration of a steady heartbeat signal trace detecting an alert dip',
  },
];

export const VITALIS_NOT_IN_SCOPE = [
  'Not an APM or distributed tracing tool',
  'Not a logs aggregation platform',
  'Not a general time-series metrics store',
  'Not real-user monitoring (RUM)',
  'Not network-device (SNMP) management',
] as const;

export type GovernanceCategory = 'all' | 'human' | 'isolation' | 'verification';

export interface ResponsibleAIPillar {
  num: string;
  category: Exclude<GovernanceCategory, 'all'>;
  title: string;
  summary: string;
  detail: string;
}

export const RESPONSIBLE_AI_PILLARS: ResponsibleAIPillar[] = [
  {
    num: '01',
    category: 'human',
    title: 'Human judgement stays in front',
    summary: 'AI prepares, coaches and highlights gaps. People make every decision.',
    detail:
      'Across Bien Skilluna, BienElevate and Bien Vitalis, AI supports preparation, learning guidance and incident clarity without replacing human sign-off on hiring, promotions, evaluations or customer actions.',
  },
  {
    num: '02',
    category: 'isolation',
    title: 'Private customer workspaces',
    summary: 'Every organisation stays separated in its own protected workspace.',
    detail:
      'Your internal courses, team practice sessions, playbooks and progress records stay strictly inside your organisation workspace and are never pooled across customers.',
  },
  {
    num: '03',
    category: 'verification',
    title: 'Explainable, inspectable feedback',
    summary: 'No black-box scores without clear context or proof.',
    detail:
      'BienElevate pairs debrief feedback with specific alternative phrasing; Bien Skilluna backs certificates with a public verification page; Bien Vitalis confirms outages across locations before waking teams.',
  },
  {
    num: '04',
    category: 'isolation',
    title: 'Enterprise sign-in and clear roles',
    summary: 'Single sign-on with explicit permissions for admins, managers and learners.',
    detail:
      'Organisations control exactly who can publish courses, review team progress or manage workspaces using standard enterprise sign-in and least-privilege roles.',
  },
  {
    num: '05',
    category: 'verification',
    title: 'Honest scope, zero inflated claims',
    summary: 'We state plainly what each product does, and what it leaves out.',
    detail:
      'We label illustrative previews openly, publish clear product boundaries and never invent customer counts, ratings or unverified badges. Detailed technical documentation is reviewed directly with your IT team.',
  },
  {
    num: '06',
    category: 'human',
    title: 'Calm, accessible experience for everyone',
    summary: 'Designed for clear reading, keyboard use and respectful motion.',
    detail:
      'Responsible software includes who can comfortably learn and work in it. Every Bien interface targets WCAG 2.1 AA legibility, plain language and full support for reduced-motion preferences.',
  },
];

export const RESPONSIBLE_AI_PRODUCT_MATRIX = [
  {
    product: 'Bien Skilluna',
    aiRole: 'Course recommendations, skill-gap comparison views and development plan guidance',
    humanControl: 'Learners choose growth paths; managers and instructors review progress and verified certificates',
    safeguard: 'Private customer workspaces, explicit workspace roles and publicly verifiable certificates',
  },
  {
    product: 'BienElevate',
    aiRole: 'Out-loud conversational roleplay with Lumora (Agent 01) and specific phrasing debriefs',
    humanControl: 'Individuals practise privately and decide what phrasing fits; leaders shape real scenarios',
    safeguard: 'Clear illustrative labelling on examples, private workspaces and enterprise single sign-on',
  },
  {
    product: 'Bien Vitalis',
    aiRole: 'AI-assistant integration and multi-location outage verification',
    humanControl: 'On-call engineers acknowledge alerts, run timelines, approve freezes and update customers',
    safeguard: 'Multi-location confirmation before paging, strict probe safety controls and signed webhooks',
  },
] as const;

export const PLATFORM_SPECS = [
  {
    label: 'Application runtime',
    value: 'Reactive Java services built on Spring Boot with WebFlux, non-blocking end to end across the Bien product family.',
  },
  {
    label: 'Data storage & caching',
    value: 'PostgreSQL with a separate database per product, paired with Redis for low-latency state and coordination.',
  },
  {
    label: 'Identity & signing',
    value: 'Single sign-on with OIDC and SAML, plus ES256 signed tokens verified against published keys.',
  },
  {
    label: 'Tenancy & public IDs',
    value: 'Every customer workspace is isolated. Public identifiers are business codes, never guessable sequential numbers.',
  },
  {
    label: 'Workspace roles',
    value:
      'Explicit roles per workspace: admins, managers and learners in Bien Skilluna and BienElevate; admin, SRE, on-call, change approver, status editor and viewer in Bien Vitalis.',
  },
  {
    label: 'Open interfaces',
    value:
      'REST APIs described in OpenAPI, signed webhooks, a CLI and Terraform provider, Opsgenie and Grafana OnCall importers, and an MCP server so AI assistants can work with Bien Vitalis.',
  },
  {
    label: 'Probe security',
    value:
      'Multi-region quorum with confirmation re-checks, private probes inside your network, published egress IPs for allow-lists and an SSRF blocklist on by default.',
  },
  {
    label: 'Accessibility target',
    value: 'WCAG 2.1 AA across our products and this website, with keyboard navigation, visible focus rings and reduced-motion support.',
  },
] as const;

export const ETHOS_PRINCIPLES = [
  {
    num: '01',
    badge: 'Principle 01 of 04',
    title: 'Useful first. Impressive second.',
    sub: 'Every screen exists to sharpen a real human moment',
    question: 'Why does Bien lead with clarity instead of visual noise?',
    answer:
      'Software people return to every week feels calm, direct and respectful of their time. Whether a branch manager is checking skill gaps in Bien Skilluna or a rep is rehearsing a tough negotiation in BienElevate, clarity always comes ahead of spectacle.',
    image: '/art/ethos-01-craft.jpg',
    alt: 'Precision crystal optical lens resting on a scored white architectural grid focusing a blue light beam to a single sharp focal point',
  },
  {
    num: '02',
    badge: 'Principle 02 of 04',
    title: 'Built to work together',
    sub: 'One standard of privacy, sign-in and care across every product',
    question: 'Why build Bien Skilluna, BienElevate and Bien Vitalis on one core?',
    answer:
      'Instead of stitching together acquired tools with mismatched experiences, every Bien product grows from the same foundation. Teams get consistent enterprise sign-in, private workspaces and calm design as their needs expand.',
    image: '/art/ethos-02-platform.jpg',
    alt: 'Sapphire crystal monolith base branching through translucent glass conduits supporting floating optical spheres and prisms',
  },
  {
    num: '03',
    badge: 'Principle 03 of 04',
    title: 'Human judgement stays in front',
    sub: 'AI prepares and coaches while people make the call',
    question: 'How does Bien keep teams in control of AI?',
    answer:
      'We build AI to sharpen confidence rather than replace human judgement. Bien Skilluna connects recommendations to real manager and career conversations, and BienElevate returns concrete phrasing suggestions that you choose how to use.',
    image: '/art/ethos-03-control.jpg',
    alt: 'Minimalist matte-white and brushed silver precision rotary dial with cobalt indicator notch guiding a translucent aqua glass wave',
  },
  {
    num: '04',
    badge: 'Principle 04 of 04',
    title: 'Sharp focus, honest boundaries',
    sub: 'Clear value inside; bloat kept out by design',
    question: 'Why be upfront about what each product does and leaves out?',
    answer:
      'Honest boundaries save leadership teams weeks of evaluation. Each Bien product focuses deeply on one real outcome: verified capability in Skilluna, spoken readiness in BienElevate and dependable uptime visibility in Bien Vitalis.',
    image: '/art/ethos-04-focus.jpg',
    alt: 'Sapphire-bevelled crystal aperture frame holding a sharp emerald-aqua signal wave in focus while muted cubes blur outside',
  },
] as const;

export const HOME_CHAPTERS = [
  { id: 'hero-section', label: 'Overview' },
  { id: 'showcase-cinema', label: 'Watch' },
  { id: 'solutions', label: 'Industries' },
  { id: 'why-bien', label: 'Why Bien' },
  { id: 'products', label: 'Products' },
  { id: 'responsible-ai', label: 'Trust' },
  { id: 'how-we-build', label: 'Rollout' },
  { id: 'faq', label: 'FAQ' },
] as const;
