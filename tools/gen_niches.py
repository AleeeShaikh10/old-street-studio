#!/usr/bin/env python3
"""Generate niche landing pages from design.html. Run from the site folder, then run tools/build.py."""
import re, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
base = (root/'design.html').read_text()
N = [
 dict(slug='medspa-website-design', name='Medspa', h1='Medspas.',
  title='Website design for new medspas | Old Street Studio',
  desc='Websites for newly opened medspas: treatment menu, prices and online booking live before opening day. Four weeks from first call to launch.',
  lead='A website for your new medspa, with treatments, prices and booking live before opening day.',
  h2='A medspa site that books clients before the doors open.',
  items=['Treatment menu with prices and durations','Online booking connected to your booking tool','Provider pages with credentials and photos','Consent and intake forms linked from the booking step','Google listing set up with the same name, hours and services'],
  qa=[('Can clients book injectables online?','Yes. We connect your booking tool and set up each treatment as its own bookable service.'),('Do you write the treatment copy?','Yes. We write each treatment page with you in plain language, from the services you list.')],
  out='A medspa site that new clients trust before they walk in.', demo='aurelle', demoname='Aurelle Medspa'),
 dict(slug='iv-lounge-website-design', name='IV lounge', h1='IV lounges.',
  title='Website design for new IV lounges | Old Street Studio',
  desc='Websites for newly opened IV lounges: drip menu, prices, memberships and online booking live before opening day.',
  lead='A website for your new IV lounge, with your drip menu, prices and booking live before opening day.',
  h2='An IV lounge site that fills the chairs on week one.',
  items=['Drip menu with ingredients, prices and add-ons','Membership and package pages','Online booking connected to your booking tool','Mobile layouts for clients who book from their phone','Google listing set up with your hours and address'],
  qa=[('Can we sell memberships online?','Yes. We build a membership page and link it to your payment or booking tool.'),('Can we list mobile IV visits?','Yes. We add a service area page so clients see where you travel.')],
  out='An IV lounge site that looks established on opening day.', demo='halo-iv', demoname='Halo IV Lounge'),
 dict(slug='pilates-studio-website-design', name='Pilates studio', h1='Pilates studios.',
  title='Website design for new Pilates studios | Old Street Studio',
  desc='Websites for newly opened Pilates studios: class schedule, pricing, intro offers and online booking live before opening day.',
  lead='A website for your new Pilates studio, with your schedule, pricing and class booking live before opening day.',
  h2='A Pilates site that fills your first classes.',
  items=['Class schedule that books straight from the page','Pricing for drop-ins, packs and memberships','Intro offer page for new clients','Instructor pages with photos and bios','Google listing set up with your hours and address'],
  qa=[('Does the schedule connect to our booking software?','Yes. We connect the booking tool you already use and show the live schedule on your site.'),('Can we promote an intro offer?','Yes. We build a dedicated intro offer page and link it from your homepage.')],
  out='A Pilates site that new members find and book in one visit.', demo='stillwater', demoname='Stillwater Pilates'),
 dict(slug='wellness-studio-website-design', name='Wellness studio', h1='Wellness studios.',
  title='Website design for new wellness studios | Old Street Studio',
  desc='Websites for newly opened wellness studios, clinics and spas: services, prices and online booking live before opening day.',
  lead='A website for your new wellness studio, with services, prices and booking live before opening day.',
  h2='A wellness site that makes your first month busy.',
  items=['Service pages for each treatment, with prices','Practitioner pages with photos and bios','Online booking connected to your booking tool','Gift card and package pages','Google listing set up with your hours and address'],
  qa=[('We offer several services. Does each get a page?','Yes. Each service gets its own page, so clients and search engines find it by name.'),('Can you work with a small team?','Yes. Most of our clients are one to ten people, and we plan the launch around your opening date.')],
  out='A wellness site that new clients trust before they visit.', demo='verdant', demoname='Verdant Wellness'),
]
li = lambda xs: ''.join(f'<li>{x}</li>' for x in xs)
for n in N:
    t = base
    url = f"https://oldstreetstudio.com/{n['slug']}.html"
    t = t.replace('Website design for new businesses | Old Street Studio', n['title'])
    t = t.replace('A custom homepage and four inner pages, drawn in your brand and checked on phone and desktop.', n['desc'])
    t = t.replace('https://oldstreetstudio.com/design.html', url)
    t = t.replace('"name":"Design","item"', f'"name":"{n["name"]} websites","item"')
    t = t.replace('Design service page for Old Street Studio: what is included, how it works and answers to common questions.', n['desc'])
    t = t.replace('<a class="ul" href="services.html">Services</a> / Design', f'<a class="ul" href="services.html">Services</a> / {n["name"]} websites')
    t = t.replace('<span>Design.</span>', f'<span>{n["h1"]}</span>')
    t = t.replace('A custom homepage and four inner pages, drawn for your business and built for phones first.', n['lead'])
    t = t.replace('Design that looks like your brand on day one.', n['h2'])
    t = re.sub(r'(<h3 class="bd2 sh">Included</h3><ul>).*?(</ul>)', lambda m: m.group(1)+li(n['items'])+m.group(2), t, count=1, flags=re.S)
    t = t.replace('A site that new clients trust before they walk in.', n['out'])
    qa = ''.join(f'<div class="rv"><h3 class="bd2">{q}</h3><p>{a}</p></div>' for q,a in n['qa'])
    t = re.sub(r'(<div class="qa">).*?(</div></div></section><style>)', lambda m: m.group(1)+qa+m.group(2), t, count=1, flags=re.S)
    ld = [{"@context":"https://schema.org","@type":"Service","name":f"Website design for new {n['name'].lower()}s","serviceType":"Web design","provider":{"@type":"ProfessionalService","name":"Old Street Studio","url":"https://oldstreetstudio.com/"},"areaServed":"United States","description":n['desc'],"url":url},
          {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in n['qa']]}]
    t = t.replace('</head>', ''.join('<script type="application/ld+json">'+json.dumps(x,ensure_ascii=False)+'</script>' for x in ld)+'</head>', 1)
    sample = f'<section class="sec"><div class="wrap"><h2 class="bd2 hh">See a sample.</h2><p style="font-size:22px;max-width:640px;margin-bottom:24px">We built a sample site for a {n["name"].lower()} so you can click through it.</p><a class="btn" href="{n["demo"]}/index.html">Open the {n["demoname"]} website</a></div></section>'
    t = t.replace('<section class="c-ink sec">', sample+'<section class="c-ink sec">', 1)
    (root/f"{n['slug']}.html").write_text(t)
    print('wrote', n['slug'])
