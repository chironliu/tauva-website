import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { loadEnv, type Plugin } from 'vite';
import { trackingConfig } from './trackingConfig';
import { common } from './common';
import { renderPage } from './render';
import { defaultLocale, locales, pages, localizedPath, pageUrl, type Locale, type Page } from './routes';

// Match known routes only. A catch-all rule would mask missing pages.
function redirectsFor(page: Page) {
  const rules = new Map<string, string>();
  const add = (prefix: string, target: string) => {
    const source = prefix + (page ? '/' + page : '');
    if (source) rules.set(source, target);
    if (source + '/' !== target) rules.set(source + '/', target);
  };
  add('', localizedPath(defaultLocale, '/' + page));
  for (const locale of locales) {
    const target = localizedPath(locale, '/' + page);
    rules.set(target.slice(0, -1), target);
    // Preserve the legacy locale aliases accepted by readRoute without an SPA fallback.
    for (const name of [locale, locale.toLowerCase()]) {
      add('/' + name, target);
      add('/' + name.replace('-', '_'), target);
    }
  }
  return [...rules].map(([from, to]) => `${from} ${to} 308`);
}

// Give each route its own entry for static hosts without an SPA rewrite.
export function staticRoutes(): Plugin {
  let tracking = trackingConfig({});
  return {
    name: 'tauva-localized-entries',
    apply: 'build',
    configResolved(config) {
      tracking = trackingConfig(loadEnv(config.mode, config.envDir, 'TAUVA_'));
    },
    async writeBundle(options, bundle) {
      const entry = bundle['index.html'];
      if (!options.dir || entry?.type !== 'asset') throw new Error('Missing HTML entry');
      const locations: string[] = [];
      for (const page of pages) {
        const file = (locale: Locale) => localizedPath(locale, '/' + page).slice(1);
        const url = (locale: Locale) => pageUrl(locale, page);
        locations.push(...locales.map(url));
        const alternates = locales
          .map((locale) => '<link rel="alternate" hreflang="' + locale + '" href="' + url(locale) + '" />')
          .join('\n    ');
        for (const lang of [...locales, null]) {
          const locale = lang ?? defaultLocale;
          const destination = join(options.dir, lang ? file(lang) : page, 'index.html');
          const { head, body } = await renderPage(page, locale);
          const name = common[locale].title[page];
          const title = (name + ' | Tauva Limited').replaceAll('&', '&amp;');
          const template = String(entry.source)
            .replace(/<html lang="[^"]+">/, '<html lang="' + locale + '">')
            .replace(
              /<title>.*?<\/title>/,
              '<title>' +
                title +
                '</title>\n    ' +
                alternates +
                '\n    <link rel="canonical" href="' +
                url(locale) +
                '" />',
            );
          const verification = page === '' && tracking.verification
            ? '<meta name="google-site-verification" content="' + tracking.verification + '" />' : '';
          const analytics = lang && tracking.id
            ? '<meta name="tauva-analytics" content="' + tracking.id + '" />' : '';
          const html = template
            .replace('</head>', () => head + verification + analytics + '</head>')
            .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
          mkdirSync(dirname(destination), { recursive: true });
          writeFileSync(destination, html);
        }
      }
      writeFileSync(join(options.dir, 'sitemap.xml'), [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...locations.map(url => '  <url><loc>' + url + '</loc></url>'),
        '</urlset>',
        '',
      ].join('\n'));
      writeFileSync(join(options.dir, '_redirects'), pages.flatMap(redirectsFor).join('\n') + '\n');
    },
  };
}
