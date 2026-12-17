import type { SitePage } from '../AppWithRoutes';
import { enterpriseCopy } from '../pages/business/enterpriseCopy';
import { catalog } from '../pages/mac/messages';
import { faq } from './faq';
import type { Locale } from './routes';

// Read the displayed strings directly. The browser only loads this module on language changes.
export function questionsFor(page: SitePage, locale: Locale) {
  switch (page) {
    case '': return faq[locale].home;
    case 'finance': return faq[locale].finance;
    case 'enterprise': return enterpriseCopy[locale].answers;
    case 'mac-rental': return catalog[locale].questions;
    default: return [];
  }
}
