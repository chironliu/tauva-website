import { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useSite } from '../i18n';
import { financeCopy } from '../pages/financeCopy';

export default function CastdiceProduct() {
  const { locale, href, t } = useSite();
  const c = financeCopy[locale];
  const [amount, setAmount] = useState(1200);
  const rewards = [Math.min(20, amount * 0.03), amount * 0.02];
  return (
    <div className="tv-home review-lab" id="castdice">
      <section className="tv-band review-product-page">
        <a className="tv-text-link" href={href('/finance')}><ArrowLeft />{c.back}</a>
        <h1>{t('title.castdice')}</h1>
        <p>{c.product}</p>
      </section>
      <section className="tv-band review-demo">
        <div>
          <h2>{c.example}</h2>
          <p>{c.exampleIntro}</p>
          <label htmlFor="spend">{c.amount} <strong>HK${amount.toLocaleString('en-US')}</strong></label>
          <input type="range" min={100} max={2000} step={50} value={amount} id="spend"
            aria-valuetext={'HK$' + amount} onChange={e => setAmount(e.target.valueAsNumber)} />
        </div>
        <div>
          <ul aria-live="polite">
            {rewards.map((value, i) => (
              <li key={i} data-selected={value === Math.max(...rewards)}>
                <span>{c.names[i]}</span><strong>HK${value.toFixed(2)}</strong>
              </li>
            ))}
          </ul>
          <p>{c.cardNote}</p>
        </div>
      </section>
      <section className="tv-band review-steps">
        <p>{c.data}</p>
        <div className="review-links">
          <a href={href('/castdice/privacy')}>{t('title.castdice/privacy')}</a>
          <a href={href('/castdice/terms')}>{t('title.castdice/terms')}</a>
          <a href={href('/#contact')} className="tv-link">{t('contact')}<ArrowUpRight /></a>
        </div>
      </section>
    </div>
  );
}
