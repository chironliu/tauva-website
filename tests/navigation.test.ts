import { strict as assert } from 'node:assert';
import test from 'node:test';
import { apiPlatform, navigationFor, sectorIndex } from '../src/i18n/navigation';
import { locales, localizedPath, readRoute } from '../src/i18n/routes';

test('the four navigation categories retain every existing header destination', () => {
  for (const locale of locales) {
    const nav = navigationFor(locale);
    assert.deepEqual(
      nav.groups.map((g) => g.id),
      ['solutions', 'industries', 'developers'],
    );
    assert.equal(nav.company.path, '/#approach');
    assert.equal(apiPlatform, 'https://api.castrouter.net/');
    const items = [
      nav.company,
      nav.contact,
      ...nav.groups.flatMap((g) => [g.overview, ...g.items, ...g.related]),
    ];
    const paths = new Set(items.map((i) => i.path));
    for (const path of [
      '/enterprise',
      '/partner',
      '/monitor',
      '/mac-rental',
      '/finance',
      '/finance#terminal',
      '/castdice',
      '/#approach',
      '/#architecture',
      '/#assistants',
      '/#industries',
      '/#contact',
      apiPlatform,
    ])
      assert.ok(paths.has(path), path);
    for (const item of items) {
      assert.ok(item.title.trim());
      if (item.path === apiPlatform) continue;
      const [pathname, hash] = localizedPath(locale, item.path).split('#');
      const route = readRoute(pathname, hash ? '#' + hash : '', 'en');
      assert.notEqual(route.page, null);
      assert.equal(route.locale, locale);
    }
  }
});

test('each localized industry link resolves to a distinct case study', () => {
  for (const locale of locales) {
    const industries = navigationFor(locale).groups[1].items;
    assert.equal(industries.length, 8);
    industries.forEach((item, index) => assert.equal(sectorIndex(item.path.slice(1)), index));
  }
  for (const hash of ['#industries', '#industries/unknown', '#contact']) assert.equal(sectorIndex(hash), -1);
});
