import type { Locale } from '../../i18n/routes';
import type { Article } from './types';

const zones = 'https://www.hko.gov.hk/en/gts/time/time_text.htm';

const usage = 'https://help.openai.com/en/articles/10478918-reviewing-api-usage-and-costs';
const pricing = 'https://aistudio.google.com/docs/pricing';

export const billing: Record<Locale, Article> = {
  'zh-HK': {
    topic: '月結對賬',
    alt: '三份明細逐行對照，標出待核對的一行',
    summary: '發票列出 US$73.56，按用量計算卻只需 US$70.36。用一份虛構的 AI API 月結單，核對時區、項目、收費和扣減，找出 US$3.20 的差額。附對賬表下載。',
    sections: [
      {
        id: 'period', heading: '月結前要向供應商索取甚麼？',
        text: [
          '先取回同一賬期的用量明細、有效報價及發票。請供應商在明細列出項目代號、模型版本、計費單位及時區。財務可用發票號碼核對付款紀錄，工程同事則按項目代號核對用量。',
          '以 OpenAI 的 API 用量頁為例，圖表採用 UTC，亦可按項目篩選。香港時間 11 月 1 日凌晨 2 時的請求，在 UTC 是 10 月 31 日下午 6 時。若合約按 UTC 月結，這筆用量屬於 10 月。先對齊起止時間，才匯總整月數字。',
        ],
        sources: [['OpenAI 用量頁的時區與項目篩選', usage], ['香港天文台世界時間', zones]],
      },
      {
        id: 'statement', heading: '如何由 Token 用量算出應付金額？',
        text: [
          '假設客服項目 A 在 11 月使用同一模型，輸入及輸出每百萬 Token 分別收 US$2 和 US$8。另收固定費 US$12，扣減 US$5。以下美元示例不計稅項及匯兌，所有單價均屬假設。',
          '實際報價若另列快取、批次或工具費，請按合約逐項計算，避免將已計費的用量重複相加。Gemini 定價頁列出了多種收費單位，可用來比對欄位。',
        ],
        table: [
          ['項目 A', '計算方法', '金額（美元）'],
          ['輸入', '15.84 百萬 × 2', '31.68'], ['輸出', '3.96 百萬 × 8', '31.68'],
          ['固定費', '1 個月 × 12', '12.00'], ['扣減', '本月適用', '−5.00'], ['應付', '63.36 + 12 − 5', '70.36'],
        ],
        sources: [['Gemini 計費項目及單位', pricing]],
      },
      {
        id: 'difference', heading: '發票多了 US$3.20，應該怎樣查？', reconciliation: true,
        text: [
          '用發票金額減去應付金額。US$73.56 − US$70.36 = US$3.20。正數表示發票較高，負數表示較低。若供應商確認另一個項目 B 有 40 萬個輸出 Token 按同一單價計費，0.4 × US$8 正好解釋差額。',
          '金額吻合只是線索。核對項目 B 是否屬於這張發票及同一賬期，再把用量費改為 66.56，差額便歸零。金額以美元計，扣減一欄請填正數。計算只在瀏覽器進行，下載檔案只含原有示例。',
        ],
      },
      {
        id: 'query', heading: '仍有差額，怎樣提出查詢？',
        text: ['若項目 B 不在採購範圍內，先保留原來的對賬紀錄。向供應商查詢時只提供必要的匯總數字。'],
        steps: [
          '列出賬期、時區、發票參考編號、合約幣種及適用項目。',
          '分列預計和實收金額，請對方指出 US$3.20 所屬的項目、用量及單價。',
          '收到回覆後，記下調整依據、負責人及應在哪一期核對更正。毋須附上提示內容或 API 金鑰。',
        ],
      },
    ],
  },
  'zh-CN': {
    topic: '月末对账',
    alt: '三份明细逐行比对，突出显示待核对的一行',
    summary: '发票金额是 US$73.56，按用量算出来却只有 US$70.36。用一份虚构的 AI API 月账单，核对时区、项目、收费和抵扣，找出 US$3.20 的差额。附对账表下载。',
    sections: [
      {
        id: 'period', heading: '月末对账需要哪些单据？',
        text: [
          '先收齐同一账期的用量明细、有效报价和发票。请供应商在明细里列出项目编号、模型版本、计费单位和时区。财务用发票编号核对付款记录，技术团队按项目编号核对用量。',
          '以 OpenAI 的 API 用量面板为例，图表使用 UTC，还能按项目筛选。香港时间 11 月 1 日凌晨 2 点的一次请求，换成 UTC 是 10 月 31 日下午 6 点。如果合同按 UTC 月结，这笔用量应计入 10 月。先统一起止时间，再汇总整月数据。',
        ],
        sources: [['OpenAI 用量面板的时区与项目筛选', usage], ['香港天文台世界时间', zones]],
      },
      {
        id: 'statement', heading: '怎样把 Token 用量换算成应付金额？',
        text: [
          '假设客服项目 A 在 11 月使用同一个模型，输入和输出每百万 Token 分别收 US$2 和 US$8。另收固定费 US$12，抵扣 US$5。以下美元示例不计税费和汇兑，所有单价均为假设。',
          '如果实际报价单列出缓存、批量处理或工具费用，按合同分别计算，避免把已计费的用量重复相加。Gemini 定价页列出了多种收费单位，可以用来比对字段。',
        ],
        table: [
          ['项目 A', '计算方法', '金额（美元）'],
          ['输入', '15.84 百万 × 2', '31.68'], ['输出', '3.96 百万 × 8', '31.68'],
          ['固定费', '1 个月 × 12', '12.00'], ['抵扣', '本月适用', '−5.00'], ['应付', '63.36 + 12 − 5', '70.36'],
        ],
        sources: [['Gemini 计费项目与单位', pricing]],
      },
      {
        id: 'difference', heading: '发票多出 US$3.20，怎么查？', reconciliation: true,
        text: [
          '用发票金额减去应付金额。US$73.56 − US$70.36 = US$3.20。正数表示发票金额偏高，负数表示偏低。假如供应商确认另一个项目 B 有 40 万个输出 Token 按相同单价计费，0.4 × US$8 正好能解释这笔差额。',
          '金额相同只是线索。确认项目 B 属于这张发票和同一账期后，把用量费改成 66.56，差额就会归零。金额单位为美元，抵扣金额请填正数。计算仅在浏览器中进行，下载文件只含原始示例。',
        ],
      },
      {
        id: 'query', heading: '还有差额，怎么向供应商核实？',
        text: ['如果项目 B 不在采购范围内，保留原对账记录。向供应商核实时，只需提供必要的汇总数据。'],
        steps: [
          '列出账期、时区、发票参考编号、合同币种和适用项目。',
          '分列预期和实际收费，请对方指出 US$3.20 对应的项目、用量和单价。',
          '收到回复后，记录调整依据、负责人和应在哪一期核对更正。不用附上原始提示词或 API 密钥。',
        ],
      },
    ],
  },
  en: {
    topic: 'Billing',
    alt: 'Three itemised statements with one line highlighted for comparison',
    summary: 'Why does a US$73.56 invoice exceed a US$70.36 estimate? Trace the US$3.20 gap across projects, dates and credits with a sample AI API bill and CSV.',
    sections: [
      {
        id: 'period', heading: 'Which records cover the same month?',
        text: [
          'Start with the usage export, the rates in force during the billing period and the invoice. Ask for project IDs, model versions, billing units and a time zone. Finance can match the invoice number to the payment record while engineering checks usage by project.',
          'OpenAI’s API dashboard, for example, shows times in UTC and lets you filter by project. A request at 2 am on 1 November in Hong Kong falls at 6 pm on 31 October UTC. If the contract uses UTC months, that request belongs on the October bill. Align both ends of the reporting period before adding up the rows.',
        ],
        sources: [['OpenAI dashboard time zone and project filters', usage], ['Hong Kong Observatory time zones', zones]],
      },
      {
        id: 'statement', heading: 'What should the invoice total be?',
        text: [
          'Suppose support project A used one model in November. Each million input tokens costs US$2 and each million output tokens costs US$8. Add a US$12 monthly fee and deduct a US$5 credit. This fictional example uses US dollars and excludes tax and currency conversion.',
          'Check your rate card for separate cache, batch and tool charges. Assign each unit to the right price before adding it to the bill. The Gemini pricing tables illustrate how billing units can differ.',
        ],
        table: [
          ['Project A', 'Calculation', 'Amount (USD)'],
          ['Input', '15.84 million × 2', '31.68'], ['Output', '3.96 million × 8', '31.68'],
          ['Fixed fee', '1 month × 12', '12.00'], ['Credit', 'Applied this month', '−5.00'], ['Expected', '63.36 + 12 − 5', '70.36'],
        ],
        sources: [['Gemini billable items and units', pricing]],
      },
      {
        id: 'difference', heading: 'Where did the extra US$3.20 come from?', reconciliation: true,
        text: [
          'Subtract the expected total from the invoice. US$73.56 − US$70.36 = US$3.20. A positive gap means the invoice is higher. A negative gap means it is lower. If a second project B used 400,000 output tokens at the same rate, 0.4 × US$8 would explain the difference.',
          'An exact match is a clue. Confirm that project B belongs on this invoice for this period. Then change usage to 66.56 and the difference drops to zero. Enter credits as positive amounts in US dollars. Calculations stay in your browser. The download contains only the original example.',
        ],
      },
      {
        id: 'query', heading: 'What if the figures still disagree?',
        text: ['If the order excludes project B, keep the original comparison. Send the supplier only the totals needed to investigate.'],
        steps: [
          'List the period, time zone, invoice reference, currency and projects covered by the order.',
          'Show both totals and ask which project, quantity and rate account for the US$3.20.',
          'Record the explanation, who will resolve it and which statement should carry any adjustment. Leave prompts and API keys out of the message.',
        ],
      },
    ],
  },
};
