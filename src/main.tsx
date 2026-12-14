import { StrictMode, type ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { currentRoute } from './i18n';
import { common } from './i18n/common';
import { defaultLocale, isBlogPage, localizedPath, readRoute } from './i18n/routes';
import AppWithRoutes, { loadView } from './AppWithRoutes';
import { onSiteClick } from './interactions';
import './index.css';

const root = document.getElementById('root')!;

// Old hash-only links should open the corresponding document, including its metadata.
function followLegacyRoute() {
  const { page, locale } = currentRoute();
  const documentPage = readRoute(location.pathname, '', defaultLocale).page;
  if (page === null || page === documentPage) return false;
  location.replace(localizedPath(locale, '/' + page) + location.search + location.hash);
  return true;
}

async function mount() {
  const { page, locale } = currentRoute();
  let content: ReactNode;
  if (isBlogPage(page)) {
    if (import.meta.env.DEV) {
      document.documentElement.lang = locale;
      document.title = common[locale].title[page] + ' | Tauva Limited';
    }
    const { BlogSite } = await import('./pages/blog/BlogSite');
    content = <BlogSite page={page} />;
  } else {
    const View = page === null ? null : await loadView(page);
    content = <AppWithRoutes page={page} View={View} />;
  }
  const query = new URLSearchParams(location.search);
  const form = (page === 'enterprise' && query.get('inquiry') === '1')
    || (page === 'partner' && ['developer', 'creator'].includes(query.get('apply') ?? ''));
  const tree = <StrictMode>{content}</StrictMode>;
  // Query-only forms are not separate static documents.
  if (root.hasChildNodes() && !form) hydrateRoot(root, tree);
  else createRoot(root).render(tree);
}

document.addEventListener('click', onSiteClick);
window.addEventListener('hashchange', followLegacyRoute);
if (import.meta.hot) import.meta.hot.dispose(() => {
  document.removeEventListener('click', onSiteClick);
  window.removeEventListener('hashchange', followLegacyRoute);
});
if (!followLegacyRoute()) void mount();
