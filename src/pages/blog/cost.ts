import type { Locale } from '../../i18n/routes';
import type { Article } from './types';

const tokens = 'https://ai.google.dev/gemini-api/docs/tokens';
const pricing = 'https://platform.claude.com/docs/en/about-claude/pricing';
const cache = 'https://developers.openai.com/api/docs/guides/prompt-caching';

export const cost: Record<Locale, Article> = {
  'zh-HK': {
    topic: '用量預算',
    alt: '綠色光點組成的起伏波浪',
    summary: '30 人每天各發出 20 次請求，每月 API 費用是多少？輸入團隊用量和每百萬 Token 報價，分開計算輸入、輸出成本，再測試回覆長度對預算的影響。',
    sections: [
      {
        id: 'calculator', heading: '每月要預留多少預算？', calculator: true,
        text: [
          '假設客服團隊有 30 人，每人每天用 AI 草擬 20 封電郵，每封只呼叫一次 API。按每月 22 個工作天計算，共有 13,200 次請求。若每次平均輸入 1,200 個 Token、輸出 300 個，按下方示例單價，每月文字用量費為 US$63.36。',
          '試將平均輸出改為 600，觀察月費變化。單價純屬假設，並非 Tauva 或模型供應商的報價。計算只在瀏覽器內進行。',
        ],
      },
      {
        id: 'formula', heading: '如何核對每項費用？',
        text: [
          '每月請求量乘以每次平均 Token 數，再除以一百萬，就是報價單上的計費單位數量。輸入和輸出分別乘以各自單價，再把兩筆費用相加。下表沿用初始數值。',
        ],
        table: [['項目', '每月 Token', '每百萬單價', '月費'], ['輸入', '15,840,000', 'US$2', 'US$31.68'], ['輸出', '3,960,000', 'US$8', 'US$31.68']],
        example: '13,200 × (1,200 × 2 + 300 × 8) ÷ 1,000,000 = US$63.36',
        sources: [['Google 的 Token 計算說明', tokens], ['Claude 的輸入與輸出計價表', pricing]],
      },
      {
        id: 'sensitivity', heading: '回覆長一倍，為何月費只升五成？',
        text: [
          '在這個例子，輸出只佔 Token 總量兩成，卻佔一半費用。若每次輸出增加至 600 個 Token，輸出費便會升至 US$63.36。輸入費維持 US$31.68，合計 US$95.04。',
          '先把「確認收件」和「解釋退款政策」分開抽樣。前者可以試用短回覆，後者要保留必要條款。比較每封獲客服採用的草稿成本，並記錄重寫次數，才能看出縮短回覆有沒有省錢。',
        ],
      },
      {
        id: 'reconcile', heading: '怎樣用賬單修正估算？',
        text: ['選一個完整工作周，以相同時區匯出用量及收費明細。多輪對話帶入的歷史訊息、系統提示與工具結果，都可能增加輸入量。'],
        steps: [
          '按模型和任務分組。用各組的輸入及輸出 Token 總數分別除以實際請求數，填回計算器。',
          '若一封電郵先分類再草擬，便涉及兩次呼叫。把重試和重寫也算入實際次數，避免再乘一次。',
          '按賬單拆出快取讀寫、長上下文、搜尋工具、固定月費及稅項。已按快取價計算的 Token 要從普通輸入扣除。',
          '把各組小計相加，對照同期賬單。若以港元入賬，另記匯率日期與付款手續費。',
        ],
        sources: [['OpenAI 的提示快取與用量記錄', cache]],
      },
    ],
  },
  'zh-CN': {
    topic: '用量预算',
    alt: '绿色光点组成的起伏波浪',
    summary: '30 人每天各发出 20 次请求，每月 API 费用是多少？输入团队用量和每百万 Token 报价，分别计算输入、输出成本，再测试回复长度对预算的影响。',
    sections: [
      {
        id: 'calculator', heading: '每月要预留多少预算？', calculator: true,
        text: [
          '假设客服团队有 30 人，每人每天用 AI 起草 20 封邮件，每封只调用一次 API。按每月 22 个工作日计算，共有 13,200 次请求。若每次平均输入 1,200 个 Token、输出 300 个，按下方示例单价，每月文本用量费为 US$63.36。',
          '试着把平均输出改为 600，观察月费变化。单价为假设值，不代表 Tauva 或模型供应商的报价。计算只在浏览器内进行。',
        ],
      },
      {
        id: 'formula', heading: '如何核对每项费用？',
        text: ['月请求量乘以每次平均 Token 数，再除以一百万，就是报价单上的计费单位数量。输入和输出分别乘以各自的单价，再把两笔费用相加。下表沿用初始数值。'],
        table: [['项目', '每月 Token', '每百万单价', '月费'], ['输入', '15,840,000', 'US$2', 'US$31.68'], ['输出', '3,960,000', 'US$8', 'US$31.68']],
        example: '13,200 × (1,200 × 2 + 300 × 8) ÷ 1,000,000 = US$63.36',
        sources: [['Google 的 Token 计算说明', tokens], ['Claude 的输入与输出计价表', pricing]],
      },
      {
        id: 'sensitivity', heading: '回复长度翻倍，为什么月费只涨了 50%？',
        text: [
          '在这个例子里，输出只占 Token 总量的 20%，却占一半费用。若每次输出增加至 600 个 Token，输出费就会升至 US$63.36。输入费维持 US$31.68，合计 US$95.04。',
          '先把“确认收件”和“解释退款政策”分开抽样。前者可以试用短回复，后者要保留必要条款。比较每封被客服采纳的草稿成本，同时记录重写次数，才能看出缩短回复有没有省钱。',
        ],
      },
      {
        id: 'reconcile', heading: '怎样用账单修正估算？',
        text: ['选一个完整工作周，用相同时区导出用量和收费明细。多轮对话带入的历史消息、系统提示和工具结果，都可能增加输入量。'],
        steps: [
          '按模型和任务分组。用各组输入及输出 Token 总数分别除以实际请求数，填回计算器。',
          '若一封邮件先分类再起草，就涉及两次调用。把重试和重写也算进实际次数，避免重复计算。',
          '按账单拆出缓存读写、长上下文、搜索工具、固定月费和税费。已按缓存价计算的 Token 要从普通输入中扣除。',
          '把各组小计相加，对照同期账单。若使用其他币种结算，另记汇率日期与支付手续费。',
        ],
        sources: [['OpenAI 的提示缓存与用量记录', cache]],
      },
    ],
  },
  en: {
    topic: 'Budgeting',
    alt: 'Undulating waves of green points of light',
    summary: 'Estimate your monthly AI API bill. Adjust team size, input and output tokens, and prices per million to see how longer replies affect your budget.',
    sections: [
      {
        id: 'calculator', heading: 'What should you budget per month?', calculator: true,
        text: [
          'Suppose 30 support agents draft 20 emails each per day. At one API call per draft over 22 working days, the team makes 13,200 calls. With 1,200 input tokens and 300 output tokens per call, the sample rates below put monthly text usage at US$63.36.',
          'Change the average output to 600 to see the difference. These illustrative rates are independent of any Tauva or provider quote. Calculations stay in your browser.',
        ],
      },
      {
        id: 'formula', heading: 'How do you check the line items?',
        text: ['Multiply monthly requests by average tokens per request. Divide by one million to get billable units. Multiply each side by its own rate and add the charges. This table uses the original example.'],
        table: [['Usage', 'Tokens per month', 'Per million', 'Monthly cost'], ['Input', '15,840,000', 'US$2', 'US$31.68'], ['Output', '3,960,000', 'US$8', 'US$31.68']],
        example: '13,200 × (1,200 × 2 + 300 × 8) ÷ 1,000,000 = US$63.36',
        sources: [['How Google counts tokens', tokens], ['Claude input and output prices', pricing]],
      },
      {
        id: 'sensitivity', heading: 'Why does doubling the reply add only 50%?',
        text: [
          'Output accounts for one fifth of the tokens in this example and half the cost. At 600 tokens per reply, the output charge doubles to US$63.36. Input stays at US$31.68, bringing the monthly total to US$95.04.',
          'Sample receipt confirmations separately from refund explanations. Try shorter drafts for confirmations. Keep the terms a customer needs in a refund email. Track rewrites and divide the total spend by the number of drafts agents actually use to see whether shorter replies save money.',
        ],
      },
      {
        id: 'reconcile', heading: 'How do you reconcile the estimate with an invoice?',
        text: ['Export a complete workweek of usage and charges in the same time zone. System instructions, conversation history and tool results can all contribute to the input count.'],
        steps: [
          'Group the records by model and task. Divide each group’s input and output totals by its call count to get the averages for this calculator.',
          'An email that goes through classification and drafting takes two calls. Count retries and rewrites once in your actual volume.',
          'Separate cache reads and writes, long-context tiers, search tools, fixed fees and tax. Subtract tokens billed at cache rates from standard input first.',
          'Sum the groups and compare the result with charges for the same period. If you settle in HKD, record the exchange rate date and payment fees.',
        ],
        sources: [['OpenAI prompt caching and usage reporting', cache]],
      },
    ],
  },
};
