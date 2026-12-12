import { useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useSite } from '../../i18n';
import { enterpriseCopy } from './enterpriseCopy';
import { HeroCopy, Metrics, Reveal, SectionTitle, type Pair } from './shared';
import Inquiry from './Inquiry';
import './enterprise.css';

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
  const { locale, href } = useSite();
  const reduced = useReducedMotion();
  const copy = enterpriseCopy[locale];
  const [back, subject, intro, company, email, needs] = copy.inquiry;
  const [accent, title, description] = copy.hero;
  const form = href('/enterprise?inquiry=1');

  if (new URLSearchParams(location.search).get('inquiry') === '1') {
    return (
      <Inquiry back={[back, href('/enterprise')]} title={copy.consult} subject={subject} intro={intro}
        fields={[
          { name: 'company', label: company, type: 'text' },
          { name: 'email', label: email, type: 'email' },
          { name: 'needs', label: needs, type: 'textarea' },
        ]} />
    );
  }
  return (
    <div className="biz enterprise">
      <section className="biz-hero">
        {!reduced && (
          <video src="/sites/business/enterprise.mp4" poster="/sites/business/hero-motion-poster.jpg"
            autoPlay muted loop playsInline disablePictureInPicture tabIndex={-1} aria-hidden />
        )}
        <HeroCopy title={<><span>{accent}</span><br />{title}</>} description={description}
          primary={[copy.consult, form]} secondary={[copy.models, href('/monitor')]} />
      </section>
      <section className="biz-width">
        <Reveal>
          <SectionTitle copy={copy.process} />
          <Process steps={copy.steps} />
        </Reveal>
      </section>
      <Metrics title={copy.impact} items={copy.metrics} />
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
      <section className="biz-width">
        <Reveal className="ent-faq">
          <SectionTitle copy={copy.faq} />
          {copy.answers.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<Plus size={18} aria-hidden /></summary>
              <p>{answer}</p>
            </details>
          ))}
          <a className="biz-btn" href={form}>{copy.consult}</a>
        </Reveal>
      </section>
    </div>
  );
}
