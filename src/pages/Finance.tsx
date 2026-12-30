import { ArrowUpRight, CreditCard } from 'lucide-react';
import { useSite } from '../i18n';
import { Questions } from '../components/Questions';
import InteractiveTerminal from '../components/InteractiveTerminal';
import { financeCopy } from './financeCopy';

export default function Finance() {
  const { locale, href, t } = useSite();
  const c = financeCopy[locale];
  return (
    <div className="tv-home review-lab">
      <section id="solutions" className="tv-band review-lead">
        <div>
          <p className="tv-kicker">{t('finance')}</p>
          <h1>{c.title}</h1>
          <p>{c.intro}</p>
          <a href="#terminal" className="tv-link">{c.demo}<ArrowUpRight /></a>
        </div>
        <a className="review-product" href={href('/castdice')}>
          <CreditCard size={40} aria-hidden />
          <strong>CastCards</strong>
          <h2>{c.card}</h2>
          <p>{c.cardIntro}</p>
          <span className="tv-text-link">{c.open}<ArrowUpRight /></span>
        </a>
      </section>
      <InteractiveTerminal />
      <section className="tv-band review-steps" id="tech">
        <h2>{c.workflow}</h2>
        <p>{c.scope}</p>
        <ol>{c.steps.map(([heading, detail]) => <li key={heading}><h3>{heading}</h3><p>{detail}</p></li>)}</ol>
        <div id="hk-advantage">
          <h3>{c.limits}</h3><p>{c.note}</p>
          <a className="tv-text-link" href={href('/blog/hong-kong-pdpo-ai')}>{t('title.blog/hong-kong-pdpo-ai')}<ArrowUpRight /></a>
        </div>
      </section>
      <Questions page="finance" />
    </div>
  );
}
