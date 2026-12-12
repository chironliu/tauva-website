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
              {isZh ? chinese('隱私合規白皮書', '隐私合规白皮书') : 'Privacy Policy'}
            </h1>
            <p className="text-lg text-zinc-500 font-medium">
              {isZh ? chinese('最後更新日期: 2026年7月21日', '最后更新日期: 2026年7月21日') : 'Last Updated: July 21, 2026'}
            </p>
          </div>

          {/* Document Content */}
          {isZh ? (
            <article className="text-zinc-400 leading-loose space-y-8">
              <p className="text-lg font-medium text-zinc-300">
                {chinese("Tauva Limited 致力於以最高標準保護您的數據隱私。本隱私合規白皮書旨在詳細説明我們在運營 AI 與金融計算集羣時的數據處理準則。", "Tauva Limited 致力于以最高标准保护您的数据隐私。本隐私合规白皮书旨在详细说明我们在运营 AI 与金融计算集群时的数据处理准则。")}
              </p>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("1. 簡介與合規框架", "1. 简介与合规框架")}</h2>
                <p className="mb-4">
                  {chinese("歡迎訪問 Tauva Limited 官方網站（以下簡稱「我們」或「Tauva」）。我們深知數據安全在金融與人工智能領域的核心地位。", "欢迎访问 Tauva Limited 官方网站（以下简称「我们」或「Tauva」）。我们深知数据安全在金融与人工智能领域的核心地位。")}
                </p>
                <p>
                  {chinese("本私隱政策嚴格遵循香港《個人資料（私隱）條例》（第486章）及相關金融監管機構（如香港證監會 SFC）的合規要求。我們作為數據控制者，對您的數據安全負有完全責任。", "本隐私政策严格遵循香港《个人资料（私隐）条例》（第486章）及相关金融监管机构（如香港证监会 SFC）的合规要求。我们作为数据控制者，对您的数据安全负有完全责任。")}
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
                  <li>{chinese("履行反洗錢 (AML) 及瞭解您的客户 (KYC) 等法定合規義務。", "履行反洗钱 (AML) 及了解您的客户 (KYC) 等法定合规义务。")}</li>
                </ul>
                <p className="font-bold text-zinc-300 mt-6">
                  {chinese("核心承諾：我們絕不會將您的企業數據或個人資料出售、出租或交易給任何第三方廣告商。", "核心承诺：我们绝不会将您的企业数据或个人资料出售、出租或交易给任何第三方广告商。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("4. 基礎設施與數據安全", "4. 基础设施与数据安全")}</h2>
                <p className="mb-4">
                  {chinese("Tauva 的核心計算集羣部署於香港尖沙咀的高級別數據中心，並採取了極其嚴格的物理與網絡安全隔離措施：", "Tauva 的核心计算集群部署于香港尖沙咀的高级别数据中心，并采取了极其严格的物理与网络安全隔离措施：")}
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li><strong>端到端加密：</strong> {chinese("所有的網絡傳輸均採用 TLS 1.3 協議，靜態數據採用 AES-256 企業級加密。", "所有的网络传输均采用 TLS 1.3 协议，静态数据采用 AES-256 企业级加密。")}</li>
                  <li><strong>{chinese("零信任架構：", "零信任架构：")}</strong> {chinese("內部系統採用零信任（Zero Trust）網絡架構，嚴格限制員工及第三方的數據訪問權限。", "内部系统采用零信任（Zero Trust）网络架构，严格限制员工及第三方的数据访问权限。")}</li>
                  <li><strong>{chinese("隔離計算：", "隔离计算：")}</strong> {chinese("面向金融客户的 FinLLM 模型訓練與推理均在物理隔離的私有 VPC 環境中進行，確保數據不被交叉污染。", "面向金融客户的 FinLLM 模型训练与推理均在物理隔离的私有 VPC 环境中进行，确保数据不被交叉污染。")}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("5. 跨境數據傳輸", "5. 跨境数据传输")}</h2>
                <p className="mb-4">
                  {chinese("Tauva Limited 的主要數據存儲與處理均位於香港特別行政區。如果業務需要進行跨境數據傳輸，我們將嚴格遵守香港私隱專員公署發佈的《跨境資料轉移指引》，確保接收方提供不低於香港法定標準的數據保護。", "Tauva Limited 的主要数据存储与处理均位于香港特别行政区。如果业务需要进行跨境数据传输，我们将严格遵守香港私隐专员公署发布的《跨境资料转移指引》，确保接收方提供不低于香港法定标准的数据保护。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("6. 您的數據權利與聯繫方式", "6. 您的数据权利与联系方式")}</h2>
                <p>
                  {chinese("根據相關法律法規，您有權查閲、更正或要求刪除我們持有的關於您的個人資料。如需行使您的權利或對本隱私合規白皮書有任何疑問，請聯繫我們的數據隱私官 (DPO)：", "根据相关法律法规，您有权查阅、更正或要求删除我们持有的关于您的个人资料。如需行使您的权利或对本隐私合规白皮书有任何疑问，请联系我们的数据隐私官 (DPO)：")}
                  <a href="mailto:privacy@tauva.hk" className="text-nv-primary hover:underline ml-1 font-medium">privacy@tauva.hk</a>。
                </p>
              </section>
            </article>
          ) : (
            <article className="text-zinc-400 leading-loose space-y-8">
              <p className="text-lg font-medium text-zinc-300">
                Tauva Limited is committed to protecting your data privacy at the highest standards. This Privacy Policy details our data processing guidelines when operating AI and financial computing clusters.
              </p>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">1. Introduction & Compliance Framework</h2>
                <p className="mb-4">
                  Welcome to the official website of Tauva Limited ("we", "us", or "Tauva"). We deeply understand the core importance of data security in the FinTech and AI sectors.
                </p>
                <p>
                  This Privacy Policy strictly complies with Hong Kong's Personal Data (Privacy) Ordinance (Cap. 486) and relevant financial regulatory requirements. As a data controller, we are fully responsible for your data security.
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
                  <li>Fulfilling statutory compliance obligations such as AML and KYC.</li>
                </ul>
                <p className="font-bold text-zinc-300 mt-6">
                  Core Commitment: We will never sell, rent, or trade your corporate or personal data to any third-party advertisers.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">4. Infrastructure & Security</h2>
                <p className="mb-4">
                  Tauva's core computing clusters are deployed in high-tier data centers in Tsim Sha Tsui, Hong Kong, with extreme physical and network security isolation:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li><strong>End-to-End Encryption:</strong> All network transmissions use TLS 1.3, and data at rest uses AES-256 enterprise-grade encryption.</li>
                  <li><strong>Zero Trust Architecture:</strong> Internal systems adopt a Zero Trust network architecture, strictly limiting data access permissions.</li>
                  <li><strong>Isolated Computing:</strong> FinLLM model training and inference for financial clients are conducted in physically isolated private VPC environments.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">5. Cross-Border Data Transfer</h2>
                <p className="mb-4">
                  Tauva Limited's primary data storage and processing are located in the Hong Kong SAR. If business requires cross-border data transfer, we will strictly comply with the guidelines issued by the PCPD of Hong Kong.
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
