import { common, contactEmail } from './common';
import { pageUrl, siteOrigin, type Locale } from './routes';

export const registration = {
  number: '80422288',
  'zh-HK': { label: '商業登記地址', number: '商業登記號碼', address: '香港九龍觀塘偉業街 118 號 9 樓 2 室' },
  'zh-CN': { label: '商业登记地址', number: '商业登记号码', address: '香港九龙观塘伟业街 118 号 9 楼 2 室' },
  en: { label: 'Business registration address', number: 'Business registration number', address: 'Room 2, 9/F, 118 Wai Yip Street, Kwun Tong, Hong Kong' },
};

export function organization(locale: Locale) {
  return {
    '@type': 'Organization', '@id': siteOrigin + '/#organization',
    name: common.en.name, legalName: common.en.name,
    url: siteOrigin + '/', email: contactEmail,
    publishingPrinciples: pageUrl(locale, 'about') + '#editorial',
    logo: siteOrigin + '/tauva.svg', alternateName: [common['zh-HK'].name, common['zh-CN'].name, 'Tauva'],
    sameAs: ['https://www.tempb.com/companies/tauva-limited/'],
    identifier: { '@type': 'PropertyValue', propertyID: 'Hong Kong Business Registration Number', value: registration.number },
    address: { '@type': 'PostalAddress', name: registration[locale].label,
      streetAddress: 'Room 2, 9/F, 118 Wai Yip Street', addressLocality: 'Kwun Tong', addressCountry: 'HK' },
  };
}
