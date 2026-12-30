import { useLayoutEffect, type ComponentType } from 'react';
import { useSite } from './i18n';
import { type BlogPage, type Page } from './i18n/routes';
import Header from './components/Header';
import Footer from './components/Footer';
import CastCardsLayout from './components/CastCardsLayout';

export type SitePage = Exclude<Page, BlogPage>;

// Both the static build and the browser load the same view. Keep client bundles per route.
const routes = {
  '': () => import('./App'),
  about: () => import('./pages/About'),
  enterprise: () => import('./pages/business/Enterprise'),
  partner: () => import('./pages/business/Partner'),
  monitor: () => import('./pages/monitor/Monitor'),
  'mac-rental': () => import('./pages/mac/MacRental'),
  finance: () => import('./pages/Finance'),
  castdice: () => import('./components/CastdiceProduct'),
  'castdice/privacy': () => import('./pages/CastdicePrivacy'),
  'castdice/terms': () => import('./pages/CastdiceTerms'),
  privacy: () => import('./pages/TauvaPrivacy'),
  terms: () => import('./pages/TauvaTerms'),
} satisfies Record<SitePage, () => Promise<{ default: ComponentType }>>;

export async function loadView(page: SitePage) {
  return (await routes[page]()).default;
}

type Props = { page: SitePage | null; View: ComponentType | null };

export default function AppWithRoutes({ page, View }: Props) {
  const { locale, t, href } = useSite();
  useLayoutEffect(() => {
    if (page === null) {
      document.documentElement.lang = locale;
      document.title = '404 | Tauva Limited';
      document.querySelectorAll('link[rel=canonical], link[hreflang]').forEach(link => link.remove());
      return;
    }
    if (import.meta.env.DEV || locale !== document.documentElement.lang) {
      let active = true;
      void import('./i18n/metadata').then(({ updatePageHead }) => {
        if (active) updatePageHead(page, locale);
      });
      return () => { active = false; };
    }
  }, [locale, page]);

  useLayoutEffect(() => {
    const { hash } = location;
    const target = hash && document.getElementById(hash.slice(1));
    if (!target) return;
    const restore = () => {
      if (target.isConnected && location.hash === hash) target.scrollIntoView({ behavior: 'instant' });
    };
    // The home page replaces the static industry list with a shorter desktop carousel.
    if (page === '') void document.fonts.ready.then(restore);
    else restore();
  }, [page]);

  // Keep app-linked pages focused on CastCards in every language.
  if (View && (page === 'castdice' || page === 'castdice/privacy' || page === 'castdice/terms')) {
    return <CastCardsLayout page={page}><View /></CastCardsLayout>;
  }

  return (
    <>
      <Header page={page} />
      <main id="main" tabIndex={-1} className="tv-main">
        {View ? <View /> : (
          <div className="tv-message">
            <h1>404 · {t('missing')}</h1>
            <a href={href('/')}>{t('home')}</a>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
