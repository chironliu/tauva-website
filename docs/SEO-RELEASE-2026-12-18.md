# Tauva Limited（無界雲彗有限公司） 网站发布清单

2026-12-18 · [繁體中文](https://www.tauva.hk/zh-HK/) · [简体中文](https://www.tauva.hk/zh/) · [English](https://www.tauva.hk/en/)

## P0　让同一内容只有一个规范网址

| 范围 | 实施项 | 验收条件 |
| --- | --- | --- |
| 路由 | 20 种页面各生成 3 种语言，沿用既有路径和深链接 | 60 个正式地址返回 200，去尾斜杠后返回 301，查询串保留 |
| 语言 | `zh-HK`、`zh-Hans`、`en`、`x-default` 双向链接，默认指向相应繁中页面 | 每页仅一个自引用 canonical，语言切换后页面与元数据一致 |
| 抓取 | [robots.txt](https://www.tauva.hk/robots.txt) 明示搜索与 AI 代理可访问公开页，[sitemap.xml](https://www.tauva.hk/sitemap.xml) 只列规范网址 | 用 6 种 User-Agent 分别请求 robots.txt 和首页，检查 200 及正文。自定义请求头无法验证真实爬虫的来源 IP 或后续收录 |
| 发现 | [llms.txt](https://www.tauva.hk/llms.txt) 随构建生成，列出品牌、业务、地区、指南和邮箱 | 所列内部链接全部落在站点地图内，404 保留 noindex |

Cloudflare Workers 静态资源采用 `_redirects`，把已知无尾斜杠路径、显式 index.html、旧语言别名和根路径以 301 引导到对应目录。根目录另有静态预览的跳转后备页。域名和 HTTPS 规则见 [部署说明](CLOUDFLARE-HTTPS.md)。

## P0　审查金融内容和公司身份

1. [金融科技](https://www.tauva.hk/zh-HK/finance/) 撤下未经证明的交易所直连、核心数量、可用率及监管合规表述。旧的随机交易信号改用六笔虚构金额，滑动门槛只标出待人工复核的记录。
2. [CastDice](https://www.tauva.hk/zh-HK/castdice/) 归在金融科技菜单和面包屑下，保留原链接。按已有信用卡的消费类别、金额和回赠上限比较用卡。示例使用虚构参数，实际条款以发卡方为准。
3. [公司与编采原则](https://www.tauva.hk/zh-HK/about/) 统一品牌、联系信息和 Organization。商业登记号码 80422288，商业登记地址为香港九龙观塘伟业街 118 号 9 楼 2 室。关于页和页脚将它与尖沙咀弥敦道办公地区分开。联系邮箱为 Contact@tauva.hk。公司同一实体链接采用[与登记号码相符的公开目录](https://www.tempb.com/companies/tauva-limited/)，未添加未经核实的社交账号、电话或办公门牌。
4. 首页以可复查的监测记录与成本算例替代品牌标志墙。50 次历史生成测试中 49 次通过，成本计算器的 US$63.36 来自假设输入。两者均不得写成客户成效、报价或服务承诺。

## P1　以一个工作流程串联四种接入方式

[选型表](https://www.tauva.hk/zh-HK/#assistants) 采用货运单据核对示例。桌面按适用工作和验收方法比较，手机逐项阅读。

| 入口 | 试行任务 | 检查项 |
| --- | --- | --- |
| [Gemini Enterprise](https://www.tauva.hk/zh-HK/blog/gemini-vs-copilot/#google) | 从授权的 Google Drive 文件找条款 | 2 个角色核对答案、文件名和引用，记录越权结果 |
| [Microsoft 365 Copilot](https://www.tauva.hk/zh-HK/blog/gemini-vs-copilot/#microsoft) | 从会议记录拟跟进邮件 | 1 场会议由主持人复核责任人和期限 |
| [模型 API](https://www.tauva.hk/zh-HK/enterprise/) | 将结构化核对接入业务系统 | 先用 30 笔请求模拟最忙的一分钟，核对 RPM、TPM、重试和用量 |
| [Mac mini](https://www.tauva.hk/zh-HK/mac-rental/) | 仅在需要专属 macOS 时评估租用 | 对比 1 个月和 3 个月费用，按两个时段测试实际网络 |

[四周试行](https://www.tauva.hk/zh-HK/#how-it-works) 给出可调整的排期。第 1 周用 20 份去标识样本记录人工基准，第 2 周交付权限表，第 3 周并行核对遗漏与修正，第 4 周交付工时、错漏、成本和回退步骤，由业务负责人决定是否继续。

首页、API、租机和金融页分别有 4、7、8、3 组可见问答。FAQPage 读取相同数据。Service 指向统一的组织实体，内页输出 BreadcrumbList，文章保留作者、日期与来源。

## P2　获得可核查的咨询信号

1. [首页咨询](https://www.tauva.hk/zh-HK/#contact) 与[企业询价](https://www.tauva.hk/zh-HK/enterprise/?inquiry=1) 在浏览器中预览、复制及打开邮件。链接超过 1,900 字符时保留收件人和主题，提示复制正文。用户在邮件软件确认发送。没有新增收件接口、数据库或本地草稿存储。
2. 依次核对 `inquiry_click`、`inquiry_start`、`draft_prepared`、`draft_copied` 和 `mail_click`。复制和点击邮件可以分别发生。只允许事件名、页面、语言和指定套餐，不收集输入内容。邮件点击不能当作成功送达或成交。
3. 本地事件可直接检查。只有配置 `TAUVA_GA4_ID` 且用户同意后才启用对应统计。未启用分析时，不推算访客转化率。

## 发布与复查

在仓库根目录执行以下检查。使用独立构建目录，避免覆盖手工保留的文件。

```sh
npm run lint
npm test
npm run build -- --outDir "$(mktemp -d)"
```

推送 main 后由 Cloudflare Workers Builds 构建并发布。发布完成后执行 `node --import tsx scripts/verify-live.ts`。该脚本只读取公开页面，核对状态、参数、语言、结构化数据、爬虫入口和旧宣传语。浏览器另查 375px 手机菜单、语言切换、表单校验、复制、超长邮件和两种金融演示。

| 复查窗口 | 具体任务 | 记录方式 |
| --- | --- | --- |
| 发布后 7 天 | 有站长平台数据时抽查首页、金融、API、Mac 及两篇指南，核对 Google 选取的规范页 | 逐页标记已索引、重复、抓取失败和最后抓取日期 |
| 发布后 28 天 | 按语言和入口与上一个 28 天比较，区分品牌与非品牌查询 | 曝光、点击、草稿生成次数和邮件点击次数分开记录。另用相同问题记录 AI 引用来源及日期 |
| 获得真实材料后 | 补充有授权的试点案例和官方主页 | 保留授权范围、测量时间、基线、样本量、异常及复核人。没有材料时保留明确标注的算例 |

## 对外内容草稿，尚未发布到第三方平台

**货运条款能让 AI 直接读吗？** 先挑一份不含客户身份信息的样本，分别用有权和无权读取的账号测试。除了答案，还要看标题和引用有没有泄露内容。[香港企业 AI 试点的 PDPO 检查表](https://www.tauva.hk/zh-HK/blog/hong-kong-pdpo-ai/)列出了数据流与人工复核步骤。

**已有办公套件，怎样选择助手？** 选一项货运单据核对任务，用同一批样本比较找对来源、漏报和人工修改时间。[Gemini Enterprise 与 Microsoft 365 Copilot 选型指南](https://www.tauva.hk/zh-HK/blog/gemini-vs-copilot/)附有试行步骤和厂商资料。
