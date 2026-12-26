import { rentRange, type Duration } from './plans';
import type { Locale } from '../../i18n';

type Entry = [title: string, body: string];
type FourEntries = [Entry, Entry, Entry, Entry];

export interface RentalCopy {
  label: string;
  title: string;
  intro: string;
  browse: string;
  learn: string;
  diagram: string;
  deviceAlt: string;
  connection: [string, string, string];
  caption: string;
  facts: [Entry, Entry, Entry];
  choose: string;
  month: string;
  extras: string[];
  hardware: string;
  subscription: string;
  price: string;
  monthly: string;
  host: string;
  account: string;
  saved: string;
  termNote: string;
  compare: string;
  detail: string;
  specNote: string;
  priceNote: string;
  noAccount: string;
  optional: string;
  selected: string;
  back: string;
  fields: [string, string, string, string];
  uses: [string, string, string, string];
  term: string;
  duration: Record<Duration, string>;
  summary: string;
  calculation: string;
  total: string;
  confirm: string;
  payment: string;
  restock: string;
  enquire: string;
  before: Entry;
  terms: string;
  guide: string;
  services: [string, string];
  serviceIntro: string;
  benefits: FourEntries;
  faq: [string, string, string];
  faqIntro: string;
  questions: Entry[];
  process: [string, string];
  steps: FourEntries;
  contact: string;
  disclaimer: string;
  dismiss: string;
  openMail: string;
  mailBody: string;
  mailHint: string;
  conditions: Entry[];
  instructions: Entry[];
}

const cn: RentalCopy = {
  label: 'Mac mini 与 Claude 套餐',
  title: '远程租用方案',
  intro: '租用一台独享的 Mac mini，可自备账号或加选 Claude 订阅。主机和账号分别计价，设备所在地、配置及名额请先向 Tauva 确认。',
  browse: '查看租用套餐',
  learn: '了解租用流程',
  diagram: 'Mac mini 外观与连接',
  deviceAlt: '银色 Mac mini 的正面、背面和顶部',
  connection: ['你的电脑', '远程桌面', '远程 Mac mini'],
  caption: '无需接收实体机器，在自己的电脑上远程使用。',
  facts: [
    ['远程桌面连接', '从自己的电脑访问 macOS'],
    ['一人一机独享', '主机与账号分开计价'],
    ['预计 1–2 天交付', '订单确认并完成付款后开始部署'],
  ],
  choose: '配置你的 Mac mini',
  month: '/ 月',
  extras: ['独享主机', '当地宽带', '远程部署指导'],
  hardware: '选择主机',
  subscription: 'Claude 账号（可选）',
  price: '参考月租（人民币）',
  monthly: '参考月租',
  host: '主机询价',
  account: '账号询价',
  saved: '比按月租用节省',
  termNote: '以下为主机月租，租期越长，月租越低。账号按原价另计。',
  compare: '比较配置与性能',
  detail: '配置与性能对比',
  specNote: '点击型号选择主机。表中为参考配置，实际规格、库存及价格以书面报价为准。',
  priceNote: '总额仅供参考，实际费用以正式报价为准。',
  noAccount: '仅租主机',
  optional: '自备账号，无需加购',
  selected: '已选',
  back: '返回订单',
  fields: ['处理器核心', '统一内存', 'SSD 存储', '适用场景'],
  uses: ['文档处理、轻量开发', '日常开发、自动化测试', '多项目编译、多容器开发', '大型构建、视频剪辑'],
  term: '租期',
  duration: { 1: '1 个月', 3: '3 个月', 6: '6 个月', 12: '12 个月' },
  summary: '订单摘要',
  calculation: '月租 × 租期',
  total: '预估总额',
  confirm: '确认支付',
  payment: '在线支付暂未开放，点击不会扣款。',
  restock: '正在补货,马上就好',
  enquire: '整单询价',
  before: ['下单前，请先了解', '价格以人民币计算，仅含 Claude 订阅额度，不含 API 用量。账号仅限本人在配套 Mac 上使用，不支持转租、共享或 API 中转。Claude 的使用资格、额度和账号状态由 Anthropic 决定。设备配置、报价、交付时间及售后安排以 Tauva 与你确认的订单为准。'],
  terms: '阅读完整租用须知',
  guide: '查看完整使用流程',
  services: ['为远程工作', '配好环境'],
  serviceIntro: '主机包含网络和远程连接指导，Claude 订阅按需加选。',
  benefits: [
    ['独享设备与当地网络', '一台 Mac mini 只供一位客户使用，接入设备所在地的宽带。从自己的电脑远程进入 macOS，具体设备配置下单前确认。'],
    ['隐私与远程协助', '需要远程协助时，工作人员会先征得你的同意，再在授权范围内操作。请定期备份重要文件和对话。'],
    ['可选 Claude 订阅', '可自备账号，或为所租 Mac 加选 Claude 5x 或 10x。账号费用单列，档位与期限以订单为准。'],
    ['部署交付与维护支持', '订单确认并付款后，预计 1–2 天内完成部署。交付时提供连接资料和使用说明，设备或网络异常可联系 Tauva。'],
  ],
  faq: ['设备、账号与租用', '常见', '问题'],
  faqIntro: '先了解设备连接、账号使用与到期安排，再确认适合自己的套餐。',
  questions: [
    ['在香港使用，每月预算和延迟怎样估计？', 'M6 16 GB 搭配 5x 或 10x 的单月租金为人民币 ' + rentRange + ' 元，确认订单并付款后预计 1–2 天部署。延迟取决于实际线路和设备地点。建议在办公网络的上午和晚高峰各试连 15 分钟，记录输入响应、画面停顿和重连时间，再决定是否租用。'],
    ['需要把 Mac mini 寄到我这里吗？', '不需要。设备留在订单确认的部署地，你通过自己的电脑远程连接。交付时会提供连接方式和使用说明，远程桌面的流畅度也受本地网络影响。'],
    ['可以只租主机，或单独询问账号价格吗？', '可以。选择「仅租主机」即可移除账号费用。主机和账号都能单独询价，选配账号仅限本人在租用的 Mac 上使用。'],
    ['账号受限或封禁后，如何处理？', '请联系 Tauva 核对订阅与交付情况。第三方平台的限制与申诉由该平台决定，补救或售后安排按订单处理，详见租用须知第五条。'],
    ['设备或网络出现故障怎么办？', '请提供订单号、故障发生时间和已遮盖个人信息的截图。我们会协助排查设备、网络或第三方服务故障，并按订单约定处理维修、更换或租期调整。'],
    ['可以提前退租吗？续租还是这个价格吗？', '付款前请确认退租和退款条件。续租需重新确认报价、租期和账号安排，页面参考价不代表未来续租价格。'],
    ['到期前需要保存什么？', '请定期备份重要文件，导出需要的对话，并在退租前退出个人账号。到期未续租后，设备与套餐账号的访问权限将收回。'],
    ['使用地区和第三方资格有什么要求？', '请按照实际所在地确认自己符合第三方平台的地区、年龄及使用资格要求。设备的部署地点不会改变这些要求，也不能用于规避任何限制。'],
  ],
  process: ['准备好，四步连接你的', '专属工作空间'],
  steps: [
    ['选择配置', '选择主机、租期和可选的 Claude 账号。'],
    ['确认订单', '核对配置、总价与租期，阅读须知后付款。'],
    ['部署交付', '预计付款后 1–2 天内，获取连接资料和使用说明。'],
    ['连接验收', '核对设备、网络和订阅档位，确认交付。'],
  ],
  contact: '联系购买',
  disclaimer: 'Mac、macOS、Claude 为各自权利人的商标。Tauva 独立提供租用服务，并非 Anthropic 官方。',
  dismiss: '关闭',
  openMail: '撰写租赁邮件',
  mailBody: '你好，Tauva！请为以下项目单独报价，确认供应情况、租期及交付安排。',
  mailHint: '请在邮件应用中发送申请。收到 Tauva 回复后，核对配置、租期和总价，再按约定方式付款。',
  conditions: [
    ['费用明细', '主机月租包含独享设备和当地宽带。可选 Claude 账号另计，仅含订阅额度，不含 API 和额外用量。以下为人民币分项估算。'],
    ['下单与交付', '请在付款前确认名额、内存与存储规格、费用、起止日期、交付时间及售后条件。预计收到款项并确认订单后 1–2 天交付，实际以订单为准。'],
    ['使用限制', '仅供承租人本人使用。请勿转租、共享、转售、提供代理或 API 中转、挖矿、滥用服务或绕过第三方限制。'],
    ['违规处理', '发现异常时，可能需要暂停访问以核实情况。恢复或终止服务的条件请在下单前与 Tauva 确认。'],
    ['Claude 账号与订阅', '账号仅在配套 Mac 上使用。若订阅与订单不符，请及时联系 Tauva 核实。账号状态、模型、额度与申诉结果由 Anthropic 决定，不保证无限额度或账号永久可用。'],
    ['故障与维护', '出现连接异常请记录时间和错误信息。设备、网络与平台故障需分别排查。维修、换机或延长租期的适用条件按订单执行。'],
    ['续租与到期', '续租请提前确认新的套餐价格、账号与租期。未续租时，到期会收回设备及账号访问权限。'],
    ['退租与售后', '提前结束服务、退款与售后按双方确认的订单处理。请在付款前了解具体条件，并保留订单和付款记录。'],
    ['数据与隐私', '请自行备份文件与对话，归还前退出个人账号。提供截图时请遮盖隐私信息。远程协助需事先获得你的授权。'],
    ['服务范围', 'Tauva 是独立服务商。运营商分配的网络地址、第三方服务可用性和本地网络质量可能影响使用体验。'],
    ['资格与凭据', '请按实际所在地核对第三方服务的适用地区、年龄与账号要求。妥善保存凭据，不要自行更改套餐账号密码、邮箱、付款及安全设置。'],
  ],
  instructions: [
    ['选择主机与可选账号', '可分别询价。请向 Tauva 确认设备配置、名额、可选账号和最终费用。'],
    ['核对订单并付款', '阅读租用须知，确认配置、月租、总价、起止时间和交付安排后，再按约定方式付款并保留凭据。'],
    ['等待部署', 'Tauva 按订单准备设备、远程桌面和订阅，交付时提供连接方法、登录资料与使用说明。'],
    ['首次连接与验收', '按说明连接 Mac，核对配置与网络，登录 Claude 并检查订阅档位、使用情况及租期。有异常请及时联系 Tauva。'],
    ['日常使用与保存', '在远程桌面内使用套餐账号。断开连接前保存工作，定期备份文件及导出对话。如需重装或修改远程设置，请先联系 Tauva。'],
    ['反馈问题', '请通过邮件提供订单信息、问题发生时间、操作步骤和已遮盖隐私内容的截图。不要发送密码或验证码。'],
    ['到期前续租', '如需续租，请提前确认价格、租期、订阅安排及是否沿用原账号。更换账号前请先导出需要的内容。'],
    ['结束服务', '不续租时请在到期前备份所需内容、退出个人账号。服务结束后远程权限及套餐账号将被收回。'],
  ],
};

const hk: RentalCopy = {
  label: 'Mac mini 與 Claude 套餐',
  title: '遙距租用方案',
  intro: '租用一部獨享的 Mac mini，可自備帳戶或加選 Claude 訂閱。主機及帳戶分開計價，裝置所在地、配置及名額請先向 Tauva 確認。',
  browse: '查看租用套餐',
  learn: '了解租用流程',
  diagram: 'Mac mini 外觀與連線',
  deviceAlt: '銀色 Mac mini 的正面、背面及頂部',
  connection: ['你的電腦', '遙距桌面', '遙距 Mac mini'],
  caption: '毋須收取實體裝置，直接用自己的電腦遙距操作。',
  facts: [
    ['遙距桌面連線', '從自己的電腦使用 macOS'],
    ['一人一機獨享', '主機與帳戶分開計價'],
    ['預計 1–2 天交付', '確認訂單及完成付款後開始部署'],
  ],
  choose: '配置你的 Mac mini',
  month: '/ 月',
  extras: ['獨享主機', '當地寬頻', '遙距設定指導'],
  hardware: '選擇主機',
  subscription: 'Claude 帳戶（選配）',
  price: '參考月租（人民幣）',
  monthly: '參考月租',
  host: '主機查詢',
  account: '帳戶查詢',
  saved: '比按月租用節省',
  termNote: '以下為主機月租，租期越長，月租越低。帳戶按原價另計。',
  compare: '比較配置與效能',
  detail: '配置與效能比較',
  specNote: '點選型號選擇主機。表內為參考配置，實際規格、存貨及價格以書面報價為準。',
  priceNote: '總額只供參考，實際費用以正式報價為準。',
  noAccount: '只租主機',
  optional: '自備帳戶，毋須加購',
  selected: '已選',
  back: '返回訂單',
  fields: ['處理器核心', '統一記憶體', 'SSD 儲存', '適用場景'],
  uses: ['文書處理、輕量開發', '日常開發、自動化測試', '多專案編譯、多容器開發', '大型編譯、影片剪輯'],
  term: '租期',
  duration: { 1: '1 個月', 3: '3 個月', 6: '6 個月', 12: '12 個月' },
  summary: '訂單摘要',
  calculation: '月租 × 租期',
  total: '預計總額',
  confirm: '確認支付',
  payment: '網上付款暫未開放，點擊不會扣款。',
  restock: '正在補貨，馬上就好',
  enquire: '整張訂單查詢',
  before: ['下單前，請先了解', '價格以人民幣計算，僅包括 Claude 訂閱額度，不包括 API 用量。帳戶僅限本人在配套 Mac 上使用，不可轉租、共用或作 API 中轉。Claude 的使用資格、額度和帳戶狀態由 Anthropic 決定。裝置配置、報價、交付時間及售後安排以 Tauva 與你確認的訂單為準。'],
  terms: '閱讀完整租用須知',
  guide: '查看完整使用流程',
  services: ['為遙距工作', '配好環境'],
  serviceIntro: '主機包括網絡及遙距連線指導，Claude 訂閱可按需要加選。',
  benefits: [
    ['獨享裝置與當地網絡', '每部 Mac mini 只供一位客戶使用，連接裝置所在地的寬頻。從自己的電腦遙距登入 macOS，下單前確認具體配置。'],
    ['私隱與遙距協助', '如需遙距協助，工作人員會先徵得你的同意，再按授權範圍操作。請定期備份重要檔案和對話。'],
    ['自選 Claude 訂閱', '可自備帳戶，或為租用的 Mac 加選 Claude 5x 或 10x。帳戶費用另列，級別及期限以訂單為準。'],
    ['部署交付與維護支援', '確認訂單及付款後，預計 1–2 天內完成部署。交付時提供連線資料及使用說明，裝置或網絡出現問題可聯絡 Tauva。'],
  ],
  faq: ['裝置、帳戶與租用', '常見', '問題'],
  faqIntro: '先了解裝置連線、帳戶使用與到期安排，再確認適合自己的套餐。',
  questions: [
    ['在香港使用，怎樣估算月租和延遲？', 'M6 16 GB 配搭 5x 或 10x 的單月租金為人民幣 ' + rentRange + ' 元，確認訂單並付款後預計 1–2 天部署。延遲視乎實際線路及裝置地點。建議透過辦公室網絡在上午及傍晚繁忙時間各試連 15 分鐘，記下輸入反應、畫面停頓及重新連線時間，再決定是否租用。'],
    ['需要把 Mac mini 寄給我嗎？', '毋須寄送。裝置留在訂單確認的部署地，你可透過自己的電腦遙距連線。交付時會提供連線方式及使用說明，遙距桌面的流暢度亦受本地網絡影響。'],
    ['可以只租主機，或單獨查詢帳戶價格嗎？', '可以。選擇「只租主機」即可移除帳戶費用。主機及帳戶均可單獨查詢，選配帳戶只限本人在租用的 Mac 上使用。'],
    ['帳戶受限或停用後如何處理？', '請聯絡 Tauva 核對訂閱及交付情況。第三方平台的限制與申訴由該平台決定，補救或售後安排按訂單處理，詳見租用須知第五條。'],
    ['裝置或網絡出現故障怎麼辦？', '請提供訂單編號、故障發生時間和已遮蓋個人資料的截圖。我們會協助排查裝置、網絡或第三方服務故障，並按訂單安排維修、更換或調整租期。'],
    ['可以提早退租嗎？續租會維持原價嗎？', '付款前請確認退租和退款條件。續租須重新確認報價、租期及帳戶安排，網頁參考價不代表日後續租價格。'],
    ['到期前需要儲存甚麼？', '請定期備份重要檔案，匯出所需對話，並於退租前登出個人帳戶。到期未續租，裝置與套餐帳戶的存取權限將被收回。'],
    ['使用地區和第三方資格有甚麼要求？', '請按實際所在地確認自己符合第三方平台的地區、年齡及使用資格要求。裝置的部署地點不會改變這些要求，亦不可用作規避任何限制。'],
  ],
  process: ['準備好，四步連接你的', '專屬工作空間'],
  steps: [
    ['選擇配置', '選擇主機、租期及自選 Claude 帳戶。'],
    ['確認訂單', '核對配置、總價與租期，閱讀須知後付款。'],
    ['部署交付', '預計付款後 1–2 天內取得連線資料與使用說明。'],
    ['連線驗收', '核對裝置、網絡及訂閱級別，確認交付。'],
  ],
  contact: '聯絡購買',
  disclaimer: 'Mac、macOS、Claude 為各自權利人的商標。Tauva 獨立提供租用服務，並非 Anthropic 官方。',
  dismiss: '關閉',
  openMail: '撰寫租賃電郵',
  mailBody: '你好，Tauva！請就以下項目提供分項報價，確認供應情況、租期及交付安排。',
  mailHint: '請用電郵傳送申請。收到 Tauva 回覆後，核對配置、租期及總額，再按約定方式付款。',
  conditions: [
    ['費用明細', '主機月租包括獨享裝置及當地寬頻。自選 Claude 帳戶另計，只包括訂閱額度，不包括 API 及額外用量。下表為人民幣分項估算。'],
    ['下單與交付', '付款前請確認名額、記憶體與儲存規格、費用、起止日期、交付時間及售後條件。預計收款及確認訂單後 1–2 天交付，實際以訂單為準。'],
    ['使用限制', '只供承租人本人使用。請勿轉租、共用、轉售、提供代理或 API 中轉、挖礦、濫用服務或繞過第三方限制。'],
    ['違規處理', '發現異常時，可能需要暫停存取以核實情況。恢復或終止服務的條件請於下單前與 Tauva 確認。'],
    ['Claude 帳戶與訂閱', '帳戶僅在配套 Mac 上使用。如訂閱與訂單不符，請盡快聯絡 Tauva 核實。帳戶狀態、模型、額度及申訴結果由 Anthropic 決定，並不保證無限額度或帳戶永久可用。'],
    ['故障與維護', '如連線出現問題，請記錄時間及錯誤訊息。裝置、網絡及平台故障須分別排查。維修、換機或延長租期的適用條件按訂單執行。'],
    ['續租與到期', '續租請提前確認新套餐價格、帳戶及租期。未續租時，到期將收回裝置與帳戶的存取權限。'],
    ['退租與售後', '提早結束服務、退款與售後按雙方確認的訂單處理。請於付款前了解具體條件，並保留訂單及付款紀錄。'],
    ['資料與私隱', '請自行備份檔案與對話，歸還前登出個人帳戶。提供截圖時請遮蓋私人資料。遙距協助須事先取得你的授權。'],
    ['服務範圍', 'Tauva 是獨立服務商。營運商分配的網絡位址、第三方服務可用性和本地網絡質素或會影響使用體驗。'],
    ['資格與憑據', '請按實際所在地核對第三方服務的適用地區、年齡與帳戶要求。妥善保管憑據，請勿自行更改套餐帳戶密碼、電郵地址、付款或安全設定。'],
  ],
  instructions: [
    ['選擇主機及自選帳戶', '可分別查詢。請向 Tauva 確認裝置配置、名額、自選帳戶及最終費用。'],
    ['核對訂單並付款', '閱讀租用須知，確認配置、月租、總價、起止日期及交付安排後，按約定方式付款並保留憑據。'],
    ['等待部署', 'Tauva 按訂單準備裝置、遙距桌面及所選訂閱，交付時提供連線方法、登入資料及使用說明。'],
    ['首次連線與驗收', '按說明連接 Mac，核對配置及網絡，登入 Claude 並檢查訂閱級別、使用情況及租期。如有異常，請盡快聯絡 Tauva。'],
    ['日常使用與儲存', '在遙距桌面內使用套餐帳戶。中斷連線前儲存工作，定期備份檔案及匯出對話。如需重新安裝系統或更改遙距設定，請先聯絡 Tauva。'],
    ['反映問題', '請以電郵提供訂單資料、問題發生時間、操作步驟及已遮蓋私人資料的截圖。請勿傳送密碼或驗證碼。'],
    ['到期前續租', '如需續租，請提前確認價格、租期、訂閱安排及是否沿用原帳戶。更換帳戶前請先匯出所需內容。'],
    ['結束服務', '若不續租，請在到期前備份所需內容、登出個人帳戶。服務結束後遙距權限及套餐帳戶將被收回。'],
  ],
};

const en: RentalCopy = {
  label: 'Mac mini and Claude rental',
  title: 'Remote rental',
  intro: 'Rent a dedicated Mac mini and bring your own account or add a Claude subscription. Hardware and accounts are priced separately. Check the location, configuration and availability with Tauva.',
  browse: 'View rental plans',
  learn: 'How it works',
  diagram: 'Mac mini and remote access',
  deviceAlt: 'Front, rear and top views of the silver Mac mini',
  connection: ['Your computer', 'Remote desktop', 'Remote Mac mini'],
  caption: 'Work remotely from your own computer. No hardware delivery needed.',
  facts: [
    ['Remote desktop', 'Access macOS from your computer'],
    ['Yours alone', 'Separate Mac and account pricing'],
    ['Estimated setup in 1–2 days', 'Deployment starts after order confirmation and payment'],
  ],
  choose: 'Configure your Mac mini',
  month: '/ mo',
  extras: ['Dedicated Mac', 'Local broadband', 'Remote setup help'],
  hardware: 'Choose a Mac',
  subscription: 'Claude account (optional)',
  price: 'Est. monthly rent (CNY)',
  monthly: 'Monthly',
  host: 'Request a Mac quote',
  account: 'Request an account quote',
  saved: 'Saved vs. monthly rental',
  termNote: 'Longer terms lower the monthly Mac rate. Account rates stay the same.',
  compare: 'Compare specs and performance',
  detail: 'Specs and performance',
  specNote: 'Select a model to update your order. Specifications, availability and prices are subject to a written quote.',
  priceNote: 'The estimate includes any term discount. Confirm the final price before ordering.',
  noAccount: 'Mac only',
  optional: 'Use your own account',
  selected: 'Selected',
  back: 'Back to order',
  fields: ['CPU cores', 'Unified memory', 'SSD storage', 'Best suited for'],
  uses: ['Office work and light coding', 'Development and test automation', 'Parallel builds and containers', 'Large builds and video editing'],
  term: 'Rental term',
  duration: { 1: '1 month', 3: '3 months', 6: '6 months', 12: '12 months' },
  summary: 'Order summary',
  calculation: 'Rate × term',
  total: 'Estimated total',
  confirm: 'Confirm payment',
  payment: 'Online payment is unavailable. You won’t be charged.',
  restock: 'Restocking now. Back soon!',
  enquire: 'Request a full quote',
  before: ['Before you order', 'Prices are in CNY. Only the included Claude subscription quota applies. API usage is not included. Use the account only on your assigned Mac. The plan cannot be sublet, shared or used as an API relay. Anthropic determines Claude eligibility, usage limits and account status. Confirm specifications, pricing, delivery and support with Tauva before ordering.'],
  terms: 'Read rental terms',
  guide: 'Read the full setup guide',
  services: ['Ready for ', 'remote work'],
  serviceIntro: 'Broadband and remote access guidance come with the Mac. A Claude subscription is optional.',
  benefits: [
    ['Dedicated hardware and local broadband', 'Only you use this Mac mini. Connect to macOS over the host site’s broadband from your own computer. Confirm specifications before ordering.'],
    ['Privacy and remote assistance', 'Support staff need your permission before connecting and will only work within the scope you approve. Back up your files and chats regularly.'],
    ['Optional Claude account', 'Use your own account or add Claude 5x or 10x to your rented Mac. The account is billed separately. Confirm the tier and dates before ordering.'],
    ['Setup and support', 'Allow 1–2 days for setup after confirmation and payment. Tauva provides instructions and can help with hardware and connection issues.'],
  ],
  faq: ['Hardware, accounts and rentals', 'Common ', 'questions'],
  faqIntro: 'Check how to connect, use your subscription and prepare for the end of your rental.',
  questions: [
    ['What should I budget and how do I test latency from Hong Kong?', 'For a one-month rental, an M6 with 16 GB and Claude 5x or 10x costs an estimated CNY ' + rentRange + '. Allow an estimated 1–2 days for setup after confirmation and payment. Latency depends on the route and host location. Try 15 minutes on your office network in the morning and again at the evening peak. Record typing response, pauses and reconnection time.'],
    ['Will you ship the Mac mini to me?', 'No. Your Mac stays at the agreed site. We provide instructions to connect remotely from your computer. Performance also depends on your local network.'],
    ['Can I rent just the Mac or ask about account pricing separately?', 'Yes. Select Mac only to remove the subscription charge. You can request separate quotes. An optional account is for your use on the rented Mac only.'],
    ['What if the account is restricted or suspended?', 'Contact Tauva to check the subscription against your order. The platform decides restrictions and appeals. Support follows your order terms. See section 5 of the rental terms.'],
    ['What if the Mac or network stops working?', 'Send your order number, the time of the issue and a screenshot with personal details hidden. We will investigate and arrange repairs, replacement or a rental adjustment under your order terms.'],
    ['Can I end the rental early? Will my renewal price change?', 'Check cancellation and refund conditions before paying. Confirm the new rate, dates and account arrangements before renewing. Current estimates do not guarantee future rates.'],
    ['What should I save before the rental ends?', 'Back up files, export chats and sign out of personal accounts before your rental ends. Access to the device and subscription is withdrawn at expiry unless you renew.'],
    ['Which location and eligibility requirements apply?', 'Check the provider’s location, age and eligibility requirements for where you actually live and work. The hosting location does not change those requirements or allow you to bypass restrictions.'],
  ],
  process: ['Four steps to ', 'your workspace'],
  steps: [
    ['Choose a setup', 'Select your Mac, rental term and optional Claude account.'],
    ['Confirm your order', 'Check the price, specifications, rental period and terms before paying.'],
    ['Get connected', 'Expect access details and instructions 1–2 days after payment.'],
    ['Verify the setup', 'Check your Mac, network and subscription tier.'],
  ],
  contact: 'Contact sales',
  disclaimer: 'Mac, macOS and Claude are trademarks of their respective owners. Tauva provides rentals independently and does not represent Anthropic.',
  dismiss: 'Close',
  openMail: 'Draft rental email',
  mailBody: 'Hello Tauva, please send an itemized quote and confirm availability, dates and delivery for the requested items.',
  mailHint: 'Send the request in your email app. When Tauva replies, check the specifications, dates and final price before paying as agreed.',
  conditions: [
    ['Itemized pricing', 'Mac rent includes a dedicated device and local broadband. Optional account rent covers subscription usage only. API and additional usage are excluded. Estimates are in CNY.'],
    ['Ordering and delivery', 'Before paying, confirm availability, memory, storage, fees, rental dates, setup time and support. The estimated setup time is 1–2 days after confirmation and payment. Check your order for the agreed date.'],
    ['Acceptable use', 'The rental is for one person. Do not sublet, share, resell, proxy, relay API traffic, mine cryptocurrency, abuse the service or bypass third-party restrictions.'],
    ['Misuse', 'Access may be paused to investigate unusual activity. Confirm conditions for restoring or terminating access with Tauva before ordering.'],
    ['Claude account and subscription', 'Use the account only on the assigned Mac. Tell Tauva if the subscription differs from your order. Anthropic controls account status, models, usage limits and appeals. Usage and continued access are subject to these controls.'],
    ['Maintenance and outages', 'Record the time and error message. Hardware, connectivity and platform issues require separate checks. Your order defines when repairs, replacements and extensions apply.'],
    ['Renewal and expiry', 'Confirm the new rate, account arrangements and rental dates in advance. Access to the device and account ends at expiry unless renewed.'],
    ['Cancellations and support', 'Early termination, refunds and support follow the terms of your order. Review these before paying and retain order and payment records.'],
    ['Data and privacy', 'Back up files and chats and sign out of personal accounts before returning the device. Redact screenshots. Remote assistance requires your prior permission.'],
    ['Service scope', 'Tauva is an independent provider. Network addresses assigned by carriers, third-party availability and the quality of your connection can affect service.'],
    ['Eligibility and credentials', 'Check age, location and account requirements where you actually use the service. Protect your credentials and leave account passwords, email addresses, payment and security settings unchanged.'],
  ],
  instructions: [
    ['Select a Mac and optional account', 'Request separate quotes or a combined estimate. Confirm availability and final pricing with Tauva.'],
    ['Review and pay', 'Read the terms and confirm specifications, monthly and total costs, rental dates and delivery. Pay using the agreed method and keep your receipt.'],
    ['Wait for setup', 'Tauva prepares the device, remote desktop and any selected subscription, then provides connection instructions and sign-in details.'],
    ['Check your first connection', 'Connect to your Mac, verify its specifications and network, then sign in to Claude to check your tier and term. Report any issues promptly.'],
    ['Work and save', 'Use the account within your remote desktop. Save before disconnecting and back up files and chats regularly. Contact Tauva before reinstalling or changing remote access settings.'],
    ['Report problems', 'Email your order details, time of the issue, steps taken and a redacted screenshot. Never send passwords or verification codes.'],
    ['Renew in advance', 'Check rates, dates, subscription details and whether your account will stay the same. Export any chats you need before changing accounts.'],
    ['End your rental', 'Back up your data and sign out of personal accounts before expiry. Remote and subscription access ends when your rental closes.'],
  ],
};

export const catalog = { 'zh-CN': cn, 'zh-HK': hk, en } satisfies Record<Locale, RentalCopy>;
