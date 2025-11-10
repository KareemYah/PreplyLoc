export const languages = ['en', 'he', 'es'] as const;
export type Locale = (typeof languages)[number];

export const defaultNS = 'common';
