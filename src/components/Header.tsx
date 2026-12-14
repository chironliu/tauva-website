import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Globe2, Menu, X } from 'lucide-react';
import { useSite, selectLanguage } from '../i18n';
import { apiPlatform, navigationFor, type NavGroup, type NavLink } from '../i18n/navigation';
import { isBlogPage, locales, languageNames, type Page } from '../i18n/routes';

export function Wordmark() {
  const { href } = useSite();
  return (
    <a href={href('/')} className="tv-wordmark" aria-label="Tauva">
      <img width="34" height="34" src="/tauva.svg" alt="" />
      TAUVA
    </a>
  );
}

type Navigation = ReturnType<typeof navigationFor>;
type PanelId = NavGroup['id'];

function MenuPanel({ group, page, related }: { group: NavGroup; page: Page | null; related: string }) {
  const { href } = useSite();
  function item(link: NavLink, describe = false) {
    const external = link.path === apiPlatform;
    return (
      <a
        key={link.path}
        href={external ? link.path : href(link.path)}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-current={link.path === '/' + page ? 'page' : undefined}
      >
        <span>
          {link.title}
          {describe && <small>{link.description}</small>}
        </span>
        <ArrowUpRight size={16} aria-hidden />
      </a>
    );
  }
  return (
    <div className="tv-nav-grid" data-section={group.id}>
      <div className="tv-nav-intro">
        <span>{group.title}</span>
        <h2>{group.heading}</h2>
        {item(group.overview)}
      </div>
      <div className="tv-nav-items">{group.items.map((link) => item(link, true))}</div>
      {group.related.length > 0 && (
        <div className="tv-related">
          <span>{related}</span>
          {group.related.map((link) => item(link))}
        </div>
      )}
    </div>
  );
}

function ApiButton({ label }: { label: string }) {
  return (
    <a href={apiPlatform} className="tv-api-link" target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}

function MobileNavigation({
  nav,
  page,
  dismiss,
}: {
  nav: Navigation;
  page: Page | null;
  dismiss: () => void;
}) {
  const { t, locale, href } = useSite();
  const dialog = useRef<HTMLDialogElement>(null);
  const [group, setGroup] = useState<NavGroup | null>(null);
  const previous = useRef<PanelId | null>(null);

  useLayoutEffect(() => {
    const menu = dialog.current!;
    menu.showModal();
    const desktop = matchMedia('(min-width: 1041px)');
    const close = () => {
      if (desktop.matches) menu.close();
    };
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  useLayoutEffect(() => {
    const menu = dialog.current!;
    if (group) {
      menu.querySelector<HTMLButtonElement>('.tv-back')?.focus();
    } else if (previous.current) {
      menu.querySelector<HTMLButtonElement>('[data-group="' + previous.current + '"]')?.focus();
    }
    previous.current = group?.id ?? null;
  }, [group]);

  return (
    <dialog
      ref={dialog}
      className="tv-mobile"
      id="mobile-menu"
      aria-label={t('navigation')}
      onClose={dismiss}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) dialog.current?.close();
      }}
    >
      <div className="tv-mobile-bar">
        {group ? (
          <button className="tv-back" onClick={() => setGroup(null)}>
            <ArrowLeft size={17} />
            {nav.back}
          </button>
        ) : (
          <Wordmark />
        )}
        <button autoFocus onClick={() => dialog.current?.close()}>
          {t('close')} <X size={19} />
        </button>
      </div>
      <nav aria-label={t('navigation')} key={group?.id ?? 'root'}>
        {group ? (
          <MenuPanel group={group} page={page} related={nav.related} />
        ) : (
          <div className="tv-mobile-root">
            {nav.groups.map((entry) => (
              <button key={entry.id} data-group={entry.id} onClick={() => setGroup(entry)}>
                {entry.title}
                <ArrowRight size={21} />
              </button>
            ))}
            <a href={href('/blog')} aria-current={isBlogPage(page) ? 'page' : undefined}>
              {t('blog')}
              <ArrowRight size={21} />
            </a>
            <a href={href(nav.company.path)}>
              {nav.company.title}
              <ArrowUpRight size={20} />
            </a>
          </div>
        )}
      </nav>
      {!group && (
        <div className="tv-mobile-foot">
          <label>
            <Globe2 size={16} />
            <select
              aria-label={t('language')}
              value={locale}
              onChange={(e) => {
                const next = locales.find((key) => key === e.target.value);
                if (next) selectLanguage(next);
              }}
            >
              {locales.map((lang) => (
                <option key={lang} value={lang} lang={lang}>
                  {languageNames[lang]}
                </option>
              ))}
            </select>
          </label>
          <ApiButton label={nav.platform.title} />
          <a className="tv-contact-link" href={href(nav.contact.path)}>
            {t('contact')} <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </dialog>
  );
}

export default function Header({ page }: { page: Page | null }) {
  const { t, locale, href } = useSite();
  const nav = navigationFor(locale);
  const [open, setOpen] = useState<PanelId | 'language' | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const hovered = useRef<PanelId | null>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const cancelHover = () => window.clearTimeout(hoverTimer.current);

  // Crossing a neighbouring trigger on the way to a link should not swap the panel.
  function hoverPanel(next: PanelId | null) {
    cancelHover();
    const show = () => {
      hovered.current = next;
      setOpen(next);
    };
    if (open && open !== 'language') hoverTimer.current = window.setTimeout(show, 165);
    else if (next) show();
  }

  useEffect(() => {
    if (!open) return;
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        header.current?.querySelector<HTMLButtonElement>('[aria-expanded=true]')?.focus();
        setOpen(null);
      }
    }
    const narrow = matchMedia('(max-width: 1040px)');
    const reset = () => setOpen(null);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    narrow.addEventListener('change', reset);
    return () => {
      cancelHover();
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
      narrow.removeEventListener('change', reset);
    };
  }, [open]);

  return (
    <header
      className="tv-header"
      ref={header}
      id="site-navigation"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
      }}
      onClick={(e) => {
        cancelHover();
        if ((e.target as Element).closest('a')) setOpen(null);
      }}
    >
      <a className="tv-skip" href="#main">
        {t('skip')}
      </a>
      <div className="tv-top">
        <Wordmark />
        <nav
          className="tv-links"
          aria-label={t('navigation')}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') hoverPanel(null);
          }}
        >
          {nav.groups.map((group) => (
            <div
              key={group.id}
              className="tv-nav-group"
              onBlur={(e) => {
                if (
                  e.relatedTarget &&
                  !e.currentTarget.contains(e.relatedTarget as Node) &&
                  open === group.id
                )
                  setOpen(null);
              }}
            >
              <button
                aria-expanded={open === group.id}
                aria-controls={group.id + '-menu'}
                data-current={[...group.items, ...group.related].some((link) => link.path === '/' + page)}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') hoverPanel(group.id);
                }}
                onPointerLeave={cancelHover}
                onClick={(e) => {
                  // The first click after hovering keeps the menu open.
                  const justHovered = e.detail !== 0 && hovered.current === group.id;
                  hovered.current = null;
                  setOpen(open === group.id && !justHovered ? null : group.id);
                }}
              >
                {group.title} <ChevronDown size={14} />
              </button>
              <div
                id={group.id + '-menu'}
                className="tv-nav-panel"
                hidden={open !== group.id}
                onPointerEnter={cancelHover}
              >
                {open === group.id && <MenuPanel group={group} page={page} related={nav.related} />}
              </div>
            </div>
          ))}
          <a
            href={href('/blog')}
            aria-current={isBlogPage(page) ? 'page' : undefined}
            onPointerEnter={() => hoverPanel(null)}
            onFocus={() => setOpen(null)}
          >
            {t('blog')}
          </a>
          <a
            href={href(nav.company.path)}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') hoverPanel(null);
            }}
            onFocus={() => setOpen(null)}
          >
            {nav.company.title}
          </a>
        </nav>
        <div className="tv-actions">
          <div
            className="tv-flyout"
            onBlur={(e) => {
              if (
                e.relatedTarget &&
                !e.currentTarget.contains(e.relatedTarget as Node) &&
                open === 'language'
              )
                setOpen(null);
            }}
          >
            <button
              aria-expanded={open === 'language'}
              aria-controls="language-menu"
              aria-label={t('language')}
              onClick={() => setOpen(open === 'language' ? null : 'language')}
            >
              <Globe2 size={16} /> <span>{languageNames[locale].split('（')[0]}</span>{' '}
              <ChevronDown size={13} />
            </button>
            <div className="tv-pop" id="language-menu" hidden={open !== 'language'}>
              {locales.map((lang) => (
                <button
                  key={lang}
                  lang={lang}
                  aria-pressed={lang === locale}
                  onClick={() => {
                    setOpen(null);
                    selectLanguage(lang);
                  }}
                >
                  {languageNames[lang]}
                  {lang === locale && <Check size={15} />}
                </button>
              ))}
            </div>
          </div>
          <ApiButton label={nav.platform.title} />
          <a className="tv-contact-link" href={href(nav.contact.path)}>
            {nav.contact.title} <ArrowUpRight size={16} />
          </a>
          <button
            className="tv-mobile-trigger"
            aria-label={t('menu')}
            aria-expanded={mobile}
            aria-haspopup="dialog"
            onClick={() => {
              setOpen(null);
              setMobile(true);
            }}
          >
            <Menu />
          </button>
        </div>
      </div>
      {mobile && <MobileNavigation nav={nav} page={page} dismiss={() => setMobile(false)} />}
    </header>
  );
}
