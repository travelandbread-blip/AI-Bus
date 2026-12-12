// Data sanity checks that need no browser (run: node tests/data.test.js).
// The full comparison against the official PDFs is tools/verify.py (shuttle) — see tools/README.md.
global.window = {};
require('../assets/data.js'); require('../assets/express.js'); require('../assets/jamjam.js');
const TT = window.TT, X = window.EXPRESS, JJ = window.JAMJAM, bad = [];
const m = t => { const p = t.split(':'); return +p[0] * 60 + +p[1]; };
const inc = (ts, name) => { const v = ts.filter(Boolean).map(m); for (let i = 1; i < v.length; i++) if (v[i] < v[i - 1]) { bad.push(name + ' times go backwards: ' + ts.join(',')); return; } };
TT.trips.forEach((tr, i) => inc(tr.st.map(e => e[3] || e[1]).filter(Boolean), 'shuttle trip ' + tr.l + '#' + i));
TT.trips.forEach((tr, i) => { if (!TT.routes.some(r => r.id === tr.l)) bad.push('trip ' + i + ' has unknown line ' + tr.l); });
TT.routes.forEach(r => { if (!(r.period[0] <= r.period[1])) bad.push('line ' + r.id + ' period'); });
X.dirs.forEach(d => { if (d.flags.length !== d.stops.length) bad.push('Alpico ' + d.id + ' flags'); d.buses.forEach(b => { if (b.t.length !== d.stops.length) bad.push('Alpico bus ' + b.no + ' columns'); inc(b.t, 'Alpico bus ' + b.no); if (!'rsdn'.includes(b.type)) bad.push('Alpico bus ' + b.no + ' type ' + b.type); }); });
X.fares.forEach(f => { if (!(f[1] > 0)) bad.push('Alpico fare ' + f[0]); });
let jjTimes = 0;
JJ.dirs.forEach(d => d.buses.forEach(b => { jjTimes += b.t.filter(Boolean).length; inc(b.t, 'JAMJAM ' + b.no); if (!/^https:\/\/jamjamliner\.jp\//.test(b.book)) bad.push('JAMJAM ' + b.no + ' booking link'); }));
if (jjTimes !== 40) bad.push('JAMJAM should have 40 times, has ' + jjTimes);
console.log('shuttle trips', TT.trips.length, '| Alpico buses', X.dirs.reduce((a, d) => a + d.buses.length, 0), '| JAMJAM times', jjTimes);
console.log('problems', bad.length, bad.slice(0, 20));
process.exit(bad.length ? 1 : 0);
