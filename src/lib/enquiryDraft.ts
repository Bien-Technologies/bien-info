import { SITE } from '@/data/site';

const openings = {
  pilot: 'I’d like to apply for the Bien Technologies beta pilot.',
  demo: 'I’d like to arrange a product demonstration.',
  information: 'Please send me more information about the product options below.',
  technical: 'I’d like to discuss our technical requirements with your product team.',
  partnership: 'I’d like to discuss a potential partnership with Bien Technologies.',
  investor: 'I’m writing to enquire about an investment opportunity with Bien Technologies.',
  general: 'I have a question for the Bien Technologies team.',
  privacy: 'I’m contacting you about the handling of my personal information.',
  accessibility: 'I’d like to report an accessibility issue on your website.',
};

type Topic = keyof typeof openings;

function mailto(subject: string, lines: string[]) {
  const body = lines.join('\n').replace(/\r\n?|\n/g, '\r\n');
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject.replace(/[\r\n]+/g, ' '))}&body=${encodeURIComponent(body)}`;
}

export function enquiryDraft(topic: Topic, data: FormData) {
  const value = (key: string) => String(data.get(key) ?? '').trim();
  const product = value('product') === 'Both products' ? 'Bien Elevate and Bien Vitalis' : value('product');
  const industry = value('solution');
  const phone = value('phone');
  const subject = [value('enquiry_type'), product, value('plan'), industry, value('company')].filter(Boolean).join(' · ');
  const more = topic === 'demo'
    ? 'Could you share a few suitable times for the demonstration?'
    : 'Please let me know if you need any further details.';
  return mailto(subject, [
    'Hello Bien Technologies team,', '', openings[topic],
    ...(product ? [`Product: ${product}`] : []),
    ...(value('billingCountry') ? ['Billing country: ' + value('billingCountry')] : []),
    ...(value('plan') ? ['Plan: ' + value('plan')] : []),
    ...(industry ? [`Use case: ${industry}`] : []),
    ...(value('team_size') ? [`Team size: ${value('team_size')}`] : []),
    ...(value('languages') ? [`Preferred Elevate languages: ${value('languages')}`] : []),
    '', topic === 'pilot' ? 'Main use case: ' + value('message') : value('message'), '', more, '', 'Kind regards,',
    value('name'), ...(value('company') ? [value('company')] : []), value('email'), ...(phone ? [`Phone: ${phone}`] : []),
  ]);
}

export function directDraft(topic: 'general' | 'privacy' | 'accessibility' = 'general') {
  const subjects = { general: 'Website enquiry', privacy: 'Privacy enquiry', accessibility: 'Website accessibility issue' };
  const detail = topic === 'accessibility' ? 'Page: [URL]\nIssue: [What happened]' : '[Your question or request]';
  return mailto(`${subjects[topic]} · ${SITE.name}`, [
    'Hello Bien Technologies team,', '', openings[topic], '', detail, '', 'Kind regards,', '[Your name]',
  ]);
}
