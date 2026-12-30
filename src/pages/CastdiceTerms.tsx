/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowLeft } from 'lucide-react';
import { useSite } from '../i18n';

export default function CastdiceTerms() {
  const { locale, chinese, href, t } = useSite();
  const isZh = locale !== 'en';

  return (
    <main id="main" tabIndex={-1} className="bg-white text-zinc-900 min-h-screen font-sans selection:bg-[#76b900]/20 selection:text-zinc-900">
      <article className="py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-10">
          <div className="mb-6">
            <a href={href('/castdice')} className="group inline-flex min-h-11 items-center text-zinc-600 hover:text-zinc-900 transition-colors duration-300">
              <div className="w-10 h-10 rounded-full bg-zinc-50 ring-1 ring-zinc-200 flex items-center justify-center mr-4 group-hover:-translate-x-1 transition-transform duration-300 shadow-sm">
                <ArrowLeft className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm tracking-wide">
                {isZh ? '返回 CastCards' : 'Back to CastCards'}
              </span>
            </a>
          </div>

          <div className="mb-7 pb-6 border-b border-zinc-200">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-balance text-zinc-900">
              {t('title.castdice/terms')}
            </h1>
            <p className="mt-3 text-sm text-zinc-600">
              <time dateTime="2026-12-30">{isZh ? '更新日期 2026 年 12 月 30 日' : 'Updated 30 December 2026'}</time>
            </p>
          </div>

          {isZh ? (
            <div className="text-zinc-700 leading-7 space-y-8">
              <p className="text-lg font-medium text-zinc-900">
                {chinese("請仔細閱讀本用戶協議。下載、安裝或使用 CastCards 應用即表示您同意受這些條款的約束。這些條款旨在保護您的權益並明確我們的責任界限。", "请仔细阅读本用户协议。下载、安装或使用 CastCards 应用即表示您同意受这些条款的约束。这些条款旨在保护您的权益并明确我们的责任界限。")}
              </p>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">{chinese("1. 服務概述與應用性質", "1. 服务概述与应用性质")}</h2>
                <p className="mb-4">
                  {chinese("CastCards 幫助您記錄日常開支、比較手上信用卡的預計回贈及追蹤用卡權益。", "CastCards 帮助您记录日常支出、比较已有信用卡的预计返现及跟踪用卡权益。")}
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4 font-medium text-zinc-800">
                  <li>{chinese("本應用提供的所有分析結果、信用卡推薦和回饋計算僅供參考，不構成任何形式的財務、投資、税務或法律建議。", "本应用提供的所有分析结果、信用卡推荐和回馈计算仅供参考，不构成任何形式的财务、投资、税务或法律建议。")}</li>
                  <li>{chinese("我們不保證推薦結果的絕對準確性，因為銀行政策和信用卡權益可能隨時發生變更。用戶在作出最終財務決定前，應以發卡銀行的官方信息為準。", "我们不保证推荐结果的绝对准确性，因为银行政策和信用卡权益可能随时发生变更。用户在做出最终财务决策前，应以发卡银行的官方信息为准。")}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">{chinese("2. 許可與使用限制", "2. 许可与使用限制")}</h2>
                <p className="mb-4">
                  {chinese("在您同意遵守本條款的前提下，Tauva Limited 授予您一項有限的、非排他性的、不可轉讓的許可，允許您在您擁有或控制的設備上使用本應用。您不得：", "在您同意遵守本条款的前提下，Tauva Limited 授予您一项有限的、非排他性的、不可转让的许可，允许您在您拥有或控制的设备上使用本应用。您不得：")}
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>{chinese("將本應用用於任何非法、欺詐或未經授權的目的。", "将本应用用于任何非法、欺诈或未经授权的目的。")}</li>
                  <li>{chinese("反向工程、反編譯、反彙編或試圖獲取應用的源代碼。", "反向工程、反编译、反汇编或试图获取应用的源代码。")}</li>
                  <li>{chinese("利用本應用進行商業諮詢服務或向第三方收取費用。", "利用本应用进行商业咨询服务或向第三方收取费用。")}</li>
                  <li>{chinese("干擾或破壞應用的安全功能或嘗試繞過本地數據加密。", "干扰或破坏应用的安全功能或尝试绕过本地数据加密。")}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">{chinese("3. 資料與私隱", "3. 数据与隐私")}</h2>
                <p className="mb-4">
                  {chinese("您確認的帳目會儲存在我們的伺服器。卡包會在帳戶保存卡號首四位及尾四位，方便分辨卡片。請勿輸入完整卡號或安全碼。", "您确认的账目会保存在我们的服务器上。卡包会在账户中保存卡号前四位和后四位，方便区分卡片。请勿输入完整卡号或安全码。")}
                </p>
                <p className="mb-4">
                  {chinese("CastAI 是可選功能。您可以單次傳送文字問題。使用附件或讓 CastAI 協助理解查帳問題，須另行允許 AI 分享。", "CastAI 是可选功能。您可以单次发送文字问题。使用附件或让 CastAI 帮助理解查账问题，需另行允许 AI 分享。")}
                </p>
                <p>
                  {chinese("移除應用程式不會刪除雲端帳戶。如需刪除帳戶，請到「設定 → 私隱與通知 → 刪除帳戶」核實身份並提出申請。資料處理服務商、保留期限及撤回分享的方法，請參閱", "卸载应用不会删除云端账户。如需删除账户，请前往“设置 → 隐私与通知 → 删除账户”验证身份并提出申请。有关数据处理服务商、保留期限和撤回分享的方法，请参阅")}<a href={href('/castdice/privacy')} className="text-blue-800 underline underline-offset-4">{chinese("私隱政策", "隐私政策")}</a>。
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">{chinese("4. 免責聲明", "4. 免责声明")}</h2>
                <p className="mb-4 uppercase tracking-widest text-xs font-bold text-zinc-500">{chinese("按「現狀」提供", "按「现状」提供")}</p>
                <p className="mb-4">
                  {chinese("本應用及其服務按「現狀（As Is）」和「現有（As Available）」提供，不作任何明示或暗示的保證。我們不保證服務將免受干擾、及時、安全或無錯誤。", "本应用及其服务按「现状（As Is）」和「现有（As Available）」提供，不作任何明示或暗示的保证。我们不保证服务将免受干扰、及时、安全或无错误。")}
                </p>
                <p>
                  {chinese("Tauva Limited 在任何情況下均不對因您使用或無法使用本應用而導致的任何直接、間接、附帶、特殊、懲罰性或後果性損害（包括但不限於利潤損失、數據丟失或業務中斷）承擔責任。", "Tauva Limited 在任何情况下均不对因您使用或无法使用本应用而导致的任何直接、间接、附带、特殊、惩罚性或后果性损害（包括但不限于利润损失、数据丢失或业务中断）承担责任。")}
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">{chinese("5. 條款修改與終止", "5. 条款修改与终止")}</h2>
                <p className="mb-4">
                  {chinese("我們保留隨時修改本條款的權利。重大變更將通過應用內通知或網站更新的方式告知您。繼續使用本應用即表示您接受修改後的條款。", "我们保留随时修改本条款的权利。重大变更将通过应用内通知或网站更新的方式告知您。继续使用本应用即表示您接受修改后的条款。")}
                </p>
                <p>
                  {chinese("如果您違反本條款的任何規定，我們有權立即終止您對應用的使用許可，恕不另行通知。", "如果您违反本条款的任何规定，我们有权立即终止您对应用的使用许可，恕不另行通知。")}
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">{chinese("6. 聯繫方式", "6. 联系方式")}</h2>
                <p>
                  {chinese("如果您對本條款有任何疑問，請電郵至", "如果您对本条款有任何疑问，请发邮件至")}
                  <a href="mailto:legal@tauva.hk" className="text-blue-800 underline underline-offset-4 ml-1 font-medium">legal@tauva.hk</a>。
                </p>
              </section>
            </div>
          ) : (
            <div className="text-zinc-700 leading-7 space-y-8">
              <p className="text-lg font-medium text-zinc-900">
                Please read these Terms of Service carefully. By downloading, installing, or using the CastCards app, you agree to be bound by these terms.
              </p>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">1. Service Overview</h2>
                <p className="mb-4">
                  CastCards helps you track everyday spending, compare estimated rewards on the cards you hold and monitor card benefits.
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4 font-medium text-zinc-800">
                  <li>All analysis results and card recommendations are for reference only and do not constitute financial, investment, tax, or legal advice.</li>
                  <li>We do not guarantee absolute accuracy, as bank policies and rewards may change. Always verify with official bank information before making financial decisions.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">2. License & Restrictions</h2>
                <p className="mb-4">
                  Subject to your compliance with these Terms, Tauva Limited grants you a limited, non-exclusive, non-transferable license to use the app. You may not:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Use the app for illegal, fraudulent, or unauthorized purposes.</li>
                  <li>Reverse engineer, decompile, or attempt to extract the source code.</li>
                  <li>Use the app to provide commercial consulting services or charge third parties.</li>
                  <li>Interfere with security features or attempt to bypass local encryption.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">3. Data & Privacy</h2>
                <p className="mb-4">
                  We store confirmed ledger entries on our servers. To help you distinguish cards, the wallet saves the first four and last four digits of each card number in your account. Do not enter a full card number or security code.
                </p>
                <p className="mb-4">
                  CastAI is optional. You can send a single text question. Attachments and AI assistance with interpreting ledger questions require separate permission for AI sharing.
                </p>
                <p>
                  Uninstalling the app does not delete your cloud account. To request deletion, verify your identity under Settings → Privacy and notifications → Account deletion. For details about service providers, retention and how to withdraw permission, see our <a href={href('/castdice/privacy')} className="text-blue-800 underline underline-offset-4">Privacy Policy</a>.
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">4. Disclaimer of Warranties</h2>
                <p className="mb-4 uppercase tracking-widest text-xs font-bold text-zinc-500">Provided "As Is"</p>
                <p className="mb-4">
                  The app is provided on an "As Is" and "As Available" basis. We do not warrant that the service will be uninterrupted, secure, or error-free.
                </p>
                <p>
                  In no event shall Tauva Limited be liable for any damages (including loss of profits or data) arising from your use or inability to use the app.
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">5. Changes & Termination</h2>
                <p className="mb-4">
                  We reserve the right to modify these terms. Continued use constitutes acceptance of updated terms.
                </p>
                <p>
                  We may terminate your license immediately without notice if you violate these terms.
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-semibold text-zinc-900 mb-4">6. Contact</h2>
                <p>
                  If you have questions about these terms, contact us at
                  <a href="mailto:legal@tauva.hk" className="text-blue-800 underline underline-offset-4 ml-1 font-medium">legal@tauva.hk</a>.
                </p>
              </section>
            </div>
          )}
        </div>
      </article>
    </main>
  );
}