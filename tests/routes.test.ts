import { strict as assert } from 'node:assert';
import test from 'node:test';
import { common } from '../src/i18n/common';
import { locales, localizedPath, pages, readRoute } from '../src/i18n/routes';

test('all localized routes round-trip and override language preferences', () => {
  for (const locale of locales) {
    for (const page of pages) {
      const path = localizedPath(locale, '/' + page);
      assert.ok(path.endsWith('/') && !path.includes('//'));
      assert.deepEqual(readRoute(path, '', 'en'), { page, locale });
      assert.deepEqual(readRoute(path.slice(0, -1), '', 'en'), { page, locale });
      assert.ok(common[locale].title[page]);
    }
  }
  assert.equal(localizedPath('zh-CN', '/enterprise?inquiry=1'), '/zh/enterprise/?inquiry=1');
  assert.equal(localizedPath('zh-HK', '/#contact'), '/zh-HK/#contact');
  assert.equal(localizedPath('en', '/partner/?apply=creator#form'), '/en/partner/?apply=creator#form');
  assert.equal(localizedPath('en', '/finance#terminal'), '/en/finance/#terminal');
  assert.equal(readRoute('/zh_HK/mac-rental', '#rental-plans', 'en').locale, 'zh-HK');
  assert.equal(readRoute('/en/missing', '', 'zh-HK').page, null);
});

test('published hash routes remain available', () => {
  for (const page of ['castdice', 'castdice/privacy', 'castdice/terms', 'terms', 'privacy']) {
    for (const start of ['#', '#/']) {
      assert.deepEqual(readRoute('/', start + page, 'zh-HK'), { page, locale: 'zh-HK' });
    }
  }
  for (const name of ['terminal', 'tech', 'solutions', 'hk-advantage']) {
    assert.equal(readRoute('/', '#' + name, 'en').page, 'finance');
  }
  assert.equal(readRoute('/zh', '#contact', 'en').page, '');
  assert.equal(readRoute('/zh/partner', '#contact', 'en').page, 'partner');
});

test('index file and legacy script aliases resolve to the canonical document', () => {
  for (const page of pages) {
    for (const locale of locales) {
      const path = localizedPath(locale, '/' + page);
      assert.deepEqual(readRoute(path + 'index.html', '', 'en'), { page, locale });
    }
  }
  assert.deepEqual(readRoute('/zh-Hans/finance/', '', 'en'), { locale: 'zh-CN', page: 'finance' });
  assert.equal(readRoute('/missing/index.html', '', 'en').page, null);
});
