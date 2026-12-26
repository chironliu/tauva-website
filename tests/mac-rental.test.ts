import { strict as assert } from 'node:assert';
import test from 'node:test';
import { catalog } from '../src/pages/mac/messages';
import { plans, rentalQuote } from '../src/pages/mac/plans';

test('rental summary and email quote the same tier, term and CNY total', () => {
  for (const copy of Object.values(catalog)) {
    for (const [plan, monthly, quarterly] of [
      [plans[0], '¥2,599', '¥7,797'],
      [plans[1], '¥3,499', '¥10,497'],
    ] as const) {
      for (const months of [1, 3] as const) {
        const quote = rentalQuote(plan, months, copy);
        assert.equal(quote.total, months === 1 ? monthly : quarterly);
        assert.ok(quote.body.includes('Mac mini M6 + ' + plan.tier));
        assert.ok(quote.body.includes(monthly + ' × ' + copy.duration[months]));
        assert.ok(quote.body.includes('CNY ' + quote.total));
      }
    }
  }
});

test('the payment button has a localized restock notice in every storefront', () => {
  const expected = {
    'zh-CN': ['确认支付', '正在补货,马上就好'],
    'zh-HK': ['確認支付', '正在補貨，馬上就好'],
    en: ['Confirm payment', 'Restocking now. Back soon!'],
  };
  for (const [locale, copy] of Object.entries(catalog)) {
    assert.deepEqual([copy.confirm, copy.restock], expected[locale as keyof typeof expected]);
  }
});
