"""Bundle index.html + assets into one self-contained file: dist/hakuba-bus.html"""
import os, re
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda p: open(os.path.join(root, p), encoding='utf-8').read()
html = rd('index.html')
# the text timetable is for search engines visiting the website; embedded copies do not need it
html = re.sub(r'<!-- STATIC:BEGIN -->.*?<!-- STATIC:END -->', '', html, flags=re.S)
# single-file copies switch language inside the page, so they must not claim to be the website's 中文 page
html = re.sub(r'<script>window\.HV_PAGE_LANG = "\w+";</script>\n?', '', html)
for p in ('assets/data.js', 'assets/express.js', 'assets/jamjam.js', 'assets/app.js'):
    assert '</script' not in rd(p).lower(), p
html = re.sub(r'(assets/[\w.-]+)\?v=\w+', r'\1', html)
html = html.replace('<link rel="stylesheet" href="assets/style.css">', '<style>\n' + rd('assets/style.css') + '</style>')
html = html.replace('<script src="assets/data.js"></script>', '<script>\n' + rd('assets/data.js') + '</script>')
html = html.replace('<script src="assets/express.js"></script>', '<script>\n' + rd('assets/express.js') + '</script>')
html = html.replace('<script src="assets/jamjam.js"></script>', '<script>\n' + rd('assets/jamjam.js') + '</script>')
html = html.replace('<script src="assets/app.js"></script>', '<script>\n' + rd('assets/app.js') + '</script>')
import base64
logo = 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(root, 'assets/logo.webp'), 'rb').read()).decode()
html = html.replace('src="assets/logo.webp"', 'src="' + logo + '"')
import re
assert not re.search(r'(?<![/\w])assets/', html), 'a relative assets/ link was not inlined'
os.makedirs(os.path.join(root, 'dist'), exist_ok=True)
# hakuba-bus.html picks the language from the browser; -zh/-ja/-en default to one language
# (for site builders such as Google Sites where URL parameters cannot be used)
for suffix, lang in (('', None), ('-zh', 'zh'), ('-ja', 'ja'), ('-en', 'en')):
    h = html
    if lang:
        h = h.replace('<script>\n', '<script>window.HV_LANG = "%s";</script>\n<script>\n' % lang, 1)
    out = os.path.join(root, 'dist', 'hakuba-bus%s.html' % suffix)
    open(out, 'w', encoding='utf-8').write(h)
    print(out, len(h.encode()), 'bytes')
