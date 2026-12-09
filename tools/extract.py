"""Extract text lines with positions from the timetable PDF -> lines.json (needs PyMuPDF)."""
import json, sys
import pymupdf
page = pymupdf.open(sys.argv[1])[0]
out = []
for b in page.get_text('dict')['blocks']:
    for l in b.get('lines', []):
        t = ''.join(s['text'] for s in l['spans']).strip()
        if t:
            out.append([round(v, 1) for v in l['bbox']] + [t, round(l['spans'][0]['size'], 1), l['spans'][0]['color']])
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False)
print(len(out), 'lines')
