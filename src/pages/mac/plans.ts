import type { RentalCopy } from './messages';

export const durations = [1, 3, 6, 12] as const;
export type Duration = typeof durations[number];
export type Device = {
  chip: string;
  ram: number;
  ssd: string;
  cores: number;
  monthly: Readonly<Record<Duration, number>>;
};

// CNY per Mac per month. The selected rate applies to the entire term.
export const devices = [
  { chip: 'M4', ram: 16, ssd: '256 GB', cores: 10, monthly: { 1: 899, 3: 849, 6: 799, 12: 749 } },
  { chip: 'M6', ram: 16, ssd: '256 GB', cores: 12, monthly: { 1: 1199, 3: 1099, 6: 999, 12: 949 } },
  { chip: 'M6', ram: 32, ssd: '512 GB', cores: 12, monthly: { 1: 1999, 3: 1899, 6: 1799, 12: 1599 } },
  { chip: 'M5 Pro', ram: 64, ssd: '1 TB', cores: 15, monthly: { 1: 3699, 3: 3499, 6: 3299, 12: 2799 } },
] as const satisfies readonly Device[];
export const defaultDevice = devices[1];
export const plans = [
  { tier: 'Claude 5x', monthly: 1400 },
  { tier: 'Claude 10x', monthly: 2300 },
] as const;
export type Order = { device: Device; account: typeof plans[number] | null; months: Duration };
export type Inquiry = 'host' | 'account' | 'enquire';
const format = (amount: number) => amount.toLocaleString('en-US');
export const money = (amount: number) => '¥' + format(amount);
const hostRates = devices.flatMap(d => Object.values(d.monthly));
export const hostRange = [Math.min(...hostRates), Math.max(...hostRates)].map(format).join('–');
export const rentRange = plans.map(p => format(defaultDevice.monthly[1] + p.monthly)).join('–');
export const hardwareName = (device: Device) => `Mac mini ${device.chip} · ${device.ram} GB / ${device.ssd}`;

export function rentalQuote({ device, account, months }: Order, copy: RentalCopy, scope: Inquiry = 'enquire') {
  const items: { name: string; monthly: number }[] = [];
  if (scope !== 'account') items.push({ name: hardwareName(device), monthly: device.monthly[months] });
  if (scope !== 'host' && account) items.push({ name: account.tier, monthly: account.monthly });
  if (!items.length) throw Error('Choose an account before requesting an account quote');
  const monthly = items.reduce((sum, item) => sum + item.monthly, 0);
  const total = money(monthly * months);
  const savings = scope === 'account' ? 0 : (device.monthly[1] - device.monthly[months]) * months;
  const lines = items.map(item => ({ name: item.name, price: money(item.monthly) + copy.month }));
  const name = items.map(item => item.name).join(' + ');
  const calculation = money(monthly) + ' × ' + copy.duration[months];
  const body = [copy.mailBody, '', copy[scope], ...lines.map(line => line.name + '  ' + line.price),
    copy.term + '  ' + copy.duration[months], copy.total + '  CNY ' + total,
    ...(savings ? [copy.saved + '  ' + money(savings)] : [])].join('\r\n');
  return { lines, name, calculation, total, savings, body };
}
