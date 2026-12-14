import type { Locale } from '../../i18n/routes';
import type { Article } from './types';

const claude = 'https://platform.claude.com/docs/en/api/rate-limits';
const gemini = 'https://ai.google.dev/gemini-api/docs/rate-limits';
const openai = 'https://developers.openai.com/api/docs/guides/rate-limits';
const backoff = 'https://help.openai.com/en/articles/5955604-troubleshooting-api-rate-limits-and-429-errors';

export const limits: Record<Locale, Article> = {
  'zh-HK': {
    topic: '工程實務',
    alt: '藍色光線扭成螺旋隧道',
    summary: '明明每分鐘只發出 40 次請求，為何仍會收到 HTTP 429？用一批客服工單對照 RPM、TPM 和並行請求數，判斷應該調整排程、縮短輸入，還是申請更高配額。',
    sections: [
      {
        id: 'limits', heading: '哪一項限額先用盡？',
        text: [
          '先讀取 429 回應內的錯誤類型與限額名稱。假設某專案每分鐘可發出 60 次請求，輸入上限為每分鐘 30,000 個 Token。若客服系統在同一計量視窗送出 40 張工單，每張輸入 1,000 個 Token，請求數仍有餘額，輸入量卻已超標。',
          '以下用固定一分鐘視窗示範。實際以供應商的模型、服務等級及計量方式為準。',
        ],
        table: [['指標', '這批工單的需求', '示例上限'], ['RPM（每分鐘請求）', '40', '60'], ['輸入 TPM（每分鐘 Token）', '40,000', '30,000'], ['同時處理中的請求', '視發送時間與耗時而定', '獨立核對']],
        sources: [['Gemini 各項配額的定義', gemini], ['Claude 的輸入與輸出限額', claude]],
      },
      {
        id: 'peak', heading: '怎樣把每分鐘用量換成排程？',
        text: [
          '在這個簡化例子，每分鐘最多處理 30,000 ÷ 1,000 = 30 張工單。假設每張耗時 4 秒，且沒有其他流量，每隔 2 秒送出一張，穩定時約有兩張同時處理。若在整分鐘開始時一次送出 30 張，瞬間便可能有 30 張同時處理。',
          '兩種排程的每分鐘總量相同，但部分服務會在更短的時段執行限額。實際工單長短不一，排程應預留餘量。遇到長對話時，先按預計輸入量扣減可用額度，再決定何時發送。',
        ],
        sources: [['Claude 對短時流量高峰的說明', claude]],
      },
      {
        id: 'retry', heading: '收到 429，何時才應重試？',
        text: ['從同一專案的一次失敗請求開始，記錄時間、模型、請求識別碼、錯誤代碼及可用的重設時間。排查紀錄毋須包含 API 金鑰或客戶對話。'],
        steps: [
          '若錯誤指向結餘、付款或支出上限，暫停自動重試，先處理賬戶或預算問題。',
          '若屬短期限流，優先遵從 Retry-After 或供應商提供的等待時間。沒有指示時，逐次延長等待時間並加入隨機延遲。',
          '設定重試次數和總等候上限。重送前確認不會重複寄信或建立訂單，超時後交由隊列或人員處理。',
          '核對其他服務是否共用專案或模型配額。將背景批次錯開，再觀察互動請求的 429 比例及等候時間。',
        ],
        sources: [['OpenAI 的共享限額說明', openai], ['OpenAI 的 429 排查建議', backoff]],
      },
      {
        id: 'request', heading: '申請提高配額時要提供甚麼？',
        text: ['從繁忙時段抽取連續數分鐘，分別列出首次請求、重試、輸入與輸出 Token、最高並行數及可接受的等候時間。若每分鐘必須處理 40 張示例工單，便要先確認至少 40,000 輸入 TPM 的需求。單獨調高 RPM 無法補足這一差額。'],
      },
    ],
  },
  'zh-CN': {
    topic: '工程实践',
    alt: '蓝色光线扭成螺旋隧道',
    summary: '明明每分钟只发出 40 次请求，为什么仍会收到 HTTP 429？用一批客服工单对照 RPM、TPM 和并发数，判断应该调整调度、缩短输入，还是申请更高配额。',
    sections: [
      {
        id: 'limits', heading: '哪一项额度先用完？',
        text: [
          '先读取 429 响应中的错误类型和限额名称。假设某项目每分钟可发出 60 次请求，输入上限为每分钟 30,000 个 Token。若客服系统在同一计量窗口发出 40 张工单，每张输入 1,000 个 Token，请求次数还有余额，输入量却已超标。',
          '下面用固定的一分钟窗口演示。实际以供应商的模型、服务等级和计量方式为准。',
        ],
        table: [['指标', '这批工单的需求', '示例上限'], ['RPM（每分钟请求）', '40', '60'], ['输入 TPM（每分钟 Token）', '40,000', '30,000'], ['并发请求数', '取决于发送时间和耗时', '单独核对']],
        sources: [['Gemini 各项配额的定义', gemini], ['Claude 的输入和输出限额', claude]],
      },
      {
        id: 'peak', heading: '怎样用每分钟的限额安排请求？',
        text: [
          '在这个简化的例子里，每分钟最多处理 30,000 ÷ 1,000 = 30 张工单。假设每张耗时 4 秒，且没有其他流量，每隔 2 秒发一张，稳定时约有两张同时处理。若在整分钟开始时一次发出 30 张，瞬间就可能有 30 张同时处理。',
          '两种调度的每分钟总量相同，但部分服务会在更短的时间内执行限额。实际工单长短不一，调度时应预留余量。遇到长对话时，先按预计输入量扣减可用额度，再决定何时发送。',
        ],
        sources: [['Claude 对短时流量高峰的说明', claude]],
      },
      {
        id: 'retry', heading: '收到 429，什么时候应该重试？',
        text: ['从同一项目的一次失败请求开始，记录时间、模型、请求 ID、错误代码及可用的重置时间。排查记录无需包含 API 密钥或客户对话。'],
        steps: [
          '若错误指向余额、付款或支出上限，暂停自动重试，先处理账户或预算问题。',
          '若属于短期限流，优先遵守 Retry-After 或供应商提供的等待时间。没有提示时，逐次延长等待时间并加入随机延迟。',
          '设置重试次数和总等待上限。重发前确认不会重复发邮件或创建订单，超时后交由队列或人工处理。',
          '核对其他服务是否共用项目或模型配额。将后台批处理错开，再观察交互请求的 429 比例和等待时间。',
        ],
        sources: [['OpenAI 的共享限额说明', openai], ['OpenAI 的 429 排查建议', backoff]],
      },
      {
        id: 'request', heading: '申请提高配额时要提供什么？',
        text: ['从繁忙时段抽取连续几分钟，分别列出首次请求、重试、输入和输出 Token、最高并发数及可接受的等待时间。若每分钟必须处理 40 张示例工单，就需要先确认至少 40,000 输入 TPM 的需求。单独调高 RPM 无法补足这个差额。'],
      },
    ],
  },
  en: {
    topic: 'Engineering',
    alt: 'A tunnel of spiralling blue lines',
    summary: 'Why can 40 requests a minute trigger HTTP 429? Check RPM, TPM and concurrency with a support queue example and decide when to retry.',
    sections: [
      {
        id: 'limits', heading: 'Which limit runs out first?',
        text: [
          'Read the error type and the name of the limit in the 429 response. Imagine a project with a ceiling of 60 requests per minute and 30,000 input tokens per minute. Sending 40 support tickets of 1,000 input tokens each within the same window exceeds the input allowance with 20 requests to spare.',
          'This example uses a fixed one-minute window. Check the model, tier and counting method on your own account.',
        ],
        table: [['Metric', 'Batch demand', 'Example limit'], ['Requests per minute (RPM)', '40', '60'], ['Input tokens per minute (TPM)', '40,000', '30,000'], ['Concurrent requests', 'Depends on timing and duration', 'Check separately']],
        sources: [['Gemini quota dimensions', gemini], ['Claude input and output limits', claude]],
      },
      {
        id: 'peak', heading: 'How should you schedule that queue?',
        text: [
          'The input budget fits 30,000 ÷ 1,000 = 30 tickets per minute. Assume each request takes four seconds and the queue is the only traffic. Start one every two seconds and about two requests are in flight at steady state. Start all 30 together and you could have 30 in flight at once.',
          'Both schedules send the same volume per minute. Some providers enforce limits over shorter intervals. Leave room for ticket length to vary. For longer conversations, reserve the estimated input tokens before admitting the next ticket.',
        ],
        sources: [['Claude guidance on short bursts', claude]],
      },
      {
        id: 'retry', heading: 'When should a 429 be retried?',
        text: ['Start with one failed call. Log the time, model, request ID, error code and any reset time. Keep API keys and customer conversations out of the diagnostic log.'],
        steps: [
          'If the error identifies a balance, billing or spending cap, pause automatic retries and resolve the account issue first.',
          'For a transient rate limit, respect Retry-After or the provider’s suggested delay. Otherwise use exponential backoff with random jitter.',
          'Cap attempts and total wait time. Ensure replay cannot send a second email or create another order. Route expired work to a queue or a person.',
          'Check whether other workloads share the project or model allowance. Move background jobs away from busy periods and measure interactive 429 rates and wait times again.',
        ],
        sources: [['OpenAI shared limits', openai], ['OpenAI 429 troubleshooting', backoff]],
      },
      {
        id: 'request', heading: 'What evidence supports a quota request?',
        text: ['Capture consecutive minutes at peak load. Separate first attempts from retries and report input and output tokens, peak concurrency and acceptable queue time. If all 40 sample tickets must clear every minute, start with demand for at least 40,000 input TPM. A higher RPM allowance alone leaves that gap in place.'],
      },
    ],
  },
};
