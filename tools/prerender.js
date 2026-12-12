// Prerender the three language pages of the website from index.html:
//
//   node tools/prerender.js
//
//   index.html     中文 (zh-Hant) — also the x-default page and the template the other two are made from
//   ja/index.html  日本語
//   en/index.html  English
//
// For each page it writes, without JavaScript being needed:
// 1. the <head> between <!-- HEAD:BEGIN --> and <!-- HEAD:END -->: title, description, canonical, hreflang,
//    Open Graph, structured data and window.HV_PAGE_LANG (the app uses it to know which page it is on);
// 2. every [data-i18n] element's text in that language (header, tabs, form labels, footer);
// 3. a plain-HTML text timetable between <!-- STATIC:BEGIN --> and <!-- STATIC:END --> (all shuttle buses,
//    Alpico and JAMJAM Liner), as a collapsed <details> visitors can open.
//
// Uses the preinstalled Playwright Chromium only to read the app's own texts. Run it after changing any data
// or texts, then run tools/stamp.py and tools/bundle.py.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..'), file = path.join(root, 'index.html');
const SITE = 'https://bus.travelandbread.com/';
const LANGS = ['zh', 'ja', 'en'];
const URL_OF = { zh: SITE, ja: SITE + 'ja/', en: SITE + 'en/' };
const HTML_LANG = { zh: 'zh-Hant', ja: 'ja', en: 'en' };
const OG_LOCALE = { zh: 'zh_TW', ja: 'ja_JP', en: 'en_US' };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// words used in the text timetable
const W = {
  zh: {
    summary: '文字版時刻表（全部路線，免 JavaScript）', h2: '白馬巴士時刻表 2026-27（文字版）',
    intro: '本頁整理白馬谷滑雪接駁巴士，以及長野站 ⇄ 白馬的高速巴士（Alpico 交通、JAMJAM Liner）的時刻、票價與預約方式。上方可依上下車地點、日期查詢直達與轉乘班次。時刻以官方公告為準；這裡是時刻表，不是即時空位資訊。由長野的在地旅遊公司 Travel and Bread 製作。',
    aTitle: '長野 ⇄ 白馬 高速巴士：Alpico 交通 特急巴士',
    aText: (p, e) => '冬季時刻表 ' + p + '（' + e + ' 版）。長野站東口 26 號乘車處（冬季部分班次在 25 號）。直達車（長野站東口 ⇄ 白馬八方巴士總站）免預約；去程長野站 17:10、18:20 發車的班次免預約；其他班次都需預約，最晚在始發站發車 30 分鐘前，在 Highway Bus.com 預約（只能在日本境內連線）。「特定日」：12/12～3/22 的週六、週日、國定假日，以及 12/29～1/3 每天。平日另有八方 6:30 發、開往長野縣廳・長野巴士總站的班次（官方未公布各站時刻）。',
    aLink: 'Alpico 官方頁面', fares: '票價（單程・大人，從長野站東口）：', sep: '、', semi: '；', end: '。',
    type: { r: '需預約', s: '需預約・特定日', d: '直達・免預約', n: '免預約' }, typeCol: '類型', busCol: '班次',
    down: '去程 長野 → 白馬', up: '回程 白馬 → 長野',
    jTitle: '長野 ⇄ 白馬 高速巴士：JAMJAM Liner「Snow Liner」',
    jText: p => '運行期間 ' + p + '，每天行駛。票價 ¥3,000 起（以官方為準）。全部班次需預約，最晚在乘車當天 6:00 前，在 JAMJAM Liner 官網預約。抵達時間為預估。站牌和 Alpico 不同：',
    jLink: 'JAMJAM Liner 官網',
    sTitle: '白馬谷滑雪接駁巴士', ski: '主要滑雪場：',
    sText: '免費滑雪場接駁巴士原則上只限住宿設施 ⇄ 滑雪場使用。資料來源：Hakuba Valley Shuttle Bus 2026-27 New Timetable（v2）、',
    hvLink: 'Hakuba Valley 官方網站', period: '運行期間 ', free: '，免費。', every: (a, b, n) => a + '～' + b + '，約每 ' + n + ' 分鐘一班。',
  },
  ja: {
    summary: 'テキスト版時刻表（全路線・JavaScript 不要）', h2: '白馬バス時刻表 2026-27（テキスト版）',
    intro: '白馬バレーのスキー場シャトルバスと、長野駅 ⇄ 白馬の高速バス（アルピコ交通・JAMJAMライナー）の時刻・運賃・予約方法をまとめています。上の検索で、乗降停留所と日付から直通便と乗換を探せます。時刻は公式発表が優先します。空席情報ではありません。長野の地元旅行会社 Travel and Bread が制作しています。',
    aTitle: '長野 ⇄ 白馬 高速バス：アルピコ交通 特急バス',
    aText: (p, e) => '冬ダイヤ ' + p + '（' + e + ' 版）。長野駅東口 26 番のりば（冬ダイヤの一部便は 25 番）。直通便（長野駅東口 ⇄ 白馬八方バスターミナル）は予約不要。長野駅 17:10・18:20 発の便も予約不要。その他の便は予約制で、始発の発車 30 分前までにハイウェイバスドットコムで予約（日本国内からのみ利用可）。「特定日」：12/12～3/22 の土日祝と 12/29～1/3 の毎日。平日は白馬八方 6:30 発 長野県庁・長野バスターミナル行きもあります（各停留所の時刻は非公表）。',
    aLink: 'アルピコ交通 公式ページ', fares: '運賃（片道・大人、長野駅東口から）：', sep: '・', semi: '／', end: '。',
    type: { r: '予約制', s: '予約制・特定日', d: '直通・予約不要', n: '予約不要' }, typeCol: '種別', busCol: '便',
    down: '長野 → 白馬', up: '白馬 → 長野',
    jTitle: '長野 ⇄ 白馬 高速バス：JAMJAMライナー「スノーライナー」',
    jText: p => '運行期間 ' + p + '、毎日運行。運賃 ¥3,000〜（公式サイトの表示が優先）。全便予約制で、乗車当日 6:00 までに JAMJAMライナー公式サイトで予約。到着時刻は目安です。のりばはアルピコ交通と異なります：',
    jLink: 'JAMJAMライナー 公式サイト',
    sTitle: '白馬バレー スキー場シャトルバス', ski: '主なスキー場：',
    sText: '無料のスキー場シャトルバスは原則として宿泊施設 ⇄ スキー場の利用に限ります。出典：Hakuba Valley Shuttle Bus 2026-27 New Timetable（v2）、',
    hvLink: 'Hakuba Valley 公式サイト', period: '運行期間 ', free: '、無料。', every: (a, b, n) => a + '～' + b + '、約 ' + n + ' 分間隔。',
  },
  en: {
    summary: 'Text timetable (all lines, no JavaScript needed)', h2: 'Hakuba bus timetable 2026-27 (text version)',
    intro: 'Timetables, fares and booking rules for the Hakuba Valley ski shuttle buses and the Nagano Station ⇄ Hakuba express buses (Alpico Kotsu and JAMJAM Liner). Use the search above to find direct buses and transfers by stop and date. Official timetables take precedence; this is not live seat availability. Made by Travel and Bread, a local travel company in Nagano.',
    aTitle: 'Nagano ⇄ Hakuba express bus: Alpico Kotsu',
    aText: (p, e) => 'Winter timetable ' + p + ' (' + e + ' edition). Nagano Sta. East exit, stand 26 (some winter buses use stand 25). Direct buses (Nagano Sta. East exit ⇄ Hakuba Happo Bus Terminal) need no reservation, nor do the 17:10 and 18:20 buses from Nagano. All other buses need a reservation on Highway Bus.com (only accessible from inside Japan) at least 30 minutes before the bus leaves its first stop. “Specific days”: Sat, Sun and holidays 12/12–3/22, and daily 12/29–1/3. On weekdays a 6:30 bus also runs from Hakuba Happo to Nagano Prefectural Office / Nagano Bus Terminal (stop times not published).',
    aLink: 'Alpico official page', fares: 'Fares (one way, adult, from Nagano Sta. East exit): ', sep: ', ', semi: '; ', end: '.',
    type: { r: 'Reservation', s: 'Reservation · specific days', d: 'Direct · no reservation', n: 'No reservation' }, typeCol: 'Type', busCol: 'Bus',
    down: 'Nagano → Hakuba', up: 'Hakuba → Nagano',
    jTitle: 'Nagano ⇄ Hakuba express bus: JAMJAM Liner “Snow Liner”',
    jText: p => 'Runs daily ' + p + '. Fare from ¥3,000 (the official site’s price applies). Every bus needs a reservation on the JAMJAM Liner website by 6:00 on the day of travel. Arrival times are estimates. Its stops differ from Alpico’s: ',
    jLink: 'JAMJAM Liner website',
    sTitle: 'Hakuba Valley ski shuttle buses', ski: 'Main ski resorts: ',
    sText: 'The free ski-resort shuttles are in principle for trips between accommodation and ski resorts. Source: Hakuba Valley Shuttle Bus 2026-27 New Timetable (v2), ',
    hvLink: 'Hakuba Valley official website', period: 'Runs ', free: ', free.', every: (a, b, n) => a + '–' + b + ', about every ' + n + ' min.',
  },
};

function staticTimetable(l, D) {
  const w = W[l], { TT, X, J } = D, nm = o => o[l] || o.en;
  const md = d => d.slice(0, 4) + '/' + +d.slice(5, 7) + '/' + +d.slice(8, 10), rng = p => md(p[0]) + '～' + md(p[1]);
  let s = '<details id="static-info" class="static-info card">\n<summary>' + esc(w.summary) + '</summary>\n';
  s += '<h2>' + esc(w.h2) + '</h2>\n<p>' + esc(w.intro) + '</p>\n';
  // Alpico
  s += '<h3>' + esc(w.aTitle) + '</h3>\n<p>' + esc(w.aText(rng(X.period), X.edition.replace(/-/g, '/'))) + ' <a href="' + esc(X.links.official) + '">' + esc(w.aLink) + '</a></p>\n';
  s += '<p>' + esc(w.fares) + X.fares.map(f => f[0].map(k => esc(nm(X.stops[k]))).join(w.sep) + ' ¥' + f[1].toLocaleString('en')).join(w.semi) + w.end + '</p>\n';
  X.dirs.forEach(d => {
    s += '<h4>' + esc(d.id === 'down' ? w.down : w.up) + '</h4>\n<div class="ttscroll"><table><thead><tr><th>' + esc(w.typeCol) + '</th>' + d.stops.map(k => '<th>' + esc(nm(X.stops[k])) + '</th>').join('') + '</tr></thead><tbody>\n';
    d.buses.forEach(bu => { s += '<tr><td>' + esc(w.type[bu.type]) + (bu.no ? ' ' + esc(bu.no) : '') + '</td>' + bu.t.map(t => '<td>' + (t || '—') + '</td>').join('') + '</tr>\n'; });
    s += '</tbody></table></div>\n';
  });
  // JAMJAM
  s += '<h3>' + esc(w.jTitle) + '</h3>\n<p>' + esc(w.jText(rng(J.period))) +
    Object.keys(J.stops).map(k => esc(nm(J.stops[k])) + ' — ' + esc(nm(J.stops[k].place))).join(w.semi) + w.end + ' <a href="' + esc(J.dirs[0].link) + '">' + esc(w.jLink) + '</a></p>\n';
  J.dirs.forEach(d => {
    s += '<h4>' + esc(d.id === 'down' ? w.down : w.up) + '</h4>\n<div class="ttscroll"><table><thead><tr><th>' + esc(w.busCol) + '</th>' +
      d.stops.map(k => '<th>' + esc(nm(J.stops[k])) + '</th>').join('') + '</tr></thead><tbody>\n';
    d.buses.forEach(bu => { s += '<tr><td><a href="' + esc(bu.book) + '">' + esc(bu.no) + '</a></td>' + bu.t.map(t => '<td>' + t + '</td>').join('') + '</tr>\n'; });
    s += '</tbody></table></div>\n';
  });
  // shuttle buses
  const st = i => esc(nm(TT.stops[i]));
  s += '<h3>' + esc(w.sTitle) + '</h3>\n<p>' + esc(w.ski) + TT.skiOrder.map(st).join(w.sep) + w.end + ' ' + esc(w.sText) + '<a href="https://www.hakubavalley.com/">' + esc(w.hvLink) + '</a>' + w.end + '</p>\n';
  TT.routes.forEach(r => {
    s += '<h4>' + esc(r.id) + ' — ' + esc(nm(r)) + '</h4>\n<p>' + esc(w.period + rng(r.period)) + (r.cat === 'free' ? esc(w.free) : w.end) + ' ' + (r.fare ? esc(nm(r.fare)) : '') + '</p>\n';
    TT.freq.filter(f => f.l === r.id).forEach(f => { s += '<p>' + st(f.stops[0]) + ' ⇄ ' + st(f.stops[1]) + '：' + esc(w.every(f.from, f.to, f.every)) + '</p>\n'; });
    TT.groups.filter(g => g.l === r.id).forEach(g => {
      s += '<div class="ttscroll"><table><thead><tr><th>' + esc(g.s) + '</th>' + g.cols.map(c => '<th>' + esc(c.n) + '</th>').join('') + '</tr></thead><tbody>\n';
      g.rows.forEach((rw, ri) => { s += '<tr><th>' + st(rw[0]) + '</th>' + g.cols.map(c => '<td>' + (c.t[ri] || '—') + '</td>').join('') + '</tr>\n'; });
      s += '</tbody></table></div>\n';
    });
  });
  return s + '</details>';
}

function head(l, title, desc) {
  const url = URL_OF[l];
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': 'https://travelandbread.com/#org', name: 'Travel and Bread', alternateName: '長野玩家・旅行麵包', url: 'https://travelandbread.com/',
      logo: SITE + 'assets/logo.webp', address: { '@type': 'PostalAddress', addressRegion: 'Nagano', addressCountry: 'JP' } },
    { '@type': 'WebSite', '@id': SITE + '#site', url: SITE, name: '白馬巴士時刻表 Hakuba Bus Timetable', inLanguage: ['zh-Hant', 'ja', 'en'], publisher: { '@id': 'https://travelandbread.com/#org' } },
    { '@type': 'WebPage', '@id': url + '#page', url, name: title, description: desc, inLanguage: HTML_LANG[l], isPartOf: { '@id': SITE + '#site' }, mainEntity: { '@id': SITE + '#app' } },
    { '@type': 'WebApplication', '@id': SITE + '#app', name: 'Hakuba Bus Timetable & Journey Planner 白馬巴士時刻表', url: SITE, applicationCategory: 'TravelApplication', operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript for the journey search', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' }, inLanguage: ['zh-Hant', 'ja', 'en'],
      description: 'Timetables and journey search for the Hakuba Valley ski shuttle buses and the Nagano–Hakuba express buses (Alpico Kotsu, JAMJAM Liner), 2026-27 season.',
      about: [{ '@type': 'Place', name: 'Hakuba Valley', address: { '@type': 'PostalAddress', addressRegion: 'Nagano', addressCountry: 'JP' } }], publisher: { '@id': 'https://travelandbread.com/#org' } },
  ] };
  return [
    '<title>' + esc(title) + '</title>',
    '<meta name="description" content="' + esc(desc) + '">',
    '<meta name="claude:search" content="Trilingual (Chinese / Japanese / English) timetable and journey planner for Hakuba buses, 2026-27 season: Hakuba Valley ski shuttle buses and the Nagano–Hakuba express buses of Alpico Kotsu and JAMJAM Liner. Pick stops and a date to see direct buses, transfers, fares, actual stops with maps and booking links.">',
    '<link rel="canonical" href="' + url + '">',
    ...LANGS.map(x => '<link rel="alternate" hreflang="' + HTML_LANG[x] + '" href="' + URL_OF[x] + '">'),
    '<link rel="alternate" hreflang="x-default" href="' + SITE + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Travel and Bread">',
    '<meta property="og:locale" content="' + OG_LOCALE[l] + '">',
    '<meta property="og:title" content="' + esc(title) + '">',
    '<meta property="og:description" content="' + esc(desc) + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:image" content="' + SITE + 'assets/logo.webp">',
    '<script>window.HV_PAGE_LANG = "' + l + '";</script>',
    '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>',
  ].join('\n');
}

const between = (html, a, b, inner) => {
  const i = html.indexOf(a), j = html.indexOf(b);
  if (i < 0 || j < i) throw new Error('marker missing: ' + a);
  return html.slice(0, i + a.length) + '\n' + inner + '\n' + html.slice(j);
};

(async () => {
  let tpl = fs.readFileSync(file, 'utf8');
  // first run: put markers around the head tags this script owns
  if (tpl.indexOf('<!-- HEAD:BEGIN -->') < 0) {
    const i = tpl.indexOf('<title>'), k = tpl.indexOf('</script>', tpl.indexOf('application/ld+json')) + '</script>'.length;
    tpl = tpl.slice(0, i) + '<!-- HEAD:BEGIN -->\n<!-- HEAD:END -->' + tpl.slice(k);
  }
  if (tpl.indexOf('<!-- STATIC:BEGIN -->') < 0) tpl = tpl.replace('</main>', '<!-- STATIC:BEGIN -->\n<!-- STATIC:END -->\n</main>');

  const b = await chromium.launch(), p = await b.newPage();
  const out = {};
  let D = null;
  for (const l of LANGS) {
    await p.goto('file://' + file + '?lang=' + l + '&tab=plan');
    const got = await p.evaluate(() => {
      const o = {}; document.querySelectorAll('[data-i18n]').forEach(e => { o[e.getAttribute('data-i18n')] = e.textContent; });
      return { texts: o, title: document.title, desc: document.querySelector('meta[name=description]').getAttribute('content') };
    });
    if (!D) D = await p.evaluate(() => ({ TT: window.TT, X: window.EXPRESS, J: JSON.parse(JSON.stringify(window.JAMJAM)) }));
    out[l] = got;
  }
  await b.close();

  for (const l of LANGS) {
    const { texts, title, desc } = out[l];
    let html = tpl.replace(/<html lang="[^"]*">/, '<html lang="' + HTML_LANG[l] + '">');
    html = between(html, '<!-- HEAD:BEGIN -->', '<!-- HEAD:END -->', head(l, title, desc));
    html = html.replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, inner, close) =>
      texts[key] != null ? open + esc(texts[key]) + close : m);
    html = between(html, '<!-- STATIC:BEGIN -->', '<!-- STATIC:END -->', staticTimetable(l, D));
    if (l === 'zh') { fs.writeFileSync(file, html); continue; }
    html = html.replace(/((?:href|src)=")assets\//g, '$1../assets/');
    fs.mkdirSync(path.join(root, l), { recursive: true });
    fs.writeFileSync(path.join(root, l, 'index.html'), html);
  }
  console.log('prerendered', LANGS.map(l => l + ': ' + out[l].title).join(' | '));
})();
