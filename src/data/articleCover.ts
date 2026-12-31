const illustrated = new Set([
  'ssl-certificate-expired-on-a-sunday',
  'on-call-alerts-people-actually-answer',
  'status-page-customers-can-trust',
  'new-hire-first-difficult-customer',
  'collections-call-first-thirty-seconds',
  'feedback-conversation-managers-postpone',
  'roleplay-practice-that-feels-real',
  'customers-found-the-outage-first',
  'questions-before-buying-workplace-ai',
]);

export function articleCover(slug: string) {
  return illustrated.has(slug)
    ? `/editorial/${slug}.svg`
    : '/editorial/questions-before-buying-workplace-ai.svg';
}
