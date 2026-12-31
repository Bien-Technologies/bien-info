export const SITE = {
  name: 'Bien Technologies',
  domain: 'https://www.bientechnologies.com',
  email: 'sales@bientechnologies.com',
  phoneDisplay: '+91-9870970092',
  phoneHref: 'tel:+919870970092',
  city: 'Noida, India',
  addressFull:
    'Unit B-516, Level-5, Tower B, iThum IT Park, A-40, Sector 62, Noida, Uttar Pradesh 201301, India',
} as const;

export type ElevateDest = 'home' | 'try';

/** Verified destinations on bienelevate.com. "try" is the sign-up page, which offers a free trial. */
export function elevateUrl(dest: ElevateDest, slot: string): string {
  const qs = `utm_source=bientechnologies.com&utm_medium=referral&utm_content=${encodeURIComponent(slot)}`;
  return `https://bienelevate.com/?${qs}${dest === 'try' ? '#/signup' : ''}`;
}

export function contactHref(params: { product?: string; type?: string; industry?: string } = {}) {
  const qs = new URLSearchParams(params as Record<string, string>).toString();
  return qs ? `/contact/?${qs}` : '/contact/';
}
