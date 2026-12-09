"""Bundle index.html + assets into one self-contained file: dist/hakuba-bus.html"""
import os, re
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda p: open(os.path.join(root, p), encoding='utf-8').read()
html = rd('index.html')
for p in ('assets/data.js', 'assets/app.js'):
    assert '</script' not in rd(p).lower(), p
html = html.replace('<link rel="stylesheet" href="assets/style.css">', '<style>\n' + rd('assets/style.css') + '</style>')
html = html.replace('<script src="assets/data.js"></script>', '<script>\n' + rd('assets/data.js') + '</script>')
html = html.replace('<script src="assets/app.js"></script>', '<script>\n' + rd('assets/app.js') + '</script>')
assert 'assets/' not in html
os.makedirs(os.path.join(root, 'dist'), exist_ok=True)
out = os.path.join(root, 'dist', 'hakuba-bus.html')
open(out, 'w', encoding='utf-8').write(html)
print(out, len(html.encode()), 'bytes')
