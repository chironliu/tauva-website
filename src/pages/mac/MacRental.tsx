import { signal } from '../../interactions';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUp, CalendarDays, Check, Copy as CopyIcon, Mail, PackageOpen, ReceiptText, X } from 'lucide-react';
import { contactEmail, useSite } from '../../i18n';
import { draftCopy } from '../../components/EmailDraft';
import { defaultDevice, devices, durations, hardwareName, money, plans, rentalQuote, type Inquiry, type Order } from './plans';
import { catalog, type RentalCopy as Copy } from './messages';

type Modal = 'terms' | 'guide' | Inquiry | 'restock';

const icons = {
  wifi: 'M4 9a12 12 0 0 1 16 0M7 12a7 7 0 0 1 10 0m-7 3a3 3 0 0 1 4 0m-2 3h.01',
  monitor: 'M3 4h18v12H3zM8 21h8m-4-5v5',
  setup: 'M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8M5.6 18.4l2.8-2.8m7.2-7.2 2.8-2.8',
  check: 'm5 12 4 4L19 6',
  privacy: 'm12 3-8 3v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Zm-3 9 2 2 4-4',
  bundle: 'm3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4M12 11v10',
};
const factIcons = ['wifi', 'monitor', 'setup'] as const;
const serviceIcons = ['monitor', 'privacy', 'bundle', 'setup'] as const;

function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}

function RentalHero({ copy }: { copy: Copy }) {
  return (
    <>
      <section className="mac-wrap mac-hero">
        <div>
          <span className="mac-label">{copy.label}</span>
          <h1><em>Mac mini</em> + <em>Claude</em><br />{copy.title}</h1>
          <p>{copy.intro}</p>
          <div className="mac-actions">
            <a className="mac-button" href="#rental-plans">{copy.browse}</a>
            <a className="mac-button mac-secondary" href="#rental-process">{copy.learn}</a>
          </div>
        </div>
        <figure>
          <div className="mac-diagram"><span>{copy.diagram}</span><span>macOS</span></div>
          <img src="/sites/mac/mac-mini-960.webp" alt={copy.deviceAlt}
            srcSet="/sites/mac/mac-mini-480.webp 480w, /sites/mac/mac-mini-960.webp 960w, /sites/mac/mac-mini-1440.webp 1440w"
            sizes="(max-width: 700px) calc(87.5vw - 40px), (max-width: 1417px) calc(42.7vw - 60px), 527px"
            width="960" height="615" fetchPriority="high" />
          <div className="mac-connection">
            <span><Icon name="monitor" />{copy.connection[0]}</span>
            <span>{copy.connection[1]}</span>
            <span><Icon name="wifi" />{copy.connection[2]}</span>
          </div>
          <figcaption>{copy.caption}</figcaption>
        </figure>
      </section>
      <div className="mac-wrap mac-facts" data-mac-reveal>
        {copy.facts.map(([title, description], i) => (
          <div key={title}>
            <Icon name={factIcons[i]} />
            <div><strong>{title}</strong><p>{description}</p></div>
          </div>
        ))}
      </div>
    </>
  );
}

type PlanProps = {
  copy: Copy;
  order: Order;
  update: (changes: Partial<Order>) => void;
  open: (modal: Modal) => void;
};

function DeviceTable({ copy, order, update }: Omit<PlanProps, 'open'>) {
  const rows = [
    [copy.fields[0], ...devices.map(d => d.cores)],
    [copy.fields[1], ...devices.map(d => d.ram + ' GB')],
    [copy.fields[2], ...devices.map(d => d.ssd)],
    [copy.fields[3], ...copy.uses],
  ];
  return (
    <section id="mac-specs" className="mac-specs">
      <div className="mac-row">
        <h2>{copy.detail}</h2>
        <a href="#rental-plans">{copy.back}<ArrowUp size={16} /></a>
      </div>
      <p>{copy.specNote}</p>
      <div className="mac-scroll" tabIndex={0} role="region" aria-label={copy.detail}>
        <table className="mac-comparison">
          <caption className="sr-only">{copy.detail}</caption>
          <thead><tr>
            <th scope="col">{copy.hardware}</th>
            {devices.map(d => (
              <th scope="col" key={hardwareName(d)} data-active={d === order.device}>
                <button type="button" aria-pressed={d === order.device} onClick={() => update({ device: d })}>
                  <span className="mac-thumbnail" aria-hidden="true" />
                  Mac mini
                  <strong>{d.chip} · {d.ram} GB</strong>
                  {d === order.device && <Check size={18} aria-label={copy.selected} />}
                </button>
              </th>
            ))}
          </tr></thead>
          <tbody className="mac-rates">
            {durations.map(term => (
              <tr key={term} data-term={term} data-current={term === order.months}>
                <th scope="row">{copy.duration[term]} · {copy.monthly}</th>
                {devices.map(d => (
                  <td key={hardwareName(d)} data-active={d === order.device}>{money(d.monthly[term])}</td>
                ))}
              </tr>
            ))}
          </tbody>
          <tbody>{rows.map(([label, ...values]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {values.map((value, i) => (
                <td key={hardwareName(devices[i])} data-active={devices[i] === order.device}>{value}</td>
              ))}
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}

function RentalPlans({ copy, order, update, open }: PlanProps) {
  const { t, href } = useSite();
  const { device, account, months } = order;
  const quote = rentalQuote(order, copy);
  return (
    <section id="rental-plans" className="mac-wrap mac-plans">
      <div className="mac-row">
        <h2>{copy.choose}</h2>
        <a href="#mac-specs">{copy.compare}<ArrowDown size={16} /></a>
      </div>
      <div className="mac-choices">
        <div className="mac-options">
          <div className="mac-row">
            <h3 id="mac-host">{copy.hardware}</h3>
            <button onClick={() => open('host')}>{copy.host}<Mail size={16} /></button>
          </div>
          <div className="mac-devices" role="radiogroup" aria-labelledby="mac-host">
            {devices.map(d => (
              <label key={hardwareName(d)}>
                <input type="radio" className="sr-only" name="rental-device" value={hardwareName(d)}
                  checked={device === d} onChange={() => update({ device: d })} />
                <Check aria-hidden="true" size={18} />
                <span>Mac mini</span>
                <strong>{d.chip}</strong>
                <span>{d.ram} GB + {d.ssd}</span>
                <b>{money(d.monthly[months])}<small>{copy.month}</small></b>
              </label>
            ))}
          </div>
          <fieldset className="mac-period" aria-describedby="mac-period-note">
            <legend><CalendarDays size={18} aria-hidden="true" />{copy.term}</legend>
            <p id="mac-period-note">{copy.termNote}</p>
            <div className="mac-terms">
              {durations.map(value => (
                <label key={value}>
                  <input className="sr-only" type="radio" name="rental-term" value={value}
                    checked={months === value} onChange={() => update({ months: value })} />
                  <Check aria-hidden="true" size={16} />
                  <strong>{copy.duration[value]}</strong>
                  <span>{money(device.monthly[value])}{copy.month}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mac-row">
            <h3 id="mac-account">{copy.subscription}</h3>
            <button onClick={() => open('account')}>{copy.account}<Mail size={16} /></button>
          </div>
          <div className="mac-accounts" role="radiogroup" aria-labelledby="mac-account">
            {[null, ...plans].map(plan => (
              <label key={plan?.tier ?? 'none'}>
                <input type="radio" name="rental-tier" value={plan?.tier ?? 'none'} className="sr-only"
                  checked={account === plan} onChange={() => update({ account: plan })} />
                <Check aria-hidden="true" size={18} />
                <strong>{plan?.tier ?? copy.noAccount}</strong>
                {plan ? <b>+{money(plan.monthly)}<small>{copy.month}</small></b> : <span>{copy.optional}</span>}
              </label>
            ))}
          </div>
        </div>
        <aside className="mac-summary" aria-labelledby="rental-summary">
          <div>
            <h3 id="rental-summary"><ReceiptText size={21} aria-hidden="true" />{copy.summary}</h3>
            <div aria-live="polite" aria-atomic="true">
              <dl>
                {quote.lines.map(line => <div key={line.name}><dt>{line.name}</dt><dd>{line.price}</dd></div>)}
                {!account && <div><dt>{copy.noAccount}</dt><dd>+¥0</dd></div>}
                <div><dt>{copy.calculation}</dt><dd>{quote.calculation}</dd></div>
              </dl>
              <div className="mac-total">
                {copy.total}
                <strong key={quote.total}><small>CNY</small>{quote.total}</strong>
              </div>
              {quote.savings > 0 && <div className="mac-saved">{copy.saved} <b>{money(quote.savings)}</b></div>}
            </div>
            <p>{copy.priceNote}</p>
            <button type="button" className="mac-button" onClick={() => open('restock')}
              aria-haspopup="dialog" aria-describedby="rental-payment">
              {copy.confirm}<ArrowRight size={20} aria-hidden="true" />
            </button>
            <p id="rental-payment">{copy.payment}</p>
            <button className="mac-quote-link" onClick={() => open('enquire')}>{copy.enquire}</button>
          </div>
          <a className="mac-button mail-fallback" href={'mailto:' + contactEmail}>{copy.contact}</a>
        </aside>
        <ul className="mac-extras">
          {copy.extras.map(extra => <li key={extra}><Icon name="check" />{extra}</li>)}
        </ul>
      </div>
      <DeviceTable copy={copy} order={order} update={update} />
      <div className="mac-before" data-mac-reveal>
        <h3>{copy.before[0]}</h3>
        <p>{copy.before[1]}</p>
        <div>
          <button onClick={() => open('terms')}>{copy.terms}</button>
          <button onClick={() => open('guide')}>{copy.guide}</button>
          <a href={href('/#assistants')}>{t('products')}</a>
          <a href={href('/blog/remote-mac-mini-checklist')}>{t('title.blog/remote-mac-mini-checklist')}</a>
        </div>
      </div>
    </section>
  );
}

function RentalInfo({ copy, enquire }: { copy: Copy; enquire: () => void }) {
  return (
    <>
      <section className="mac-wrap mac-services">
        <div className="mac-heading" data-mac-reveal>
          <h2>{copy.services[0]}<em>{copy.services[1]}</em></h2>
          <p>{copy.serviceIntro}</p>
        </div>
        <div className="mac-grid">
          {copy.benefits.map(([title, body], i) => (
            <article key={title} data-mac-reveal={i % 2 ? 80 : 0}>
              <Icon name={serviceIcons[i]} />
              <div><h3>{title}</h3><p>{body}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section id="faq" className="mac-wrap mac-faq" data-mac-reveal>
        <div>
          <h2>{copy.faq[0]}<br />{copy.faq[1]}<em>{copy.faq[2]}</em></h2>
          <p>{copy.faqIntro}</p>
        </div>
        <div>
          {copy.questions.map(([question, answer]) => (
            <details key={question} name="rental-faq">
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="mac-wrap mac-process" id="rental-process">
        <h2 data-mac-reveal>{copy.process[0]}<em>{copy.process[1]}</em></h2>
        <ol data-mac-reveal>
          {copy.steps.map(([title, body], i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <h3>{title}</h3><p>{body}</p>
            </li>
          ))}
        </ol>
        <button className="mac-button" onClick={enquire}>{copy.contact}</button>
      </section>
      <p className="mac-wrap mac-disclaimer">{copy.disclaimer}</p>
    </>
  );
}

function RentalRequest({ copy, order, scope }: Pick<PlanProps, 'copy' | 'order'> & { scope: Inquiry }) {
  const { locale } = useSite();
  const labels = draftCopy[locale];
  const [status, setStatus] = useState('');
  const [tier, setTier] = useState(order.account ?? plans[0]);
  const account = scope === 'account' ? tier : scope === 'host' ? null : order.account;
  const quote = rentalQuote({ ...order, account }, copy, scope);
  const subject = copy[scope] + ' · ' + quote.name + ' · ' + copy.duration[order.months];
  const mailto = 'mailto:' + contactEmail + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(quote.body);

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(quote.body);
      signal('draft_copied', account?.tier);
      setStatus(labels.copied);
    } catch {
      setStatus(labels.manual);
    }
  }

  return (
    <div className="mac-inquiry">
      {scope === 'account' && (
        <div className="mac-term">
          {plans.map(plan => (
            <label key={plan.tier}>
              <input type="radio" name="inquiry-tier" className="sr-only" checked={tier === plan}
                onChange={() => { setTier(plan); setStatus(''); }} />
              <Icon name="check" />{plan.tier}
            </label>
          ))}
        </div>
      )}
      <div className="mac-review">
        {quote.lines.map(line => <div key={line.name}><strong>{line.name}</strong> {line.price}</div>)}
        <span>{quote.calculation}</span>
        <div className="mac-total">{copy.total}<strong><small>CNY</small>{quote.total}</strong></div>
        {quote.savings > 0 && <div className="mac-saved">{copy.saved} <b>{money(quote.savings)}</b></div>}
      </div>
      <p>{copy.mailHint}</p>
      <a data-plan={account?.tier} href={mailto} className="mac-button">
        <Mail size={18} aria-hidden="true" />{copy.openMail}
      </a>
      <div className="mac-recipient">
        <a data-plan={account?.tier} href={mailto}>{contactEmail}</a>
        <button onClick={copyRequest}><CopyIcon size={15} aria-hidden="true" />{labels.copy}</button>
      </div>
      <div role="status">{status}</div>
      {status === labels.manual && (
        <textarea aria-label={labels.draft} readOnly value={quote.body} rows={6} onFocus={e => e.target.select()} />
      )}
    </div>
  );
}

function RentalDialog({ copy, order, modal, close }: Pick<PlanProps, 'copy' | 'order'> & {
  modal: Modal; close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const entries = modal === 'guide' ? copy.instructions : copy.conditions;

  return (
    <dialog ref={ref} className="mac-dialog" data-mode={modal} aria-labelledby="rental-dialog-title"
      onCancel={close} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div>
        <div className="mac-dialog-head">
          <h2 id="rental-dialog-title">{copy[modal]}</h2>
          <button onClick={close} aria-label={copy.dismiss}><X size={20} /></button>
        </div>
        {modal === 'restock' ? (
          <div className="mac-restock">
            <PackageOpen size={40} strokeWidth={1.5} aria-hidden="true" />
            <button type="button" className="mac-button" onClick={close}>{copy.dismiss}</button>
          </div>
        ) : modal === 'enquire' || modal === 'host' || modal === 'account' ? (
          <RentalRequest copy={copy} order={order} scope={modal} />
        ) : (
          <div className="mac-document" tabIndex={0}>
            {entries.map(([title, body], i) => (
              <section key={title}>
                <h3>{String(i + 1).padStart(2, '0')} &nbsp;{title}</h3>
                <p>{body}</p>
                {i === 0 && (
                  <table>
                    <caption>{copy.term} · {copy.duration[order.months]}</caption>
                    <thead><tr><th>{copy.label}</th><th>{copy.price}</th></tr></thead>
                    <tbody>
                      {devices.map(d => (
                        <tr key={hardwareName(d)}>
                          <td>{hardwareName(d)}</td>
                          <td>{money(d.monthly[order.months])} {copy.month}</td>
                        </tr>
                      ))}
                      {plans.map(plan => (
                        <tr key={plan.tier}>
                          <td>{plan.tier}</td>
                          <td>{money(plan.monthly)} {copy.month}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}

export default function MacRental() {
  const { locale } = useSite();
  const copy = catalog[locale];
  const [order, setOrder] = useState<Order>({ device: defaultDevice, account: plans[0], months: 1 });
  const [modal, open] = useState<Modal | null>(null);
  const root = useRef<HTMLDivElement>(null);

  // A radio may have been changed on the prerendered page before React attached.
  useLayoutEffect(() => {
    const container = root.current!;
    const checked = (name: string) =>
      container.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value;
    const host = checked('rental-device');
    const tier = checked('rental-tier');
    const term = checked('rental-term');
    const device = devices.find(d => hardwareName(d) === host) ?? defaultDevice;
    const account = tier === 'none' ? null : plans.find(p => p.tier === tier) ?? plans[0];
    const months = durations.find(value => String(value) === term) ?? 1;
    setOrder(previous => previous.device === device && previous.account === account && previous.months === months
      ? previous : { device, account, months });
    container.dataset.ready = 'true';
  }, []);

  function showModal(next: Modal) {
    if (next === 'host' || next === 'account' || next === 'enquire') {
      signal('rental_inquiry', next === 'host' ? undefined : order.account?.tier);
    }
    open(next);
  }

  useEffect(() => {
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!reduced.matches) {
          target.animate([{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], {
            delay: Number(target.getAttribute('data-mac-reveal')) || 0, duration: 560,
            easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards',
          });
        }
      }
    }, { threshold: .08, rootMargin: '0px 0px -32px' });
    root.current?.querySelectorAll('[data-mac-reveal]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mac-rental" ref={root}>
      <RentalHero copy={copy} />
      <RentalPlans copy={copy} order={order} open={showModal}
        update={changes => setOrder(previous => ({ ...previous, ...changes }))} />
      <RentalInfo copy={copy} enquire={() => showModal('enquire')} />
      {modal && <RentalDialog copy={copy} order={order}
        modal={modal} close={() => open(null)} />}
    </div>
  );
}
