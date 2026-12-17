export const prefixes = { 'zh-CN': '/zh', 'zh-HK': '/zh-HK', en: '/en' } as const;
export type Locale = keyof typeof prefixes;
export const defaultLocale: Locale = 'zh-HK';
export const siteOrigin = 'https://www.tauva.hk';
export const locales = Object.keys(prefixes) as Locale[];
// Public language tags describe the script, while internal locale keys stay stable.
export const alternates = [
  ['zh-HK', 'zh-HK'], ['zh-Hans', 'zh-CN'], ['en', 'en'], ['x-default', defaultLocale],
] as const;
export const languageNames = { 'zh-CN': '简体中文', 'zh-HK': '繁體中文（香港）', en: 'English' };
export const businessPages = ['enterprise', 'partner', 'monitor', 'mac-rental'] as const;
export const articlePages = [
  'blog/hong-kong-pdpo-ai', 'blog/gemini-vs-copilot',
  'blog/api-cost-calculator', 'blog/api-procurement-checklist', 'blog/api-invoice-reconciliation',
  'blog/api-rate-limits', 'blog/remote-mac-mini-checklist',
] as const;
export type ArticlePage = (typeof articlePages)[number];
export type BlogPage = 'blog' | ArticlePage;
export function isBlogPage(page: Page | null): page is BlogPage {
  return page === 'blog' || !!page?.startsWith('blog/');
}
export const pages = [
  '',
  'blog',
  ...articlePages,
  ...businessPages,
  'about',
  'finance',
  'castdice',
  'castdice/privacy',
  'castdice/terms',
  'terms',
  'privacy',
] as const;
export type Page = (typeof pages)[number];

export function localizedPath(locale: Locale, path: string) {
  // Directory index files are served at trailing-slash URLs by Workers.
  const split = path.search(/[?#]/);
  const pathname = split < 0 ? path : path.slice(0, split);
  const suffix = split < 0 ? '' : path.slice(split);
  return prefixes[locale] + (pathname.endsWith('/') ? pathname : pathname + '/') + suffix;
}

export function pageUrl(locale: Locale, page: Page) {
  return siteOrigin + localizedPath(locale, '/' + page);
}

export function readRoute(path: string, hash: string, fallback: Locale) {
  const segments = path.split('/').filter(Boolean);
  if (segments.at(-1) === 'index.html') segments.pop();
  const prefix = segments[0]?.replace('_', '-').toLowerCase();
  const lang = prefix === 'zh-hans' ? 'zh-CN' : locales.find((key) =>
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
