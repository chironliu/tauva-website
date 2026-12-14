export const sampleBill = { usage: '63.36', fees: '12.00', credit: '5.00', invoice: '73.56' };

function cents(value: string) {
  if (!/^\d+(\.\d{1,2})?$/.test(value)) return NaN;
  const [whole, fraction = ''] = value.split('.');
  return Number(whole + fraction.padEnd(2, '0'));
}

export function reconcile(bill: typeof sampleBill) {
  const subtotal = cents(bill.usage) + cents(bill.fees);
  const credit = cents(bill.credit);
  const invoice = cents(bill.invoice);
  const expected = subtotal - credit;
  const difference = invoice - expected;
  return [subtotal, credit, invoice, expected, difference].every(Number.isSafeInteger)
    ? { expected, difference } : null;
}
