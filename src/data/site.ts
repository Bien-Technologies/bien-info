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

/** Verified destinations on bienelevate.com. "try" is the sign-up page, which offers a free plan. */
export function elevateUrl(dest: ElevateDest, slot: string): string {
  const qs = `utm_source=bientechnologies.com&utm_medium=referral&utm_content=${encodeURIComponent(slot)}`;
  return `https://bienelevate.com/?${qs}${dest === 'try' ? '#/signup' : ''}`;
}

/** Vitalis sign-up, tagged like the Elevate links so the product can tell where a visitor came from. */
export function vitalisSignUpUrl(slot: string): string {
  return `https://www.bienvitalis.com/sign-up?utm_source=bientechnologies.com&utm_medium=referral&utm_content=${encodeURIComponent(slot)}`;
}

export function contactHref(params: { product?: string; type?: string; industry?: string } = {}) {
  const qs = new URLSearchParams(params as Record<string, string>).toString();
  return qs ? `/contact/?${qs}` : '/contact/';
}

/** Sharing defaults. Next replaces, not merges, openGraph, so each page spreads these. */
export const OG = { type: 'website', siteName: 'Bien Technologies', locale: 'en_GB' } as const;
