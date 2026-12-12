/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowLeft } from 'lucide-react';

import { useSite } from '../i18n';

export default function CastdicePrivacy() {
  const { locale, chinese, href } = useSite();
  const lang = locale === 'en' ? 'en' : 'zh';
  const isZh = lang === 'zh';

  return (
    <div className="bg-white text-zinc-900 min-h-screen font-sans selection:bg-[#76b900]/20 selection:text-zinc-900">
      <article className="pt-14 md:pt-16 pb-32 relative z-10 w-full">
        <div className="max-w-3xl mx-auto px-6">
          
          {/* Back Button */}
          <div className="mb-12">
            <a href={href('/castdice')} className="group inline-flex items-center text-zinc-500 hover:text-zinc-900 transition-colors duration-300">
              <div className="w-10 h-10 rounded-full bg-zinc-50 ring-1 ring-zinc-200 flex items-center justify-center mr-4 group-hover:-translate-x-1 transition-transform duration-300 shadow-sm">
                <ArrowLeft className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm tracking-wide">
                {isZh ? '返回 CastDice' : 'Back to CastDice'}
              </span>
            </a>
          </div>

          {/* Page Header */}
          <div className="mb-16 pb-12 border-b border-zinc-200">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-6 text-zinc-900">
              {isZh ? chinese('私隱政策', '隐私政策') : 'Privacy Policy'}
            </h1>
            <p className="text-lg text-zinc-500 font-medium">
              {isZh ? chinese('最後更新日期: 2026年7月21日', '最后更新日期: 2026年7月21日') : 'Last Updated: July 21, 2026'}
            </p>
          </div>

          {/* Document Content */}
          {isZh ? (
            <article className="text-zinc-700 leading-loose space-y-8">
              <p className="text-lg font-medium text-zinc-900">
                {chinese("您的個人數據安全是我們的核心承諾。本政策旨在説明 CastDice 應用程序如何收集、使用、存儲和保護您的個人信息。", "您的个人数据安全是我们的核心承诺。本政策旨在说明 CastDice 应用程序如何收集、使用、存储和保护您的个人信息。")}
              </p>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">{chinese("1. 簡介", "1. 简介")}</h2>
                <p className="mb-4">
                  {chinese("歡迎使用 CastDice（以下簡稱「我們」或「本應用」）。我們非常重視您的隱私權，並致力於保護您的個人數據。瞭解您的需求有助於我們提供智能且高效的信用卡消費決策服務。", "欢迎使用 CastDice（以下简称「我们」或「本应用」）。我们非常重视您的隐私权，并致力于保护您的个人数据。了解您的需求有助于我们提供智能且高效的信用卡消费决策服务。")}
                </p>
                <p>
                  {chinese("我們是您的數據控制者。本政策詳細説明瞭我們在您使用 CastDice 時的數據處理實踐。使用本應用即表示您同意本政策中描述的數據收集和使用方式。", "我们是您的数据控制者。本政策详细说明了我们在您使用 CastDice 时的数据处理实践。使用本应用即表示您同意本政策中描述的数据收集和使用方式。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">{chinese("2. 我們收集的信息", "2. 我们收集的信息")}</h2>
                <p className="mb-4">{chinese("我們僅在提供核心服務所需的最小範圍內收集信息，且絕大部分數據處理均在您的設備本地完成：", "我们仅在提供核心服务所需的最小范围内收集信息，且绝大部分数据处理均在您的设备本地完成：")}</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li><strong>信用卡基本信息：</strong> {chinese("用户主動輸入的卡片名稱、類型及權益偏好（不包含卡號、安全碼等敏感金融信息）。", "用户主动输入的卡片名称、类型及权益偏好（不包含卡号、安全码等敏感金融信息）。")}</li>
                  <li><strong>{chinese("消費與收據數據：", "消费与收据数据：")}</strong> {chinese("通過攝像頭拍攝或相冊導入的收據圖像，僅用於本地機器學習（ML Kit）識別消費類別和金額。", "通过摄像头拍摄或相册导入的收据图像，仅用于本地机器学习（ML Kit）识别消费类别和金额。")}</li>
                  <li><strong>{chinese("設備與技術數據：", "设备与技术数据：")}</strong> {chinese("設備型號、操作系統版本及基本的應用崩潰日誌（需您授權），用於改善應用穩定性。", "设备型号、操作系统版本及基本的应用崩溃日志（需您授权），用于改善应用稳定性。")}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">{chinese("3. 數據使用方式", "3. 数据使用方式")}</h2>
                <p className="mb-4">{chinese("我們收集的數據嚴格用於以下目的：", "我们收集的数据严格用于以下目的：")}</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>{chinese("提供信用卡回饋最優解的智能匹配與計算。", "提供信用卡回馈最优解的智能匹配与计算。")}</li>
                  <li>{chinese("分析和提取收據上的消費信息（完全在本地運行）。", "分析和提取收据上的消费信息（完全在本地运行）。")}</li>
                  <li>{chinese("提升和優化應用的用户體驗及準確度。", "提升和优化应用的用户体验及准确度。")}</li>
                </ul>
                <p className="font-bold text-zinc-900 mt-6">
                  {chinese("鄭重聲明：我們絕不會將您的個人數據、消費記錄或信用卡偏好出售、出租或交易給任何第三方廣告商。", "郑重声明：我们绝不会将您的个人数据、消费记录或信用卡偏好出售、出租或交易给任何第三方广告商。")}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">{chinese("4. 本地存儲與數據安全", "4. 本地存储与数据安全")}</h2>
                <p className="mb-4">
                  {chinese("CastDice 採用「隱私設計 (Privacy by Design)」架構。我們不依賴雲端服務器存儲您的核心敏感數據。", "CastDice 采用「隐私设计 (Privacy by Design)」架构。我们不依赖云端服务器存储您的核心敏感数据。")}
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li><strong>本地加密：</strong> {chinese("所有信用卡偏好及消費記錄均採用 AES-256 加密標準存儲在您的 iOS / Android 設備本地。", "所有信用卡偏好及消费记录均采用 AES-256 加密标准存储在您的 iOS / Android 设备本地。")}</li>
                  <li><strong>{chinese("離線處理：", "离线处理：")}</strong> {chinese("收據圖像的 OCR 識別完全基於端側 (On-device) 機器學習模型，照片不會上傳至任何外部服務器。", "收据图像的 OCR 识别完全基于端侧 (On-device) 机器学习模型，照片不会上传至任何外部服务器。")}</li>
                  <li><strong>{chinese("無雲端備份：", "无云端备份：")}</strong> {chinese("除非您主動使用系統級別的備份功能（如 iCloud/Google Drive），否則我們不會自動將數據同步至雲端。", "除非您主动使用系统级别的备份功能（如 iCloud/Google Drive），否则我们不会自动将数据同步至云端。")}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">{chinese("5. Apple 與 Google 隱私合規", "5. Apple 与 Google 隐私合规")}</h2>
                <p className="mb-4">
                  {chinese("我們嚴格遵守 App Store 及 Google Play 的私隱政策指南：", "我们严格遵守 App Store 及 Google Play 的隐私政策指南：")}
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>{chinese("提供完整的隱私清單（Privacy Manifest）。", "提供完整的隐私清单（Privacy Manifest）。")}</li>
                  <li>{chinese("僅在您明確授權的情況下請求相機或相冊權限。", "仅在您明确授权的情况下请求相机或相册权限。")}</li>
                  <li>{chinese("應用內提供一鍵「刪除所有本地數據」的功能。", "应用内提供一键「删除所有本地数据」的功能。")}</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">{chinese("6. 聯繫我們", "6. 联系我们")}</h2>
                <p>
                  {chinese("如果您對本私隱政策有任何疑問、意見或需要行使您的數據權利，請通過電子郵件與我們的隱私保護團隊聯繫：", "如果您对本隐私政策有任何疑问、意见或需要行使您的数据权利，请通过电子邮件与我们的隐私保护团队联系：")}
                  <a href="mailto:privacy@tauva.hk" className="text-[#76b900] hover:underline ml-1 font-medium">privacy@tauva.hk</a>。
                </p>
              </section>
            </article>
          ) : (
            <article className="text-zinc-700 leading-loose space-y-8">
              <p className="text-lg font-medium text-zinc-900">
                Your personal data security is our core commitment. This policy explains how the CastDice application collects, uses, stores, and protects your personal information.
              </p>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">1. Introduction</h2>
                <p className="mb-4">
                  Welcome to CastDice ("we", "us", or "our"). We highly value your privacy and are committed to protecting your personal data. Understanding your needs helps us provide intelligent and efficient credit card spending decisions.
                </p>
                <p>
                  We act as your data controller. This policy details our data practices when you use CastDice. By using the app, you agree to the data collection and usage described herein.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">2. Information We Collect</h2>
                <p className="mb-4">We only collect information within the minimum scope necessary to provide our core services, and almost all data processing is done locally on your device:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li><strong>Credit Card Basics:</strong> Card names, types, and reward preferences actively entered by you (excluding sensitive financial info like card numbers or CVV).</li>
                  <li><strong>Spending & Receipts:</strong> Receipt images captured via camera or imported from albums are used strictly for local ML Kit recognition of categories and amounts.</li>
                  <li><strong>Device & Technical Data:</strong> Device models, OS versions, and basic crash logs (with your consent) used to improve app stability.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">3. How We Use Your Data</h2>
                <p className="mb-4">Collected data is strictly used for the following purposes:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Providing intelligent matching and calculation for maximum credit card rewards.</li>
                  <li>Analyzing and extracting spending information from receipts (running entirely locally).</li>
                  <li>Improving and optimizing the app's user experience and accuracy.</li>
                </ul>
                <p className="font-bold text-zinc-900 mt-6">
                  Declaration: We will never sell, rent, or trade your personal data, spending records, or credit card preferences to any third-party advertisers.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">4. Local Storage & Security</h2>
                <p className="mb-4">
                  CastDice adopts a "Privacy by Design" architecture. We do not rely on cloud servers to store your core sensitive data.
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li><strong>Local Encryption:</strong> All card preferences and spending records are stored locally on your iOS/Android device using AES-256 encryption.</li>
                  <li><strong>Offline Processing:</strong> Receipt OCR recognition is entirely based on on-device machine learning models. Photos are never uploaded to external servers.</li>
                  <li><strong>No Cloud Backup:</strong> Unless you actively use system-level backups (e.g., iCloud/Google Drive), we do not automatically sync data to the cloud.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">5. Apple & Google Compliance</h2>
                <p className="mb-4">
                  We strictly comply with the privacy guidelines of the App Store and Google Play:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Providing a comprehensive Privacy Manifest.</li>
                  <li>Requesting camera or album permissions only with your explicit authorization.</li>
                  <li>Providing a one-click "Delete All Local Data" feature within the app.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-zinc-900 mt-12 mb-6">6. Contact Us</h2>
                <p>
                  If you have any questions, comments about this privacy policy, or wish to exercise your data rights, please contact our privacy team via email: 
                  <a href="mailto:privacy@tauva.hk" className="text-[#76b900] hover:underline ml-1 font-medium">privacy@tauva.hk</a>.
                </p>
              </section>
            </article>
          )}
        </div>
      </article>
    </div>
  );
}