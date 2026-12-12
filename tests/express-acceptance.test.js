// Acceptance test for the express search: user-specified dates and stops, 3 languages, against an independent oracle.
const { chromium } = require('playwright');
const fs = require('fs');
const root = require('path').resolve(__dirname, '..') + '/';
global.window = {}; eval(fs.readFileSync(root + 'assets/express.js', 'utf8')); eval(fs.readFileSync(root + 'assets/jamjam.js', 'utf8'));
const X = window.EXPRESS, J = window.JAMJAM;
const DATES = ['2026-12-18', '2026-12-19', '2026-12-25', '2027-03-14', '2027-03-15', '2027-03-26', '2027-03-27'];
const HOL = ['2027-01-01', '2027-01-11', '2027-02-11', '2027-02-23', '2027-03-21', '2027-03-22'];
const special = d => (d >= '2026-12-29' && d <= '2027-01-03') || (d >= '2026-12-12' && d <= '2027-03-22' && ([0, 6].includes(new Date(d + 'T00:00Z').getUTCDay()) || HOL.includes(d)));
const JJK = { nagano: 'nagano', happo: 'happo', iwatake: 'gondola', tsugaike: 'tsugaikeA', 'jj:h47': 'h47' };
const PAGE = { nagano: 'nagano_sta', happo: 'hakuba_happo_bt', iwatake: 'hakuba_iwatake', tsugaike: 'tsugaike_kogen', norikura: 'hakuba_norikura', cortina: 'hakuba_cortina' };
const FARE = { happo: 3500, iwatake: 3500, tsugaike: 3800, norikura: 3800, cortina: 3800 };
const HAKUBA = ['happo', 'jj:h47', 'iwatake', 'tsugaike', 'norikura', 'cortina'];
const PAIRS = []; HAKUBA.forEach(k => { PAIRS.push(['down', 'nagano', k]); PAIRS.push(['up', k, 'nagano']); });
function oracle(dir, from, to, date) {
  const out = [];
  const D = X.dirs.find(d => d.id === dir), fi = D.stops.indexOf(from), ti = D.stops.indexOf(to);
  if (fi >= 0 && ti > fi && D.flags[fi] !== 2 && D.flags[ti] !== 1 && date >= X.period[0] && date <= X.period[1])
    D.buses.forEach(b => { if (b.t[fi] && b.t[ti] && (b.type !== 's' || special(date))) out.push({ op: 'a', no: b.no || '', dep: b.t[fi], arr: b.t[ti], type: b.type }); });
  const JD = J.dirs.find(d => d.id === dir), a = JD.stops.indexOf(JJK[from]), z = JD.stops.indexOf(JJK[to]);
  if (a >= 0 && z > a && JD.flags[a] !== 2 && JD.flags[z] !== 1 && date >= '2026-12-19' && date <= '2027-03-14')
    JD.buses.forEach(b => out.push({ op: 'j', no: b.no, dep: b.t[a], arr: b.t[z], book: b.book }));
  return out;
}
const m = t => +t.split(':')[0] * 60 + +t.split(':')[1];
(async () => {
  const br = await chromium.launch(); const errs = [], bad = []; let checks = 0, rowsChecked = 0;
  for (const lang of ['zh', 'ja', 'en']) {
    const p = await br.newPage({ viewport: { width: 390, height: 844 } });
    p.on('pageerror', e => errs.push(lang + ' ' + e.message));
    for (const [dir, from, to] of PAIRS) for (const date of DATES) {
      const q = `lang=${lang}&tab=express&exdir=${dir}&exfrom=${encodeURIComponent(from)}&exto=${encodeURIComponent(to)}&exdate=${date}&exall=1`;
      await p.goto('file://' + root + 'index.html?' + q);
      await p.$$eval('.exmorebtn', bs => bs.forEach(b => b.click()));
      const sel = await p.evaluate(() => [document.querySelector('#exFrom').value, document.querySelector('#exTo').value]);
      if (sel[0] !== from || sel[1] !== to) { bad.push(`${lang} ${from}->${to}: selects show ${sel}`); continue; }
      const rows = await p.$$eval('.exres', rs => rs.map(r => ({ op: r.dataset.op, no: r.dataset.no, dep: r.querySelectorAll('.exrt .t')[0].textContent.replace(/^0(\d:)/, '$1'), arr: r.querySelectorAll('.exrt .t')[1].textContent.replace(/^0(\d:)/, '$1'),
        apx: !!r.querySelector('.apx'), fare: r.querySelector('.exfare1').textContent, stops: [...r.querySelectorAll('.exstop')].map(s => ({ text: s.textContent, href: (s.querySelector('a') || {}).href })),
        book: (r.querySelector('.exbook') || {}).href || null })));
      const exp = oracle(dir, from, to, date); checks++;
      const key = x => x.op + x.no + x.dep + x.arr;
      const got = rows.map(key).sort().join('|'), want = exp.map(key).sort().join('|');
      if (got !== want) { bad.push(`${lang} ${date} ${from}->${to}: got ${rows.length} want ${exp.length}`); continue; }
      for (const r of rows) {
        rowsChecked++;
        const e = exp.find(x => key(x) === key(r));
        const tag = `${lang} ${date} ${from}->${to} ${r.op}${r.no} ${r.dep}`;
        if (r.op === 'j') {
          if (!r.apx) bad.push(tag + ' no approx label');
          if (!/3,000/.test(r.fare)) bad.push(tag + ' fare ' + r.fare);
          if (r.book !== e.book) bad.push(tag + ' book ' + r.book);
          const jb = J.stops[JJK[from]], ja = J.stops[JJK[to]];
          if (!r.stops[0].text.includes(jb.place[lang].slice(0, 8)) || r.stops[0].href !== J.mapUrl(jb.map, false)) bad.push(tag + ' board stop ' + r.stops[0].href);
          if (!r.stops[1].text.includes(ja.place[lang].slice(0, 8)) || r.stops[1].href !== J.mapUrl(ja.map, true)) bad.push(tag + ' alight stop ' + r.stops[1].href);
        } else {
          const hk = from === 'nagano' ? to : from;
          if (!r.fare.includes(FARE[hk].toLocaleString('en'))) bad.push(tag + ' fare ' + r.fare + ' want ' + FARE[hk]);
          [[from, 0], [to, 1]].forEach(([k, i]) => {
            if (!r.stops[i].text.includes(X.stops[k][lang]) || !r.stops[i].href.endsWith('/station/' + PAGE[k] + '/')) bad.push(tag + ' stop ' + k + ' ' + r.stops[i].href);
          });
          const free = e.type === 'd' || e.type === 'n';
          if (free ? r.book : r.book !== X.links.reserve) bad.push(tag + ' book ' + r.book);
          if (r.apx) bad.push(tag + ' alpico marked approx');
        }
      }
      if (!rows.length) {
        const msg = await p.$eval('.exq', e => e.textContent);
        if (!msg.length) bad.push(`${lang} ${date} ${from}->${to}: empty without message`);
      }
    }
    // share link reproduces the query (time, filter, sort included)
    const q = `lang=${lang}&tab=express&exdir=down&exfrom=nagano&exto=tsugaike&exdate=2027-01-16&extime=12:00&exf=rsv&exsort=arr`;
    await p.goto('file://' + root + 'index.html?' + q);
    const s1 = await p.evaluate(() => location.search);
    for (const k of ['exdir=down', 'exfrom=nagano', 'exto=tsugaike', 'exdate=2027-01-16', 'extime=12%3A00', 'exf=rsv', 'exsort=arr']) if (!s1.includes(k)) bad.push(lang + ' url missing ' + k);
    const deps = await p.$$eval('.exres', rs => rs.map(r => [r.dataset.op, r.querySelectorAll('.exrt .t')[0].textContent.replace(/^0(\d:)/, '$1'), r.querySelectorAll('.exrt .t')[1].textContent.replace(/^0(\d:)/, '$1'), r.className]));
    if (deps.some(d => m(d[1]) < 720)) bad.push(lang + ' time filter let earlier bus through');
    if (deps.some(d => /free/.test(d[3]))) bad.push(lang + ' rsv filter shows free bus');
    for (let i = 1; i < deps.length; i++) if (m(deps[i][2]) < m(deps[i - 1][2])) bad.push(lang + ' arr sort wrong');
    // filters and sorts on one busy pair
    for (const f of ['all', 'free', 'rsv', 'a', 'j']) for (const so of ['dep', 'arr', 'dur', 'fare']) {
      await p.goto('file://' + root + `index.html?lang=${lang}&tab=express&exdir=down&exfrom=nagano&exto=happo&exdate=2027-01-16&exall=1&exf=${f}&exsort=${so}`);
      await p.$$eval('.exmorebtn', bs => bs.forEach(b => b.click()));
      const R = await p.$$eval('.exres', rs => rs.map(r => ({ op: r.dataset.op, free: r.classList.contains('free'), dep: r.querySelectorAll('.exrt .t')[0].textContent.replace(/^0(\d:)/, '$1'), arr: r.querySelectorAll('.exrt .t')[1].textContent.replace(/^0(\d:)/, '$1'), fare: r.querySelector('.exfare1').textContent })));
      const exp = oracle('down', 'nagano', 'happo', '2027-01-16').filter(x => f === 'all' || (f === 'free' ? (x.type === 'd' || x.type === 'n') : f === 'rsv' ? !(x.type === 'd' || x.type === 'n') : x.op === f));
      if (R.length !== exp.length) bad.push(`${lang} filter ${f}: ${R.length} vs ${exp.length}`);
      const kf = { dep: r => m(r.dep), arr: r => m(r.arr), dur: r => m(r.arr) - m(r.dep), fare: r => r.op === 'j' ? 3000 : 3500 }[so];
      for (let i = 1; i < R.length; i++) if (kf(R[i]) < kf(R[i - 1])) bad.push(`${lang} sort ${so} filter ${f} out of order at ${i}`);
    }
    // Now button and copy link
    await p.goto('file://' + root + `index.html?lang=${lang}&tab=express&exdate=2027-01-16&exall=1`);
    await p.click('#exNow');
    const st = await p.evaluate(() => [document.querySelector('#exAllDay').checked, document.querySelector('#exDate').value, location.search]);
    if (st[0] || !/extime=/.test(st[2])) bad.push(lang + ' Now did not switch to time mode ' + st);
    const over = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
    if (over) bad.push(lang + ' horizontal overflow on mobile');
    await p.close();
  }
  console.log('pair-date checks', checks, 'rows checked', rowsChecked);
  console.log('problems', bad.length, bad.slice(0, 25)); console.log('ERR', errs); await br.close();
})();
