import { strict as assert } from 'node:assert';
import test from 'node:test';
import { catalog } from '../src/pages/mac/messages';
import { devices, money, plans, rentalQuote } from '../src/pages/mac/plans';

test('Mac and optional account are separate, preserving the existing combined prices', () => {
  const device = devices[1];
  for (const copy of Object.values(catalog)) {
    for (const [account, one, three] of [
      [null, '¥1,199', '¥3,597'],
      [plans[0], '¥2,599', '¥7,797'],
      [plans[1], '¥3,499', '¥10,497'],
    ] as const) {
      for (const months of [1, 3] as const) {
        const quote = rentalQuote({ device, account, months }, copy);
        assert.equal(quote.total, months === 1 ? one : three);
        assert.ok(quote.body.includes('CNY ' + quote.total));
        assert.ok(quote.body.includes('¥1,199'));
        assert.equal(quote.body.includes('Claude '), !!account);
        if (account) assert.ok(quote.body.includes(money(account.monthly)));
      }
    }
  }
});

test('scoped inquiries omit the other item, and an unpriced host never yields a partial total', () => {
  for (const copy of Object.values(catalog)) {
    for (const device of devices) {
      const order = { device, account: plans[1], months: 3 } as const;
      const host = rentalQuote(order, copy, 'host');
      const account = rentalQuote(order, copy, 'account');
      assert.ok(!host.body.includes('Claude'));
      assert.ok(!account.body.includes('Mac mini'));
      assert.equal(account.total, '¥6,900');
      assert.ok(account.body.includes('Claude 10x'));
      if (device.monthly == null) {
        assert.equal(host.total, null);
        assert.equal(rentalQuote(order, copy).total, null);
        assert.ok(!rentalQuote(order, copy).body.includes('6,900'));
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
