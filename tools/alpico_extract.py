import pymupdf as f, json, re, sys
p = f.open(sys.argv[1])[0]
W = []
for b in p.get_text('rawdict')['blocks']:
    for l in b.get('lines', []):
        for sp in l['spans']:
            cur = None
            for ch in sp['chars']:
                c = ch['c']; x0, y0, x1, y1 = ch['bbox']
                kind = 'd' if c.isdigit() else ('s' if c in '↓…|' else ('w' if c.strip() else None))
                if kind == 'd' and cur and cur[5] == 'd' and x0 - cur[2] < 1.5:
                    cur[2] = x1; cur[4] += c; continue
                if kind == 'w' and cur and cur[5] == 'w' and x0 - cur[2] < 1.5:
                    cur[2] = x1; cur[4] += c; continue
                if cur: W.append(tuple(cur[:5]))
                cur = [x0, y0, x1, y1, c, kind] if kind else None
            if cur: W.append(tuple(cur[:5]))
def build(y0, y1, ncols):
    rows = {}
    for w in W:
        if not (y0 < w[1] < y1): continue
        rows.setdefault(round(w[1]), []).append(w)
    out = []
    for y in sorted(rows):
        ws = sorted(rows[y], key=lambda w: w[0])
        en = ' '.join(w[4] for w in ws if w[0] > 685)
        ja = ''.join(w[4] for w in ws if w[0] < 140)
        cells = [None] * ncols
        for w in ws:
            if not (145 < w[0] < 685): continue
            for tok_i, tok in enumerate([w[4]]):
                xc = (w[0] + w[2]) / 2
                c = round((xc - 161) / 20)
                if 0 <= c < ncols:
                    cells[c] = (cells[c] or '') + tok
        if en or any(cells): out.append({'y': y, 'ja': ja, 'en': en, 'cells': cells})
    return out
res = {'down': build(88, 272, 27), 'up': build(305, 500, 26)}
json.dump(res, open(sys.argv[2], 'w'), ensure_ascii=False, indent=0)
for k, rows in res.items():
    print('==', k)
    for r in rows: print(f"{r['ja'][:14]:<14} {r['en'][:28]:<28}", ' '.join((c or '·').rjust(4) for c in r['cells']))
