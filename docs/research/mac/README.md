# Mac 租用

[参考页](https://apinebula.ai/zh/mac-rental) 对应 `/zh/mac-rental`、`/zh-HK/mac-rental` 和 `/en/mac-rental`。页面组件与套餐数据在 `src/pages/mac/MacRental.tsx`，三语文案在 `messages.ts`，响应式样式在 `mac.css`。共用 Tauva 导航、页脚、语言设置与联系邮箱。

## 结构与资源

- 首屏两栏介绍远程连接方式，下方为三项服务说明、套餐选择与摘要、下单须知、四项服务、七项常见问题和四步租用流程。
- 参考页的设备示意图是内嵌的 `svg.mac-rental-device`（560 × 340），正文中没有独立产品照片。Tauva 首屏改用下方 Apple 官方产品原图。页面线框图标来自参考页的内嵌 SVG。未引入原站购买二维码、脚本或跟踪工具。
- 内容区宽 87.5%，上限 1240px。桌面首屏图文列宽比 1.05∶1，列间距 54px。1050px 及以下收窄间距，700px 及以下改为单栏，左右各留 20px。英文在极窄屏下将四步流程排成单列。
- 标题主要字体使用 Arial 与苹方，香港繁体使用苹方香港。桌面标题在 36–56px 之间，手机为 29–42px。浅底配 Tauva 绿，强调文字使用较深的绿色以保持对比度。

## 首屏产品照片

- [Apple 香港商店 Mac mini 购买页](https://www.apple.com/hk/shop/buy-mac/mac-mini) 的产品摘要相册提供[原始 WebP 图像](https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-mini-summary-select-202608?wid=5120&hei=3280&fmt=webp&qlt=90&.v=WGZIRWwyZDVQaHBkK2N1VVlsMFNpcVhYSEpZZncrY29LOUl0SnVNSWR6V3RQaHRXQmg1Smw1K0VETVJwK2N3R3lPWjFvdU5EZVdwUnRCZ2RHSDBFS2dDVGlhMWdQMUw4Q0cxZ0ZBVlNTUjk3elJuQlNOb1hBU2ZGc01uK0d5YTU&traceId=1)。Apple 将银色 Mac mini 的正面、背面与顶部放在同一张图中。
- 直接保存为 `public/sites/mac/mac-mini.webp`。尺寸 5120 × 3280，文件大小 498,530 字节。页面按原始宽高比使用 480、960、1440 像素宽的本地 WebP 衍生版本。
- 下载文件、本地页面返回的文件和生产构建副本的 SHA-256 均为 `4cdf9e0eaf04ebedf1528c2fd06a8381410548d3770574e4460ad4945a18cfb2`。

## 行为与业务边界

首屏按钮定位至 `#rental-plans` 和 `#rental-process`。内容进入视口时从下方 20px 淡入，历时 560ms，服务卡片交错 80ms。每段只播放一次，遵循系统减少动态效果设置。单选套餐同步更新摘要、月租与两处咨询入口，常见问题每次展开一项。弹窗可使用关闭按钮、Esc 或点击遮罩关闭。

2026-12-14 站点负责人确认，越南、马来西亚、墨西哥和菲律宾是公司业务及分公司所在地。Mac mini 的实际部署地点需在下单前向 Tauva 确认。租用页与验机指南不引用公司地图的地区列表。两档人民币参考月租、Mac mini M6 和预计交付时间沿用参考页。上线前应由 Tauva 核实供应、订阅授权、定价、交付与售后政策。租用须知保留 11 个主题，使用流程保留 8 个步骤，具体退款和维修条件以 Tauva 订单为准。咨询弹窗生成包含所选套餐的电邮草稿，收件人为 `Contact@tauva.hk`。网页不会自动发送邮件、扣款或开通账号。

## 比对与复测

在 1440 × 900 的桌面上，首屏图片卡片左上角约为 (761, 100)，宽 579px。手机 390 × 844 时，图片移到按钮下方的 (20, 443)，宽 350px。为完整显示 Apple 三视图，卡片高度由参考页的 430px 和 291px 分别调整至 488px 和 342px。套餐区默认选中 5x，切到 10x 后，月租摘要应为人民币 ¥3,499，两个联系按钮的电邮草稿均应包含 10x。

生产构建在 Chrome 中复测了桌面简体和手机三语的摘要切换、邮件链接、文档弹窗、常见问题互斥展开及关闭交互。测试仅核对邮件链接，没有发送邮件或创建订单。

更换照片后，在香港繁体 1440px 和 390px、简体 1440px 及英文 320px 下复核了本地图片路径、解码尺寸、文件散列、页面宽度、10x 月租与咨询链接。
