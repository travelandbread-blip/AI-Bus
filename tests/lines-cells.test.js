const ROOT = require('url').pathToFileURL(require('path').resolve(__dirname, '..')).href + '/';
// Cross-check every rendered timetable cell against the data (times, flags, dates).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(ROOT + 'index.html?lang=zh&tab=lines&date=2027-01-20');
  const subs = await p.evaluate(() => TT.routes.flatMap(r => r.subs.map(s => [r.id, s.id])));
  let cells = 0, bad = [];
  for (const [l, s] of subs) {
    if (l === 'HAS') continue;
    await p.click(`#tab-lines [data-line="${l}"]`);
    const sb = await p.$(`[data-sub="${s}"]`); if (sb) await sb.click();
    const res = await p.evaluate((s) => {
      const out = { cells: 0, bad: [] };
      const groups = TT.groups.filter(g => g.s === s);
      const tables = [...document.querySelectorAll('#lineTables table.tt')];
      if (tables.length !== groups.length) out.bad.push(`${s}: ${tables.length} tables vs ${groups.length} groups`);
      const flagTxt = { 1: '僅上車', 2: '僅下車' };
      const md = x => +x.slice(5, 7) + '/' + +x.slice(8, 10);
      groups.forEach((g, gi) => {
        const tb = tables[gi]; if (!tb) return;
        const ths = [...tb.querySelectorAll('thead th')].slice(1);
        if (ths.length !== g.cols.length) out.bad.push(`${s}#${gi}: ${ths.length} cols vs ${g.cols.length}`);
        g.cols.forEach((c, ci) => {
          const th = ths[ci]; if (!th) return;
          const num = th.childNodes[0].textContent.trim();
          if (num !== String(c.n)) out.bad.push(`${s}#${gi} col ${ci}: header ${num} vs ${c.n}`);
        });
        const trs = [...tb.querySelectorAll('tbody tr')];
        if (trs.length !== g.rows.length) out.bad.push(`${s}#${gi}: ${trs.length} rows vs ${g.rows.length}`);
        g.rows.forEach((row, ri) => {
          const tr = trs[ri]; if (!tr) return;
          const nameCell = tr.children[0]; const rowTag = nameCell.querySelector('.rowfl');
          const stopNm = nameCell.querySelector('span').textContent.replace('⛷ ', '');
          if (stopNm !== (TT.stops[row[0]].zh || TT.stops[row[0]].en)) out.bad.push(`${s}#${gi} row ${ri}: name ${stopNm}`);
          g.cols.forEach((c, ci) => {
            const td = tr.children[ci + 1]; out.cells++;
            const v = c.t[ri], f = c.f[ri] || 0, a = c.a && c.a[ri];
            const tag = td.querySelector('.fl:not(.rowfl)');
            const effFlag = v == null ? 0 : (tag ? (tag.textContent === flagTxt[1] ? 1 : 2) : rowTag ? (rowTag.textContent === flagTxt[1] ? 1 : 2) : 0);
            let txt = td.textContent.replace(tag ? tag.textContent : '', '').trim();
            let want = v == null ? '—' : v === '' ? '停靠' : a ? `${a} 到${v} 發` : v;
            if (txt !== want) out.bad.push(`${s}#${gi} r${ri} c${ci}: "${txt}" vs "${want}"`);
            if (v != null && effFlag !== f) out.bad.push(`${s}#${gi} r${ri} c${ci}: flag ${effFlag} vs ${f}`);
          });
        });
      });
      return out;
    }, s);
    cells += res.cells; bad.push(...res.bad);
  }
  // V2 dates under headers
  await p.click('#tab-lines [data-line="V"]'); await p.click('[data-sub="V2"]');
  const dates = await p.evaluate(() => [...new Set([...document.querySelectorAll('#lineTables th .dc')].map(x => x.textContent))]);
  console.log('V2 date labels:', dates);
  console.log('cells checked', cells, 'problems', bad.length, bad.slice(0, 15)); console.log('ERR', errs); await b.close();
})();
