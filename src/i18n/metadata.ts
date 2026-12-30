import { branchLocations } from './locations';
import type { SitePage } from '../AppWithRoutes';
import { organization } from './organization';
import { questionsFor } from './questions';
import { common } from './common';
import { alternates, locales, pageUrl, siteOrigin, type Locale } from './routes';

const descriptions = {
  'zh-HK': {
    about: `無界雲彗有限公司（Tauva Limited）總部位於香港，在${branchLocations('zh-HK')}開展業務並設有分公司。查看聯絡方式、採購指南的編採原則及更正渠道。`,
    '': '無界雲彗有限公司（Tauva Limited）協助香港企業整合 AI 與現有系統。從貨運單據核對出發，比較 Gemini、Microsoft 365 Copilot、模型 API 和 Mac mini，查看四週試行清單。',
    enterprise: '準備企業 AI 模型 API 報價所需的每月用量、繁忙時段 RPM 和 TPM。查看詢價示例、團隊權限、資料處理及發票安排，向 Tauva 索取接入方案。',
    partner: '了解 Tauva 的開發者與內容創作者合作方式，按專案或內容渠道選擇合適的申請入口，準備合作資料及聯絡方式。',
    monitor: '查看模型生成測試的歷史樣本、輸出速度、耗時及檢查方法。資料為指定時段的公開快照，實際可用模型及容量請另行查詢。',
    'mac-rental': '比較 Mac mini 遙距租用方案的月費、裝置配置及 Claude 訂閱，了解連線方式、交付步驟及退租安排。下單前請向 Tauva 確認裝置所在地及可用名額。',
    finance: 'Tauva 的金融科技工具涵蓋交易覆核及 CastDice 信用卡使用推薦。用虛構交易測試金額門檻，查看哪些項目需要人手核對。',
    castdice: '認識 Tauva 的 CastDice 信用卡消費助手，了解如何比較消費回贈、管理卡片及查看應用程式的私隱和使用條款。',
    'castdice/privacy': '了解你在 CastCards 記帳、核對回贈及使用 CastAI 時有哪些私隱選擇，以及如何查閱、更正或刪除資料。',
    'castdice/terms': '查閱 CastDice 服務條款，包括應用程式的使用範圍、用戶責任、服務限制與聯絡方法。',
    privacy: '閱讀 Tauva Limited 私隱政策，了解使用網站及服務時的資料收集、使用、保護安排及查詢渠道。',
    terms: '查閱 Tauva Limited 網站、API 及運算服務的使用條款，了解服務範圍、使用規則、責任及聯絡方式。',
  },
  'zh-CN': {
    about: `无界云彗有限公司（Tauva Limited）总部位于香港，在${branchLocations('zh-CN')}开展业务并设有分公司。查看联系方式、采购指南的编辑规范及更正渠道。`,
    '': '无界云彗有限公司（Tauva Limited）帮助香港企业集成 AI 与现有系统。从货运单据核对出发，比较 Gemini、Microsoft 365 Copilot、模型 API 和 Mac mini，查看四周试点清单。',
    enterprise: '准备企业 AI 模型 API 报价所需的每月用量、高峰时段 RPM 和 TPM。查看询价示例、团队权限、数据处理及开票安排，向 Tauva 获取接入方案。',
    partner: '了解 Tauva 的开发者与内容创作者合作方式，按项目或内容渠道选择合适的申请入口，准备合作资料和联系方式。',
    monitor: '查看模型生成测试的历史样本、输出速度、耗时和检查方法。数据为指定时段的公开快照，实际可用模型和容量请另行咨询。',
    'mac-rental': '比较 Mac mini 远程租用方案的月费、设备配置和 Claude 订阅，了解连接方式、交付步骤和退租安排。下单前请向 Tauva 确认设备所在地及可用名额。',
    finance: 'Tauva 的金融科技工具包括交易复核和 CastDice 信用卡使用推荐。用虚构交易测试金额阈值，查看哪些项目需要人工核对。',
    castdice: '认识 Tauva 的 CastDice 信用卡消费助手，了解如何比较消费返现、管理卡片及查看应用的隐私和使用条款。',
    'castdice/privacy': '了解你在 CastCards 记账、核对返现和使用 CastAI 时有哪些隐私选择，以及如何查阅、更正或删除信息。',
    'castdice/terms': '查阅 CastDice 服务条款，包括应用的使用范围、用户责任、服务限制与联系方式。',
    privacy: '阅读 Tauva Limited 隐私政策，了解使用网站及服务时的数据收集、使用、保护安排和咨询渠道。',
    terms: '查阅 Tauva Limited 网站、API 和计算服务的使用条款，了解服务范围、使用规则、责任和联系方式。',
  },
  en: {
    about: `Tauva Limited has its headquarters in Hong Kong and branch offices in ${branchLocations('en')}. Find contact details and editorial standards.`,
    '': 'Integrate AI into existing systems with Tauva Limited in Hong Kong. Compare Gemini, Microsoft 365 Copilot, APIs and remote Macs for a four-week document review pilot.',
    enterprise: 'Prepare a request for an AI API quote. Estimate monthly usage and peak RPM and TPM, review access and billing needs, and ask Tauva for a deployment plan.',
    partner: 'Compare developer and creator partnerships with Tauva, choose an application route and prepare your project or audience details.',
    monitor: 'Explore historical AI generation samples, output speed, timings and validation methods. Contact Tauva separately about current availability and limits.',
    'mac-rental': 'Compare monthly fees, hardware and Claude subscriptions for remote Mac mini rentals. Check how to connect, when access starts and how to end your rental.',
    finance: 'Explore Tauva fintech tools. Try a transaction review threshold on fictional amounts and see how CastDice compares spending rewards on cards you hold.',
    castdice: 'Explore CastDice by Tauva, a credit card decision assistant. Compare spending rewards and review the app’s privacy policy and terms.',
    'castdice/privacy': 'Learn about your privacy choices in CastCards, from tracking spending and checking rewards to using CastAI. Find out how to access, correct or delete your information.',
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
  const service = ['', 'enterprise', 'mac-rental', 'finance'].includes(page);
  const questions = questionsFor(page, locale);
  const graph: object[] = [
    organization(locale),
    { '@type': 'WebSite', ...website, url: siteOrigin + '/', name: 'Tauva', publisher: org, inLanguage: locales },
    { '@type': page === 'about' ? 'AboutPage' : 'WebPage', ...(page === 'about' && { mainEntity: org }),
      '@id': url + '#page', name: title, description, url, inLanguage: locale,
      isPartOf: website, ...(service ? { mainEntity: { '@id': url + '#service' } } : {}) },
  ];
  if (service) graph.push({
    '@type': 'Service', '@id': url + '#service', provider: org, name: title, url, description,
    ...(page === '' ? { areaServed: ['HK', 'VN', 'MY', 'PH', 'MX'] } : {}),
  });
  if (questions.length) graph.push({
    '@type': 'FAQPage', '@id': url + '#faq', inLanguage: locale, isPartOf: { '@id': url + '#page' },
    mainEntity: questions.map(([name, text]) => ({
      '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
    })),
  });
  if (page) {
    const crumbs = [[copy.home, home]];
    if (page.startsWith('castdice')) crumbs.push([copy.finance, pageUrl(locale, 'finance')]);
    if (page.startsWith('castdice/')) crumbs.push([page === 'castdice/privacy' ? 'CastCards' : 'CastDice', pageUrl(locale, 'castdice')]);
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
  for (const [tag, lang] of alternates) {
    const link = document.querySelector<HTMLLinkElement>(`link[hreflang="${tag}"]`);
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
