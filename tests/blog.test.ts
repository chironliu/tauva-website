import { strict as assert } from 'node:assert';
import test from 'node:test';
import { reconcile, sampleBill } from '../src/pages/blog/reconcile';
import { defaults, estimate } from '../src/pages/blog/budget';

test('budget matches the article examples, including the break-even point', () => {
  const quoteB = { ...defaults, inputPrice: '1', outputPrice: '14' };
  const price = (values: typeof defaults) => estimate(values)?.total.toFixed(2);
  assert.deepEqual(estimate(defaults), { calls: 13200, prompt: 31.68, completion: 31.68, total: 63.36 });
  assert.equal(price({ ...defaults, output: '600' }), '95.04');
  assert.equal(price(quoteB), '71.28');
  assert.equal(price({ ...defaults, output: '200' }), price({ ...quoteB, output: '200' }));
  assert.equal(price({ ...defaults, output: '100' }), '42.24');
  assert.equal(price({ ...quoteB, output: '100' }), '34.32');
});

test('calculator distinguishes zero, decimals and invalid input', () => {
  assert.equal(estimate({ ...defaults, people: '0' })?.total, 0);
  assert.equal(estimate({ ...defaults, inputPrice: '0.5', outputPrice: '0' })?.total, 7.92);
  for (const input of ['', ' ', '-1', 'invalid', '1e309', '1e300']) {
    assert.equal(estimate({ ...defaults, input }), null);
  }
  for (const days of ['1.5', '32']) assert.equal(estimate({ ...defaults, days }), null);
});

test('reconciliation uses cents and distinguishes overcharges, shortfalls and invalid inputs', () => {
  assert.deepEqual(reconcile(sampleBill), { expected: 7036, difference: 320 });
  assert.deepEqual(reconcile({ ...sampleBill, invoice: '70.36' }), { expected: 7036, difference: 0 });
  assert.deepEqual(reconcile({ ...sampleBill, invoice: '69.99' }), { expected: 7036, difference: -37 });
  assert.deepEqual(reconcile({ usage: '0.1', fees: '0.20', credit: '0', invoice: '0.3' }), { expected: 30, difference: 0 });
  for (const invoice of ['', '-3', '0.123', '1e3', '1,20', '500000000000000000.10']) {
    assert.equal(reconcile({ ...sampleBill, invoice }), null);
  }
});
