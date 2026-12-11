#!/usr/bin/env python3
"""Generate the marketing service pages from design.html. Run from the site folder, then tools/build.py."""
import re, json, html, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
base = (root/'design.html').read_text()
E = html.escape
S = [
 dict(slug='local-seo', crumb='Local SEO', h1='Local SEO.', price=500,
  title='Local SEO for new local businesses | Old Street Studio',
  desc='Monthly local SEO for new businesses: 25 tracked searches, page fixes, new content, Google listing posts and a clear report. $500 a month, cancel any month.',
  lead='Monthly work that moves your business up when people search near you.',
  h2='Show up when clients search for what you sell.',
  items=['Keyword and competitor review for your city','Fixes on every page of your site','Google Business Profile posts and updates','Listings cleaned up and matched across the web','A monthly report on rankings and traffic'],
  every=[('Rank tracking','We track 25 local searches, such as "medspa near me" and "IV therapy in your city", and record your position every month.'),
   ('Page fixes','We rewrite titles, headings, descriptions and internal links on up to five pages each month.'),
   ('New content','We write and publish one new page or article a month that answers a question your clients search.'),
   ('Google Business Profile','We post four updates a month, answer questions and keep your services, hours and photos current.'),
   ('Listings','We check your name, address and phone number on the top 30 directories and fix every mismatch.'),
   ('Reviews','We send your review link to new clients and write a reply to every review you receive.'),
   ('Technical checks','We test speed, mobile layout, broken links and indexing, and fix what we find.'),
   ('One-page report','Rankings, traffic, calls and bookings from search, how you compare to your top three competitors, and the plan for next month.')],
  steps=[('Audit','We check your site, your listing and your top three local competitors.'),('Fix','We fix titles, pages and listings, then publish new content each month.'),('Report','You get one page each month: what moved and what we do next.')],
  plan=[('Month 1: Audit and fixes','Full site audit. We connect Search Console and analytics, claim your listings and fix titles and pages.'),('Month 2: Content and listings','We publish your first two new pages, clean up every directory listing and start review requests.'),('Month 3: Growth','We add searches to track, build links from local partners and send your first trend report.')],
  need=[('Access','Edit access to your Google Business Profile, Search Console and website.'),('Your services','A list of your services and prices, and the cities you serve.'),('Photos','Recent photos of your space, team and work.'),('Competitors','The names of the businesses you compete with.'),('One call','A 15-minute call each month to review the report.')],
  out='A site that nearby clients find first.',
  qa=[('Will I rank first?','Nobody can promise that. We report your positions every month and show what moved.'),('How long until I see results?','Local results often take three to six months. Your first report shows the starting point.'),('Do I own the work?','Yes. Your accounts, pages and listings stay in your name.'),('Is there a contract?','No. Cancel any month.'),('Does this cover a site built elsewhere?','Yes. We audit it first and tell you what to fix before we start monthly work.'),('Can you cover more than one location?','Yes. Each location is a separate plan, because each one ranks in a different area.')]),
 dict(slug='social-media', crumb='Social media', h1='Social media.', price=600,
  title='Social media management for local businesses | Old Street Studio',
  desc='Monthly social media management for new local businesses: 12 posts including 4 reels, 8 stories, replies and a report. $600 a month, cancel any month.',
  lead='Posts, reels and replies that keep your business in front of nearby clients.',
  h2='A feed that looks busy and sends people to your booking page.',
  items=['A monthly content plan made with you','12 posts a month on Instagram and Facebook','Short reels from your photos and clips','Replies to comments and messages','A monthly report on reach and bookings'],
  every=[('Content plan','We plan the month with you around offers, new treatments, events and holidays. You approve it before anything posts.'),
   ('12 posts','Photos, carousels and short videos on Instagram and Facebook, with captions and hashtags written for you.'),
   ('4 reels','We cut short videos from your clips and photos, with captions and music.'),
   ('8 stories','Offers, openings, behind-the-scenes and booking links.'),
   ('Replies','We answer comments and messages within one business day and pass real booking questions to you.'),
   ('Profile upkeep','We keep your bio, link, highlights and contact buttons current.'),
   ('Booking link','Every post points to your booking page, and we track the clicks.'),
   ('One-page report','Reach, followers, best posts and bookings from social, and the plan for next month.')],
  steps=[('Plan','We plan the month with you: offers, new treatments and events.'),('Post','We write, design and schedule every post.'),('Report','You see what people liked and what led to bookings.')],
  plan=[('Month 1: Setup','We audit your accounts, fix your profiles and write a 30-day plan. Your first posts go live in week two.'),('Month 2: Rhythm','Posting runs on a steady schedule. We test formats and add stories and reels.'),('Month 3: Tune','We double down on the formats that get saves, shares and booking clicks, and drop the rest.')],
  need=[('Access','Admin access to your Instagram and Facebook pages.'),('Photos and clips','Phone photos and short clips of your space, team and treatments. We edit them.'),('Your offers','A calendar of offers, events and openings.'),('Brand basics','Your logo, colors and any words you never use.'),('Quick approvals','An answer on the monthly plan within two business days.')],
  out='A feed that new clients check before they book.',
  qa=[('Do you take the photos?','We plan the shoot and edit what you send. A local photographer is an extra cost.'),('Which platforms do you cover?','Instagram and Facebook. We add TikTok when your clients use it.'),('Who owns the accounts?','You do. We work inside your accounts and never take them over.'),('Can I approve posts first?','Yes. You approve the monthly plan, and you can ask to see any post before it goes live.'),('What if I have no photos yet?','We give you a shot list for your phone and build the first month from it.'),('Is there a contract?','No. Cancel any month.')]),
 dict(slug='paid-ads', crumb='Paid ads', h1='Paid ads.', price=450,
  title='Google and Meta ads for local businesses | Old Street Studio',
  desc='Google and Meta ad management for new local businesses: setup, tracking, weekly tuning and a monthly report. $450 a month plus ad spend.',
  lead='Google and Meta ads that send nearby clients to your booking page.',
  h2='Ads that fill your calendar in your first months.',
  items=['Ad accounts set up in your name','Conversion tracking on your booking page','Ad copy and a landing page for each offer','Weekly checks on bids and budget','A monthly report on cost per booking'],
  every=[('Account management','We run your Google Ads and Meta ads accounts, in your name.'),
   ('New ads','We write and test three new ads each month, and send you each one before it runs.'),
   ('Offer page','We build or update one landing page per campaign, so each ad sends people to a page that matches it.'),
   ('Tracking','We track calls, form fills and bookings, so you see the cost of each booking.'),
   ('Weekly checks','We review bids, budget and search terms every week and add negative keywords to stop wasted clicks.'),
   ('Audiences','We target by distance, age and interest, and test new audiences each month.'),
   ('Retargeting','From month two, we show ads to people who visited your site and did not book.'),
   ('One-page report','Spend, clicks, bookings, cost per booking and the plan for next month.')],
  steps=[('Set up','We open your ad accounts and track every booking.'),('Launch','We write the ads and start with a small budget.'),('Tune','We check the numbers each week and move money to what works.')],
  plan=[('Month 1: Setup and launch','We open your accounts, set up tracking, write the first ads and launch with a small budget.'),('Month 2: Tune','We cut what does not book, test new ads and start retargeting.'),('Month 3: Scale','We raise the budget on the campaigns with the lowest cost per booking.')],
  need=[('Ad budget','We suggest $500 a month to start. You pay Google and Meta directly.'),('A card','A payment card added to your own ad accounts. We never hold your money.'),('Your offers','The treatments and prices you want to promote.'),('Booking access','Access to your booking tool, so we can track bookings.'),('Quick answers','A reply within two business days when we send new ads.')],
  out='Ads that pay for themselves, tracked down to the booking.',
  qa=[('Who pays for the ads?','You pay Google and Meta directly. Our fee covers management only.'),('What ad budget do I need?','We suggest starting at $500 a month in ad spend and adjusting after the first month.'),('How fast will I see results?','Ads can bring clicks in days. We judge results over the first 60 days.'),('Do health ads have rules?','Yes. Google and Meta limit some health claims. We write ads that follow their rules and send you each one before it runs.'),('Who owns the ad accounts?','You do. If you leave, you keep the accounts, the ads and the data.'),('Is there a contract?','No. Cancel any month.')]),
]
def grid(items): return '<div class="qa">'+''.join(f'<div class="rv"><h3 class="bd2">{E(a)}</h3><p>{E(b)}</p></div>' for a,b in items)+'</div>'
def sec(h,items,cls='sec'): return f'<section class="{cls}"><div class="wrap"><h2 class="bd2 hh">{E(h)}</h2>{grid(items)}</div></section>'
for n in S:
    t = base
    url = f"https://oldstreetstudio.com/{n['slug']}"
    t = t.replace('Website design for new businesses | Old Street Studio', n['title'])
    t = t.replace('A custom homepage and four inner pages, drawn in your brand and checked on phone and desktop.', n['desc'])
    t = t.replace('https://oldstreetstudio.com/design', url)
    t = t.replace('"name":"Design","item"', f'"name":"{n["crumb"]}","item"')
    t = t.replace('Design service page for Old Street Studio: what is included, how it works and answers to common questions.', n['desc'])
    t = t.replace('href="services">Services</a> / Design', f'href="services">Services</a> / {n["crumb"]}')
    t = t.replace('<span>Design.</span>', f'<span>{n["h1"]}</span>')
    t = t.replace('A custom homepage and four inner pages, drawn for your business and built for phones first.', n['lead'])
    t = t.replace('Design that looks like your brand on day one.', n['h2'])
    t = re.sub(r'(<h3 class="bd2 sh">Included</h3><ul>).*?(</ul>)', lambda m: m.group(1)+''.join(f'<li>{x}</li>' for x in n['items'])+m.group(2), t, count=1, flags=re.S)
    steps = ''.join(f'<div class="rv"><span class="bd2 sn">{i}</span><h3 class="bd2">{a}</h3><p>{b}</p></div>' for i,(a,b) in enumerate(n['steps'],1))
    t = re.sub(r'(<div class="st">).*?(</div></div></section><section class="c-ink)', lambda m: m.group(1)+steps+m.group(2), t, count=1, flags=re.S)
    t = t.replace('A site that new clients trust before they walk in.', n['out'])
    t = re.sub(r'(<div class="qa">).*?(</div></div></section><style>)', lambda m: m.group(1)+''.join(f'<div class="rv"><h3 class="bd2">{E(q)}</h3><p>{E(a)}</p></div>' for q,a in n['qa'])+m.group(2), t, count=1, flags=re.S)
    every = sec('What you get every month.', n['every'])
    t = t.replace('<section class="sec"><div class="wrap"><h2 class="bd2 hh">How it works.', every+'<section class="sec"><div class="wrap"><h2 class="bd2 hh">How it works.', 1)
    plan = sec('Your first 90 days.', n['plan'], 'sec')
    need = sec('What we need from you.', n['need'], 'sec')
    price = f'<section class="sec"><div class="wrap"><h2 class="bd2 hh">${n["price"]} a month.</h2><p style="font-size:22px;max-width:640px">'+('Plus your ad spend, paid to Google and Meta. ' if n['slug']=='paid-ads' else '')+'Cancel any month. See every package on the <a class="ul" href="pricing">pricing page</a>.</p></div></section>'
    t = t.replace('<section class="c-ink sec">', plan+need+price+'<section class="c-ink sec">', 1)
    ld = [{"@context":"https://schema.org","@type":"Service","name":n['crumb'],"serviceType":n['crumb'],"provider":{"@type":"ProfessionalService","name":"Old Street Studio","url":"https://oldstreetstudio.com/"},"areaServed":"United States","description":n['desc'],"url":url,"offers":{"@type":"Offer","price":str(n['price']),"priceCurrency":"USD"}},
          {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in n['qa']]}]
    t = t.replace('</head>', ''.join('<script type="application/ld+json">'+json.dumps(x,ensure_ascii=False)+'</script>' for x in ld)+'</head>', 1)
    (root/f"{n['slug']}.html").write_text(t)
    print('wrote', n['slug'])
