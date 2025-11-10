'use client';

import i18next, { i18n } from 'i18next';
import { initReactI18next } from 'react-i18next';
import commonEn from './locales/en.json';
import commonHe from './locales/he.json';
import commonEs from './locales/es.json';

let clientInstance: i18n | null = null;

export function initClientI18n(locale: string) {
  if (clientInstance) {
    clientInstance.changeLanguage(locale);
    return clientInstance;
  }

  clientInstance = i18next.createInstance({
    lng: locale,
    fallbackLng: 'en',
    resources: {
      en: { common: commonEn },
      he: { common: commonHe },
      es: { common: commonEs },
    },
  });

  clientInstance.use(initReactI18next).init();
  return clientInstance;
}
