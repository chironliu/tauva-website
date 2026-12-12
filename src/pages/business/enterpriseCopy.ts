import type { Locale } from '../../i18n';
import type { Heading, Metric, Pair } from './shared';

interface EnterpriseCopy {
  hero: Heading;
  consult: string;
  models: string;
  process: Heading;
  steps: Pair[];
  impact: Heading;
  metrics: Metric[];
  offer: Heading;
  features: Pair[];
  faq: Heading;
  answers: Pair[];
  inquiry: [string, string, string, string, string, string];
}

export const enterpriseCopy: Record<Locale, EnterpriseCopy> = {
  'zh-CN': {
    hero: ['企业级专属', 'AI 采购与部署方案', '为团队客户提供可靠的模型接口、灵活的账号管理、企业结算服务与更高的并发限额，满足业务增长过程中的稳定与安全需求。'],
    consult: '获取定制方案', models: '查看模型',
    process: ['高效透明的', '合作路径', '从初步沟通到技术接入，每一步都有明确的交付内容。商务与技术团队共同跟进，让采购进度清晰可见。'],
    steps: [
      ['填写定制需求', '通过表单或邮件告诉我们企业名称、预计用量和业务场景。'],
      ['方案与报价', '结合模型选择和流量峰值，制定分档报价与技术接入方案。'],
      ['合同与付款', '确认报价和服务范围，签署采购合同，约定结算方式及开票安排。'],
      ['技术接入', '分配 API 密钥和团队权限，协助完成联调和上线前测试。'],
    ],
    impact: ['从团队试用到', '规模化调用', '统一规划模型接入、使用权限和费用管理。'],
    metrics: [[1, '企业接入方案'], [3, '规划重点'], [4, '采购与部署步骤']],
    offer: ['专为严苛业务', '场景设计', '从并发请求的分配到业务数据的保护，按实际需求规划企业级 AI 架构。'],
    features: [
      ['高并发与稳定支持', '按请求峰值评估并发限额，利用负载均衡减少请求拥堵和超时。'],
      ['企业级数据隐私与安全', '明确数据的处理范围、加密方式和日志保留期限，按项目隔离访问权限。'],
      ['灵活结算与开票', '按团队用量和采购周期匹配报价，提前确认对公付款和发票要求。'],
      ['多项目与多账号管理', '为不同部门和项目分配独立密钥、权限及用量限额，便于分别核算成本。'],
    ],
    faq: ['升级您的', '企业 AI 能力', '需要技术选型建议、大额采购报价或私有化部署方案？与我们的团队讨论您的计划。'],
    answers: [
      ['团队采购有哪些专属支持？', '可根据调用规模评估并发需求、团队权限、结算方式与技术支持范围，并写入采购方案。'],
      ['如何开具企业发票？', '请在询价时说明开票地区、发票类型与抬头要求，商务团队将在签约前确认可提供的票据及出具时间。'],
      ['什么是对公转账？需要签署合同吗？', '对公转账是企业账户之间的付款。采购合同会列明收款主体、付款周期与服务范围，付款前请核对合同信息。'],
      ['我的业务并发请求量很大，支持提额吗？', '请提供目标模型、每分钟请求数（RPM）及每分钟词元数（TPM），以便评估可用容量和扩容安排。'],
      ['平台计费方式是怎么样的？', '模型、输入和输出用量、部署方式都会影响费用。我们会在报价中分别列出单价、计量单位与结算周期。'],
      ['如何保护业务数据？', '请告知数据存储区域、日志保留和访问控制要求。具体数据处理方式以双方签署的协议为准，请勿在咨询中提供密钥或业务原始数据。'],
    ],
    inquiry: ['返回企业采购', '企业采购', '请介绍您的业务场景、计划使用的模型和预计用量，以便我们准备报价与接入建议。', '企业名称', '工作邮箱', '采购需求与预计用量'],
  },
  'zh-HK': {
    hero: ['企業級專屬', 'AI 採購與部署方案', '為團隊提供可靠的模型介面、靈活的帳戶管理、企業結算服務與更高的並發限額，配合業務增長對穩定性與安全的需求。'],
    consult: '索取專屬方案', models: '查看模型',
    process: ['高效透明的', '合作流程', '從初步商討到技術接入，每一步都有清晰的交付內容。商務及技術團隊共同跟進，讓您隨時掌握採購進度。'],
    steps: [
      ['填寫採購需求', '透過表格或電郵告知我們公司名稱、預計用量及應用場景。'],
      ['方案與報價', '根據所選模型及繁忙時段流量，擬訂分級報價與技術接入方案。'],
      ['合約與付款', '確認報價及服務範圍，簽訂採購合約，議定結算方式及發票安排。'],
      ['技術接入', '分配 API 密鑰及團隊權限，協助完成整合及上線前測試。'],
    ],
    impact: ['從團隊試用到', '大規模應用', '統一規劃模型接入、使用權限及費用管理。'],
    metrics: [[1, '企業接入方案'], [3, '規劃重點'], [4, '採購與部署步驟']],
    offer: ['專為嚴苛業務', '場景設計', '從並發請求的分配到業務資料的保護，按實際需求規劃企業級 AI 架構。'],
    features: [
      ['高並發與穩定支援', '按繁忙時段的需求評估並發限額，利用負載平衡減少請求擠塞和逾時。'],
      ['企業級資料私隱與安全', '釐清資料的處理範圍、加密方式及日誌保留期限，按項目劃分存取權限。'],
      ['靈活結算與發票安排', '按團隊用量和採購週期提供報價，預先確認公司付款及發票要求。'],
      ['多項目與多帳戶管理', '為不同部門及項目分配獨立密鑰、權限及用量限額，方便分別計算成本。'],
    ],
    faq: ['提升您的', '企業 AI 能力', '需要技術選型建議、大額採購報價或私有化部署方案？歡迎與我們的團隊商討您的計劃。'],
    answers: [
      ['團隊採購有哪些專屬支援？', '我們可按使用規模評估並發需求、團隊權限、結算方式及技術支援範圍，並列入採購方案。'],
      ['如何取得企業發票？', '請於查詢報價時說明發票地區、類別及抬頭要求，商務團隊會在簽約前確認可提供的單據及簽發時間。'],
      ['甚麼是公司轉帳？需要簽訂合約嗎？', '公司轉帳指公司銀行帳戶之間的付款。採購合約會列明收款機構、付款週期及服務範圍，付款前請核對合約資料。'],
      ['如何提高並發請求限額？', '請提供目標模型、每分鐘請求數（RPM）及每分鐘詞元數（TPM），方便我們評估可用容量及擴充安排。'],
      ['平台如何收費？', '模型、輸入及輸出用量、部署方式均會影響費用。報價會分別列出單價、計量單位及結算週期。'],
      ['如何保護業務資料？', '請告知資料儲存地區、日誌保留及存取控制要求。具體資料處理方式以雙方簽訂的協議為準，查詢時請勿提供密鑰或業務原始資料。'],
    ],
    inquiry: ['返回企業採購', '企業採購', '請介紹您的應用場景、計劃使用的模型及預計用量，方便我們準備報價及接入建議。', '公司名稱', '工作電郵', '採購需求與預計用量'],
  },
  en: {
    hero: ['Enterprise AI', 'Procurement & deployment', 'Bring model access, account management, billing and concurrency planning together as your team grows.'],
    consult: 'Request a proposal', models: 'Explore models',
    process: ['A clear path ', 'to deployment', 'Our commercial and engineering teams work with you from the first conversation to the final integration test.'],
    steps: [
      ['Describe your needs', 'Share your company name, expected usage and the problem you want to solve.'],
      ['Review your proposal', 'We prepare pricing tiers and an integration plan based on your models and peak traffic.'],
      ['Agree on terms', 'Confirm the scope and pricing, sign the contract and arrange payment and invoicing.'],
      ['Connect your systems', 'Set up API keys and team permissions, then test the integration before launch.'],
    ],
    impact: ['From a team pilot ', 'to production', 'Plan model access, permissions and costs together.'],
    metrics: [[1, 'Integration plan'], [3, 'Planning priorities'], [4, 'Steps to deployment']],
    offer: ['Built for ', 'demanding workloads', 'Plan around the way your applications handle traffic and sensitive data.'],
    features: [
      ['Peak traffic support', 'Size concurrency limits for peak demand and use load balancing to reduce queues and timeouts.'],
      ['Data privacy and security', 'Define data handling, encryption and log retention requirements. Separate permissions by project.'],
      ['Flexible billing', 'Match pricing to your volume and budget cycle. Agree on company payments and invoicing up front.'],
      ['Projects and accounts', 'Assign keys, permissions and usage limits by team to track costs independently.'],
    ],
    faq: ['Plan your ', 'enterprise AI rollout', 'Talk to us about model selection, volume pricing or private deployment.'],
    answers: [
      ['What support is available for teams?', 'We can evaluate concurrency, permissions, billing and technical support for your workload and include them in the proposal.'],
      ['How do we get a company invoice?', 'Tell us the billing region, invoice type and legal name you need. We will confirm document availability and timing before you sign.'],
      ['How do bank transfers and contracts work?', 'A corporate transfer moves funds between business bank accounts. Check the recipient, payment schedule and scope of service in the agreement before paying.'],
      ['Can we increase our concurrency limits?', 'Share your target models, requests per minute (RPM) and tokens per minute (TPM). We will review capacity and scaling options.'],
      ['How is usage billed?', 'Costs vary by model, input and output volume, and deployment type. The quote will set out unit prices, billing units and the settlement cycle.'],
      ['How is our data protected?', 'Tell us about your data residency, retention and access requirements. Your agreement governs data handling. Please leave out credentials and raw business data from inquiries.'],
    ],
    inquiry: ['Back to enterprise', 'Enterprise procurement', 'Tell us about your use case, preferred models and expected usage so we can prepare a quote and integration plan.', 'Company name', 'Work email', 'Requirements and expected usage'],
  },
};
