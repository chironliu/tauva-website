# Tauva 网址、页面关系与收录规则

[返回复查总览](SEO-STRATEGY.md) · 以三语现有网站为基础，按买家的任务组织信息。

## 当前构建

正式前缀为 `/zh-HK/`、`/zh/`、`/en/`，语言标记分别为 zh-HK、zh-CN、en。各路径保留目录尾斜线。当前本地构建每种语言有 18 个正式页面。下列路径相对于语言前缀。表中结构化数据由生产构建生成。

| 现有路径 | 角色和正文链接 | 本地结构化数据 |
| --- | --- | --- |
| 首页 | 公司位置与服务范围 → 采购或租用 → 联络。页脚进入公司页，首页保留业务介绍与联系锚点 | Organization、WebSite、WebPage。三语和博客共用同一机构标识 |
| `enterprise/`、`partner/` | 分别服务采购和合作。采购连接历史测试、用量示例及询价，合作链接两类申请 | 均有 WebPage 和 BreadcrumbList，采购另有 Service |
| `blog/`、`blog/api-cost-calculator/`、`blog/api-rate-limits/`、`blog/api-procurement-checklist/` | 导航或企业采购页 → 文章与工具 → 同语言企业询价。按读者任务推荐两篇指南，正文已静态生成 | 本地已有 Blog、BlogPosting 与 BreadcrumbList |
| `blog/api-invoice-reconciliation/` | 采购页或报价指南 → 账期、差额计算和 CSV 示例 → 企业询价 | BlogPosting，附作者、修订日期、可见引用及面包屑 |
| `blog/remote-mac-mini-checklist/` | 租用页 → 验机和退租清单 → 同语言租用方案 | BlogPosting，附 Apple 和时区资料，不声明服务保证 |
| `about/` | 页脚或文章署名 → 公司信息、编辑方法、纠错渠道 → 采购、租用、联系 | AboutPage 以共用的 Organization 为主体 |
| `mac-rental/` | 套餐条件 → 远程使用 → 询价 | Service、WebPage、BreadcrumbList。未写入 Offer、价格和库存 |
| `monitor/`、`finance/`、`castdice/` | 分别标明样本来源、演示边界和产品状态。金融声明需单独复核 | 保留 WebPage 层次，软件发布信息核实后再考虑 SoftwareApplication |
| `terms/`、`privacy/`、`castdice/terms/`、`castdice/privacy/` | 公司和产品的条款、隐私政策各自从对应页面进入 | 不包装成营销或教程页面 |

[路由生成](../../../../src/i18n/routes.ts)和[构建插件](../../../../src/i18n/staticRoutes.ts)生成 54 个自指的语言入口和 18 个静态兼容入口。XML 仅含前者。无前缀旧地址一次跳到香港繁中，语言切换保留当前路径、参数和片段。询价参数、申请参数、跟踪参数、首页片段、样本文件、跳转及 404 页不进地图。旧片段由前端兼容。若业务决定某页暂不公开推广，应单独复核收录策略并同步调整地图和相关三语链接。

## 有条件新增

| 候选路径 | 开页所需原料 | 从哪里进入及返回 |
| --- | --- | --- |
| `api/` | 第一方接入说明、获支持的模型范围、更新日期和平台关系 | 首页 API 区、采购页 → 技术说明 → 文档、控制台或询价 |
| `cases/<行业与任务>/` | 授权、前后对照、样本与限制、复核者 | 首页行业案例 → 交付证据 → 采购 |

对账主题沿用博客路径，取得经许可的真实单据样例后补入原文，避免另开重复页面。先生产一份可独立阅读的内容，再做经校对的语言版本。仅对实际存在的译文互链。当前构建默认全量生成三语，若要分批推出，需先让构建按可用版本列出页面。不要将八个行业弹窗机械扩成空壳页。

验收以真实 200、自指、双向语言链接、无需交互即可读的正文和可用的下一步入口为准。[Google 规范网址说明](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)与[语言版本说明](https://developers.google.com/search/docs/specialty/international/localized-versions)
