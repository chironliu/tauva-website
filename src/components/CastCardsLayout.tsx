import type { ReactNode } from 'react';
import AnalyticsChoice from './AnalyticsChoice';
import { Wordmark } from './Header';
import { contactEmail, useSite } from '../i18n';
import { languageNames, locales, localizedPath } from '../i18n/routes';

type Props = {
  page: 'castdice' | 'castdice/privacy' | 'castdice/terms';
  children: ReactNode;
};

export default function CastCardsLayout({ page, children }: Props) {
  const { locale, href, t } = useSite();
  const width = page === 'castdice' ? 'castcards-bounds' : 'mx-auto max-w-4xl px-5 sm:px-10';
  return (
    <>
      <header className="bg-[#0c0f0d] text-white">
        <a href="#main" className="tv-skip">{t('skip')}</a>
        <div className={width + ' flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3'}>
          <Wordmark />
          <nav className="flex flex-wrap gap-x-5 text-sm" aria-label={t('language')}>
            {locales.map(lang => (
              <a key={lang} href={localizedPath(lang, '/' + page)} lang={lang}
                aria-current={lang === locale ? 'page' : undefined}
                className="inline-flex min-h-11 items-center hover:underline aria-[current=page]:text-lime-300">
                {languageNames[lang]}
              </a>
            ))}
          </nav>
        </div>
      </header>
      {children}
      <footer className="bg-[#0c0f0d] text-sm text-white">
        <div className={width + ' py-6'}>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={href('/')} className="inline-flex min-h-11 items-center hover:underline">Tauva Limited</a>
            <a href={href('/blog')} className="inline-flex min-h-11 items-center hover:underline">{t('blog')}</a>
            <a href={'mailto:' + contactEmail} className="inline-flex min-h-11 items-center hover:underline">{contactEmail}</a>
          </div>
          <AnalyticsChoice />
        </div>
      </footer>
    </>
  );
}
