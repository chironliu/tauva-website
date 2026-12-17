/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft } from 'lucide-react';

import { useSite } from '../i18n';

export default function TauvaTerms() {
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
              {isZh ? chinese('法律服務條款', '法律服务条款') : 'Terms of Service'}
            </h1>
            <p className="text-lg text-zinc-500 font-medium">
              {isZh ? chinese('最後更新日期: 2026年12月18日', '最后更新日期: 2026年12月18日') : 'Last Updated: December 18, 2026'}
            </p>
          </div>

          {/* Document Content */}
          {isZh ? (
            <article className="text-zinc-400 leading-loose space-y-8">
              <p className="text-lg font-medium text-zinc-300">
                {chinese("請仔細閲讀本法律服務條款。訪問或使用 Tauva Limited 提供的任何網站、API 或計算服務，即表示您同意受這些條款的約束。", "请仔细阅读本法律服务条款。访问或使用 Tauva Limited 提供的任何网站、API 或计算服务，即表示您同意受这些条款的约束。")}
              </p>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("1. 服務範圍與性質", "1. 服务范围与性质")}</h2>
                <p className="mb-4">
                  {chinese("Tauva Limited（以下簡稱「本公司」）為企業及機構客户提供金融領域的人工智能計算、量化引擎 (NQ-Engine) 訪問及 FinLLM 大語言模型服務。", "Tauva Limited（以下简称「本公司」）为企业及机构客户提供金融领域的人工智能计算、量化引擎 (NQ-Engine) 访问及 FinLLM 大语言模型服务。")}
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>{chinese("本公司提供的所有算法、模型輸出及計算結果僅供機構內部決策參考，不構成任何針對公眾的投資、税務或法律建議。", "本公司提供的所有算法、模型输出及计算结果仅供机构内部决策参考，不构成任何针对公众的投资、税务或法律建议。")}</li>
                  <li>{chinese("客户在將本公司的 API 輸出用於實際金融交易時，應自行承擔相應風險，並確保具備相關金融監管機構要求的資質與牌照。", "客户在将本公司的 API 输出用于实际金融交易时，应自行承担相应风险，并确保具备相关金融监管机构要求的资质与牌照。")}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("2. 許可與訪問限制", "2. 许可与访问限制")}</h2>
                <p className="mb-4">
                  {chinese("在遵守本條款及雙方簽署的《服務級別協議 (SLA)》的前提下，本公司授予您非排他性的、不可轉讓的許可，允許您訪問和使用授權的基礎設施。您不得：", "在遵守本条款及双方签署的《服务级别协议 (SLA)》的前提下，本公司授予您非排他性的、不可转让的许可，允许您访问和使用授权的基础设施。您不得：")}
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>{chinese("未經書面許可，轉售、分發或向任何第三方提供對本公司集羣或 API 的訪問權限。", "未经书面许可，转售、分发或向任何第三方提供对本公司集群或 API 的访问权限。")}</li>
                  <li>{chinese("試圖進行反向工程、探測漏洞、或繞過我們設立的安全及流量限制機制。", "试图进行反向工程、探测漏洞、或绕过我们设立的安全及流量限制机制。")}</li>
                  <li>{chinese("利用本服務進行洗錢、市場操縱等任何違反香港及國際金融法規的活動。", "利用本服务进行洗钱、市场操纵等任何违反香港及国际金融法规的活动。")}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("3. 知識產權聲明", "3. 知识产权声明")}</h2>
                <p className="mb-4">
                  {chinese("本網站、基礎架構、量化引擎及 FinLLM 平台中包含的所有內容、算法、數據庫設計、代碼及商標（包括但不限於「Tauva」、「Aegis」、「NQ-Engine」）的知識產權均歸 Tauva Limited 所有。未經明確授權，任何人不得複製或使用。", "本网站、基础架构、量化引擎及 FinLLM 平台中包含的所有内容、算法、数据库设计、代码及商标（包括但不限于「Tauva」、「Aegis」、「NQ-Engine」）的知识产权均归 Tauva Limited 所有。未经明确授权，任何人不得复制或使用。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("4. 服務中斷與免責聲明", "4. 服务中断与免责声明")}</h2>
                <p className="mb-4 uppercase tracking-widest text-xs font-bold text-zinc-500">{chinese("按「現狀」提供", "按「现状」提供")}</p>
                <p className="mb-4">
                  {chinese("服務可用性指標以雙方簽署的服務級別協議為準。服務按「現狀」提供。我們不對因不可抗力、第三方互聯網故障或硬件損壞導致的延遲或數據丟失承擔責任。", "服务可用性指标以双方签署的服务级别协议为准。服务按「现状」提供。我们不对因不可抗力、第三方互联网故障或硬件损坏导致的延迟或数据丢失承担责任。")}
                </p>
                <p>
                  {chinese("在法律允許的最大範圍內，Tauva Limited 對因使用本公司計算結果或 API 造成的任何直接、間接或懲罰性損失（包括交易虧損、利潤損失）不承擔賠償責任。", "在法律允许的最大范围内，Tauva Limited 对因使用本公司计算结果或 API 造成的任何直接、间接或惩罚性损失（包括交易亏损、利润损失）不承担赔偿责任。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("5. 適用法律與管轄權", "5. 适用法律与管辖权")}</h2>
                <p className="mb-4">
                  {chinese("本條款受中華人民共和國香港特別行政區法律管轄並依其解釋。因本條款引起的任何爭議，雙方應首先尋求友好協商；協商不成的，應提交香港國際仲裁中心 (HKIAC) 根據其仲裁規則進行最終裁決。", "本条款受中华人民共和国香港特别行政区法律管辖并依其解释。因本条款引起的任何争议，双方应首先寻求友好协商；协商不成的，应提交香港国际仲裁中心 (HKIAC) 根据其仲裁规则进行最终裁决。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">{chinese("6. 聯繫與法務部", "6. 联系与法务部")}</h2>
                <p>
                  {chinese("如果您對本法律服務條款有任何疑問，或需要索取正式的 SLA 副本，請聯繫我們的法務與合規部門：", "如果您对本法律服务条款有任何疑问，或需要索取正式的 SLA 副本，请联系我们的法务与合规部门：")}
                  <a href="mailto:legal@tauva.hk" className="text-nv-primary hover:underline ml-1 font-medium">legal@tauva.hk</a>。
                </p>
              </section>
            </article>
          ) : (
            <article className="text-zinc-400 leading-loose space-y-8">
              <p className="text-lg font-medium text-zinc-300">
                Please read these Terms of Service carefully. By accessing or using any website, API, or computing services provided by Tauva Limited, you agree to be bound by these terms.
              </p>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">1. Scope and Nature of Service</h2>
                <p className="mb-4">
                  Tauva Limited ("the Company") provides enterprise and institutional clients with AI computing, Quantitative Engine (NQ-Engine) access, and FinLLM language model services in the financial sector.
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>All algorithms, model outputs, and computing results provided by the Company are strictly for institutional internal decision-making reference and do not constitute investment, tax, or legal advice to the public.</li>
                  <li>Clients utilizing the Company's API outputs for actual financial trading bear all corresponding risks and must ensure they hold the necessary qualifications required by relevant financial regulators.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">2. License and Access Restrictions</h2>
                <p className="mb-4">
                  Subject to these terms and any signed Service Level Agreement (SLA), the Company grants you a non-exclusive, non-transferable license to access the authorized infrastructure. You may not:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Resell, distribute, or provide third-party access to our clusters or APIs without written permission.</li>
                  <li>Attempt to reverse engineer, probe vulnerabilities, or bypass our security and traffic limitation mechanisms.</li>
                  <li>Use the service for money laundering, market manipulation, or any activity violating Hong Kong and international financial laws.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">3. Intellectual Property</h2>
                <p className="mb-4">
                  All content, algorithms, database designs, code, and trademarks (including but not limited to "Tauva", "Aegis", "NQ-Engine") contained within this website, infrastructure, and platform are the intellectual property of Tauva Limited. No one may reproduce or use them without explicit authorization.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">4. Service Interruption & Disclaimer</h2>
                <p className="mb-4 uppercase tracking-widest text-xs font-bold text-zinc-500">Provided "As Is"</p>
                <p className="mb-4">
                  Availability targets are set out in the signed service level agreement. The service is provided on an "As Is" basis. We are not liable for delays or data loss caused by force majeure, third-party internet failures, or hardware damage.
                </p>
                <p>
                  To the maximum extent permitted by law, Tauva Limited shall not be liable for any direct, indirect, or punitive damages (including trading losses or lost profits) arising from the use of our computing results or APIs.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">5. Applicable Law & Jurisdiction</h2>
                <p className="mb-4">
                  These terms shall be governed by and construed in accordance with the laws of the Hong Kong Special Administrative Region of the PRC. Any dispute shall be submitted to the Hong Kong International Arbitration Centre (HKIAC) for final arbitration.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mt-12 mb-6">6. Contact Legal Department</h2>
                <p>
                  If you have any questions about these terms or wish to request a formal copy of our SLA, please contact our Legal and Compliance Department at:
                  <a href="mailto:legal@tauva.hk" className="text-nv-primary hover:underline ml-1 font-medium">legal@tauva.hk</a>.
                </p>
              </section>
            </article>
          )}
        </div>
      </article>
    </div>
  );
}
