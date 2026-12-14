import { ArrowUpRight } from 'lucide-react';
import { contactEmail, useSite } from '../i18n';
import { businessPages } from '../i18n/routes';
import AnalyticsChoice from './AnalyticsChoice';
import { Wordmark } from './Header';

export default function Footer() {
  const { t, href } = useSite();
  return (
    <footer className="tv-footer">
      <div className="tv-foot-grid">
        <div>
          <Wordmark />
          <p>{t('intro')}</p>
          <p>
            {t('name')}
            <br />
            {t('address')}
          </p>
        </div>
        <div>
          <h2>{t('services')}</h2>
          {businessPages.map((page) => (
            <a key={page} href={href('/' + page)}>
              {t(page)}
            </a>
          ))}
        </div>
        <div>
          <h2>{t('products')}</h2>
          <a href={href('/#architecture')}>{t('stack')}</a>
          <a href={href('/#industries')}>{t('industries')}</a>
          <a href={href('/finance')}>{t('finance')}</a>
          <a href={href('/finance#terminal')}>{t('terminal')}</a>
          <a href={href('/castdice')}>CastDice</a>
        </div>
        <div>
          <h2>{t('company')}</h2>
          <a href={href('/about')}>{t('approach')}</a>
          <a href={href('/blog')}>{t('blog')}</a>
          <a href={href('/#contact')}>{t('contact')}</a>
          <a href={'mailto:' + contactEmail}>
            {contactEmail} <ArrowUpRight size={14} />
          </a>
          <a href={href('/')}>www.tauva.hk</a>
        </div>
      </div>
      <div className="tv-legal">
        <span suppressHydrationWarning>© {new Date().getFullYear()} Tauva Limited</span>
        <a href={href('/privacy')}>{t('title.privacy')}</a>
        <a href={href('/terms')}>{t('title.terms')}</a>
      </div>
      <AnalyticsChoice />
    </footer>
  );
}
