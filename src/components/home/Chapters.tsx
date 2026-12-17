import { ArrowUpRight, Cable, Monitor } from 'lucide-react';
import { useSite } from '../../i18n';
import { navMessages } from '../../i18n/navigation';
import { useHome } from './messages';
import { options } from './options';

const routes = ['/blog/gemini-vs-copilot#google', '/blog/gemini-vs-copilot#microsoft', '/enterprise', '/mac-rental'];
const brands = ['gemini-enterprise', 'copilot-color'];

export function Assistants() {
  const { locale, href, t } = useSite();
  const copy = options[locale];
  return (
    <section id="assistants" className="tv-band tv-assistants">
      <h2>{copy.title}</h2>
      <p className="ai-intro">{copy.intro}</p>
      <table className="ai-options" aria-label={t('products')}>
        <thead><tr>{copy.headers.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {copy.rows.map(([name, task, check], index) => (
            <tr key={name}>
              <th scope="row">
                <a href={href(routes[index])}>
                  {index < 2 ? <img src={'/sites/home/brands/' + brands[index] + '.svg'} alt="" width="30" height="30" />
                    : index === 2 ? <Cable aria-hidden /> : <Monitor aria-hidden />}
                  {name}<ArrowUpRight size={17} aria-hidden />
                </a>
              </th>
              <td>{task}</td>
              <td>{check}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ai-guides">
        <a href="#how-it-works">{navMessages[locale].project} <ArrowUpRight /></a>
        <a href={href('/blog/gemini-vs-copilot')}>{t('title.blog/gemini-vs-copilot')} <ArrowUpRight /></a>
        <a href={href('/blog/hong-kong-pdpo-ai')}>{t('title.blog/hong-kong-pdpo-ai')} <ArrowUpRight /></a>
      </div>
    </section>
  );
}

const stages = [
  [1, 4],
  [1, 3],
  [2, 3],
  [2, 4],
];
export function Delivery() {
  const m = useHome();
  return (
    <section className="tv-band tv-delivery" id="how-it-works">
      <p className="tv-kicker">{m.project}</p>
      <h2>{m.plan}</h2>
      <ol>
        {m.stages.map((stage, i) => (
          <li key={stage}>
            <span>0{i + 1}</span>
            <h3>{stage}</h3>
            <p>{m.tests[i]}</p>
          </li>
        ))}
      </ol>
      <p className="tv-kicker">{m.team}</p>
      <div className="tv-timeline">
        <div>
          {stages.map((_, i) => (
            <span key={i}>0{i + 1}</span>
          ))}
        </div>
        {stages.map(([a, b], i) => (
          <div key={i}>
            <p style={{ gridColumn: a + ' / ' + (b + 1) }}>
              <strong>{m.roles[i]}</strong> {m.work[i]}
              <span className="sr-only">
                {m.stageRange} {a}–{b}
              </span>
            </p>
            <i style={{ gridColumn: a + ' / ' + (b + 1) }} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Examples() {
  const { locale, href } = useSite();
  const copy = options[locale];
  return (
    <section className="tv-band ai-evidence" id="clients">
      <h2>{copy.evidence}</h2>
      {copy.observations.map(([title, text], i) => (
        <a key={title} href={href(i ? '/blog/api-cost-calculator' : '/monitor')}>
          <strong>{i ? 'US$63.36' : '49 / 50'}</strong>
          <div><h3>{title}</h3><p>{text}</p></div>
          <ArrowUpRight aria-hidden />
        </a>
      ))}
    </section>
  );
}
