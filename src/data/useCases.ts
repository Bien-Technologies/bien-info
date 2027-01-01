import { INDUSTRIES } from './solutions';

export type Destination = { name: string; href: string };
export const industryLinks = INDUSTRIES.map(({ name, slug }) => ({ name, href: '/solutions/' + slug + '/' }));
export const teams = [
  { name: 'Sales', href: '/roleplays/sales-discovery/', text: 'Practise discovery questions and price discussions.' },
  { name: 'Customer support', href: '/roleplays/customer-support/', text: 'Respond to complaints and explain the next step.' },
  { name: 'New employees', href: '/roleplays/onboarding/', text: 'Prepare for a first customer conversation.' },
  { name: 'People managers', href: '/roleplays/manager-feedback/', text: 'Practise feedback and performance conversations.' },
  { name: 'Enterprise teams', href: '/solutions/enterprise-teams/', text: 'Coach teams with shared goals and criteria.' },
];
export const outage = {
  name: 'IT and operations', href: '/use-cases/it-operations/',
  text: 'Your customers should not be the first to report an outage.',
};
export const operations = [
  outage,
  { name: 'Website monitoring', href: '/guides/website-uptime-monitoring/', text: 'Plan the checks your important services need.' },
  { name: 'Incident response', href: '/guides/incident-response-drill/', text: 'Run a practice drill before a real incident.' },
];
export const caseGroups = [
  { title: 'By industry', links: industryLinks },
  { title: 'By team', links: teams },
  { title: 'For IT and operations', links: operations },
];
