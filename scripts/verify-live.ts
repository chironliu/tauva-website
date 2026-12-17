// Run with node --import tsx scripts/verify-live.ts after a production deployment.
import { strict as assert } from 'node:assert';
import { alternates, locales, pages, pageUrl, siteOrigin } from '../src/i18n/routes';

const agents = ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'GPTBot'];
const failures: string[] = [];

async function read(url: string, agent?: string) {
  const response = await fetch(url, {
    redirect: 'manual', signal: AbortSignal.timeout(15_000),
    headers: agent ? { 'User-Agent': agent } : {},
  });
  assert.equal(response.status, 200, `${url} ${agent ?? ''} HTTP ${response.status}`);
  return response.text();
}

async function check(name: string, run: () => Promise<void>) {
  try {
    await run();
  } catch (error) {
    failures.push(name + ' ' + (error instanceof Error ? error.message.slice(0, 250) : String(error)));
  }
}

const urls = pages.flatMap(page => locales.map(locale => pageUrl(locale, page)));
await check('sitemap', async () => {
  const xml = await read(siteOrigin + '/sitemap.xml');
  const links = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(links.sort(), [...urls].sort());
});
await check('llms', async () => {
  const index = await read(siteOrigin + '/llms.txt');
  const links = [...index.matchAll(/\]\((https:[^)]+)\)/g)].map(m => m[1]);
  assert.ok(links.length >= 12 && links.every(link => urls.includes(link)), 'Unexpected llms.txt links');
});

for (const agent of agents) {
  await check(agent, async () => {
    const robots = await read(siteOrigin + '/robots.txt', agent);
    assert.ok(robots.includes('User-agent: ' + agent + '\n') && robots.includes('Sitemap: ' + siteOrigin + '/sitemap.xml'));
    assert.ok(!/^Disallow: \//m.test(robots));
    const home = await read(pageUrl('zh-HK', ''), agent);
    assert.ok(home.includes('id="assistants"') && home.includes('id="faq"'), 'Missing home content');
  });
}

const jobs = pages.flatMap(page => locales.map(locale => async () => {
  const url = pageUrl(locale, page);
  await check(url, async () => {
    const html = await read(url);
    assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
    assert.ok(html.includes(`rel="canonical" href="${url}"`), 'Canonical mismatch');
    for (const [tag, translation] of alternates) {
      assert.ok(html.includes(`hreflang="${tag}" href="${pageUrl(translation, page)}"`), tag);
    }
    assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1);
    assert.ok(!/99\.99+%|41,200|STRONG_BUY|SFC compliant|直连港交所|直連港交所/i.test(html));
    const script = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
    assert.ok(script, 'Missing structured data');
    const graph = JSON.parse(script[1])['@graph'];
    if (['', 'enterprise', 'finance', 'mac-rental'].includes(page)) {
      const types = graph.map((node: Record<string, string>) => node['@type']);
      for (const type of ['Organization', 'Service', 'FAQPage']) assert.ok(types.includes(type), type);
    }
  });
  await check('redirect ' + url, async () => {
    const query = '?source=seo%20test&lang=' + locale;
    const r = await fetch(url.slice(0, -1) + query, { redirect: 'manual', signal: AbortSignal.timeout(15_000) });
    await r.body?.cancel();
    assert.equal(r.status, 301);
    assert.equal(new URL(r.headers.get('location') ?? '', url).href, url + query);
  });
}));

async function worker() {
  for (let job = jobs.shift(); job; job = jobs.shift()) await job();
}
await Promise.all(Array.from({ length: 3 }, worker));
if (failures.length) {
  console.error(siteOrigin, failures.length, 'checks failed', failures.slice(0, 10));
  process.exitCode = 1;
} else {
  console.log(siteOrigin, urls.length, 'pages and 301s, sitemap, llms.txt and', agents.length, 'user-agent probes passed');
}
