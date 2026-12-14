import assert from 'node:assert/strict';
import test from 'node:test';
import { interactionDetail } from '../src/interactions';

test('interaction events keep only known pages, locales and rental tiers', () => {
  assert.deepEqual(interactionDetail('inquiry_click', '/zh/blog/api-rate-limits/'), {
    action: 'inquiry_click', page: 'blog/api-rate-limits', locale: 'zh-CN',
  });
  assert.deepEqual(interactionDetail('rental_inquiry', '/zh-HK/mac-rental/', 'Claude 10x'), {
    action: 'rental_inquiry', page: 'mac-rental', locale: 'zh-HK', tier: 'Claude 10x',
  });
  assert.deepEqual(interactionDetail('mail_click', '/en/mac-rental/', 'example@example.test'), {
    action: 'mail_click', page: 'mac-rental', locale: 'en',
  });
  assert.equal(interactionDetail('draft_prepared', '/zh/unknown/sensitive-text'), null);
  assert.equal(interactionDetail('draft_copied', '/zh/enterprise/?text=private'), null);
  assert.deepEqual(interactionDetail('api_platform_click', '/en/'), {
    action: 'api_platform_click', page: 'home', locale: 'en',
  });
});
