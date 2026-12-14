import { strict as assert } from 'node:assert';
import test from 'node:test';
import { trackingConfig } from '../src/i18n/trackingConfig';
import { pageParameters, makeTracker } from '../src/analytics';

test('Google integrations are absent by default and reject invalid configuration', () => {
  assert.deepEqual(trackingConfig({}), { id: '', verification: '' });
  assert.throws(() => trackingConfig({ TAUVA_GSC_VERIFICATION: 'bad"><script>' }));
  assert.throws(() => trackingConfig({ TAUVA_GA4_ID: 'not a tag' }));
  assert.equal(trackingConfig({ TAUVA_GA4_ID: 'G-TEST123456' }).id, 'G-TEST123456');
});

test('measurement uses canonical page data only', () => {
  const params = pageParameters('/zh/enterprise/', 'https://www.google.com.hk/search?q=private');
  assert.equal(params?.page_location, 'https://www.tauva.hk/zh/enterprise/');
  assert.equal(params?.page_referrer, 'https://www.google.com.hk/');
  assert.equal(params?.site_locale, 'zh-CN');
  assert.equal(pageParameters('/en/404/',''), null);
  assert.equal(pageParameters('/en/enterprise/?email=x',''), null);
  assert.equal(pageParameters('/en/','https://www.google.com.example.test/from')?.page_referrer, '');
  assert.equal(pageParameters('/en/','https://www.tauva.hk/en/blog/api-invoice-reconciliation/?name=private#test')?.page_referrer,
    'https://www.tauva.hk/en/blog/api-invoice-reconciliation/');
});

test('GA4 is opt-in, deduplicates views, filters actions and stops after withdrawal', () => {
  const calls: unknown[][] = [];
  const current = { pathname: '/zh/enterprise/', referrer: '' };
  const tracker = makeTracker('G-TEST123456', current, (...args) => calls.push(args));
  tracker.view();
  tracker.action('inquiry_click');
  assert.equal(calls.length, 0);
  tracker.consent(true);
  tracker.view();
  tracker.consent(true);
  tracker.action('inquiry_start', 'private');
  tracker.action('invalid-person@example.test');
  current.pathname = '/en/enterprise/';
  tracker.view();
  tracker.action('draft_prepared');
  tracker.consent(false);
  tracker.action('mail_click');
  assert.deepEqual(calls.map(call => call[1]), ['G-TEST123456', 'page_view', 'inquiry_start', 'page_view', 'draft_prepared']);
  assert.doesNotMatch(JSON.stringify(calls), /private|example\.test|generate_lead/);
  assert.equal((calls[0][2] as {send_page_view: boolean}).send_page_view, false);
  assert.equal((calls[3][2] as {site_locale: string}).site_locale, 'en');
  tracker.consent(true);
  current.pathname = '/zh-HK/mac-rental/';
  tracker.view();
  tracker.action('rental_inquiry','Claude 10x');
  assert.equal((calls.at(-1)![2] as {rental_tier: string}).rental_tier, 'Claude 10x');
});
