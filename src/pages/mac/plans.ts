export const plans = [
  { tier: 'Claude 5x', monthly: 2599 },
  { tier: 'Claude 10x', monthly: 3499 },
];

export const rentRange = plans.map(plan => plan.monthly.toLocaleString('en-US')).join('–');
