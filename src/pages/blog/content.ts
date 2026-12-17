import { pdpo } from './pdpo';
import { suites } from './suites';
import { cost } from './cost';
import { limits } from './limits';
import { procurement } from './procurement';
import { billing } from './billing';
import { rental } from './rental';
import type { ArticlePage, Locale } from '../../i18n/routes';
import type { Article } from './types';

type Post = {
  date: string;
  content: Record<Locale, Article>;
  related: [ArticlePage, ArticlePage];
};

export const posts = {
  'blog/hong-kong-pdpo-ai': {
    date: '2026-12-18', content: pdpo, related: ['blog/gemini-vs-copilot', 'blog/api-procurement-checklist'],
  },
  'blog/gemini-vs-copilot': {
    date: '2026-12-18', content: suites, related: ['blog/hong-kong-pdpo-ai', 'blog/api-cost-calculator'],
  },
  'blog/api-cost-calculator': {
    date: '2026-12-14', content: cost, related: ['blog/api-procurement-checklist', 'blog/api-invoice-reconciliation'],
  },
  'blog/api-rate-limits': {
    date: '2026-12-14', content: limits, related: ['blog/api-cost-calculator', 'blog/api-procurement-checklist'],
  },
  'blog/api-procurement-checklist': {
    date: '2026-12-14', content: procurement, related: ['blog/api-cost-calculator', 'blog/api-invoice-reconciliation'],
  },
  'blog/api-invoice-reconciliation': {
    date: '2026-12-14', content: billing, related: ['blog/api-cost-calculator', 'blog/api-procurement-checklist'],
  },
  'blog/remote-mac-mini-checklist': {
    date: '2026-12-14', content: rental, related: ['blog/api-procurement-checklist', 'blog/api-cost-calculator'],
  },
} satisfies Record<ArticlePage, Post>;

export const labels = {
  'zh-HK': {
    description: '比較 Gemini Enterprise 與 Microsoft 365 Copilot，規劃香港企業 AI 私隱測試。估算 AI API 費用、比較報價、排查 429 錯誤及核對月結單。另提供 Mac mini 遙距租用驗機清單。',
    read: '閱讀指南', contents: '本文目錄', related: '延伸閱讀', sources: '參考資料',
    consult: '向 Tauva 查詢企業方案', copy: '複製詢價範本', copied: '已複製', manual: '請選取文字並手動複製',
    rent: '查看 Mac mini 月租方案', checklist: '複製驗機清單', editorial: '編採原則', corrections: '提供更正資料',
    updated: '更新', by: '作者', topics: '按主題閱讀', other: '亦在評估模型 API？',
  },
  'zh-CN': {
    description: '比较 Gemini Enterprise 和 Microsoft 365 Copilot，规划香港企业 AI 隐私测试。估算 AI API 费用、比较报价、排查 429 错误和核对月度账单。另提供 Mac mini 远程租用验机清单。',
    read: '阅读指南', contents: '本文目录', related: '延伸阅读', sources: '参考资料',
    consult: '向 Tauva 咨询企业方案', copy: '复制询价模板', copied: '已复制', manual: '请选择文字并手动复制',
    rent: '查看 Mac mini 月租方案', checklist: '复制验机清单', editorial: '编辑规范', corrections: '提供更正信息',
    updated: '更新', by: '作者', topics: '按主题阅读', other: '也在评估模型 API？',
  },
  en: {
    description: 'Compare office assistants and plan a Hong Kong PDPO review. Estimate AI API costs, compare quotes, resolve 429 errors and reconcile invoices. Use our checklist to test a remote Mac mini before you rent it.',
    read: 'Read guide', contents: 'In this guide', related: 'Related guides', sources: 'References',
    consult: 'Discuss your API needs with Tauva', copy: 'Copy quote request', copied: 'Copied', manual: 'Select the text to copy it manually',
    rent: 'Compare Mac mini rental plans', checklist: 'Copy checklist', editorial: 'Editorial standards', corrections: 'Suggest a correction',
    updated: 'Updated', by: 'By', topics: 'Browse by topic', other: 'Also evaluating model APIs?',
  },
};
