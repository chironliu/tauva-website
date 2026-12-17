import { useEffect, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { contactEmail, useSite } from '../../i18n';
import { enterpriseCopy } from './enterpriseCopy';
import { HeroCopy, Reveal, SectionTitle, type Pair } from './shared';
import Inquiry from './Inquiry';

const artwork = ['concurrency', 'security', 'billing', 'management'];

function Process({ steps }: { steps: Pair[] }) {
  return (
    <div className="ent-process">
      <div className="ent-art" aria-hidden>
        <svg viewBox="0 0 400 400" preserveAspectRatio="none" fill="none">
          <path d="M0 90H62Q76 90 76 104V186Q76 200 90 200H310Q324 200 324 186V104Q324 90 338 90H400
            M0 310H62Q76 310 76 296V214Q76 200 90 200M310 200Q324 200 324 214V296Q324 310 338 310H400" />
        </svg>
        <div><img width="92" height="77" src="/sites/business/cooperation-center.webp" alt="" loading="lazy" /></div>
      </div>
      <ol>
        {steps.map(([title, details], index) => (
          <li key={title}>
            <h3><span className="biz-gradient">{index + 1}.</span>{title}</h3>
            <p>{details}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Enterprise() {
  const { locale, href, t } = useSite();
  const [playFilm, setPlayFilm] = useState(false);
  useEffect(() => {
    const media = matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
    const update = () => setPlayFilm(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  const copy = enterpriseCopy[locale];
  const { example } = copy;
  const [back, subject, intro, company, email, needs] = copy.inquiry;
  const [accent, title, description] = copy.hero;
  const form = href('/enterprise?inquiry=1');

  if (typeof location !== 'undefined' && new URLSearchParams(location.search).get('inquiry') === '1') {
    return (
      <Inquiry back={[back, href('/enterprise')]} title={copy.consult} subject={subject} intro={intro}
        fields={[
          { name: 'company', label: company, type: 'text' },
          { name: 'email', label: email, type: 'email' },
          { name: 'needs', label: needs, type: 'textarea', hint: example.hint },
        ]} />
    );
  }
  return (
    <div className="biz enterprise">
      <section className="biz-hero">
        {playFilm && (
          <video src="/sites/business/enterprise.mp4" poster="/sites/business/hero-motion-poster.jpg"
            autoPlay muted loop playsInline disablePictureInPicture tabIndex={-1} aria-hidden />
        )}
        <HeroCopy title={<><span>{accent}</span><br />{title}</>} description={description}
          primary={[copy.consult, form]} secondary={[t('history'), href('/monitor')]} />
      </section>
      <section className="biz-width">
        <Reveal>
          <SectionTitle copy={copy.process} />
          <Process steps={copy.steps} />
        </Reveal>
      </section>
      <section className="biz-impact ent-example" id="usage-example">
        <div className="biz-width">
          <div>
            <h2>{example.title}</h2>
            <p>{example.context}</p>
            <p>{example.note}</p>
          </div>
          <table>
            <thead><tr>{example.columns.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody>{example.rows.map(([metric, formula, value]) => (
              <tr key={metric}><th scope="row">{metric}</th><td>{formula}</td><td>{value}</td></tr>
            ))}</tbody>
          </table>
          <div className="ent-resources">
            {['/blog/api-cost-calculator', '/blog/api-rate-limits', '/blog/api-procurement-checklist#template', '/blog/api-invoice-reconciliation'].map((path, i) => (
              <a href={href(path)} key={path}>{example.links[i]} <ArrowUpRight size={16} aria-hidden /></a>
            ))}
          </div>
        </div>
      </section>
      <section className="biz-width">
        <Reveal>
          <SectionTitle copy={copy.offer} />
          <div className="ent-features">
            {copy.features.map(([name, body], i) => (
              <article key={name}>
                <h3>{name}</h3>
                <p>{body}</p>
                <img loading="lazy" src={`/sites/business/capability-${artwork[i]}.png`} width="472" height={i === 3 ? 428 : 424} alt="" />
              </article>
            ))}
          </div>
        </Reveal>
      </section>
      <section className="biz-width" id="faq">
        <Reveal className="ent-faq">
          <SectionTitle copy={copy.faq} />
          {copy.answers.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<Plus size={18} aria-hidden /></summary>
              <p>{answer}</p>
            </details>
          ))}
          <div className="ai-guides">
            <a href={href('/#how-it-works')}>{t('ai')}<ArrowUpRight /></a>
            <a href={href('/blog/hong-kong-pdpo-ai')}>{t('title.blog/hong-kong-pdpo-ai')}<ArrowUpRight /></a>
          </div>
          <a className="biz-btn" href={form}>{copy.consult}</a>
          <p className="ent-note">{intro} <a href={'mailto:' + contactEmail}>{contactEmail}</a></p>
        </Reveal>
      </section>
    </div>
  );
}
