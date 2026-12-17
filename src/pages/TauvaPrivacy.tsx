/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft } from 'lucide-react';

import { useSite } from '../i18n';

export default function TauvaPrivacy() {
  const { locale, chinese, href } = useSite();
  const lang = locale === 'en' ? 'en' : 'zh';
  const isZh = lang === 'zh';

  return (
    <div className="bg-[#000000] text-zinc-300 min-h-screen font-sans selection:bg-nv-primary/30 selection:text-white">
      <article className="pt-14 md:pt-16 pb-32 relative z-10 w-full">
        <div className="max-w-3xl mx-auto px-6">
          
          {/* Back Button */}
          <div className="mb-12">
            <a href={href('/')} className="group inline-flex items-center text-zinc-400 hover:text-white transition-colors duration-300">
              <div className="w-10 h-10 rounded-full bg-white/5 ring-1 ring-white/10 flex items-center justify-center mr-4 group-hover:-translate-x-1 transition-transform duration-300 shadow-sm">
                <ArrowLeft className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm tracking-wide">
                {isZh ? chinese('返回首頁', '返回首页') : 'Back to Home'}
              </span>
            </a>
          </div>

          {/* Page Header */}
          <div className="mb-16 pb-12 border-b border-white/10">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-6 text-white">
              {isZh ? chinese('私隱政策', '隐私政策') : 'Privacy Policy'}
            </h1>
            <p className="text-lg text-zinc-500 font-medium">
              {isZh ? chinese('最後更新日期: 2026年12月18日', '最后更新日期: 2026年12月18日') : 'Last Updated: December 18, 2026'}
            </p>
          </div>

          {/* Document Content */}
          {isZh ? (
            <article className="text-zinc-400 leading-loose space-y-8">
              <p className="text-lg font-medium text-zinc-300">
                {chinese("本政策說明 Tauva Limited 如何處理網站查詢及企業服務相關資料。", "本政策说明 Tauva Limited 如何处理网站咨询及企业服务相关信息。")}
              </p>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("1. 適用範圍", "1. 适用范围")}</h2>
                <p className="mb-4">
                  {chinese("歡迎訪問 Tauva Limited 官方網站（以下簡稱「我們」或「Tauva」）。我們深知數據安全在金融與人工智能領域的核心地位。", "欢迎访问 Tauva Limited 官方网站（以下简称「我们」或「Tauva」）。我们深知数据安全在金融与人工智能领域的核心地位。")}
                </p>
                <p>
                  {chinese("本網站的查詢表格只在你的瀏覽器內建立電郵草稿。你在電郵應用程式發送後，我們才會收到查詢內容。請勿提交密碼、密鑰或未經遮蓋的客戶資料。", "本站的咨询表单只在你的浏览器内生成邮件草稿。你在邮件应用中发送后，我们才会收到咨询内容。请勿提交密码、密钥或未经遮盖的客户资料。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("2. 我們收集的數據範疇", "2. 我们收集的数据范畴")}</h2>
                <p className="mb-4">{chinese("基於「最小化收集」原則，我們僅在提供企業級服務時收集以下必要信息：", "基于「最小化收集」原则，我们仅在提供企业级服务时收集以下必要信息：")}</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li><strong>{chinese("企業與聯繫人信息：", "企业与联系人信息：")}</strong> {chinese("企業名稱、聯繫人姓名、企業郵箱、職務及通訊地址（僅限於業務諮詢與合作對接）。", "企业名称、联系人姓名、企业邮箱、职务及通讯地址（仅限于业务咨询与合作对接）。")}</li>
                  <li><strong>{chinese("技術訪問數據：", "技术访问数据：")}</strong> {chinese("IP 地址、瀏覽器類型、訪問時間、以及對我們基礎設施 API 的調用日誌，用於防範 DDoS 攻擊及系統負載均衡。", "IP 地址、浏览器类型、访问时间、以及对我们基础设施 API 的调用日志，用于防范 DDoS 攻击及系统负载均衡。")}</li>
                  <li><strong>{chinese("Cookies 與分析數據：", "Cookies 与分析数据：")}</strong> {chinese("用於優化官網瀏覽體驗及分析流量來源，不包含可識別個人身份的敏感特徵。", "用于优化官网浏览体验及分析流量来源，不包含可识别个人身份的敏感特征。")}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("3. 數據的使用與處理", "3. 数据的使用与处理")}</h2>
                <p className="mb-4">{chinese("收集到的數據將嚴格限於以下用途：", "收集到的数据将严格限于以下用途：")}</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>{chinese("回應您的商務諮詢，提供 AI 算力租賃及金融大語言模型（FinLLM）的技術支持。", "回应您的商务咨询，提供 AI 算力租赁及金融大语言模型（FinLLM）的技术支持。")}</li>
                  <li>{chinese("進行內部審計、系統安全監控及防止未經授權的網絡入侵。", "进行内部审计、系统安全监控及防止未经授权的网络入侵。")}</li>
                  <li>{chinese("按適用法律履行資料處理及記錄保存義務。", "按适用法律履行数据处理和记录保存义务。")}</li>
                </ul>
                <p className="font-bold text-zinc-300 mt-6">
                  {chinese("核心承諾：我們絕不會將您的企業數據或個人資料出售、出租或交易給任何第三方廣告商。", "核心承诺：我们绝不会将您的企业数据或个人资料出售、出租或交易给任何第三方广告商。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("4. 基礎設施與數據安全", "4. 基础设施与数据安全")}</h2>
                <p className="mb-4">
                  {chinese("網站以 HTTPS 傳送網頁。若啟用選用統計並取得同意，轉化事件只記錄操作類型、頁面、語言和適用的租用方案，不含表格內容。企業項目的存取、加密及隔離要求須在接入前逐項確認。", "网站通过 HTTPS 传输网页。如启用可选统计并获得同意，转化事件只记录操作类型、页面、语言和适用的租用方案，不含表单内容。企业项目的访问、加密和隔离要求须在接入前逐项确认。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("5. 跨境數據傳輸", "5. 跨境数据传输")}</h2>
                <p className="mb-4">
                  {chinese("處理地點因網站託管、電郵及所選服務供應商而異，可能在香港境外。接入企業資料前，請與我們確認處理地點、資料接收方及跨境安排。", "处理地点因网站托管、邮件和所选服务商而异，可能在香港境外。接入企业数据前，请与我们确认处理地点、数据接收方和跨境安排。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("6. 您的數據權利與聯繫方式", "6. 您的数据权利与联系方式")}</h2>
                <p>
                  {chinese("根據相關法律法規，您有權查閲、更正或要求刪除我們持有的關於您的個人資料。如需行使您的權利或對本私隱政策有任何疑問，請聯繫我們的數據隱私官 (DPO)：", "根据相关法律法规，您有权查阅、更正或要求删除我们持有的关于您的个人资料。如需行使您的权利或对本隐私政策有任何疑问，请联系我们的数据隐私官 (DPO)：")}
                  <a href="mailto:privacy@tauva.hk" className="text-nv-primary hover:underline ml-1 font-medium">privacy@tauva.hk</a>。
                </p>
              </section>
            </article>
          ) : (
            <article className="text-zinc-400 leading-loose space-y-8">
              <p className="text-lg font-medium text-zinc-300">
                This policy explains how Tauva Limited handles website enquiries and information related to enterprise services.
              </p>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">1. Scope</h2>
                <p className="mb-4">
                  Welcome to the official website of Tauva Limited ("we", "us", or "Tauva"). We deeply understand the core importance of data security in the FinTech and AI sectors.
                </p>
                <p>
                  Website enquiry forms prepare a draft in your browser. We receive the message only when you send it through your email app. Omit passwords, API keys and unredacted customer information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">2. Scope of Data Collection</h2>
                <p className="mb-4">Based on the "data minimization" principle, we only collect the following necessary information for enterprise services:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li><strong>Corporate & Contact Info:</strong> Company name, contact person, corporate email, and address (strictly for business inquiries and partnerships).</li>
                  <li><strong>Technical Access Data:</strong> IP addresses, browser types, access times, and API invocation logs, used for DDoS prevention and load balancing.</li>
                  <li><strong>Cookies & Analytics:</strong> Used to optimize website browsing experience, containing no personally identifiable sensitive characteristics.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">3. Use of Data</h2>
                <p className="mb-4">Collected data is strictly limited to the following purposes:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Responding to business inquiries and providing technical support for AI computing and FinLLM services.</li>
                  <li>Internal auditing, system security monitoring, and preventing unauthorized network intrusions.</li>
                  <li>Meeting applicable legal obligations for processing and retaining records.</li>
                </ul>
                <p className="font-bold text-zinc-300 mt-6">
                  Core Commitment: We will never sell, rent, or trade your corporate or personal data to any third-party advertisers.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">4. Infrastructure & Security</h2>
                <p className="mb-4">
                  The website serves pages over HTTPS. When optional analytics are configured and accepted, conversion events contain the action, page, language and applicable rental tier. They exclude form contents. Confirm access, encryption and isolation requirements before connecting enterprise systems.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">5. Cross-Border Data Transfer</h2>
                <p className="mb-4">
                  Hosting, email and service providers may process data outside Hong Kong. Confirm processing locations, recipients and cross-border arrangements with us before connecting enterprise data.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">6. Contact Us</h2>
                <p>
                  You have the right to access, correct, or request deletion of your personal data. To exercise your rights or if you have any questions, please contact our Data Privacy Officer (DPO) at:
                  <a href="mailto:privacy@tauva.hk" className="text-nv-primary hover:underline ml-1 font-medium">privacy@tauva.hk</a>.
                </p>
              </section>
            </article>
          )}
        </div>
      </article>
    </div>
  );
}
