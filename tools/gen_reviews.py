#!/usr/bin/env python3
"""Stamp tools/reviews.json into index.html between <!--REVIEWS--> markers. Run from the site folder.
SAMPLE data is labeled on the page. Replace reviews.json with real, permissioned reviews and set "sample": false below."""
import json, pathlib, re, html
root = pathlib.Path(__file__).resolve().parent.parent
SAMPLE = True
R = json.loads((root/'tools/reviews.json').read_text())
cards = ''.join(f'<figure class="rvw rv"><blockquote>{html.escape(r["q"])}</blockquote><figcaption>{html.escape(r["n"])}<br><span>{html.escape(r["b"])}</span></figcaption></figure>' for r in R)
banner = '<p class="rvb">SAMPLE REVIEWS FOR LAYOUT TESTING. These are not from real clients. Replace them before this goes live.</p>' if SAMPLE else ''
css = '<style>.rvs{padding:clamp(60px,8vw,120px) 0;border-top:3px solid var(--ink)}.rvs h2{font-size:clamp(44px,7vw,120px);line-height:.9;margin-bottom:clamp(24px,3vw,40px)}.rvb{background:var(--sun);border:3px solid var(--ink);padding:14px 18px;font-weight:700;margin-bottom:32px}.rvg{display:grid;grid-template-columns:repeat(3,1fr);gap:32px}.rvw{margin:0;border-top:6px solid var(--ink);padding-top:22px}.rvw blockquote{margin:0;font-size:clamp(20px,1.8vw,26px);line-height:1.25;font-weight:600}.rvw figcaption{margin-top:16px;font-weight:700}.rvw figcaption span{font-weight:400;opacity:.75}@media(max-width:860px){.rvg{grid-template-columns:1fr 1fr}}@media(max-width:560px){.rvg{grid-template-columns:1fr}}</style>'
block = f'<!--REVIEWS-->{css}<section class="rvs"><div class="wrap"><h2 class="bd2">Reviews.</h2>{banner}<div class="rvg">{cards}</div></div></section><!--/REVIEWS-->'
p = root/'index.html'; t = p.read_text()
if '<!--REVIEWS-->' in t: t = re.sub(r'<!--REVIEWS-->.*?<!--/REVIEWS-->', lambda m: block, t, flags=re.S)
else: t = t.replace('<section id="contact"', block+'<section id="contact"', 1)
p.write_text(t); print('stamped', len(R), 'reviews')
