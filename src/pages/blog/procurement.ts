import type { Locale } from '../../i18n/routes';
import type { Article } from './types';

const gemini = 'https://ai.google.dev/gemini-api/docs/pricing';
const claude = 'https://platform.claude.com/docs/en/about-claude/pricing';
const figures = [
  ['A', 'US$2', 'US$8', 'US$63.36'],
  ['B', 'US$1', 'US$14', 'US$71.28'],
];

export const procurement: Record<Locale, Article> = {
  'zh-HK': {
    topic: '企業採購',
    alt: '琥珀色網格疊成的立體方塊',
    summary: '輸入單價便宜一半，每月賬單仍可能更高。用同一批客服電郵比較兩份 AI API 報價，找出成本分界點，並取得一份可直接複製的企業詢價範本。',
    sections: [
      {
        id: 'quotes', heading: '哪份報價的月費較低？',
        text: [
          '請兩家供應商按同一個模型版本、同一服務等級及相同用量報價。假設每月草擬 13,200 封客服電郵，每封平均輸入 1,200 個 Token、輸出 300 個。每月合計輸入 1,584 萬、輸出 396 萬個 Token。',
          '以下兩份虛構報價均以美元計，每百萬 Token 收費，暫不計折扣、固定費及稅項。A 的輸入費高出 US$15.84，輸出費卻少了 US$23.76，每月合計省下 US$7.92。',
        ],
        table: [['方案', '輸入單價', '輸出單價', '預計月費'], ...figures],
      },
      {
        id: 'threshold', heading: '回覆多短才值得選 B？',
        text: [
          'B 每百萬輸入 Token 省 US$1，每百萬輸出 Token 多付 US$6。兩者相抵時，輸出量等於輸入量的六分之一。每封輸入 1,200 個 Token，分界點就是輸出 200 個。',
          '若任務換成平均只需輸出 100 個 Token 的工單分類，其他條件不變，A 每月要 US$42.24，B 只需 US$34.32。把分類和長篇回覆分行列出，就能判斷哪一類工作左右最終選擇。',
        ],
      },
      {
        id: 'checklist', heading: '簽約前要核對哪些條款？',
        text: ['從官方定價頁核對模型和計費單位，再請供應商以書面列明適用條款。若兩個方案採用不同模型，先以相同的匿名工單測試，另計每次成功完成任務的成本。'],
        steps: [
          '費用明細。確認快取、長上下文、批次、工具、最低消費及未用餘額的到期安排。',
          '繁忙時段。列出 RPM、輸入及輸出 TPM，確認專案間是否共用限額及調額需時。',
          '資料處理。列明處理地區、日誌保留期限、可存取人員及刪除流程。',
          '財務對賬。索取去識別化的賬單樣本，核對簽約主體、港元或美元結算、匯率基準及發票週期。',
          '服務中斷。確認支援時段、升級聯絡人、模型下架通知期及匯出用量紀錄的方法。',
        ],
        sources: [['Gemini 模型與工具收費', gemini], ['Claude 計費層級及快取價格', claude]],
      },
      {
        id: 'template', heading: '可複製的 AI API 詢價範本',
        text: ['將括號內容換成團隊的統計數字。首次詢價只需提供匯總用量，毋須附上客戶資料、原始提示或 API 金鑰。'],
        example: '我們計劃在［地區］使用［模型及版本］處理［任務］。每月約［次數］次請求，每次平均輸入［數量］及輸出［數量］個 Token。繁忙時段需要［RPM／輸入 TPM／輸出 TPM］。\n\n請按上述用量提供逐項月費及報價有效期，另列用量增加 50% 的預算。請附上最低消費、調額需時、資料處理地區、日誌保留期、結算幣種、賬單樣本及支援安排。',
      },
    ],
  },
  'zh-CN': {
    topic: '企业采购',
    alt: '琥珀色网格叠成的立体方块',
    summary: '输入单价便宜一半，每月账单仍可能更高。用同一批客服邮件比较两份 AI API 报价，找出成本分界点，并获取一份可直接复制的企业询价模板。',
    sections: [
      {
        id: 'quotes', heading: '哪份报价的月费更低？',
        text: [
          '请两家供应商按同一个模型版本、同一服务等级和相同用量报价。假设每月起草 13,200 封客服邮件，每封平均输入 1,200 个 Token、输出 300 个。每月合计输入 1,584 万、输出 396 万个 Token。',
          '以下两份虚构报价均以美元计，每百万 Token 收费，暂不计折扣、固定费用和税费。A 的输入费用高出 US$15.84，输出费用却少了 US$23.76，每月合计省下 US$7.92。',
        ],
        table: [['方案', '输入单价', '输出单价', '预计月费'], ...figures],
      },
      {
        id: 'threshold', heading: '回复多短才值得选 B？',
        text: [
          'B 每百万输入 Token 省 US$1，每百万输出 Token 多付 US$6。两者相抵时，输出量等于输入量的六分之一。每封输入 1,200 个 Token，分界点就是输出 200 个。',
          '若任务换成平均只需输出 100 个 Token 的工单分类，其他条件不变，A 每月要 US$42.24，B 只需 US$34.32。把分类和长篇回复分行列出，就能看出哪类工作左右最终选择。',
        ],
      },
      {
        id: 'checklist', heading: '签约前要核对哪些条款？',
        text: ['从官方定价页核对模型和计费单位，再请供应商书面列明适用条款。若两个方案采用不同模型，先用相同的匿名工单测试，另算每次成功完成任务的成本。'],
        steps: [
          '费用明细。确认缓存、长上下文、批处理、工具、最低消费和未用余额的到期安排。',
          '高峰时段。列出 RPM、输入和输出 TPM，确认项目间是否共用限额以及提额需要多久。',
          '数据处理。列明处理地区、日志保留期限、可访问人员和删除流程。',
          '财务对账。索取脱敏账单样本，核对签约主体、结算币种、汇率基准和开票周期。',
          '服务中断。确认支持时段、升级联系人、模型下架通知期和导出用量记录的方法。',
        ],
        sources: [['Gemini 模型与工具收费', gemini], ['Claude 计费层级与缓存价格', claude]],
      },
      {
        id: 'template', heading: '可复制的 AI API 询价模板',
        text: ['把括号里的内容换成团队的统计数字。首次询价只需提供汇总用量，无需附上客户资料、原始提示或 API 密钥。'],
        example: '我们计划在［地区］使用［模型及版本］处理［任务］。每月约［次数］次请求，每次平均输入［数量］及输出［数量］个 Token。高峰时段需要［RPM／输入 TPM／输出 TPM］。\n\n请按上述用量提供逐项月费和报价有效期，另列用量增加 50% 的预算。请附上最低消费、提额所需时间、数据处理地区、日志保留期、结算币种、账单样本和支持安排。',
      },
    ],
  },
  en: {
    topic: 'Procurement',
    alt: 'Stacked planes of amber grid lines',
    summary: 'Compare two AI API quotes using the same workload. Find the break-even point for input and output costs and copy a request for a quote.',
    sections: [
      {
        id: 'quotes', heading: 'Which quote costs less per month?',
        text: [
          'Ask both vendors to quote the same model version, service tier and workload. Assume 13,200 email drafts per month, each averaging 1,200 input tokens and 300 output tokens. That gives 15.84 million input tokens and 3.96 million output tokens.',
          'Both fictional quotes use US dollars per million tokens and exclude discounts, fixed fees and taxes. Offer A costs an extra US$15.84 for input and saves US$23.76 on output. The net monthly saving is US$7.92.',
        ],
        table: [['Offer', 'Input rate', 'Output rate', 'Monthly cost'], ...figures],
      },
      {
        id: 'threshold', heading: 'How short must replies be for B to win?',
        text: [
          'B saves US$1 per million input tokens and charges US$6 more per million output tokens. The difference cancels out when output is one sixth of input. For 1,200 input tokens, the break-even point is 200 output tokens.',
          'Switch to ticket classification at 100 output tokens per call. With everything else held constant, A costs US$42.24 a month and B costs US$34.32. Put classification and long replies on separate lines to see which workload drives the decision.',
        ],
      },
      {
        id: 'checklist', heading: 'What should you verify before signing?',
        text: ['Check the model and billing units on the provider’s pricing page. Ask for the terms in writing. If the offers use different models, run both on the same anonymised tickets and compare cost per successfully completed task.'],
        steps: [
          'Pricing. Check cache charges, long contexts, batch processing, tools, minimum spend and when unused credits expire.',
          'Peak capacity. Specify RPM, input TPM and output TPM. Check shared quotas and lead times for increases.',
          'Data handling. Document processing regions, log retention, access rights and deletion procedures.',
          'Finance. Request a redacted invoice and verify the contracting entity, settlement currency, exchange rate basis and billing cycle.',
          'Service interruptions. Identify support hours, escalation contacts, model retirement notice and how to export usage history.',
        ],
        sources: [['Gemini model and tool pricing', gemini], ['Claude pricing tiers and caching', claude]],
      },
      {
        id: 'template', heading: 'A request for an AI API quote you can copy',
        text: ['Fill the brackets with aggregate usage. Leave customer records, raw prompts and API keys out of the first enquiry.'],
        example: 'We plan to use [model and version] in [region] for [task]. We expect [calls] requests per month, averaging [input] input tokens and [output] output tokens per request. Our peak demand is [RPM, input TPM and output TPM].\n\nPlease send an itemised monthly estimate, a quote expiry date and a second estimate at 50% higher volume. Include minimum spend, quota increase lead time, processing regions, log retention, settlement currency, a sample invoice and support arrangements.',
      },
    ],
  },
};
