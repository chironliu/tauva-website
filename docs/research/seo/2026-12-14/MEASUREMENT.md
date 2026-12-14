# 搜索表现与询价统计

**截至 2026-12-14，生产环境未接入 Google。本地默认构建不加载 Google 标签。** 站点发布、所有权验证、统计启用可分别决定。下面的配置供后续启用时使用。构建只接收公开标识，不需要 OAuth 凭据或 API 密钥。

## Search Console

1. 先检查是否已有 `tauva.hk` 网域资源及可用权限。若有，保留历史数据并导出上线前的完整周期。没有网域资源时，需按 Search Console 提供的记录做 DNS 验证。该操作需要单独的线上变更授权。
2. 若使用 `https://www.tauva.hk/` 网址前缀资源，可将 HTML 验证标签的 content 值设为构建环境变量 `TAUVA_GSC_VERIFICATION`。仅提供内容值。构建会在根入口与三语首页写入验证标签，覆盖根路径跳到香港繁中的情况。标签验证不适用于网域资源。[Google 所有权验证与跳转规则](https://support.google.com/webmasters/answer/9008080?hl=zh-Hans)
3. 站点获准发布且线上核验通过后，再提交 [sitemap.xml](https://www.tauva.hk/sitemap.xml)。抽查每种语言的首页、采购、租用、博客目录、两篇新指南及公司页。分别记录 HTTP 状态、允许抓取、Google 选定的规范网址、最后抓取和索引状态。提交地图不等于收录。[Google 站点地图指南](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## GA4 的启用边界

1. 先核对隐私披露、适用的同意流程、保留期限、访问权限和实际收集范围。当前未改动法律文件。生产启用前须用测试数据流检查实际网络载荷。
2. 使用独立网站数据流。**关闭增强型衡量，尤其是历史记录变化、出站链接、表单、站内搜索及文件下载。** 另核实自动收集用户提供的数据、跨域关联和广告功能没有启用。表单会在浏览器生成含业务信息的邮件链接，避免自动收集链接或表单字段。即使设置 send_page_view 为 false，历史记录触发的浏览量也可能重复计数。[Google 浏览量设置](https://developers.google.com/analytics/devguides/collection/ga4/views)和[增强型衡量字段](https://support.google.com/analytics/answer/9216061?hl=en)
3. 决定启用后，构建环境提供 `TAUVA_GA4_ID`，其值为网站数据流的 G- 标识。未配置时不显示授权入口。配置后也只有正式 HTTPS 主机上的页面显示页脚选择框。默认不勾选。访客选择后才加载标签，使用 sessionStorage 记住当前标签页的选择。存储不可用时只对当前文档有效。
4. 撤回后停止发送并设置对应 ga-disable 标志。撤回不会删除既有 Cookie、历史记录或其他标签页中的选择。[Google 标签停用说明](https://developers.google.com/tag-platform/security/guides/privacy)。停用整站集成时，移除构建变量并在下次获准发布时重新构建。
5. 不重复嵌入第二个 Google 标签或 GTM 标签。用 DebugView 及网络记录复验一次授权、一次切换语言、一次填写和撤回。若出现重复浏览、真实查询参数、邮件或表单内容，暂停启用并检查数据流。此处的浏览器模拟没有运行第三方 SDK。

## 事件字典

[发布器](../../../../src/interactions.ts) · [字段过滤](../../../../src/analytics.ts) · [同意与撤回](../../../../src/components/AnalyticsChoice.tsx) · [构建配置](../../../../src/i18n/trackingConfig.ts)

| 事件 | 代表的访客动作 | 解读限制 |
| --- | --- | --- |
| page_view | 同意后看到当前规范页面，切换语言后看到另一页面 | 同页锚点和参数不另算。未授权前的访问不补记 |
| sample_download_click、template_copied | 点击下载固定对账样例、成功复制采购或验机模板 | 点击无法确认保存成功 |
| inquiry_click、inquiry_start | 点击企业询价、首次编辑采购或合作表单 | 开始编辑也可能来自用户直接打开的询价链接 |
| draft_prepared、draft_copied、mail_click | 生成有效草稿、复制成功、点击邮件链接 | 邮件链接还包含公司联系及更正入口。按页面分开看 |
| rental_plans_click、rental_inquiry、api_platform_click | 指南进入租用方案、打开套餐咨询、点击外部平台入口 | 不能推断采购、注册或付款 |

将 site_page、site_locale、rental_tier 注册为事件级自定义维度。标签参数使用已知页面、语言和可选租用档位。仅保留站内规范来源页，或 Google、Google 香港、Bing、百度的指定域名根地址。其余来源置空。页面参数、表单、剪贴板、金额和邮件正文不进入自定义事件。Google SDK 本身的 Cookie、技术信息及自动事件还需正式数据流验证。

## 观察周期

- 上线前保存最近 90 天可得的 GSC 和销售汇总。上线后第 7 天先查页面收录、重复网址与 404。对尚无数据的时段标为「未取得」。
- 第 30 天对比两个完整的 28 天，按地区、设备、语言、规范页面及品牌词分组。品牌词先覆盖 Tauva、無界雲彗、无界云彗，产品词另列。
- API 看文章进入询价、首次编辑、生成草稿和确认到件。租用看指南进入方案、打开套餐咨询和确认到件。使用会话漏斗，避免用重复点击次数替代人数。草稿、邮件点击均不发 generate_lead。
- 业务端另按周汇总实际收件、有效商机和来源未知数，不上传邮件或对账单。GSC 搜索查询与具体询价人之间没有直接对应关系。

| 周期 | 语言与页面 | GSC 曝光 / 点击 | 已同意统计的会话 | 启动咨询的会话 | 确认到件 / 有效商机 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| 上线前 | 待导出 | 未取得 | 未接入 | 未接入 | 未取得 | 测试及内部访问需剔除 |
