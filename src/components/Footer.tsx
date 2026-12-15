import { ArrowUpRight } from 'lucide-react';
import { contactEmail, useSite } from '../i18n';
import { navigationFor } from '../i18n/navigation';
import AnalyticsChoice from './AnalyticsChoice';
import { Wordmark } from './Header';

export default function Footer() {
  const { locale, t, href } = useSite();
  const [solutions, industries, developers] = navigationFor(locale).groups;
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
          <h2>{solutions.title}</h2>
          {[industries.overview, ...solutions.items].map(item => (
            <a key={item.path} href={href(item.path)}>{item.title}</a>
          ))}
          <a href={href('/castdice')}>CastDice</a>
        </div>
        <div>
          <h2>{developers.title}</h2>
          {[developers.overview, ...developers.items].map(item => (
            <a key={item.path} href={href(item.path)}>{item.title}</a>
          ))}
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
