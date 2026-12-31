import { strict as assert } from 'node:assert';
import test from 'node:test';
import { renderPage } from '../src/i18n/render';
import { common } from '../src/i18n/common';
import { localizedPath, locales, pageUrl } from '../src/i18n/routes';

const route = 'castdice/privacy';
const terms = {
  'zh-HK': ['私隱政策', '首四位', '尾四位', '伺服器', '分期', '聯絡電話', '撤回', '刪除帳戶', '回執', '記憶', '語音', '搜尋卡庫', '推薦用卡', '關注', '舉報', '安全日誌', '天'],
  'zh-CN': ['隐私政策', '前四位', '后四位', '服务器', '分期', '联系电话', '撤回', '删除账户', '回执', '记忆', '语音', '搜索卡库', '推荐用卡', '关注', '举报', '安全日志', '天'],
  en: ['Privacy Policy', 'first four', 'last four', 'servers', 'instalment', 'contact number', 'withdraw', 'Account deletion', 'receipt', 'memories', 'Voice entry', 'search terms', 'recommend cards', 'follow', 'reports', 'Security logs', 'days'],
};

for (const locale of locales) {
  test(`CastCards privacy notice and sharing metadata in ${locale}`, async () => {
    const { head, body } = await renderPage(route, locale);
    const title = common[locale].title[route];
    assert.equal(title, 'CastCards ' + terms[locale][0]);
    assert.ok(head.includes(`property="og:title" content="${title}"`));
    assert.ok(head.includes(`property="og:url" content="${pageUrl(locale, route)}"`));
    assert.match(head, /name="description" content="[^"]*CastCards[^"]*CastAI/);
    assert.doesNotMatch(head + body, /CastDice|ML Kit|Rentix|PiRent|castrouter|mac-rental|Google Drive|Delete All Local Data/);
    assert.equal(body.match(/<h1\b/g)?.length, 1);
    for (const label of [...terms[locale], 'Cloudflare R2', 'TokenHub', 'DeepSeek', 'CastAI', 'IP ', 'Google', 'Apple', 'mailto:privacy@tauva.hk']) {
      assert.ok(body.includes(label), label);
    }
    for (const days of [7, 14]) assert.ok(body.includes(`${days} ${terms[locale].at(-1)}`));
    for (const lang of locales) assert.ok(body.includes(`href="${localizedPath(lang, '/' + route)}"`));
    assert.ok(body.includes('https://www.tencentcloud.com/document/product/1300/78953'));
  });
}

const disclosure = {
  'zh-HK': {
    value: /記帳|記賬|開支|消費/,
    rewards: /回贈|獎賞|權益|比較信用卡/,
    server: /伺服器/,
    storage: /儲存|保存|存放|存入/,
    entries: /帳目|賬目|金額|消費紀錄|記帳資料/,
    fields: ['首四位', '尾四位', '付款方式', '退款', '預算', '分期', '還款', '偏好', '推薦用卡', '搜尋卡庫'],
  },
  'zh-CN': {
    value: /记账|支出|消费/,
    rewards: /返现|回赠|奖励|权益|比较信用卡/,
    server: /服务器/,
    storage: /存储|保存|存放|存入/,
    entries: /账目|金额|消费记录|记账数据/,
    fields: ['前四位', '后四位', '付款方式', '退款', '预算', '分期', '还款', '偏好', '推荐用卡', '搜索卡库'],
  },
  en: {
    value: /spending|expenses|purchases|budget|transactions/i,
    rewards: /rewards|cashback|benefits|compare cards/i,
    server: /\bservers\b/i,
    storage: /\b(?:store[ds]?|save[ds]?|keep|kept)\b/i,
    entries: /entries|amounts|transactions|ledger records|spending records/i,
    fields: ['first four', 'last four', 'payment methods', 'refunds', 'budgets', 'instalment', 'repayments', 'preferences', 'recommend cards', 'search terms'],
  },
};

for (const locale of locales) {
  const rules = disclosure[locale];

  test(`CastCards introduction leads with benefits and makes CastAI optional in ${locale}`, async () => {
    const { body } = await renderPage(route, locale);
    const intro = body.match(/<article\b[^>]*>(.*?)<section\b/s)?.[1].replace(/<[^>]+>/g, '') ?? '';
    assert.doesNotMatch(intro, /伺服器|服务器|儲存|存儲|存储|保存|存放|存入|\b(?:servers?|store[ds]?|storing|storage|save[ds]?|saving)\b/i);
    assert.match(intro, rules.value);
    assert.match(intro, rules.rewards);
    assert.match(intro, /CastAI/);
    assert.match(intro, locale === 'en'
      ? /optional|without|your choice|choose whether|decide whether|up to you|do not need|don[’']t need|not required/i
      : /可選|可选|選擇|选择|自願|自愿|不用|毋須|無須|不必|无需|不使用|由你決定|由你决定|自行決定|自行决定|按需|自選|自选|也可以不|也可不/);
  });

  test(`CastCards ledger explains where entries are stored and how they are used in ${locale}`, async () => {
    const { body } = await renderPage(route, locale);
    const ledger = body.match(/<section\b[^>]*\bid="ledger"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
    for (const field of rules.fields) assert.ok(ledger.includes(field), field);
    // A separate paragraph about search requests also mentions servers.
    const paragraphs = [...ledger.matchAll(/<p\b[^>]*>(.*?)<\/p>/gs)].map(match => match[1]);
    assert.ok(paragraphs.some(p => rules.server.test(p) && rules.storage.test(p) && rules.entries.test(p)),
      'The ledger must explain server storage in the paragraph about saved entries.');
  });
}

const sharing = {
  'zh-HK': {
    phone: /聯絡電話可選填/, legacy: /早期版本.*分期/, confirm: /每次傳送文字問題前.*確認/, ongoing: /不會開啟持續分享/,
    context: ['單次授權', '相關對話', '偏好', '已儲存的 AI 記憶', '不會附加新檔案或帳目', '在支援附件的版本中'],
  },
  'zh-CN': {
    phone: /联系电话可选填/, legacy: /早期版本.*分期/, confirm: /每次发送文字问题前.*确认/, ongoing: /不会开启持续分享/,
    context: ['单次授权', '相关对话', '偏好', '已保存的 AI 记忆', '不会附加新文件或账目', '在支持附件的版本中'],
  },
  en: {
    phone: /contact number is optional/i, legacy: /earlier versions.*instalment/i, confirm: /confirm each time you send a text question/i, ongoing: /does not enable ongoing sharing/i,
    context: ['one-time permission', 'relevant chat history', 'preferences', 'saved AI memories', 'no new attachments or ledger entries', 'In versions that support attachments'],
  },
};

for (const locale of locales) {
  test(`CastCards explains optional phone numbers and one-time AI consent in ${locale}`, async () => {
    const { body } = await renderPage(route, locale);
    const account = body.match(/<section\b[^>]*id="account"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
    const castai = body.match(/<section\b[^>]*id="castai"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
    const rules = sharing[locale];
    assert.match(account, rules.phone);
    assert.match(account, rules.legacy);
    assert.match(castai, rules.confirm);
    assert.match(castai, rules.ongoing);
    for (const label of ['TokenHub', 'DeepSeek', 'Cloudflare R2', ...rules.context]) assert.ok(castai.includes(label), label);
    assert.doesNotMatch(castai, /只傳送當次文字問題|只发送本次文字问题|only a single text question/);
  });
}

const deletion = {
  'zh-HK': ['刪除 CastCards 帳戶', '毋須安裝', '核實身份', '電郵回覆', '驗證碼', '相關資料', '保留安排'],
  'zh-CN': ['删除 CastCards 账户', '无需安装', '核实身份', '邮件回复', '验证码', '相关数据', '保留说明'],
  en: ['Delete your CastCards account', 'without installing', 'verify your identity', 'reply by email', 'verification codes', 'associated data', 'retention information'],
};

for (const locale of locales) {
  test(`CastCards supports account deletion by email without the app in ${locale}`, async () => {
    const { body } = await renderPage(route, locale);
    const section = body.match(/<section id="contact"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
    const [title, ...details] = deletion[locale];
    assert.ok(body.split('<section')[0].includes('href="#contact"'));
    assert.ok(section.includes('>' + title + '</h2>'));
    for (const label of details) assert.ok(section.includes(label), label);
    const link = section.match(/href="(mailto:[^"]+\?subject=[^"]+)"/)?.[1];
    assert.ok(link);
    const request = new URL(link);
    assert.equal(request.pathname, 'privacy@tauva.hk');
    assert.equal(request.searchParams.get('subject'), title);
    assert.equal(request.searchParams.size, 1);
  });
}
