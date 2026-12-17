import { signal } from '../../interactions';
import { useEffect, useRef, useState } from 'react';
import { Mail, X } from 'lucide-react';
import { contactEmail, useSite } from '../../i18n';
import { plans } from './plans';
import { catalog } from './messages';

type Copy = typeof catalog.en;
type Modal = 'terms' | 'guide' | 'enquire';
type Plan = typeof plans[number];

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

function Price({ plan, copy }: { plan: Plan; copy: Copy }) {
  const { locale } = useSite();
  return (
    <span className="mac-price">
      ¥{plan.monthly.toLocaleString(locale)}<small>{copy.month}</small>
    </span>
  );
}

interface PlanProps {
  copy: Copy;
  selected: Plan;
  choose: (plan: Plan) => void;
  open: (modal: Modal) => void;
}

function RentalPlans({ copy, selected, choose, open }: PlanProps) {
  const { t, href } = useSite();
  return (
    <section id="rental-plans" className="mac-wrap mac-plans">
      <h2 data-mac-reveal>{copy.choose[0]}<em>{copy.choose[1]}</em></h2>
      <div className="mac-choices" data-mac-reveal>
        <div>
          <fieldset>
            <legend className="sr-only">{copy.choose.join('')}</legend>
            {plans.map(plan => (
              <label key={plan.tier}>
                <input type="radio" name="rental-tier" checked={selected === plan}
                  onChange={() => choose(plan)} value={plan.tier} />
                <span>
                  <strong>{plan.tier} {copy.plan}</strong>
                  <span>Mac mini M6 + {plan.tier} <small>· {copy.quota}</small></span>
                </span>
                <Price plan={plan} copy={copy} />
              </label>
            ))}
          </fieldset>
          <div className="mac-extras">
            <h3>{copy.included}</h3>
            <ul>{copy.extras.map(extra => <li key={extra}><Icon name="check" />{extra}</li>)}</ul>
          </div>
        </div>
        <aside className="mac-summary" aria-labelledby="rental-summary">
          <div aria-live="polite" aria-atomic="true">
            <h3 id="rental-summary">{selected.tier} {copy.plan}</h3>
            <dl>
              <div><dt>{copy.hardware}</dt><dd>Mac mini M6</dd></div>
              <div><dt>{copy.subscription}</dt><dd>{selected.tier}</dd></div>
              <div><dt>{copy.network}</dt><dd>{copy.deployment}</dd></div>
            </dl>
            <div className="mac-total">
              {copy.price}<Price plan={selected} copy={copy} />
            </div>
          </div>
          <a className="mac-button mail-fallback" href={'mailto:' + contactEmail}>{copy.contact}</a>
          <button className="mac-button" onClick={() => open('enquire')}>{copy.enquire}</button>
        </aside>
      </div>
      <table className="mac-comparison">
        <caption>{copy.budget[0]}</caption>
        <thead>
          <tr><th scope="col">{copy.subscription}</th><th scope="col">{copy.price}</th><th scope="col">{copy.budget[1]}</th></tr>
        </thead>
        <tbody>{plans.map(plan => (
          <tr key={plan.tier}>
            <th scope="row">{plan.tier}</th>
            <td>¥{plan.monthly.toLocaleString('en-US')}</td>
            <td>¥{(3 * plan.monthly).toLocaleString('en-US')}</td>
          </tr>
        ))}</tbody>
      </table>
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

function RentalDialog({ copy, selected, modal, close }: Pick<PlanProps, 'copy' | 'selected'> & {
  modal: Modal; close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const entries = modal === 'guide' ? copy.instructions : copy.conditions;
  const packageName = 'Mac mini M6 + ' + selected.tier;
  const subject = copy.enquire + ' – ' + packageName;
  const mailto = 'mailto:' + contactEmail + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(copy.mailBody + '\r\n\r\n' + packageName);

  return (
    <dialog ref={ref} className="mac-dialog" data-mode={modal} aria-labelledby="rental-dialog-title"
      onCancel={close} onClick={event => { if (event.target === event.currentTarget) close(); }}>
      <div>
        <div className="mac-dialog-head">
          <h2 id="rental-dialog-title">{copy[modal]}</h2>
          <button onClick={close} aria-label={copy.dismiss}><X size={20} /></button>
        </div>
        {modal === 'enquire' ? (
          <div className="mac-inquiry">
            <strong>{packageName}</strong>
            <p>{copy.mailHint}</p>
            <a data-plan={selected.tier} href={mailto}>{contactEmail}</a>
            <a data-plan={selected.tier} href={mailto} className="mac-button"><Mail size={17} />{copy.openMail}</a>
          </div>
        ) : (
          <div className="mac-document" tabIndex={0}>
            {entries.map(([title, body], i) => (
              <section key={title}>
                <h3>{String(i + 1).padStart(2, '0')} &nbsp;{title}</h3>
                <p>{body}</p>
                {i === 0 && (
                  <table>
                    <thead><tr><th>{copy.label}</th><th>{copy.price}</th></tr></thead>
                    <tbody>
                      {plans.map(plan => (
                        <tr key={plan.tier}>
                          <td>Mac mini M6 + {plan.tier}</td>
                          <td><Price plan={plan} copy={copy} /></td>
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
  const [selected, choose] = useState(plans[0]);
  const [modal, open] = useState<Modal | null>(null);
  const root = useRef<HTMLDivElement>(null);

  function showModal(next: Modal) {
    if (next === 'enquire') signal('rental_inquiry', selected.tier);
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
      <RentalPlans copy={copy} selected={selected} choose={choose} open={showModal} />
      <RentalInfo copy={copy} enquire={() => showModal('enquire')} />
      {modal && <RentalDialog copy={copy} selected={selected} modal={modal} close={() => open(null)} />}
    </div>
  );
}
