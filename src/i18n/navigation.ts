import { common } from './common';
import type { Locale } from './routes';

export const apiPlatform = 'https://api.castrouter.net/';
export const sectors = [
  'public-sector',
  'financial-services',
  'energy-utilities',
  'mining',
  'plantations',
  'shipping',
  'airports-rail',
  'manufacturing',
];

export function sectorIndex(hash: string) {
  return sectors.findIndex((slug) => hash === '#industries/' + slug);
}

const en = {
  platform: 'API Platform',
  industry: 'Industries',
  developers: 'Developers',
  back: 'Back',
  related: 'More from Tauva',
  solutionsTitle: 'AI for your team’s daily work.',
  industryTitle: 'How eight industries use AI.',
  devTitle: 'Developer tools and partnerships',
  project: 'How a project works',
  procure: 'Compare model access and plan your team’s usage.',
  mac: 'Rent a dedicated Mac mini by the month and connect remotely.',
  assistant: 'Gemini Enterprise and Microsoft 365 Copilot integration.',
  finance: 'Review transactions and compare card rewards.',
  monitor: 'Review sample results and response times.',
  terminal: 'Test a review threshold on fictional transactions.',
  partner: 'Join as a developer or creator.',
  names: [
    'Public sector',
    'Banking & finance',
    'Energy & utilities',
    'Mining',
    'Plantations',
    'Ports & shipping',
    'Airports & rail',
    'Manufacturing',
  ],
  examples: [
    'Resident enquiries',
    'Transaction risk reviews',
    'Grid inspections',
    'Haul routes',
    'Field inspections',
    'Cargo checks',
    'Passenger updates',
    'Equipment maintenance',
  ],
};
const hk: typeof en = {
  platform: 'API 平台',
  industry: '產業',
  developers: '開發者',
  back: '返回',
  related: '更多服務',
  solutionsTitle: '讓 AI 融入團隊的日常工作。',
  industryTitle: '八個行業的 AI 應用。',
  devTitle: '開發工具與合作計劃',
  project: '了解項目流程',
  procure: '比較模型方案，規劃團隊用量。',
  mac: '按月租用專屬 Mac mini，從自己的電腦遙距連線。',
  assistant: '整合 Gemini Enterprise 及 Microsoft 365 Copilot。',
  finance: '交易覆核與信用卡回贈比較。',
  monitor: '查看模型測試結果與回應時間。',
  terminal: '用虛構交易測試覆核門檻。',
  partner: '以開發者或創作者身份參與合作。',
  names: ['公共服務', '銀行與金融', '能源與公用事業', '礦業', '種植業', '港口與航運', '航空與鐵路', '製造業'],
  examples: [
    '處理市民查詢',
    '覆核交易風險',
    '電網巡查',
    '運輸路線調度',
    '田間巡查',
    '核對貨物清單',
    '旅客延誤通知',
    '設備保養',
  ],
};
const cn: typeof en = {
  platform: 'API 平台',
  industry: '产业',
  developers: '开发者',
  back: '返回',
  related: '更多服务',
  solutionsTitle: '让 AI 融入团队的日常工作。',
  industryTitle: '八个行业的 AI 应用。',
  devTitle: '开发工具与合作计划',
  project: '了解项目流程',
  procure: '比较模型方案，规划团队用量。',
  mac: '按月租用独享的 Mac mini，用自己的电脑远程连接。',
  assistant: '集成 Gemini Enterprise 和 Microsoft 365 Copilot。',
  finance: '交易复核与信用卡返现比较。',
  monitor: '查看模型测试结果与响应时间。',
  terminal: '用虚构交易测试复核阈值。',
  partner: '以开发者或创作者身份参与合作。',
  names: ['公共服务', '银行与金融', '能源与公用事业', '矿业', '种植业', '港口与航运', '航空与铁路', '制造业'],
  examples: [
    '处理市民咨询',
    '复核交易风险',
    '电网巡检',
    '运输路线调度',
    '田间巡查',
    '核对货物清单',
    '旅客延误通知',
    '设备维护',
  ],
};
export const navMessages = { en, 'zh-CN': cn, 'zh-HK': hk };

const link = (title: string, path: string, description?: string) => ({ title, path, description });
export type NavLink = ReturnType<typeof link>;

export function navigationFor(locale: Locale) {
  const t = common[locale];
  const m = navMessages[locale];
  const company = link(t.company, '/#approach');
  const contact = link(t.contact, '/#contact');
  const platform = link(m.platform, apiPlatform);
  const partner = link(t.partner, '/partner', m.partner);
  const groups = [
    {
      id: 'solutions',
      title: t.products,
      heading: m.solutionsTitle,
      overview: link(m.project, '/#how-it-works'),
      items: [
        link(t.assistants, '/#assistants', m.assistant),
        link(t.enterprise, '/enterprise', m.procure),
        link(t['mac-rental'], '/mac-rental', m.mac),
      ],
      related: [
        link(t.title['blog/gemini-vs-copilot'], '/blog/gemini-vs-copilot'),
        link(t.title['blog/hong-kong-pdpo-ai'], '/blog/hong-kong-pdpo-ai'),
      ],
    },
    {
      id: 'industries',
      title: m.industry,
      heading: m.industryTitle,
      overview: link(t.industries, '/#industries'),
      items: sectors.map((slug, i) => link(m.names[i], '/#industries/' + slug, m.examples[i])),
      related: [],
    },
    {
      id: 'finance',
      title: t.finance,
      heading: m.finance,
      overview: link(t.finance, '/finance'),
      items: [
        link('CastCards', '/castdice', t.title.castdice),
        link(t.terminal, '/finance#terminal', m.terminal),
      ],
      related: [link(t.approach, company.path)],
    },
    {
      id: 'developers',
      title: m.developers,
      heading: m.devTitle,
      overview: link(t.stack, '/#architecture'),
      items: [
        link(t.monitor, '/monitor', m.monitor),
        partner,
      ],
      related: [],
    },
  ] as const;
  return { groups, company, contact, platform, back: m.back, related: m.related };
}
export type NavGroup = ReturnType<typeof navigationFor>['groups'][number];
