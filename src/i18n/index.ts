import i18n from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';
import { common } from './common';
import { localizedPath, locales, readRoute, type Locale } from './routes';

export type { Locale } from './routes';
export { contactEmail } from './common';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof common.en };
  }
}

function preference(): Locale {
  try {
    const saved = localStorage.getItem('tauva.language');
    if (locales.some((locale) => locale === saved)) return saved as Locale;
  } catch {
    /* The language in the URL also works with storage disabled. */
  }
  const lang = navigator.languages?.[0] || navigator.language;
  if (/^zh-(CN|Hans|SG)/i.test(lang)) return 'zh-CN';
  if (/^en\b/i.test(lang)) return 'en';
  return 'zh-HK';
}

export function currentRoute() {
  return readRoute(location.pathname, location.hash, preference());
}

void i18n.use(initReactI18next).init({
  showSupportNotice: false,
  lng: currentRoute().locale,
  supportedLngs: locales,
  fallbackLng: 'zh-HK',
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
  try {
    localStorage.setItem('tauva.language', locale);
  } catch {
    /* URL remains authoritative. */
  }
  const path = currentRoute().page;
  if (path === null) return location.assign(localizedPath(locale, '/'));
  const url = localizedPath(locale, '/' + path);
  history.replaceState(history.state, '', url + location.search + location.hash);
  void i18n.changeLanguage(locale);
}
