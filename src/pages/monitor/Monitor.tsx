import { useEffect, useRef, useState } from 'react';
import { CheckCheck, Clock3, Gauge, SquareCheck } from 'lucide-react';
import { useSite } from '../../i18n';
import { catalog } from './messages';
import snapshot from './snapshot.json';
import './monitor.css';

const clock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Hong_Kong', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const runs = snapshot.map(run => ({ ...run, stamp: clock.format(new Date(run.time)) }));
type Run = typeof runs[number];
type Messages = typeof catalog.en;
type Filter = 'all' | 'works' | 'unsuccessful';
const latest = runs[0];
const recent = runs.slice(0, 50);
const completed = recent.filter(run => run.status === 'pass').length;
const verdicts = ['pass', 'error', 'fail'] as const;
const dimensions = ['ms', 'tokens', 'tps'] as const;
const maxima = dimensions.map(metric => Math.max(...runs.map(run => run[metric])));

function Timeline({ messages, jump }: { messages: Messages; jump: (run: Run) => void }) {
  const bar = useRef<HTMLDivElement>(null);
  const [capacity, setCapacity] = useState(37);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setCapacity(Math.max(1, Math.floor((entry.contentRect.width + 4) / 17)));
    });
    observer.observe(bar.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <div className="tm-timeline" ref={bar} role="group" aria-label={messages.timeline}>
        {recent.slice(0, capacity).reverse().map(run => {
          const label = run.stamp + ' HKT · ' + (run.status === 'pass' ? messages.pass : messages.fail);
          return <button key={run.time} title={label} aria-label={label} data-state={run.status} onClick={() => jump(run)} />;
        })}
      </div>
      <div className="tm-legend">
        {verdicts.map(key => <span key={key}><i data-state={key} />{messages[key]}</span>)}
      </div>
    </>
  );
}

function SourceDialog({ run, messages, dismiss }: { run: Run; messages: Messages; dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [source, setSource] = useState('');
  const [failed, setFailed] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'copy' | 'copied' | 'copyFailed'>('copy');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const controller = new AbortController();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current!.showModal();
    // The original HTML is stored as an escaped JSON string and only shown as text.
    fetch('/sites/monitor/' + run.file + '.json', { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw Error('Missing sample');
        const value: unknown = await response.json();
        if (typeof value !== 'string' || !value || value.length > 100_000) throw Error('Invalid sample');
        setSource(value);
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => {
      controller.abort();
      document.body.style.overflow = overflow;
      window.clearTimeout(timer.current);
    };
  }, [run]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(source);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('copyFailed');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopyStatus('copy'), 1800);
  };

  return (
    <dialog ref={dialog} className="tm-dialog" aria-labelledby="tm-code-title" onClose={dismiss}>
      <div>
        <h3 id="tm-code-title">{run.stamp.slice(5)} · {messages.source}</h3>
        <button type="button" disabled={!source} onClick={copy} aria-live="polite">{messages[copyStatus]}</button>
        <button type="button" onClick={() => dialog.current?.close()}>{messages.close}</button>
      </div>
      <pre tabIndex={0}>{failed ? messages.unavailable : source || messages.loading}</pre>
    </dialog>
  );
}

function RunCard({ run, messages, inspect, numbers }: {
  run: Run; messages: Messages; inspect: (run: Run) => void; numbers: Intl.NumberFormat;
}) {
  const values = [(run.ms / 1000).toFixed(1) + messages.seconds, numbers.format(run.tokens) + ' tok', run.tps + ' TPS'];
  const pass = run.status === 'pass';
  return (
    <article id={'run-' + run.time} className="tm-art" tabIndex={-1}>
      <div className="tm-preview">
        <span data-state={run.status}>{pass ? messages.pass : messages.fail}</span>
        {run.file ? (
          <>
            <picture>
              <source media="(prefers-reduced-motion: reduce)" srcSet={'/sites/monitor/' + run.file + '.svg#still'} />
              <img loading="lazy" width="800" height="500" src={'/sites/monitor/' + run.file + '.svg'} alt={messages.pelican} />
            </picture>
            <button className="tm-code" onClick={() => inspect(run)}>{messages.code}</button>
          </>
        ) : (
          <div className="tm-chart">
            <strong>{pass ? messages.metrics : messages.invalid}</strong>
            {dimensions.map((name, i) => (
              <div key={name}><span>{values[i]}</span><div><i style={{ width: (100 * run[name] / maxima[i]) + '%' }} /></div></div>
            ))}
          </div>
        )}
      </div>
      <div className="tm-meta">
        <time dateTime={run.time}>{run.stamp.slice(5)}</time>
        <span>{values.join(' · ')}</span>
      </div>
    </article>
  );
}

function Methodology({ messages: m }: { messages: Messages }) {
  const settings = [
    [m.model, 'gpt-6.2-astra'], [m.reasoning, m.high], [m.mode, m.streaming],
    [m.collection, runs.length + ' ' + m.runs],
  ];
  return (
    <aside>
      <section className="tm-panel">
        <h2>{m.config}</h2>
        <dl>
          {settings.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>
      <section className="tm-panel">
        <h2>{m.notes}</h2>
        <dl className="tm-notes">
          {(['task', 'checks', 'data', 'pass', 'fail', 'error'] as const).map(key => (
            <div key={key}><dt data-state={key}>{m[key]}</dt><dd>{m[`${key}Note`]}</dd></div>
          ))}
        </dl>
        <p>{m.caveat}</p>
      </section>
    </aside>
  );
}

export default function Monitor() {
  const { locale } = useSite();
  const m = catalog[locale];
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, inspect] = useState<Run | null>(null);
  const numbers = new Intl.NumberFormat(locale);
  const passed = latest.status === 'pass';
  const verdict = passed ? m.pass : m.fail;
  const stats = [
    { label: m.latest, icon: SquareCheck, value: verdict, hint: passed ? m.complete : m.invalid },
    { label: m.rate, icon: CheckCheck, value: Math.round(100 * completed / recent.length) + '%', hint: completed + ' / ' + recent.length + ' ' + m.passed },
    { label: m.latency, icon: Clock3, value: (latest.ms / 1000).toFixed(1) + m.seconds, hint: m.duration },
    { label: m.speed, icon: Gauge, value: latest.tps + ' TPS', hint: numbers.format(latest.tokens) + ' tokens' },
  ];
  const visible = runs.filter(run => filter === 'all' || (filter === 'works' ? run.file : run.status !== 'pass'));

  function jump(run: Run) {
    setFilter('all');
    requestAnimationFrame(() => {
      const card = document.getElementById('run-' + run.time);
      card?.focus({ preventScroll: true });
      card?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
  }

  return (
    <div className="tm-monitor">
      <div className="tm-wrap">
        <section className="tm-banner">
          <div>
            <h1>Tauva <em>{m.title}</em></h1>
            <p>{m.subtitle}</p>
            <Timeline messages={m} jump={jump} />
          </div>
          <div className="tm-summary">
            <strong data-state={latest.status}>{verdict}</strong>
            <div>{m.snapshot}<time dateTime={latest.time}>{latest.stamp} HKT</time></div>
          </div>
        </section>
        <div className="tm-stats" data-state={latest.status}>
          {stats.map(({ label, icon: Icon, value, hint }) => (
            <div className="tm-panel" key={label}>
              <h2><Icon size={22} aria-hidden />{label}</h2>
              <strong>{value}</strong>
              <p>{hint}</p>
            </div>
          ))}
        </div>
        <div className="tm-cols">
          <section className="tm-panel">
            <div className="tm-history">
              <div><h2>{m.history}</h2><p>{m.guide}</p></div>
              <div role="group" aria-label={m.history}>
                {(['all', 'works', 'unsuccessful'] as const).map(key => (
                  <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{m[key]}</button>
                ))}
              </div>
            </div>
            <div className="tm-gallery">
              {visible.map(run => <RunCard run={run} key={run.time} messages={m} inspect={inspect} numbers={numbers} />)}
            </div>
          </section>
          <Methodology messages={m} />
        </div>
      </div>
      {selected && <SourceDialog run={selected} messages={m} dismiss={() => inspect(null)} />}
    </div>
  );
}
