# Tauva 官网 SEO 审计与任务清单

> **2026-12-14 更新**　[最新复查与进度](2026-12-14/SEO-STRATEGY.md) · [发布检查表](2026-12-14/IMPLEMENTATION-ROADMAP.md) · [AI 引用准备度](2026-12-14/BLOG-GEO.md)。下文保留 12 月 13 日的审计基线与原始建议。

**首个发布目标是让搜索引擎和访客都能直达同一个版本的页面。** 先修域名、网址和托管规则，再把企业采购页做成能回答采购问题、能衡量有效询盘的入口。

2026-12-13 · [线上站点](https://www.tauva.hk/) · 本地版本 `efe1340` · [54 个网址的 HTTP 检查明细](http-2026-12-13.tsv)

暂按香港企业客户询盘优先，繁中、简中和英文同步维护。这个排序来自网站现有服务和询价流程，尚无营收、搜索量或转化数据佐证。下列工时是排期估算，不含等候权限、业务审批及搜索引擎重新抓取的时间。

## P0 · 第一次发布

建议先保留搜索基线，再做 01–03。技术改动约需 **1.5–3 个工程人日**。04 可同步进行。勾选代表通过验收，以下均为待办。

### 01　统一域名和 HTTPS　｜　域名管理员

- [ ] 让 `tauva.hk` 有可接收请求的 DNS 记录及有效证书。把裸域和 HTTP 永久跳转到 `https://www.tauva.hk` 上的相应页面。已知语言和路径要保留，避免全部导向首页。

**依据**　[Google 公共 DNS 的 A 查询](https://dns.google/resolve?name=tauva.hk&type=A)及 [AAAA 查询](https://dns.google/resolve?name=tauva.hk&type=AAAA)均无地址，Cloudflare 公共解析复查相同。`www` 有地址。裸域在测试网络未能打开，HTTP 的 www 首页和繁中企业采购页均直接返回 200。

**验收**　检查 HTTP 和 HTTPS、带与不带 www 的首页及内页。非首选地址用 301 或 308 一次到最终地址，首选地址直接 200。保留 `?inquiry=1` 等参数。参见 [Google 的永久与临时跳转说明](https://developers.google.com/search/docs/crawling-indexing/301-redirects)。

### 02　修复 33 个语言页的规范网址　｜　前端与托管

- [ ] 按当前托管行为采用带尾斜线的网址。让页面声明的首选网址（canonical）、语言版本链接（hreflang）、导航、正文、页脚和站点地图共用一个地址生成函数。把旧写法的 307 改为永久跳转。
- [ ] 统一 11 个无语言前缀的入口。建议默认落到对应的香港繁中页，保留手动切换语言的入口。若需保留自动语言推荐，使用提示。对同一网址固定服务端输出和浏览器渲染后的规范网址。

**依据**　11 类页面已有 3 种语言的标题、语言标记和互链。33 个 canonical 和 99 条 hreflang 都指向先跳转的地址。比如 `/zh-HK/enterprise` 经 307 才到 [带斜线的 200 页面](https://www.tauva.hk/zh-HK/enterprise/)，该页面又声明前者为首选。根路径的初始 canonical 是 `/zh-HK`，简中浏览器执行脚本后改为 `/zh`。

**改动位置**　[路径生成](../../../src/i18n/routes.ts)、[构建时写入标签](../../../src/i18n/staticRoutes.ts)、[用户语言及切换](../../../src/i18n/index.ts)、[运行时更新标签](../../../src/AppWithRoutes.tsx)。先改[路由测试](../../../tests/routes.test.ts)里写死的无斜线预期，再改实现。注意把斜线加在查询参数和锚点之前。

**验收**　33/33 个语言页自指，99/99 条语言链接直接 200 且同组互链。切换语言、刷新、复制询价链接、打开旧 `#castdice` 或 `#terminal` 仍到目标内容。浏览器不会把 URL 片段传给服务器，旧锚点兼容逻辑需保留。[规范网址指南](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)与[多语言指南](https://developers.google.com/search/docs/specialty/international/localized-versions)说明了这两组信号的作用。

### 03　恢复爬虫文件和真实的 404　｜　前端与托管

- [ ] 在 `public/` 添加纯文本 `robots.txt`，允许抓取公开内容和渲染资源，声明地图的绝对网址。在构建时从正式路由生成 `sitemap.xml`，只列希望收录、直接 200 的最终网址。排除无前缀副本、表单参数、锚点及素材文件。
- [ ] 让托管层优先返回真实文件和已知路由。未知路径返回 HTTP 404 及友好错误页，移除错误页上的首页 canonical。先确认实际托管方式，仓库中未找到线上重写规则。

**依据**　[robots.txt](https://www.tauva.hk/robots.txt)、[sitemap.xml](https://www.tauva.hk/sitemap.xml)、两条不存在的路径与首页均返回相同的 951 字节 HTML，状态为 200。浏览器随后显示「404 · 找不到此頁面」。这有软 404 风险，不能据此认定全站被禁止抓取。[Google 对 HTTP 状态码的说明](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes)

**验收**　线上分别得到 200 纯文本、200 可解析 XML、404。地图中无重复、重定向或禁止索引的网址。确认正常深层链接可直接刷新。用 Search Console 提交一次地图并查看读取结果。[robots.txt 格式](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt)和[站点地图规则](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

### 04　保留上线前基线，核实业务承诺　｜　运营与业务负责人

- [ ] 在 [Google Search Console](https://search.google.com/search-console) 核对域名资源。导出最近 90 天可用的查询、页面、地区、设备和索引数据，标记改版时间。品牌词与非品牌词分开。上线后用[网址检查](https://support.google.com/webmasters/answer/9012289)查看三语首页、采购和租用页的渲染结果、收录状态及 Google 选定的规范网址。
- [ ] 为下面的公开表述登记证据、适用范围、负责人和确认日期。证据不足时先删减或改为可核实的说法，再把相关文案用在搜索标题及推广里。

| 范围 | 需要核实的事实 |
| --- | --- |
| [金融科技](https://www.tauva.hk/zh-HK/finance/)及[服务条款](https://www.tauva.hk/zh-HK/terms/) | [技术架构](../../../src/components/TechStack.tsx)写 99.9999% SLA，[方案数据](../../../src/data.ts)写 99.999%，[条款](../../../src/pages/TauvaTerms.tsx)写力争 99.99%。逐项确认对象、统计周期与合同范围，核对 SFC、HKMA 和港交所直连表述。演示数据在展示处标明模拟性质。 |
| [Mac 租用](https://www.tauva.hk/zh-HK/mac-rental/) | [项目记录](../mac/README.md)说明设备、订阅、月租和交付时间来自参考页。确认实际供给、授权、价格、币种及售后后再推广。页面写的是韩国部署。 |
| [首页](https://www.tauva.hk/zh-HK/)与[监测页](https://www.tauva.hk/zh-HK/monitor/) | 标志墙的「深受各行各業信賴」容易和生态展示说明混淆，改为中性标题，确认标志使用依据。[监测记录](../monitor/README.md)是第三方历史样本，保留来源、时间和局限，不能把 49/50 当成 Tauva 在线可用率。 |

## P1 · 第二次发布

第一批覆盖首页、企业采购、Mac 租用的三语版本，共 **9 页**。按现有 Vite 与 React 架构估计需 3–6 个工程人日，另需 1–2 个内容人日。先上线已通过事实核对的页面。

| 任务 | 做法 | 验收 |
| --- | --- | --- |
| 05　预渲染正文 | 扩展[静态入口生成](../../../src/i18n/staticRoutes.ts)，构建时输出主标题、摘要、服务、问答和内链。处理 [React 入口](../../../src/main.tsx)的交互接管及浏览器全局变量。避免动画样式默认藏住静态正文。 | 9 页关闭 JS 后能读关键信息、访问其他服务及联系邮箱。启用 JS 后无重复内容，语言切换、询价和套餐选择可用。 |
| 06　重写搜索标题和摘要 | 在[三语配置](../../../src/i18n/common.ts)按页面维护 title 与 description，构建和客户端共用。让搜索结果标题回答「提供什么服务」，品牌放后。后续覆盖其余页面，修正 [CastDice](../../../src/components/CastdiceProduct.tsx) 以 H2 代替主标题的结构。 | 每页原始 HTML 有贴合当地语言的一组标题、摘要和明确的主标题。与可见内容一致。Google 可能按查询另选[标题](https://developers.google.com/search/docs/appearance/title-link)和[摘要](https://developers.google.com/search/docs/appearance/snippet)。 |
| 07　让访客在首屏知道如何咨询 | 在[首页首屏](../../../src/components/Hero.tsx)直接显示服务描述及「企業 AI 採購」链接，动画延后。移动端优先海报，延迟加载第三方视频。[Mac 首图](../../../src/pages/mac/MacRental.tsx)加适配展示宽度的图片版本。 | 390 × 844 视口不滚动即可看见并操作主要入口，键盘可达。慢网或视频失败也能读内容。复测首屏关键请求和布局稳定性。 |
| 08　衡量实际询盘 | 记录采购询价、生成草稿、复制和点击邮件各自的事件。只传页面、语言、入口和套餐等非个人字段。将 [API 平台](https://api.castrouter.net/) 跳转单独统计，说明 Tauva 与平台的实际关系。 | 每个操作只记一次，不传邮件地址、完整 mailto 链接或需求原文。[询价流程](../../../src/pages/business/Inquiry.tsx)只产生草稿，收到邮件且销售确认需求后才计有效询盘。来源无法确认的单列。 |

**为什么优先做这 9 页**

1. 44 个初始 HTML 的 `#root` 均为空，无正文 H1、普通链接或 description。简中浏览器运行 JS 后，首页有 33 个链接。Google 能执行 JS，预渲染可以降低抓取和显示正文对脚本的依赖。[Google JavaScript SEO 指南](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
2. 在 390 × 844 视口，繁中首页的动画区高 4,136 像素。主标题所在区域初始透明且不可交互，滚动约 1.45 屏后复查时可见。首页视频响应声明全长约 8.1 MB，实际首屏传输量另测。Mac 首图显示宽 310 像素，下载的是 5,120 像素宽、498,530 字节的单一文件。
3. 企业采购页有现成的报价、并发和开票问答，但繁中网页标题仅为「Tauva Limited ｜ 企業採購」。采购页的「查看模型」目前进入历史监测记录。若无正式型号清单，把链接改为「查看歷史測試」，另列可询价的模型范围和确认流程。

### 内容排期和搜索意图

以下用词待 Search Console 和实际咨询记录验证。公开同类页面中，[Brioi 的企业页](https://brioi.com/zh-hant/enterprise/)直接解释单据及月末对账，[AIMacMini 的租用页](https://aimacmini.com/zh-tw/mac-mini)把部署地区和独享模式放在标题里。这些例子有助于识别买家问题，不能证明搜索量、排名或 Tauva 的交付能力。

| 优先页 | 建议繁中搜索标题 | 访客下一步需要的答案 |
| --- | --- | --- |
| [企业采购](https://www.tauva.hk/zh-HK/enterprise/) | 企業 AI 模型 API 採購、報價與部署｜Tauva | 给一份脱敏询价样例，列模型、月用量、峰值并发、开票地区、日志需求，以及报价交付物。直接链接「索取專屬方案」。 |
| [香港首页](https://www.tauva.hk/zh-HK/) | 香港企業 AI 基礎設施與模型接入｜Tauva Limited | 用中文全称、团队位置和一个可核实的交付实例解释公司做什么。按采购、接入、租用分流。 |
| [Mac 租用](https://www.tauva.hk/zh-HK/mac-rental/) | 韓國 Mac mini 遙距租用｜獨享設備與月租方案｜Tauva | 展示部署地点、月租包含项、连接方式、交付条件与退出流程。套餐按钮携带选定方案。 |
| [模型监测](https://www.tauva.hk/zh-HK/monitor/) | AI 模型生成測試｜歷史樣本與測試方法｜Tauva | 给出样本出处、版本和方法，补充 Tauva 自测或原创分析。未增加独有信息前降低投入。 |
| [伙伴计划](https://www.tauva.hk/zh-HK/partner/)及 [CastDice](https://www.tauva.hk/zh-HK/castdice/) | 分别聚焦开发者合作与 CastDice 产品品牌词 | 写清合作申请条件及回复方式。仅在实际可下载时提供对应商店链接。两页各自衡量申请或下载意向。 |

**可直接评审的企业采购文案**

| 版本 | Title | Meta description |
| --- | --- | --- |
| [香港繁中](https://www.tauva.hk/zh-HK/enterprise/) | 企業 AI 模型 API 採購、報價與部署｜Tauva | 為團隊採購 AI 模型 API？了解用量報價、並發限額、帳戶權限及發票安排。提供目標模型和預計用量，向 Tauva 索取接入方案。 |
| [简中](https://www.tauva.hk/zh/enterprise/) | 企业 AI 模型 API 采购、报价与部署｜Tauva | 了解企业采购模型 API 时如何估算用量、申请并发额度、分配团队权限和确认开票要求。提供目标模型和用量，获取接入建议与报价。 |
| [英文](https://www.tauva.hk/en/enterprise/) | Enterprise AI API Procurement and Deployment — Tauva | Compare billing options, team permissions and rate limits for model APIs. Share your expected usage and target models to request a quote from Tauva. |

## P2 · 发布后 30 天

- [ ] **改进站内导航。** 当前 API 说明在 `#api`，八个行业示例共用首页片段。以真实查询和销售问题决定是否新增独立 API 介绍页、一个行业案例页。页面有独立需求、实测或交付证据后再建。让首页、对应方案、案例和询价页通过[正文链接](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)互通。
- [ ] **补全品牌信息。** 在首页加入与可见资料一致的 [Organization 结构化数据](https://developers.google.com/search/docs/appearance/structured-data/organization)，核对中英文名、网址、标志和联络信息。补全分享卡片，验证预览。争取真实合作方在联合案例或技术文档里链接到对应服务页。
- [ ] **扩展预渲染和自动检查。** 让其余拟收录页面达到 05、06 的标准。构建测试核对标题、摘要、正文、三语互链、地图与文件。一并做托管环境的状态码回归，现有[导航测试](../../../tests/navigation.test.ts)和路由测试无法验证线上响应。

### 复盘标准

| 何时 | 看什么 | 如何决策 |
| --- | --- | --- |
| 首次上线当天 | HTTP 明细复测、地图读取、9 个重点页面的实时渲染和询价入口 | 状态码或规范网址不符就先修复。实时测试通过不等于已收录。 |
| 第 7 天 | Google 选定的规范网址、重点页索引状态、排除原因 | 同一内容出现多个网址时，检查重定向、内链、语言和地图。已抓取未收录时查渲染结果和内容差异。 |
| 第 30 天 | 按语言、页面、地区拆分，比较发布后连续 28 天与此前 28 天的非品牌曝光、点击、点击率、询价动作及可归因的有效询盘 | 同类查询排名相近、曝光多而点击少时优先改标题。点击多而无询价时先核对意图、证据和流程。没有足够历史数据就保留首期基线。 |
| 有足够真实访问后 | 按移动和桌面分别查看第 75 百分位的加载、交互与布局稳定性 | 目标为 LCP ≤ 2.5 秒、INP ≤ 200 毫秒、CLS ≤ 0.1。缺少现场数据就单列实验室结果。[Web Vitals 指标](https://web.dev/articles/vitals) |

## 检查范围与限制

从[路由表](../../../src/i18n/routes.ts)生成 33 个语言地址和 11 个无前缀入口，另测 10 个域名、协议、爬虫文件、表单及错误路径样本。明细记录 GET 跳转链及最终原始 HTML。另用 Chrome 检查繁中全部 11 类页面、根路径、简中和英文采购页、两条表单链接及一条错误路径。仅打开页面，未发送询盘。

本地 `npm test` 通过 4 项，隔离执行 `npm run build` 生成 44 个入口。忽略 JS 和 CSS 资源文件名后，44 份入口 HTML 均与线上对应，本次未逐字节比对全部线上脚本。没有访问 Search Console、分析后台、真实用户性能数据或销售记录。公开检索没有可靠的收录总数，[site: 查询结果也可能不完整](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site)。
