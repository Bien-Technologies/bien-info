/** Add new products here; the form and the contextual links follow. */
export const PRODUCTS = { elevate: 'Bien Elevate', vitalis: 'Bien Vitalis' } as const;
export const PRODUCT_CHOICES: Record<string, string> = {
  ...PRODUCTS,
  suite: 'Both products',
  help: 'Help me choose',
};

export const TYPES = {
  pilot: {
    label: 'Beta pilot',
    product: true,
    placeholder: 'Describe the conversation or service your team would like to evaluate.',
  },
  demo: {
    label: 'Product demonstration',
    product: true,
    placeholder: 'Which scenario should the demonstration cover?',
  },
  information: {
    label: 'Product information',
    product: true,
    placeholder: 'Which feature or subscription would you like to discuss?',
  },
  technical: {
    label: 'Technical evaluation',
    product: true,
    placeholder: 'Which access, data handling or integration requirements should we review?',
  },
  partnership: {
    label: 'Partnership enquiry',
    product: false,
    placeholder: 'What partnership are you proposing?',
  },
  investor: {
    label: 'Investor enquiry',
    product: false,
    placeholder: 'Which investment topic would you like to discuss?',
  },
  general: { label: 'General enquiry', product: false, placeholder: 'Enter your question here…' },
} as const;
export type TypeId = keyof typeof TYPES;

