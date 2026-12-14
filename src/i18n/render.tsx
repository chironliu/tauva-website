import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import i18n from 'i18next';
import { I18nextProvider } from 'react-i18next';
import AppWithRoutes, { loadView } from '../AppWithRoutes';
import { BlogSite } from '../pages/blog/BlogSite';
import { blogMetadata } from '../pages/blog/metadata';
import { siteMetadata } from './metadata';
import { isBlogPage, type Locale, type Page } from './routes';

export async function renderPage(page: Page, locale: Locale) {
  const meta = isBlogPage(page) ? blogMetadata(page, locale) : siteMetadata(page, locale);
  const head = renderToStaticMarkup(
    <>
      {page === '' && <link rel="preload" as="image" href="/sites/home/hk-poster.webp" />}
      <meta name="description" content={meta.description} />
      <meta property="og:type" content={meta.article ? 'article' : 'website'} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={meta.url} />
      <meta property="og:image" content={meta.image} />
      <meta property="og:image:alt" content={meta.alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(meta.schema).replaceAll('<', '\\u003c') }} />
    </>,
  );
  const localized = i18n.cloneInstance({ lng: locale, initAsync: false });
  const content = isBlogPage(page)
    ? <BlogSite page={page} />
    : <AppWithRoutes page={page} View={await loadView(page)} />;
  const body = renderToString(<I18nextProvider i18n={localized}>{content}</I18nextProvider>);
  return { head, body };
}
