import { useEffect, useState } from 'react';
import { useSite } from '../i18n';
import { siteOrigin } from '../i18n/routes';
import { makeTracker } from '../analytics';

declare global {
  interface Window {
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

// Google tag reads the arguments object from the data layer.
function tag(..._args: unknown[]) {
  (window.dataLayer ??= []).push(arguments);
}

const messages = {
  'zh-HK': '允許此分頁使用 Google Analytics 和 Cookie 統計瀏覽及查詢操作。取消勾選可停止統計。',
  'zh-CN': '允许本标签页使用 Google Analytics 和 Cookie 统计浏览与询价操作。取消勾选可停止统计。',
  en: 'Allow Google Analytics and cookies to measure visits and enquiry actions in this tab. Uncheck to stop.',
};

function connect(id: string) {
  const key = 'tauva:analytics:' + id;
  let loaded = false;
  const tracker = makeTracker(id, {
    get pathname() { return location.pathname; },
    get referrer() { return document.referrer; },
  }, tag);

  function restore() {
    try { return sessionStorage.getItem(key) === 'yes'; }
    catch { return false; }
  }
  function apply(granted: boolean) {
    window[`ga-disable-${id}`] = !granted;
    if (granted && !loaded) {
      loaded = true;
      const script = document.createElement('script');
      script.async = true;
      script.referrerPolicy = 'no-referrer';
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      tag('js', new Date());
      document.head.appendChild(script);
    }
    tracker.consent(granted);
  }
  window.addEventListener('tauva:interaction', event => {
    const detail = (event as CustomEvent).detail;
    tracker.action(detail?.action, detail?.tier);
  });
  return {
    restore, apply, view: tracker.view,
    change(granted: boolean) {
      try {
        if (granted) sessionStorage.setItem(key, 'yes');
        else sessionStorage.removeItem(key);
      } catch { /* With storage disabled, consent applies only to this document. */ }
      apply(granted);
    },
  };
}

let connection: ReturnType<typeof connect> | undefined;

export default function AnalyticsChoice() {
  const { locale } = useSite();
  const [allowed, setAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    const id = document.querySelector<HTMLMetaElement>('meta[name="tauva-analytics"]')?.content;
    if (!id || !/^G-[A-Z0-9]{6,20}$/.test(id) || location.origin !== siteOrigin) return;
    const client = connection ??= connect(id);
    function sync() {
      const enabled = client.restore();
      client.apply(enabled);
      setAllowed(enabled);
    }
    sync();
    window.addEventListener('pageshow', sync);
    return () => window.removeEventListener('pageshow', sync);
  }, []);
  useEffect(() => { connection?.view(); }, [locale]);
  if (allowed === null) return null;
  return (
    <label className="tv-analytics">
      <input type="checkbox" checked={allowed} onChange={event => {
        connection?.change(event.target.checked);
        setAllowed(event.target.checked);
      }} />
      {messages[locale]}
    </label>
  );
}
