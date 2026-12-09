"""Check generated timetable data against the PDF text.
usage: python3 tools/verify.py lines.json raw.json
1) every time printed in the PDF appears in the data (and nothing extra)
2) travel times between consecutive stops that differ from the usual by > 4 min (possible row/column mix-ups)
"""
import json, re, sys
from collections import Counter, defaultdict
from statistics import median
L = json.load(open(sys.argv[1])); D = json.load(open(sys.argv[2])); S = D['stops']
TIME = re.compile(r'^(\d{1,2})\s*[:：]\s*(\d{2})$')
def norm(t):
    m = TIME.match(t.replace('̶', '').strip())
    return '%02d:%s' % (int(m.group(1)), m.group(2)) if m else None
pdf = Counter(t for t in (norm(l[4]) for l in L) if t)
data = Counter(v for g in D['groups'] for c in g['cols'] for v in (c['t'] + (c.get('a') or [])) if v)
print('PDF time cells:', sum(pdf.values()), ' data time cells:', sum(data.values()))
print('missing from data:', dict(pdf - data) or 'none')
print('extra in data:', dict(data - pdf) or 'none')
m = lambda t: int(t[:2]) * 60 + int(t[3:])
seg = defaultdict(list)
for tr in D['trips']:
    st = [x for x in tr['st'] if x[1]]
    for a, b in zip(st, st[1:]):
        seg[(tr['s'], a[0], b[0])].append((m(b[3] if len(b) > 3 else b[1]) - m(a[1]), tr['n'], a[1]))
for (sub, a, b), v in seg.items():
    if len(v) < 3: continue
    md = median(d for d, *_ in v)
    for d, n, t in v:
        if abs(d - md) > 4:
            print(f'check: {sub} {S[a]["en"]} -> {S[b]["en"]} trip {n} at {t}: {d} min (usual {md})')
