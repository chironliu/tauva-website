import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../../i18n';
import { navMessages, relatedServices } from '../../i18n/navigation';
import { useHome } from './messages';
import { Details } from './Industries';

const assistants = ['Gemini Enterprise', 'Microsoft 365 Copilot'];

export function Assistants() {
  const { locale, href, t } = useSite();
  const m = useHome();
  const [tool, open] = useState<number | null>(null);
  return (
    <section id="assistants" className="tv-band tv-assistants">
      <p className="tv-kicker">{t('assistants')}</p>
      <h2>{m.readyTitle}</h2>
      <div className="tv-tools">
        {assistants.map((title, i) => (
          <button key={title} onClick={() => open(i)}>
            <img
              src={'/sites/home/brands/' + (i ? 'copilot-color' : 'gemini-enterprise') + '.svg'}
              alt=""
              width="64"
              height="64"
              loading="lazy"
            />
            <ArrowUpRight size={20} />
            <small>{m.suites[i]}</small>
            <strong>{title}</strong>
            <span>{m.tools[i]}</span>
          </button>
        ))}
      </div>
      <a className="tv-text-link" href="#how-it-works">
        {navMessages[locale].project}
        <ArrowUpRight />
      </a>
      <div className="tv-more-services">
        <h3>{navMessages[locale].related}</h3>
        {relatedServices(locale).map(service => (
          <a key={service.path} href={href(service.path)}>
            <strong>{service.title}</strong>
            <ArrowUpRight size={20} aria-hidden />
            <span>{service.description}</span>
          </a>
        ))}
      </div>
      {tool !== null && (
        <Details title={assistants[tool]} body={m.toolDetail[tool]} dismiss={() => open(null)} />
      )}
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

const logos: [string, string, number][] = [
  ['huawei', 'Huawei', 66],
  ['bytedance', 'ByteDance', 38],
  ['tencent', 'Tencent', 40],
  ['alibaba-cloud', 'Alibaba Cloud', 34],
  ['google-color', 'Google', 46],
  ['anker', 'Anker', 44],
  ['microsoft-color', 'Microsoft', 41],
  ['netease-games', 'NetEase Games', 57],
  ['xtx', 'XTX', 60],
  ['aws-color', 'AWS', 84],
  ['insilico-medicine', 'Insilico Medicine', 54],
  ['meta-color', 'Meta', 64],
  ['telkom-indonesia', 'Telkom Indonesia', 63],
  ['jt-express', 'J&T Express', 42],
  ['gac', 'GAC', 65],
  ['cr-land', 'CR Land', 52],
  ['xbiome', 'XBiome', 63],
  ['chervon', 'CHERVON', 42],
  ['energy-monster', 'Energy Monster', 48],
  ['country-garden', 'Country Garden', 63],
  ['black-unique', 'Black Unique', 31],
  ['yellow-symbol', 'Yellow Symbol', 64],
  ['orange-symbol', 'Orange Symbol', 64],
  ['pink-symbol', 'Pink Symbol', 65],
];

export function Partners() {
  const m = useHome();
  return (
    <section className="tv-band tv-partners" id="clients">
      <p className="tv-kicker">{m.ecosystem}</p>
      <h2>{m.trust}</h2>
      <ul>
        {logos.map(([file, name, h]) => {
          const brand = file.endsWith('-color');
          return (
            <li key={file}>
              <img
                src={'/sites/home/' + (brand ? 'brands/' + file + '.svg' : 'logos/' + file + '.png')}
                alt={name}
                loading="lazy"
                decoding="async"
                style={{ height: h }}
              />
              {brand && file !== 'aws-color' && <span>{name}</span>}
            </li>
          );
        })}
      </ul>
      <small>{m.note}</small>
    </section>
  );
}
