#!/usr/bin/env python3
"""Stamp the shared header and footer into every root page.
Edit tools/partials/header.html or footer.html, then run:  python3 tools/build.py
Run it from the site folder (the one that holds index.html)."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
header = (root/'tools/partials/header.html').read_text().strip()
footer = (root/'tools/partials/footer.html').read_text().strip()
# page -> nav link that carries aria-current
active = {'services':'services.html','design':'services.html','booking':'services.html','words':'services.html',
          'search':'services.html','local-seo':'services.html','social-media':'services.html','paid-ads':'services.html','medspa-website-design':'services.html','iv-lounge-website-design':'services.html','pilates-studio-website-design':'services.html','wellness-studio-website-design':'services.html','care':'services.html','work':'work.html','process':'process.html',
          'pricing':'pricing.html','team':'team.html','faq':'faq.html'}
HDR = re.compile(r'<!--HEADER-->.*?<!--/HEADER-->|<nav class="nav".*?</nav>(?:\s*<script>\(function\(\)\{var n=document\.querySelector\(\'\.nav\'\).*?</script>)?', re.S)
FTR = re.compile(r'<!--FOOTER-->.*?<!--/FOOTER-->|<footer.*?</footer>', re.S)
OLD_MOBILE = '@media(max-width:760px){.nav .r a.ul{display:none}}'
for page in sorted(root.glob('*.html')):
    name = page.stem
    t = page.read_text()
    if '<nav class="nav"' not in t and '<!--HEADER-->' not in t:
        continue
    h = header
    href = active.get(name)
    if href:
        h = h.replace(f'<a class="ul" href="{href}">', f'<a class="ul" href="{href}" aria-current="page">', 1)
    t = HDR.sub(lambda m: f'<!--HEADER-->{h}<!--/HEADER-->', t, count=1)
    t = FTR.sub(lambda m: f'<!--FOOTER-->{footer}<!--/FOOTER-->', t, count=1)
    t = t.replace(OLD_MOBILE, '')
    page.write_text(t)
    print('built', page.name)
