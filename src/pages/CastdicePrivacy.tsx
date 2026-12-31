import { useSite } from '../i18n';
import type { Locale } from '../i18n/routes';

const processorTerms = 'https://www.tencentcloud.com/document/product/1300/78953';
const privacyEmail = 'privacy@tauva.hk';

type Notice = {
  updated: string;
  intro: string;
  sections: { id: string; title: string; paragraphs: string[]; terms?: string }[];
  support: string;
  contact: string;
  deletion: { title: string; request: string; action: string; outcome: string };
  rights: string;
};

const notices: Record<Locale, Notice> = {
  'zh-HK': {
    updated: '更新日期 2027 年 1 月 1 日',
    intro: '你可以用 CastCards 記錄日常開支，核對每筆消費的回贈。是否使用 CastAI，由你決定。',
    sections: [
      {
        id: 'account', title: '登入與帳戶資料',
        paragraphs: [
          '登入時，我們會用電郵地址、用戶名稱及登入識別碼核對身份，保障帳戶安全。如你使用密碼，伺服器會保存密碼的雜湊值。如你選用 Apple 或 Google 登入，我們會核對該服務提供的識別碼及電郵地址（如有）。',
          '聯絡電話可選填。早期版本使用分期功能時可能仍會提示填寫。如你提供電話號碼，我們會隨帳戶保存。',
          '使用 Google 登入時，視乎你使用的功能及授權，Google 登入元件可能處理姓名、電郵、電話及概略位置。提供及分析服務時，元件也可能使用用戶識別碼及其他資料。分析用途還可能涉及裝置識別碼及使用資料。',
        ],
      },
      {
        id: 'ledger', title: '卡包、帳本與回贈',
        paragraphs: [
          '為方便你分辨同款信用卡，卡包會在你的帳戶保存發卡機構、卡種、卡號首四位及尾四位。請勿輸入完整卡號、安全碼或網上銀行密碼。',
          '你可以在帳本查閱過往開支，核對退款和回贈。你確認的帳目會儲存在我們的伺服器，包括金額、幣種、日期、類別、付款方式，以及你填寫的商戶和備註。',
          '我們亦會保存你的退款、預算、消費計劃、帳單、分期、還款及回贈紀錄。這些紀錄用於分析開支。我們會按你持有的卡、簽賬進度及回贈偏好推薦用卡。',
          '搜尋卡庫時，輸入卡名或銀行名稱即可，請勿輸入卡號。搜尋字詞會傳送至伺服器，亦可能記錄在技術日誌中。',
        ],
      },
      {
        id: 'device', title: '相片、語音與匯入',
        paragraphs: [
          '選擇拍攝或讀取收據時，裝置會按需要要求相機或相片權限。收據相片在裝置上預覽。在支援匯入月結單的版本，原檔留在裝置上。確認儲存後，帳目資料才會寫入伺服器。另行傳送給 CastAI 的附件則會上傳。',
          '使用語音記帳須允許使用咪高峰及語音辨識。支援的裝置會在本機將語音轉為文字草稿。這項功能不會儲存或上傳錄音。你也可以手動輸入。',
        ],
      },
      {
        id: 'castai', title: 'CastAI 會收到甚麼？',
        paragraphs: [
          '若你尚未設定 AI 分享，每次傳送文字問題前都要確認。早期版本會在輸入欄提示。單次授權只適用於這次提問，不會開啟持續分享。',
          '為回答你的問題，CastAI 會透過騰訊雲 TokenHub 將問題傳送給 DeepSeek。即使只授權一次，傳送的內容也可能包括相關對話、你的偏好及已儲存的 AI 記憶。我們以獨立的訪客識別碼連繫歷史對話。',
          '單次提問不會附加新檔案或帳目。在支援附件的版本中，另行允許持續分享後才可傳送附件。你主動傳送的圖片或 PDF 會上傳至 Cloudflare R2，供 AI 處理。請先遮蓋敏感資料。',
          '一般查帳會在本機理解問題。若你已允許分享，並選擇讓 CastAI 理解查帳問題，模型只會收到你確認的問題，不會附上帳本明細。你可在「設定 → 私隱與通知」撤回許可。撤回會停止後續分享，已傳送的資料按下列期限處理。',
        ],
      },
      {
        id: 'retention', title: '資料保留與清理',
        paragraphs: [
          '我們在帳戶使用期間保留帳戶及帳目資料。為保障帳戶及排查故障，我們會記錄登入時間、IP 地址及裝置資料。登入失效後，安全日誌和備份可能仍會保留，清理時間與帳戶不同。',
          'CastAI 對話自建立起 7 天到期，已上傳的附件自最後使用起 14 天到期。檔案須待儲存服務執行清理才實際移除。刪除對話不會同時刪除附件或 AI 記憶。部分 AI 記憶沒有固定到期日。停用帳戶不會自動清除這些記憶，團隊會在處理刪戶申請時一併跟進。',
          '模型服務商另有資料保留安排，視乎服務地區及設定而定。',
        ],
        terms: '查閱騰訊雲資料處理條款',
      },
      {
        id: 'links', title: '優惠及外部連結',
        paragraphs: [
          '為方便你日後查閱，我們會保存你關注的卡片、優惠及優惠登記狀態。系統亦可能記錄你有否開啟優惠訊息。',
          '我們不會向廣告商出售或出租你的個人資料。',
          '當你開啟優惠、申請或合作服務連結時，我們可能記錄連結來源及開啟結果。連結可帶有來源標記。你在外部網站或應用程式提交的資料由相關服務商按其私隱政策處理。',
        ],
      },
    ],
    support: 'CastCards 由無界雲彗有限公司（Tauva Limited）營運。如你聯絡客服，我們會使用你的電郵地址、來信及你提供的附件跟進查詢。舉報時，我們會記錄帳戶、相關訊息或項目、提交時間及你提供的原因，以便核查和處理。',
    deletion: {
      title: '刪除 CastCards 帳戶',
      request: `毋須安裝或登入 App。你可電郵至 ${privacyEmail}，申請刪除帳戶及相關資料。請勿提供密碼、驗證碼或完整卡號。`,
      action: '以電郵申請刪除',
      outcome: '團隊會先核實身份，再以人手處理帳戶、卡包、帳目、CastAI 對話、附件及 AI 記憶的刪除，並以電郵回覆結果。如有資料須保留，我們會說明原因及保留期限。安全日誌和備份的保留安排見上文。',
    },
    contact: '查閱、更正及刪除資料',
    rights: '你可在「設定 → 私隱與通知 → 刪除帳戶」核實身份並提出申請。申請獲受理後，帳戶會停用，資料會分項處理。請保留回執查詢進度。如要查閱、更正或刪除個人資料，或查詢 AI 記憶的處理情況，請聯絡我們。',
  },
  'zh-CN': {
    updated: '更新日期 2027 年 1 月 1 日',
    intro: '你可以用 CastCards 记录日常开支，核对每笔消费的返现。是否使用 CastAI，由你决定。',
    sections: [
      {
        id: 'account', title: '登录与账户资料',
        paragraphs: [
          '登录时，我们会用邮箱、用户名和登录标识符核实身份，保护账户安全。如果你使用密码，服务器会保存密码的哈希值。如果你使用 Apple 或 Google 登录，我们会核验该服务提供的标识符和邮箱地址（如有）。',
          '联系电话可选填。早期版本使用分期功能时可能仍会提示填写。如果你提供电话号码，我们会将它保存在你的账户中。',
          '使用 Google 登录时，根据你使用的功能和授权，Google 登录组件可能处理姓名、邮箱、电话和大致位置。为提供和分析服务，组件还可能使用用户标识符和其他数据。分析用途还可能涉及设备标识符和使用数据。',
        ],
      },
      {
        id: 'ledger', title: '卡包、账本与返现',
        paragraphs: [
          '为方便你区分同款信用卡，卡包会在你的账户中保存发卡机构、卡片类型、卡号前四位和后四位。请勿输入完整卡号、安全码或网银密码。',
          '你可以在账本中查看以往的支出，核对退款和返现。你确认的账目会保存在我们的服务器上，包括金额、币种、日期、类别、付款方式，以及你填写的商户和备注。',
          '我们也会保存你的退款、预算、消费计划、账单、分期、还款和返现记录。这些记录用于分析支出。我们会根据你持有的卡、消费进度和奖励偏好推荐用卡。',
          '搜索卡库时，输入卡名或银行名称即可，请勿输入卡号。搜索词会发送至服务器，也可能记录在技术日志中。',
        ],
      },
      {
        id: 'device', title: '照片、语音与导入',
        paragraphs: [
          '拍摄或选择收据时，设备会按需请求相机或相册权限。收据照片在设备上预览。在支持导入月结单的版本，原文件保留在设备上。确认保存后，账目数据才会写入服务器。另行发送给 CastAI 的附件会上传。',
          '使用语音记账需授权麦克风和语音识别。支持该功能的设备在本机将语音转为文字草稿。这项功能不会保存或上传录音。你也可以手动输入。',
        ],
      },
      {
        id: 'castai', title: 'CastAI 会收到什么？',
        paragraphs: [
          '如果你尚未设置 AI 分享，每次发送文字问题前都需要确认。早期版本会在输入栏提示。单次授权只适用于这次提问，不会开启持续分享。',
          '为了回答你的问题，CastAI 会通过腾讯云 TokenHub 将问题发送给 DeepSeek。即使只授权一次，发送的内容也可能包括相关对话、你的偏好和已保存的 AI 记忆。我们使用单独的访客标识符关联历史对话。',
          '单次提问不会附加新文件或账目。在支持附件的版本中，另行允许持续分享后才能发送附件。你主动发送的图片或 PDF 会上传至 Cloudflare R2，供 AI 处理。请先遮盖敏感信息。',
          '普通查账在本机理解问题。如果你已允许分享，并选择让 CastAI 理解查账问题，模型只会收到你确认的问题，不会附上账本明细。你可在“设置 → 隐私与通知”撤回授权。撤回会停止后续分享，已发送的数据按下列期限处理。',
        ],
      },
      {
        id: 'retention', title: '数据保留与清理',
        paragraphs: [
          '我们在账户使用期间保留账户及账目数据。为保障账户和排查故障，我们会记录登录时间、IP 地址和设备信息。登录失效后，安全日志和备份仍可能保留，清理时间与账户不同。',
          'CastAI 对话自创建起 7 天到期，已上传的附件自最后使用起 14 天到期。文件要等存储服务执行清理后才会实际移除。删除对话不会同时删除附件或 AI 记忆。部分 AI 记忆没有固定到期日。停用账户不会自动清除这些记忆，团队会在处理删号申请时一并跟进。',
          '模型服务商另有数据保留安排，具体取决于服务地区和配置。',
        ],
        terms: '查看腾讯云数据处理条款',
      },
      {
        id: 'links', title: '优惠与外部链接',
        paragraphs: [
          '为方便你日后查看，我们会保存你关注的卡片、优惠和优惠登记状态。系统还可能记录你是否打开了优惠消息。',
          '我们不会向广告商出售或出租你的个人信息。',
          '你打开优惠、申请或合作服务链接时，我们可能记录链接来源及打开结果。链接可能带有来源标记。你在外部网站或应用中提交的资料由相关服务商按其隐私政策处理。',
        ],
      },
    ],
    support: 'CastCards 由无界云彗有限公司（Tauva Limited）运营。你联系客服时，我们会使用你的邮箱地址、来信和你提供的附件跟进问题。举报时，我们会记录账户、相关消息或项目、提交时间及你提供的原因，以便核查处理。',
    deletion: {
      title: '删除 CastCards 账户',
      request: `无需安装或登录 App。你可以发邮件至 ${privacyEmail}，申请删除账户及相关数据。请勿提供密码、验证码或完整卡号。`,
      action: '通过邮件申请删除',
      outcome: '团队会先核实身份，再人工处理账户、卡包、账目、CastAI 对话、附件及 AI 记忆的删除，并通过邮件回复结果。如有数据需要保留，我们会说明原因及保留期限。安全日志和备份的保留说明见上文。',
    },
    contact: '查阅、更正及删除资料',
    rights: '你可在“设置 → 隐私与通知 → 删除账户”验证身份并提交申请。申请受理后，账户会停用，数据分项处理。请保留回执查询进度。如需查阅、更正或删除个人信息，或查询 AI 记忆的处理情况，请联系我们。',
  },
  en: {
    updated: 'Updated 1 January 2027',
    intro: 'With CastCards, you can record everyday spending and check the rewards on each purchase. CastAI is optional.',
    sections: [
      {
        id: 'account', title: 'Signing in',
        paragraphs: [
          'We use your email, username and sign-in identifiers to manage and secure your account. For password sign-in, we store a password hash. If you choose Apple or Google, we verify the identifier and any email address the provider supplies.',
          'Your contact number is optional. Earlier versions may still ask for it when you use instalment features. If you provide a number, we keep it with your account details.',
          'If you choose Google sign-in, Google’s sign-in component may process your name, email, phone number and approximate location to provide that service, depending on your settings and permissions. It may also use user identifiers and other data for functionality and analytics, and device identifiers and usage data for analytics.',
        ],
      },
      {
        id: 'ledger', title: 'Your wallet, ledger and rewards',
        paragraphs: [
          'To help you tell similar cards apart, we save the issuer, card type and the first four and last four digits of the card number in your account. Please do not enter a full card number, security code or banking password.',
          'Your ledger lets you review past spending, refunds and rewards. We save the entries you confirm on our servers. These include amounts, currencies, dates, categories, payment methods and any merchant names or notes you enter.',
          'We also keep records of your refunds, budgets, spending plans, statements, instalments, repayments and rewards. We use these records to show spending patterns and recommend cards based on the cards you hold, progress towards spending targets and reward preferences.',
          'To search the card catalogue, enter a card or bank name. Please leave out card numbers. Your search terms go to our servers and may appear in technical logs.',
        ],
      },
      {
        id: 'device', title: 'Photos, voice entry and imports',
        paragraphs: [
          'Your device asks for camera or photo access as needed when you capture or select a receipt. Receipts are previewed on your device. In versions supporting statement imports, the original file stays on the device. When you confirm an entry, its details are saved on our servers. Files you separately send to CastAI are uploaded.',
          'Voice entry requires microphone and speech recognition permissions. Supported devices transcribe speech locally into a draft. Voice entry does not save or upload audio. You can type instead.',
        ],
      },
      {
        id: 'castai', title: 'What does CastAI receive?',
        paragraphs: [
          'If you have not set an AI sharing preference, we ask you to confirm each time you send a text question. Earlier versions show a prompt in the message field. Giving one-time permission does not enable ongoing sharing.',
          'To answer your question, CastAI sends it to DeepSeek through Tencent Cloud TokenHub. Even with one-time permission, the request may include relevant chat history, your preferences and saved AI memories. A separate guest identifier links your conversations.',
          'A one-time request includes no new attachments or ledger entries. In versions that support attachments, you can send files after separately allowing ongoing sharing. Images or PDFs you choose to send are uploaded to Cloudflare R2 for AI processing. Redact sensitive information first.',
          'Regular ledger searches interpret questions on your device. If you allow sharing and choose AI assistance, the model receives the question you confirm without your ledger entries. You can withdraw permission in Settings → Privacy and notifications. This stops future sharing. The retention periods below apply to previously shared data.',
        ],
      },
      {
        id: 'retention', title: 'Retention and removal',
        paragraphs: [
          'We keep your account and ledger records while you use your account. We record sign-in times, IP addresses and device details for security and troubleshooting. Security logs and backups can outlast your session and have separate cleanup schedules.',
          'CastAI chats expire 7 days after creation and uploaded attachments expire 14 days after last use. Removing files from storage requires a separate cleanup process. Deleting a chat does not also delete attachments or AI memories. Some AI memories have no fixed expiry. Deactivating an account does not automatically erase them. Our team handles them as part of your deletion request.',
          'The model service has separate retention terms that depend on the service region and configuration.',
        ],
        terms: 'Read the Tencent Cloud data processing terms',
      },
      {
        id: 'links', title: 'Offers and external links',
        paragraphs: [
          'We save the cards and offers you follow and your offer registration status for later reference. We may also record whether you opened an offer notification.',
          'We do not sell or rent your personal information to advertisers.',
          'If you open a link to an offer, application or partner service, we may record the source and whether the link opened. The link may include a source tag. The provider’s own privacy policy governs information you submit on its website or app.',
        ],
      },
    ],
    support: 'Tauva Limited operates CastCards. We use your email address, correspondence and any files you send to respond to support requests. To investigate reports, we record your account, the relevant message or item, when you reported it and any reason you provide.',
    deletion: {
      title: 'Delete your CastCards account',
      request: `Email ${privacyEmail} to request deletion of your account and associated data without installing or signing in to the app. Never include passwords, verification codes or full card numbers.`,
      action: 'Request deletion by email',
      outcome: 'Our team will verify your identity and manually process the deletion of your account, saved cards, ledger entries, CastAI chats, attachments and AI memories. We will reply by email with the outcome. If we need to retain any data, we will explain why and for how long. See the retention information above for security logs and backups.',
    },
    contact: 'Access, corrections and deletion',
    rights: 'To request deletion, verify your identity under Settings → Privacy and notifications → Account deletion. Once we accept the request, we deactivate the account and process each part separately. Keep your receipt to check progress. Contact us to access, correct or delete personal data or ask about AI memories.',
  },
};

export default function CastdicePrivacy() {
  const { locale, t } = useSite();
  const notice = notices[locale];
  const { deletion } = notice;

  return (
    <div className="bg-white text-slate-900">
      <main id="main" tabIndex={-1} className="mx-auto max-w-4xl px-5 py-10 sm:px-10 sm:py-16">
        <article>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{t('title.castdice/privacy')}</h1>
          <p className="mt-3 text-sm text-slate-600"><time dateTime="2027-01-01">{notice.updated}</time></p>
          <p className="mt-7 text-lg leading-relaxed">{notice.intro}</p>
          <a href="#contact" className="inline-flex min-h-11 items-center text-blue-800 underline underline-offset-4">{deletion.title}</a>
          {notice.sections.map(section => (
            <section key={section.id} id={section.id} className="mt-9 border-t border-slate-200 pt-7">
              <h2 className="text-xl font-semibold sm:text-2xl">{section.title}</h2>
              {section.paragraphs.map(paragraph => (
                <p key={paragraph} className="mt-3 leading-7 text-slate-700">{paragraph}</p>
              ))}
              {section.terms && (
                <a href={processorTerms} className="inline-flex min-h-11 items-center text-blue-800 underline underline-offset-4">{section.terms}</a>
              )}
            </section>
          ))}
          <section id="contact" className="mt-9 scroll-mt-40 border-t border-slate-200 pt-7">
            <h2 className="text-xl font-semibold sm:text-2xl">{deletion.title}</h2>
            <p className="mt-3 leading-7 text-slate-700">{deletion.request}</p>
            <a href={`mailto:${privacyEmail}?subject=${encodeURIComponent(deletion.title)}`} className="my-3 inline-flex min-h-11 items-center rounded-lg bg-blue-800 px-4 py-2 font-medium text-white">{deletion.action}</a>
            <p className="leading-7 text-slate-700">{deletion.outcome}</p>
            <h3 className="mt-6 text-lg font-semibold">{notice.contact}</h3>
            <p className="mt-3 leading-7 text-slate-700">{notice.support}</p>
            <p className="mt-3 leading-7 text-slate-700">{notice.rights}</p>
            <a href={'mailto:' + privacyEmail} className="inline-flex min-h-11 items-center text-blue-800 underline underline-offset-4">{privacyEmail}</a>
          </section>
        </article>
      </main>
    </div>
  );
}
