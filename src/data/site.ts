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
  try: 'https://bienelevate.com/',
  enterprise: 'https://bienelevate.com/enterprise/',
  contact: 'https://bienelevate.com/contact/',
};

export function elevateUrl(dest: ElevateDest, slot: string): string {
  const qs = `utm_source=bientechnologies.com&utm_medium=referral&utm_content=${encodeURIComponent(slot)}`;
  if (dest === 'try') {
    return `https://bienelevate.com/?${qs}#/signup`;
  }
  return `${ELEVATE_BASE[dest]}?${qs}`;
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
    shortLabel: 'Practise conversations',
    product: 'Bien Elevate',
    accent: 'cobalt',
    gapLine: 'Teams walk into sales pitches, claims calls and interviews without a real dry run.',
    readyLine: 'Practise in text, voice, or video—handle pushback and get clear coaching before go-live.',
    href: elevateUrl('home', 'hero-signal'),
    external: true,
    ariaLabel: 'Explore Bien Elevate, on bienelevate.com',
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
    symptomTitle: 'Courses complete; capability stays invisible.',
    symptomCopy:
      'Modules get checked off, but skills against role goals stay unclear and the next step is vague.',
    closedTitle: 'Turn learning into visible, verifiable capability.',
    closedCopy: 'Skill gaps, plans, assessments, and certificates anyone can verify.',
    proofPoint: 'Learn · Practise · Assess · Certify',
    href: '/skilluna/',
    ctaLabel: 'Explore Bien Skilluna',
  },
  {
    id: 'rehearsal',
    num: '02',
    gapName: 'Scripts vs. conversation-ready',
    product: 'elevate',
    productLabel: 'Bien Elevate',
    accent: 'cobalt',
    symptomTitle: 'Scripts do not prepare you for live pushback.',
    symptomCopy:
      'People still step into escalations, negotiations, and interviews without a realistic rehearsal.',
    closedTitle: 'Practise before the real stakes arrive.',
    closedCopy:
      'Roleplay in text, voice, or video—structured feedback before go-live.',
    proofPoint: 'Choose · Practise · Debrief',
    href: elevateUrl('home', 'home-gap-elevate'),
    ctaLabel: 'Explore Bien Elevate',
    external: true,
    ariaLabel: 'Explore Bien Elevate, on bienelevate.com',
  },
  {
    id: 'trust',
    num: '03',
    gapName: 'Black-box hype vs. human judgement',
    product: 'bien',
    productLabel: 'Bien standard',
    accent: 'emerald',
    symptomTitle: 'Black-box AI erodes trust.',
    symptomCopy:
      'Unclear scores and mixed workspaces make leaders hesitate to adopt AI with their teams.',
    closedTitle: 'Practical AI with people firmly in control.',
    closedCopy: 'Clear feedback, private workspaces, and human sign-off on decisions that matter.',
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
      'Courses, skill gaps, development plans, assessments, verifiable certificates, and manager views in one place.',
    bullets: [
      'Learn, Practise, Assess, and Certify',
      'Skill gaps vs target role goals',
      'Public certificate verification',
      'Recommendations, instructor-led sessions, manager views',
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
    product: 'Bien Elevate',
    goalLabel: 'Rehearse high-stakes talks',
    pillarLabel: 'AI workplace practice',
    accent: 'cobalt',
    headline: 'Practise the conversation. Walk in ready.',
    summary:
      'AI roleplay for workplace dialogs—structured feedback on clarity, tone, and what to say next.',
    bullets: [
      'Choose · Practise · Debrief',
      'Text, voice, and video practice',
      'Structured coaching after each session',
      'Start free at bienelevate.com',
    ],
    primaryCta: {
      label: 'Explore Bien Elevate',
      href: elevateUrl('home', 'home-highlight'),
      external: true,
      ariaLabel: 'Explore Bien Elevate, on bienelevate.com',
    },
    secondaryCta: {
      label: 'Start free',
      href: elevateUrl('try', 'home-highlight-try'),
      external: true,
      ariaLabel: 'Start free, on bienelevate.com',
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
  { num: '01', name: 'Learn', note: 'Courses and journeys matched to role priorities.' },
  { num: '02', name: 'Practise', note: 'Applied activities and instructor-led sessions.' },
  { num: '03', name: 'Assess', note: 'Measure understanding against goal skills.' },
  { num: '04', name: 'Certify', note: 'Certificates with a public verification page.' },
] as const;

export const SKILLUNA_MODULES: SkillunaModule[] = [
  {
    id: 'capability',
    num: '01',
    label: 'Learning journeys',
    headline: 'Turn learning into capability.',
    summary: 'Courses, assessments, and certificates in one learning home—not scattered portals.',
    details: [
      'Learn → Practise → Assess → Certify in one place',
      'Journeys, courses, and community together',
    ],
  },
  {
    id: 'skill-gap',
    num: '02',
    label: 'Skill gaps & plans',
    headline: 'Know the gap. Then close it.',
    summary: 'Compare today vs role goals, then follow development plans to the next step.',
    details: ['Today vs goal skill views', 'Plans linked to learning paths'],
  },
  {
    id: 'catalogue',
    num: '03',
    label: 'Course catalogue',
    headline: 'Your next skill starts here.',
    summary: 'A structured catalogue with recommendations aligned to roles and plans.',
    details: ['Recommended next courses highlighted', 'Aligned to active development plans'],
  },
  {
    id: 'certificate',
    num: '04',
    label: 'Verifiable certificates',
    headline: 'Proof that learning landed.',
    summary: 'Certificates tied to assessed completion, with public verification.',
    details: ['Anyone can verify completion online', 'Based on assessment, not attendance alone'],
  },
  {
    id: 'career',
    num: '05',
    label: 'Career paths',
    headline: 'See where you can go next.',
    summary: 'Explore internal roles and compare skills for the next career step.',
    details: ['Current vs next-role skill comparison', 'Shared view for learners and managers'],
  },
  {
    id: 'together',
    num: '06',
    label: 'Community & managers',
    headline: 'Nobody grows alone.',
    summary: 'Community, instructor-led sessions, and manager views on one platform.',
    details: ['Peer community alongside courses', 'Manager visibility of team progress'],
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
    description: 'HTTP(S), APIs, TCP, DNS, ICMP, and heartbeats—from one monitor.',
    bullets: ['HTTP/2 and HTTP/3, keywords, redirect chains', 'Multi-step API workflows'],
    image: '/art/vitalis/checks.webp',
    alt: 'Bien Vitalis illustration showing one monitor connected to HTTP, Keyword, TCP, DNS, ICMP, SSL and Domain checks',
  },
  {
    id: 'certificates',
    label: 'Certificates & domains',
    banner: 'Certificates expire. Plan ahead.',
    kicker: 'TLS · OCSP · HSTS · CAA · RDAP · DNSSEC',
    description: 'TLS expiry, chain health, weak ciphers, domain expiry, DNS drift, DNSSEC.',
    bullets: ['OCSP, HSTS, CAA, and security headers', 'RDAP domain expiry alerts'],
    image: '/art/vitalis/certificates.webp',
    alt: 'Bien Vitalis illustration of a certificate shield with padlock and expiry progress ring',
  },
  {
    id: 'locations',
    label: 'Probe network',
    banner: 'Checked from where it matters.',
    kicker: 'QUORUM · PRIVATE PROBES · EGRESS IPS · SSRF',
    description: 'Multi-region quorum and private probes—fewer false alarms.',
    bullets: ['Confirmation re-checks before paging', 'Egress IPs and SSRF blocklist by default'],
    image: '/art/vitalis/locations.webp',
    alt: 'Bien Vitalis illustration of a globe showing distributed probe check points',
  },
  {
    id: 'on_call',
    label: 'Alerting & on-call',
    banner: 'The right person gets the alert.',
    kicker: 'SCHEDULES · ESCALATIONS · VOICE · IMPORTERS',
    description: 'Grouped alerts to email, Slack, Teams, SMS, voice, and webhooks—with on-call routing.',
    bullets: ['Schedules, escalations, overrides', 'Opsgenie and Grafana OnCall importers'],
    image: '/art/vitalis/on_call.webp',
    alt: 'Bien Vitalis illustration of an on-call team rotation arranged around an alert bell',
  },
  {
    id: 'incident',
    label: 'Incidents & maintenance',
    banner: 'From alert to postmortem.',
    kicker: 'ALERT · INVESTIGATE · RESOLVE · POSTMORTEM',
    description: 'Incidents, maintenance windows, change freezes, timelines, and postmortems.',
    bullets: ['Major-incident mode and severity tracking', 'Downtime ledger with resolution notes'],
    image: '/art/vitalis/incident.webp',
    alt: 'Bien Vitalis illustration tracing alert, investigate, resolve and postmortem stages',
  },
  {
    id: 'status_page',
    label: 'Status pages',
    banner: 'Tell people what is happening.',
    kicker: 'PUBLIC · PRIVATE · CUSTOM DOMAINS · SNAPSHOTS',
    description: 'Public or private status pages with custom domains and subscriber updates.',
    bullets: ['Branded themes and static snapshots', 'You communicate before speculation spreads'],
    image: '/art/vitalis/status_page.webp',
    alt: 'Bien Vitalis illustration of a status page showing service component health',
  },
  {
    id: 'objectives',
    label: 'SLOs & SLA reports',
    banner: 'Reliability you can measure.',
    kicker: 'SLOS · BURN RATE · UPTIME · SLA REPORTS',
    description: 'SLOs with burn-rate tracking, uptime history, and exportable SLA reports.',
    bullets: ['Error-budget monitoring', 'TV and web wallboards'],
    image: '/art/vitalis/objectives.webp',
    alt: 'Bien Vitalis illustration of an SLO reliability gauge and uptime trend bars',
  },
  {
    id: 'pulse',
    label: 'Automation & MCP',
    banner: 'Monitoring as code and AI-ready.',
    kicker: 'OPENAPI · CLI · TERRAFORM · MCP · WALLBOARD',
    description: 'OpenAPI, CLI, Terraform, signed webhooks, and MCP for assistants.',
    bullets: ['Monitoring as code', 'AI assistants via MCP'],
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
      'AI supports learning, practice, and incident clarity. People sign off on hiring, evaluations, and customer actions.',
  },
  {
    num: '02',
    category: 'isolation',
    title: 'Private customer workspaces',
    summary: 'Every organisation stays separated in its own protected workspace.',
    detail:
      'Courses, practice, playbooks, and progress stay in your workspace—never pooled across customers.',
  },
  {
    num: '03',
    category: 'verification',
    title: 'Explainable, inspectable feedback',
    summary: 'No black-box scores without clear context or proof.',
    detail:
      'Elevate debriefs include clear phrasing notes. Skilluna certificates are publicly verifiable. Vitalis confirms outages across probes before paging.',
  },
  {
    num: '04',
    category: 'isolation',
    title: 'Enterprise sign-in and clear roles',
    summary: 'Single sign-on with explicit permissions for admins, managers and learners.',
    detail:
      'OIDC/SAML sign-in and least-privilege roles control who publishes, reviews progress, or administers workspaces.',
  },
  {
    num: '05',
    category: 'verification',
    title: 'Honest scope, zero inflated claims',
    summary: 'We state plainly what each product does, and what it leaves out.',
    detail:
      'Illustrative previews are labelled. Product boundaries are published plainly. We do not invent logos, counts, or unverified badges.',
  },
  {
    num: '06',
    category: 'human',
    title: 'Calm, accessible experience for everyone',
    summary: 'Designed for clear reading, keyboard use and respectful motion.',
    detail:
      'Interfaces target WCAG 2.1 AA, plain language, keyboard navigation, and reduced-motion support.',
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
    product: 'Bien Elevate',
    aiRole: 'Workplace conversation roleplay with structured coaching debriefs',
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
    value: 'Spring Boot and WebFlux reactive services across Skilluna, Elevate, and Vitalis.',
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
      'Explicit roles per workspace: admins, managers and learners in Bien Skilluna and Bien Elevate; admin, SRE, on-call, change approver, status editor and viewer in Bien Vitalis.',
  },
  {
    label: 'Open interfaces',
    value:
      'OpenAPI REST, signed webhooks, CLI, Terraform, Opsgenie/Grafana importers, and MCP for Vitalis assistants.',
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
      'Weekly software should feel calm and direct. Skill gaps in Skilluna or practice in Elevate—clarity beats spectacle.',
    image: '/art/ethos-01-craft.jpg',
    alt: 'Precision crystal optical lens resting on a scored white architectural grid focusing a blue light beam to a single sharp focal point',
  },
  {
    num: '02',
    badge: 'Principle 02 of 04',
    title: 'Built to work together',
    sub: 'One standard of privacy, sign-in and care across every product',
    question: 'Why build Bien Skilluna, Bien Elevate and Bien Vitalis on one core?',
    answer:
      'One foundation: consistent sign-in, private workspaces, and the same design standards as you add products.',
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
      'AI sharpens confidence; people decide. Skilluna informs manager and career choices; Elevate suggests phrasing you can accept or ignore.',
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
      'Clear boundaries speed evaluation. Skilluna: verified capability. Elevate: conversation practice. Vitalis: uptime visibility.',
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
