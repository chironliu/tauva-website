import type { Locale } from '../../i18n';
import type { Heading, Metric, Pair } from './shared';

interface Program {
  audience: string;
  title: string;
  description: string;
  highlight: Pair;
  benefits: string[];
  requests: string[];
}
interface PartnerCopy {
  hero: Heading;
  apply: string;
  explore: string;
  audience: Heading;
  groups: Pair[];
  impact: Heading;
  metrics: Metric[];
  routes: Heading;
  programs: [Program, Program];
  applyNow: string;
  methods: Heading;
  formats: string[];
  topics: string[];
  integration: Pair;
  channels: Pair[];
  process: Heading;
  steps: Pair[];
  submit: string;
  form: {
    back: string;
    contact: Pair;
    request: string;
    links: Pair;
    linksHint: string;
    category: string;
    categories: string[];
    size: Pair;
    language: string;
    languages: string[];
    quote: Pair;
    extra: string;
  };
}

export const partnerCopy: Record<Locale, PartnerCopy> = {
  'zh-CN': {
    hero: ['与开发者和创作者', '共建 AI 生态', '让好项目遇见更多用户，让好内容创造更多价值。面向开源项目、开发者社区、内容创作者与各类平台，开放合作。'],
    apply: '填写合作申请', explore: '了解合作方向',
    audience: ['好的合作，', '从共同的热爱开始。', '无论体量大小，只要你的项目或渠道能触达对 AI 与开发感兴趣的用户，我们都欢迎。'],
    groups: [['开源项目维护者', '与贡献者'], ['独立开发者', '开发者工具 / SaaS'], ['内容创作者', 'AI / 编程 / 效率'], ['技术社区', 'Discord / Telegram'], ['博客与媒体', 'Newsletter / 技术博客'], ['平台运营者', '导航站 / 榜单 / 聚合平台']],
    impact: ['让每一份创造，', '都有更大的回响。', '从项目支持到创作激励，与 Tauva 一起，把 AI 能力带给更多人。'],
    metrics: [[2, '合作方向'], [4, '推广方式'], [6, '合作伙伴类型']],
    routes: ['找到适合你的', '合作方向', '你专注项目与内容，我们提供支持。根据你的受众与合作形式，一起确认合适的方案。'],
    programs: [
      { audience: '面向项目 · 社区 · 平台', title: '开发者生态合作', description: '面向开源项目、开发者工具、技术社区与相关平台。我们会根据项目的影响力与合作形式，商议现金赞助或 API 额度支持。', highlight: ['让创意', '持续生长。'], benefits: ['现金赞助', 'API 额度', '联合品牌曝光'], requests: ['赞助费用', 'API 额度', '两者都需要'] },
      { audience: '面向创作者 · KOL · 媒体', title: '创作者合作', description: '面向拥有开发者、AI 用户或技术受众的创作者。我们可根据推广渠道、内容形式和实际用量，商议邀请返佣方案。', highlight: ['让影响力', '创造价值。'], benefits: ['邀请返佣', '专属推广物料', '优先技术支持'], requests: ['返佣调整', '其他合作'] },
    ],
    applyNow: '立即申请',
    methods: ['用你擅长的方式，', '连接更多可能。', '选择适合你的方式，与我们一起把 Tauva 带给更多用户。'],
    channels: [
      ['README、官网与文档露出', '在项目 README、官网、文档或推荐位展示 Tauva。'],
      ['集成与接入展示', '在项目中接入 Tauva，或提供使用示例与教程。'],
      ['内容合作', '撰写文章、制作视频、直播或评测等内容介绍 Tauva。'],
      ['社区公告与推荐', '在社区、群组或社交媒体中发布公告，分享与推荐 Tauva。'],
    ],
    integration: ['你的应用', 'AI 模型'], formats: ['文章', '视频', '直播', '评测'], topics: ['AI 开发', '工具分享', '技术交流'],
    process: ['从申请到合作，', '只需四步', '准备好项目或渠道链接、受众规模与合作想法，让我们更快了解你。'],
    steps: [
      ['提交申请', '填写合作申请表，附上你的项目或渠道链接与受众规模。'],
      ['资料审核', '我们会评估项目与受众的匹配度，讨论适合的合作方式。'],
      ['确认方案', '协商具体的赞助形式、返佣比例或 API 额度。'],
      ['开始合作', '准备好额度与推广物料，正式启动合作并持续跟进效果。'],
    ],
    submit: '提交合作申请',
    form: {
      back: '返回推广共创', contact: ['联系方式', '手机号或邮箱'], request: '希望申请哪种合作？',
      links: ['项目链接', '社交媒体链接'], linksHint: '请填写相关链接，每行一个',
      category: '项目类型', categories: ['开源项目', '开发者工具', '网站', '开发者社区', '内容平台', '其他'],
      size: ['用户 / 流量 / 社区规模', '粉丝 / 订阅 / 社区规模'], language: '首选语言', languages: ['中文', '英语', '其他'],
      quote: ['合作报价', '请填写报价或预期预算，并注明合作形式与周期'], extra: '其他想告诉我们的信息',
    },
  },
  'zh-HK': {
    hero: ['與開發者和創作者', '共建 AI 生態', '讓好項目遇見更多用戶，讓好內容創造更多價值。歡迎開源項目、開發者社群、內容創作者及各類平台與我們合作。'],
    apply: '填寫合作申請', explore: '了解合作方向',
    audience: ['好的合作，', '從共同的熱愛開始。', '無論規模大小，只要你的項目或渠道能接觸到對 AI 與開發感興趣的用戶，我們都歡迎。'],
    groups: [['開源項目維護者', '與貢獻者'], ['獨立開發者', '開發者工具 / SaaS'], ['內容創作者', 'AI / 編程 / 效率'], ['技術社群', 'Discord / Telegram'], ['網誌與媒體', '電子報 / 技術網誌'], ['平台營運者', '導航站 / 排行榜 / 聚合平台']],
    impact: ['讓每一份創作，', '都有更大的迴響。', '從項目支援到創作獎勵，與 Tauva 一起，讓更多人用上 AI。'],
    metrics: [[2, '合作方向'], [4, '推廣方式'], [6, '合作夥伴類別']],
    routes: ['找到適合你的', '合作方向', '你專注項目與內容，我們提供支援。根據你的受眾與合作形式，一起商議合適的方案。'],
    programs: [
      { audience: '面向項目 · 社群 · 平台', title: '開發者生態合作', description: '面向開源項目、開發者工具、技術社群與相關平台。我們會根據項目的影響力與合作形式，商議現金贊助或 API 額度支援。', highlight: ['讓創意', '持續生長。'], benefits: ['現金贊助', 'API 額度', '聯合品牌推廣'], requests: ['贊助費用', 'API 額度', '兩者均需要'] },
      { audience: '面向創作者 · KOL · 媒體', title: '創作者合作', description: '面向擁有開發者、AI 用戶或技術受眾的創作者。我們可根據推廣渠道、內容形式及實際用量，商議推薦佣金方案。', highlight: ['讓影響力', '創造價值。'], benefits: ['推薦佣金', '專屬推廣素材', '優先技術支援'], requests: ['佣金調整', '其他合作'] },
    ],
    applyNow: '立即申請',
    methods: ['用你擅長的方式，', '連繫更多可能。', '選擇適合你的方式，與我們一起把 Tauva 帶給更多用戶。'],
    channels: [
      ['README、官網與文件展示', '在項目 README、官網、文件或推薦位置展示 Tauva。'],
      ['整合與接入展示', '在項目中接入 Tauva，或提供使用示例與教學。'],
      ['內容合作', '撰寫文章、製作影片、直播或評測等內容介紹 Tauva。'],
      ['社群公告與推薦', '在社群、群組或社交媒體中發佈公告，分享與推薦 Tauva。'],
    ],
    integration: ['你的應用', 'AI 模型'], formats: ['文章', '影片', '直播', '評測'], topics: ['AI 開發', '工具分享', '技術交流'],
    process: ['從申請到合作，', '只需四步', '準備好項目或渠道連結、受眾規模及合作構想，讓我們更快了解你。'],
    steps: [
      ['提交申請', '填寫合作申請表，附上你的項目或渠道連結及受眾規模。'],
      ['資料審核', '我們會評估項目與受眾的匹配程度，討論合適的合作方式。'],
      ['確認方案', '商議具體的贊助形式、佣金比例或 API 額度。'],
      ['開始合作', '準備好額度與推廣素材，正式啟動合作並持續跟進成效。'],
    ],
    submit: '提交合作申請',
    form: {
      back: '返回推廣共創', contact: ['聯絡方式', '手機號碼或電郵'], request: '希望申請哪種合作？',
      links: ['項目連結', '社交媒體連結'], linksHint: '請填寫相關連結，每行一個',
      category: '項目類別', categories: ['開源項目', '開發者工具', '網站', '開發者社群', '內容平台', '其他'],
      size: ['用戶 / 流量 / 社群規模', '追蹤者 / 訂閱 / 社群規模'], language: '首選語言', languages: ['中文', '英語', '其他'],
      quote: ['合作報價', '請填寫報價或預期預算，並註明合作形式與週期'], extra: '其他想告訴我們的資料',
    },
  },
  en: {
    hero: ['Developers and creators', 'Shaping AI together', 'Help more people discover your projects and ideas. We welcome open source teams, developer communities, creators and platforms.'],
    apply: 'Apply to partner', explore: 'Explore programs',
    audience: ['Good partnerships start ', 'with shared interests.', 'If you reach people who care about AI and development, we would love to hear from you.'],
    groups: [['Open source', 'Maintainers and contributors'], ['Indie developers', 'Developer tools / SaaS'], ['Creators', 'AI / Code / Productivity'], ['Tech communities', 'Discord / Telegram'], ['Blogs and media', 'Newsletters / Tech blogs'], ['Platform operators', 'Directories / Rankings']],
    impact: ['Give your work ', 'a wider audience.', 'Bring AI to more people with project sponsorship and creator rewards from Tauva.'],
    metrics: [[2, 'Partner programs'], [4, 'Ways to collaborate'], [6, 'Partner groups']],
    routes: ['Choose your ', 'partner program', 'Focus on your project or content. Together we can plan support that fits your audience.'],
    programs: [
      { audience: 'Projects · Communities · Platforms', title: 'Developer partnerships', description: 'For open source projects, developer tools and tech communities. Discuss sponsorship or API credits based on your project and audience.', highlight: ['Give your ideas', 'room to grow.'], benefits: ['Sponsorship', 'API credits', 'Joint promotion'], requests: ['Sponsorship', 'API credits', 'Both'] },
      { audience: 'Creators · Influencers · Media', title: 'Creator partnerships', description: 'For creators who reach developers and AI users. Discuss referral commissions based on your channel, content and usage.', highlight: ['Make your reach', 'count.'], benefits: ['Referral rewards', 'Media kit', 'Priority support'], requests: ['Referral commissions', 'Other partnership'] },
    ],
    applyNow: 'Apply now',
    methods: ['Work with us ', 'on your terms.', 'Pick the format that best introduces Tauva to your audience.'],
    channels: [
      ['README, website and docs', 'Feature Tauva in your README, website, documentation or recommendations.'],
      ['Product integration', 'Connect your project to Tauva or share tutorials and examples.'],
      ['Content creation', 'Introduce Tauva in an article, video, livestream or review.'],
      ['Community posts', 'Share Tauva with your community, group or social network.'],
    ],
    integration: ['Your app', 'AI models'], formats: ['Articles', 'Videos', 'Live events', 'Reviews'], topics: ['AI development', 'Tools', 'Tech talks'],
    process: ['Four steps ', 'to a partnership', 'Gather links to your work, audience figures and ideas to help us get to know you.'],
    steps: [
      ['Apply', 'Send us your project or channel links and audience figures.'],
      ['Review', 'We assess the project and discuss how to work together.'],
      ['Agree on terms', 'Confirm sponsorship, referral rates or API credits.'],
      ['Launch', 'Prepare credits and materials, launch the project and review results.'],
    ],
    submit: 'Apply for a partnership',
    form: {
      back: 'Back to partnerships', contact: ['Contact details', 'Phone or email'], request: 'What do you want to apply for?',
      links: ['Project links', 'Social media links'], linksHint: 'One link per line',
      category: 'Project type', categories: ['Open source', 'Developer tool', 'Website', 'Developer community', 'Content platform', 'Other'],
      size: ['Users / traffic / members', 'Followers / subscribers / members'], language: 'Preferred language', languages: ['Chinese', 'English', 'Other'],
      quote: ['Proposed budget', 'Include your quote or budget, the format and timeline'], extra: 'Anything else you would like to share',
    },
  },
};
