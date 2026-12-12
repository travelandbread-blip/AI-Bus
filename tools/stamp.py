"""Add ?v=<content hash> to the CSS/JS/logo links in index.html, ja/index.html and en/index.html so browsers
and the GitHub Pages CDN never mix a new page with old cached files."""
import hashlib, os, re
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for page in ('index.html', 'ja/index.html', 'en/index.html'):
    p = os.path.join(root, page)
    if not os.path.exists(p):
        continue
    s = open(p, encoding='utf-8').read()
    def sub(m):
        f = m.group(3)
        h = hashlib.sha1(open(os.path.join(root, f), 'rb').read()).hexdigest()[:8]
        return m.group(1) + m.group(2) + f + '?v=' + h + '"'
    s2 = re.sub(r'((?:href|src)=")((?:\.\./)?)(assets/[\w.-]+)(?:\?v=\w+)?"', sub, s)
    open(p, 'w', encoding='utf-8').write(s2)
    print('stamped', page, len(re.findall(r'\?v=', s2)), 'links')
