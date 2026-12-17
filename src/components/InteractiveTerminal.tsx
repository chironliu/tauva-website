import { useState } from 'react';
import { useSite } from '../i18n';
import { financeCopy } from '../pages/financeCopy';

const amounts = [280, 1250, 800, 5000, 3200, 2500];
const hkd = (n: number) => 'HK$' + n.toLocaleString('en-US');

export default function InteractiveTerminal() {
  const { locale } = useSite();
  const c = financeCopy[locale];
  const [limit, setLimit] = useState(2500);
  const flagged = amounts.filter(n => n >= limit).length;
  return (
    <section className="tv-band review-demo" id="terminal">
      <div>
        <h2>{c.demo}</h2>
        <p>{c.instructions}</p>
        <label htmlFor="threshold">{c.threshold} <strong>{hkd(limit)}</strong></label>
        <input id="threshold" type="range" min={0} max={5500} step={50} value={limit}
          aria-valuetext={hkd(limit)} onChange={e => setLimit(e.target.valueAsNumber)} />
        <output htmlFor="threshold">{c.marked} · {flagged} / {amounts.length}</output>
      </div>
      <ul>
        {amounts.map(amount => (
          <li key={amount} data-selected={amount >= limit}>
            <strong>{hkd(amount)}</strong>
            <span>{amount >= limit ? c.marked : c.other}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
