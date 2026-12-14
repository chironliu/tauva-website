import { common } from './i18n/common';
import { defaultLocale, localizedPath, pageUrl, readRoute, siteOrigin } from './i18n/routes';
import { actions, interactionDetail } from './interactions';

const searchOrigins = new Set([
  'https://www.google.com', 'https://www.google.com.hk', 'https://www.bing.com', 'https://www.baidu.com',
]);

function cleanReferrer(value: string) {
  try {
    const ref = new URL(value);
    if (searchOrigins.has(ref.origin)) return ref.origin + '/';
    if (ref.origin === siteOrigin) {
      const { locale, page } = readRoute(ref.pathname, '', defaultLocale);
      if (page !== null) return pageUrl(locale, page);
    }
  } catch { /* no referrer */ }
  return '';
}

export function pageParameters(pathname: string, referrer: string) {
  const { page, locale } = readRoute(pathname, '', defaultLocale);
  if (page === null || localizedPath(locale, '/' + page) !== pathname) return null;
  return {
    page_location: pageUrl(locale, page), page_referrer: cleanReferrer(referrer),
    page_title: common[locale].title[page], site_page: page || 'home', site_locale: locale,
  };
}

type Tag = (...args: unknown[]) => void;
type PageContext = { pathname: string, referrer: string };

export function makeTracker(id: string, current: PageContext, tag: Tag) {
  let enabled = false;
  let configured = false;
  let lastPage = '';
  function view() {
    if (!enabled) return;
    const params = pageParameters(current.pathname, current.referrer);
    if (!params || lastPage === params.page_location) return;
    if (!configured) {
      tag('config', id, {
        ...params, send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      });
      configured = true;
    }
    tag('event', 'page_view', { ...params, send_to: id });
    lastPage = params.page_location;
  }
  return {
    view,
    consent(granted: boolean) {
      enabled = granted;
      if (enabled) view();
      else lastPage = '';
    },
    action(name: unknown, tier?: unknown) {
      if (!enabled) return;
      const action = actions.find(value => value === name);
      const params = pageParameters(current.pathname, current.referrer);
      if (!action || !params) return;
      const detail = interactionDetail(action, current.pathname, typeof tier === 'string' ? tier : undefined);
      tag('event', action, {
        ...params, send_to: id, ...(detail?.tier && { rental_tier: detail.tier }),
      });
    },
  };
}
