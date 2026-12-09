import json, re, sys
L = json.load(open(sys.argv[1]))
WHITE = 16777215
TIME = re.compile(r'^(\d{1,2})\s*[:：]\s*(\d{2})$')
def isnum(t): return re.fullmatch(r'\d{1,2}', t) is not None
headers = [l for l in L if 'Bus Stop/' in l[4]]
# Line labels
lines_lbl = sorted([l for l in L if re.fullmatch(r'Line-[A-Z]+', l[4])], key=lambda l: l[1])
def panel_of(h):
    x0 = h[0]
    x1 = 1190 if (h[1] < 450 and abs(x0-307.6) < 1) else x0 + 292
    return x0 - 2, x1
STOPTXT = re.compile(r'^(★|＊|\*|※|The route|Stops from|For Iwatake|These services|thbound|Northbound|Bus operate|In the Omachi|at the Alpine|Runs every|Continuous)')
blocks = []
for h in sorted(headers, key=lambda h: (h[0], h[1])):
    px0, px1 = panel_of(h)
    hy = (h[1]+h[3])/2
    cols = [l for l in L if px0 <= l[0] <= px1 and abs((l[1]+l[3])/2 - hy) < 2.5 and re.match(r'^\d{1,2}(-\d)?\s*[●★ ]*$', l[4].strip())]
    cols.sort(key=lambda l: l[0])
    sec = 0; prev = 0; C = []
    for c in cols:
        m = re.match(r'^(\d{1,2})(-\d)?\s*([●★ ]*)$', c[4].strip())
        n = int(m.group(1))
        if n < prev or (n == prev and not m.group(2)): sec += 1
        prev = n
        C.append(dict(x=(c[0]+c[2])/2, n=n, label=(m.group(1)+(m.group(2) or '')), marks=m.group(3).replace(' ',''), sec=sec))
    # following lines
    cand = sorted([l for l in L if px0 <= l[0] <= px1 and l[1] > hy+2], key=lambda l: (l[1], l[0]))
    rows = []; endy = None; lasty = h[3]
    namex = h[0] + 32
    for l in cand:
        t = l[4].strip()
        if l[0] < namex and not TIME.match(t) and t not in '▲●ー─-–—':
            if 'Bus Stop/' in t or t.startswith('Line-') or STOPTXT.match(t) or l[5] >= 5.25 or (l[5] >= 4.5 and l[1]-lasty > 20) or (l[6] == WHITE and not re.match(r'^[A-Z]\d$', t)) or re.match(r'^[A-Z]{1,3}\d$', t):
                endy = l[1]; break
            if l[5] >= 4.5:
                rows.append(dict(en=t, ja='', y0=l[1], y1=l[3], items=[]))
                lasty = l[1]
            elif rows and not rows[-1]['ja'] and l[5] < 4.5:
                rows[-1]['ja'] = t
    if endy is None: endy = 1e9
    for r in rows:
        cy = (r['y0']+r['y1'])/2
        its = [l for l in L if px0 <= l[0] <= px1 and l[0] >= namex - 5 and abs((l[1]+l[3])/2 - cy) < 3.2 and l[1] < endy]
        for l in its:
            t = l[4].replace('\u0336','').strip()
            if l[0] < h[0] + 30 and not TIME.match(t) and t not in '▲●': continue
            r['items'].append(((l[0]+l[2])/2, l[0], t))
        # a cell that holds both an arrival and a departure time ("Dep./発  Arr./着")
        r['arr'] = []
        if any(i[2].startswith('Dep.') for i in r['items']):
            for l in L:
                t = l[4].replace('\u0336', '').strip()
                if px0 <= l[0] <= px1 and TIME.match(t) and 3.2 <= (l[1]+l[3])/2 - cy < 8:
                    r['arr'].append(((l[0]+l[2])/2, t))
    blocks.append(dict(hdr=h, cols=C, rows=rows))
json.dump(blocks, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
for b in blocks:
    print(b['hdr'][:2], b['hdr'][4][:20], 'cols', [(round(c['x']),c['n'],c['sec']) for c in b['cols']])
    for r in b['rows']:
        print('   ', r['en'][:40].ljust(40), r['ja'][:12], ' '.join(i[2] for i in sorted(r['items'])))
