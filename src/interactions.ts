import { defaultLocale, readRoute } from './i18n/routes';
import { apiPlatform } from './i18n/navigation';

export const actions = [
  'inquiry_click', 'inquiry_start', 'draft_prepared', 'draft_copied', 'mail_click', 'api_platform_click',
  'rental_inquiry', 'template_copied', 'sample_download_click', 'rental_plans_click',
] as const;
type Action = (typeof actions)[number];

// The local event carries only known routes and values. The optional analytics
// subscriber separately checks consent and reconstructs the allowed fields.
export function interactionDetail(action: Action, pathname: string, plan?: string) {
  const { page, locale } = readRoute(pathname, '', defaultLocale);
  if (page === null) return null;
  const tier = page === 'mac-rental' && (plan === 'Claude 5x' || plan === 'Claude 10x') ? plan : null;
  return { action, page: page || 'home', locale, ...(tier && { tier }) };
}

export function signal(action: Action, plan?: string) {
  const detail = interactionDetail(action, location.pathname, plan);
  if (detail) window.dispatchEvent(new CustomEvent('tauva:interaction', { detail }));
}

export function onSiteClick(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  if (!link) return;
  if (link.hasAttribute('data-billing-sample')) signal('sample_download_click');
  else if (link.origin === location.origin && link.pathname.endsWith('/mac-rental/') && link.hash === '#rental-plans'
    && location.pathname.includes('/blog/')) signal('rental_plans_click');
  else if (link.protocol === 'mailto:') signal('mail_click', link.dataset.plan);
  else if (link.href === apiPlatform) signal('api_platform_click');
  else if (link.origin === location.origin && link.pathname.endsWith('/enterprise/')
    && new URLSearchParams(link.search).get('inquiry') === '1') signal('inquiry_click');
}
