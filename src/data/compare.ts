import { vitalisFree, elevateTrial } from '@/data/trials';

/** Competitor statements come only from the linked official pages. Recheck them and update `checked` together. */
export const checked = '1 January 2027';

export type Comparison = {
  slug: string; product: 'elevate' | 'vitalis'; name: string; title: string; description: string; keywords: string[];
  intro: string; rows: [string, string, string][]; theirs: string[]; ours: string[]; sources: [string, string][];
};

const bien = {
  elevate: {
    what: 'AI roleplay and coaching: your team practises conversations, gets feedback and tries again',
    free: elevateTrial,
    price: 'Coach from ₹1,299 or $14.99 per seat each month, five seats minimum',
  },
  vitalis: {
    what: 'Uptime monitoring, on-call alerts, incident response and status pages',
    free: vitalisFree + ' Email alerts for one person.',
    price: 'Watch ₹499 or $5.99 a month (10 monitors, 2 minute checks). Respond ₹1,999 or $22.99 (50 monitors, 1 minute checks)',
  },
};

export const comparisons: Comparison[] = [
  {
    slug: 'yoodli-alternative', product: 'elevate', name: 'Yoodli',
    title: 'Yoodli alternative for team practice | Bien Elevate',
    description: 'Comparing Yoodli alternatives? See Bien Elevate and Yoodli side by side: AI roleplay, free plans, prices and manager coaching, with official sources.',
    keywords: ['Yoodli alternative', 'Yoodli vs Bien Elevate', 'AI roleplay software', 'AI speech coach for teams'],
    intro: 'Both products let people practise conversations with AI. Here is how their published plans compare.',
    rows: [
      ['What it is', 'AI roleplays for revenue teams, AI tool training and coaching', bien.elevate.what],
      ['Free plan', 'Starter: 5 lifetime sessions', bien.elevate.free],
      ['Paid plans', 'Pro $8 and Advanced $20 a month, billed annually. Business and Enterprise on request', bien.elevate.price + '. Pay monthly'],
    ],
    theirs: ['You want an individual plan billed yearly at a low monthly rate', 'You need the meeting, CRM and chat integrations Yoodli lists, such as Zoom, Teams, Salesforce and HubSpot'],
    ours: ['Managers need to review practice, adjust a score with a reason and assign what comes next', 'You want practice paths and coaching plans built from your own material', 'You prefer monthly billing in rupees or US dollars'],
    sources: [['Yoodli home page', 'https://yoodli.ai'], ['Yoodli pricing', 'https://yoodli.ai/pricing']],
  },
  {
    slug: 'second-nature-alternative', product: 'elevate', name: 'Second Nature',
    title: 'Second Nature alternative | Bien Elevate AI roleplay',
    description: 'Looking for a Second Nature alternative? Compare AI sales roleplay, free access and published pricing for Bien Elevate, with official sources.',
    keywords: ['Second Nature alternative', 'Second Nature AI vs Bien Elevate', 'AI sales roleplay', 'AI sales training software'],
    intro: 'Both products offer AI roleplay for customer-facing teams. Here is what each one publishes.',
    rows: [
      ['What it is', 'AI sales training and coaching with voice and video personas', bien.elevate.what],
      ['Free plan', 'No free plan or limits stated on the pages we checked. A trial role play is offered', bien.elevate.free],
      ['Published prices', 'None on the pages we checked', bien.elevate.price],
    ],
    theirs: ['You need video personas as a standard part of practice', 'You need the SCORM, LMS and CRM integrations Second Nature lists'],
    ours: ['You want to see the price before talking to sales', 'You want to start free with a small team today', 'Your people also practise support, onboarding and manager conversations'],
    sources: [['Second Nature home page', 'https://secondnature.ai'], ['Second Nature questions and answers', 'https://secondnature.ai/faqs/']],
  },
  {
    slug: 'uptimerobot-alternative', product: 'vitalis', name: 'UptimeRobot',
    title: 'UptimeRobot alternative | Bien Vitalis monitoring',
    description: 'Weighing UptimeRobot alternatives? Compare free monitors, check intervals, prices and incident response with Bien Vitalis, using official sources.',
    keywords: ['UptimeRobot alternative', 'UptimeRobot vs Bien Vitalis', 'uptime monitoring tool', 'website monitoring with on-call alerts'],
    intro: 'UptimeRobot offers far more free monitors. Bien Vitalis focuses on what happens after a check fails.',
    rows: [
      ['What it is', 'Uptime monitoring for websites, APIs and other endpoints', bien.vitalis.what],
      ['Free plan', '50 monitors, 5 minute checks', bien.vitalis.free],
      ['Paid plans', 'Solo from $9 and Team from $35 a month, billed annually; higher monthly', bien.vitalis.price],
    ],
    theirs: ['You want the most free monitors', 'You need 30 or 15 second checks on a paid plan'],
    ours: ['You want to see where an alert went and why it was held back', 'You need on-call schedules, cover and escalation with one incident timeline (selected plans)', 'You prefer monthly billing in rupees or US dollars'],
    sources: [['UptimeRobot home page', 'https://uptimerobot.com'], ['UptimeRobot pricing', 'https://uptimerobot.com/pricing']],
  },
  {
    slug: 'better-stack-alternative', product: 'vitalis', name: 'Better Stack',
    title: 'Better Stack Uptime alternative | Bien Vitalis',
    description: 'Comparing Better Stack Uptime alternatives? See free monitors, prices and on-call features next to Bien Vitalis, with links to official sources.',
    keywords: ['Better Stack alternative', 'Better Uptime alternative', 'on-call alerting tool', 'incident management software'],
    intro: 'Better Stack covers monitoring, logs and more. Bien Vitalis keeps monitoring and response in flat monthly plans.',
    rows: [
      ['What it is', 'Uptime monitoring within a wider observability and incident platform', bien.vitalis.what],
      ['Free plan', '10 monitors and heartbeats, 3 minute checks, one status page', bien.vitalis.free],
      ['Paid plans', 'Responder licence $29 a month billed annually; 50 extra monitors $21 a month billed annually', bien.vitalis.price],
    ],
    theirs: ['You want more free monitors and faster free checks', 'You want logs, metrics and traces from the same supplier', 'You need phone call alerts'],
    ours: ['You want one monthly price for a plan instead of a licence for each responder', 'You want to see where an alert went and why it was held back'],
    sources: [['Better Stack uptime', 'https://betterstack.com/uptime'], ['Better Stack pricing', 'https://betterstack.com/pricing']],
  },
];
