import i18n from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
import { common } from './common';
import { defaultLocale, isBlogPage, localizedPath, locales, readRoute, type Locale } from './routes';

export type { Locale } from './routes';
export { contactEmail } from './common';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof common.en };
  }
}

export function currentRoute() {
  return readRoute(location.pathname, location.hash, defaultLocale);
}

void i18n.use(initReactI18next).init({
  showSupportNotice: false,
  lng: typeof location === 'undefined' ? defaultLocale : currentRoute().locale,
  supportedLngs: locales,
  fallbackLng: defaultLocale,
  load: 'currentOnly',
  initAsync: false,
  interpolation: { escapeValue: false },
  resources: Object.fromEntries(locales.map((key) => [key, { translation: common[key] }])),
});

export function useSite() {
  const { t, i18n } = useTranslation('translation');
  const locale = i18n.language as Locale;
  return {
    t,
    locale,
    href: (path: string) => localizedPath(locale, path),
    chinese: (hk: string, cn: string) => (locale === 'zh-CN' ? cn : hk),
  };
}

export function selectLanguage(locale: Locale) {
  const path = currentRoute().page;
  if (path === null) return location.assign(localizedPath(locale, '/'));
  const url = localizedPath(locale, '/' + path) + location.search + location.hash;
  // Blog posts have independent static documents with localized metadata.
  if (isBlogPage(path)) return location.assign(url);
  history.replaceState(history.state, '', url);
  void i18n.changeLanguage(locale);
}
