import { strict as assert } from 'node:assert';
import test from 'node:test';
import { catalog } from '../src/pages/mac/messages';
import { devices, durations, money, plans, rentalQuote } from '../src/pages/mac/plans';

const rates = [
  [899, 849, 799, 749],
  [1199, 1099, 999, 949],
  [1999, 1899, 1799, 1599],
  [3699, 3499, 3299, 2799],
];

test('all Mac models have decreasing monthly rates with a lower rate for each longer term', () => {
  assert.deepEqual(durations, [1, 3, 6, 12]);
  assert.deepEqual(devices.map(d => [d.chip, d.ram]), [['M4', 16], ['M6', 16], ['M6', 32], ['M5 Pro', 64]]);
  devices.forEach((device, index) => {
    assert.deepEqual(durations.map(m => device.monthly[m]), rates[index]);
    durations.slice(1).forEach((term, i) => assert.ok(device.monthly[term] < device.monthly[durations[i]]));
  });
});

test('summary and email use discounted hardware, flat-rate optional account and exact term savings', () => {
  assert.deepEqual(plans.map(p => p.monthly), [1400, 2300]);
  for (const copy of Object.values(catalog)) {
    devices.forEach((device, i) => durations.forEach((months, j) => {
      const rate = rates[i][j];
      const saving = (rates[i][0] - rate) * months;
      for (const account of [null, ...plans]) {
        const order = { device, months, account };
        const quote = rentalQuote(order, copy);
        const amount = (rate + (account?.monthly ?? 0)) * months;
        assert.equal(quote.total, money(amount));
        assert.equal(quote.savings, saving);
        assert.ok(quote.body.includes('CNY ' + money(amount)));
        assert.ok(quote.body.includes(copy.duration[months]));
        assert.ok(quote.body.includes(money(rate) + copy.month));
        assert.equal(quote.body.includes(copy.saved), saving > 0);
        assert.equal(quote.body.includes('Claude '), !!account);
        const host = rentalQuote(order, copy, 'host');
        assert.equal(host.total, money(rate * months));
        assert.ok(!host.body.includes('Claude'));
        if (account) {
          const subscription = rentalQuote(order, copy, 'account');
          assert.equal(subscription.total, money(account.monthly * months));
          assert.equal(subscription.savings, 0);
          assert.ok(!subscription.body.includes(copy.saved) && !subscription.body.includes('Mac mini'));
        }
      }
    }));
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
