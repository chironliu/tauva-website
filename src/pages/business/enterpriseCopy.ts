import type { Locale } from '../../i18n';
import type { Heading, Pair } from './shared';

interface EnterpriseCopy {
  hero: Heading;
  consult: string;
  process: Heading;
  steps: Pair[];
  example: {
    title: string;
    context: string;
    columns: Heading;
    rows: Heading[];
    note: string;
    links: [string, string, string, string];
    hint: string;
  };
  offer: Heading;
  features: Pair[];
  faq: Heading;
  answers: Pair[];
  inquiry: [string, string, string, string, string, string];
}

export const enterpriseCopy: Record<Locale, EnterpriseCopy> = {
  'zh-CN': {
    hero: ['企业 AI 模型 API', '采购、报价与部署', '告诉 Tauva 你的应用场景、模型和预计用量。我们会与你核对高峰容量、项目权限和开票要求，准备报价与接入方案。'],
    consult: '获取定制方案',
    process: ['高效透明的', '合作路径', '从初步沟通到技术接入，每一步都有明确的交付内容。商务与技术团队共同跟进，让采购进度清晰可见。'],
    steps: [
      ['填写定制需求', '通过表单或邮件告诉我们企业名称、预计用量和业务场景。'],
      ['方案与报价', '结合模型选择和流量峰值，制定分档报价与技术接入方案。'],
      ['合同与付款', '确认报价和服务范围，签署采购合同，约定结算方式及开票安排。'],
      ['技术接入', '分配 API 密钥和团队权限，协助完成联调和上线前测试。'],
    ],
    example: {
      title: '企业 AI API 询价要准备什么？',
      context: '假设 10 名客服在同一分钟内各发出 3 次请求，每次平均输入 800 个 Token、输出 200 个。用下面的算法估算峰值，另附每月总用量和目标模型。',
      columns: ['峰值指标', '计算方法', '每分钟需求'],
      rows: [
        ['请求次数', '10 × 3', '30 RPM'],
        ['输入 Token', '30 × 800', '24,000 TPM'],
        ['输出 Token', '30 × 200', '6,000 TPM'],
      ],
      note: '示例合计每分钟 30,000 个 Token。实际输入和输出限额可能分别计算，同时处理的请求数还取决于调用耗时。请另列结算地区、日志保留期限和数据处理要求。',
      links: ['计算每月费用', '核对 RPM 和 TPM', '复制询价模板', '核对月度账单'],
      hint: '应用场景、模型版本、月用量、峰值 RPM、输入和输出 TPM、开票地区及数据要求',
    },
    offer: ['专为严苛业务', '场景设计', '从并发请求的分配到业务数据的保护，按实际需求规划企业级 AI 架构。'],
    features: [
      ['高并发与稳定支持', '按请求峰值评估并发限额，利用负载均衡减少请求拥堵和超时。'],
      ['企业级数据隐私与安全', '明确数据的处理范围、加密方式和日志保留期限，按项目隔离访问权限。'],
      ['灵活结算与开票', '按团队用量和采购周期匹配报价，提前确认对公付款和发票要求。'],
      ['多项目与多账号管理', '为不同部门和项目分配独立密钥、权限及用量限额，便于分别核算成本。'],
    ],
    faq: ['企业采购', '常见问题', '需要技术选型建议、大额采购报价或私有化部署方案？与我们的团队讨论您的计划。'],
    answers: [
      ['4 周 API 试点怎样验收？', '示例计划为第一周用 20 条去标识化请求建立基准，第二周验证项目密钥和读取权限，第三周记录高峰延迟、错误和实际用量，第四周交付费用对照表和回退清单。实际日期和验收阈值由双方确认。'],
      ['团队采购有哪些专属支持？', '可根据调用规模评估并发需求、团队权限、结算方式与技术支持范围，并写入采购方案。'],
      ['如何开具企业发票？', '请在询价时说明开票地区、发票类型与抬头要求，商务团队将在签约前确认可提供的票据及出具时间。'],
      ['什么是对公转账？需要签署合同吗？', '对公转账是企业账户之间的付款。采购合同会列明收款主体、付款周期与服务范围，付款前请核对合同信息。'],
      ['我的业务并发请求量很大，支持提额吗？', '请提供目标模型、每分钟请求数（RPM）及每分钟词元数（TPM），以便评估可用容量和扩容安排。'],
      ['平台计费方式是怎么样的？', '模型、输入和输出用量、部署方式都会影响费用。我们会在报价中分别列出单价、计量单位与结算周期。'],
      ['如何保护业务数据？', '请告知数据存储区域、日志保留和访问控制要求。具体数据处理方式以双方签署的协议为准，请勿在咨询中提供密钥或业务原始数据。'],
    ],
    inquiry: ['返回企业采购', '企业采购', '填写企业名称、工作邮箱和预计用量。表单会生成邮件草稿，请在邮件应用中确认并发送。请勿填写 API 密钥或客户原始数据。', '企业名称', '工作邮箱', '采购需求与预计用量'],
  },
  'zh-HK': {
    hero: ['企業 AI 模型 API', '採購、報價與部署', '告訴 Tauva 你的應用場景、模型及預計用量。我們會與你核對繁忙時段的容量、項目權限及發票要求，準備報價與接入方案。'],
    consult: '索取專屬方案',
    process: ['高效透明的', '合作流程', '從初步商討到技術接入，每一步都有清晰的交付內容。商務及技術團隊共同跟進，讓您隨時掌握採購進度。'],
    steps: [
      ['填寫採購需求', '透過表格或電郵告知我們公司名稱、預計用量及應用場景。'],
      ['方案與報價', '根據所選模型及繁忙時段流量，擬訂分級報價與技術接入方案。'],
      ['合約與付款', '確認報價及服務範圍，簽訂採購合約，議定結算方式及發票安排。'],
      ['技術接入', '分配 API 密鑰及團隊權限，協助完成整合及上線前測試。'],
    ],
    example: {
      title: '企業 AI API 詢價要準備甚麼？',
      context: '假設 10 名客服在同一分鐘內各發出 3 次請求，每次平均輸入 800 個 Token、輸出 200 個。用以下算法估算繁忙時段的需求，另附每月總用量和目標模型。',
      columns: ['高峰指標', '計算方法', '每分鐘需求'],
      rows: [
        ['請求次數', '10 × 3', '30 RPM'],
        ['輸入 Token', '30 × 800', '24,000 TPM'],
        ['輸出 Token', '30 × 200', '6,000 TPM'],
      ],
      note: '示例合計每分鐘 30,000 個 Token。實際輸入和輸出限額可能分開計算，同時處理的請求數亦視乎每次呼叫所需時間。請另列結算地區、日誌保留期限及資料處理要求。',
      links: ['計算每月費用', '核對 RPM 和 TPM', '複製詢價範本', '核對月結單'],
      hint: '應用場景、模型版本、每月用量、高峰 RPM、輸入及輸出 TPM、發票地區及資料要求',
    },
    offer: ['專為嚴苛業務', '場景設計', '從並發請求的分配到業務資料的保護，按實際需求規劃企業級 AI 架構。'],
    features: [
      ['高並發與穩定支援', '按繁忙時段的需求評估並發限額，利用負載平衡減少請求擠塞和逾時。'],
      ['企業級資料私隱與安全', '釐清資料的處理範圍、加密方式及日誌保留期限，按項目劃分存取權限。'],
      ['靈活結算與發票安排', '按團隊用量和採購週期提供報價，預先確認公司付款及發票要求。'],
      ['多項目與多帳戶管理', '為不同部門及項目分配獨立密鑰、權限及用量限額，方便分別計算成本。'],
    ],
    faq: ['企業採購', '常見問題', '需要技術選型建議、大額採購報價或私有化部署方案？歡迎與我們的團隊商討您的計劃。'],
    answers: [
      ['4 週 API 試行如何驗收？', '示例計劃為首週以 20 筆已去識別的請求建立基準，第二週驗證項目密鑰及讀取權限，第三週記錄高峰延遲、錯誤及實際用量，第四週交付費用對照表及還原清單。實際日期及驗收門檻由雙方確認。'],
      ['團隊採購有哪些專屬支援？', '我們可按使用規模評估並發需求、團隊權限、結算方式及技術支援範圍，並列入採購方案。'],
      ['如何取得企業發票？', '請於查詢報價時說明發票地區、類別及抬頭要求，商務團隊會在簽約前確認可提供的單據及簽發時間。'],
      ['甚麼是公司轉帳？需要簽訂合約嗎？', '公司轉帳指公司銀行帳戶之間的付款。採購合約會列明收款機構、付款週期及服務範圍，付款前請核對合約資料。'],
      ['如何提高並發請求限額？', '請提供目標模型、每分鐘請求數（RPM）及每分鐘詞元數（TPM），方便我們評估可用容量及擴充安排。'],
      ['平台如何收費？', '模型、輸入及輸出用量、部署方式均會影響費用。報價會分別列出單價、計量單位及結算週期。'],
      ['如何保護業務資料？', '請告知資料儲存地區、日誌保留及存取控制要求。具體資料處理方式以雙方簽訂的協議為準，查詢時請勿提供密鑰或業務原始資料。'],
    ],
    inquiry: ['返回企業採購', '企業採購', '填寫公司名稱、工作電郵及預計用量。表格會建立電郵草稿，請在電郵程式內確認並寄出。請勿填寫 API 密鑰或客戶原始資料。', '公司名稱', '工作電郵', '採購需求與預計用量'],
  },
  en: {
    hero: ['Enterprise AI APIs', 'Procurement and deployment', 'Share your use case, preferred models and estimated usage. Tauva will review peak capacity, project access and invoicing needs with you to prepare a quote and integration plan.'],
    consult: 'Request a proposal',
    process: ['A clear path ', 'to deployment', 'Our commercial and engineering teams work with you from the first conversation to the final integration test.'],
    steps: [
      ['Describe your needs', 'Share your company name, expected usage and the problem you want to solve.'],
      ['Review your proposal', 'We prepare pricing tiers and an integration plan based on your models and peak traffic.'],
      ['Agree on terms', 'Confirm the scope and pricing, sign the contract and arrange payment and invoicing.'],
      ['Connect your systems', 'Set up API keys and team permissions, then test the integration before launch.'],
    ],
    example: {
      title: 'What should you include in an AI API quote request?',
      context: 'Suppose 10 support agents each make three calls in the same minute. A call averages 800 input tokens and 200 output tokens. Estimate peak demand as shown below and include your monthly usage and target model.',
      columns: ['Peak metric', 'Calculation', 'Per minute'],
      rows: [
        ['Requests', '10 × 3', '30 RPM'],
        ['Input tokens', '30 × 800', '24,000 TPM'],
        ['Output tokens', '30 × 200', '6,000 TPM'],
      ],
      note: 'The example totals 30,000 tokens per minute. Input and output limits may apply separately. Concurrent demand also depends on call duration. Specify your billing region, log retention and data handling requirements.',
      links: ['Estimate monthly cost', 'Check RPM and TPM', 'Copy a quote request', 'Reconcile an invoice'],
      hint: 'Use case, model version, monthly volume, peak RPM, input and output TPM, billing region and data requirements',
    },
    offer: ['Built for ', 'demanding workloads', 'Plan around the way your applications handle traffic and sensitive data.'],
    features: [
      ['Peak traffic support', 'Size concurrency limits for peak demand and use load balancing to reduce queues and timeouts.'],
      ['Data privacy and security', 'Define data handling, encryption and log retention requirements. Separate permissions by project.'],
      ['Flexible billing', 'Match pricing to your volume and budget cycle. Agree on company payments and invoicing up front.'],
      ['Projects and accounts', 'Assign keys, permissions and usage limits by team to track costs independently.'],
    ],
    faq: ['Enterprise procurement ', 'FAQ', 'Talk to us about model selection, volume pricing or private deployment.'],
    answers: [
      ['How would a four-week API pilot work?', 'In this example, baseline 20 de-identified requests in week one. Verify project keys and read permissions in week two. Record peak latency, errors and usage in week three. Deliver a cost comparison and rollback checklist in week four. Agree dates and acceptance criteria for each project.'],
      ['What support is available for teams?', 'We can evaluate concurrency, permissions, billing and technical support for your workload and include them in the proposal.'],
      ['How do we get a company invoice?', 'Tell us the billing region, invoice type and legal name you need. We will confirm document availability and timing before you sign.'],
      ['How do bank transfers and contracts work?', 'A corporate transfer moves funds between business bank accounts. Check the recipient, payment schedule and scope of service in the agreement before paying.'],
      ['Can we increase our concurrency limits?', 'Share your target models, requests per minute (RPM) and tokens per minute (TPM). We will review capacity and scaling options.'],
      ['How is usage billed?', 'Costs vary by model, input and output volume, and deployment type. The quote will set out unit prices, billing units and the settlement cycle.'],
      ['How is our data protected?', 'Tell us about your data residency, retention and access requirements. Your agreement governs data handling. Please leave out credentials and raw business data from inquiries.'],
    ],
    inquiry: ['Back to enterprise', 'Enterprise procurement', 'Enter your company, work email and expected usage. Review and send the draft in your email app. Leave out API keys and raw customer data.', 'Company name', 'Work email', 'Requirements and expected usage'],
  },
};
