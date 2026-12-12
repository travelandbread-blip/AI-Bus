const ROOT = require('url').pathToFileURL(require('path').resolve(__dirname, '..')).href + '/';
// Merged express search: for every stop pair, direction, sample dates and language, the listed buses must equal
// Alpico buses (running that day, both stops served) + JAMJAM buses (in period, both stops), sorted by departure.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = []; let total = 0, bad = [];
  for (const lang of ['zh', 'ja', 'en']) {
    const p = await b.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(`${ROOT}index.html?lang=${lang}&tab=express&exall=1`);
    const r = await p.evaluate(async () => {
      const X = window.EXPRESS, J = window.JAMJAM, out = { n: 0, bad: [], pairs: 0 };
      const hol = ['2027-01-01', '2027-01-11', '2027-02-11', '2027-02-23', '2027-03-21', '2027-03-22'];
      const special = d => (d >= '2026-12-29' && d <= '2027-01-03') || (d >= '2026-12-12' && d <= '2027-03-22' && ([0, 6].includes(new Date(d + 'T00:00:00Z').getUTCDay()) || hol.includes(d)));
      const jmap = { nagano: 'nagano', happo: 'happo', iwatake: 'gondola', tsugaike: 'tsugaikeA', 'jj:h47': 'h47' };
      const set = (id, v) => { const el = document.getElementById(id); el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); };
      const mm = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
      for (const dir of ['down', 'up']) {
        document.querySelector(`[data-exdir=${dir}]`).click();
        for (const date of ['2026-12-13', '2026-12-19', '2027-01-16', '2027-01-18', '2027-03-14', '2027-03-15']) {
          set('exDate', date);
          const froms = [...document.querySelectorAll('#exFrom option')].map(o => o.value);
          for (const f of froms) {
            set('exFrom', f);
            const tos = [...document.querySelectorAll('#exTo option')].map(o => o.value);
            for (const t of tos) {
              set('exTo', t); out.pairs++;
              const exp = [];
              const D = X.dirs.find(d => d.id === dir), fi = D.stops.indexOf(f), ti = D.stops.indexOf(t);
              if (date >= X.period[0] && date <= X.period[1]) {
                if (fi >= 0 && ti > fi) D.buses.forEach(bb => { if (bb.t[fi] && bb.t[ti] && (bb.type !== 's' || special(date))) exp.push('A ' + bb.t[fi] + '-' + bb.t[ti]); });
                const JD = J.dirs.find(d => d.id === dir), ja = JD.stops.indexOf(jmap[f]), jb = JD.stops.indexOf(jmap[t]);
                if (ja >= 0 && jb > ja && date >= J.period[0] && date <= J.period[1]) JD.buses.forEach(bb => exp.push('J ' + bb.t[ja] + '-' + bb.t[jb]));
              }
              exp.sort((a, c) => mm(a.slice(2).split('-')[0]) - mm(c.slice(2).split('-')[0]));
              const got = [...document.querySelectorAll('.exq .exres')].map(x => (x.classList.contains('jj') ? 'J ' : 'A ') + [...x.querySelectorAll('.exrt .t')].map(y => y.textContent.replace(/^0(\d:)/, "$1")).join('-'));
              out.n += got.length;
              if (JSON.stringify(exp.slice().sort()) !== JSON.stringify(got.slice().sort())) out.bad.push(`${dir} ${date} ${f}->${t}: want ${exp.length} got ${got.length}`);
              else { const order = got.map(g => mm(g.slice(2).split('-')[0])); if (order.some((v, i) => i && v < order[i - 1])) out.bad.push(`order ${dir} ${date} ${f}->${t}`); }
              // the stop lists must never offer a board-only stop as destination or alight-only stop as origin
            }
          }
        }
      }
      return out;
    });
    total += r.n; bad = bad.concat(r.bad.map(x => lang + ' ' + x));
    console.log(lang, 'pair-date checks', r.pairs, 'buses shown', r.n, 'problems', r.bad.length);
    await p.close();
  }
  console.log('problems', bad.slice(0, 10)); console.log('ERR', errs); await b.close();
})();
