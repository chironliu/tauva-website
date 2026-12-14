import type { Locale } from './routes';

export const placeNames = {
  'zh-HK': { hk: '香港', vn: '越南', my: '馬來西亞', ph: '菲律賓', mx: '墨西哥', br: '巴西' },
  'zh-CN': { hk: '香港', vn: '越南', my: '马来西亚', ph: '菲律宾', mx: '墨西哥', br: '巴西' },
  en: { hk: 'Hong Kong', vn: 'Vietnam', my: 'Malaysia', ph: 'Philippines', mx: 'Mexico', br: 'Brazil' },
} satisfies Record<Locale, Record<string, string>>;

// Branch offices are a subset of the company map, independent of where hardware is hosted.
const branchRegions = ['vn', 'my', 'mx', 'ph'] as const;
export function branchLocations(locale: Locale) {
  const names = branchRegions.map(key => placeNames[locale][key]);
  if (locale === 'en') return names.slice(0, -1).join(', ') + ' and the ' + names.at(-1);
  return names.join('、');
}
