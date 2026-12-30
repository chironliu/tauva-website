import { useState } from 'react';
import { ArrowDown, CreditCard, Mail } from 'lucide-react';
import { contactEmail, useSite } from '../i18n';
import { financeCopy } from '../pages/financeCopy';

export default function CastdiceProduct() {
  const { locale, href, t } = useSite();
  const c = financeCopy[locale];
  const [amount, setAmount] = useState(1200);
  const rewards = [Math.min(20, amount * 0.03), amount * 0.02];
  return (
    <main className="tv-home review-lab" id="main" tabIndex={-1}>
      <div id="castdice" className="tv-band review-product-page">
        <section>
          <h1>
            <span className="flex items-center gap-3 text-xl font-semibold tracking-normal text-lime-300 mb-5">
              <CreditCard aria-hidden />CastCards
            </span>
            {c.headline}
          </h1>
          <p>{c.product}</p>
          <a className="tv-link" href="#support">{c.support}<ArrowDown aria-hidden /></a>
        </section>
        <section className="review-demo">
          <h2>{c.example}</h2>
          <p>{c.exampleIntro}</p>
          <label htmlFor="spend">{c.amount} <strong>HK${amount.toLocaleString('en-US')}</strong></label>
          <input type="range" min={100} max={2000} step={50} value={amount} id="spend"
            aria-valuetext={'HK$' + amount} onChange={e => setAmount(e.target.valueAsNumber)} />
          <ul aria-live="polite">
            {rewards.map((value, i) => (
              <li key={i} data-selected={value === Math.max(...rewards)}>
                <span>{c.names[i]}</span><strong>HK${value.toFixed(2)}</strong>
              </li>
            ))}
          </ul>
          <p>{c.cardNote}</p>
        </section>
      </div>
      <section className="tv-band review-steps" id="support" tabIndex={-1}>
        <h2>{c.support}</h2>
        <p>{c.data}</p>
        <div className="review-links">
          <a href={'mailto:' + contactEmail + '?subject=CastCards'} className="tv-link"><Mail aria-hidden />{contactEmail}</a>
          <a href={href('/castdice/privacy')}>{t('title.castdice/privacy')}</a>
          <a href={href('/castdice/terms')}>{t('title.castdice/terms')}</a>
        </div>
      </section>
    </main>
  );
}
