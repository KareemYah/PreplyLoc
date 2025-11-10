'use client';

import { I18nextProvider } from 'react-i18next';
import { ReactNode } from 'react';
import { initClientI18n } from './client';

interface Props {
  locale: string;
  children: ReactNode;
}

export function I18nProvider({ locale, children }: Props) {
  const i18n = initClientI18n(locale);
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
