import { lazy, Suspense, useLayoutEffect, useSyncExternalStore, type ComponentType } from 'react';
import { currentRoute, useSite } from './i18n';
import { localizedPath, type Page } from './i18n/routes';
import { common } from './i18n/common';
import Header from './components/Header';
import Footer from './components/Footer';

const routes = {
  '': lazy(() => import('./App')),
  enterprise: lazy(() => import('./pages/business/Enterprise.tsx')),
  partner: lazy(() => import('./pages/business/Partner.tsx')),
  monitor: lazy(() => import('./pages/monitor/Monitor.tsx')),
  'mac-rental': lazy(() => import('./pages/mac/MacRental.tsx')),
  finance: lazy(() => import('./pages/Finance')),
  castdice: lazy(() => import('./components/CastdiceProduct')),
  'castdice/privacy': lazy(() => import('./pages/CastdicePrivacy')),
  'castdice/terms': lazy(() => import('./pages/CastdiceTerms')),
  privacy: lazy(() => import('./pages/TauvaPrivacy')),
  terms: lazy(() => import('./pages/TauvaTerms')),
} satisfies Record<Page, ComponentType>;

function subscribe(change: () => void) {
  window.addEventListener('hashchange', change);
  return () => window.removeEventListener('hashchange', change);
}

// Restore anchors after the lazy route's DOM exists, including old hash-only links.
function Anchor({ hash }: { hash: string }) {
  useLayoutEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else if (id === 'home' || /^(\/)?(privacy|terms|castdice)/.test(id)) window.scrollTo(0, 0);
  }, [hash]);
  return null;
}

export default function AppWithRoutes() {
  const hash = useSyncExternalStore(subscribe, () => location.hash);
  const { locale, t, href } = useSite();
  const { page } = currentRoute();
  const View = page === null ? null : routes[page];
  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.title = 'Tauva Limited | ' + (page === null ? t('missing') : common[locale].title[page]);
    if (page !== null) {
      const canonical = document.querySelector<HTMLLinkElement>('link[rel=canonical]');
      if (canonical) canonical.href = 'https://www.tauva.hk' + localizedPath(locale, '/' + page);
    }
  }, [locale, page, t]);
  return (
    <>
      <Header page={page} />
      <main id="main" tabIndex={-1} className="tv-main">
        <Suspense
          fallback={
            <div className="tv-message" role="status">
              {t('loading')}
            </div>
          }
        >
          {View ? (
            <View />
          ) : (
            <div className="tv-message">
              <h1>404 · {t('missing')}</h1>
              <a href={href('/')}>{t('home')}</a>
            </div>
          )}
          <Anchor hash={hash} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
