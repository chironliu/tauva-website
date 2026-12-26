import { hostRange } from '../../pages/mac/plans';
import type { Locale } from '../../i18n/routes';

type Options = {
  title: string;
  intro: string;
  headers: string[];
  rows: [string, string, string][];
  evidence: string;
  observations: [string, string][];
};

export const options: Record<Locale, Options> = {
  'zh-HK': {
    title: '從哪裏接入 AI？',
    intro: '同一張貨單，可以先用辦公助手找出來源，再經 API 交給系統核對。只有工序需要專屬 macOS 環境時，才需要考慮租機。',
    headers: ['接入方式', '適用工作', '首輪怎樣驗收'],
    rows: [
      ['Google Workspace', '用 Gemini Enterprise 搜尋獲授權的 Drive 文件，列出條款及來源。', '用 2 個權限不同的帳戶提問，核對文件及引用。'],
      ['Microsoft 365 Copilot', '從會議記錄整理跟進事項，草擬 Outlook 電郵。', '選 1 場會議，請主持人核實負責人和限期。'],
      ['模型 API 採購', '把核對步驟接入訂單系統，將差異交給同事處理。', '用 30 筆請求測試繁忙一分鐘的用量和錯誤。'],
      ['Mac mini 遙距租用', '需要專屬 macOS 裝置執行開發工具，從現有電腦遙距操作。', '主機月租人民幣 ' + hostRange + ' 元，帳戶另計。先在 2 個時段試連。'],
    ],
    evidence: '可以自行核對的數字',
    observations: [
      ['歷史生成測試', '2026 年 12 月 12 日香港時間 08:50 至 17:00，50 次生成中有 49 次通過 HTML 和圖形檢查。這只反映該批樣本。'],
      ['每月用量試算', '假設 30 人每人每日發出 20 次請求，每月工作 22 天。以範例單價計算，13,200 次請求合共 US$63.36，可自行更改參數。'],
    ],
  },
  'zh-CN': {
    title: '从哪里接入 AI？',
    intro: '同一张货单，可以先用办公助手找到来源，再通过 API 交给系统核对。只有流程需要专属 macOS 环境时，才需要考虑租机。',
    headers: ['接入方式', '适用工作', '首轮如何验收'],
    rows: [
      ['Google Workspace', '用 Gemini Enterprise 搜索获授权的 Drive 文件，列出条款和来源。', '用 2 个权限不同的账号提问，核对文件和引用。'],
      ['Microsoft 365 Copilot', '从会议记录整理待办事项，起草 Outlook 邮件。', '选 1 场会议，请主持人核实负责人和期限。'],
      ['模型 API 采购', '把核对步骤接入订单系统，将差异交给同事处理。', '用 30 笔请求测试高峰一分钟的用量和错误。'],
      ['Mac mini 远程租用', '需要专属 macOS 设备运行开发工具，从现有电脑远程操作。', '主机月租人民币 ' + hostRange + ' 元，账号另计。先在 2 个时段试连。'],
    ],
    evidence: '可以自行核对的数字',
    observations: [
      ['历史生成测试', '2026 年 12 月 12 日香港时间 08:50 至 17:00，50 次生成中有 49 次通过 HTML 和图形检查。这只反映该批样本。'],
      ['每月用量试算', '假设 30 人每人每天发出 20 次请求，每月工作 22 天。以示例单价计算，13,200 次请求合计 US$63.36，可自行修改参数。'],
    ],
  },
  en: {
    title: 'Where should AI fit?',
    intro: 'An assistant can find the original manifest. An API can compare it with an order. Add a dedicated Mac only if the workflow needs macOS.',
    headers: ['Integration', 'When to use it', 'First acceptance check'],
    rows: [
      ['Google Workspace', 'Search permitted Drive documents with Gemini Enterprise and trace a clause to its source.', 'Ask with two accounts that have different permissions. Check the source links.'],
      ['Microsoft 365 Copilot', 'Extract actions from meeting notes and draft a follow-up in Outlook.', 'Pick one meeting. Ask the chair to check the owners and deadlines.'],
      ['Model API procurement', 'Send document checks to an order system and flag differences for staff.', 'Test 30 requests in one peak minute. Record tokens and errors.'],
      ['Remote Mac mini', 'Run development tools on a dedicated macOS desktop from your current computer.', 'Mac rental costs CNY ' + hostRange + ' a month, excluding accounts. Test the connection at two different times.'],
    ],
    evidence: 'Check the numbers',
    observations: [
      ['Historical generation tests', '49 of 50 outputs passed the HTML and graphics checks between 08:50 and 17:00 HKT on 12 December 2026. This result describes that sample only.'],
      ['Monthly budget example', '30 people × 20 requests × 22 workdays yields 13,200 requests. The sample rates yield US$63.36. Change the rates to test your own quote.'],
    ],
  },
};
