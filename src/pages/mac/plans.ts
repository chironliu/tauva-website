import type { RentalCopy } from './messages';

export const plans = [
  { tier: 'Claude 5x', monthly: 2599 },
  { tier: 'Claude 10x', monthly: 3499 },
];
export const durations = [1, 3] as const;
export type Duration = typeof durations[number];
export type Plan = typeof plans[number];

export const rentRange = plans.map(plan => plan.monthly.toLocaleString('en-US')).join('–');

export function rent(plan: Plan, months: Duration) {
  return '¥' + (plan.monthly * months).toLocaleString('en-US');
}

export function rentalQuote(plan: Plan, months: Duration, copy: RentalCopy) {
  const name = 'Mac mini M6 + ' + plan.tier;
  const calculation = rent(plan, 1) + ' × ' + copy.duration[months];
  const total = rent(plan, months);
  const body = [copy.mailBody, '', name, calculation, copy.total + '  CNY ' + total].join('\r\n');
  return { name, calculation, total, body };
}
