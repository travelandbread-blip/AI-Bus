// Feature + boundary-date tests for the site (run: node tests/features.test.js).
// Uses the preinstalled Playwright Chromium; opens index.html from disk.
const { chromium, devices } = require('playwright');
const path = require('path');
const root = 'file://' + path.resolve(__dirname, '..') + '/index.html';
global.window = {};
require('../assets/data.js'); require('../assets/express.js'); require('../assets/jamjam.js');
const TT = window.TT, X = window.EXPRESS, JJ = window.JAMJAM;
const fails = [], passes = [];
const ok = (cond, name, detail) => (cond ? passes : fails).push(name + (cond ? '' : ' — ' + (detail || '')));
const day = (d, n) => { const x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };

(async () => {
  const b = await chromium.launch();
  const errs = [];
  const open = async (q, opts = {}) => {
    const ctx = await b.newContext(opts.device ? devices[opts.device] : {});
    const p = await ctx.newPage();
    if (opts.now) await p.clock.setFixedTime(new Date(opts.now));
    p.on('pageerror', e => errs.push(q + ': ' + e.message));
    await p.goto(root + '?' + q);
    return p;
  };
  const exState = p => p.evaluate(() => ({ from: document.querySelector('#exFrom').value, to: document.querySelector('#exTo').value,
    rows: document.querySelectorAll('.exq .exres').length, all: document.querySelector('#exAllDay').checked,
    text: document.querySelector('.exq').innerText, url: location.search }));

  // 1. future date -> whole day
  let p = await open('lang=zh&tab=express&exdir=down&exfrom=nagano&exto=happo&extime=20:00', { now: '2027-01-16T10:00:00+09:00' });
  ok(!(await exState(p)).all, 'today keeps the time filter');
  await p.fill('#exDate', '2027-01-20'); await p.dispatchEvent('#exDate', 'change');
  ok((await exState(p)).all, 'choosing a future date shows the whole day');
  await p.context().close();

  // 2. direction switch keeps the stops, swapped, where the other direction allows them
  for (const [from, to, wantF, wantT] of [['nagano', 'tsugaike', 'tsugaike', 'nagano'], ['nagano', 'jj:h47', 'jj:h47', 'nagano'], ['metro', 'happo', 'happo', 'nagano'], ['nagano', 'iwatake', 'iwatake', 'nagano']]) {
    p = await open(`lang=zh&tab=express&exdir=down&exfrom=${from}&exto=${to}&exdate=2027-01-16&exall=1`);
    await p.click('[data-exdir=up]');
    const s = await exState(p);
    ok(s.from === wantF && s.to === wantT, `direction switch ${from}->${to} becomes ${wantF}->${wantT}`, s.from + '->' + s.to);
    await p.context().close();
  }

  // 3. popular routes
  p = await open('lang=zh&tab=express&exdate=2027-01-16&exall=1');
  const pops = await p.$$eval('[data-expop]', bs => bs.map(x => x.getAttribute('data-expop')));
  ok(pops.length === 6, 'six popular routes', pops.length);
  for (const r of pops) {
    await p.click(`[data-expop="${r}"]`);
    const s = await exState(p), [d, f, t] = r.split('|');
    ok(s.from === f && s.to === t && s.rows > 0 && s.url.includes('exdir=' + d), 'popular route ' + r + ' shows buses', JSON.stringify([s.from, s.to, s.rows]));
  }
  await p.context().close();

  // 4. JAMJAM same-day booking deadline (bus still listed)
  for (const [now, want] of [['2027-01-16T05:30:00+09:00', '6:00 前完成預約'], ['2027-01-16T07:00:00+09:00', '6:00 截止']]) {
    p = await open('lang=zh&tab=express&exdir=down&exfrom=nagano&exto=tsugaike&exdate=2027-01-16&exall=1', { now });
    const w = await p.$$eval('.exres.jj .exwarn', ws => ws.map(x => x.textContent));
    const jjRows = await p.$$eval('.exres.jj', r => r.length);
    ok(jjRows === 4 && w.length === 4 && w.every(x => x.includes(want)), 'JAMJAM deadline note at ' + now.slice(11, 16), JSON.stringify([jjRows, w[0]]));
    await p.context().close();
  }
  p = await open('lang=zh&tab=express&exdir=down&exfrom=nagano&exto=tsugaike&exdate=2027-01-20&exall=1', { now: '2027-01-16T07:00:00+09:00' });
  ok((await p.$$('.exwarn')).length === 0, 'no deadline note for another day');
  await p.context().close();

  // 5. empty states, each with a way forward
  const cases = [
    ['exdir=down&exfrom=nagano&exto=norikura&exdate=2027-01-16&exall=1&exf=j', 'JAMJAM Liner 不行駛這兩站之間', '[data-exop=all]'],
    ['exdir=down&exfrom=nagano&exto=happo&exdate=2027-01-16&extime=23:00', '23:00 之後沒有班次', '[data-exgodate="2027-01-17"]'],
    ['exdir=down&exfrom=nagano&exto=happo&exdate=2027-03-27&exall=1', '不在冬季時刻表期間', null],
    ['exdir=down&exfrom=nagano&exto=happo&exdate=2026-12-10&exall=1', '不在冬季時刻表期間', '[data-exgodate="2026-12-12"]'],
    ['exdir=down&exfrom=nagano&exto=jj:h47&exdate=2026-12-18&exall=1', 'JAMJAM Liner 這一天不行駛', '[data-exgodate="2026-12-19"]'],
    ['exdir=down&exfrom=nagano&exto=happo&exdate=2027-01-16&exall=1&exf=j&exsort=fare', null, null],
  ];
  for (const [q, msg, btn] of cases) {
    p = await open('lang=zh&tab=express&' + q, { now: '2027-01-16T10:00:00+09:00' });
    const s = await exState(p);
    if (msg) {
      ok(s.text.includes(msg) && s.rows === 0, 'empty state: ' + msg, s.text.slice(0, 120));
      if (btn) { await p.click('.exq ' + btn); const s2 = await exState(p); ok(s2.rows > 0, 'empty state button leads to buses: ' + btn, s2.text.slice(0, 80)); }
    } else ok(s.rows === 4 && s.text.includes('最低價 ¥3,000'), 'fare sort note with JAMJAM rows', s.text.slice(0, 120));
    await p.context().close();
  }
  // past date note
  p = await open('lang=zh&tab=express&exdir=down&exfrom=nagano&exto=happo&exdate=2027-01-10&exall=1', { now: '2027-01-16T10:00:00+09:00' });
  ok((await exState(p)).text.includes('已經過去的日期'), 'past date note');
  await p.context().close();

  // 6. 24-hour HH:MM everywhere in express results
  p = await open('lang=en&tab=express&exdir=down&exfrom=nagano&exto=tsugaike&exdate=2027-01-16&exall=1');
  const times = await p.$$eval('.exq .exres .exrt .t', ts => ts.map(x => x.textContent));
  ok(times.length && times.every(x => /^\d{2}:\d{2}$/.test(x)), 'times shown as HH:MM', times.slice(0, 4).join(' '));
  await p.context().close();

  // 7. language switch keeps the query (both tabs)
  p = await open('lang=zh&tab=express&exdir=up&exfrom=tsugaike&exto=nagano&exdate=2027-02-06&extime=09:00&exf=rsv&exsort=arr');
  const before = await exState(p);
  await p.click('.lang button[data-lang=ja]');
  const after = await exState(p);
  ok(before.from === after.from && before.to === after.to && before.rows === after.rows && after.url.includes('exf=rsv') && after.url.includes('exsort=arr') && after.url.includes('extime=09') && after.url.includes('lang=ja'), 'language switch keeps express query', after.url);
  await p.click('.tabs button[data-tab=plan]');
  await p.selectOption('#from', '5'); await p.selectOption('#to', '30');
  const r1 = await p.$$eval('#results .itin', x => x.length);
  await p.click('.lang button[data-lang=en]');
  const v = await p.evaluate(() => [document.querySelector('#from').value, document.querySelector('#to').value, document.querySelectorAll('#results .itin').length]);
  ok(v[0] === '5' && v[1] === '30' && v[2] === r1, 'language switch keeps journey query', JSON.stringify([v, r1]));
  await p.context().close();

  // 8. share link round trip (every express condition)
  p = await open('lang=en&tab=express&exdir=up&exfrom=iwatake&exto=nagano&exdate=2027-02-06&extime=12:00&exf=a&exsort=dur');
  const u = await p.evaluate(() => location.search); const s1 = await exState(p);
  const p2 = await open(u.slice(1)); const s2 = await exState(p2);
  ok(s1.text === s2.text && s1.rows === s2.rows, 'share link reproduces the same result', u);
  await p.context().close(); await p2.context().close();

  // 9. stop search (Chinese / Japanese / English, partial)
  p = await open('lang=zh&tab=plan');
  for (const [q, want] of [['echo', 'Echoland'], ['エコー', 'Echoland'], ['八方', '八方'], ['tsuga', '栂池'], ['白馬駅', '白馬'], ['zzzz', null]]) {
    await p.fill('#stopQ', q);
    const hits = await p.$$eval('#stopHits button', bs => bs.map(x => x.textContent));
    ok(want ? hits.length > 0 && hits.some(h => h.includes(want)) : hits.length === 0, 'stop search "' + q + '"', hits.slice(0, 3).join(' / '));
  }
  await p.fill('#stopQ', 'cortina'); await p.click('#stopHits button');
  const fromV = await p.$eval('#from', e => e.options[e.selectedIndex].text);
  ok(/Cortina/i.test(fromV) && (await p.$eval('#stopQ', e => e.value)) === '', 'search hit sets the boarding stop', fromV);
  await p.context().close();

  // 10. boundary dates: every shuttle line, Alpico and JAMJAM (day before start, start, end, day after)
  const runs = (tr, d) => { // same rule as the site
    const r = TT.routes.filter(x => x.id === tr.l)[0];
    if (d < r.period[0] || d > r.period[1]) return false;
    if (!tr.d) return true;
    return tr.d.split('').some(c => (TT.v2days[c] || []).some(g => d >= g[0] && d <= g[1]));
  };
  for (const r of TT.routes) {
    const trips = TT.trips.filter(t => t.l === r.id);
    if (!trips.length) continue; // HAS: frequency service only
    const [s, e] = r.period;
    ok(!trips.some(t => runs(t, day(s, -1))) && trips.some(t => runs(t, s)) && trips.some(t => runs(t, e)) && !trips.some(t => runs(t, day(e, 1))), `line ${r.id} runs ${s}…${e} only`);
  }
  for (const [d, a, j] of [['2026-12-11', 0, 0], ['2026-12-12', 1, 0], ['2026-12-18', 1, 0], ['2026-12-19', 1, 1], ['2027-03-14', 1, 1], ['2027-03-15', 1, 0], ['2027-03-26', 1, 0], ['2027-03-27', 0, 0]]) {
    p = await open(`lang=zh&tab=express&exdir=down&exfrom=nagano&exto=happo&exdate=${d}&exall=1`);
    const ops = await p.$$eval('.exq .exres', rs => rs.map(r => r.dataset.op));
    ok(!!ops.includes('a') === !!a && !!ops.includes('j') === !!j, `express on ${d}: Alpico ${a ? 'yes' : 'no'}, JAMJAM ${j ? 'yes' : 'no'}`, ops.join(''));
    await p.context().close();
  }
  // weekday / weekend / holiday: the "specific days" 6:30 bus from Happo (no. 24852)
  for (const [d, want] of [['2027-01-11', 1], ['2027-01-12', 0], ['2027-01-16', 1], ['2027-01-17', 1], ['2026-12-30', 1], ['2026-12-28', 0], ['2027-03-22', 1], ['2027-03-23', 0], ['2026-12-12', 1], ['2026-12-11', 0]]) {
    p = await open(`lang=zh&tab=express&exdir=up&exfrom=happo&exto=nagano&exdate=${d}&exall=1`);
    const nos = await p.$$eval('.exq .exres', rs => rs.map(r => r.dataset.no));
    ok(nos.includes('24852') === !!want, `specific-day bus on ${d}: ${want ? 'runs' : 'does not run'}`);
    await p.context().close();
  }

  // 11. phones: new controls fit the screen
  for (const dev of ['iPhone SE', 'iPhone 13', 'Pixel 7']) for (const l of ['zh', 'ja', 'en']) for (const tab of ['plan', 'express']) {
    p = await open(`lang=${l}&tab=${tab}&exdate=2027-01-16&exall=1`, { device: dev });
    if (tab === 'plan') await p.fill('#stopQ', 'hakuba');
    const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    ok(!over, `${dev} ${l} ${tab}: no sideways overflow`);
    await p.context().close();
  }

  await b.close();
  console.log('PASS', passes.length); passes.forEach(x => console.log('  ✓', x));
  console.log('FAIL', fails.length); fails.forEach(x => console.log('  ✗', x));
  console.log('page errors', errs.length, errs.slice(0, 5));
  process.exit(fails.length || errs.length ? 1 : 0);
})();
