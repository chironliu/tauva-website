import type { RentalCopy } from './messages';

// Reference configurations only. A null price requires a quote, never a zero-cost host.
export const devices = [
  { chip: 'M4', ram: 16, ssd: '256 GB', cores: 10, monthly: null },
  { chip: 'M6', ram: 16, ssd: '256 GB', cores: 12, monthly: 1199 },
  { chip: 'M6', ram: 32, ssd: '512 GB', cores: 12, monthly: null },
  { chip: 'M5 Pro', ram: 64, ssd: '1 TB', cores: 15, monthly: null },
] as const;
export const defaultDevice = devices[1];
// Indicative split of the existing M6 totals, subject to a final quote.
export const plans = [
  { tier: 'Claude 5x', monthly: 1400 },
  { tier: 'Claude 10x', monthly: 2300 },
] as const;
export const durations = [1, 3] as const;
export type Duration = typeof durations[number];
export type Device = typeof devices[number];
export type Order = { device: Device; account: typeof plans[number] | null; months: Duration };
export type Inquiry = 'host' | 'account' | 'enquire';
export const rentRange = plans.map(p => (defaultDevice.monthly + p.monthly).toLocaleString('en-US')).join('–');
export const money = (amount: number) => '¥' + amount.toLocaleString('en-US');
export const hardwareName = (device: Device) => `Mac mini ${device.chip} · ${device.ram} GB / ${device.ssd}`;

export function rentalQuote({ device, account, months }: Order, copy: RentalCopy, scope: Inquiry = 'enquire') {
  const items: { name: string; monthly: number | null }[] = [];
  if (scope !== 'account') items.push({ name: hardwareName(device), monthly: device.monthly });
  if (scope !== 'host' && account) items.push({ name: account.tier, monthly: account.monthly });
  if (!items.length) throw Error('Choose an account before requesting an account quote');
  const monthly = items.reduce<number | null>((sum, item) =>
    sum === null || item.monthly === null ? null : sum + item.monthly, 0);
  const total = monthly === null ? null : money(monthly * months);
  const lines = items.map(item => ({
    name: item.name, price: item.monthly === null ? copy.pending : money(item.monthly) + copy.month,
  }));
  const name = items.map(item => item.name).join(' + ');
  const calculation = monthly === null ? copy.duration[months] : money(monthly) + ' × ' + copy.duration[months];
  const body = [copy.mailBody, '', copy[scope], ...lines.map(line => line.name + '  ' + line.price),
    copy.term + '  ' + copy.duration[months], copy.total + '  ' + (total ? 'CNY ' + total : copy.pending)].join('\r\n');
  return { lines, name, calculation, total, body };
}
