import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { Plugin } from 'vite';
import { common } from './common';
import { locales, pages, localizedPath, type Locale } from './routes';

// Give each route its own entry for static hosts without an SPA rewrite.
export function staticRoutes(): Plugin {
  return {
    name: 'tauva-localized-entries',
    apply: 'build',
    writeBundle(options, bundle) {
      const entry = bundle['index.html'];
      if (!options.dir || entry?.type !== 'asset') throw new Error('Missing HTML entry');
      for (const page of pages) {
        const file = (locale: Locale) => localizedPath(locale, '/' + page).slice(1);
        const url = (locale: Locale) => 'https://www.tauva.hk/' + file(locale);
        const alternates = locales
          .map((locale) => '<link rel="alternate" hreflang="' + locale + '" href="' + url(locale) + '" />')
          .join('\n    ');
        for (const lang of [...locales, null]) {
          const locale = lang ?? 'zh-HK';
          const destination = join(options.dir, lang ? file(lang) : page, 'index.html');
          const title = ('Tauva Limited | ' + common[locale].title[page]).replaceAll('&', '&amp;');
          const html = String(entry.source)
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
          mkdirSync(dirname(destination), { recursive: true });
          writeFileSync(destination, html);
        }
      }
    },
  };
}
