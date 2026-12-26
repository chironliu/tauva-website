import { strict as assert } from 'node:assert';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { build } from 'vite';
import { apiPlatform } from '../src/i18n/navigation';
import { articlePages, locales, pages, prefixes } from '../src/i18n/routes';

test('production HTML, sitemap and permanent redirects agree on every public URL', async (t) => {
  const outDir = mkdtempSync(join(tmpdir(), 'tauva-seo-'));
  t.after(() => rmSync(outDir, { recursive: true, force: true }));
  await build({ build: { outDir }, logLevel: 'error' });
  const read = (path: string) => readFileSync(join(outDir, path), 'utf8');
  const origin = 'https://www.tauva.hk';
  assert.match(read('robots.txt'), /^Sitemap: https:\/\/www\.tauva\.hk\/sitemap\.xml$/m);
  assert.doesNotMatch(read('404.html'), /rel="canonical"/);
  assert.match(read('404.html'), /noindex/);
  const root = read('index.html');
  assert.ok(root.includes('rel="canonical" href="' + origin + '/zh-HK/"'));
  assert.match(root, /location.search \+ location.hash/);
  const robots = read('robots.txt');
  for (const bot of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'GPTBot']) {
    assert.ok(robots.includes('User-agent: ' + bot + '\n'), bot);
  }
  assert.doesNotMatch(robots, /^Disallow: \//m);
  const llms = read('llms.txt');
  assert.match(llms, /^# .+Limited.*\n\n> /);
  const guideLinks = [...llms.matchAll(/\]\((https:[^)]+)\)/g)].map(m => m[1]);
  assert.ok(guideLinks.length >= 12);
  const expected = new Set<string>();
  const rules = read('_redirects').trim().split('\n');
  for (const lang of locales) {
    const locations = {
      en: ['Hong Kong', 'Vietnam', 'Malaysia', 'Mexico', 'Philippines', 'Brazil'],
      'zh-HK': ['香港', '越南', '馬來西亞', '墨西哥', '菲律賓', '巴西'],
      'zh-CN': ['香港', '越南', '马来西亚', '墨西哥', '菲律宾', '巴西'],
    }[lang];
    const home = read(prefixes[lang] + '/index.html');
    const hero = home.match(/<header class="tv-caption tv-intro">(.*?)<\/header>/s)![1];
    const runs = JSON.parse(readFileSync('src/pages/monitor/snapshot.json', 'utf8')).slice(0, 50);
    const passed = runs.filter((item: {status: string}) => item.status === 'pass').length;
    assert.ok(home.includes('>' + passed + ' / ' + runs.length + '</strong>'));
    assert.equal(runs[0].file, '20261212-1700');
    assert.equal(runs.at(-1).file, '20261212-0850');
    const main = home.match(/<main\b[^>]*>(.*?)<\/main>/s)![1];
    assert.doesNotMatch(main, /home\/logos|ByteDance|Huawei|STRONG_BUY/);
    assert.match(main, /<table[ >]/);
    assert.match(main, /Gemini Enterprise/);
    assert.match(main, /Microsoft 365 Copilot/);
    assert.match(main, /4 (?:weeks?|週|周)|four.week/i);
    assert.match(main, /id="consultation-form"/);
    assert.doesNotMatch(hero, /金融科技|fintech/i);
    assert.doesNotMatch(hero, /\/enterprise\//);
    assert.deepEqual([...hero.matchAll(/href="([^"]+)"/g)].map(m => m[1]), [
      '#assistants', '#industries', '#contact',
    ]);
    assert.equal(home.split('href="' + apiPlatform + '"').length - 1, 1);
    assert.ok(home.split('<main')[0].includes('href="' + apiPlatform + '"'));
    const sections = [
      'assistants', 'industries', 'how-it-works', 'clients', 'approach', 'architecture', 'api', 'faq', 'contact',
    ];
    let last = -1;
    for (const id of sections) {
      const position = main.indexOf('id="' + id + '"');
      assert.ok(position > last, lang + ' section order at ' + id);
      last = position;
    }
    assert.match(main, /<details id="api"(?![^>]*\bopen\b)[^>]*><summary>/);
    const services = main.slice(main.indexOf('id="assistants"'), main.indexOf('id="how-it-works"'));
    for (const path of ['/enterprise/', '/mac-rental/', '/blog/gemini-vs-copilot/']) {
      assert.ok(services.includes('href="' + prefixes[lang] + path + '"'), lang + path);
    }
    const map = home.match(/<svg class="tv-map"[^>]*>.*?<\/svg>/s)?.[0] ?? '';
    for (const label of locations) assert.ok(map.includes('>' + label + '</text>'), 'map label ' + label);
    assert.equal(map.match(/data-region=/g)?.length, 6);
    const branches = {
      en: 'Operations and branch offices',
      'zh-HK': '業務及分公司所在地',
      'zh-CN': '业务及分公司所在地',
    }[lang];
    const author = prefixes[lang] + '/about/';
    const profile = read(author + 'index.html');
    assert.ok(profile.includes('id="registration"') && profile.includes('80422288'));
    assert.ok(profile.includes('118 Wai Yip Street'));
    const caption = home.match(/<div class="tv-location">(.*?)<\/div>/s)?.[1] ?? '';
    assert.ok(caption.includes(branches), lang + ' company locations heading');
    assert.doesNotMatch(caption, /mac-rental|Mac mini/i);
    const link = caption.split('href="' + author + '"')[1]?.split('</a>')[0] ?? '';
    const intro = profile.match(/<header class="blog-heading">.*?<p>(.*?)<\/p>/s)?.[1] ?? '';
    assert.match(intro, /開展業務並設有分公司|开展业务并设有分公司|operations and branch offices/);
    for (const place of locations.slice(1, 5)) {
      assert.ok(link.includes(place) && intro.includes(place), lang + ' branch office ' + place);
    }
    assert.ok(!link.includes(locations[5]) && !intro.includes(locations[5]), 'Brazil only on the map');
    for (const page of ['mac-rental', 'blog', 'blog/remote-mac-mini-checklist']) {
      const html = read(prefixes[lang] + '/' + page + '/index.html');
      for (const place of locations.slice(1)) assert.ok(!html.includes(place), page + ' mentions ' + place);
      assert.doesNotMatch(html, /韓國|韩国|Korea|Seoul|首尔|首爾|河內|河内|Hanoi|四[個个]部署|Four locations/i);
    }
    const prefix = prefixes[lang] + '/blog/';
    const list = read(prefix + 'index.html');
    assert.match(list, /"@type":"Blog"/);
    const index = JSON.parse(list.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1])['@graph'][0];
    assert.equal(index.blogPost.length, articlePages.length);
    assert.ok(index.blogPost.every((post: {author: {name: string}}) => post.author.name === 'Tauva Lab'));
    assert.match(list, /<meta name="description" content="[^"]+"/);
    assert.equal(list.match(/<h1[ >]/g)?.length, 1);
    const descriptions = new Set<string>();
    for (const required of ['api-invoice-reconciliation', 'remote-mac-mini-checklist']) {
      assert.ok(list.includes('href="' + prefix + required + '/"'), required);
    }
    assert.ok(list.includes('href="' + author + '#editorial"'));
    assert.match(profile, /"@type":"AboutPage"/);
    assert.ok(profile.includes('id="editorial"') && profile.includes('id="corrections"'));
    for (const page of articlePages) {
      const slug = page.slice('blog/'.length);
      const path = prefix + slug + '/';
      assert.ok(list.includes('href="' + path + '"'), path);
      const article = read(path + 'index.html');
      assert.equal(article.match(/<h1[ >]/g)?.length, 1);
      assert.match(article, /<article[ >]/);
      assert.match(article, /<table[ >]/);
      assert.match(article, /<meta name="description" content="[^"]+"/);
      const rental = slug === 'remote-mac-mini-checklist';
      const integration = ['hong-kong-pdpo-ai', 'gemini-vs-copilot'].includes(slug);
      const next = integration ? '/#contact' : rental ? '/mac-rental/#rental-plans' : '/enterprise/?inquiry=1';
      assert.ok(article.includes('href="' + prefixes[lang] + next + '"'));
      assert.ok(article.includes('href="' + author + '#corrections"'));
      if (slug === 'api-invoice-reconciliation') {
        assert.match(article, /US\$70\.36/);
        assert.match(article, /US\$3\.20/);
        assert.match(article, /download="tauva-api-.*\.csv"/);
      }
      // Keep the static example coherent if a visitor arrives before hydration.
      for (const match of article.matchAll(/<(?:input|button)\b[^>]*>/g)) {
        const control = match[0];
        if (control.includes('type="number"') || control.includes('aria-live="polite"')) {
          assert.match(control, /disabled=/);
        }
      }
      const schema = JSON.parse(article.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]);
      const post = schema['@graph'].find((node: Record<string, string>) => node['@type'] === 'BlogPosting');
      assert.equal(post.url, origin + path);
      assert.equal(post.inLanguage, lang);
      assert.equal(post.author.url, origin + author + '#editorial');
      assert.ok(article.includes('href="' + author + '#editorial" rel="author"'));
      assert.match(article, /rel="author"[^>]*>[^<]*Tauva Lab<\/a>/);
      assert.equal(post.publisher.name, 'Tauva Limited');
      assert.equal(post.datePublished, integration ? '2026-12-18' : '2026-12-14');
      assert.equal(post.author['@id'], origin + '/#tauva-lab');
      assert.equal(post.author.name, 'Tauva Lab');
      assert.ok(post.citation.length >= 1);
      for (const source of post.citation) {
        assert.ok(source.startsWith('https://') && article.includes('href="' + source + '"'), source);
      }
      assert.ok(article.includes('datetime="' + post.dateModified + '"') || article.includes('dateTime="' + post.dateModified + '"'));
      const related = article.split('class="blog-related"')[1].split('</aside>')[0];
      assert.ok(!related.includes('href="' + path + '"'));
      assert.equal((article.match(/class="blog-card"/g) ?? []).length, 2);
      assert.ok(article.includes(post.headline));
      assert.ok(article.includes('href="' + prefix + '"'));
      assert.ok(article.includes('property="og:image" content="' + post.image + '"'));
      assert.ok(article.includes('name="description" content="' + post.description + '"'));
      assert.ok(post.description && !descriptions.has(post.description));
      descriptions.add(post.description);
      assert.ok(schema['@graph'].some((item: Record<string, string>) => item['@type'] === 'BreadcrumbList'));
      for (const match of article.matchAll(/href="#([^"]+)"/g)) {
        assert.ok(article.includes('id="' + match[1] + '"'), match[1]);
      }
      if (slug === 'api-cost-calculator') assert.ok(article.includes('<strong>US$63.36</strong>'));
      assert.ok(readFileSync(join(outDir, new URL(post.image).pathname)).length > 0);
    }
  }
  assert.ok(rules.includes('/zh_HK/mac-rental /zh-HK/mac-rental/ 301'));
  assert.equal(new Set(rules.map(rule => rule.split(' ')[0])).size, rules.length);
  const descriptions = new Set<string>();
  const documents = new Map<string, string>();
  for (const page of pages) {
    const suffix = page ? '/' + page + '/' : '/';
    for (const source of new Set([suffix, suffix.slice(0, -1) || '/'])) {
      assert.ok(rules.includes(source + ' /zh-HK' + suffix + ' 301'));
    }
    for (const lang of locales) {
      const path = prefixes[lang] + suffix;
      expected.add(origin + path);
      assert.ok(rules.includes(path.slice(0, -1) + ' ' + path + ' 301'));
      const html = read(path + 'index.html');
      documents.set(path, html);
      assert.deepEqual([...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map(m => m[1]), [origin + path]);
      assert.doesNotMatch(html, /<script[^>]*src="[^"]*googletagmanager\.com/);
      if (page) assert.doesNotMatch(html, /google-site-verification/);
      assert.equal(html.match(/hreflang=/g)?.length, 4);
      assert.ok(html.includes('hreflang="x-default" href="' + origin + '/zh-HK' + suffix + '"'));
      assert.ok(rules.includes(path + 'index.html ' + path + ' 301'));
      assert.doesNotMatch(html, /99\.99+%|41,200|STRONG_BUY|ACCUMULATE|SFC compliant|直連港交所|直连港交所|雙重合規|双重合规/);
      assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
      assert.ok(html.includes('<html lang="' + lang + '"'), path);
      assert.ok(html.includes('href="' + prefixes[lang] + '/blog/"'), path);
      assert.ok(html.includes('href="mailto:Contact@tauva.hk"'), path);
      const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
      assert.ok(description && !descriptions.has(description), path);
      descriptions.add(description);
      assert.ok(html.includes('property="og:url" content="' + origin + path + '"'), path);
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1])['@graph'];
      assert.ok(graph.some((node: {url: string, inLanguage: string}) =>
        node.url === origin + path && node.inLanguage === lang), path);
      if (page === '') {
        assert.ok(html.includes('href="' + prefixes[lang] + '/enterprise/"'));
        assert.ok(html.includes('href="' + prefixes[lang] + '/mac-rental/"'));
        assert.ok(!html.includes('cg_hk_bg.mp4'));
        assert.ok(graph.some((node: {'@type': string}) => node['@type'] === 'Organization'));
      }
      if (['', 'enterprise', 'mac-rental', 'finance'].includes(page)) {
        assert.ok(graph.some((node: { '@type': string; provider: { '@id': string } }) => node['@type'] === 'Service' && node.provider['@id'] === origin + '/#organization'));
        const faq = graph.find((node: { '@type': string }) => node['@type'] === 'FAQPage');
        assert.ok(faq?.mainEntity.length >= 3, path);
        const visible = html.split('</head>')[1].replace(/<[^>]+>/g, '').replaceAll('&amp;', '&')
          .replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
        for (const q of faq.mainEntity) {
          assert.ok(visible.includes(q.name) && visible.includes(q.acceptedAnswer.text), path + ' ' + q.name);
        }
      }
      if (page === 'finance') {
        assert.match(html, /id="threshold"/);
        assert.equal((html.match(/data-selected="true"/g) ?? []).length, 3);
        for (const id of ['terminal', 'tech', 'solutions', 'hk-advantage']) assert.ok(html.includes('id="' + id + '"'));
        assert.ok(html.split('<main')[1].includes('href="' + prefixes[lang] + '/castdice/"'));
      }
      if (page.startsWith('castdice')) {
        const crumbs = graph.find((node: { '@type': string }) => node['@type'] === 'BreadcrumbList');
        assert.equal(crumbs.itemListElement[1].item, origin + prefixes[lang] + '/finance/');
      }
      if (page === 'enterprise') {
        assert.equal(html.match(/<details[ >]/g)?.length, 7);
        assert.match(html, /<table[ >]/);
        assert.ok(html.includes('30,000') && html.includes('24,000') && html.includes('6,000'));
        for (const guide of ['api-cost-calculator/', 'api-rate-limits/', 'api-procurement-checklist/#template', 'api-invoice-reconciliation/']) {
          const target = prefixes[lang] + '/blog/' + guide;
          assert.ok(html.includes('href="' + target + '"'), target);
          const [article, anchor] = target.split('#');
          if (anchor) assert.ok(read(article + 'index.html').includes('id="' + anchor + '"'));
        }
      }
      if (page === 'mac-rental') {
        assert.match(html, /<table class="mac-comparison">/);
        assert.ok(html.includes('2,599–3,499'));
        assert.ok(html.includes('id="mac-specs"'));
        for (const item of ['1,199', '1,400', '2,300', 'M5 Pro', 'Claude 5x', 'Claude 10x']) {
          assert.ok(html.includes(item), 'Missing rental item ' + item);
        }
        assert.match(html, /srcSet="[^"]+480w[^"]+960w/i);
        assert.ok(!html.includes('/sites/mac/mac-mini.webp"'));
        assert.ok(html.includes('href="' + prefixes[lang] + '/blog/remote-mac-mini-checklist/"'));
        assert.doesNotMatch(JSON.stringify(graph), /"Offer"/);
      }
      for (const alt of locales) {
        assert.ok(html.includes('hreflang="' + (alt === 'zh-CN' ? 'zh-Hans' : alt) + '" href="' + origin + prefixes[alt] + suffix + '"'));
      }
    }
  }
  // Walk actual links from each locale's home, including deep links in the guides.
  const reached = new Set<string>(locales.map(lang => prefixes[lang] + '/'));
  for (const path of reached) {
    const html = documents.get(path)!;
    for (const [, href] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
      const link = new URL(href.replaceAll('&amp;', '&'), origin + path);
      if (link.origin !== origin) continue;
      const target = documents.get(link.pathname);
      assert.ok(target, path + ' links to an unknown or noncanonical path ' + href);
      if (link.hash) assert.ok(target.includes('id="' + link.hash.slice(1) + '"'), path + ' links to a missing section ' + href);
      reached.add(link.pathname);
    }
  }
  assert.deepEqual(reached, new Set(documents.keys()), 'unreachable pages');
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(urls.length, expected.size);
  assert.deepEqual(new Set(urls), expected);
  for (const url of guideLinks) assert.ok(expected.has(url), url);
  for (const rule of rules) {
    const [from, to, status] = rule.split(' ');
    assert.equal(status, '301');
    assert.ok(!expected.has(origin + from) && expected.has(origin + to), rule);
  }
});
