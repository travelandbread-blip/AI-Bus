const ROOT = require('url').pathToFileURL(require('path').resolve(__dirname, '..')).href + '/';
// Independent check of journey results: every listed bus must really run that day,
// stop at both stops in order, allow boarding/alighting, and match the timetable times.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(ROOT + 'index.html?lang=zh');
  const res = await p.evaluate(async () => {
    const R = {}; TT.routes.forEach(r => R[r.id] = r); const SUB = {}; TT.routes.forEach(r => r.subs.forEach(s => SUB[s.id] = s));
    const inR = (d, a, b) => d >= a && d <= b;
    const runs = (tr, date) => { const pr = (SUB[tr.s] && SUB[tr.s].period) || R[tr.l].period; if (!inR(date, pr[0], pr[1])) return false;
      if (!tr.d) return true; return tr.d.split('').some(c => (TT.v2days[c] || []).some(g => inR(date, g[0], g[1]))); };
    const arrT = e => e[3] || e[1];
    const name = i => TT.stops[i].zh || TT.stops[i].en;
    const dates = ['2026-12-14', '2026-12-20', '2027-01-20', '2027-02-27', '2027-03-15', '2027-03-23', '2027-03-28'];
    const stopsAll = TT.stops.map((_, i) => i);
    // sample pairs: hubs x ski, ski x hubs, plus 120 pseudo-random pairs
    let pairs = []; TT.hubOrder.forEach(h => TT.skiOrder.forEach(s => { pairs.push([h, s]); pairs.push([s, h]); }));
    let seed = 7; const rnd = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % n;
    for (let k = 0; k < 120; k++) { const a = rnd(stopsAll.length), c = rnd(stopsAll.length); if (a !== c) pairs.push([a, c]); }
    const sel = (id, v) => { const el = document.getElementById(id); el.value = String(v); el.dispatchEvent(new Event('change', { bubbles: true })); };
    document.getElementById('allday').checked = true;
    const out = { checked: 0, direct: 0, xfer: 0, bad: [], missing: 0 };
    for (const date of dates) {
      const dEl = document.getElementById('date'); dEl.value = date; dEl.dispatchEvent(new Event('change', { bubbles: true }));
      for (const [f, t] of pairs) {
        sel('from', f); sel('to', t);
        document.querySelectorAll('.morebtn').forEach(x => x.click());
        const itins = [...document.querySelectorAll('#results .itin')].filter(x => x.querySelectorAll('.leg .bus').length);
        // oracle direct list
        const oracle = [];
        TT.trips.forEach(tr => { if (!runs(tr, date)) return;
          tr.st.forEach((a, i) => { if (a[0] !== f || a[2] === 2) return;
            for (let j = i + 1; j < tr.st.length; j++) { const e = tr.st[j]; if (e[0] === t && e[2] !== 1) { oracle.push(tr.l + '|' + (a[1] || '') + '|' + (arrT(e) || '')); break; } } }); });
        const shownDirect = [];
        for (const it of itins) {
          const legs = [...it.querySelectorAll('.leg')].filter(l => l.querySelector('.bus'));
          const parsed = legs.map(l => { const lt = l.querySelectorAll('.lt'), ls = l.querySelectorAll('.ls');
            const tm = x => (x.textContent.match(/\d\d:\d\d/) || [''])[0];
            return { dep: tm(lt[0]), depExact: !lt[0].querySelector('.approx'), arr: tm(lt[1]), from: ls[0].childNodes[0].textContent.replace('⛷ ', '').trim(), to: ls[1].childNodes[0].textContent.replace('⛷ ', '').trim(),
              line: l.querySelector('.badge').textContent, trip: (l.querySelector('.bus').textContent.match(/班 (\S+)/) || [])[1] }; });
          out.checked++; legs.length > 1 ? out.xfer++ : out.direct++;
          if (parsed[0].from !== name(f) || parsed[parsed.length - 1].to !== name(t)) out.bad.push(`${date} ${name(f)}→${name(t)}: endpoints ${parsed[0].from}→${parsed[parsed.length - 1].to}`);
          parsed.forEach((L, k) => {
            const cands = TT.trips.filter(tr => tr.s === L.line && String(tr.n) === L.trip);
            const ok = cands.some(tr => { if (!runs(tr, date)) return false;
              const i = tr.st.findIndex(e => name(e[0]) === L.from && e[2] !== 2 && (!L.depExact || e[1] === L.dep));
              if (i < 0) return false; const j = tr.st.findIndex((e, jj) => jj > i && name(e[0]) === L.to && e[2] !== 1 && (!L.arr || arrT(e) === L.arr));
              return j > i; });
            if (!ok) out.bad.push(`${date} ${name(f)}→${name(t)} leg${k} ${L.line} 班${L.trip} ${L.dep} ${L.from} → ${L.arr} ${L.to}: not valid on this date`);
          });
          if (parsed.length === 2) {
            const toM = s => +s.slice(0, 2) * 60 + +s.slice(3);
            if (parsed[0].to !== parsed[1].from) out.bad.push(`${date}: transfer stop mismatch`);
            if (parsed[0].arr && parsed[1].dep && toM(parsed[1].dep) - toM(parsed[0].arr) < 3) out.bad.push(`${date} ${name(f)}→${name(t)}: transfer < 3 min`);
            const isT = s => /^(V|KN)/.test(s); if (!isT(parsed[0].line) && !isT(parsed[1].line)) out.bad.push(`${date}: two free shuttles chained`);
          } else shownDirect.push(parsed[0]);
        }
        // completeness: every oracle direct option (exact times) should be shown unless an equal/better one is
        oracle.forEach(o => { const [l, d, a] = o.split('|'); if (!d || !a) return;
          const hit = shownDirect.some(s => s.dep === d && s.arr === a) || shownDirect.some(s => s.dep >= d && s.arr && s.arr <= a);
          if (!hit) { out.missing++; if (out.missing < 6) out.bad.push(`${date} ${name(f)}→${name(t)}: direct ${l} ${d}→${a} not shown`); } });
      }
    }
    out.pairs = pairs.length; return out;
  });
  console.log(JSON.stringify({ pairs: res.pairs, itineraries: res.checked, direct: res.direct, transfer: res.xfer, missing: res.missing }));
  console.log('problems:', res.bad.length, res.bad.slice(0, 20)); console.log('ERR', errs); await b.close();
})();
