import { useRef, useState } from 'react';
import { PanelsTopLeft, Zap } from 'lucide-react';
import { useSite } from '../../i18n';
import Inquiry, { type Field } from './Inquiry';
import { partnerCopy } from './partnerCopy';
import { HeroCopy, Metrics, Reveal, SectionTitle, type Pair } from './shared';
import WaterGrid from './WaterGrid';

const kinds = ['developer', 'creator'] as const;
type Kind = typeof kinds[number];
const sizes = ['< 5K', '5K – 10K', '10K – 50K', '50K – 100K', '100K – 500K', '500K+'];

function Application({ kind: initial }: { kind: Kind }) {
  const { locale, href } = useSite();
  const formRef = useRef<HTMLFormElement>(null);
  const [kind, setKind] = useState(initial);
  const [drafts, setDrafts] = useState<Partial<Record<Kind, FormData>>>({});
  // Keep each draft only for this visit. Contact details never enter the URL or browser storage.
  function switchKind(next: Kind) {
    if (kind === next || !formRef.current) return;
    const url = new URL(location.href);
    url.searchParams.set('apply', next);
    history.replaceState(history.state, '', url);
    setDrafts({ ...drafts, [kind]: new FormData(formRef.current) });
    setKind(next);
  }
  const { form, programs, apply } = partnerCopy[locale];
  const creator = kind === 'creator';
  const index = creator ? 1 : 0;
  const program = programs[index];
  const fields: Field[] = [
    { name: 'contact', type: 'contact', label: form.contact[0], hint: form.contact[1] },
    { name: 'request', type: 'radio', label: form.request, options: program.requests },
    { name: 'links', type: 'textarea', label: form.links[index], hint: form.linksHint },
  ];
  if (!creator) fields.push({ name: 'project', type: 'radio', label: form.category, options: form.categories });
  fields.push({ name: 'size', type: 'checkbox', label: form.size[index], options: sizes });
  if (creator) fields.push({ name: 'language', type: 'radio', label: form.language, options: form.languages, optional: true });
  fields.push(
    { name: 'quote', type: 'textarea', label: form.quote[0], hint: form.quote[1] },
    { name: 'details', type: 'textarea', label: form.extra, optional: true },
  );
  return (
    <Inquiry key={kind} formRef={formRef} draft={drafts[kind]} back={[form.back, href('/partner')]}
      title={apply} intro={program.description} subject={program.title} fields={fields}>
      <nav className="inq-tabs" aria-label={form.request}>
        {kinds.map((key, i) => (
          <button type="button" key={key} aria-pressed={kind === key} onClick={() => switchKind(key)}>
            {programs[i].title}
          </button>
        ))}
      </nav>
    </Inquiry>
  );
}

function Documentation() {
  return (
    <div className="part-document" aria-hidden>
      <div /><div /><div />
      <span>&lt;/&gt;　README</span><span>✦　Tauva</span>
    </div>
  );
}

function Integration({ text }: { text: Pair }) {
  return (
    <div className="part-flow">
      <span><PanelsTopLeft size={18} aria-hidden />{text[0]}</span>
      <i /><span><b>TAUVA</b></span><i />
      <span><Zap size={18} aria-hidden />{text[1]}</span>
    </div>
  );
}

export default function Partner() {
  const { locale, href } = useSite();
  const copy = partnerCopy[locale];
  const [title, accent, description] = copy.hero;
  const apply = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('apply');
  const applicationUrl = (index = 0) => href('/partner?apply=' + kinds[index]);
  if (apply === 'developer' || apply === 'creator') return <Application kind={apply} />;

  return (
    <div className="biz partner">
      <section className="biz-hero">
        <WaterGrid />
        <HeroCopy title={<>{title}<br /><span className="biz-gradient">{accent}</span></>}
          description={description} primary={[copy.apply, applicationUrl()]} secondary={[copy.explore, '#partner-programs']} />
      </section>
      <section className="biz-width part-audience">
        <Reveal>
          <SectionTitle copy={copy.audience} />
          <ul>{copy.groups.map(([name, body]) => <li key={name}>{name}<span>{body}</span></li>)}</ul>
        </Reveal>
      </section>
      <Metrics title={copy.impact} items={copy.metrics} />
      <section id="partner-programs" className="biz-width">
        <Reveal>
          <SectionTitle copy={copy.routes} />
          <div className="part-programs">
            {copy.programs.map((program, index) => (
              <article key={program.title}>
                <small>{program.audience}</small>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <div>{program.highlight[0]}<span>{program.highlight[1]}</span></div>
                <ul>{program.benefits.map(item => <li key={item}>{item}</li>)}</ul>
                <a className="biz-btn" href={applicationUrl(index)}>{copy.applyNow}</a>
              </article>
            ))}
          </div>
        </Reveal>
      </section>
      <section className="biz-width">
        <Reveal>
          <SectionTitle copy={copy.methods} />
          <div className="part-methods">
            {copy.channels.map(([name, body], i) => (
              <article key={name}>
                <h3>{name}</h3>
                <p>{body}</p>
                {i === 0 && <Documentation />}
                {i === 1 && <Integration text={copy.integration} />}
                {i > 1 && <ul>{(i === 2 ? copy.formats : copy.topics).map(item => <li key={item}>{item}</li>)}</ul>}
              </article>
            ))}
          </div>
        </Reveal>
      </section>
      <section className="biz-width part-process">
        <Reveal>
          <SectionTitle copy={copy.process} />
          <ol>
            {copy.steps.map(([name, body], i) => (
              <li key={name}>
                <span className="biz-gradient" aria-hidden>0{i + 1}</span>
                <h3>{name}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <a href={applicationUrl()} className="biz-btn">{copy.submit}</a>
        </Reveal>
      </section>
    </div>
  );
}
