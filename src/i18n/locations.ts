import type { Locale } from './routes';

export const placeNames = {
  'zh-HK': { hk: '香港', vn: '越南', my: '馬來西亞', ph: '菲律賓', mx: '墨西哥', br: '巴西' },
  'zh-CN': { hk: '香港', vn: '越南', my: '马来西亚', ph: '菲律宾', mx: '墨西哥', br: '巴西' },
  en: { hk: 'Hong Kong', vn: 'Vietnam', my: 'Malaysia', ph: 'Philippines', mx: 'Mexico', br: 'Brazil' },
} satisfies Record<Locale, Record<string, string>>;

// The company map also includes Hong Kong and Brazil. Only these four host rental Macs.
export const macRegions = ['vn', 'my', 'mx', 'ph'] as const;
export function macLocations(locale: Locale) {
  const names = macRegions.map(key => placeNames[locale][key]);
  if (locale === 'en') return names.slice(0, -1).join(', ') + ' and the ' + names.at(-1);
  return names.join('、');
}
