import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { contactEmail, useSite } from '../../i18n';
import { animate, useInView, useReducedMotion } from 'motion/react';

export type Pair = [string, string];
export type Heading = [string, string, string];
export type Metric = [number, string];

export function SectionTitle({ copy: [text, accent, body] }: { copy: Heading }) {
  return (
    <div className="biz-heading">
      <h2>{text}<span className="biz-gradient">{accent}</span></h2>
      <p>{body}</p>
    </div>
  );
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: '0px 0px -8% 0px', amount: 0.12 });
  return <div ref={ref} className={`biz-reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>;
}

export function HeroCopy({ title, description, primary, secondary }: {
  title: ReactNode;
  description: string;
  primary: Pair;
  secondary: Pair;
}) {
  const { t } = useSite();
  return (
    <div className="biz-copy">
      <h1>{title}</h1>
      <p>{description}</p>
      <div className="biz-actions">
        <a className="biz-btn mail-fallback" href={'mailto:' + contactEmail}>{t('contact')}</a>
        <a className="biz-btn" href={primary[1]}>{primary[0]}</a>
        <a className="biz-btn biz-outline" href={secondary[1]}>
          <span>{secondary[0]}</span><ArrowRight size={18} aria-hidden />
        </a>
      </div>
    </div>
  );
}

function NumberTile({ item: [value, label] }: { item: Metric }) {
  const number = useRef<HTMLSpanElement>(null);
  const shown = useInView(number, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !shown) return;
    const animation = animate(0, value, {
      duration: 0.85, ease: 'easeOut',
      onUpdate(v) {
        if (number.current) number.current.textContent = String(Math.round(v)).padStart(2, '0');
      },
    });
    return () => animation.stop();
  }, [reduced, shown, value]);

  return <div><dt>{label}</dt><dd><span ref={number}>{String(value).padStart(2, '0')}</span></dd></div>;
}

export function Metrics({ title, items }: { title: Heading; items: Metric[] }) {
  return (
    <section className="biz-impact">
      <Reveal className="biz-width">
        <SectionTitle copy={title} />
        <dl>{items.map(item => <NumberTile key={item[1]} item={item} />)}</dl>
      </Reveal>
    </section>
  );
}
