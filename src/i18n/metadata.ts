import { branchLocations } from './locations';
import type { SitePage } from '../AppWithRoutes';
import { common, contactEmail } from './common';
import { locales, pageUrl, siteOrigin, type Locale } from './routes';

const descriptions = {
  'zh-HK': {
    about: `無界雲彗有限公司（Tauva Limited）總部位於香港，在${branchLocations('zh-HK')}開展業務並設有分公司。查看聯絡方式、採購指南的編採原則及更正渠道。`,
    '': '無界雲彗有限公司（Tauva Limited）位於香港，協助企業部署 AI 助手及整合業務系統。探索八個行業的應用實例、金融科技方案、Mac mini 遙距租用服務及項目試行流程。',
    enterprise: '準備企業 AI 模型 API 報價所需的每月用量、繁忙時段 RPM 和 TPM。查看詢價示例、團隊權限、資料處理及發票安排，向 Tauva 索取接入方案。',
    partner: '了解 Tauva 的開發者與內容創作者合作方式，按專案或內容渠道選擇合適的申請入口，準備合作資料及聯絡方式。',
    monitor: '查看模型生成測試的歷史樣本、輸出速度、耗時及檢查方法。資料為指定時段的公開快照，實際可用模型及容量請另行查詢。',
    'mac-rental': '比較 Mac mini 遙距租用方案的月費、裝置配置及 Claude 訂閱，了解連線方式、交付步驟及退租安排。下單前請向 Tauva 確認裝置所在地及可用名額。',
    finance: '瀏覽 Tauva 的金融科技方案、技術架構及香港業務介紹。透過互動終端查看模擬策略、參數及示例結果。',
    castdice: '認識 Tauva 的 CastDice 信用卡消費助手，了解如何比較消費回贈、管理卡片及查看應用程式的私隱和使用條款。',
    'castdice/privacy': '閱讀 CastDice 私隱政策，了解應用程式如何處理卡片相關資料、裝置權限，以及私隱查詢的聯絡方法。',
    'castdice/terms': '查閱 CastDice 服務條款，包括應用程式的使用範圍、用戶責任、服務限制與聯絡方法。',
    privacy: '閱讀 Tauva Limited 私隱政策，了解使用網站及服務時的資料收集、使用、保護安排及查詢渠道。',
    terms: '查閱 Tauva Limited 網站、API 及運算服務的使用條款，了解服務範圍、使用規則、責任及聯絡方式。',
  },
  'zh-CN': {
    about: `无界云彗有限公司（Tauva Limited）总部位于香港，在${branchLocations('zh-CN')}开展业务并设有分公司。查看联系方式、采购指南的编辑规范及更正渠道。`,
    '': '无界云彗有限公司（Tauva Limited）位于香港，帮助企业部署 AI 助手、整合业务系统。了解八个行业的应用场景、金融科技方案、Mac mini 远程租用服务和项目试点流程。',
    enterprise: '准备企业 AI 模型 API 报价所需的每月用量、高峰时段 RPM 和 TPM。查看询价示例、团队权限、数据处理及开票安排，向 Tauva 获取接入方案。',
    partner: '了解 Tauva 的开发者与内容创作者合作方式，按项目或内容渠道选择合适的申请入口，准备合作资料和联系方式。',
    monitor: '查看模型生成测试的历史样本、输出速度、耗时和检查方法。数据为指定时段的公开快照，实际可用模型和容量请另行咨询。',
    'mac-rental': '比较 Mac mini 远程租用方案的月费、设备配置和 Claude 订阅，了解连接方式、交付步骤和退租安排。下单前请向 Tauva 确认设备所在地及可用名额。',
    finance: '浏览 Tauva 的金融科技方案、技术架构及香港业务介绍。通过交互式终端查看模拟策略、参数和示例结果。',
    castdice: '认识 Tauva 的 CastDice 信用卡消费助手，了解如何比较消费返现、管理卡片及查看应用的隐私和使用条款。',
    'castdice/privacy': '阅读 CastDice 隐私政策，了解应用如何处理卡片相关数据、设备权限，以及隐私咨询的联系方式。',
    'castdice/terms': '查阅 CastDice 服务条款，包括应用的使用范围、用户责任、服务限制与联系方式。',
    privacy: '阅读 Tauva Limited 隐私政策，了解使用网站及服务时的数据收集、使用、保护安排和咨询渠道。',
    terms: '查阅 Tauva Limited 网站、API 和计算服务的使用条款，了解服务范围、使用规则、责任和联系方式。',
  },
  en: {
    about: `Tauva Limited has its headquarters in Hong Kong and branch offices in ${branchLocations('en')}. Find contact details and editorial standards.`,
    '': 'Explore AI workflows in eight industries. See how Hong Kong-based Tauva Limited helps teams pilot AI assistants, evaluate fintech tools and rent remote Mac mini computers.',
    enterprise: 'Prepare a request for an AI API quote. Estimate monthly usage and peak RPM and TPM, review access and billing needs, and ask Tauva for a deployment plan.',
    partner: 'Compare developer and creator partnerships with Tauva, choose an application route and prepare your project or audience details.',
    monitor: 'Explore historical AI generation samples, output speed, timings and validation methods. Contact Tauva separately about current availability and limits.',
    'mac-rental': 'Compare monthly fees, hardware and Claude subscriptions for remote Mac mini rentals. Check how to connect, when access starts and how to end your rental.',
    finance: 'Explore Tauva’s financial technology, infrastructure and Hong Kong operations. Try an interactive demonstration with simulated strategies and results.',
    castdice: 'Explore CastDice by Tauva, a credit card decision assistant. Compare spending rewards and review the app’s privacy policy and terms.',
    'castdice/privacy': 'Read the CastDice privacy policy for details on how the app handles card data, device permissions and privacy enquiries.',
    'castdice/terms': 'Read the CastDice terms of service, including permitted use, user responsibilities, service limitations and contact information.',
    privacy: 'Read the Tauva Limited privacy policy to learn how website and service data is collected, used and protected, and how to contact us.',
    terms: 'Review the terms of service for the Tauva Limited website, APIs and computing services, including scope, usage rules and responsibilities.',
  },
} satisfies Record<Locale, Record<SitePage, string>>;

export function siteMetadata(page: SitePage, locale: Locale) {
  const copy = common[locale];
  const title = copy.title[page];
  const description = descriptions[locale][page];
  const url = pageUrl(locale, page);
  const home = pageUrl(locale, '');
  const org = { '@id': siteOrigin + '/#organization' };
  const website = { '@id': siteOrigin + '/#website' };
  const service = page === 'enterprise' || page === 'mac-rental';
  const graph: object[] = [
    { '@type': 'Organization', ...org, name: 'Tauva Limited', url: siteOrigin + '/', email: contactEmail,
      publishingPrinciples: pageUrl(locale, 'about') + '#editorial',
      alternateName: [common['zh-HK'].name, common['zh-CN'].name] },
    { '@type': 'WebSite', ...website, url: siteOrigin + '/', name: 'Tauva', publisher: org, inLanguage: locales },
    { '@type': page === 'about' ? 'AboutPage' : 'WebPage', ...(page === 'about' && { mainEntity: org }),
      '@id': url + '#page', name: title, description, url, inLanguage: locale,
      isPartOf: website, ...(service ? { mainEntity: { '@id': url + '#service' } } : {}) },
  ];
  if (service) graph.push({
    '@type': 'Service', '@id': url + '#service', provider: org, name: title, url, description,
  });
  if (page) {
    const crumbs = [[copy.home, home]];
    if (page.startsWith('castdice/')) crumbs.push(['CastDice', pageUrl(locale, 'castdice')]);
    crumbs.push([title, url]);
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    });
  }
  const mac = page === 'mac-rental';
  return {
    title, description, url, article: false,
    image: siteOrigin + (mac ? '/sites/mac/mac-mini-1440.webp' : '/sites/home/hk-poster.jpg'),
    alt: mac ? 'Mac mini' : { en: 'City skyline at dusk', 'zh-HK': '黃昏的城市天際線', 'zh-CN': '黄昏的城市天际线' }[locale],
    schema: { '@context': 'https://schema.org', '@graph': graph },
  };
}

// Language changes on non-blog pages preserve in-progress form fields and selections.
export function updatePageHead(page: SitePage, locale: Locale) {
  const meta = siteMetadata(page, locale);
  document.documentElement.lang = locale;
  document.title = meta.title + ' | Tauva Limited';
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) canonical.href = meta.url;
  for (const lang of locales) {
    const link = document.querySelector<HTMLLinkElement>(`link[hreflang="${lang}"]`);
    if (link) link.href = pageUrl(lang, page);
  }
  const description = document.querySelector<HTMLMetaElement>('meta[name=description]');
  if (description) description.content = meta.description;
  for (const [name, content] of Object.entries({
    title: meta.title, description: meta.description, url: meta.url, 'image:alt': meta.alt,
  })) {
    const tag = document.querySelector<HTMLMetaElement>(`meta[property="og:${name}"]`);
    if (tag) tag.content = content;
  }
  const schema = document.querySelector('script[type="application/ld+json"]');
  if (schema) schema.textContent = JSON.stringify(meta.schema);
}
