import { ReactNode } from 'react';
import { dir } from 'i18next';
import { languages } from '../../lib/i18n/settings';
import { I18nProvider } from '../../lib/i18n/provider';

export async function generateStaticParams() {
  return languages.map((lng) => ({ lng }));
}

export default function LocaleLayout({ children, params }: { children: ReactNode; params: { lng: string } }) {
  const locale = params.lng;
  return (
    <html lang={locale} dir={dir(locale)}>
      <body>
        <I18nProvider locale={locale}>{children}</I18nProvider>
      </body>
    </html>
  );
}
