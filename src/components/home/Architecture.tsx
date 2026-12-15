import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Boxes,
  Cable,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Network,
  Server,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { useSite } from '../../i18n';
import { useHome } from './messages';
import { PresenceMap } from './PresenceMap';
import { branchLocations } from '../../i18n/locations';

function Flow({ d, index }: { d: string; index: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1" />
      <circle r="2.7" fill="#c2ebaa">
        <animateMotion path={d} dur="2.6s" repeatCount="indefinite" begin={-index * 0.45 + 's'} />
      </circle>
    </g>
  );
}

export function Architecture() {
  const { t, locale, href } = useSite();
  const m = useHome();
  const [active, change] = useState(0);
  const layers = [
    {
      name: 'Tauva Works',
      inputs: ['Tauva SDK', 'Tauva App', 'Tauva KaaS'],
      outputs: ['Tauva Flow', 'Tauva Agent / Tools'],
      icons: [Code2, Smartphone, BookOpen, Network, Boxes],
    },
    { name: 'Tauva Lab', inputs: [m.requests], outputs: [m.models], icons: [Cable, Server] },
    { name: 'Tauva Hub', inputs: [m.clouds], outputs: [m.dc], icons: [Cloud, Database] },
  ];
  return (
    <>
      <section className="tv-presence" id="approach">
        <div className="tv-location">
          <PresenceMap />
          <strong>{t('hq')}</strong>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Nathan+Road%2C+Tsim+Sha+Tsui%2C+Kowloon%2C+Hong+Kong"
            target="_blank"
            rel="noreferrer"
          >
            {t('address')} <ArrowUpRight size={15} aria-hidden />
          </a>
          <strong>{m.branches}</strong>
          <a href={href('/about')}>{branchLocations(locale)} <ArrowUpRight size={15} aria-hidden /></a>
        </div>
        <div className="tv-office">
          <div>
            <p className="tv-kicker">{m.where}</p>
            <a href="#contact" className="tv-link">
              {t('contact')}
              <ArrowUpRight />
            </a>
          </div>
          <h2>{m.reach}</h2>
          <p>{m.about}</p>
          <p className="tv-kicker">{m.layers}</p>
          <div
            role="tablist"
            aria-label={m.layers}
            onKeyDown={(e) => {
              const next = ['ArrowRight', 'ArrowLeft', 'End', 'Home'].indexOf(e.key);
              if (next < 0) return;
              e.preventDefault();
              const selected = [(active + 1) % 3, (active + 2) % 3, 2, 0][next];
              change(selected);
              document.getElementById('tier-' + selected)?.focus();
            }}
          >
            {m.tiers.map((label, i) => (
              <button
                id={'tier-' + i}
                role="tab"
                aria-controls="tech-info"
                key={label}
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                onClick={() => change(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div role="tabpanel" id="tech-info" aria-labelledby={'tier-' + active}>
            {m.explain[active]}
          </div>
        </div>
      </section>
      <section className="tv-stack tv-circuit" id="architecture">
        <div className="tv-figure-meta">
          <span>◈ Tauva</span>
          {m.diagram}
        </div>
        <h2>{m.diagramTitle}</h2>
        {layers.map(({ name, inputs, outputs, icons }, i) => {
          const side = (list: string[], after: boolean) => (
            <div className="tv-ends">
              {list.map((label, n) => {
                const Icon = icons[n + (after ? inputs.length : 0)];
                return (
                  <div key={label} className="tv-end">
                    <span>{label}</span>
                    <i>
                      <Icon size={20} />
                    </i>
                  </div>
                );
              })}
            </div>
          );
          return (
            <button key={name} className="tv-tier" aria-pressed={active === i} onClick={() => change(i)}>
              <svg className="tv-wires" viewBox="0 0 800 168" preserveAspectRatio="none" aria-hidden="true">
                {inputs.map((key, n) => (
                  <Flow
                    key={key}
                    index={n}
                    d={
                      'M110 ' +
                      (84 + 56 * (n - (inputs.length - 1) / 2)) +
                      ' C202 ' +
                      (84 + 56 * (n - (inputs.length - 1) / 2)) +
                      ' 178 84 278 84'
                    }
                  />
                ))}
                {outputs.map((key, n) => (
                  <Flow
                    key={key}
                    index={n + 2}
                    d={
                      'M522 84 C622 84 598 ' +
                      (84 + 56 * (n - (outputs.length - 1) / 2)) +
                      ' 690 ' +
                      (84 + 56 * (n - (outputs.length - 1) / 2))
                    }
                  />
                ))}
              </svg>
              {side(inputs, false)}
              <span className="tv-core">
                <strong>{m.tiers[i]}</strong>
                {name}
              </span>
              {side(outputs, true)}
              <span className="tv-caption-line">{m.captions[i]}</span>
            </button>
          );
        })}
        <div className="tv-legend">
          <span>◇　{m.hover}</span>
          <span>─ ● ─　{m.signals}</span>
        </div>
        <IntegrationDetails />
      </section>
    </>
  );
}

function IntegrationDetails() {
  const { href, t } = useSite();
  const m = useHome();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // Keep published #api links working without loading the diagram on a normal visit.
    function followLink() {
      if (location.hash === '#api') setOpen(true);
    }
    followLink();
    window.addEventListener('hashchange', followLink);
    return () => window.removeEventListener('hashchange', followLink);
  }, []);
  return (
    <details id="api" className="tv-integration" open={open} onToggle={event => setOpen(event.currentTarget.open)}>
      <summary>{m.integration}<ChevronDown size={18} aria-hidden /></summary>
      {open && <ApiDiagram />}
      <div>
        <a href={href('/monitor')}>{t('monitor')}</a>
        <a href={href('/finance#terminal')}>{t('terminal')}</a>
        <a href={href('/enterprise')}>{t('enterprise')}</a>
        <a href="#contact">{t('contact')}</a>
      </div>
    </details>
  );
}

function ApiDiagram() {
  const m = useHome();
  const [focus, setFocus] = useState<number | null>(null);
  function part(i: number, children: React.ReactNode) {
    return (
      <button
        className={'tv-node tv-node-' + i}
        aria-pressed={i === focus}
        aria-label={m.apiParts[i]}
        onFocus={() => setFocus(i)}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setFocus(i);
        }}
        onClick={() => setFocus(i)}
        onBlur={() => setFocus(null)}
      >
        {children}
      </button>
    );
  }
  return (
    <figure className="tv-circuit tv-api-diagram" aria-label="Tauva API" onMouseLeave={() => setFocus(null)}>
      <div className="tv-figure-meta">
        <span>Fig. 01</span>Tauva API
      </div>
      <div className="tv-nodes" data-active={focus !== null}>
        <svg viewBox="0 0 900 430" className="tv-wires" preserveAspectRatio="none" aria-hidden="true">
          {[80, 126, 172, 218, 264, 380].map((y, n) => (
            <Flow key={n} index={n} d={'M180 ' + y + ' C342 ' + y + ' 288 172 400 172'} />
          ))}
          {[80, 134, 188, 242].map((y, n) => (
            <Flow key={n} index={n + 1} d={'M500 172 C623 172 558 ' + y + ' 720 ' + y} />
          ))}
          <Flow d="M434 201 V349" index={1} />
          <Flow d="M466 349 V201" index={3} />
        </svg>
        {part(
          0,
          <>
            <strong>{m.apiParts[0]}</strong>
            {['Claude Code', 'Cursor', 'OpenCode', 'Pi', 'Oh My Pi'].map((tool, i) => {
              const Icon = [Terminal, ArrowUpRight, Code2, Layers, Check][i];
              return (
                <span key={tool}>
                  {tool}
                  <i>
                    <Icon size={16} />
                  </i>
                </span>
              );
            })}
          </>,
        )}
        {part(
          1,
          <>
            <strong>{m.apiParts[1]}</strong>
            <span>
              {m.app}
              <i>
                <Code2 size={18} />
              </i>
            </span>
            <small>Python · TypeScript · cURL</small>
          </>,
        )}
        {part(
          2,
          <>
            <b>Tauva API</b>
            <small>{m.apiNotes[2]}</small>
            <i>
              <Cpu size={54} />
            </i>
          </>,
        )}
        {part(
          3,
          <>
            <strong>{m.apiParts[3]}</strong>
            {['OpenAI', 'Anthropic', 'Google', 'DeepSeek'].map((name, i) => (
              <span key={name}>
                <i>
                  <img
                    loading="lazy"
                    alt=""
                    src={
                      '/sites/home/brands/' +
                      ['openai.png', 'anthropic.svg', 'google-color.svg', 'deepseek.png'][i]
                    }
                  />
                </i>
                {name}
              </span>
            ))}
          </>,
        )}
        {part(
          4,
          <>
            <i>
              <Server size={34} />
            </i>
            <span>
              <b>{m.apiParts[4]}</b>
              {m.account.map((k) => (
                <small key={k}>{k}</small>
              ))}
            </span>
          </>,
        )}
      </div>
      <figcaption>
        <span>{m.apiHint}</span>
        <span>{focus === null ? '' : m.apiNotes[focus]}</span>
      </figcaption>
    </figure>
  );
}
