export const prefixes = { 'zh-CN': '/zh', 'zh-HK': '/zh-HK', en: '/en' } as const;
export type Locale = keyof typeof prefixes;
export const locales = Object.keys(prefixes) as Locale[];
export const languageNames = { 'zh-CN': '简体中文', 'zh-HK': '繁體中文（香港）', en: 'English' };
export const businessPages = ['enterprise', 'partner', 'monitor', 'mac-rental'] as const;
export const pages = [
  '',
  ...businessPages,
  'finance',
  'castdice',
  'castdice/privacy',
  'castdice/terms',
  'terms',
  'privacy',
] as const;
export type Page = (typeof pages)[number];

export function localizedPath(locale: Locale, path: string) {
  return prefixes[locale] + path.replace(/^\/(?=#|$)/, '');
}

export function readRoute(path: string, hash: string, fallback: Locale) {
  const segments = path.split('/').filter(Boolean);
  const prefix = segments[0]?.replace('_', '-').toLowerCase();
  const lang = locales.find((key) =>
    [prefixes[key].slice(1).toLowerCase(), key.toLowerCase()].includes(prefix),
  );
  if (lang) segments.shift();
  let page = segments.join('/');
  const anchor = hash.replace(/^#\/?/, '');
  // Existing links were published in both #castdice and #/castdice formats.
  if (/^(castdice(\/(privacy|terms))?|privacy|terms)$/.test(anchor)) page = anchor;
  if (!page && ['solutions', 'tech', 'terminal', 'hk-advantage'].includes(anchor)) page = 'finance';
  return { locale: lang ?? fallback, page: pages.find((key) => key === page) ?? null };
}
