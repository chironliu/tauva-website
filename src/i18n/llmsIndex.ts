import { common, contactEmail } from './common';
import { branchLocations } from './locations';
import { articlePages, pageUrl, type Locale, type Page } from './routes';

export function llmsIndex() {
  const link = (page: Page, description: string, locale: Locale = 'en') =>
    `- [${common[locale].title[page]}](${pageUrl(locale, page)}): ${description}`;
  return [
    '# ' + common.en.name + (common['zh-HK'].name === common.en.name ? '' : ' · ' + common['zh-HK'].name),
    '',
    '> Hong Kong enterprise AI integration for office workflows, model APIs and dedicated remote Macs. Financial technology includes CastCards, an app for tracking spending and card rewards.',
    '',
    '## Services',
    '',
    link('', 'Compare integration options and plan a four-week pilot for one workflow.'),
    link('enterprise', 'Estimate request volumes, peak token limits, billing and access requirements for a quote.'),
    link('mac-rental', 'Compare indicative monthly rents in CNY and check remote access, subscriptions and cancellation terms.'),
    link('monitor', 'Inspect dated model test samples. These are historical observations, not current capacity guarantees.'),
    link('finance', 'Review transaction exceptions with a synthetic example. No live trades or investment recommendations.'),
    link('castdice', 'Track expenses, compare cards, check estimated rewards and contact app support.'),
    '',
    '## Guides',
    '',
    link('blog', 'Browse the editorial team’s procurement tools, worked examples and integration checklists.'),
    ...articlePages.map(page => link(page, {
      'blog/hong-kong-pdpo-ai': 'Map personal data flows and assign review responsibilities before a Hong Kong AI pilot.',
      'blog/gemini-vs-copilot': 'Compare Google and Microsoft workflows using access checks and a repeatable pilot.',
      'blog/api-cost-calculator': 'Estimate monthly spend from token counts, team size and quoted rates.',
      'blog/api-procurement-checklist': 'Use one workload to compare supplier offers and prepare a quote request.',
      'blog/api-invoice-reconciliation': 'Check a sample invoice against usage records with downloadable example files.',
      'blog/api-rate-limits': 'Diagnose request and token throughput limits using a burst of requests.',
      'blog/remote-mac-mini-checklist': 'Test connection quality, device access and exit procedures before committing to a rental.',
    }[page])),
    '',
    '## Company and contact',
    '',
    'Operations in Hong Kong, ' + branchLocations('en') + '. Confirm hardware locations separately.',
    'Email: ' + contactEmail,
    '',
    link('about', 'Company identity, editorial standards, how we label examples and where to report corrections.'),
    link('', '香港繁體中文網站，提供企業 AI 整合、選型及試行流程。', 'zh-HK'),
    link('', '简体中文网站，提供企业 AI 集成、选型和试点流程。', 'zh-CN'),
    link('privacy', 'How the website handles enquiries and how to contact the company about personal data.'),
    '',
  ].join('\n');
}
