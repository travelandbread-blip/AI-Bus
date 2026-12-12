// SEO / language-page tests (run: node tests/seo.test.js).
// 1. Reads the three pages as plain HTML (what a crawler gets before any JavaScript).
// 2. Opens them in Chromium as if they were on https://bus.travelandbread.com (requests are answered from the
//    files on disk), to check redirects, language buttons, canonical after JavaScript and the text timetable.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const SITE = 'https://bus.travelandbread.com/';
const PAGES = { zh: { file: 'index.html', url: SITE, html: 'zh-Hant' }, ja: { file: 'ja/index.html', url: SITE + 'ja/', html: 'ja' }, en: { file: 'en/index.html', url: SITE + 'en/', html: 'en' } };
const WORD = { zh: /[時刻表巴士]/, ja: /[バス時刻表乗換]/, en: /timetable/i };
const fails = [], passes = [];
const ok = (c, n, d) => (c ? passes : fails).push(n + (c ? '' : ' — ' + (d || '')));
const attr = (html, re) => { const m = html.match(re); return m ? m[1] : null; };

// ---- 1. plain HTML ----
const titles = new Set(), descs = new Set();
for (const [l, P] of Object.entries(PAGES)) {
  const html = fs.readFileSync(path.join(root, P.file), 'utf8');
  const title = attr(html, /<title>([^<]+)<\/title>/), desc = attr(html, /<meta name="description" content="([^"]+)"/);
  const h1 = attr(html, /<h1[^>]*>([^<]+)<\/h1>/), canon = attr(html, /<link rel="canonical" href="([^"]+)"/);
  titles.add(title); descs.add(desc);
  ok(attr(html, /<html lang="([^"]+)"/) === P.html, `${l}: <html lang="${P.html}">`);
  ok(title && WORD[l].test(title), `${l}: title in its language`, title);
  ok(desc && desc.length > 50 && desc.length < 200, `${l}: meta description`, desc && desc.length);
  ok(h1 && WORD[l === 'ja' ? 'ja' : l].test(h1 + title), `${l}: H1 in its language`, h1);
  ok(canon === P.url, `${l}: canonical is its own clean URL`, canon);
  ok(attr(html, /<meta property="og:url" content="([^"]+)"/) === P.url, `${l}: og:url = canonical`);
  const alts = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(m => m[1] + '=' + m[2]).sort().join(' ');
  ok(alts === ['en=' + SITE + 'en/', 'ja=' + SITE + 'ja/', 'x-default=' + SITE, 'zh-Hant=' + SITE].sort().join(' '), `${l}: hreflang zh-Hant / ja / en / x-default, same on every page`, alts);
  ok(attr(html, /window\.HV_PAGE_LANG = "(\w+)"/) === l, `${l}: page language marker`);
  let ld = null; try { ld = JSON.parse(attr(html, /<script type="application\/ld\+json">(.+?)<\/script>/)); } catch (e) {}
  const page = ld && ld['@graph'].filter(x => x['@type'] === 'WebPage')[0];
  ok(page && page.url === P.url && page.inLanguage === P.html && ['Organization', 'WebSite', 'WebApplication'].every(t => ld['@graph'].some(x => x['@type'] === t)), `${l}: structured data (Organization, WebSite, WebPage, WebApplication)`);
  const stat = attr(html, /<!-- STATIC:BEGIN -->([\s\S]*?)<!-- STATIC:END -->/) || '';
  const tables = (stat.match(/<table>/g) || []).length;
  ok(/^\s*<details id="static-info"/.test(stat) && !/<details[^>]* open/.test(stat.slice(0, 80)) && tables >= 70, `${l}: text timetable in a closed <details> (${tables} tables)`);
  ok(/<summary>[^<]+<\/summary>/.test(stat) && WORD[l].test(attr(stat, /<h2>([^<]+)<\/h2>/) || ''), `${l}: text timetable heading in its language`, attr(stat, /<summary>([^<]+)</));
  const tabsTxt = [...html.matchAll(/data-tab="\w+"[^>]*data-i18n="\w+">([^<]+)</g)].map(m => m[1]).join('|');
  ok(tabsTxt.split('|').length === 4, `${l}: tab names written into the HTML`, tabsTxt);
  for (const m of html.matchAll(/(?:href|src)="((?:\.\.\/)?assets\/[\w.-]+)\?v=\w+"/g)) {
    ok(fs.existsSync(path.join(root, path.dirname(P.file), m[1])), `${l}: ${m[1]} exists`);
  }
  ok(/<footer class="foot">[\s\S]*class="credit"[\s\S]*data-i18n="credit"/.test(html), `${l}: Travel and Bread footer present`);
}
ok(titles.size === 3 && descs.size === 3, 'three different titles and descriptions');
const zhFoot = fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/<footer[\s\S]*<\/footer>/)[0];
ok(zhFoot.includes('關於我們') && zhFoot.includes('travelandbread.com'), '中文 footer keeps 關於我們 and the link');

const sm = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
ok(locs.join(' ') === [SITE, SITE + 'ja/', SITE + 'en/'].join(' '), 'sitemap lists exactly the three canonical URLs', locs.join(' '));
ok(!locs.some(u => u.includes('?')) && !/href="[^"]*\?/.test(sm), 'sitemap has no ?query URLs');
ok((sm.match(/hreflang=/g) || []).length === 12, 'sitemap: four alternates per URL');
const rb = fs.readFileSync(path.join(root, 'robots.txt'), 'utf8');
ok(/User-agent: \*\s*\nAllow: \//.test(rb) && !/Disallow: \/\s*$/m.test(rb) && /Sitemap: https:\/\/bus\.travelandbread\.com\/sitemap\.xml/.test(rb), 'robots.txt lets every crawler in and names the sitemap');
for (const f of ['hakuba-bus.html', 'hakuba-bus-zh.html', 'hakuba-bus-ja.html', 'hakuba-bus-en.html']) {
  const d = fs.readFileSync(path.join(root, 'dist', f), 'utf8');
  ok(!d.includes('window.HV_PAGE_LANG = "') && !d.includes('id="static-info"'), `dist/${f}: no page-language marker, no text timetable`);
}

// ---- 2. in a browser, as the website ----
(async () => {
  const b = await chromium.launch(), errs = [];
  const serve = async ctx => ctx.route('https://bus.travelandbread.com/**', route => {
    const u = new URL(route.request().url());
    let f = u.pathname.replace(/^\//, ''); if (f === '' || f.endsWith('/')) f += 'index.html';
    const fp = path.join(root, f);
    if (!fs.existsSync(fp)) return route.fulfill({ status: 404, body: 'not found' });
    const type = { html: 'text/html', js: 'application/javascript', css: 'text/css', webp: 'image/webp', xml: 'application/xml', txt: 'text/plain' }[f.split('.').pop()] || 'application/octet-stream';
    route.fulfill({ status: 200, contentType: type + '; charset=utf-8', body: fs.readFileSync(fp) });
  });
  const open = async (url, o = {}) => {
    const ctx = await b.newContext(Object.assign({}, o.ctx || {}));
    await serve(ctx);
    if (o.saved) await ctx.addInitScript(l => { try { localStorage.setItem('hvLang', l); } catch (e) {} }, o.saved);
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(url + ': ' + e.message));
    await p.goto(url); await p.waitForLoadState('load'); await p.waitForTimeout(150);
    return p;
  };
  const info = p => p.evaluate(() => ({ path: location.pathname, search: location.search, lang: document.documentElement.lang, title: document.title,
    canon: document.querySelector('link[rel=canonical]').href, tab: document.querySelector('.tabs button.on') && document.querySelector('.tabs button.on').dataset.tab,
    h1: document.querySelector('h1').textContent, hint: document.querySelector('.langhint') && document.querySelector('.langhint').getAttribute('href') }));

  // old ?lang= links move to the language page, keeping the rest of the query
  let p = await open(SITE + '?lang=ja&tab=express&exdir=up&exfrom=tsugaike&exto=nagano&exdate=2027-01-16&exall=1');
  let i = await info(p);
  ok(i.path === '/ja/' && i.lang === 'ja' && i.tab === 'express' && /exfrom=tsugaike/.test(i.search) && !/lang=/.test(i.search) && (await p.$$('.exq .exres')).length > 0, '/?lang=ja&… goes to /ja/ with the same query', JSON.stringify(i));
  ok(i.canon === SITE + 'ja/', 'canonical stays /ja/ with query parameters after JavaScript', i.canon);
  // language buttons go to the other page with the same query
  await Promise.all([p.waitForNavigation(), p.click('.lang button[data-lang=en]')]); await p.waitForTimeout(150);
  i = await info(p);
  ok(i.path === '/en/' && i.lang === 'en' && i.tab === 'express' && /exfrom=tsugaike/.test(i.search) && (await p.$$('.exq .exres')).length > 0, 'language button: /ja/ → /en/ with the same query', JSON.stringify(i));
  // remembered choice: the root page sends the visitor to it; a page with its own language stays
  const s2 = await p.evaluate(() => localStorage.getItem('hvLang'));
  ok(s2 === 'en', 'language button remembers the choice');
  await p.context().close();
  p = await open(SITE + '?tab=lines', { saved: 'ja' }); i = await info(p);
  ok(i.path === '/ja/' && i.tab === 'lines', 'root with a remembered 日本語 choice goes to /ja/', JSON.stringify(i));
  await p.context().close();
  p = await open(SITE + 'en/', { saved: 'ja' }); i = await info(p);
  ok(i.path === '/en/' && i.lang === 'en', '/en/ stays English even if 日本語 was chosen before', JSON.stringify(i));
  await p.context().close();
  // no choice yet: the root stays 中文 (also for crawlers) and offers a link to the browser's language
  p = await open(SITE, { ctx: { locale: 'ja-JP' } }); i = await info(p);
  ok(i.path === '/' && i.lang === 'zh-Hant' && i.hint === '/ja/', 'root stays 中文 for a Japanese browser and shows a link to /ja/', JSON.stringify(i));
  await p.context().close();
  // crawlers that run JavaScript see the page's own language and canonical
  for (const [l, P] of Object.entries(PAGES)) {
    p = await open(P.url + '?date=2027-01-20&from=5&to=30', { ctx: { userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)', locale: 'en-US' } });
    i = await info(p);
    const statHtml = fs.readFileSync(path.join(root, P.file), 'utf8');
    ok(i.lang === P.html && i.title === attr(statHtml, /<title>([^<]+)</).replace(/&amp;/g, '&') && i.canon === P.url && !i.hint, `crawler on ${P.url}?date=…: same language, title and canonical as the plain HTML`, JSON.stringify(i));
    await p.context().close();
  }
  // the text timetable is closed at the bottom and opens on a tap
  p = await open(SITE + 'en/');
  const vis = await p.$eval('#static-info', d => [getComputedStyle(d).display !== 'none', d.open, d.querySelector('summary').textContent]);
  await p.click('#static-info summary');
  ok(vis[0] && !vis[1] && await p.$eval('#static-info', d => d.open && d.querySelectorAll('table').length > 70), 'text timetable: shown closed, opens on a tap', JSON.stringify(vis));
  await p.context().close();
  // without JavaScript
  p = await open(SITE + 'ja/', { ctx: { javaScriptEnabled: false } });
  const noJs = await p.evaluate(() => [document.title, document.querySelector('h1').textContent, document.querySelectorAll('#static-info table').length, document.querySelector('.tabs button').textContent]);
  ok(/バス/.test(noJs[0]) && /バス/.test(noJs[1]) && noJs[2] > 70 && noJs[3].length > 0, 'without JavaScript /ja/ has its title, H1, tabs and text timetable', JSON.stringify(noJs));
  await p.context().close();
  // share link from /ja/ points to /ja/
  p = await open(SITE + 'ja/?tab=plan&from=5&to=30&date=2027-01-16&all=1', { ctx: { permissions: ['clipboard-read', 'clipboard-write'] } });
  ok(!(await p.$('#expressBody .copybtn')), 'Nagano–Hakuba tab has no copy-link button');
  await p.click('#results .copybtn'); await p.waitForTimeout(150);
  const clip = await p.evaluate(() => navigator.clipboard.readText().catch(() => ''));
  ok(/^https:\/\/bus\.travelandbread\.com\/ja\/\?tab=plan.*to=30/.test(clip) && !/lang=/.test(clip), 'copied link from /ja/ is a /ja/ link', clip);
  await p.context().close();
  await b.close();

  console.log('PASS', passes.length); passes.forEach(x => console.log('  ✓', x));
  console.log('FAIL', fails.length); fails.forEach(x => console.log('  ✗', x));
  console.log('page errors', errs.length, errs.slice(0, 5));
  process.exit(fails.length || errs.length ? 1 : 0);
})();
