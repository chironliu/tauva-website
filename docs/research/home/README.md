# Tauva 首页与多语言路由

## 运行与分工

使用 Node.js 22。在项目根目录执行 `npm ci`、`npm run dev`，默认地址为 `http://localhost:3000/`。执行 `npm test`、`npm run lint` 以及 `npm run build` 检查路由、类型和正式构建。构建默认更新 `dist/`，可追加 `-- --outDir <目录>` 隔离产物。部署时保留子目录、爬虫文件和 `_redirects`。Workers 静态资源需启用 `404-page`，详见[发布验收](../seo/2026-12-14/IMPLEMENTATION-ROADMAP.md)。

| 参考 | 简体路径 | 代码与职责 |
| --- | --- | --- |
| [Tauva](https://www.tauva.hk/) 与 [Nebula Data](https://nebula-data.ai/) | /zh | 主代理维护 App、共用导航、语言、首页分镜、各内容区及联系窗口 |
| [企业采购](https://apinebula.ai/zh/enterprise) | /zh/enterprise | 业务页子代理维护 [business](../business/README.md)，咨询参数为 `?inquiry=1` |
| [推广共创](https://apinebula.ai/zh/partner) | /zh/partner | 业务页子代理维护两类申请 `?apply=developer` 和 `?apply=creator` |
| [模型监测](https://iq.apinebula.ai/) | /zh/monitor | 监测子代理维护 [monitor](../monitor/README.md)，使用公开历史快照 |
| [Mac 租用](https://apinebula.ai/zh/mac-rental) | /zh/mac-rental | 租用子代理维护 [mac](../mac/README.md)，两档参考套餐与咨询 |
| 原金融科技内容、CastDice、条款和隐私政策 | /zh/finance、/zh/castdice、/zh/terms、/zh/privacy | 主代理维护旧页面的语言和入口。CastDice 另有 /zh/castdice/privacy 和 /zh/castdice/terms |

上表列出路径简称。正式网址以斜线结尾，例如 `/zh/enterprise/`，也可将 `/zh/` 换为 `/zh-HK/` 或 `/en/`。无前缀入口统一指向香港繁体版本。语言由网址决定，手动切换保留查询参数和锚点，不再根据浏览器语言或上次选择改写同一入口。项目保留 `#castdice`、`#/castdice/privacy`、`#terms`、`#privacy`、`#terminal`、`#solutions`、`#tech`、`#hk-advantage` 等原有入口。

- `src/i18n/routes.ts` 定义地区标识、路径与兼容规则，`src/AppWithRoutes.tsx` 按路由延迟加载。添加页面时同步登记组件和三语标题。
- `src/i18n/index.ts` 初始化 i18next 和 react-i18next。共用界面使用 `common.ts` 的类型化翻译键，各业务模块内的文案由同一语言状态选取。原金融科技和协议的中文文案分别保留简繁版本。所有语言均使用本地资源，不需要第三方翻译接口。
- `src/i18n/staticRoutes.ts` 构建 11 个路径的三语及无前缀 HTML 入口，共 44 个，包含本地化标题、语言、canonical 和 hreflang。页面内容由 React 渲染。
- `src/components/Header.tsx` 与 `Footer.tsx` 提供统一导航和站点联系信息。用户提交咨询时进入邮件草稿，需在邮箱确认发送。静态站不存储询盘、不执行交易、不授予账户或模型权限。

## 首页参考与改动

参考采用 Schibsted Grotesk 及 Spline Sans Mono。桌面参考首页外边距 12px，手机 8px。正文深色与浅色区交替，常规内容宽度上限 1350px。Tauva 保留黑色导航、绿色主色和香港总部信息。固定导航高 68px。首页不加载参考站的生产脚本、跟踪、账户或企业联系渠道。

1. `Hero.tsx`、`home/particles.ts` 与 `home/sequence.ts` 实现粒子聚字及滚动分镜。字体遮罩采用 800 字重，粒子在 0–650ms 内陆续出发，用约 1.7 秒聚拢。参考的两个英文单词在手机上换行，Tauva 保持单行。490svh 的固定分镜先用约 1.4 个视口高度散开粒子，再带动城市视频缩放、分层、旋转与三段文字。反向滚动按同一进度复原。轮廓层复用一个视频的帧，粒子和边缘效果与参考存在细节差异。低高度窗口或减少动态效果模式使用静态排版。
2. `home/Architecture.tsx` 显示六地地图和端、边、云三个页签，支持左右方向键、Home 和 End。架构与 API 图用本地 SVG、CSS、React 重绘，支持选择和聚焦。香港标记为总部。地图另标示越南、马来西亚、菲律宾、墨西哥及巴西，国家标记不代表具体机房或办公室地址。地图下方列出业务及分公司所在地（越南、马来西亚、墨西哥、菲律宾），链接到相应语言的公司介绍页。
3. `home/Chapters.tsx` 与 `home/Industries.tsx` 展示两款企业助手、开发者 API、八个行业、四阶段交付及团队分工、标志墙。行业轮播支持暂停、聚焦、悬停、打开和关闭详情，手机改为列表。参考站的详情页及控制台不在本次路由内，相关入口改为本地详情、采购、监测和咨询。
4. 标志墙对原 20 个标志重新排序，加入 Google、Microsoft、AWS、Meta。页面说明标志用于技术生态展示，客户关系与使用授权须由 Tauva 确认。页末 `ContactSection.tsx` 提供邮箱复制和预填邮件草稿。沿用 `Contact@tauva.hk`、`privacy@tauva.hk` 和 `legal@tauva.hk`。

## 素材来源

[首页背景 MP4](https://www.confluxfortune.com/media/cg_hk_bg.mp4) 的原网址、文件内容以及静音、循环、行内播放方式保留。源视频为 1920 × 1080 HEVC，首帧黑色。加载及浏览器无法播放时以同一影片第 3 秒画面 `public/sites/home/hk-poster.jpg` 作为封面。外部源可用性和浏览器解码能力仍影响播放。

其余素材见 [对应表](assets.tsv)，本地目录为 `public/sites/home/`。当前地图使用 [Natural Earth 1:110m 陆地轮廓](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/)（[公有领域](https://www.naturalearthdata.com/about/terms-of-use/)），以太平洋为中心，墨卡托投影。标记和地名来自 PresenceMap.tsx 和 locations.ts。合作区图片原为透明 PNG。行业缩略图为 480 × 320 WebP，弹窗使用 1400 × 933 WebP。字标旁的绿色图形为本地绘制的 T 形标记，保存在 `public/tauva.svg`。

## 导航分组与产品图片

参考 [Nebula Data](https://nebula-data.ai/) 的前三项展开菜单和「公司」直达链接，继续使用 Tauva 的深色导航、绿色联络按钮和 68px 导航高度。桌面悬停与点击均可展开，切换到相邻栏目时延迟 165ms，避免指针斜向移入子菜单时切错栏目。按 Esc 关闭并返回触发按钮。宽度不超过 960px 时使用全屏菜单，二级页面支持返回。窄屏也在顶部保留 API 平台入口。

| 栏目 | Tauva 入口 |
| --- | --- |
| 解決方案 | 企业采购、Mac 租用、企业 AI 助手、金融科技、产品架构、CastDice、关于我们、项目流程 |
| 產業 | 行业总览及八个行业案例。案例可通过 `#industries/financial-services` 等片段直达 |
| 開發者 | Tauva API 概览、API 平台、模型监测、算力终端、推广共创 |
| 公司 | 当前语言首页的 `#approach` |
| 右侧 | 语言切换、[API 平台](https://api.castrouter.net/)（新标签页）和 Tauva 联络入口 |

`src/i18n/navigation.ts` 提供共享的三语菜单、行业名称及链接，`src/components/Header.tsx` 与 `header.css` 实现桌面和手机交互。行业链接由 `src/components/home/Industries.tsx` 定位并打开对应的案例。Mac 租用页的 Apple 原图来源和校验信息见[产品图片记录](../mac/README.md)。
