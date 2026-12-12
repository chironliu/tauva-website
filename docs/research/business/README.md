# 企业采购与推广共创

[企业采购](https://apinebula.ai/zh/enterprise) 对应 `/{locale}/enterprise`，由 `src/pages/business/Enterprise.tsx`、`enterpriseCopy.ts` 和 `enterprise.css` 实现。[推广共创](https://apinebula.ai/zh/partner) 对应 `/{locale}/partner`，由同目录的 `Partner.tsx`、`partnerCopy.ts`、`WaterGrid.tsx` 和 `partner.css` 实现。两页使用 `shared.tsx`、`business.css` 与 `Inquiry.tsx`、`inquiry.css`，语言前缀为 `zh`、`zh-HK` 和 `en`。

## 页面与交互

- 桌面视口 1440 × 900 下，两页首屏含导航约 600px。标题 53px，行高 1.22，按钮 13px。手机视口 390 × 844 下，首屏约 563px，标题 28px。沿用参考站的 Arial 及系统中文字体，香港繁体优先使用「蘋方－港」。
- 企业采购容器最宽 1360px。视频首屏后依次展示四步合作流程、深色数字区、四项服务、六条独立展开的常见问题及咨询按钮。流程和能力卡片在 1024px 及以下分两列，在 640px 及以下改为一列。
- 推广共创容器最宽 1120px。网格首屏后依次展示六类伙伴、深色数字区、两个合作方向、四种推广方式及四步申请流程。支持锚点 `#partner-programs`。鼠标移动触发的网格涟漪以 Canvas 2D 重写，视觉细节与原站的 WebGL 水波有差异。移动端不触发水波。
- 两页均随滚动揭示分区及数字，系统选择减少动态效果后直接显示最终状态。企业采购页有独立的 4.25 秒循环视频及海报，首页视频独立保留。
- 企业采购用 `?inquiry=1` 填写需求，推广共创建议使用 `?apply=developer` 和 `?apply=creator` 两类申请链接。使用者先在浏览器本地检查资料，再复制正文或打开邮件应用发送给 Tauva。没有接入参考站的登录、合同、返佣、表单后台及数据统计服务。切换申请类型时两份草稿分开保存在内存中，刷新或离开页面后不持久化。查看模型链接指向本站的模型监测页面。
- 主色、页头、页脚、联系方式改用 Tauva 站点配置。用页内服务、步骤与类型数量代替原站业绩及返佣统计。定价、付款及技术承诺需按双方确认的方案执行。

## 素材

以下文件来自 [参考站](https://apinebula.ai/zh/enterprise) 与[推广页](https://apinebula.ai/zh/partner) 实际加载的资源，统一保存在 `public/sites/business/`。含原品牌的文档插图改以 CSS 及 Tauva 字标绘制。

| 来源（相对 https://apinebula.ai/assets/） | 本地文件 | 尺寸 |
| --- | --- | --- |
| 202612111207-hero-motion-BQWiGH5x.mp4 | enterprise.mp4 | 1088 × 612 |
| 202612111207-hero-motion-poster-CCguZK7a.jpg | hero-motion-poster.jpg | 1088 × 612 |
| 202612111207-cooperation-outer-ring-BFdGCjj-.svg | cooperation-outer-ring.svg | 443 × 443 |
| 202612111207-cooperation-center-CZIjJC-K.webp | cooperation-center.webp | 1375 × 1144 |
| 202612111207-capability-concurrency-EREJzJVg.png | capability-concurrency.png | 472 × 424 |
| 202612111207-capability-security-a_7Y5XkY.png | capability-security.png | 472 × 424 |
| 202612111207-capability-billing-B7xgbyNe.png | capability-billing.png | 472 × 424 |
| 202612111207-capability-management-B_OSMr3N.png | capability-management.png | 472 × 428 |
| 202612111207-banner-grid-warm-hd-6SYEYd7-.webp | banner-grid-warm-hd.webp | 2172 × 724 |
