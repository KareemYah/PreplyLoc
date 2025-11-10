import en from './locales/en.json';
import he from './locales/he.json';
import es from './locales/es.json';
import { Locale } from './settings';

const dictionaries: Record<Locale, any> = {
  en,
  he,
  es,
};

export async function getDictionary(locale: string) {
  const lang = (['en', 'he', 'es'] as string[]).includes(locale) ? (locale as Locale) : 'en';
  return dictionaries[lang];
}
