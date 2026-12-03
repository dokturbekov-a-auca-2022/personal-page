/* MercyMed site behaviour: shared header and footer, language switcher, panels, doctors, services and the booking flow.
   Nothing here sends or stores patient data. Only the chosen site language is remembered in this browser. */
(function () {
  'use strict';

  /* ---------- Icons (Lucide, ISC licence) ---------- */
  const P = {
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    pin: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    stethoscope: '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
    baby: '<path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>',
    venus: '<path d="M12 15v7"/><path d="M9 19h6"/><circle cx="12" cy="9" r="6"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    flask: '<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.6a1 1 0 0 0 .9 1.4h12.8a1 1 0 0 0 .9-1.4l-5.1-10.2a2 2 0 0 1-.2-.9V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M12 17.5s-3.5-2-3.5-4.2A1.8 1.8 0 0 1 12 12.3a1.8 1.8 0 0 1 3.5 1C15.5 15.5 12 17.5 12 17.5z"/>',
    physio: '<circle cx="16" cy="4" r="1"/><path d="m18 19 1-7-6 1"/><path d="m5 8 3-3 5.5 3-2.4 3.5"/><path d="M4.2 14.5a5 5 0 0 0 6.9 6"/><path d="M13.8 17.5a5 5 0 0 0-6.9-6"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    eye: '<path d="M2.1 12.3a1 1 0 0 1 0-.7 10.8 10.8 0 0 1 19.8 0 1 1 0 0 1 0 .7 10.8 10.8 0 0 1-19.8 0"/><circle cx="12" cy="12" r="3"/>',
    ekg: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    lungs: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/><path d="M3.2 12h6.3l.5-1 2 4.5 2-7 1.5 3.5h5.3"/>',
    building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
    cap: '<path d="M21.4 10.9a1 1 0 0 0 0-1.8l-8.6-3.9a2 2 0 0 0-1.7 0L2.6 9.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.7 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.6a1 1 0 0 0-.2-.6l-3.5-4.4a1 1 0 0 0-.8-.4H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'
  };
  const icon = (name, cls) => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name] || ''}</svg>`;

  /* ---------- Data ---------- */
  const IMG = 'assets/img/';
  const DOCTORS = [
    { id: 'jw', photo: 'jonathan-williams.jpg', tags: ['children'], services: ['pediatrics', 'checkup'] },
    { id: 'ip', photo: 'irina-pak.jpg', tags: ['children', 'adults'], services: ['pediatrics', 'family', 'checkup', 'home', 'notsure', 'tests'] },
    { id: 'lm', photo: 'lukas-meyer-landholt.jpg', tags: ['children'], services: ['pediatrics'] },
    { id: 'ny', photo: 'nancy-yau.jpg', tags: ['children'], services: ['pediatrics'] },
    { id: 'ng', photo: 'nabat-gasimova.jpg', tags: ['children'], services: ['pediatrics'] },
    { id: 'nd', photo: 'nasyikat-dononbaeva.jpg', tags: ['adults'], services: ['family', 'checkup', 'home', 'notsure', 'tests'] },
    { id: 'ss', photo: 'simbat-sadyrbaeva.jpg', tags: ['women'], services: ['womens'] },
    { id: 'ma', photo: 'mahabat-alieva.jpg', tags: ['women'], services: ['womens'] },
    { id: 'ms', photo: 'madison-smith.jpg', tags: ['therapy'], services: ['physio'] },
    { id: 'ni', photo: null, initials: 'NI', tags: ['therapy'], services: [], bookService: 'tests' }
  ];
  const OPTIONS = [
    { id: 'family', icon: 'stethoscope' }, { id: 'pediatrics', icon: 'baby' }, { id: 'womens', icon: 'venus' }, { id: 'checkup', icon: 'clipboard' },
    { id: 'tests', icon: 'flask' }, { id: 'home', icon: 'home' }, { id: 'physio', icon: 'physio' }, { id: 'notsure', icon: 'help' }
  ];
  const QUICK = ['family', 'pediatrics', 'womens', 'checkup', 'tests', 'notsure'];
  const PANELS = [
    { id: 'pediatrics', img: 'audiometry.jpg', icon: 'baby', book: 'pediatrics' },
    { id: 'family', img: 'nasyikat-dononbaeva.jpg', icon: 'stethoscope', book: 'family' },
    { id: 'womens', img: 'simbat-sadyrbaeva.jpg', icon: 'venus', book: 'womens' },
    { id: 'tests', img: 'ultrasound.jpg', icon: 'flask', book: 'tests' },
    { id: 'checkups', img: 'eye-chart.jpg', icon: 'clipboard', book: 'checkup' }
  ];
  // Services page: one card per service. img = photo, else a coloured icon tile. docs = who you may see (only where the role clearly matches).
  const SERVICES = [
    { id: 'family', g: 'g1', icon: 'stethoscope', img: 'irina-pak.jpg', tags: ['adults'], docs: ['ip', 'nd'], book: 'family' },
    { id: 'pediatrics', g: 'g1', icon: 'baby', img: 'audiometry.jpg', tags: ['children'], docs: ['jw', 'ip', 'ny', 'ng', 'lm'], book: 'pediatrics' },
    { id: 'pedspec', g: 'g1', icon: 'heart', tile: 'var(--orange-1)', tags: ['children'], docs: [], book: 'pediatrics' },
    { id: 'internal', g: 'g1', icon: 'lungs', img: 'nasyikat-dononbaeva.jpg', tags: ['adults'], docs: ['nd'], book: 'family' },
    { id: 'gyn', g: 'g1', icon: 'venus', img: 'simbat-sadyrbaeva.jpg', tags: ['women'], docs: ['ss'], book: 'womens' },
    { id: 'ultrasound', g: 'g2', icon: 'scan', img: 'ultrasound.jpg', tags: ['tests', 'women'], docs: ['ni'], book: 'tests' },
    { id: 'ekg', g: 'g2', icon: 'ekg', tile: 'var(--orange)', tags: ['tests', 'adults'], docs: [], book: 'tests' },
    { id: 'lab', g: 'g2', icon: 'flask', img: 'laboratory.jpg', tags: ['tests'], docs: [], book: 'tests' },
    { id: 'vision', g: 'g2', icon: 'eye', img: 'eye-chart.jpg', tags: ['tests', 'children'], docs: [], book: 'tests' },
    { id: 'checkups', g: 'g3', icon: 'clipboard', img: 'stethoscope.jpg', tags: ['docs', 'children', 'adults'], docs: [], book: 'checkup' },
    { id: 'certs', g: 'g3', icon: 'file', tile: 'var(--ink)', tags: ['docs'], docs: [], book: 'checkup' },
    { id: 'home', g: 'g4', icon: 'home', tile: 'var(--orange-4)', tags: ['home', 'adults'], docs: [], book: 'home' },
    { id: 'physio', g: 'g4', icon: 'physio', img: 'madison-smith.jpg', tags: ['adults'], docs: ['ms'], book: 'physio' },
    { id: 'birth', g: 'g4', icon: 'heart', img: 'mahabat-alieva.jpg', tags: ['women'], docs: ['ma'], book: 'womens' }
  ];
  const SVC_GROUPS = ['g1', 'g2', 'g3', 'g4'];
  const SVC_FILTERS = ['all', 'children', 'adults', 'women', 'tests', 'docs', 'home'];
  const LINKS = { phone: 'tel:+996770231813', phoneText: '+996 770 23 18 13', wa: 'https://wa.me/996770231813', ig: 'https://www.instagram.com/mercymed.kg/', gis: 'https://2gis.kg/bishkek/firm/70000001080819179' };
  const LANGS = [['en', 'EN', 'English'], ['ru', 'RU', 'Русский'], ['ky', 'KY', 'Кыргызча']];

  /* ---------- Language ---------- */
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } } };
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang') || store.get('mm-lang') || 'en';
  if (!window.I18N[lang]) lang = 'en';
  const t = (key, vars) => { let s = (window.I18N[lang] && window.I18N[lang][key]) ?? window.I18N.en[key] ?? key; if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace('{' + k + '}', v); return s; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const renderers = [];

  function applyText(root = document) {
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-attr]').forEach(el => el.dataset.i18nAttr.split(';').forEach(pair => { const [a, k] = pair.split(':'); if (a && k) el.setAttribute(a.trim(), t(k.trim())); }));
  }
  const siteFolder = new URL('./', location.href);
  function localizeLink(link) {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    const target = new URL(href, location.href);
    if (!target.href.startsWith(siteFolder.href) || !target.pathname.endsWith('.html')) return;
    if (target.searchParams.get('lang') === lang) return;
    target.searchParams.set('lang', lang);
    link.href = target.href;
  }
  function localizeLinks(root) {
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.matches('a[href]')) localizeLink(root);
    root.querySelectorAll('a[href]').forEach(localizeLink);
  }
  function setLang(next, fromUser) {
    if (!window.I18N[next]) return;
    lang = next;
    if (fromUser) {
      store.set('mm-lang', next);
      const current = new URL(location.href);
      current.searchParams.set('lang', next);
      try { history.replaceState(history.state, '', current.href); } catch { /* file preview may restrict history changes */ }
    }
    document.documentElement.lang = next;
    applyText();
    renderers.forEach(fn => fn());
    localizeLinks(document.documentElement);
    const key = document.body.dataset.title; if (key) document.title = t(key) + ' — MercyMed';
    const md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', t('meta.desc'));
    document.querySelectorAll('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }
  const langSwitch = (full) => `<div class="lang-switch" role="group" data-i18n-attr="aria-label:nav.lang">${LANGS.map(([code, short, name]) => `<button type="button" data-lang="${code}" lang="${code}" aria-label="${name}" aria-pressed="false">${full ? name : short}</button>`).join('')}</div>`;

  /* ---------- Header and footer ---------- */
  const page = document.body.dataset.page || 'home';
  const hasWizard = !!document.querySelector('[data-wizard]');
  const NAV = [['services', 'services.html'], ['doctors', 'doctors.html'], ['book', 'book.html'], ['mobile', 'mobile-clinics.html'], ['about', 'about.html'], ['contact', 'contact.html']];
  const navLinks = (cls) => NAV.map(([k, href]) => `<a href="${href}"${page === k ? ' aria-current="page"' : ''} data-i18n="nav.${k}"${cls ? ` class="${cls}"` : ''}></a>`).join('');
  const bookHref = hasWizard ? '#book' : 'book.html';

  function renderHeader() {
    const host = document.getElementById('site-header'); if (!host) return;
    host.outerHTML = `
<a class="skip-link" href="#main" data-i18n="nav.skip"></a>
<div class="util"><div class="wrap">
  <div class="util-left"><span class="util-item">${icon('pin')}<span data-i18n="family.identity"></span></span></div>
  <div class="util-right"><a class="util-item" href="contact.html">${icon('message')}<span data-i18n="family.reception"></span></a><a class="util-item" href="${LINKS.ig}" rel="noopener" target="_blank">${icon('camera')}<span>Instagram</span></a><span class="proto" data-i18n="util.proto"></span></div>
</div></div>
<header class="site-header"><div class="wrap header-row">
  <a class="brand" href="index.html" data-i18n-attr="aria-label:nav.homeLink"><img src="${IMG}mercymed-logo.png" alt="MercyMed" width="98" height="84"></a>
  <nav class="pill-nav" data-i18n-attr="aria-label:nav.main">${navLinks()}</nav>
  <div class="header-actions">
    ${langSwitch(false)}
    <a class="btn" href="${bookHref}"><span data-i18n="cta.request"></span>${icon('arrow')}</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu">${icon('menu')}<span data-i18n="nav.menu"></span></button>
  </div>
</div></header>
<div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" data-i18n-attr="aria-label:nav.menu" hidden>
  <div class="mobile-menu-top"><img src="${IMG}mercymed-logo.png" alt="MercyMed" width="70" height="60"><button class="menu-btn menu-close" type="button" style="display:inline-flex">${icon('x')}<span data-i18n="nav.close"></span></button></div>
  <nav data-i18n-attr="aria-label:nav.main"><a href="index.html"${page === 'home' ? ' aria-current="page"' : ''}><span data-i18n="nav.home"></span>${icon('arrow')}</a>${NAV.map(([k, href]) => `<a href="${href}"${page === k ? ' aria-current="page"' : ''}><span data-i18n="nav.${k}"></span>${icon('arrow')}</a>`).join('')}</nav>
  ${langSwitch(true)}
  <a class="btn btn--block" href="${bookHref}"><span data-i18n="cta.request"></span>${icon('arrow')}</a>
  <a class="btn btn--light btn--block" href="${LINKS.phone}">${icon('phone')}<span>${LINKS.phoneText}</span></a>
</div>`;
  }

  function renderFooter() {
    const host = document.getElementById('site-footer'); if (!host) return;
    const li = (key, href) => `<li><a href="${href}" data-i18n="${key}"></a></li>`;
    host.outerHTML = `
<footer class="site-footer"><div class="wrap">
  <div class="footer-grid">
    <div class="footer-brand">
      <img src="${IMG}mercymed-logo.png" alt="MercyMed" width="128" height="110">
      <p data-i18n="footer.desc"></p>
      <div class="socials"><a href="${LINKS.ig}" rel="noopener" target="_blank">${icon('camera')}Instagram</a><a href="${LINKS.wa}" rel="noopener" target="_blank">${icon('message')}WhatsApp</a><a href="${LINKS.gis}" rel="noopener" target="_blank">${icon('pin')}2GIS</a></div>
    </div>
    <div class="footer-col"><h2 data-i18n="footer.services"></h2><ul>${['family', 'pediatrics', 'gyn', 'ultrasound', 'checkups', 'home'].map(k => li('svc.' + k, 'services.html')).join('')}</ul></div>
    <div class="footer-col"><h2 data-i18n="footer.clinic"></h2><ul>${li('nav.doctors', 'doctors.html')}${li('nav.book', 'book.html')}${li('nav.mobile', 'mobile-clinics.html')}${li('footer.companies', 'about.html#companies')}${li('nav.about', 'about.html')}</ul></div>
    <div class="footer-col"><h2 data-i18n="footer.visit"></h2><ul><li data-i18n="footer.addr1"></li><li data-i18n="footer.addr2"></li><li data-i18n="footer.hours"></li><li data-i18n="footer.lab"></li><li data-i18n="footer.access"></li></ul></div>
    <div class="footer-col"><h2 data-i18n="footer.contact"></h2><ul><li><a href="${LINKS.phone}">${LINKS.phoneText}</a></li><li><a href="${LINKS.wa}" rel="noopener" target="_blank">WhatsApp</a></li><li><a href="${LINKS.ig}" rel="noopener" target="_blank">@mercymed.kg</a></li><li><a href="${LINKS.gis}" rel="noopener" target="_blank" data-i18n="footer.reviews"></a></li><li data-i18n="footer.pay"></li></ul></div>
  </div>
  <div class="footer-bottom"><div><span data-i18n="footer.copy"></span> <span data-i18n="footer.review"></span></div>${langSwitch(false)}</div>
</div></footer>`;
  }

  function wireHeader() {
    const header = document.querySelector('.site-header');
    const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    const menu = document.getElementById('mobile-menu'); const openBtn = document.querySelector('.header-actions .menu-btn'); const closeBtn = menu && menu.querySelector('.menu-close');
    if (!menu || !openBtn) return;
    const open = () => { menu.hidden = false; menu.classList.add('is-open'); openBtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; closeBtn.focus(); };
    const close = () => { menu.classList.remove('is-open'); menu.hidden = true; openBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; openBtn.focus(); };
    openBtn.addEventListener('click', open); closeBtn.addEventListener('click', close);
    menu.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { if (a.getAttribute('href').startsWith('#')) close(); }));
  }

  /* ---------- Shared bits ---------- */
  const docName = d => t(`doc.${d.id}.n`);
  const docRole = d => t(`doc.${d.id}.r`);
  const docAvatar = (d, size) => d.photo ? `<img src="${IMG}${d.photo}" alt="${esc(t('doc.photo', { name: docName(d) }))}" width="${size}" height="${size}" loading="lazy">` : `<span class="initials" aria-hidden="true">${d.initials}</span>`;
  const bookLink = (q) => 'book.html' + (q ? '?' + q : '');

  function doctorCard(d) {
    const href = d.bookService ? `book.html?service=${d.bookService}` : `book.html?doctor=${d.id}`;
    return `<div class="doctor" data-tags="${d.tags.join(' ')}"><div class="doctor-ring">${docAvatar(d, 168)}</div><div class="tag"><b>${esc(docName(d))}</b><span>${esc(docRole(d))}</span></div><a class="btn btn--sm" href="${href}" data-doctor="${d.bookService ? '' : d.id}" data-service="${d.bookService || ''}">${esc(t('cta.requestShort'))}</a></div>`;
  }

  /* ---------- Doctors (home and doctors page) ---------- */
  function mountDoctors() {
    document.querySelectorAll('[data-doctors]').forEach(host => {
      const all = host.dataset.doctors === 'all';
      let filter = 'all';
      const filters = host.parentElement.querySelector('[data-filters]');
      const draw = () => {
        const list = DOCTORS.filter(d => (all || d.photo) && (filter === 'all' || d.tags.includes(filter)));
        host.innerHTML = list.map(doctorCard).join('');
        if (filters) filters.innerHTML = ['all', 'children', 'adults', 'women', 'therapy'].map(f => `<button type="button" class="chip" data-filter="${f}" aria-pressed="${f === filter}">${esc(t('filter.' + f))}</button>`).join('');
      };
      if (filters) filters.addEventListener('click', e => { const b = e.target.closest('[data-filter]'); if (!b) return; filter = b.dataset.filter; draw(); });
      draw(); renderers.push(draw);
    });
  }

  /* ---------- Doctors page (large cards, filters with counts, search) ---------- */
  const HELPS = { pediatrics: 'opt.pediatrics', family: 'opt.family', checkup: 'opt.checkup', home: 'opt.home', womens: 'opt.womens', physio: 'opt.physio', tests: 'opt.tests' };
  function mountDoctorsPage() {
    const host = document.querySelector('[data-doctors-page]'); if (!host) return;
    const chipsHost = document.querySelector('[data-doc-filters]');
    const countHost = document.querySelector('[data-doc-count]');
    const search = document.getElementById('doc-q');
    const FILTERS = ['all', 'children', 'adults', 'women', 'therapy'];
    let filter = 'all';
    const helps = d => d.id === 'ni' ? [t('svc.ultrasound')] : d.services.filter(s => HELPS[s]).slice(0, 3).map(s => t(HELPS[s]));
    const hay = d => (docName(d) + ' ' + docRole(d) + ' ' + helps(d).join(' ')).toLowerCase();
    const matches = d => {
      if (filter !== 'all' && !d.tags.includes(filter)) return false;
      const q = search ? search.value.trim().toLowerCase() : ''; if (!q) return true;
      return q.split(/\s+/).every(w => hay(d).includes(w.length > 6 ? w.slice(0, 6) : w));
    };
    const card = d => {
      const href = d.bookService ? `book.html?service=${d.bookService}` : `book.html?doctor=${d.id}`;
      const hook = d.bookService ? `data-service="${d.bookService}"` : `data-doctor="${d.id}"`;
      const photo = d.photo ? `<img src="${IMG}${d.photo}" alt="${esc(t('doc.photo', { name: docName(d) }))}" width="300" height="340" loading="lazy">` : `<span class="doc-initials" aria-hidden="true">${d.initials}</span>`;
      return `<article class="doc-card">
        <div class="doc-photo">${photo}<span class="doc-pill">${esc(t('filter.' + d.tags[0]))}</span></div>
        <div class="doc-body"><h3>${esc(docName(d))}</h3><p class="doc-role">${esc(docRole(d))}</p>
          <p class="doc-helps"><span>${esc(t('dp.helps'))}</span> ${esc(helps(d).join(' · '))}</p>
          <a class="btn btn--sm btn--block" href="${href}" ${hook}><span>${esc(t('dp.book'))}</span>${icon('arrow')}</a></div>
      </article>`;
    };
    const extras = () => `<article class="doc-card doc-card--cta doc-card--orange"><span class="opt-icon">${icon('help')}</span><h3>${esc(t('dp.cta1.t'))}</h3><p>${esc(t('dp.cta1.d'))}</p><a class="btn btn--dark btn--sm" href="book.html?service=notsure" data-service="notsure"><span>${esc(t('dp.cta1.btn'))}</span>${icon('arrow')}</a></article>
      <article class="doc-card doc-card--cta doc-card--ink"><span class="opt-icon">${icon('message')}</span><h3>${esc(t('dp.cta2.t'))}</h3><p>${esc(t('dp.cta2.d'))}</p><a class="btn btn--sm" href="${LINKS.wa}" rel="noopener" target="_blank"><span>${esc(t('cta.whatsapp'))}</span>${icon('arrow')}</a></article>`;
    const draw = () => {
      const list = DOCTORS.filter(matches);
      host.innerHTML = (list.length ? list.map(card).join('') : `<div class="svc-empty"><p>${esc(t('dp.none'))}</p></div>`) + extras();
      if (chipsHost) chipsHost.innerHTML = FILTERS.map(f => { const n = DOCTORS.filter(d => f === 'all' || d.tags.includes(f)).length; return `<button type="button" class="chip" data-f="${f}" aria-pressed="${f === filter}">${esc(t('filter.' + f))} <span class="chip-count">${n}</span></button>`; }).join('');
      if (countHost) countHost.textContent = t('dp.count', { n: list.length });
    };
    if (chipsHost) chipsHost.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; filter = b.dataset.f; draw(); });
    if (search) search.addEventListener('input', draw);
    draw(); renderers.push(draw);
  }

  /* ---------- Expanding panels ---------- */
  function mountPanels() {
    const host = document.querySelector('[data-panels]'); if (!host) return;
    let openIdx = 0;
    const draw = () => {
      host.innerHTML = PANELS.map((p, i) => `<article class="panel${i === openIdx ? ' is-open' : ''}" tabindex="0" data-i="${i}" style="background-image:url('${IMG}${p.img}')" aria-labelledby="panel-t-${i}">
        <span class="panel-badge">${icon(p.icon)}</span>
        <span class="panel-vtitle" aria-hidden="true">${esc(t(`panel.${p.id}.t`))}</span>
        <div class="panel-body"><h3 id="panel-t-${i}">${esc(t(`panel.${p.id}.t`))}</h3><p>${esc(t(`panel.${p.id}.d`))}</p><a class="btn btn--sm" href="${bookLink('service=' + p.book)}" data-service="${p.book}" tabindex="${i === openIdx ? 0 : -1}"><span>${esc(t('cta.request'))}</span>${icon('arrow')}</a></div>
      </article>`).join('');
    };
    const openPanel = (i) => { if (i === openIdx) return; openIdx = i; host.querySelectorAll('.panel').forEach((el, k) => { el.classList.toggle('is-open', k === i); const a = el.querySelector('a'); if (a) a.tabIndex = k === i ? 0 : -1; }); };
    host.addEventListener('mouseover', e => { const el = e.target.closest('.panel'); if (el && window.matchMedia('(hover: hover)').matches) openPanel(+el.dataset.i); });
    host.addEventListener('focusin', e => { const el = e.target.closest('.panel'); if (el) openPanel(+el.dataset.i); });
    host.addEventListener('click', e => { const el = e.target.closest('.panel'); if (el && !e.target.closest('a')) openPanel(+el.dataset.i); });
    draw(); renderers.push(draw);
  }

  /* ---------- Booking wizard ---------- */
  const DAYS = ['any', 'mon', 'tue', 'wed', 'thu', 'fri'];
  const TIMES = ['morning', 'afternoon', 'any'];
  const CLANGS = ['en', 'ru', 'ky', 'other'];
  const WHO = ['me', 'child', 'family'];
  const doctorsFor = s => DOCTORS.filter(d => d.photo && d.services.includes(s));

  function Wizard(host) {
    const st = { step: 1, service: null, doctor: null, day: 'any', time: 'morning', clang: lang === 'other' ? 'en' : lang, who: 'me', msg: '' };
    const q = new URLSearchParams(location.search);
    if (q.get('doctor')) setDoctor(q.get('doctor'), true); else if (q.get('service')) setService(q.get('service'), true);

    function setService(id, silent) { if (!OPTIONS.some(o => o.id === id)) return; st.service = id; st.doctor = null; st.step = 2; st.msg = ''; if (!silent) draw(true); }
    function setDoctor(id, silent) { const d = DOCTORS.find(x => x.id === id && x.photo); if (!d) return; st.doctor = id; st.service = d.services[0]; st.step = 3; st.msg = ''; if (!silent) draw(true); }
    const go = (n) => { st.step = n; st.msg = ''; draw(true); };

    const optBtn = (id, iconName, title, sub, pressed, attr) => `<button type="button" class="opt" ${attr} aria-pressed="${pressed}"><span class="opt-icon">${icon(iconName)}</span><span><b>${esc(title)}</b><small>${esc(sub)}</small></span></button>`;
    const chips = (label, list, cur, key, prefix) => `<div class="chip-group" role="group" aria-label="${esc(label)}"><span>${esc(label)}</span><div class="chips">${list.map(v => `<button type="button" class="chip" data-set="${key}" data-val="${v}" aria-pressed="${v === cur}">${esc(t(prefix + v))}</button>`).join('')}</div></div>`;
    const doneVal = (n) => {
      if (n === 1 && st.service) return t('opt.' + st.service);
      if (n === 2 && st.step > 2) return st.doctor ? docName(DOCTORS.find(d => d.id === st.doctor)) : t('wz.first');
      if (n === 3 && st.step > 3) return `${t('day.' + st.day)} · ${t('time.' + st.time).split(' ')[0]}`;
      if (n === 4 && st.step > 4) return t('for.' + st.who);
      return '';
    };

    function body() {
      if (st.step === 1) return `<div class="opt-grid">${OPTIONS.map(o => optBtn(o.id, o.icon, t('opt.' + o.id), t('opt.' + o.id + '.d'), st.service === o.id, `data-service="${o.id}"`)).join('')}</div>${st.msg ? `<p class="note" role="alert">${icon('info')}<span>${esc(st.msg)}</span></p>` : ''}`;
      if (st.step === 2) {
        const docs = doctorsFor(st.service);
        return `${st.service === 'tests' ? `<p class="note">${icon('info')}<span>${esc(t('wz.testsNote'))}</span></p>` : ''}
          <button type="button" class="opt" data-doctor="" aria-pressed="${st.doctor === null && st.step > 2}"><span class="opt-icon">${icon('users')}</span><span><b>${esc(t('wz.first'))}</b><small>${esc(t('wz.first.d'))}</small></span></button>
          <div class="opt-grid">${docs.map(d => `<button type="button" class="opt" data-doctor="${d.id}" aria-pressed="${st.doctor === d.id}"><img class="opt-photo" src="${IMG}${d.photo}" alt="" width="48" height="48"><span><b>${esc(docName(d))}</b><small>${esc(docRole(d))}</small></span></button>`).join('')}</div>`;
      }
      if (st.step === 3) return `${chips(t('wz.days'), DAYS, st.day, 'day', 'day.')}${chips(t('wz.time'), TIMES, st.time, 'time', 'time.')}${chips(t('wz.lang'), CLANGS, st.clang, 'clang', 'lang.')}<p class="note">${icon('info')}<span>${esc(t('wz.slotsNote'))}</span></p>`;
      if (st.step === 4) return `${chips(t('wz.for'), WHO, st.who, 'who', 'for.')}
        <div class="fields-2"><div class="field"><label for="wz-name">${esc(t('wz.name'))}</label><input id="wz-name" value="${esc(t('wz.sampleName'))}" readonly></div><div class="field"><label for="wz-phone">${esc(t('wz.phone'))}</label><input id="wz-phone" value="+996 000 000 000" readonly></div></div>
        <div class="field"><label for="wz-notes">${esc(t('wz.notes'))}</label><textarea id="wz-notes" disabled placeholder="${esc(t('wz.notesOff'))}"></textarea></div>
        <p class="form-note">${icon('lock', 'inline-icon')} ${esc(t('wz.sampleNote'))}</p>`;
      const doc = st.doctor ? docName(DOCTORS.find(d => d.id === st.doctor)) : t('wz.first');
      return `<div class="done-row"><span class="done-check">${icon('check')}</span><span>${esc(t('wz.ready'))}</span></div>
        <dl class="summary"><div><dt>${esc(t('sum.service'))}</dt><dd>${esc(t('opt.' + st.service))}</dd></div><div><dt>${esc(t('sum.doctor'))}</dt><dd>${esc(doc)}</dd></div><div><dt>${esc(t('sum.pref'))}</dt><dd>${esc(t('day.' + st.day))} · ${esc(t('time.' + st.time))} · ${esc(t('lang.' + st.clang))}</dd></div><div><dt>${esc(t('sum.for'))}</dt><dd>${esc(t('for.' + st.who))}</dd></div></dl>
        <p class="muted">${esc(t('wz.next'))}</p>`;
    }

    function draw(focus) {
      const steps = [1, 2, 3, 4, 5].map(n => {
        const cls = n === st.step ? 'is-current' : n < st.step ? 'is-done' : '';
        const inner = `<span class="num">${n < st.step ? icon('check') : n}</span><span class="label">${esc(t('wz.s' + n))}${n < st.step && doneVal(n) ? `<small>${esc(doneVal(n))}</small>` : ''}</span>`;
        return `<li>${n < st.step && st.step < 5 ? `<button type="button" class="${cls}" data-goto="${n}">${inner}</button>` : `<div class="${cls}"${n === st.step ? ' aria-current="step"' : ''}>${inner}</div>`}</li>`;
      }).join('');
      const nextLabel = st.step === 4 ? t('wz.review') : st.step === 5 ? t('wz.restart') : t('wz.continue');
      host.innerHTML = `<div class="wizard">
        <div><ol class="stepper">${steps}</ol><div class="wizard-help"><b>${esc(t('wz.help'))}</b><span>${esc(t('wz.helpText'))}</span><a href="${LINKS.wa}" rel="noopener" target="_blank">WhatsApp ${LINKS.phoneText}</a></div></div>
        <section class="wizard-panel" aria-labelledby="wz-q">
          <div class="w-top"><div><p class="w-count">${esc(st.step < 5 ? t('wz.step', { n: st.step }) : t('wz.done'))}</p><h3 id="wz-q" tabindex="-1">${esc(t('wz.q' + st.step))}</h3></div><div class="progress" aria-hidden="true">${[1, 2, 3, 4].map(k => `<span class="${k <= Math.min(st.step, 4) ? 'on' : ''}"></span>`).join('')}</div></div>
          <div class="w-body" aria-live="polite">${body()}</div>
          <div class="w-foot">${st.step > 1 && st.step < 5 ? `<button type="button" class="w-back" data-back>← ${esc(t('wz.back'))}</button>` : '<span></span>'}
            <div class="chips">${st.step === 5 ? `<a class="btn btn--light" href="${LINKS.wa}" rel="noopener" target="_blank"><span>${esc(t('cta.whatsapp'))}</span>${icon('arrow')}</a>` : ''}<button type="button" class="btn${st.step === 5 ? ' btn--dark' : ''}" data-next><span>${esc(nextLabel)}</span>${st.step < 5 ? icon('arrow') : ''}</button></div></div>
        </section></div>`;
      if (focus) { const h = host.querySelector('#wz-q'); if (h) h.focus({ preventScroll: true }); const top = host.getBoundingClientRect().top; if (top < 0 || top > window.innerHeight * 0.6) host.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
    }

    host.addEventListener('click', e => {
      const el = e.target.closest('button'); if (!el) return;
      if (el.dataset.service !== undefined && st.step === 1) return setService(el.dataset.service);
      if (el.dataset.doctor !== undefined && st.step === 2) { st.doctor = el.dataset.doctor || null; return go(3); }
      if (el.dataset.set) { st[el.dataset.set] = el.dataset.val; return draw(false); }
      if (el.dataset.goto) return go(+el.dataset.goto);
      if (el.hasAttribute('data-back')) return go(st.step - 1);
      if (el.hasAttribute('data-next')) {
        if (st.step === 1 && !st.service) { st.msg = t('wz.choose'); return draw(false); }
        if (st.step === 2) return go(3);
        if (st.step === 5) { Object.assign(st, { step: 1, service: null, doctor: null, day: 'any', time: 'morning', who: 'me' }); return draw(true); }
        return go(st.step + 1);
      }
    });
    draw(false); renderers.push(() => draw(false));
    return { setService, setDoctor, host };
  }

  /* ---------- Hero quick form ---------- */
  function mountQuick(wizard) {
    const host = document.querySelector('[data-quick]'); if (!host) return;
    const visual = host.closest('.hero-visual');
    const compact = visual && visual.querySelector('[data-family-people]');
    let sel = null;
    let needsChoice = false;
    const introPair = ['ny', 'jw'].map(id => DOCTORS.find(doc => doc.id === id));
    function updateSelection() {
      host.querySelectorAll('[data-q]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.q === sel));
      });
      host.querySelector('.family-quick-hint').textContent = t(sel ? 'qf.hint.' + sel : 'qf.note');
      const error = host.querySelector('.family-quick-error');
      error.hidden = !needsChoice;
      error.textContent = needsChoice ? t('wz.choose') : '';
      const destination = new URL(bookLink(sel ? 'service=' + sel : ''), location.href);
      destination.searchParams.set('lang', lang);
      host.querySelector('[data-quick-go]').href = destination.href;
      if (!visual) return;
      const docs = sel ? doctorsFor(sel).slice(0, 2) : introPair;
      visual.classList.toggle('is-single', docs.length === 1);
      visual.dataset.familyService = sel || '';
      for (let i = 0; i < 2; i++) {
        const doc = docs[i];
        const image = visual.querySelector('.hero-face--' + (i + 1));
        const sticker = visual.querySelector('.hero-sticker--' + (i + 1));
        if (!image || !sticker) continue;
        image.hidden = sticker.hidden = !doc;
        if (!doc) continue;
        image.setAttribute('src', IMG + doc.photo);
        const name = sticker.querySelector('b');
        const role = name && name.nextElementSibling;
        if (name) { name.dataset.i18n = 'doc.' + doc.id + '.n'; name.textContent = docName(doc); }
        if (role) { role.dataset.i18n = 'doc.' + doc.id + '.r'; role.textContent = docRole(doc); }
      }
      if (compact) compact.innerHTML = docs.map(doc =>
        `<span class="family-person"><img src="${IMG}${doc.photo}" width="48" height="48" alt=""><span><b>${esc(docName(doc))}</b><small>${esc(docRole(doc))}</small></span></span>`
      ).join('');
    }
    const draw = () => {
      host.innerHTML = `<header><h2>${esc(t('qf.title'))}</h2><span class="step-count">${esc(t('qf.step'))}</span></header>
        <div class="progress" aria-hidden="true"><span class="on"></span><span></span><span></span><span></span></div>
        <h3>${esc(t('qf.q'))}</h3>
        <div class="opt-grid">${QUICK.map(id => { const o = OPTIONS.find(x => x.id === id); return `<button type="button" class="opt" data-q="${id}" aria-pressed="${sel === id}"><span class="opt-icon">${icon(o.icon)}</span><span><b>${esc(t(id === 'tests' ? 'family.testsShort' : 'opt.' + id))}</b></span></button>`; }).join('')}</div>
        <p class="form-note family-quick-hint" aria-live="polite"></p>
        <p class="form-note family-quick-error" role="alert" hidden></p>
        <div class="form-foot"><span></span><a class="btn" href="${bookLink(sel ? 'service=' + sel : '')}" data-quick-go><span>${esc(t('wz.continue'))}</span>${icon('arrow')}</a></div>`;
      updateSelection();
    };
    host.addEventListener('click', e => {
      const o = e.target.closest('[data-q]'); if (o) { sel = o.dataset.q; needsChoice = false; updateSelection(); return; }
      const g = e.target.closest('[data-quick-go]');
      if (!g) return;
      if (!sel) {
        e.preventDefault(); needsChoice = true; updateSelection();
        host.querySelector('[data-q]').focus({ preventScroll: true });
      } else if (wizard) {
        e.preventDefault(); wizard.setService(sel);
      }
    });
    draw(); renderers.push(draw);
  }

  /* ---------- Services page ---------- */
  function mountServices() {
    const host = document.querySelector('[data-services]'); if (!host) return;
    const chipsHost = document.querySelector('[data-svc-filters]');
    const navHost = document.querySelector('[data-svc-nav]');
    const search = document.getElementById('svc-q');
    let filter = 'all';
    const query = () => (search ? search.value.trim().toLowerCase() : '');
    // Word stems, so "pediatrician" finds "Pediatrics" and "certificate" finds "certificates".
    const matches = s => {
      if (filter !== 'all' && !s.tags.includes(filter)) return false;
      const q = query(); if (!q) return true;
      const hay = (t('svc.' + s.id) + ' ' + t('svc.' + s.id + '.d')).toLowerCase();
      return q.split(/\s+/).every(w => hay.includes(w.length > 6 ? w.slice(0, 6) : w));
    };
    const docRow = s => {
      const docs = s.docs.map(id => DOCTORS.find(d => d.id === id)).filter(Boolean);
      if (!docs.length) return `<p class="svc-who">${icon('users')}<span>${esc(t('sf.ask'))}</span></p>`;
      const names = docs.map(docName);
      return `<div class="svc-who"><span class="mini-avatars">${docs.slice(0, 4).map(d => d.photo ? `<img src="${IMG}${d.photo}" alt="" width="32" height="32" loading="lazy">` : `<span class="mini-initials">${d.initials}</span>`).join('')}</span><span>${esc(names.length > 2 ? names.slice(0, 2).join(', ') + ' +' + (names.length - 2) : names.join(', '))}</span></div>`;
    };
    const card = s => `<article class="svc-tile">
      ${s.img ? `<div class="svc-media"><img src="${IMG}${s.img}" alt="" loading="lazy" width="400" height="250"><span class="svc-badge">${icon(s.icon)}</span></div>` : `<div class="svc-media svc-media--tile" style="--tile:${s.tile}">${icon(s.icon)}</div>`}
      <div class="svc-tile-body"><h3>${esc(t('svc.' + s.id))}</h3><p>${esc(t('svc.' + s.id + '.d'))}</p>${docRow(s)}
        <a class="btn btn--sm" href="book.html?service=${s.book}"><span>${esc(t('cta.bookThis'))}</span>${icon('arrow')}</a></div>
    </article>`;
    const draw = () => {
      const visible = SERVICES.filter(matches);
      host.innerHTML = SVC_GROUPS.map(g => { const list = visible.filter(s => s.g === g); if (!list.length) return ''; return `<section class="svc-block" id="${g}" aria-labelledby="${g}-t">
          <div class="svc-block-head"><h2 id="${g}-t">${esc(t('svc.' + g))}</h2><p>${esc(t('svc.' + g + '.d'))}</p></div>
          <div class="svc-grid">${list.map(card).join('')}</div></section>`; }).join('') || `<div class="svc-empty"><p>${esc(t('sf.none'))}</p><a class="btn" href="book.html?service=notsure"><span>${esc(t('opt.notsure'))}</span>${icon('arrow')}</a></div>`;
      if (chipsHost) chipsHost.innerHTML = SVC_FILTERS.map(f => `<button type="button" class="chip" data-f="${f}" aria-pressed="${f === filter}">${esc(t('sf.' + f))}</button>`).join('');
      if (navHost) navHost.innerHTML = `<p class="svc-nav-title">${esc(t('sf.jump'))}</p>` + SVC_GROUPS.map(g => { const n = visible.filter(s => s.g === g).length; return `<a href="#${g}"${n ? '' : ' aria-disabled="true" tabindex="-1"'}><span>${esc(t('svc.' + g))}</span><b>${n}</b></a>`; }).join('');
      const status = document.querySelector('[data-svc-count]'); if (status) status.textContent = t('sf.count', { n: visible.length });
    };
    if (chipsHost) chipsHost.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; filter = b.dataset.f; draw(); });
    if (search) search.addEventListener('input', draw);
    draw(); renderers.push(draw);
  }

  /* ---------- Static icon slots ---------- */
  function fillIcons() { document.querySelectorAll('[data-icon]').forEach(el => { if (!el.dataset.filled) { el.innerHTML = icon(el.dataset.icon); el.dataset.filled = '1'; } }); }

  /* ---------- Boot ---------- */
  renderHeader(); renderFooter(); fillIcons();
  mountPanels(); mountDoctors(); mountDoctorsPage(); mountServices();
  const wzHost = document.querySelector('[data-wizard]');
  const wizard = wzHost ? Wizard(wzHost) : null;
  mountQuick(wizard);
  wireHeader();

  // Doctor and panel "Request" links jump straight into the on-page wizard.
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-doctor], a[data-service]'); if (!a || !wizard) return;
    if (a.dataset.doctor) { e.preventDefault(); wizard.setDoctor(a.dataset.doctor); }
    else if (a.dataset.service) { e.preventDefault(); wizard.setService(a.dataset.service); }
  });
  document.addEventListener('click', e => { const b = e.target.closest('.lang-switch button'); if (b) setLang(b.dataset.lang, true); });
  setLang(lang, false);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') { if (record.target.matches('a[href]')) localizeLink(record.target); }
      else record.addedNodes.forEach(localizeLinks);
    }
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });
  const restoreLanguage = () => {
    const next = new URL(location.href).searchParams.get('lang') || store.get('mm-lang');
    if (next && lang !== next && window.I18N[next]) setLang(next, false);
  };
  window.addEventListener('pageshow', restoreLanguage);
  window.addEventListener('popstate', restoreLanguage);
  if (location.hash === '#book' && wizard) wizard.host.scrollIntoView();
})();
