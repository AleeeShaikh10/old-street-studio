#!/usr/bin/env python3
"""Generate the marketing service pages from design.html. Run from the site folder, then tools/build.py."""
import re, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
base = (root/'design.html').read_text()
S = [
 dict(slug='local-seo', crumb='Local SEO', h1='Local SEO.', price=750,
  title='Local SEO for new local businesses | Old Street Studio',
  desc='Monthly local SEO for new businesses: keyword review, page fixes, Google listing updates and a ranking report. $750 a month, cancel any month.',
  lead='Monthly work that moves your business up when people search near you.',
  h2='Show up when clients search for what you sell.',
  items=['Keyword and competitor review for your city','Fixes on every page of your site','Google Business Profile posts and updates','Listings cleaned up and matched across the web','A monthly report on rankings and traffic'],
  steps=[('Audit','We check your site, your listing and your top three local competitors.'),('Fix','We fix titles, pages and listings, then publish new content each month.'),('Report','You get one page each month: what moved and what we do next.')],
  out='A site that nearby clients find first.',
  qa=[('Will I rank first?','Nobody can promise that. We report your positions every month and show what moved.'),('How long until I see results?','Local results often take three to six months. Your first report shows the starting point.')]),
 dict(slug='social-media', crumb='Social media', h1='Social media.', price=850,
  title='Social media management for local businesses | Old Street Studio',
  desc='Monthly social media management for new local businesses: 12 posts, reels, replies and a report. $850 a month, cancel any month.',
  lead='Posts, reels and replies that keep your business in front of nearby clients.',
  h2='A feed that looks busy and sends people to your booking page.',
  items=['A monthly content plan made with you','12 posts a month on Instagram and Facebook','Short reels from your photos and clips','Replies to comments and messages','A monthly report on reach and bookings'],
  steps=[('Plan','We plan the month with you: offers, new treatments and events.'),('Post','We write, design and schedule every post.'),('Report','You see what people liked and what led to bookings.')],
  out='A feed that new clients check before they book.',
  qa=[('Do you take the photos?','We plan the shoot and edit what you send. A local photographer is an extra cost.'),('Which platforms do you cover?','Instagram and Facebook. We add TikTok when your clients use it.')]),
 dict(slug='paid-ads', crumb='Paid ads', h1='Paid ads.', price=650,
  title='Google and Meta ads for local businesses | Old Street Studio',
  desc='Google and Meta ad management for new local businesses: setup, tracking, weekly tuning and a monthly report. $650 a month plus ad spend.',
  lead='Google and Meta ads that send nearby clients to your booking page.',
  h2='Ads that fill your calendar in your first months.',
  items=['Ad accounts set up in your name','Conversion tracking on your booking page','Ad copy and a landing page for each offer','Weekly checks on bids and budget','A monthly report on cost per booking'],
  steps=[('Set up','We open your ad accounts and track every booking.'),('Launch','We write the ads and start with a small budget.'),('Tune','We check the numbers each week and move money to what works.')],
  out='Ads that pay for themselves, tracked down to the booking.',
  qa=[('Who pays for the ads?','You pay Google and Meta directly. Our fee covers management only.'),('What ad budget do I need?','We suggest starting at $500 a month in ad spend and adjusting after the first month.')]),
]
for n in S:
    t = base
    url = f"https://oldstreetstudio.com/{n['slug']}.html"
    t = t.replace('Website design for new businesses | Old Street Studio', n['title'])
    t = t.replace('A custom homepage and four inner pages, drawn in your brand and checked on phone and desktop.', n['desc'])
    t = t.replace('https://oldstreetstudio.com/design.html', url)
    t = t.replace('"name":"Design","item"', f'"name":"{n["crumb"]}","item"')
    t = t.replace('Design service page for Old Street Studio: what is included, how it works and answers to common questions.', n['desc'])
    t = t.replace('<a class="ul" href="services.html">Services</a> / Design', f'<a class="ul" href="services.html">Services</a> / {n["crumb"]}')
    t = t.replace('<span>Design.</span>', f'<span>{n["h1"]}</span>')
    t = t.replace('A custom homepage and four inner pages, drawn for your business and built for phones first.', n['lead'])
    t = t.replace('Design that looks like your brand on day one.', n['h2'])
    t = re.sub(r'(<h3 class="bd2 sh">Included</h3><ul>).*?(</ul>)', lambda m: m.group(1)+''.join(f'<li>{x}</li>' for x in n['items'])+m.group(2), t, count=1, flags=re.S)
    steps = ''.join(f'<div class="rv"><span class="bd2 sn">{i}</span><h3 class="bd2">{a}</h3><p>{b}</p></div>' for i,(a,b) in enumerate(n['steps'],1))
    t = re.sub(r'(<div class="st">).*?(</div></div></section><section class="c-ink)', lambda m: m.group(1)+steps+m.group(2), t, count=1, flags=re.S)
    t = t.replace('A site that new clients trust before they walk in.', n['out'])
    qa = ''.join(f'<div class="rv"><h3 class="bd2">{q}</h3><p>{a}</p></div>' for q,a in n['qa'])
    t = re.sub(r'(<div class="qa">).*?(</div></div></section><style>)', lambda m: m.group(1)+qa+m.group(2), t, count=1, flags=re.S)
    price = f'<section class="sec"><div class="wrap"><h2 class="bd2 hh">${n["price"]} a month.</h2><p style="font-size:22px;max-width:640px">Cancel any month. See every package on the <a class="ul" href="pricing.html">pricing page</a>.</p></div></section>'
    t = t.replace('<section class="c-ink sec">', price+'<section class="c-ink sec">', 1)
    ld = [{"@context":"https://schema.org","@type":"Service","name":n['crumb'],"serviceType":n['crumb'],"provider":{"@type":"ProfessionalService","name":"Old Street Studio","url":"https://oldstreetstudio.com/"},"areaServed":"United States","description":n['desc'],"url":url,"offers":{"@type":"Offer","price":str(n['price']),"priceCurrency":"USD"}},
          {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in n['qa']]}]
    t = t.replace('</head>', ''.join('<script type="application/ld+json">'+json.dumps(x,ensure_ascii=False)+'</script>' for x in ld)+'</head>', 1)
    (root/f"{n['slug']}.html").write_text(t)
    print('wrote', n['slug'])
