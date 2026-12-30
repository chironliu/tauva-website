import { strict as assert } from 'node:assert';
import test from 'node:test';
import { common, contactEmail } from '../src/i18n/common';
import { llmsIndex } from '../src/i18n/llmsIndex';
import { navigationFor } from '../src/i18n/navigation';
import { renderPage } from '../src/i18n/render';
import { localizedPath, locales, pageUrl } from '../src/i18n/routes';

const copy = {
  'zh-HK': { spending: /記帳|開支/, rewards: /回贈/, support: /支援/, server: /伺服器/, optional: /可選|自行選擇/, uninstall: /移除應用程式|解除安裝/ },
  'zh-CN': { spending: /记账|支出/, rewards: /返现/, support: /支持/, server: /服务器/, optional: /可选|自行选择/, uninstall: /卸载/ },
  en: { spending: /spending|expenses/i, rewards: /rewards/i, support: /support/i, server: /servers/, optional: /optional/, uninstall: /uninstall/i },
};

for (const locale of locales) {
  const rules = copy[locale];
  const linkTo = (route: string) => 'href="' + localizedPath(locale, '/' + route) + '"';

  for (const route of ['castdice', 'castdice/terms'] as const) {
    test(`CastCards ${route} links, content and sharing metadata in ${locale}`, async () => {
      const { head, body } = await renderPage(route, locale);
      const title = common[locale].title[route];
      assert.match(title, /^CastCards /);
      assert.ok(head.includes('property="og:title" content="' + title + '"'));
      assert.ok(head.includes('property="og:url" content="' + pageUrl(locale, route) + '"'));
      assert.match(head, /name="description" content="[^"]*CastCards/);
      assert.doesNotMatch(head + body, /CastDice|Rentix|PiRent|castrouter|mac-rental|Android|所有核心數據|所有核心数据|All core data/);
      assert.equal(body.match(/<h1\b/g)?.length, 1);
      for (const language of locales) assert.ok(body.includes('href="' + localizedPath(language, '/' + route) + '"'));
      const main = body.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1] ?? '';
      assert.match(main, /CastCards/);
      assert.match(main, rules.spending);
      assert.match(main, rules.rewards);
      assert.ok(main.includes(linkTo('castdice/privacy')));
      if (route === 'castdice') {
        assert.ok(main.includes(linkTo('castdice/terms')));
        assert.match(main, /href="#support"/);
        assert.match(main, /id="spend"/);
        const support = main.match(/<section\b[^>]*id="support"[^>]*>(.*?)<\/section>/s)?.[1] ?? '';
        assert.match(support, rules.support);
        assert.ok(support.includes('href="mailto:' + contactEmail));
      } else {
        assert.ok(main.includes(linkTo('castdice')));
        for (const label of ['Tauva Limited', 'CastAI', 'mailto:legal@tauva.hk']) assert.ok(main.includes(label));
        for (const pattern of [rules.server, rules.optional, rules.uninstall]) assert.match(main, pattern);
      }
    });
  }

  test(`Finance and site navigation retain the CastCards route in ${locale}`, async () => {
    const { body, head } = await renderPage('finance', locale);
    assert.doesNotMatch(head + body, /CastDice/);
    assert.match(head + body, /CastCards/);
    assert.ok(body.includes(linkTo('castdice')));
    const items = navigationFor(locale).groups.flatMap(group => group.items);
    assert.equal(items.find(item => item.path === '/castdice')?.title, 'CastCards');
  });
}

test('The public service index names CastCards and preserves the existing URL', () => {
  const text = llmsIndex();
  assert.match(text, /CastCards/);
  assert.doesNotMatch(text, /CastDice/);
  assert.ok(text.includes(pageUrl('en', 'castdice')));
});
