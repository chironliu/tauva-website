import type { Locale } from './routes';

type FAQ = { title: string; home: [string, string][]; finance: [string, string][] };

export const faq: Record<Locale, FAQ> = {
  'zh-HK': {
    title: '常見問題',
    home: [
      ['已有 Google Workspace，如何試用 Gemini Enterprise？', '先確認產品版本和連接器所需權限，選一個測試資料夾，放入已去識別的文件。用獲授權及未獲授權的帳戶分別提問，連答案、引文和檔名一併核對。'],
      ['何時需要模型 API？', '同事只需查找文件或草擬電郵，可先試辦公助手。若每張訂單都要自動比對、傳回指定欄位和記錄錯誤，便要評估 API 接入及用量上限。'],
      ['4 週試行要準備甚麼？', '建議由一位流程負責人、一位系統管理員和一小組使用者選出 20 份已去識別樣本。先約定處理時間、漏報及誤報的驗收標準。四週是規劃示例，實際日期按項目確認。'],
      ['整合費用怎樣估算？', '分開列出軟件授權、一次性接駁與測試、每月模型用量及選用的裝置月租。提供使用人數、繁忙一分鐘的請求量及資料來源，便可按相同範圍比較報價。'],
    ],
    finance: [
      ['CastCards 如何推薦用卡？', 'CastCards 按消費類別、金額及你已有的信用卡比較預計回贈。請核對發卡行最新條款、登記要求、回贈上限及不適用項目。'],
      ['示範會讀取我的交易嗎？', '不會。頁面只以六筆虛構港元金額在瀏覽器計算。無須提供帳戶、卡號或交易紀錄。'],
      ['超過門檻是否代表有問題？', '門檻只用來決定哪些記錄需人手覆核。示範不判定欺詐、不執行交易，亦不提供投資建議。'],
    ],
  },
  'zh-CN': {
    title: '常见问题',
    home: [
      ['已有 Google Workspace，如何试用 Gemini Enterprise？', '先确认产品版本和连接器所需权限，选一个测试文件夹，放入去标识化文件。用有权限和无权限的账号分别提问，同时核对答案、引用和文件名。'],
      ['何时需要模型 API？', '同事只需查找文件或起草邮件，可以先试办公助手。如果每张订单都要自动比对、返回指定字段并记录错误，就要评估 API 接入和用量上限。'],
      ['4 周试点需要准备什么？', '建议由一位流程负责人、一位系统管理员和一小组用户选出 20 份去标识化样本。先约定处理时间、漏报和误报的验收标准。四周是规划示例，实际日期按项目确认。'],
      ['集成费用如何估算？', '分别列出软件授权、一次性接入与测试、每月模型用量和可选的设备月租。提供使用人数、高峰一分钟的请求量和数据源，就能按相同范围比较报价。'],
    ],
    finance: [
      ['CastCards 如何推荐用卡？', 'CastCards 按消费类别、金额和你已有的信用卡比较预计返现。请核对发卡行最新条款、登记要求、返现上限和排除项目。'],
      ['演示会读取我的交易吗？', '不会。页面只用六笔虚构港元金额在浏览器计算。无需提供账户、卡号或交易记录。'],
      ['超过阈值是否代表有问题？', '阈值只用来决定哪些记录需要人工复核。演示不判定欺诈、不执行交易，也不提供投资建议。'],
    ],
  },
  en: {
    title: 'Frequently asked questions',
    home: [
      ['How can a Google Workspace team try Gemini Enterprise?', 'Confirm the edition and connector permissions. Use a test folder with de-identified documents. Ask the same questions from an authorised account and a restricted one. Check answers, citations and filenames for unintended access.'],
      ['When do we need a model API?', 'Start with an office assistant for document searches or draft emails. Evaluate an API and its usage limits if an order system must check every order, return specific fields and log errors.'],
      ['What does a four-week pilot need?', 'Ask a process owner, a system administrator and a small user group to choose 20 de-identified samples. Agree on review time, missed exceptions and false alarms. Four weeks is an example schedule. Confirm dates for your project.'],
      ['How do we compare integration costs?', 'Separate software licences, one-off integration and testing, monthly model usage and optional hardware rental. Provide headcount, peak requests per minute and data sources to get comparable quotes.'],
    ],
    finance: [
      ['How does CastCards recommend a card?', 'CastCards compares estimated rewards on cards you already hold for a spending category and amount. Verify current terms, enrolment, caps and exclusions with the issuer.'],
      ['Does this demonstration access my transactions?', 'No. It uses six fictional Hong Kong dollar amounts in this browser. It needs no account details, card numbers or transaction history.'],
      ['Is every flagged transaction a problem?', 'The threshold simply determines which records go to a person for review. The example cannot identify fraud, place trades or provide investment advice.'],
    ],
  },
};
