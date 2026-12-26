import { strict as assert } from 'node:assert';
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { readFileSync } from 'node:fs';

const local = process.argv[2] === '--local';
const server = local ? await preview({ build: { outDir: process.argv[3] },
  preview: { host: '127.0.0.1', port: 0 }, logLevel: 'error' }) : null;
const base = local ? 'http://127.0.0.1:' + server.httpServer.address().port : process.argv[2];
const tauva = readFileSync('src/i18n/routes.ts', 'utf8').includes('www.tauva.hk');
const expected = tauva ? 'contact@tauva.hk' : 'contact@bings.tech';
const browser = await chromium.launch({ channel: 'chrome' });

// The static page can accept native radio clicks before the route bundle arrives.
async function checkEarlySelection() {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const gate = Promise.withResolvers();
  await page.route('**/assets/MacRental-*.js', async route => {
    await gate.promise;
    await route.continue();
  });
  try {
    await page.goto(base + '/zh-HK/mac-rental/#rental-plans', { waitUntil: 'domcontentloaded' });
    await page.locator('.mac-accounts label').last().click();
    await page.locator('.mac-terms label').last().click();
    assert.equal(await page.locator('[name=rental-term]:checked').inputValue(), '12');
  } finally {
    gate.resolve();
  }
  await page.locator('.mac-rental[data-ready]').waitFor();
  assert.match(await page.locator('.mac-summary strong').innerText(), /38,988/);
  await page.close();
}

async function check(mobile) {
  const page = await browser.newPage({ viewport: mobile ? { width: 375, height: 812 } : { width: 1366, height: 850 },
    reducedMotion: 'reduce', hasTouch: mobile, isMobile: mobile });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const url = base + '/zh-HK/mac-rental/#rental-plans';
  const response = await page.goto(url, { timeout: 45000 });
  assert.equal(response.status(), 200);
  assert.ok((await response.text()).includes('id="mac-specs"'), 'Expected new comparison table in published HTML');
  const find = selector => page.locator(selector);
  const click = el => mobile ? el.tap() : el.click();
  const total = () => find('.mac-summary strong').innerText();
  const close = async () => {
    await click(find('dialog .mac-dialog-head button'));
    await find('dialog').waitFor({ state: 'hidden' });
  };
  await find('.mac-rental[data-ready]').waitFor();
  await page.evaluate(() => document.fonts.ready);
  assert.match(await total(), /2,599/);
  assert.doesNotMatch(await find('#rental-plans').innerText(), /待報價|待报价|On request/i);
  assert.equal(await find('.mac-summary .mac-saved').count(), 0);
  assert.equal(await find('.mac-rates td').count(), 16);
  await click(find('.mac-accounts label').first());
  assert.match(await total(), /1,199/);
  await click(find('.mac-accounts label').last());
  if (!mobile) {
    await click(find('.mac-terms label').nth(1));
    assert.match(await total(), /10,197/);
    await click(find('.mac-terms label').nth(2));
    assert.match(await total(), /19,794/);
  }
  await click(find('.mac-terms label').last());
  assert.match(await total(), /38,988/);
  assert.equal(await find('.mac-summary .mac-saved b').innerText(), '¥3,000');
  assert.deepEqual(await find('.mac-terms label span').allTextContents(),
    ['¥1,199/ 月', '¥1,099/ 月', '¥999/ 月', '¥949/ 月']);
  const requests = [];
  const track = req => requests.push(req.method() + ' ' + req.resourceType());
  page.on('request', track);
  await click(find('.mac-summary .mac-button:visible'));
  assert.equal(await find('dialog h2').textContent(), '正在補貨，馬上就好');
  assert.equal(await find('dialog a, dialog form').count(), 0);
  await page.waitForTimeout(350);
  page.off('request', track);
  assert.deepEqual(requests, []);
  await close();
  assert.match(await total(), /38,988/);
  assert.equal(page.url(), url);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Page overflow');
  if (!mobile) {
    for (const [selector, hasMac, hasAccount] of [
      ['#mac-host + button', true, false],
      ['#mac-account + button', false, true],
      ['.mac-quote-link', true, true],
    ]) {
      await click(find(selector));
      const link = new URL(await find('dialog a.mac-button').getAttribute('href'));
      assert.equal(link.protocol, 'mailto:');
      assert.equal(link.pathname.toLowerCase(), expected);
      const body = link.searchParams.get('body');
      assert.equal(body.includes('Mac mini M6'), hasMac);
      assert.equal(body.includes('Claude 10x'), hasAccount);
      assert.equal(body.includes('¥3,000'), hasMac);
      assert.ok(body.includes('12 個月'));
      assert.ok(body.includes(hasMac ? (hasAccount ? '38,988' : '11,388') : '27,600'));
      await close();
    }
    await click(find('a[href="#mac-specs"]'));
    await click(find('.mac-comparison button').last());
    assert.match(await total(), /61,188/);
    assert.equal(await find('.mac-summary .mac-saved b').innerText(), '¥10,800');
    assert.equal(await find('.mac-rates [data-current="true"] [data-active="true"]').innerText(), '¥2,799');
    assert.equal(await find('.mac-comparison button').last().getAttribute('aria-pressed'), 'true');
    await click(find('.mac-quote-link'));
    assert.equal(await find('dialog').getAttribute('data-mode'), 'enquire');
    assert.ok(decodeURIComponent(await find('dialog a.mac-button').getAttribute('href')).includes('M5 Pro'));
    await close();
  }
  assert.deepEqual(errors, []);
  await page.close();
}

try {
  await check(false);
  if (local) {
    await check(true);
    await checkEarlySelection();
  }
  console.log(base, 'PASS 4 rental terms, savings, separate inquiries, specs and restock', local ? '+ 375px touch + early selection' : '');
} finally {
  await browser.close();
  if (server) await server.close();
}
