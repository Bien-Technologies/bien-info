import { trialDays } from '@/data/trials';

export type Product = 'elevate' | 'vitalis';
type Plan = {
  name: string;
  audience: string;
  rate: [number, number] | 'Free' | 'Custom';
  features: string[];
  seats?: number;
  enabled: boolean;
};

// Monthly beta offers for the public site. Each product manages its own checkout.
export const coachMinutes = 70;
export const plusMinimum = 15;
export const coachMinimum = 5;
export const topUp: [number, number] = [1999, 22.99];
export const catalogue: Record<Product, Plan[]> = {
  elevate: [
    /* 46 */ {enabled:true, name:'Explore', audience:'Try a conversation and get feedback.', rate:'Free',
      features:[`First ${trialDays} days: 5 practice sessions and 30 voice minutes`, 'Share them with a team of up to five people',
        'Then, for one person: one voice and one text session each month, up to 5 minutes each', 'Review your feedback and try again']},
    /* 47 */ {enabled:true, name:'Practice', audience:'Practise regularly and follow your progress.', rate:[699,7.99],
      features:['For one person', '40 voice minutes each month']},
    /* 48 */ {enabled:true, name:'Coach', audience:'Review sessions, assign practice and coach your team.', rate:[1299,14.99], seats:coachMinimum,
      features:[`${coachMinutes} voice minutes per seat each month`, 'Up to 20 sessions per seat each month', 'Your team shares both allowances']},
    {enabled:true, name:'Coach Plus', audience:'Give larger teams more time to practise.', rate:[2499,28.99], seats:plusMinimum,
      features:['Everything in Coach', '140 voice minutes per seat each month', 'Up to 40 sessions per seat each month', 'Custom roles for managers and administrators']},
    /* 49 */ {enabled:true, name:'Enterprise', audience:'Add single sign-on and organisation-wide controls.', rate:'Custom',
      features:['Voice minutes agreed with your team', 'Limits and access set up with you']},
  ],
  vitalis: [
    {enabled:true, name:'Free', audience:'Keep an eye on your most important services.', rate:'Free',
      features:['3 monitors', 'Checks every 5 minutes', 'Email alerts', '7 days of check history', 'For one person']},
    /* 50 */ {enabled:true, name:'Watch', audience:'Monitor key services and receive alerts.', rate:[499,5.99],
      features:['10 monitors', 'Checks every 2 minutes', '1 status page', '30 days of check history']},
    /* 51 */ {enabled:true, name:'Respond', audience:'Cover more services with faster checks.', rate:[1999,22.99],
      features:['50 monitors', 'Checks every minute', '3 status pages', 'On-call schedules', '90 days of check history']},
    /* 52 */ {enabled:true, name:'Enterprise', audience:'Agree limits, browser checks and report drafts.', rate:'Custom',
      features:['Agree on the number of monitors', 'Choose check intervals with our team']},
  ],
};

export const advice: Record<Product, [string, string][]> = {
  elevate: [['Trying it for yourself', 'Explore'], ['Practising regularly on your own', 'Practice'], ['Coaching a team', 'Coach'],
    [`${plusMinimum} or more people who practise often`, 'Coach Plus'], ['Single sign-on or agreed limits', 'Enterprise']],
  vitalis: [['Up to 3 monitors', 'Free'], ['Up to 10 monitors', 'Watch'], ['Up to 50 monitors and faster checks', 'Respond'],
    ['Browser checks or agreed limits', 'Enterprise']],
};

