import { registration } from '../i18n/organization';
import { branchLocations } from '../i18n/locations';
import { ArrowUpRight } from 'lucide-react';
import { contactEmail, useSite } from '../i18n';

const copy = {
  'zh-HK': {
    heading: '關於無界雲彗有限公司',
    intro: `Tauva Limited 總部位於香港，在${branchLocations('zh-HK')}開展業務並設有分公司。我們協助企業接駁辦公助手及模型 API，亦提供 Mac mini 遙距租用及金融科技工具。`,
    editorial: '企業 AI 指南的編採原則',
    authorship: '本站的企業 AI 指南由 Tauva Lab 署名，Tauva Limited 發布。Tauva 同時提供相關服務，讀者可從文末進入查詢或租用頁面。文中的比較只適用於列明的條件。',
    rules: [
      ['資料來源', '涉及產品功能及計費方式的段落附有供應商文件。查閱時請核對適用的版本和地區。'],
      ['示例與實測', '預算及月結示例使用假設數字，並列出計算方法。模型監測頁另列歷史測試，當時的結果不保證現有容量。'],
      ['報價與交付', '價格、訂閱資格及交付時間須按訂單確認。試用清單列出可向供應商提出的問題，實際安排以書面回覆為準。'],
    ],
    corrections: '如何提出更正？',
    request: '請寄來文章網址、語言、需更正的段落及可核對的公開來源。請勿附上密碼、API 金鑰、客戶資料或未遮蓋的單據。',
    guide: '閱讀採購指南',
  },
  'zh-CN': {
    heading: '关于无界云彗有限公司',
    intro: `Tauva Limited 总部位于香港，在${branchLocations('zh-CN')}开展业务并设有分公司。我们帮助企业集成办公助手和模型 API，也提供 Mac mini 远程租用和金融科技工具。`,
    editorial: '企业 AI 指南的编辑规范',
    authorship: '本站企业 AI 指南由 Tauva Lab 署名，Tauva Limited 发布。Tauva 同时提供相关服务，读者可从文末进入询价或租用页面。文中的比较只适用于列明的条件。',
    rules: [
      ['资料来源', '涉及产品功能和计费方式的段落附有供应商文档。阅读时请核对适用的版本和地区。'],
      ['示例与实测', '预算和月结示例使用假设数据，并列出计算方法。模型监测页另列历史测试，当时的结果无法保证当前容量。'],
      ['报价与交付', '价格、订阅资格和交付时间需按订单确认。试用清单列出可以向供应商提出的问题，实际安排以书面回复为准。'],
    ],
    corrections: '如何提出更正？',
    request: '请发来文章网址、语言、需要更正的段落以及可核实的公开来源。请勿附上密码、API 密钥、客户资料或未脱敏的单据。',
    guide: '阅读采购指南',
  },
  en: {
    heading: 'About Tauva Limited',
    intro: `Tauva Limited is headquartered in Hong Kong, with operations and branch offices in ${branchLocations('en')}. We integrate office assistants and model APIs, provide remote Mac mini rentals and build financial technology tools.`,
    editorial: 'How we write our buying guides',
    authorship: 'Tauva Lab writes these guides. Tauva Limited publishes them and offers services in the areas they cover. Each guide links to an enquiry or rental page. Comparisons apply only to the assumptions shown.',
    rules: [
      ['Sources', 'We link to provider documentation alongside descriptions of product features and billing methods. Check the version and region that apply to your order.'],
      ['Examples and measurements', 'Budget and invoice examples use fictional figures and show the arithmetic. The model monitor reports historical tests. Current capacity can differ.'],
      ['Quotes and delivery', 'Confirm prices, eligibility and delivery dates for your order. The rental checklist suggests questions to ask. Get the agreed arrangements in writing.'],
    ],
    corrections: 'How can I suggest a correction?',
    request: 'Email the article URL, language, relevant passage and a public source we can check. Leave out passwords, API keys, customer details and unredacted invoices.',
    guide: 'Read our buying guides',
  },
};

export default function About() {
  const { locale, href, t } = useSite();
  const ui = copy[locale];
  return (
    <div className="blog about">
      <div className="blog-wrap">
        <header className="blog-heading">
          <div className="blog-kicker">Tauva Limited</div>
          <h1>{ui.heading}</h1>
          <p>{ui.intro}</p>
        </header>
        <div className="blog-layout">
          <aside className="blog-toc">
            <strong>{t('name')}</strong>
            <address>{t('address')}</address>
            <a href={'mailto:' + contactEmail}>{contactEmail}</a>
            <a href={href('/enterprise')}>{t('enterprise')}</a>
            <a href={href('/mac-rental')}>{t('mac-rental')}</a>
            <a href={href('/blog')}>{ui.guide}</a>
          </aside>
          <div className="blog-prose">
            <section id="registration">
              <h2>Tauva Limited <span>（無界雲彗有限公司）</span></h2>
              <dl>
                <div><dt>{registration[locale].number}</dt><dd>{registration.number}</dd></div>
                <div><dt>{registration[locale].label}</dt><dd>{registration[locale].address}</dd></div>
              </dl>
            </section>
            <section id="editorial">
              <h2>{ui.editorial}</h2>
              <p>{ui.authorship}</p>
              <dl>
                {ui.rules.map(([title, body]) => (
                  <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
                ))}
              </dl>
              <a href={href('/monitor')}>{t('history')}</a>
            </section>
            <section id="corrections">
              <h2>{ui.corrections}</h2>
              <p>{ui.request}</p>
              <a className="blog-link" href={'mailto:' + contactEmail}>{contactEmail} <ArrowUpRight size={17} aria-hidden /></a>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
