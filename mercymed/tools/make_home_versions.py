"""Generate home-v01.html ... home-v10.html from index.html.

Each version keeps the warm family design (cream, orange, round photos, the sun and the dashed ring)
and gives Home its own hero plus one or two reworked sections. See variants.html for the list.

Usage, from the mercymed-site folder:  python tools/make_home_versions.py
"""
import io
import os
import re
import sys

root = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src = io.open(os.path.join(root, 'index.html'), encoding='utf-8').read()

head, rest = src.split('  <main id="main">\n', 1)
main_body, tail = rest.split('\n  </main>', 1)
secs = re.findall(r'    <section[\s\S]*?\n    </section>', main_body)
assert len(secs) == 8, len(secs)


def key(s):
    first = s.split('\n')[0]
    for k, mark in [('hero', 'class="hero"'), ('ages', 'ages-t'), ('help', 'id="help"'), ('book', 'id="book"'),
                    ('doctors', 'id="doctors"'), ('mobile', 'mc-t'), ('reviews', 'rev-t'), ('cta', 'cta-t')]:
        if mark in first:
            return k
    raise ValueError(first)


S = {key(s): s for s in secs}


def sub1(text, a, b):
    assert text.count(a) == 1, (a[:80], text.count(a))
    return text.replace(a, b)


def grab(pattern, text):
    m = re.search(pattern, text)
    assert m, pattern
    return m.group(0)


WA = 'https://wa.me/996770231813'
GIS = 'https://2gis.kg/bishkek/firm/70000001080819179'
HERO = S['hero']
RATING = grab(r'          <p class="rating-chip">.*\n', HERO)
H1 = grab(r'          <h1 id="hero-title".*\n', HERO)
SUB = grab(r'          <p data-i18n="home.hero.sub"></p>\n', HERO)
TEAM = grab(r'          <div class="team-proof">[\s\S]*?\n          </div>\n', HERO)
FACTS = grab(r'          <div class="fact-chips">[\s\S]*?\n          </div>\n', HERO)
FACES = grab(r'          <img class="hero-face hero-face--1"[\s\S]*?hero-sticker--2.*\n', HERO)
QUICK = '          <div class="quick-form" data-quick></div>\n'
SUN = '          <span class="sun" aria-hidden="true"></span>\n'
ACTIONS = ('          <div class="hero-actions">\n'
           '            <a class="btn btn--dark" href="#book"><span data-i18n="cta.request"></span><span data-icon="arrow"></span></a>\n'
           '            <a class="btn btn--light" href="' + WA + '" rel="noopener" target="_blank"><span data-i18n="cta.whatsapp"></span><span data-icon="arrow"></span></a>\n'
           '          </div>\n')
AGES_NORMAL = sub1(S['ages'], ' style="padding-top: 16px"', '')
MOBILE_NORMAL = sub1(S['mobile'], ' style="padding-top: 0"', '')
REVIEWS_PAGE = sub1(S['reviews'], 'class="section section--white"', 'class="section"')

DOCS = [('jw', 'jonathan-williams'), ('ip', 'irina-pak'), ('lm', 'lukas-meyer-landholt'), ('ny', 'nancy-yau'), ('ng', 'nabat-gasimova'),
        ('nd', 'nasyikat-dononbaeva'), ('ss', 'simbat-sadyrbaeva'), ('ma', 'mahabat-alieva'), ('ms', 'madison-smith')]


def hero_section(cls, copy, visual):
    return ('    <section class="hero ' + cls + '" aria-labelledby="hero-title">\n'
            '      <div class="wrap hero-grid">\n'
            '        <div class="hero-copy" data-enter>\n' + copy + '        </div>\n'
            + visual +
            '      </div>\n'
            '    </section>')


def visual(cls, inner):
    return '        <div class="hero-visual' + (' ' + cls if cls else '') + '">\n' + inner + '        </div>\n'


# ---------- V1: centred hero, big numbers, reviews up ----------
faces7 = ''.join(f'          <img src="assets/img/{f}.jpg" alt="" width="124" height="124">\n'
                 for _, f in [DOCS[1], DOCS[6], DOCS[3], DOCS[0], DOCS[5], DOCS[2], DOCS[7]])
V1_HERO = ('    <section class="hero v1-hero" aria-labelledby="hero-title">\n'
           '      <span class="v1-ring" aria-hidden="true"></span>\n'
           '      <div class="wrap v1-inner" data-enter>\n'
           + RATING + H1 + SUB + ACTIONS +
           '          <div class="v1-faces">\n' + faces7 + '          </div>\n'
           '          <p class="v1-note"><strong data-i18n="home.hero.team"></strong><span data-i18n="home.hero.langs"></span></p>\n'
           '      </div>\n'
           '      <span class="sun" aria-hidden="true"></span>\n'
           '    </section>')
V1_TRUST = '''    <div class="v-trust">
      <div class="wrap v-trust-row">
        <div class="v-trust-item"><b class="v-num">5.0<span aria-hidden="true">★</span></b><small data-i18n="v.n1.d"></small></div>
        <div class="v-trust-item"><b class="v-num">10</b><small data-i18n="v.n2.d"></small></div>
        <div class="v-trust-item"><b class="v-num">6</b><small data-i18n="v.n3.d"></small></div>
        <div class="v-trust-item"><b class="v-num">10+</b><small data-i18n="v.n4.d"></small></div>
      </div>
    </div>'''

# ---------- V2: orange brand panel, mission and vision, age timeline ----------
V2_HERO = ('    <section class="hero v2-hero" aria-labelledby="hero-title">\n'
           '      <div class="wrap">\n'
           '        <div class="v2-panel">\n'
           '          <div class="hero-copy" data-enter>\n'
           '          <div class="v2-badge"><img src="assets/img/mercymed-logo.png" alt="MercyMed" width="150" height="129"></div>\n'
           + RATING + H1 + SUB + TEAM +
           '          </div>\n'
           '          <div>\n' + QUICK + '          </div>\n'
           '          <span class="v2-sun" aria-hidden="true"></span>\n'
           '          <div class="v-stripe" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>\n'
           '        </div>\n'
           '      </div>\n'
           '    </section>')
V2_VALUES = '''    <section class="section section--white" aria-labelledby="v2-mission">
      <div class="wrap v2-values">
        <article><h2 id="v2-mission" data-i18n="ab.mission.t"></h2><p data-i18n="ab.mission.d"></p></article>
        <article><h2 data-i18n="ab.vision.t"></h2><p data-i18n="ab.vision.d"></p></article>
        <a class="btn btn--light" href="about.html"><span data-i18n="v.brand.cta"></span><span data-icon="arrow"></span></a>
      </div>
    </section>'''
V2_AGES = AGES_NORMAL.replace('<div class="ages">', '<ol class="v2-timeline">').replace('<article class="age">', '<li>').replace('</article>', '</li>')
V2_AGES = re.sub(r'(</li>)\n        </div>', r'\1\n        </ol>', V2_AGES)
assert V2_AGES.count('<li>') == 5 and '</ol>' in V2_AGES

# ---------- V3: photo hero, booking next, large mobile-clinic photo ----------
V3_HERO = hero_section('v3-hero', RATING + H1 + SUB + ACTIONS + TEAM + FACTS, visual('', '''          <div class="v-collage">
            <img src="assets/img/audiometry.jpg" alt="" width="681" height="293">
            <img src="assets/img/irina-pak.jpg" alt="" width="373" height="353">
            <img src="assets/img/lukas-meyer-landholt.jpg" alt="" width="373" height="358">
          </div>
          <span class="v-float v-float--1"><span><b data-i18n="doc.ip.n"></b><small data-i18n="doc.ip.r"></small></span></span>
          <span class="v-float v-float--2"><span><b data-i18n="doc.lm.n"></b><small data-i18n="doc.lm.r"></small></span></span>
''' + SUN))
V3_MC = '''    <section class="section" aria-labelledby="mc-t" style="padding-top: 0">
      <div class="wrap">
        <div class="v3-mc">
          <img src="assets/img/mobile-clinic.jpg" alt="" width="1068" height="1093" loading="lazy">
          <div class="v3-mc-card">
            <h2 id="mc-t" data-i18n="mobile.title"></h2>
            <svg class="squiggle" viewBox="0 0 220 18" fill="none" aria-hidden="true"><path d="M2 12 C 20 2, 38 2, 56 10 S 92 18, 110 10 S 146 2, 164 10 S 200 18, 218 8" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>
            <p data-i18n="mobile.body"></p>
            <div><a class="btn btn--dark" href="mobile-clinics.html"><span data-i18n="cta.aboutMobile"></span><span data-icon="arrow"></span></a></div>
          </div>
        </div>
      </div>
    </section>'''

# ---------- V4: booking steps in the hero, booking next, sticky bar ----------
V4_STEPS = ('          <ol class="v4-steps">\n'
            + ''.join(f'            <li><span class="v4-num">{n}</span><div><b data-i18n="v.how.{n}"></b><small data-i18n="v.how.{n}.d"></small></div></li>\n' for n in (1, 2, 3))
            + '          </ol>\n')
V4_HERO = hero_section('v4-hero', RATING + H1 + SUB + V4_STEPS, visual('', FACES + QUICK + SUN))
BAR = '''  <div class="v-bar">
    <div class="wrap v-bar-row">
      <p data-i18n="v.bar.t"></p>
      <div class="v-bar-actions">
        <a class="btn btn--sm" href="#book"><span data-i18n="cta.request"></span><span data-icon="arrow"></span></a>
        <a class="btn btn--sm btn--wa" href="''' + WA + '''" rel="noopener" target="_blank"><span data-i18n="cta.whatsapp"></span></a>
      </div>
    </div>
  </div>
'''

# ---------- V5: service tiles in the hero ----------
TILES = [('pediatrics', 'audiometry.jpg', 681, 293), ('family', 'nasyikat-dononbaeva.jpg', 336, 368), ('womens', 'simbat-sadyrbaeva.jpg', 371, 355),
         ('tests', 'ultrasound.jpg', 373, 355), ('checkup', 'eye-chart.jpg', 633, 484)]
tiles = ''.join(f'            <a class="v5-tile" href="book.html?service={s}" data-service="{s}"><img src="assets/img/{img}" alt="" width="{w}" height="{h}"><b data-i18n="opt.{s}"></b></a>\n'
                for s, img, w, h in TILES)
tiles += '            <a class="v5-tile v5-tile--icon" href="book.html?service=home" data-service="home"><span class="v5-icon" data-icon="home"></span><span><b data-i18n="opt.home"></b><small data-i18n="opt.home.d"></small></span></a>\n'
V5_HERO = hero_section('v5-hero', RATING + H1 + SUB + TEAM + FACTS, visual('v5-visual', (
    '          <div class="v5-head"><h2 data-i18n="qf.q"></h2><a class="link-arrow" href="services.html"><span data-i18n="cta.allServices"></span><span data-icon="arrow"></span></a></div>\n'
    '          <div class="v5-grid">\n' + tiles + '          </div>\n' + SUN)))

# ---------- V6: doctor wall in the hero, doctors strip ----------
wall = ''.join(f'          <a class="v6-face" href="book.html?doctor={i}" data-doctor="{i}"><img src="assets/img/{f}.jpg" alt="" width="150" height="150"><span class="v6-name"><b data-i18n="doc.{i}.n"></b><small data-i18n="doc.{i}.r"></small></span></a>\n'
               for i, f in DOCS)
V6_HERO = hero_section('v6-hero', RATING + H1 + SUB + ACTIONS + FACTS, visual('v6-wall', wall + '          <p class="v6-hint" data-i18n="v.wall.hint"></p>\n' + SUN))
DOC_STRIP = '''    <section class="section" id="doctors" aria-labelledby="docs-t">
      <div class="wrap">
        <div class="section-head">
          <div><h2 id="docs-t" data-i18n-html="docs.title"></h2><p data-i18n="docs.sub"></p></div>
          <div class="v-strip-head">
            <a class="link-arrow" href="doctors.html"><span data-i18n="cta.meetTeam"></span><span data-icon="arrow"></span></a>
            <div class="v-strip-nav"><button type="button" data-strip="-1" data-i18n-attr="aria-label:v.prev"><span data-icon="arrow"></span></button><button type="button" data-strip="1" data-i18n-attr="aria-label:v.next"><span data-icon="arrow"></span></button></div>
          </div>
        </div>
        <div class="v-strip"><div class="doc-grid" data-doctors-page></div></div>
      </div>
    </section>'''

# ---------- V7: compact ----------
AGES_CHIPS = '          <div class="v-ages"><b data-i18n="v.ages.for"></b><span data-i18n="ages.newborns"></span><span data-i18n="ages.children"></span><span data-i18n="ages.teens"></span><span data-i18n="ages.parents"></span><span data-i18n="ages.grand"></span></div>\n'
V7_HERO = sub1(HERO, FACTS, AGES_CHIPS + FACTS)
V7_DOCS = ('    <section class="section" id="doctors" aria-labelledby="docs-t">\n'
           '      <div class="wrap">\n'
           '        <div class="section-head"><div><h2 id="docs-t" data-i18n-html="docs.title"></h2><p data-i18n="docs.sub"></p></div><a class="link-arrow" href="doctors.html"><span data-i18n="cta.meetTeam"></span><span data-icon="arrow"></span></a></div>\n'
           '        <ul class="v7-docs">\n'
           + ''.join(f'          <li><a href="book.html?doctor={i}" data-doctor="{i}"><img src="assets/img/{f}.jpg" alt="" width="96" height="96" loading="lazy"><b data-i18n="doc.{i}.n"></b><small data-i18n="doc.{i}.r"></small></a></li>\n' for i, f in DOCS)
           + '        </ul>\n'
           '      </div>\n'
           '    </section>')
V7_MC = '''    <section class="section" aria-labelledby="mc-t" style="padding-top: 0">
      <div class="wrap">
        <div class="v7-mc">
          <img src="assets/img/mobile-clinic.jpg" alt="" width="150" height="150" loading="lazy">
          <div><h2 id="mc-t" data-i18n="mobile.title"></h2><p data-i18n="mobile.body"></p></div>
          <a class="btn btn--light" href="mobile-clinics.html"><span data-i18n="cta.aboutMobile"></span><span data-icon="arrow"></span></a>
        </div>
      </div>
    </section>'''
V7_CTA = sub1(S['cta'], '            <p data-i18n="cta.sub"></p>\n',
              '            <p data-i18n="cta.sub"></p>\n            <div class="v-cta-reviews"><span data-i18n="v.rating"></span><span data-i18n="rev.1"></span><span data-i18n="rev.2"></span><span data-i18n="rev.3"></span><span data-i18n="rev.4"></span></div>\n')

# ---------- V8: why checklist in the hero, dark story band ----------
V8_WHY = ('          <div class="v8-why">\n'
          '            <b data-i18n="v.why.title"></b>\n'
          '            <ul>\n'
          + ''.join(f'              <li><span data-icon="check"></span><span data-i18n="ab.b{n}.t"></span></li>\n' for n in (1, 2, 3, 4))
          + '            </ul>\n'
          '          </div>\n')
V8_HERO = sub1(HERO, FACTS, V8_WHY)
V8_STORY = '''    <section class="v8-story" aria-labelledby="story-t">
      <div class="wrap v8-story-grid">
        <div class="v8-story-copy">
          <h2 id="story-t" data-i18n="mp.story.title"></h2>
          <p data-i18n="ab.mission.d"></p>
          <ul class="v8-facts">
            <li><b data-i18n="mp.f1"></b><span data-i18n="mp.f1.d"></span></li>
            <li><b data-i18n="mp.f2"></b><span data-i18n="mp.f2.d"></span></li>
            <li><b data-i18n="mp.f3"></b><span data-i18n="mp.f3.d"></span></li>
          </ul>
          <div class="hero-actions"><a class="btn" href="mobile-clinics.html"><span data-i18n="cta.aboutMobile"></span><span data-icon="arrow"></span></a><a class="link-arrow" href="about.html"><span data-i18n="v.brand.cta"></span><span data-icon="arrow"></span></a></div>
        </div>
        <div class="v8-photo"><img src="assets/img/mobile-clinic.jpg" alt="" width="1068" height="1093" loading="lazy"></div>
      </div>
    </section>'''

# ---------- V9: visit card with live status, two-column FAQ ----------
V9_CARD = '''          <div class="v9-card">
            <p class="v9-status" data-open-status><span class="v9-dot" aria-hidden="true"></span><span data-status-text></span></p>
            <h2 data-i18n="v.visit.title"></h2>
            <ul class="v9-list">
              <li><span data-icon="pin"></span><div><b data-i18n="fact.address"></b><small data-i18n="ct.addr.n"></small></div></li>
              <li><span data-icon="clock"></span><div><b data-i18n="nav.phoneHours"></b><small data-i18n="ct.hours.n"></small></div></li>
              <li><span data-icon="check"></span><div><b data-i18n="fact.parking"></b><small data-i18n="ct.access.d"></small></div></li>
            </ul>
            <div class="v9-actions"><a class="btn btn--dark" href="#book"><span data-i18n="cta.request"></span><span data-icon="arrow"></span></a><a class="btn btn--light" href="''' + GIS + '''" rel="noopener" target="_blank"><span data-i18n="cta.openMap"></span><span data-icon="arrow"></span></a></div>
            <p class="v9-phone"><a href="tel:+996770231813">+996 770 23 18 13</a> · <a href="''' + WA + '''" rel="noopener" target="_blank">WhatsApp</a></p>
          </div>
'''
V9_HERO = hero_section('v9-hero', RATING + H1 + SUB + TEAM + FACTS, visual('', FACES + V9_CARD + SUN))


def faq(n):
    o = ' open' if n == 1 else ''
    return f'            <details{o}><summary><span data-i18n="faq.q{n}"></span><span class="plus" data-icon="plus"></span></summary><p data-i18n="faq.a{n}"></p></details>\n'


V9_FAQ = ('    <section class="section section--white" aria-labelledby="faq-t">\n'
          '      <div class="wrap">\n'
          '        <div class="section-head"><h2 id="faq-t" data-i18n="faq.title"></h2><a class="link-arrow" href="contact.html"><span data-i18n="nav.contact"></span><span data-icon="arrow"></span></a></div>\n'
          '        <div class="v9-faq">\n'
          '          <div class="faq">\n' + faq(1) + faq(3) + faq(5) + '          </div>\n'
          '          <div class="faq">\n' + faq(2) + faq(4) + faq(6) + '          </div>\n'
          '        </div>\n'
          '      </div>\n'
          '    </section>')

# ---------- V10: greeting bubbles switch the language ----------
V10_BUBBLES = '''          <div class="lang-switch v10-bubbles" role="group" data-i18n-attr="aria-label:nav.lang">
            <button type="button" data-lang="ky" lang="ky" aria-pressed="false"><span class="v10-hi">Саламатсызбы!</span><small>Кыргызча</small></button>
            <button type="button" data-lang="ru" lang="ru" aria-pressed="false"><span class="v10-hi">Здравствуйте!</span><small>Русский</small></button>
            <button type="button" data-lang="en" lang="en" aria-pressed="false"><span class="v10-hi">Hello!</span><small>English</small></button>
          </div>
          <p class="v10-cap"><span lang="ky">Тилди тандаңыз</span> · <span lang="ru">Выберите язык</span> · <span lang="en">Choose your language</span></p>
'''
V10_HERO = hero_section('v10-hero', RATING + H1 + SUB + ACTIONS + TEAM + FACTS, visual('', FACES + V10_BUBBLES + SUN))
LANG_BAND = '''    <section class="section" aria-labelledby="lang-t">
      <div class="wrap v-lang-band">
        <div>
          <h2 id="lang-t" data-i18n-html="v.lang.title"></h2>
          <p data-i18n="faq.a4"></p>
          <div><a class="btn btn--dark" href="#book"><span data-i18n="v.lang.cta"></span><span data-icon="arrow"></span></a></div>
        </div>
        <ul class="v-lang-chips">
          <li class="is-daily" lang="ky">Кыргызча</li><li class="is-daily" lang="ru">Русский</li><li class="is-daily" lang="en">English</li><li lang="zh">中文</li><li lang="de">Deutsch</li><li lang="fr">Français</li>
        </ul>
      </div>
    </section>'''

# ---------- page order per version ----------
V = {
    1: [V1_HERO, V1_TRUST, REVIEWS_PAGE, S['help'], AGES_NORMAL, S['book'], S['doctors'], S['mobile'], S['cta']],
    2: [V2_HERO, V2_VALUES, V2_AGES, S['help'], S['book'], S['doctors'], S['mobile'], S['reviews'], S['cta']],
    3: [V3_HERO, S['book'], AGES_NORMAL, S['help'], S['doctors'], V3_MC, S['reviews'], S['cta']],
    4: [V4_HERO, S['book'], AGES_NORMAL, S['help'], S['doctors'], S['mobile'], S['reviews'], S['cta']],
    5: [V5_HERO, S['book'], AGES_NORMAL, S['doctors'], S['mobile'], S['reviews'], S['cta']],
    6: [V6_HERO, S['help'], DOC_STRIP, S['book'], AGES_NORMAL, S['mobile'], S['reviews'], S['cta']],
    7: [V7_HERO, S['help'], S['book'], V7_DOCS, V7_MC, V7_CTA],
    8: [V8_HERO, S['ages'], S['help'], V8_STORY, S['book'], S['doctors'], S['reviews'], S['cta']],
    9: [V9_HERO, S['ages'], S['help'], S['book'], S['doctors'], V9_FAQ, MOBILE_NORMAL, S['reviews'], S['cta']],
    10: [V10_HERO, S['ages'], S['help'], LANG_BAND, S['book'], S['doctors'], S['mobile'], S['reviews'], S['cta']],
}

head2 = sub1(head, '  <link rel="stylesheet" href="assets/css/site.css">\n', '  <link rel="stylesheet" href="assets/css/site.css">\n  <link rel="stylesheet" href="assets/css/variants.css">\n')
for n, parts in V.items():
    h = sub1(head2, '<body data-page="home" data-title="title.home">', f'<body data-page="home" data-title="title.home" data-variant="{n}">')
    t = tail
    if n == 4:
        t = sub1(t, '\n  <div id="site-footer"></div>', '\n' + BAR + '  <div id="site-footer"></div>')
    t = sub1(t, '  <script src="assets/js/app.js"></script>\n', '  <script src="assets/js/app.js"></script>\n  <script src="assets/js/variants.js"></script>\n')
    out = (h + f'  <!-- Home version {n} of 10. Generated by tools/make_home_versions.py from index.html; see variants.html for what changed. -->\n'
           '  <main id="main">\n' + '\n\n'.join(parts) + '\n  </main>' + t)
    io.open(os.path.join(root, f'home-v{n:02d}.html'), 'w', encoding='utf-8', newline='\n').write(out)
    print(n, len(out))
