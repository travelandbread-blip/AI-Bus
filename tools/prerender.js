// Prerender: write search-engine / no-JavaScript text into index.html.
//
//   node tools/prerender.js
//
// 1. Fills every empty [data-i18n] element in index.html with its Chinese text, so the title, header and the
//    Travel and Bread footer are readable without JavaScript (the app overwrites them when it runs).
// 2. Writes a plain-HTML text timetable (all Hakuba Valley shuttle buses, Alpico and JAMJAM Liner express buses)
//    between <!-- STATIC:BEGIN --> and <!-- STATIC:END -->. The app hides this block when JavaScript runs.
//
// Uses the preinstalled Playwright Chromium only to read the app's own texts. Run it after changing any data or
// texts, then run tools/stamp.py and tools/bundle.py.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..'), file = path.join(root, 'index.html');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

(async () => {
  let html = fs.readFileSync(file, 'utf8');
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + file + '?lang=zh&tab=plan');
  const texts = await p.$$eval('[data-i18n]', els => {
    const o = {}; els.forEach(e => { o[e.getAttribute('data-i18n')] = e.textContent; }); return o;
  });
  const D = await p.evaluate(() => ({ TT: window.TT, X: window.EXPRESS, J: JSON.parse(JSON.stringify(window.JAMJAM)) }));
  await b.close();

  // 1. static texts for [data-i18n] elements (replace whatever is there, so re-running is safe)
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, inner, close) =>
    texts[key] != null ? open + esc(texts[key]) + close : m);

  // 2. text timetable
  const { TT, X, J } = D, md = d => d.slice(0, 4) + '/' + +d.slice(5, 7) + '/' + +d.slice(8, 10);
  const st = i => esc(TT.stops[i].zh) + ' <span lang="en">' + esc(TT.stops[i].en) + '</span>';
  let s = '<section id="static-info" class="static-info" aria-label="Text timetable">\n';
  s += '<h2>白馬巴士時刻表 2026-27（文字版）<span lang="en"> Hakuba bus timetable 2026-27 (text version)</span></h2>\n';
  s += '<p>本頁整理白馬谷滑雪接駁巴士，以及長野站 ⇄ 白馬的高速巴士（Alpico 交通、JAMJAM Liner）的時刻、票價與預約方式。開啟 JavaScript 後可依上下車地點、日期查詢直達與轉乘班次。' +
    '時刻以官方公告為準；這裡是時刻表，不是即時空位資訊。由長野的在地旅遊公司 Travel and Bread 製作：<a href="https://travelandbread.com/">travelandbread.com</a>。</p>\n';
  s += '<p lang="en">Timetables, fares and booking rules for the Hakuba Valley ski shuttle buses and the Nagano Station ⇄ Hakuba express buses (Alpico Kotsu and JAMJAM Liner). ' +
    'With JavaScript on, search direct buses and transfers by stop and date. Times follow the official timetables; this is not live seat availability. Made by Travel and Bread, a local travel company in Nagano.</p>\n';
  s += '<p lang="ja">白馬バレーのスキー場シャトルバスと、長野駅 ⇄ 白馬の高速バス（アルピコ交通・JAMJAMライナー）の時刻・運賃・予約方法をまとめています。</p>\n';

  // express: Alpico
  const exName = k => esc(X.stops[k].zh) + ' <span lang="en">' + esc(X.stops[k].en) + '</span>';
  const TYPE = { r: '需預約', s: '需預約・特定日', d: '直達・免預約', n: '免預約' };
  s += '<h3>長野 ⇄ 白馬 高速巴士：Alpico 交通 特急巴士<span lang="en"> Nagano ⇄ Hakuba express bus: Alpico Kotsu</span></h3>\n';
  s += '<p>冬季時刻表 ' + md(X.period[0]) + '～' + md(X.period[1]) + '（' + esc(X.edition.replace(/-/g, '/')) + ' 版）。長野站東口 26 號乘車處（冬季部分班次在 25 號）。' +
    '直達車（長野站東口 ⇄ 白馬八方巴士總站）免預約；去程長野站 17:10、18:20 發車的班次免預約；其他班次都需預約，最晚在始發站發車 30 分鐘前，' +
    '在 Highway Bus.com 預約（只能在日本境內連線）。「特定日」：12/12～3/22 的週六、週日、國定假日，以及 12/29～1/3 每天。平日另有八方 6:30 發、開往長野縣廳・長野巴士總站的班次（官方未公布各站時刻）。' +
    '<a href="' + esc(X.links.official) + '">Alpico 官方頁面</a></p>\n';
  s += '<p>票價（單程・大人，從長野站東口）：' + X.fares.map(f => f[0].map(k => esc(X.stops[k].zh)).join('、') + ' ¥' + f[1].toLocaleString('en')).join('；') + '。</p>\n';
  X.dirs.forEach(d => {
    s += '<h4>' + (d.id === 'down' ? '去程 長野 → 白馬 <span lang="en">Nagano → Hakuba</span>' : '回程 白馬 → 長野 <span lang="en">Hakuba → Nagano</span>') + '</h4>\n';
    s += '<table><thead><tr><th>類型 Type</th>' + d.stops.map(k => '<th>' + exName(k) + '</th>').join('') + '</tr></thead><tbody>\n';
    d.buses.forEach(bu => { s += '<tr><td>' + TYPE[bu.type] + (bu.no ? ' ' + esc(bu.no) : '') + '</td>' + bu.t.map(t => '<td>' + (t || '—') + '</td>').join('') + '</tr>\n'; });
    s += '</tbody></table>\n';
  });

  // express: JAMJAM
  s += '<h3>長野 ⇄ 白馬 高速巴士：JAMJAM Liner「Snow Liner」<span lang="en"> Nagano ⇄ Hakuba express bus: JAMJAM Liner</span></h3>\n';
  s += '<p>運行期間 ' + md(J.period[0]) + '～' + md(J.period[1]) + '，每天行駛。票價 ¥3,000 起（以官方為準）。全部班次需預約，最晚在乘車當天 6:00 前，在 JAMJAM Liner 官網預約。' +
    '抵達時間為預估。站牌和 Alpico 不同：' + Object.keys(J.stops).map(k => esc(J.stops[k].zh) + '：' + esc(J.stops[k].place.zh)).join('；') + '。' +
    '<a href="' + esc(J.dirs[0].link) + '">JAMJAM Liner 官網</a></p>\n';
  J.dirs.forEach(d => {
    s += '<h4>' + (d.id === 'down' ? '去程 長野 → 白馬' : '回程 白馬 → 長野') + '</h4>\n<table><thead><tr><th>班次 Bus</th>' +
      d.stops.map(k => '<th>' + esc(J.stops[k].zh) + ' <span lang="en">' + esc(J.stops[k].en) + '</span></th>').join('') + '</tr></thead><tbody>\n';
    d.buses.forEach(bu => { s += '<tr><td><a href="' + esc(bu.book) + '">' + esc(bu.no) + '</a></td>' + bu.t.map(t => '<td>' + t + '</td>').join('') + '</tr>\n'; });
    s += '</tbody></table>\n';
  });

  // shuttle buses
  s += '<h3>白馬谷滑雪接駁巴士<span lang="en"> Hakuba Valley ski shuttle buses</span></h3>\n';
  s += '<p>主要滑雪場：' + TT.skiOrder.map(i => esc(TT.stops[i].zh)).join('、') + '。免費滑雪場接駁巴士原則上只限住宿設施 ⇄ 滑雪場使用。資料來源：Hakuba Valley Shuttle Bus 2026-27 New Timetable（v2）、<a href="https://www.hakubavalley.com/">Hakuba Valley 官方網站</a>。</p>\n';
  TT.routes.forEach(r => {
    s += '<h4>' + esc(r.id) + '：' + esc(r.zh) + ' <span lang="en">' + esc(r.en) + '</span></h4>\n';
    s += '<p>運行期間 ' + md(r.period[0]) + '～' + md(r.period[1]) + (r.cat === 'free' ? '，免費。' : '。') +
      (r.fare && r.fare.zh ? esc(r.fare.zh) : '') + '</p>\n';
    TT.freq.filter(f => f.l === r.id).forEach(f => { s += '<p>' + st(f.stops[0]) + ' ⇄ ' + st(f.stops[1]) + '：' + f.from + '～' + f.to + '，約每 ' + f.every + ' 分鐘一班。</p>\n'; });
    TT.groups.filter(g => g.l === r.id).forEach(g => {
      s += '<table><thead><tr><th>' + esc(g.s) + '</th>' + g.cols.map(c => '<th>' + esc(c.n) + '</th>').join('') + '</tr></thead><tbody>\n';
      g.rows.forEach((rw, ri) => { s += '<tr><th>' + st(rw[0]) + '</th>' + g.cols.map(c => '<td>' + (c.t[ri] || '—') + '</td>').join('') + '</tr>\n'; });
      s += '</tbody></table>\n';
    });
  });
  s += '</section>';

  const A = '<!-- STATIC:BEGIN -->', B = '<!-- STATIC:END -->';
  if (html.indexOf(A) < 0) html = html.replace('</main>', A + '\n' + B + '\n</main>');
  html = html.slice(0, html.indexOf(A) + A.length) + '\n' + s + '\n' + html.slice(html.indexOf(B));
  fs.writeFileSync(file, html);
  console.log('prerendered: ' + Object.keys(texts).length + ' texts, static section ' + s.length + ' chars');
})();
