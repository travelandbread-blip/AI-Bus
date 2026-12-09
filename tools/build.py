import json, re, sys
B = json.load(open(sys.argv[1]))
TIME = re.compile(r'^(\d{1,2})\s*[:：]\s*(\d{2})$')
# header (x,y) -> (line, sub)
MAP = {
 (9.9,172.1):('V','V1'),(9.9,291.2):('V','V1'),(307.6,44.5):('V','V2'),(307.6,232.5):('V','V2'),
 (9.9,541.3):('N','N1'),(9.9,684.4):('T','T1'),(9.9,802.6):('T','T2'),(9.9,899.3):('T','T3'),
 (9.9,1085.0):('E','E1'),(9.9,1177.9):('E','E2'),(9.9,1314.0):('E','E3'),(9.9,1389.1):('E','E4'),
 (9.9,1581.9):('GO','GO'),(307.6,473.3):('I','I1'),(307.6,537.6):('I','I2'),(307.6,601.9):('I','I3'),
 (307.6,786.4):('H','H1'),(307.6,947.7):('H','H2'),(307.6,1109.1):('H','H3'),
 (307.6,1274.6):('R','R1'),(307.6,1389.1):('R','R2'),(307.6,1581.9):('KN','KN'),
 (605.2,507.3):('F','F1'),(605.2,605.3):('F','F2'),(605.2,692.7):('F','F3'),(605.2,790.7):('F','F4'),
 (605.2,878.0):('F','F5'),(605.2,986.9):('F','F6'),(605.2,1108.7):('L','L1'),(605.2,1152.3):('L','L1'),
 (605.2,1245.9):('O','O1'),(605.2,1354.2):('O','O1'),(605.2,1615.0):('HAS','HAS'),
 (902.8,497.3):('G','G1'),(902.8,615.6):('G','G2'),(902.8,723.0):('G','G3'),(902.8,808.9):('G','G4'),
 (902.8,894.8):('G','G5'),(902.8,991.4):('G','G6'),(902.8,1098.9):('G','G7'),(902.8,1227.8):('G','G8'),(902.8,1324.5):('G','G9'),
}
def clean(s): return re.sub(r'\s*[＊\*※]\s*$', '', s).strip()
stops = {}; stoplist = []
def sid(en, ja):
    en = clean(en); ja = clean(ja)
    if en not in stops:
        stops[en] = len(stoplist); stoplist.append({'en': en, 'ja': ja})
    elif not stoplist[stops[en]]['ja'] and ja: stoplist[stops[en]]['ja'] = ja
    return stops[en]
trips = []; groups = []
for bi, b in enumerate(B):
    key = (b['hdr'][0], b['hdr'][1])
    line, sub = MAP[key]
    if line == 'HAS':
        for r in b['rows']: sid(r['en'], r['ja'])
        continue
    cols = b['cols']
    if not cols:  # cluster time x positions
        xs = sorted({round(i[0]) for r in b['rows'] for i in r['items'] if TIME.match(i[2])})
        cl = []
        for x in xs:
            if cl and x - cl[-1][-1] < 8: cl[-1].append(x)
            else: cl.append([x])
        cols = [dict(x=sum(c)/len(c), n=1, label='1', marks='', sec=k) for k, c in enumerate(cl)]
    nsec = max(c['sec'] for c in cols) + 1
    bounds = []
    for k in range(nsec - 1):
        a = max(c['x'] for c in cols if c['sec'] == k); z = min(c['x'] for c in cols if c['sec'] == k + 1)
        bounds.append((a + z) / 2)
    def secof(x): return sum(1 for bd in bounds if x > bd)
    grid = {}  # (colidx,rowidx) -> (time, flag)
    for ri, r in enumerate(b['rows']):
        its = sorted(r['items'])
        marks = []  # (x, sec, flag)
        for x, x0, t in its:
            if t in ('▲', '●'): marks.append((x, secof(x), 1 if t == '▲' else 2))
        r['_marks'] = marks
        for x, x0, t in its:
            m = TIME.match(t)
            if not m: continue
            ci = min(range(len(cols)), key=lambda i: abs(cols[i]['x'] - x))
            if abs(cols[ci]['x'] - x) > 12: print('WARN far', sub, r['en'], t, file=sys.stderr)
            if (ci, ri) in grid: print('WARN dup', sub, r['en'], t, file=sys.stderr)
            grid[(ci, ri)] = '%02d:%s' % (int(m.group(1)), m.group(2))
    arrgrid = {}
    for ri, r in enumerate(b['rows']):
        for x, t in r.get('arr', []):
            m = TIME.match(t)
            ci = min(range(len(cols)), key=lambda i: abs(cols[i]['x'] - x))
            arrgrid[(ci, ri)] = '%02d:%s' % (int(m.group(1)), m.group(2))
            print('ARR', sub, r['en'], cols[ci]['label'], arrgrid[(ci, ri)], 'dep', grid.get((ci, ri)), file=sys.stderr)
    def flag(ri, ci):
        c = cols[ci]; f = 0
        for x, s, fl in b['rows'][ri]['_marks']:
            if s == c['sec'] and x < c['x']: f = fl
        return f
    for ci, c in enumerate(cols):
        timed = [ri for ri in range(len(b['rows'])) if (ci, ri) in grid]
        if not timed: continue
        if len(timed) == 1:
            r0 = timed[0]
            order = list(range(r0, len(b['rows']))) if c['sec'] == 0 else list(range(r0, -1, -1))
            st = [[sid(b['rows'][ri]['en'], b['rows'][ri]['ja']), grid.get((ci, ri)), flag(ri, ci)] for ri in order]
            # skip rows that look like alternate terminal (no mark & not timed) only for pickup routes F/G - keep all
        else:
            order = sorted(timed, key=lambda ri: (grid[(ci, ri)], ri))
            st = [[sid(b['rows'][ri]['en'], b['rows'][ri]['ja']), grid[(ci, ri)], flag(ri, ci)] for ri in order]
            for k, ri in enumerate(order):
                if (ci, ri) in arrgrid: st[k].append(arrgrid[(ci, ri)])
            nr = len(b['rows'])
            term = nr - 1 if c['sec'] == 0 else 0
            if term not in timed and (max(timed) == nr - 2 if c['sec'] == 0 else min(timed) == 1) and flag(term, ci) == 2 and order[-1] == (nr - 2 if c['sec'] == 0 else 1):
                st.append([sid(b['rows'][term]['en'], b['rows'][term]['ja']), None, 2])
                print('APPEND', sub, c['label'], b['rows'][term]['en'], file=sys.stderr)
        days = None
        if sub == 'V2':
            lab, mk = c['label'], c['marks']
            days = ('-2' in lab and 'x' or 'M') + ('S' if '●' in mk else '') + ('L' if '★' in mk else '')
            if '-2' in lab: days = days.replace('x', '')
        trips.append(dict(l=line, s=sub, n=c['label'], d=days, st=st))
        gk = (bi, c['sec'])
        g = next((g for g in groups if g['k'] == gk), None)
        if not g:
            nr = len(b['rows']); ro = list(range(nr)) if c['sec'] == 0 else list(range(nr - 1, -1, -1))
            g = dict(k=gk, l=line, s=sub, ro=ro, rows=[[sid(b['rows'][ri]['en'], b['rows'][ri]['ja']), flag(ri, ci)] for ri in ro], cols=[])
            groups.append(g)
        served = {}
        for ri in range(len(b['rows'])):
            if (ci, ri) in grid: served[ri] = grid[(ci, ri)]
        if len(timed) == 1 or any(x[1] is None for x in st):
            for ri in order if len(timed) == 1 else [term]:
                served.setdefault(ri, '')
        g['cols'].append(dict(n=c['label'], d=days, t=[served.get(ri) for ri in g['ro']], a=([arrgrid.get((ci, ri)) for ri in g['ro']] if any((ci, ri) in arrgrid for ri in g['ro']) else None), f=[flag(ri, ci) for ri in g['ro']], tr=len(trips) - 1))
for g in groups: g.pop('k'); g.pop('ro')
json.dump(dict(stops=stoplist, trips=trips, groups=groups), open(sys.argv[2], 'w'), ensure_ascii=False)
print(len(stoplist), 'stops', len(trips), 'trips')
for i, s in enumerate(stoplist): print(i, s['en'], '|', s['ja'])
