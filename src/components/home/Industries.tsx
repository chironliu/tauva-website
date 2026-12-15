import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useSite } from '../../i18n';
import { navMessages, sectorIndex, sectors } from '../../i18n/navigation';
import { useHome } from './messages';

const image = (i: number, small = true) => '/sites/home/sectors/' + sectors[i] + (small ? '-sm' : '') + '.webp';

export function Details({
  title,
  body,
  photo,
  dismiss,
}: {
  title: string;
  body: string;
  photo?: string;
  dismiss: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { t } = useSite();
  useEffect(() => {
    dialog.current!.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="detail-title"
      onClose={dismiss}
      className="tv-detail"
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
    >
      <article>
        <button className="tv-x" aria-label={t('close')} onClick={() => dialog.current?.close()}>
          <X size={20} />
        </button>
        {photo && <img src={photo} alt="" />}
        <div>
          <h3 id="detail-title">{title}</h3>
          <p>{body}</p>
          <a href="#contact" onClick={dismiss} className="tv-link">
            {t('contact')}
            <ArrowUpRight />
          </a>
        </div>
      </article>
    </dialog>
  );
}

export default function Industries() {
  const { locale } = useSite();
  const m = useHome();
  const section = useRef<HTMLElement>(null);
  const [step, move] = useState(0);
  const [hover, highlight] = useState<number | null>(null);
  const [paused, pause] = useState(false);
  const [visible, show] = useState(false);
  const [chosen, choose] = useState<number | null>(null);
  const compactQuery = '(max-width:760px), (prefers-reduced-motion:reduce)';
  const [compact, setCompact] = useState(true);
  const index = hover ?? step % sectors.length;
  useEffect(() => {
    function followCaseLink() {
      const selected = sectorIndex(location.hash);
      choose(selected < 0 ? null : selected);
      if (selected >= 0) {
        section.current?.scrollIntoView({ behavior: 'instant' });
        move(selected);
      }
    }
    followCaseLink();
    window.addEventListener('hashchange', followCaseLink);
    return () => window.removeEventListener('hashchange', followCaseLink);
  }, []);
  useLayoutEffect(() => {
    const observer = new IntersectionObserver(([entry]) => show(entry.isIntersecting));
    observer.observe(section.current!);
    const media = matchMedia(compactQuery);
    const update = () => setCompact(media.matches);
    media.addEventListener('change', update);
    update();
    return () => {
      observer.disconnect();
      media.removeEventListener('change', update);
    };
  }, []);
  useEffect(() => {
    if (compact || !visible || hover !== null || chosen !== null || paused) return;
    const id = setInterval(() => move((s) => s + 1), 3200);
    return () => clearInterval(id);
  }, [compact, visible, hover, chosen, paused]);
  return (
    <section id="industries" className="tv-band tv-industries" ref={section} data-compact={compact}>
      <div className="tv-orbit">
        <div className="tv-orbit-head">
          {compact ? (
            <h2>{navMessages[locale].industryTitle}</h2>
          ) : (
            <>
              <h2>
                {m.industry}
                <br />
                <span>{m.sectors[index]}</span>
              </h2>
              <p>{m.cases[index]}</p>
              <button className="tv-link" onClick={() => choose(index)}>
                {m.explore}
                <ArrowUpRight />
              </button>
            </>
          )}
        </div>
        <ul aria-label={m.industry}>
          {Array.from({ length: compact ? 8 : 16 }, (_, i) => {
            const item = i % 8;
            const theta = ((i - step) * Math.PI) / 8 - 2.68;
            const distance = Math.abs(Math.atan2(Math.sin(theta + 2.68), Math.cos(theta + 2.68)));
            const size = distance < 0.1 ? 14 : 7.2 - 2.1 * Math.cos(theta);
            return (
              <li
                key={i}
                style={
                  compact
                    ? undefined
                    : {
                        top: 50 + 36.5 * Math.sin(theta) + '%',
                        left: 50 + 37 * Math.cos(theta) + '%',
                        width: size + '%',
                        zIndex: Math.round(size * 10),
                      }
                }
              >
                <button
                  aria-label={m.sectors[item]}
                  tabIndex={i < 8 ? 0 : -1}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') highlight(item);
                  }}
                  onPointerLeave={() => highlight(null)}
                  onFocus={() => highlight(item)}
                  onBlur={() => highlight(null)}
                  onClick={() => choose(item)}
                >
                  <img src={image(item)} loading="lazy" alt="" width="480" height="320" />
                  <span>
                    {m.sectors[item]}
                    <small>{m.cases[item]}</small>
                  </span>
                  <ArrowUpRight size={16} />
                </button>
              </li>
            );
          })}
        </ul>
        {!compact && (
          <button className="tv-rotate" onClick={() => pause((p) => !p)}>
            {paused ? m.resume : m.stop}
          </button>
        )}
      </div>
      {chosen !== null && (
        <Details
          title={m.sectors[chosen]}
          body={m.cases[chosen]}
          photo={image(chosen, false)}
          dismiss={() => {
            if (sectorIndex(location.hash) >= 0) history.replaceState(history.state, '', '#industries');
            choose(null);
            highlight(null);
          }}
        />
      )}
    </section>
  );
}
