/* MercyMed site behaviour ("ultimate" version): shared header, footer and phone action bar, language switch with flags,
   the one-form booking with a WhatsApp message preview, the doctors strip, doctor search with everyday words, services
   and the live open/closed status. Nothing here sends or stores patient data. Only the chosen language is remembered. */
(function () {
  'use strict';

  /* Booking is a demo for now: the send buttons check the form, say that nothing was sent, and open nothing. With
     LIVE_BOOKING = true they open WhatsApp with the request written out, and the visitor presses send there. The demo
     has its own wording (I18N_DEMO in i18n-ultimate.js), which replaces the live wording only while this is false. */
  const LIVE_BOOKING = false;
  if (!LIVE_BOOKING) for (const l in window.I18N_DEMO) Object.assign(window.I18N[l], window.I18N_DEMO[l]);

  /* ---------- Icons (Lucide, ISC licence) ---------- */
  const P = {
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    pin: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checks: '<path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/>',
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
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z"/><path d="M17.5 6.5h.01"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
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
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    send: '<path d="M14.5 21.7a.5.5 0 0 0 .9 0l6.5-19a.5.5 0 0 0-.6-.6l-19 6.5a.5.5 0 0 0 0 .9l7.9 3.2a2 2 0 0 1 1.1 1.1z"/><path d="m21.9 2.1-10.9 10.9"/>',
    star: '<path d="M11.5 2.3a.5.5 0 0 1 1 0l2.3 4.7a2 2 0 0 0 1.6 1.1l5.2.8a.5.5 0 0 1 .3.9l-3.8 3.7a2 2 0 0 0-.6 1.9l.9 5.2a.5.5 0 0 1-.8.6l-4.6-2.5a2 2 0 0 0-2 0l-4.6 2.5a.5.5 0 0 1-.8-.6l.9-5.2a2 2 0 0 0-.6-1.9L1.1 9.8a.5.5 0 0 1 .3-.9l5.2-.8A2 2 0 0 0 8.2 7z"/>'
  };
  /* WhatsApp's own logo. It is a solid shape, so it is filled instead of outlined; the wider viewBox gives it
     the same 2px margin as the outline icons, so it is not bigger than the icons beside it. */
  const SOLID = { whatsapp: '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>' };
  const solid = (name, cls) => `<svg class="i-${name}${cls ? ` ${cls}` : ''}" viewBox="-2 -2 28 28" fill="currentColor" aria-hidden="true" focusable="false">${SOLID[name]}</svg>`;
  const icon = (name, cls) => SOLID[name] ? solid(name, cls) : `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name] || ''}</svg>`;

  /* Flags for the language switch: UK for English, Russia, Kyrgyzstan (sun with 40 rays and the tunduk, simplified). */
  const FLAG = {
    en: '<rect width="60" height="30" fill="#012169"/><path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30M60 0L0 30" stroke="#c8102e" stroke-width="2"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/>',
    ru: '<rect width="60" height="30" fill="#fff"/><rect y="10" width="60" height="10" fill="#0039a6"/><rect y="20" width="60" height="10" fill="#d52b1e"/>',
    ky: '<rect width="60" height="30" fill="#e8112d"/><circle cx="30" cy="15" r="8.6" fill="none" stroke="#ffef00" stroke-width="3.6" stroke-dasharray="0.75 0.6"/><circle cx="30" cy="15" r="6" fill="#ffef00"/><circle cx="30" cy="15" r="4.3" fill="none" stroke="#e8112d" stroke-width="1"/><path d="M26 13.6c2.6-1.2 5.4-1.2 8 0M26 16.4c2.6 1.2 5.4 1.2 8 0" fill="none" stroke="#e8112d" stroke-width=".9"/>'
  };
  const flag = code => `<svg class="flag" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${FLAG[code]}</svg>`;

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
    { id: 'ni', photo: null, initials: 'NI', tags: ['therapy'], services: ['tests'] }
  ];
  const OPTIONS = [
    { id: 'family', icon: 'stethoscope' }, { id: 'pediatrics', icon: 'baby' }, { id: 'womens', icon: 'venus' }, { id: 'checkup', icon: 'clipboard' },
    { id: 'tests', icon: 'flask' }, { id: 'home', icon: 'home' }, { id: 'physio', icon: 'physio' }, { id: 'notsure', icon: 'help' }
  ];
  // Services page: one card per service. img = a real photo from the clinic: the doctor who provides it, or a scene
  // cropped from the clinic's own Instagram posts; otherwise a MercyMed icon tile (no stock photos). docs = who you may
  // see (only where the role clearly matches).
  const SERVICES = [
    { id: 'family', g: 'g1', icon: 'stethoscope', img: 'irina-pak.jpg', tags: ['adults'], docs: ['ip', 'nd'], book: 'family' },
    { id: 'pediatrics', g: 'g1', icon: 'baby', img: 'jonathan-williams.jpg', tags: ['children'], docs: ['jw', 'ip', 'ny', 'ng', 'lm'], book: 'pediatrics' },
    { id: 'pedspec', g: 'g1', icon: 'heart', img: 'svc-pediatric.jpg', tags: ['children'], docs: [], book: 'pediatrics' },
    { id: 'internal', g: 'g1', icon: 'lungs', img: 'nasyikat-dononbaeva.jpg', tags: ['adults'], docs: ['nd'], book: 'family' },
    { id: 'gyn', g: 'g1', icon: 'venus', img: 'simbat-sadyrbaeva.jpg', tags: ['women'], docs: ['ss'], book: 'womens' },
    { id: 'ultrasound', g: 'g2', icon: 'scan', img: 'svc-ultrasound.jpg', tags: ['tests', 'women'], docs: ['ni'], book: 'tests' },
    { id: 'ekg', g: 'g2', icon: 'ekg', img: 'svc-ekg.jpg', tags: ['tests', 'adults'], docs: [], book: 'tests' },
    { id: 'lab', g: 'g2', icon: 'flask', tile: true, tags: ['tests'], docs: [], book: 'tests' },
    { id: 'vision', g: 'g2', icon: 'eye', tile: true, tags: ['tests', 'children'], docs: [], book: 'tests' },
    { id: 'checkups', g: 'g3', icon: 'clipboard', tile: true, tags: ['docs', 'children', 'adults'], docs: [], book: 'checkup' },
    { id: 'certs', g: 'g3', icon: 'file', img: 'stethoscope.jpg', tags: ['docs'], docs: [], book: 'checkup' },
    { id: 'home', g: 'g4', icon: 'home', img: 'svc-home-visit.jpg', tags: ['home', 'adults'], docs: [], book: 'home' },
    { id: 'physio', g: 'g4', icon: 'physio', img: 'madison-smith.jpg', tags: ['adults'], docs: ['ms'], book: 'physio' },
    { id: 'birth', g: 'g4', icon: 'heart', img: 'mahabat-alieva.jpg', tags: ['women'], docs: ['ma'], book: 'womens' }
  ];
  const SVC_GROUPS = ['g1', 'g2', 'g3', 'g4'];
  const SVC_FILTERS = ['all', 'children', 'adults', 'women', 'tests', 'docs', 'home'];
  const LINKS = { phone: 'tel:+996770231813', phoneText: '+996 770 23 18 13', phoneRaw: '+996770231813', wa: 'https://wa.me/996770231813', ig: 'https://www.instagram.com/mercymed.kg/', gis: 'https://2gis.kg/bishkek/firm/70000001080819179', odoctor: 'https://odoctor.kg/clinics/bishkek/mercymed' };
  const LANGS = [['ky', 'KY', 'Кыргызча'], ['ru', 'RU', 'Русский'], ['en', 'EN', 'English']];

  /* ---------- Language ---------- */
  // Reduced motion: scrolls jump instead of gliding, and the map zooms without animation
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } } };
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang') || store.get('mm-lang') || 'en';
  if (!window.I18N[lang]) lang = 'en';
  const t = (key, vars) => { let s = (window.I18N[lang] && window.I18N[lang][key]) ?? window.I18N.en[key] ?? key; if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace('{' + k + '}', v); return s; };
  // A count: "<key>1" holds the wording for exactly one, where a language needs it ("1 service", not "1 services")
  const tn = (key, n) => t(n === 1 && window.I18N[lang] && window.I18N[lang][key + '1'] ? key + '1' : key, { n });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const renderers = [];

  function applyText(root = document) {
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-attr]').forEach(el => el.dataset.i18nAttr.split(';').forEach(pair => { const [a, k] = pair.split(':'); if (a && k) el.setAttribute(a.trim(), t(k.trim())); }));
    root.querySelectorAll('[data-doc-aria]').forEach(el => el.setAttribute('aria-label', t('u.doc.aria', { name: t('doc.' + el.dataset.docAria + '.n') })));
  }
  function setLang(next, fromUser) {
    if (!window.I18N[next]) return;
    lang = next; if (fromUser) store.set('mm-lang', next);
    document.documentElement.lang = next;
    applyText();
    renderers.forEach(fn => fn());
    const key = document.body.dataset.title; if (key) document.title = t(key) + ' — MercyMed';
    const md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', t('meta.desc'));
    document.querySelectorAll('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }
  const langSwitch = (full) => `<div class="lang-switch${full ? ' lang-switch--full' : ''}" role="group" data-i18n-attr="aria-label:nav.lang">${LANGS.map(([code, short, name]) => `<button type="button" data-lang="${code}" lang="${code}" aria-label="${name}" title="${name}" aria-pressed="false">${flag(code)}<span class="lang-code">${full ? name : short}</span></button>`).join('')}</div>`;

  /* ---------- Header, footer and phone action bar ---------- */
  const page = document.body.dataset.page || 'home';
  const hasBooking = !!document.querySelector('[data-booking]');
  const NAV = [['home', 'index.html'], ['services', 'services.html'], ['doctors', 'doctors.html'], ['mobile', 'mobile-clinics.html'], ['about', 'about.html'], ['contact', 'contact.html']];
  const navLinks = () => NAV.map(([k, href]) => `<a href="${href}"${page === k ? ' aria-current="page"' : ''} data-i18n="nav.${k}"></a>`).join('');
  const bookHref = hasBooking ? '#book' : 'book.html';

  function renderHeader() {
    const host = document.getElementById('site-header'); if (!host) return;
    host.outerHTML = `
<a class="skip-link" href="#main" data-i18n="nav.skip"></a>
<div class="util"><div class="wrap">
  <div class="util-left"><span class="util-item util-brand" data-i18n="u.brand.l1"></span><span class="util-item">${icon('clock')}<span data-i18n="util.hours"></span></span><span class="util-item">${icon('pin')}<span data-i18n="util.address"></span></span></div>
  <div class="util-right"><a class="util-item util-phone" href="${LINKS.phone}">${icon('phone')}<span>${LINKS.phoneText}</span></a><a class="util-item" href="${LINKS.wa}" rel="noopener" target="_blank">${icon('whatsapp')}<span>WhatsApp</span></a><a class="util-item" href="${LINKS.ig}" rel="noopener" target="_blank">${icon('instagram')}<span>Instagram</span></a><a class="util-item" href="${LINKS.gis}" rel="noopener" target="_blank"><span class="stars" aria-hidden="true">★★★★★</span><span data-i18n="util.rating"></span></a><span class="proto" data-i18n="util.proto"></span></div>
</div></div>
<header class="site-header"><div class="wrap header-row">
  <a class="brand" href="index.html" data-i18n-attr="aria-label:nav.homeLink"><img src="${IMG}mercymed-logo.png" alt="MercyMed" width="105" height="90"><span class="brand-text" aria-hidden="true"><b data-i18n="u.brand.l1"></b><span data-i18n="u.brand.l2"></span></span></a>
  <nav class="pill-nav" data-i18n-attr="aria-label:nav.main">${navLinks()}</nav>
  <div class="header-actions">
    ${langSwitch(false)}
    <a class="btn header-book" href="${bookHref}">${icon('calendar')}<span data-i18n="cta.online"></span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu">${icon('menu')}<span data-i18n="nav.menu"></span></button>
  </div>
</div></header>
<div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" data-i18n-attr="aria-label:nav.menu" hidden>
  <div class="mobile-menu-top"><img src="${IMG}mercymed-logo.png" alt="MercyMed" width="76" height="65"><button class="menu-btn menu-close" type="button" style="display:inline-flex">${icon('x')}<span data-i18n="nav.close"></span></button></div>
  ${langSwitch(true)}
  <nav data-i18n-attr="aria-label:nav.main">${NAV.map(([k, href]) => `<a href="${href}"${page === k ? ' aria-current="page"' : ''}><span data-i18n="nav.${k}"></span>${icon('arrow')}</a>`).join('')}</nav>
  <a class="btn btn--block" href="${bookHref}">${icon('calendar')}<span data-i18n="cta.online"></span></a>
  <div class="mobile-menu-row"><a class="btn btn--light" href="${LINKS.phone}">${icon('phone')}<span data-i18n="u.call"></span></a><a class="btn btn--wa" href="${LINKS.wa}" rel="noopener" target="_blank">${icon('whatsapp')}<span>WhatsApp</span></a></div>
</div>`;
  }

  function renderFooter() {
    const host = document.getElementById('site-footer'); if (!host) return;
    const li = (key, href) => `<li><a href="${href}" data-i18n="${key}"></a></li>`;
    const ext = (href, text, key) => `<li><a href="${href}" rel="noopener" target="_blank"${key ? ` data-i18n="${key}"` : ''}>${text || ''}</a></li>`;
    host.outerHTML = `
<footer class="site-footer"><div class="wrap">
  <div class="footer-grid">
    <div class="footer-brand">
      <img src="${IMG}mercymed-logo.png" alt="MercyMed" width="128" height="110">
      <p data-i18n="footer.desc"></p>
      <div class="socials"><a href="${LINKS.ig}" rel="noopener" target="_blank">${icon('instagram')}Instagram</a><a href="${LINKS.wa}" rel="noopener" target="_blank">${icon('whatsapp')}WhatsApp</a><a href="${LINKS.gis}" rel="noopener" target="_blank">${icon('pin')}2GIS</a><a href="${LINKS.odoctor}" rel="noopener" target="_blank">${icon('star')}O-Doctor</a></div>
    </div>
    <div class="footer-col"><h2 data-i18n="footer.services"></h2><ul>${['family', 'pediatrics', 'gyn', 'ultrasound', 'checkups', 'home'].map(k => li('svc.' + k, 'services.html')).join('')}</ul></div>
    <div class="footer-col"><h2 data-i18n="footer.clinic"></h2><ul>${li('nav.doctors', 'doctors.html')}${li('nav.book', 'book.html')}${li('nav.mobile', 'mobile-clinics.html')}${li('footer.companies', 'about.html#companies')}${li('nav.about', 'about.html')}</ul></div>
    <div class="footer-col"><h2 data-i18n="footer.visit"></h2><ul><li data-i18n="footer.addr1"></li><li data-i18n="footer.addr2"></li><li data-i18n="footer.hours"></li><li data-i18n="footer.lab"></li><li data-i18n="footer.access"></li></ul></div>
    <div class="footer-col"><h2 data-i18n="footer.contact"></h2><ul><li><a href="${LINKS.phone}">${LINKS.phoneText}</a></li>${ext(LINKS.wa, 'WhatsApp')}${ext(LINKS.ig, '@mercymed.kg')}${ext(LINKS.gis, '', 'footer.reviews')}${ext(LINKS.odoctor, '', 'u.odoctor')}<li data-i18n="footer.pay"></li></ul></div>
  </div>
  <div class="footer-bottom"><div><span data-i18n="footer.copy"></span> <span data-i18n="footer.review"></span></div>${langSwitch(false)}</div>
</div></footer>
<nav class="action-bar" data-i18n-attr="aria-label:u.bar">
  <a class="ab-book" href="${bookHref}">${icon('calendar')}<span data-i18n="cta.online"></span></a>
  <a class="ab-call" href="${LINKS.phone}">${icon('phone')}<span data-i18n="u.call"></span></a>
  <a class="ab-wa" href="${LINKS.wa}" rel="noopener" target="_blank">${icon('whatsapp')}<span>WhatsApp</span></a>
</nav>`;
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
  const docById = id => DOCTORS.find(d => d.id === id);
  const docName = d => t(`doc.${d.id}.n`);
  const docRole = d => t(`doc.${d.id}.r`);
  const doctorsFor = s => s ? DOCTORS.filter(d => d.services.includes(s)) : DOCTORS.slice();

  /* ---------- Doctors strip (Home): sideways row with arrows, a position counter and a progress bar ---------- */
  function mountStrip() {
    const host = document.querySelector('[data-strip]'); if (!host) return;
    const track = host.querySelector('[data-strip-track]');
    const prev = host.querySelector('[data-strip-dir="-1"]'), next = host.querySelector('[data-strip-dir="1"]');
    const pos = host.querySelector('[data-strip-pos]'), thumb = host.querySelector('[data-strip-thumb]');
    const card = d => `<article class="u-doc">
        <div class="u-doc-photo">${d.photo ? `<img src="${IMG}${d.photo}" alt="${esc(t('doc.photo', { name: docName(d) }))}" width="300" height="315" loading="lazy">` : `<span class="doc-initials" aria-hidden="true">${d.initials}</span>`}</div>
        <div class="u-doc-body"><h3>${esc(docName(d))}</h3><p class="doc-role">${esc(docRole(d))}</p>
        <a class="btn btn--light btn--sm" href="book.html?doctor=${d.id}" data-doctor="${d.id}" aria-label="${esc(t('u.doc.aria', { name: docName(d) }))}"><span>${esc(t('cta.request'))}</span>${icon('arrow')}</a></div>
      </article>`;
    const step = () => { const c = track.firstElementChild; if (!c) return 1; const gap = parseFloat(getComputedStyle(track).columnGap) || 0; return c.getBoundingClientRect().width + gap; };
    const update = () => {
      const n = track.children.length; const s = step();
      const first = Math.round(track.scrollLeft / s); const shown = Math.max(1, Math.round((track.clientWidth + 1) / s));
      const a = Math.min(n, first + 1), b = Math.min(n, first + shown);
      if (pos) pos.textContent = t('u.strip.pos', { a, b, n });
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      if (thumb) { thumb.style.width = (track.clientWidth / track.scrollWidth * 100) + '%'; thumb.style.transform = `translateX(${track.scrollLeft / track.clientWidth * 100}%)`; }
    };
    const draw = () => { track.innerHTML = DOCTORS.map(card).join(''); update(); };
    host.addEventListener('click', e => { const b = e.target.closest('[data-strip-dir]'); if (!b) return; const s = step(); const shown = Math.max(1, Math.round(track.clientWidth / s)); track.scrollBy({ left: Number(b.dataset.stripDir) * shown * s, behavior: calm() ? 'auto' : 'smooth' }); });
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    draw(); renderers.push(draw);
  }

  /* ---------- Doctors page: large cards, filters with counts, search that understands everyday words ---------- */
  const HELPS = { pediatrics: 'opt.pediatrics', family: 'opt.family', checkup: 'opt.checkup', home: 'opt.home', womens: 'opt.womens', physio: 'opt.physio', tests: 'opt.tests' };
  // Word beginnings (English, Russian, Kyrgyz) that point to a kind of care. Dr. Lukas: general pediatricians also cover
  // allergy, ENT, neurology and headaches. These extra tags await the clinic's confirmation.
  const SYN = [
    { stems: ['allerg', 'аллерг'], svc: ['pediatrics', 'family'], peds: true },
    { stems: ['ent', 'ear', 'nose', 'throat', 'лор', 'ух', 'нос', 'горл', 'кулак', 'кулаг', 'мурун', 'мурн', 'тамак', 'тамаг'], svc: ['pediatrics', 'family'], peds: true },
    { stems: ['neuro', 'head', 'migrain', 'невр', 'нерв', 'голов', 'мигрен', 'баш'], svc: ['pediatrics', 'family'], peds: true },
    { stems: ['cardio', 'heart', 'кардио', 'сердц', 'жүрөк'], svc: ['pediatrics', 'family'], peds: true },
    { stems: ['asthm', 'cough', 'lung', 'breath', 'астм', 'кашл', 'лёгк', 'легк', 'дыха', 'жөтөл', 'өпкө'], svc: ['family', 'pediatrics'] },
    { stems: ['child', 'kid', 'baby', 'pediatr', 'дет', 'ребен', 'ребён', 'малыш', 'педиатр', 'бала', 'ымыркай'], svc: ['pediatrics'] },
    { stems: ['adult', 'family', 'gp', 'взросл', 'семей', 'терапевт', 'чоң', 'үй-бүл'], svc: ['family'] },
    { stems: ['pregn', 'gyn', 'women', 'woman', 'birth', 'doula', 'берем', 'гинек', 'женск', 'роды', 'родов', 'доул', 'кош', 'бойлуу', 'аял', 'төрөт'], svc: ['womens'] },
    { stems: ['ultras', 'scan', 'узи', 'ультраз'], svc: ['tests'] },
    { stems: ['blood', 'lab', 'test', 'анализ', 'кров', 'лаборат', 'кан', 'тест'], svc: ['tests'] },
    { stems: ['back', 'physio', 'rehab', 'massag', 'спин', 'физио', 'реабил', 'массаж', 'бел', 'дене'], svc: ['physio'] },
    { stems: ['home', 'дом', 'үй'], svc: ['home'] },
    { stems: ['certif', 'check', 'справк', 'осмотр', 'медосм', 'маалымкат', 'текшер'], svc: ['checkup'] }
  ];
  /* Filler words people type in a sentence ("my child has a cough", "у ребёнка болит горло", "баламдын тамагы ооруйт"): they never narrow the list */
  const STOP = ['pain', 'and', 'doctor', 'a', 'an', 'the', 'my', 'our', 'i', 'me', 'is', 'has', 'have', 'with', 'for', 'of', 'in', 'need', 'sick', 'hurts', 'bad',
    'боль', 'и', 'врач', 'у', 'меня', 'мой', 'моя', 'мне', 'нас', 'с', 'для', 'на', 'в', 'болит', 'болят', 'нужен', 'нужна', 'сильная', 'сильно',
    'оору', 'жана', 'дарыгер', 'ооруу', 'ооруйт', 'менин', 'мага', 'бар', 'үчүн', 'керек', 'катуу'];
  function mountDoctorsPage() {
    const host = document.querySelector('[data-doctors-page]'); if (!host) return;
    const chipsHost = document.querySelector('[data-doc-filters]');
    const countHost = document.querySelector('[data-doc-count]');
    const popHost = document.querySelector('[data-doc-pop]');
    const synNote = document.querySelector('[data-syn-note]');
    const search = document.getElementById('doc-q');
    const FILTERS = ['all', 'children', 'adults', 'women', 'therapy'];
    const POP = ['allergy', 'ent', 'head', 'us', 'preg'];
    let filter = 'all';
    const isPeds = d => d.services.includes('pediatrics');
    const helps = d => {
      const list = d.id === 'ni' ? [t('svc.ultrasound')] : d.services.filter(s => HELPS[s]).slice(0, 3).map(s => t(HELPS[s]));
      if (isPeds(d)) list.push(t('u.tags.peds'));
      return list;
    };
    const hay = d => (docName(d) + ' ' + docRole(d) + ' ' + helps(d).join(' ')).toLowerCase();
    const words = () => (search ? search.value.trim().toLowerCase() : '').split(/[\s,.;:!?]+/).filter(Boolean);
    const synFor = w => SYN.filter(g => g.stems.some(s => w.startsWith(s)));
    const wordFits = (d, w) => STOP.includes(w) || hay(d).includes(w.length > 6 ? w.slice(0, 6) : w) || synFor(w).some(g => g.svc.some(s => d.services.includes(s)));
    const matches = d => (filter === 'all' || d.tags.includes(filter)) && words().every(w => wordFits(d, w));
    const card = d => {
      const photo = d.photo ? `<img src="${IMG}${d.photo}" alt="${esc(t('doc.photo', { name: docName(d) }))}" width="300" height="340" loading="lazy">` : `<span class="doc-initials" aria-hidden="true">${d.initials}</span>`;
      return `<article class="doc-card">
        <div class="doc-photo">${photo}<span class="doc-pill">${esc(t('filter.' + d.tags[0]))}</span></div>
        <div class="doc-body"><h3>${esc(docName(d))}</h3><p class="doc-role">${esc(docRole(d))}</p>
          <p class="doc-helps"><span>${esc(t('dp.helps'))}</span> ${esc(helps(d).join(' · '))}</p>
          <a class="btn btn--light btn--sm btn--block" href="book.html?doctor=${d.id}" data-doctor="${d.id}"><span>${esc(t('cta.request'))}</span>${icon('arrow')}</a></div>
      </article>`;
    };
    const extras = () => `<div class="doc-help" data-doc-help><article class="doc-card doc-card--cta doc-card--orange"><span class="opt-icon">${icon('help')}</span><h3>${esc(t('dp.cta1.t'))}</h3><p>${esc(t('dp.cta1.d'))}</p><a class="btn btn--sm" href="book.html?service=notsure" data-service="notsure"><span>${esc(t('dp.cta1.btn'))}</span>${icon('arrow')}</a></article>
      <article class="doc-card doc-card--cta doc-card--ink"><span class="opt-icon">${icon('message')}</span><h3>${esc(t('dp.cta2.t'))}</h3><p>${esc(t('dp.cta2.d'))}</p><a class="btn btn--wa btn--sm" href="${LINKS.wa}" rel="noopener" target="_blank">${icon('whatsapp')}<span>${esc(t('cta.whatsapp'))}</span></a></article></div>`;
    /* The two help cards share one block. Where the last row of doctors leaves two or more empty places,
       the block fills them, one card above the other, each half a doctor card tall. Otherwise it is a short
       band across the full width below the doctors; when that band is wide, each card puts icon, text and
       button on one line. */
    let helpW = 0;
    const fitHelp = (force) => {
      const box = host.querySelector('[data-doc-help]'); if (!box) return;
      const w = host.clientWidth; if (!force && w === helpW) return; helpW = w;
      const cols = getComputedStyle(host).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
      const n = host.querySelectorAll('.doc-card:not(.doc-card--cta)').length;
      const left = n % cols ? cols - (n % cols) : 0;
      const stack = left >= 2;
      box.style.gridColumn = stack ? `span ${left}` : '1 / -1';
      box.classList.toggle('doc-help--stack', stack);
      const card = box.firstElementChild.getBoundingClientRect().width;
      box.classList.toggle('doc-help--row', !stack && card >= 540);
    };
    if ('ResizeObserver' in window) new ResizeObserver(() => fitHelp()).observe(host);
    const draw = () => {
      const list = DOCTORS.filter(matches);
      host.innerHTML = (list.length ? list.map(card).join('') : `<div class="svc-empty"><p>${esc(t('dp.none'))}</p></div>`) + extras();
      fitHelp(true);
      if (chipsHost) chipsHost.innerHTML = FILTERS.map(f => { const n = DOCTORS.filter(d => f === 'all' || d.tags.includes(f)).length; return `<button type="button" class="chip" data-f="${f}" aria-pressed="${f === filter}">${esc(t('filter.' + f))} <span class="chip-count">${n}</span></button>`; }).join('');
      if (countHost) countHost.textContent = tn('dp.count', list.length);
      if (synNote) synNote.hidden = !words().some(w => synFor(w).some(g => g.peds));
    };
    const drawPop = () => { if (popHost) popHost.innerHTML = `<span>${esc(t('u.pop'))}</span>` + POP.map(k => `<button type="button" class="chip chip--sm" data-pop="${k}">${esc(t('u.pop.' + k))}</button>`).join(''); };
    if (chipsHost) chipsHost.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; filter = b.dataset.f; draw(); });
    if (popHost) popHost.addEventListener('click', e => { const b = e.target.closest('[data-pop]'); if (!b || !search) return; search.value = t('u.pop.' + b.dataset.pop); draw(); search.focus(); });
    if (search) search.addEventListener('input', draw);
    draw(); drawPop(); renderers.push(draw, drawPop);
  }

  /* ---------- Booking: one form and a live preview of the WhatsApp message ---------- */
  const DAYS = ['any', 'mon', 'tue', 'wed', 'thu', 'fri'];
  // Half-hour times inside opening hours (9:00–17:00), none over lunch (12:00–13:00). A wish: reception confirms it.
  const TIMES = ['any', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];
  const timeLabel = v => v === 'any' ? t('time.any') : v;
  const WHO = ['adult', 'child', 'preg'];
  const digits = s => s.replace(/\D/g, '').length;
  /* The browser opens WhatsApp with the text written out; the visitor presses send there */
  const waHref = text => `${LINKS.wa}?text=${encodeURIComponent(text)}`;
  const openWhatsApp = url => window.open(url, '_blank', 'noopener');

  /* What is being asked for, and the message it makes. The form on the page and the drawer each hold their own.
     The patient's details are kept only here, in memory: they are never saved, and leave the page only in that message. */
  function bookingState() {
    const st = { who: 'adult', service: null, doctor: '', day: 'any', time: 'any', name: '', dob: '', phone: '', note: '', opened: '' };
    const applyService = id => {
      if (!OPTIONS.some(o => o.id === id)) return false;
      st.service = id;
      if (st.doctor && !docById(st.doctor).services.includes(id)) st.doctor = '';
      if (id === 'pediatrics') st.who = 'child'; else if (id === 'womens' && st.who === 'child') st.who = 'adult';
      return true;
    };
    const applyDoctor = id => {
      const d = docById(id); if (!d) return false;
      st.doctor = id;
      if (!st.service || !d.services.includes(st.service)) st.service = d.services[0] || 'notsure';
      if (d.tags.length === 1 && d.tags[0] === 'children') st.who = 'child';
      return true;
    };
    const applyWho = w => {
      st.who = w;
      if (w === 'child' && (!st.service || st.service === 'womens')) applyService('pediatrics');
      if (w === 'preg' && (!st.service || st.service === 'family' || st.service === 'pediatrics')) applyService('womens');
    };
    const message = () => {
      const d = st.doctor ? docById(st.doctor) : null;
      return [
        [null, t('u.msg.hi')],
        [t('u.msg.for'), t('u.who.' + st.who)],
        [t('u.msg.service'), st.service ? t('opt.' + st.service) : t('u.msg.none')],
        [t('u.msg.doctor'), d ? docName(d) : t('wz.first')],
        [t('u.msg.when'), `${t('day.' + st.day)} · ${timeLabel(st.time)}`],
        [t('u.msg.patient'), st.name.trim() ? st.name.trim() + (st.dob ? `, ${t('u.msg.born')} ${st.dob.split('-').reverse().join('.')}` : '') : t('u.msg.blank')],
        [t('u.msg.phone'), st.phone.trim() || t('u.msg.blank')],
        ...(st.note.trim() ? [[t('u.msg.note'), st.note.trim()]] : [])
      ];
    };
    // the first thing still missing, in form order
    const missing = () => !st.service ? 'service' : !st.name.trim() ? 'name' : digits(st.phone) < 9 ? 'phone' : '';
    const send = () => {
      st.opened = waHref(message().map(([k, v]) => k ? `${k}: ${v}` : v + '\n').join('\n'));
      if (LIVE_BOOKING) openWhatsApp(st.opened);
    };
    // what each missing field says, and whether it is now filled in
    const errorText = f => t(f === 'service' ? 'u.f.choose' : 'cb.err.' + f);
    const filled = f => f === 'service' ? !!st.service : f === 'name' ? !!st.name.trim() : digits(st.phone) >= 9;
    return { st, applyService, applyDoctor, applyWho, message, missing, send, errorText, filled };
  }

  /* The time buttons, shared by both forms */
  const timeChips = name => `<fieldset class="bkd-set bk-times"><legend>${esc(t('u.f.time'))}</legend><div class="bkd-chips">${TIMES.map(v => `<label class="bkd-chip"><input type="radio" name="${name}" value="${v}"><span>${esc(timeLabel(v))}</span></label>`).join('')}</div></fieldset>`;

  /* The four typed details, shared by both forms (ids start with the form's prefix) */
  const typedFields = p => {
    const opt = `<small>(${esc(t('u.f.optional'))})</small>`, today = new Date().toISOString().slice(0, 10);
    return [
      ['name', esc(t('u.f.name')), `<input id="${p}-name" data-typed="name" autocomplete="name" enterkeyhint="next" aria-describedby="${p}-name-err" required>`],
      ['phone', esc(t('wz.phone')), `<input id="${p}-phone" data-typed="phone" type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="next" placeholder="+996 700 123 456" aria-describedby="${p}-phone-err" required>`],
      ['dob', `${esc(t('u.f.dob'))} ${opt}`, `<input id="${p}-dob" data-typed="dob" type="date" autocomplete="bday" max="${today}">`],
      ['note', `${esc(t('u.f.note'))} ${opt}`, `<textarea id="${p}-note" data-typed="note" rows="1" maxlength="400" placeholder="${esc(t('u.f.sampleNote'))}"></textarea>`]
    ];
  };
  const howItWorks = () => `<ol class="how3">${[1, 2, 3].map(n => `<li><b>${n}</b><span>${esc(t('u.steps.' + n))}</span></li>`).join('')}</ol>`;
  const openedNote = url => `${icon('check', 'inline-icon')}<span>${esc(t('u.pv.sent'))}${LIVE_BOOKING ? ` <a href="${esc(url)}" target="_blank" rel="noopener">${esc(t('u.pv.again'))}</a>` : ''}</span>`;
  /* Shows or clears one field's error ("service", "name" or "phone") */
  function fieldError(root, p, field, text) {
    const input = root.querySelector(`#${p}-${field === 'service' ? 'svc' : field}`), msg = root.querySelector(`#${p}-${field === 'service' ? '' : field + '-'}err`);
    msg.hidden = !text; if (text) msg.querySelector('span').textContent = text;
    if (text) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    return input;
  }

  /* The booking form on the home and booking pages (Figma concept 62, "the sign at night"). The cream card around it,
     its heading and the photo of the clinic's lit sign are in the page's own HTML (.night). */
  function Booking(host) {
    const { st, applyService, applyDoctor, applyWho, missing, send, errorText, filled } = bookingState();
    const q = new URLSearchParams(location.search);
    if (q.get('doctor')) applyDoctor(q.get('doctor')); else if (q.get('service')) applyService(q.get('service'));
    const chips = (name, legend, values, label, full) => `<fieldset class="bkd-set"><legend>${esc(legend)}</legend><div class="bkd-chips">${values.map(v => `<label class="bkd-chip"><input type="radio" name="bk-${name}" value="${v}"${full ? ` aria-label="${esc(full(v))}"` : ''}><span>${esc(label(v))}</span></label>`).join('')}</div></fieldset>`;
    const errorLine = id => `<p class="bk-err" id="${id}" role="alert" hidden>${icon('info')}<span></span></p>`;
    const select = (id, label, opts, extra, after) => `<div class="bkd-set"><label for="${id}">${label}</label><span class="bkd-select"><select id="${id}"${extra || ''}>${opts}</select>${icon('chevron')}</span>${after || ''}</div>`;
    const typed = ([name, label, control]) => `<div class="bkd-set"><label for="bk-${name}">${label}</label>${control}${errorLine(`bk-${name}-err`)}</div>`;

    function draw() {
      const field = Object.fromEntries(typedFields('bk').map(f => [f[0], typed(f)]));
      host.innerHTML = `<form class="bk-form" tabindex="-1" novalidate>
        ${chips('who', t('u.f.who'), WHO, w => t('u.who.' + w))}
        <div class="night-two">
          ${select('bk-svc', esc(t('u.f.service')), `<option value="" disabled hidden>${esc(t('u.f.pick'))}</option>${OPTIONS.map(o => `<option value="${o.id}">${esc(t('opt.' + o.id))}</option>`).join('')}`, ' aria-describedby="bk-err"', errorLine('bk-err'))}
          ${select('bk-doc', `${esc(t('u.f.doctor'))} <small>(${esc(t('u.f.optional'))})</small>`, '')}
        </div>
        ${chips('day', t('u.f.day'), DAYS, v => t('u.day.' + v), v => t('day.' + v))}
        ${timeChips('bk-time')}
        <div class="night-two">${field.name}${field.phone}</div>
        ${field.note}
        <button type="submit" class="btn btn--wa btn--block">${icon('whatsapp')}<span>${esc(t('u.pv.send'))}</span></button>
        <p class="bk-status" role="status" aria-live="polite"></p>
        <p class="night-after">${esc(t('u.night.after'))}</p>
        <p class="night-privacy">${icon('lock')}<span>${esc(t('u.f.privacy'))}</span></p>
      </form>`;
      update();
    }

    function update() {
      host.querySelectorAll('input[type="radio"]').forEach(r => { r.checked = r.value === st[r.name.slice(3)]; });
      const svc = host.querySelector('#bk-svc'), opt = OPTIONS.find(o => o.id === st.service);
      svc.value = opt ? opt.id : '';
      svc.classList.toggle('is-empty', !opt);
      host.querySelector('#bk-doc').innerHTML = `<option value="">${esc(t('wz.first'))}</option>` + doctorsFor(st.service).map(d => `<option value="${d.id}"${d.id === st.doctor ? ' selected' : ''}>${esc(docName(d))} · ${esc(docRole(d))}</option>`).join('');
      host.querySelectorAll('[data-typed]').forEach(i => { if (i.value !== st[i.dataset.typed]) i.value = st[i.dataset.typed]; });
      host.querySelector('.bk-status').innerHTML = st.opened ? openedNote(st.opened) : '';
      ['service', 'name', 'phone'].forEach(f => { if (filled(f)) fieldError(host, 'bk', f, ''); });
    }

    const changed = () => { st.opened = ''; update(); };
    host.addEventListener('input', e => { const f = e.target.dataset.typed; if (f) { st[f] = e.target.value; changed(); } });
    host.addEventListener('change', e => {
      const { id, name, value } = e.target;
      if (name === 'bk-who') { applyWho(value); changed(); }
      if (name === 'bk-day' || name === 'bk-time') { st[name.slice(3)] = value; changed(); }
      if (id === 'bk-svc') { applyService(value); changed(); }
      if (id === 'bk-doc') { if (value) applyDoctor(value); else st.doctor = ''; changed(); }
    });
    host.addEventListener('submit', e => {
      e.preventDefault();
      const f = missing();
      if (f) { fieldError(host, 'bk', f, errorText(f)).focus(); return; }
      send(); update();
    });

    const card = host.closest('.night-card') || host;
    const reveal = () => {
      const form = host.querySelector('.bk-form');
      form.focus({ preventScroll: true });
      // the orange flash plays once the form has arrived (scrollend), so it is not spent while the page is still moving
      let done = false, timer = 0;
      const flash = () => { if (done) return; done = true; window.removeEventListener('scrollend', flash); clearTimeout(timer); form.classList.remove('is-flash'); void form.offsetWidth; form.classList.add('is-flash'); };
      const before = scrollY;
      card.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
      if (calm()) { flash(); return; }
      window.addEventListener('scrollend', flash);
      timer = setTimeout(flash, 'onscrollend' in window ? 1500 : 700); // safety net; 700 ms is about a smooth scroll where scrollend is missing
      // already in place (nothing scrolls): flash straight away
      requestAnimationFrame(() => requestAnimationFrame(() => { if (scrollY === before) flash(); }));
    };
    draw(); renderers.push(draw);
    return {
      setService(id) { if (applyService(id)) { changed(); reveal(); } },
      setDoctor(id) { if (applyDoctor(id)) { changed(); reveal(); } },
      show() { card.scrollIntoView(); }
    };
  }

  /* ---------- The booking drawer (Figma booking concept 20) ----------
     It slides in from the right, and only when a "Book a visit" link is clicked; the link's doctor or service is filled
     in. A <dialog>, so Esc and Android's back button close it and the page behind cannot be reached meanwhile. */
  function BookingDrawer() {
    const { st, applyService, applyDoctor, applyWho, message, missing, send, errorText, filled } = bookingState();
    let el = null, fromBackdrop = false;
    const typed = ([name, label, control]) => `<div class="bkd-set"><label for="bkd-${name}">${label}</label>${control}<p class="bkd-err bkd-err--field" id="bkd-${name}-err" role="alert" hidden>${icon('info')}<span></span></p></div>`;
    const chips = (name, legend, values, label) => `<fieldset class="bkd-set"><legend>${esc(legend)}</legend><div class="bkd-chips">${values.map(v => `<label class="bkd-chip"><input type="radio" name="${name}" value="${v}"><span>${esc(label(v))}</span></label>`).join('')}</div></fieldset>`;
    const select = (id, label, opts, extra) => `<div class="bkd-set"><label for="${id}">${label}</label><span class="bkd-select"><select id="${id}"${extra || ''}>${opts}</select>${icon('chevron')}</span></div>`;

    function draw() {
      el.innerHTML = `<div class="bkd-sheet">
        <div class="bkd-head"><h2 id="bkd-t">${esc(t('cta.online'))}</h2><button type="button" class="bkd-x" data-close aria-label="${esc(t('nav.close'))}">${icon('x')}</button></div>
        <div class="bkd-body">
          ${howItWorks()}
          ${chips('bkd-who', t('u.f.who'), WHO, w => t('u.who.' + w))}
          ${select('bkd-svc', esc(t('u.f.service')), `<option value="" disabled hidden>${esc(t('u.f.pick'))}</option>${OPTIONS.map(o => `<option value="${o.id}">${esc(t('opt.' + o.id))}</option>`).join('')}`, ' aria-describedby="bkd-err"')}
          <p class="bkd-err" id="bkd-err" role="alert" hidden>${icon('info')}<span></span></p>
          ${select('bkd-doc', `${esc(t('u.f.doctor'))} <small>(${esc(t('u.f.optional'))})</small>`, '')}
          ${chips('bkd-day', t('u.f.day'), DAYS, v => t('day.' + v))}
          ${timeChips('bkd-time')}
          <p class="bkd-hint">${icon('clock')}<span>${esc(t('wz.slotsNote'))}</span></p>
          <p class="bkd-title">${esc(t('u.f.details'))}</p>
          ${typedFields('bkd').map(typed).join('')}
          <details class="bkd-msg"><summary><span>${esc(t('u.pv.title'))}</span>${icon('chevron')}</summary><p>${esc(t('u.msg.hi'))}</p><dl data-lines></dl></details>
          <p class="bkd-hint">${icon('lock')}<span>${esc(t('u.f.privacy'))}</span></p>
        </div>
        <div class="bkd-foot">
          <button type="button" class="btn btn--wa btn--block" data-send>${icon('whatsapp')}<span>${esc(t('u.pv.send'))}</span></button>
          <p class="bkd-status" role="status" aria-live="polite"></p>
          <p class="bkd-how">${esc(t('u.pv.how'))}</p>
          <p class="bkd-ask">${esc(t('u.q.title'))} <a href="${LINKS.wa}" rel="noopener" target="_blank">${esc(t('cta.whatsapp'))}</a></p>
        </div>
      </div>`;
      update();
    }

    function update() {
      [['bkd-who', st.who], ['bkd-day', st.day], ['bkd-time', st.time]].forEach(([name, value]) => el.querySelectorAll(`input[name="${name}"]`).forEach(i => { i.checked = i.value === value; }));
      const svc = el.querySelector('#bkd-svc'); svc.value = st.service || ''; svc.classList.toggle('is-empty', !st.service);
      el.querySelector('#bkd-doc').innerHTML = `<option value="">${esc(t('wz.first'))}</option>` + doctorsFor(st.service).map(d => `<option value="${d.id}"${d.id === st.doctor ? ' selected' : ''}>${esc(docName(d))} · ${esc(docRole(d))}</option>`).join('');
      el.querySelectorAll('[data-typed]').forEach(i => { if (i.value !== st[i.dataset.typed]) i.value = st[i.dataset.typed]; });
      el.querySelector('[data-lines]').innerHTML = message().slice(1).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
      el.querySelector('.bkd-status').innerHTML = st.opened ? openedNote(st.opened) : '';
      el.querySelector('.bkd-how').hidden = !!st.opened;
      ['service', 'name', 'phone'].forEach(f => { if (filled(f)) fieldError(el, 'bkd', f, ''); });
    }

    function build() {
      el = document.createElement('dialog');
      el.className = 'bkd'; el.setAttribute('aria-labelledby', 'bkd-t');
      document.body.appendChild(el);
      el.addEventListener('pointerdown', e => { fromBackdrop = e.target === el; });
      el.addEventListener('click', e => {
        // a click on the dimmed page closes it; a drag that started inside and ended there does not
        if ((e.target === el && fromBackdrop) || e.target.closest('[data-close]')) { el.close(); return; }
        if (!e.target.closest('[data-send]')) return;
        const f = missing();
        if (f) { const input = fieldError(el, 'bkd', f, errorText(f)); input.focus({ preventScroll: true }); input.closest('.bkd-set').scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); return; }
        send(); update();
      });
      el.addEventListener('input', e => { const f = e.target.dataset.typed; if (f) { st[f] = e.target.value; st.opened = ''; update(); } });
      el.addEventListener('change', e => {
        const { id, name, value } = e.target;
        if (name === 'bkd-who') applyWho(value);
        else if (name === 'bkd-day') st.day = value;
        else if (name === 'bkd-time') st.time = value;
        else if (id === 'bkd-svc') applyService(value);
        else if (id === 'bkd-doc') { if (value) applyDoctor(value); else st.doctor = ''; }
        else return;
        st.opened = ''; update();
      });
      el.addEventListener('close', () => { document.body.style.overflow = ''; document.body.style.paddingRight = ''; });
      draw(); renderers.push(draw);
    }

    return {
      open({ doctor, service }) {
        if (!el) build();
        if (doctor) applyDoctor(doctor); else if (service) applyService(service);
        st.opened = ''; update();
        const scrollbar = innerWidth - document.documentElement.clientWidth;
        document.body.style.overflow = 'hidden'; if (scrollbar) document.body.style.paddingRight = scrollbar + 'px';
        el.querySelector('.bkd-msg').open = false;
        el.showModal();
        el.querySelector('.bkd-body').scrollTop = 0;
      }
    };
  }

  /* ---------- Copy the clinic's number ---------- */
  function copyButton() { return `<button type="button" class="btn btn--light btn--sm copy-btn" data-copy="${LINKS.phoneRaw}">${icon('copy')}<span class="copy-num">${LINKS.phoneText}</span><span class="visually-hidden" data-copy-label>${esc(t('u.copy'))}</span></button>`; }
  function copyText(text) {
    const legacy = () => new Promise((ok, fail) => { const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy') ? ok() : fail(); } catch (err) { fail(err); } ta.remove(); });
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(legacy);
    return legacy();
  }
  /* Home, "What we can help with": how many doctors you may see for each ("5 specialists"); redrawn on a language change */
  function mountCounts() {
    document.querySelectorAll('[data-count]').forEach(el => {
      const n = DOCTORS.filter(d => d.services.includes(el.dataset.count)).length;
      const draw = () => { el.textContent = tn('dp.count', n); }; draw(); renderers.push(draw);
    });
  }
  /* Its columns: the one under the mouse or the keyboard focus opens. By touch on a screen wide enough to show columns,
     the first tap opens a closed one and the next follows its link. */
  function mountColumns() {
    const cols = [...document.querySelectorAll('.u-col')];
    const wide = matchMedia('(min-width: 1160px)');
    const open = col => cols.forEach(c => c.classList.toggle('is-open', c === col));
    cols.forEach(col => {
      let touch = false;
      col.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(col); });
      col.addEventListener('focus', () => { if (col.matches(':focus-visible')) open(col); });
      col.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; });
      col.addEventListener('click', e => {
        if (touch && wide.matches && !col.classList.contains('is-open')) { e.preventDefault(); e.stopPropagation(); open(col); }
        touch = false;
      });
    });
  }
  function mountCopySlots() { document.querySelectorAll('[data-copy-slot]').forEach(el => { const draw = () => { el.innerHTML = copyButton(); }; draw(); renderers.push(draw); }); }

  /* ---------- Open or closed now (Mon–Fri 9:00–17:00, lunch 12:00–13:00, Bishkek time; public holidays not known) ---------- */
  function mountOpenStatus() {
    document.querySelectorAll('[data-open-status]').forEach(status => {
      const text = status.querySelector('[data-status-text]');
      const update = () => {
        const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bishkek', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
        const part = type => (parts.find(p => p.type === type) || {}).value;
        const day = part('weekday'); const min = Number(part('hour')) * 60 + Number(part('minute'));
        const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day);
        let key = 'v.st.monday', state = 'closed';
        if (weekday && min >= 540 && min < 720) { key = 'v.st.open12'; state = 'open'; }
        else if (weekday && min >= 720 && min < 780) { key = 'v.st.lunch'; state = 'lunch'; }
        else if (weekday && min >= 780 && min < 1020) { key = 'v.st.open17'; state = 'open'; }
        else if (weekday && min < 540) key = 'v.st.today';
        else if (['Mon', 'Tue', 'Wed', 'Thu', 'Sun'].includes(day)) key = 'v.st.tomorrow';
        status.dataset.state = state; text.dataset.i18n = key; text.textContent = t(key);
      };
      update(); setInterval(update, 60000);
    });
  }

  /* ---------- Services page ---------- */
  function mountServices() {
    const host = document.querySelector('[data-services]'); if (!host) return;
    const filterSel = document.querySelector('[data-svc-filter]');
    const navHost = document.querySelector('[data-svc-nav]');
    const search = document.getElementById('svc-q');
    let filter = 'all';
    const query = () => (search ? search.value.trim().toLowerCase() : '');
    const matches = s => {
      if (filter !== 'all' && !s.tags.includes(filter)) return false;
      const q = query(); if (!q) return true;
      const hay = (t('svc.' + s.id) + ' ' + t('svc.' + s.id + '.d')).toLowerCase();
      return q.split(/\s+/).every(w => hay.includes(w.length > 6 ? w.slice(0, 6) : w));
    };
    const docRow = s => {
      const docs = s.docs.map(docById).filter(Boolean);
      if (!docs.length) return `<p class="svc-who">${icon('users')}<span>${esc(t('sf.ask'))}</span></p>`;
      const names = docs.map(docName);
      return `<div class="svc-who"><span class="mini-avatars">${docs.slice(0, 4).map(d => d.photo ? `<img src="${IMG}${d.photo}" alt="" width="32" height="32" loading="lazy">` : `<span class="mini-initials">${d.initials}</span>`).join('')}</span><span>${esc(names.length > 2 ? names.slice(0, 2).join(', ') + ' +' + (names.length - 2) : names.join(', '))}</span></div>`;
    };
    const card = s => `<article class="svc-tile">
      ${s.img ? `<div class="svc-media"><img src="${IMG}${s.img}" alt="" loading="lazy" width="400" height="250"><span class="svc-badge">${icon(s.icon)}</span></div>` : `<div class="svc-media svc-media--tile"><span class="svc-sun">${icon(s.icon)}</span></div>`}
      <div class="svc-tile-body"><h3>${esc(t('svc.' + s.id))}</h3><p>${esc(t('svc.' + s.id + '.d'))}</p>${docRow(s)}
        <a class="btn btn--sm" href="book.html?service=${s.book}"><span>${esc(t('cta.request'))}</span>${icon('arrow')}</a></div>
    </article>`;
    const draw = () => {
      const visible = SERVICES.filter(matches);
      host.innerHTML = SVC_GROUPS.map(g => { const list = visible.filter(s => s.g === g); if (!list.length) return ''; return `<section class="svc-block" id="${g}" aria-labelledby="${g}-t">
          <div class="svc-block-head"><h2 id="${g}-t">${esc(t('svc.' + g))}</h2><p>${esc(t('svc.' + g + '.d'))}</p></div>
          <div class="svc-grid">${list.map(card).join('')}</div></section>`; }).join('') || `<div class="svc-empty"><p>${esc(t('sf.none'))}</p><a class="btn" href="book.html?service=notsure"><span>${esc(t('opt.notsure'))}</span>${icon('arrow')}</a></div>`;
      if (filterSel) {
        filterSel.innerHTML = SVC_FILTERS.map(f => `<option value="${f}"${f === filter ? ' selected' : ''}>${esc(t('sf.' + f))}</option>`).join('');
        filterSel.closest('[data-svc-filter-box]').classList.toggle('is-set', filter !== 'all');
      }
      if (navHost) navHost.innerHTML = `<p class="svc-nav-title">${esc(t('sf.jump'))}</p>` + SVC_GROUPS.map(g => { const n = visible.filter(s => s.g === g).length; return `<a href="#${g}"${n ? '' : ' aria-disabled="true" tabindex="-1"'}><span>${esc(t('svc.' + g))}</span><b>${n}</b></a>`; }).join('');
      const status = document.querySelector('[data-svc-count]'); if (status) status.textContent = tn('sf.count', visible.length);
    };
    if (filterSel) filterSel.addEventListener('change', () => { filter = SVC_FILTERS.includes(filterSel.value) ? filterSel.value : 'all'; draw(); });
    if (search) search.addEventListener('input', draw);
    draw(); renderers.push(draw);
  }

  /* ---------- Map: the clinic's pin on OpenStreetMap ----------
     Leaflet (assets/vendor/leaflet, BSD-2) loads only when a map card comes near the screen, so pages without a
     visible map never fetch it. The wheel scrolls the page, not the map; on touch screens one finger scrolls the page
     and two fingers zoom. The point is the clinic's own O-Doctor listing (Isakeev St 18/15, block 3); OpenStreetMap
     agrees (it sits among blocks 18/9, 18/10 and 18/16). The pin is moved up into the part of the map that the text
     panel leaves free. */
  const CLINIC_LL = [42.858525, 74.682501];
  function mountMaps() {
    const hosts = [...document.querySelectorAll('[data-map]')];
    if (!hosts.length || !('IntersectionObserver' in window)) return;
    let leaflet = null;
    const loadLeaflet = () => leaflet || (leaflet = new Promise((resolve, reject) => {
      // before the site's own stylesheets, so the site's map styling wins over Leaflet's defaults
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'assets/vendor/leaflet/leaflet.css'; document.head.insertBefore(css, document.querySelector('link[rel="stylesheet"]'));
      const js = document.createElement('script'); js.src = 'assets/vendor/leaflet/leaflet.js'; js.onload = () => resolve(window.L); js.onerror = reject; document.head.appendChild(js);
    }));
    const start = host => loadLeaflet().then(L => {
      const card = host.closest('.map-card'), panel = card && card.querySelector('.map-panel');
      const touch = matchMedia('(pointer: coarse)').matches;
      const still = calm(); const map = L.map(host, { zoomAnimation: !still, fadeAnimation: !still, markerZoomAnimation: !still, center: CLINIC_LL, zoom: 16, minZoom: 11, maxZoom: 19, scrollWheelZoom: false, dragging: !touch, tap: false, zoomControl: false, attributionControl: false });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
      L.control.attribution({ position: 'topleft', prefix: false }).addTo(map);
      L.control.zoom({ position: 'topright', zoomInText: icon('plus'), zoomOutText: icon('minus') }).addTo(map);
      L.marker(CLINIC_LL, { keyboard: false, interactive: false, icon: L.divIcon({ className: 'map-pin', iconSize: [0, 0], iconAnchor: [0, 0], html: '<span class="map-pin-drop"></span><span class="map-pin-name">MercyMed</span>' }) }).addTo(map);
      const label = () => { [['in', 'map.in'], ['out', 'map.out']].forEach(([k, key]) => { const a = host.querySelector('.leaflet-control-zoom-' + k); if (a) { a.title = t(key); a.setAttribute('aria-label', t(key)); } }); };
      label(); renderers.push(label);
      // Centre the pin (and its name above it) in the part of the map the panel does not cover
      const place = () => {
        map.invalidateSize();
        const m = host.getBoundingClientRect(), p = panel ? panel.getBoundingClientRect() : null;
        const covered = p && p.top < m.bottom ? m.bottom - p.top : 0;
        map.setView(CLINIC_LL, map.getZoom(), { animate: false });
        map.panBy([0, Math.round(covered / 2 - 27)], { animate: false });
      };
      place();
      let w = host.clientWidth, h = host.clientHeight;
      if ('ResizeObserver' in window) new ResizeObserver(() => { if (host.clientWidth !== w || host.clientHeight !== h) { w = host.clientWidth; h = host.clientHeight; place(); } }).observe(host);
      card.classList.add('map-ready');
    }).catch(() => {});
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); start(e.target); } }), { rootMargin: '300px 0px' });
    hosts.forEach(h => io.observe(h));
  }

  /* ---------- Home hero: say what you need, leave a number, reception calls back (Figma design 31) ----------
     Step 1: tap a popular reason, or type a service, a symptom or a doctor's name in English, Russian or Kyrgyz.
     Matching starts at the 2nd letter, forgives one wrong, missing or extra letter, and shows up to three suggestions.
     "Not sure who to see" (a family doctor) and WhatsApp are always offered, so a search never ends empty.
     Words about a child put pediatrics first; words about an adult put adult care first.
     Step 2 asks only for a name, a phone number and a time of day. Step 3 confirms.
     Sending opens WhatsApp with the request written out for reception; the visitor presses send there. Nothing is
     stored. Sending without that press would need a server and the WhatsApp Business API. */
  const CB_KIDS = ['child', 'kid', 'baby', 'son', 'daughter', 'toddler', 'infant', 'newborn', 'boy', 'girl',
    'дети', 'детей', 'детск', 'детям', 'ребен', 'малыш', 'сын', 'доч', 'младен', 'новорожд', 'мальчик', 'девоч', 'бала', 'ымыркай', 'уул', 'кыз'];
  const CB_ADULTS = ['adult', 'grown', 'husband', 'wife', 'grand', 'mom', 'mum', 'dad', 'взросл', 'муж', 'жена', 'мама', 'папа', 'бабуш', 'дедуш', 'чоң', 'күйөө', 'апа', 'ата'];
  // More filler words for sentences typed into the hero search (STOP above covers the rest)
  const CB_STOP = ['to', 'at', 'on', 'it', 'he', 'she', 'his', 'her', 'we', 'they', 'can', 'get', 'want', 'some', 'very', 'since', 'day', 'days', 'old',
    'year', 'years', 'got', 'feel', 'feels', 'feeling', 'also', 'unwell', 'ill', 'по', 'от', 'не', 'что', 'как', 'есть', 'очень', 'уже', 'дня', 'дней',
    'лет', 'года', 'хочу', 'можно', 'это', 'заболел', 'заболела', 'жаш', 'күн', 'абдан', 'эле', 'да', 'дагы', 'ооруп', 'калды'];
  const PEDS = DOCTORS.filter(d => d.services.includes('pediatrics')).map(d => d.id);
  /* What people come for. svc = service names shown under the title; docs = who they may see; who = the end of that line
     (a key, '' for nothing, or left out for the doctors' names when there are one or two). kids/adults: 'only' = for that
     age group alone, 'also' = for children too. Title text: cb.i.<id> */
  const CB = [
    { id: 'kidcough', icon: 'baby', svc: ['svc.pediatrics'], docs: PEDS, who: 'peds', kids: 'only',
      stems: ['cough', 'fever', 'temperat', 'cold', 'flu', 'sneez', 'runny', 'кашл', 'кашел', 'температ', 'жар', 'простуд', 'насморк', 'грипп', 'орви', 'жөтөл', 'ысытма', 'ысык', 'суук', 'тумоо'] },
    { id: 'adultcough', icon: 'lungs', svc: ['svc.internal'], docs: ['nd'], adults: 'only',
      stems: ['cough', 'breath', 'lung', 'asthm', 'bronch', 'pneum', 'кашл', 'кашел', 'дыха', 'одышк', 'легк', 'легоч', 'астм', 'бронх', 'пневм', 'жөтөл', 'өпкө', 'дем'] },
    { id: 'kid', icon: 'baby', svc: ['svc.pediatrics'], docs: PEDS, who: 'peds', stems: [...CB_KIDS, 'pediatr', 'педиатр'] },
    { id: 'cold', icon: 'stethoscope', svc: ['svc.family'], docs: ['ip', 'nd'], adults: 'only',
      stems: ['cold', 'flu', 'influenz', 'fever', 'temperat', 'sneez', 'runny', 'простуд', 'грипп', 'орви', 'орз', 'температ', 'насморк', 'жар', 'суук', 'тумоо', 'ысытма', 'ысык'] },
    { id: 'allergy', icon: 'stethoscope', svc: ['svc.pediatrics', 'svc.family'], docs: [...PEDS, 'nd'], who: '', kids: 'also',
      stems: ['allerg', 'rash', 'itch', 'hives', 'аллерг', 'сып', 'зуд', 'крапивн', 'бөртүк', 'кычыш'] },
    { id: 'ent', icon: 'stethoscope', svc: ['svc.pediatrics', 'svc.family'], docs: [...PEDS, 'nd'], who: '', kids: 'also',
      stems: ['ent', 'ear', 'nose', 'throat', 'sinus', 'tonsil', 'лор', 'ух', 'уш', 'нос', 'горл', 'гаймор', 'миндал', 'кулак', 'кулаг', 'мурун', 'мурн', 'тамак', 'тамаг'] },
    { id: 'head', icon: 'stethoscope', svc: ['svc.pediatrics', 'svc.family'], docs: [...PEDS, 'nd'], who: '', kids: 'also',
      stems: ['head', 'migrain', 'dizz', 'neuro', 'faint', 'голов', 'мигрен', 'невр', 'нерв', 'обморок', 'баш'] },
    { id: 'heart', icon: 'ekg', svc: ['svc.ekg', 'svc.family'], docs: ['ip', 'nd'], who: '',
      stems: ['heart', 'cardio', 'ecg', 'ekg', 'pressure', 'palpit', 'сердц', 'кардио', 'экг', 'давлен', 'жүрөк', 'басым'] },
    { id: 'pregnancy', icon: 'venus', svc: ['svc.gyn', 'svc.ultrasound', 'svc.birth'], docs: ['ss', 'ma'], who: '',
      stems: ['pregn', 'birth', 'doula', 'expect', 'берем', 'роды', 'родов', 'доул', 'кош', 'бойлуу', 'төрөт'] },
    { id: 'gyn', icon: 'venus', svc: ['svc.gyn'], docs: ['ss'], stems: ['gyn', 'women', 'woman', 'period', 'гинек', 'женск', 'менстр', 'аял', 'айыз'] },
    { id: 'ultrasound', icon: 'scan', svc: ['svc.ultrasound'], docs: ['ni'], stems: ['ultras', 'scan', 'sonog', 'узи', 'ультраз'] },
    { id: 'vision', icon: 'eye', svc: ['svc.vision'], docs: [], stems: ['eye', 'vision', 'sight', 'hearing', 'глаз', 'зрен', 'слух', 'көз', 'көрүү', 'угуу'] },
    { id: 'lab', icon: 'flask', svc: ['svc.lab'], docs: [], who: 'lab', stems: ['blood', 'lab', 'test', 'analys', 'urine', 'кров', 'анализ', 'лаборат', 'моч', 'тест', 'кан', 'заара'] },
    { id: 'certs', icon: 'file', svc: ['svc.certs', 'svc.checkups'], docs: [],
      stems: ['certif', 'school', 'kindergarten', 'sport', 'form', 'справк', 'школ', 'сад', 'спорт', 'маалымкат', 'мектеп', 'бакча', '086', '026'] },
    { id: 'checkup', icon: 'clipboard', svc: ['svc.checkups'], docs: ['jw', 'ip', 'nd'], who: 'checkup',
      stems: ['check', 'exam', 'prevent', 'screen', 'осмотр', 'медосм', 'профил', 'чекап', 'обслед', 'диспанс', 'текшер'] },
    { id: 'physio', icon: 'physio', svc: ['svc.physio'], docs: ['ms'],
      stems: ['back', 'spine', 'neck', 'joint', 'knee', 'physio', 'rehab', 'massag', 'спин', 'позвон', 'шея', 'шеи', 'сустав', 'колен', 'физио', 'реабил', 'массаж', 'бел', 'омуртка', 'моюн', 'муун', 'тизе'] },
    { id: 'home', icon: 'home', svc: ['svc.home'], docs: ['ip', 'nd'], who: 'home', stems: ['home', 'house', 'дом', 'вызов', 'үй'] },
    { id: 'notsure', icon: 'help', svc: ['svc.family'], docs: ['ip', 'nd'], who: 'notsure',
      stems: ['sure', 'unsure', 'know', 'general', 'gp', 'family', 'семей', 'терапевт', 'знаю', 'билбей', 'үй-бүл'] },
    // and every doctor by name, in any of the three languages
    ...DOCTORS.map(d => ({ id: 'doc-' + d.id, doc: d, docs: [d.id] }))
  ];
  const CB_CHIPS = ['kid', 'checkup', 'pregnancy', 'ultrasound', 'lab', 'home', 'physio'];
  function mountCallback() {
    const host = document.querySelector('[data-callback]'); if (!host) return;
    const norm = s => String(s).toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}-]+/gu, ' ').trim();
    const items = CB.map(it => ({ it, stems: it.doc
      ? [...new Set(['en', 'ru', 'ky'].flatMap(l => norm((window.I18N[l] || {})['doc.' + it.doc.id + '.n'] || '').split(' ')).filter(w => w.length > 1))]
      : it.stems.map(norm) }));
    const kidStems = CB_KIDS.map(norm), adultStems = CB_ADULTS.map(norm);
    // a typed word fully fits a word beginning: "coughing" → "cough"; short beginnings only fit short words ("ear", not "earlier")
    const fits = (w, s) => w.startsWith(s) && (s.length > 3 || w.length - s.length <= 3);
    const lev = (a, b) => {
      let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
      for (let i = 1; i <= a.length; i++) { const cur = [i]; for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
      return prev[b.length];
    };
    // one wrong, missing or extra letter: "cogh", "ultrsound", "кашел"
    const near = (w, s) => s.length > 3 && [s.length - 1, s.length, s.length + 1].some(k => k <= w.length + 1 && lev(w.slice(0, k), s) <= 1);
    const match = q => {
      const words = norm(q).split(' ').filter(w => (w.length > 1 || /\d/.test(w)) && !STOP.includes(w) && !CB_STOP.includes(w));
      const scores = new Map();
      words.forEach((w, i) => {
        // a word that fits nothing as typed may still be half-typed (the last word only) or have a typo
        let hits = items.filter(({ stems }) => stems.some(s => fits(w, s))).map(({ it }) => [it, 3]);
        if (!hits.length && i === words.length - 1) hits = items.filter(({ stems }) => stems.some(s => s.startsWith(w))).map(({ it }) => [it, w.length > 2 ? 2 : 1]);
        if (!hits.length && w.length > 3) hits = items.filter(({ stems }) => stems.some(s => near(w, s))).map(({ it }) => [it, 2]);
        hits.forEach(([it, v]) => scores.set(it, (scores.get(it) || 0) + v));
      });
      const kid = words.some(w => kidStems.some(s => fits(w, s))), adult = words.some(w => adultStems.some(s => fits(w, s)));
      return [...scores].map(([it, v]) => {
        if (kid) { if (it.kids) v += 3; if (it.adults === 'only') v -= 3; }
        if (adult) { if (it.adults) v += 3; if (it.kids === 'only') v -= 3; }
        return [it, v];
      }).filter(h => h[1] > 0).sort((a, b) => b[1] - a[1] || CB.indexOf(a[0]) - CB.indexOf(b[0])).map(h => h[0]);
    };

    const NOTSURE = CB.find(it => it.id === 'notsure');
    const byId = id => CB.find(it => it.id === id);
    const fine = () => matchMedia('(pointer: fine)').matches;
    const digits = s => s.replace(/\D/g, '').length;
    const title = it => it.doc ? docName(it.doc) : t('cb.i.' + it.id);
    const who = it => {
      if (it.who === '') return '';
      if (it.who) return t('cb.who.' + it.who, { n: it.docs.length });
      const docs = it.docs.map(docById).filter(Boolean);
      return docs.length && docs.length < 3 ? docs.map(docName).join(', ') : '';
    };
    const sub = it => it.doc ? docRole(it.doc) : [...it.svc.map(k => t(k)), who(it)].filter(Boolean).join(' · ');
    const faces = docs => {
      const shown = docs.slice(0, 4), rest = docs.length - shown.length;
      return `<span class="cb-faces" aria-hidden="true">${shown.map(d => d.photo ? `<img src="${IMG}${d.photo}" alt="" width="34" height="34" loading="lazy">` : `<span>${d.initials}</span>`).join('')}${rest > 0 ? `<span>+${rest}</span>` : ''}</span>`;
    };
    const docsLine = (it, docs) => docs.length > 1 ? `${it.who === 'peds' ? t('cb.who.peds', { n: docs.length }) : tn('dp.count', docs.length)} · ${t('cb.first.n')}`
      : docs.length ? `${docName(docs[0])} · ${t('cb.first.1')}` : t('cb.first.0');
    const waLink = (cls, label) => `<a class="${cls}" href="${LINKS.wa}?text=${encodeURIComponent(t('cb.wa.unsure'))}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(label)}</span></a>`;
    const direct = () => `<div class="cb-direct"><a class="btn btn--light btn--sm btn--wa-soft" href="${LINKS.wa}" target="_blank" rel="noopener">${icon('whatsapp')}<span>WhatsApp</span></a><a class="btn btn--light btn--sm" href="${LINKS.phone}">${icon('phone')}<span>${LINKS.phoneText}</span></a></div>`;

    const st = { step: 1, q: '', pick: null, name: '', phone: '', when: 'any', err: '' };
    let shown = [];
    const steps = () => {
      const one = st.step === 1;
      return `<ol class="cb-steps"><li class="${one ? 'is-on' : 'is-done'}"${one ? ' aria-current="step"' : ''}><b>${one ? '1' : icon('check')}</b><span>${esc(t('cb.step1'))}</span></li><li${one ? '' : ' class="is-on" aria-current="step"'}><b>2</b><span>${esc(t('cb.step2'))}</span></li></ol>`;
    };
    const results = () => {
      const q = st.q.trim();
      if (q.length < 2) {
        shown = [];
        return `<p class="cb-label">${esc(t('cb.popular'))}</p><div class="cb-chips">${CB_CHIPS.map(id => `<button type="button" class="cb-chip" data-cb-pick="${id}">${esc(t('cb.c.' + id))}</button>`).join('')}${waLink('cb-chip cb-chip--wa', t('cb.c.ask'))}</div>`;
      }
      const found = match(q);
      shown = found.slice(0, 3);
      if (shown.length < 3 && !shown.includes(NOTSURE)) shown.push(NOTSURE);
      const row = (it, i) => {
        const pic = it.doc ? (it.doc.photo ? `<img class="cb-row-face" src="${IMG}${it.doc.photo}" alt="" width="40" height="40">` : `<span class="cb-row-icon">${it.doc.initials}</span>`) : `<span class="cb-row-icon">${icon(it.icon)}</span>`;
        return `<li><button type="button" class="cb-row${i ? '' : ' is-top'}" data-cb-pick="${it.id}">${pic}<span class="cb-row-text"><b>${esc(title(it))}</b><small>${esc(sub(it))}</small></span>${icon('arrow', 'cb-row-go')}</button></li>`;
      };
      const shownQ = q.length > 40 ? q.slice(0, 40) + '…' : q;
      return `<p class="cb-label">${esc(t(found.length ? 'cb.sugg' : 'cb.none', { q: shownQ }))}</p><ul class="cb-list">${shown.map(row).join('')}</ul>${waLink('cb-wa-link', t('cb.wa.find'))}`;
    };
    const viewFind = () => `${steps()}<h2 class="cb-title" id="cb-h" tabindex="-1">${esc(t('cb.q.title'))}</h2>
      <div class="cb-search">${icon('search')}<label class="visually-hidden" for="cb-q">${esc(t('cb.q.label'))}</label><input id="cb-q" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t('cb.q.ph'))}" value="${esc(st.q)}" aria-controls="cb-results"><button type="button" class="cb-clear" data-cb-clear aria-label="${esc(t('cb.clear'))}"${st.q ? '' : ' hidden'}>${icon('x')}</button></div>
      <div class="cb-results" id="cb-results" data-cb-results>${results()}</div>
      <p class="cb-or"><span>${esc(t('cb.or'))}</span></p>${direct()}`;
    const viewNumber = () => {
      const it = st.pick, docs = it.docs.map(docById).filter(Boolean);
      const bad = f => st.err === f ? ' aria-invalid="true" aria-describedby="cb-err"' : '';
      return `${steps()}<h2 class="visually-hidden" id="cb-h" tabindex="-1">${esc(t('cb.num.title'))}</h2>
      <div class="cb-chosen"><div><small>${esc(it.doc ? docRole(it.doc) : it.svc.map(k => t(k)).join(' · '))}</small><b>${esc(title(it))}</b></div><button type="button" class="cb-change" data-cb-back>${esc(t('cb.change'))}</button></div>
      <p class="cb-docs">${docs.length ? faces(docs) : `<span class="cb-docs-icon">${icon('users')}</span>`}<span>${esc(docsLine(it, docs))}</span></p>
      <form class="cb-form" data-cb-form novalidate>
        <div class="cb-fields">
          <div class="cb-field"><label for="cb-name">${esc(t('cb.name'))}</label><input id="cb-name" name="name" autocomplete="name" enterkeyhint="next" value="${esc(st.name)}" required${bad('name')}></div>
          <div class="cb-field"><label for="cb-phone">${esc(t('cb.phone'))}</label><input id="cb-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+996 700 123 456" value="${esc(st.phone)}" required${bad('phone')}></div>
        </div>
        ${st.err ? `<p class="cb-err" id="cb-err">${esc(t('cb.err.' + st.err))}</p>` : ''}
        <fieldset class="cb-when"><legend>${esc(t('cb.when'))}</legend><div class="cb-when-opts">${['morning', 'afternoon', 'any'].map(v => `<label><input type="radio" name="when" value="${v}"${st.when === v ? ' checked' : ''}><span>${esc(t('cb.t.' + v))}</span></label>`).join('')}</div></fieldset>
        <button class="btn btn--wa btn--block cb-send" type="submit">${icon('whatsapp')}<span>${esc(t('cb.send'))}</span></button>
        <p class="cb-note">${esc(t('cb.note'))}</p>
      </form>`;
    };
    const viewDone = () => `<div class="cb-done-icon">${icon('check')}</div>
      <h2 class="cb-title" id="cb-h" tabindex="-1">${esc(t('cb.done.t'))}</h2><p class="cb-done-p">${esc(t('cb.done.p'))}</p>
      <dl class="cb-sum">${[['cb.sum.svc', title(st.pick)], ['cb.sum.time', t('cb.t.' + st.when)], ['cb.sum.name', st.name.trim()], ['cb.sum.phone', st.phone.trim()]].map(([k, v]) => `<div><dt>${esc(t(k))}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      ${LIVE_BOOKING ? `<p class="cb-open"><a href="${esc(st.sentUrl)}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${esc(t('u.pv.again'))}</span></a></p>` : ''}
      <p class="cb-sooner">${esc(t('cb.sooner'))}</p>${direct()}
      <button type="button" class="cb-again" data-cb-again>${esc(t('cb.again'))}</button>`;

    host.innerHTML = '<div class="cb-view" data-cb-view></div><p class="visually-hidden" aria-live="polite" data-cb-live></p>';
    const view = host.querySelector('[data-cb-view]'), live = host.querySelector('[data-cb-live]');
    const draw = () => { view.innerHTML = st.step === 1 ? viewFind() : st.step === 2 ? viewNumber() : viewDone(); view.dataset.step = st.step; };
    // A new step slides in; with a mouse the cursor goes to the field to fill, on touch screens to the step's heading
    // (no keyboard popping up). If the card's top has scrolled away, it comes back into view.
    const go = step => {
      st.step = step; draw();
      view.classList.remove('is-entering'); void view.offsetWidth; view.classList.add('is-entering');
      const target = view.querySelector(fine() && step < 3 ? (step === 1 ? '#cb-q' : '#cb-name') : '#cb-h');
      if (target) target.focus({ preventScroll: true });
      const header = document.querySelector('.site-header'), covered = header ? header.getBoundingClientRect().bottom : 0;
      if (host.getBoundingClientRect().top < covered + 8) host.scrollIntoView({ block: 'start', behavior: calm() ? 'auto' : 'smooth' });
    };
    let liveTimer;
    const refresh = () => {
      const box = view.querySelector('[data-cb-results]'); if (box) box.innerHTML = results();
      const clear = view.querySelector('[data-cb-clear]'); if (clear) clear.hidden = !st.q;
      clearTimeout(liveTimer);
      liveTimer = setTimeout(() => { const label = view.querySelector('.cb-label'); live.textContent = shown.length && label ? `${label.textContent}: ${shown.map(title).join(', ')}` : ''; }, 700);
    };
    // once a field is right again, its error goes away
    const fixed = (field, ok) => {
      if (st.err !== field || !ok) return;
      st.err = ''; const input = view.querySelector('#cb-' + field); input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby');
      const msg = view.querySelector('#cb-err'); if (msg) msg.remove();
    };
    host.addEventListener('input', e => {
      const el = e.target;
      if (el.id === 'cb-q') { st.q = el.value; refresh(); }
      else if (el.id === 'cb-name') { st.name = el.value; fixed('name', !!st.name.trim()); }
      else if (el.id === 'cb-phone') { st.phone = el.value; fixed('phone', digits(st.phone) >= 9); }
    });
    host.addEventListener('change', e => { if (e.target.name === 'when') st.when = e.target.value; });
    host.addEventListener('click', e => {
      const pick = e.target.closest('[data-cb-pick]');
      if (pick) { const it = byId(pick.dataset.cbPick); if (it) { st.pick = it; st.err = ''; go(2); } return; }
      if (e.target.closest('[data-cb-clear]')) { st.q = ''; refresh(); const q = view.querySelector('#cb-q'); q.value = ''; q.focus(); return; }
      if (e.target.closest('[data-cb-back]')) { go(1); return; }
      if (e.target.closest('[data-cb-again]')) { Object.assign(st, { q: '', pick: null, name: '', phone: '', when: 'any', err: '' }); go(1); }
    });
    host.addEventListener('submit', e => {
      e.preventDefault();
      st.err = !st.name.trim() ? 'name' : digits(st.phone) < 9 ? 'phone' : '';
      if (st.err) {
        draw();
        const field = view.querySelector('#cb-' + st.err), end = field.value.length;
        field.focus(); field.setSelectionRange(end, end); // the cursor goes after what was typed, ready to fix it
        return;
      }
      st.sentUrl = waHref([t('cb.msg.hi') + '\n', ...[['cb.sum.svc', title(st.pick)], ['cb.sum.time', t('cb.t.' + st.when)], ['cb.sum.name', st.name.trim()], ['cb.sum.phone', st.phone.trim()]].map(([k, v]) => `${t(k)}: ${v}`)].join('\n'));
      if (LIVE_BOOKING) openWhatsApp(st.sentUrl);
      go(3);
    });
    // Keyboard: Enter takes the top suggestion, arrows move between the search and the suggestions, Escape clears
    host.addEventListener('keydown', e => {
      if (e.target.id === 'cb-q') {
        if (e.key === 'Enter') { e.preventDefault(); if (shown.length) { st.pick = shown[0]; go(2); } }
        else if (e.key === 'ArrowDown') { const first = view.querySelector('[data-cb-results] button, [data-cb-results] a'); if (first) { e.preventDefault(); first.focus(); } }
        else if (e.key === 'Escape' && st.q) { e.preventDefault(); st.q = ''; e.target.value = ''; refresh(); }
        return;
      }
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && e.target.closest('[data-cb-results]')) {
        const list = [...view.querySelectorAll('[data-cb-results] button, [data-cb-results] a')], i = list.indexOf(e.target.closest('button, a'));
        if (i < 0) return;
        e.preventDefault();
        const next = e.key === 'ArrowDown' ? list[i + 1] : list[i - 1] || view.querySelector('#cb-q');
        if (next) next.focus();
      }
    });
    draw(); renderers.push(draw);
  }

  /* ---------- Motion: mouse-wheel glide and blocks that settle in (styles in motion.css) ---------- */
  // With a mouse wheel or touchpad the page glides to where the wheel points, about a third of a second, instead of
  // stepping 100 px a notch; quick notches add up to one smooth movement. Touch screens, the keyboard, the scrollbar,
  // links and find-in-page keep the browser's own scrolling, and so does anything that scrolls by itself (a list, the
  // phone menu). Off with reduced motion.
  function mountGlide() {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const root = document.documentElement, TAU = 110; // ms: the distance left shrinks by about two thirds every 110 ms
    let target = 0, pos = 0, raf = 0, last = 0, set = 0;
    const stop = () => { if (!raf) return; cancelAnimationFrame(raf); raf = 0; root.style.scrollBehavior = ''; };
    // true when the element under the pointer, or a parent of it, can still scroll that way by itself
    const scrollsItself = (el, dy) => {
      for (; el instanceof Element && el !== document.body && el !== root; el = el.parentElement) {
        if (el.scrollHeight <= el.clientHeight + 1) continue;
        const oy = getComputedStyle(el).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0)) return true;
      }
      return false;
    };
    const frame = now => {
      const dt = Math.min(50, now - last); last = now;
      pos += (target - pos) * (1 - Math.exp(-dt / TAU));
      if (Math.abs(target - pos) < 0.5) pos = target;
      window.scrollTo(0, pos); set = window.scrollY;
      if (pos === target) { raf = 0; root.style.scrollBehavior = ''; } else raf = requestAnimationFrame(frame);
    };
    window.addEventListener('wheel', e => {
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || calm() || document.body.style.overflow === 'hidden' || scrollsItself(e.target, e.deltaY)) { stop(); return; }
      e.preventDefault();
      if (!raf) { target = pos = window.scrollY; last = performance.now(); root.style.scrollBehavior = 'auto'; raf = requestAnimationFrame(frame); }
      const max = root.scrollHeight - root.clientHeight;
      target = Math.max(0, Math.min(max, target + e.deltaY * (e.deltaMode === 1 ? 100 / 3 : e.deltaMode === 2 ? root.clientHeight : 1)));
    }, { passive: false });
    // a key, a click (scrollbar, link) or any scroll that isn't the glide takes over at once
    window.addEventListener('keydown', stop); window.addEventListener('pointerdown', stop);
    window.addEventListener('scroll', () => { if (raf && Math.abs(window.scrollY - set) > 2) stop(); }, { passive: true });
  }

  // Blocks below the first screen settle in once as they come into view: up 16 px and a fade over 0.6 s. What comes into
  // view together follows in reading order, 60 ms apart, so a row of cards arrives one after another. What is on screen
  // when the page opens is left alone (the page fade and the hero entrance cover it). Reduced motion: a plain fade.
  function mountReveal() {
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
    const ROWS = '.u-why, .u-cols, .grid-2, .grid-3, .contact-list';
    const blocks = [];
    document.querySelectorAll('main > section:not(:first-child) > .wrap > *').forEach(el => blocks.push(...(el.matches(ROWS) ? el.children : [el])));
    const show = (el, n) => {
      el.removeAttribute('data-reveal');
      const still = calm();
      el.animate(still ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, translate: '0 16px' }, { opacity: 1, translate: '0 0' }],
        { duration: still ? 400 : 600, delay: Math.min(n, 5) * 60, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' });
    };
    const io = new IntersectionObserver(entries => {
      let n = 0;
      entries.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); show(e.target, n++); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    const fold = window.innerHeight;
    blocks.forEach(el => {
      if (el.classList.contains('visually-hidden') || !el.getClientRects().length || el.getBoundingClientRect().top < fold) return;
      el.setAttribute('data-reveal', ''); io.observe(el);
    });
  }

  /* ---------- Static icon slots ---------- */
  function fillIcons() { document.querySelectorAll('[data-icon]').forEach(el => { if (!el.dataset.filled) { el.innerHTML = icon(el.dataset.icon); el.dataset.filled = '1'; } }); }

  /* ---------- Boot ---------- */
  renderHeader(); renderFooter(); fillIcons();
  mountStrip(); mountDoctorsPage(); mountServices(); mountCounts(); mountColumns(); mountCopySlots(); mountOpenStatus(); mountMaps(); mountCallback();
  /* The phone action bar stays tucked while the hero's call-back card is on screen */
  (() => {
    const bar = document.querySelector('.action-bar'), heroBtns = document.querySelector('.s-hero .cb-card');
    if (!bar || !heroBtns || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(([e]) => bar.classList.toggle('is-tucked', e.isIntersecting), { rootMargin: '0px 0px -70px 0px' }).observe(heroBtns);
  })();
  const bkHost = document.querySelector('[data-booking]');
  const booking = bkHost ? Booking(bkHost) : null;
  wireHeader();

  // Every "Book a visit" link opens the booking drawer, filled in with the link's doctor or service. The links keep
  // their address, so a new tab, or a browser without <dialog>, goes to the booking page. That page has the form
  // itself, so there the links fill it in instead.
  const drawer = page !== 'book' && typeof HTMLDialogElement === 'function' ? BookingDrawer() : null;
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href="#book"], a[href="book.html"], a[href^="book.html?"]'); if (!a) return;
    if (drawer) {
      e.preventDefault();
      const menu = document.getElementById('mobile-menu'); if (menu && !menu.hidden) menu.querySelector('.menu-close').click();
      const query = new URLSearchParams(a.getAttribute('href').split('?')[1] || '');
      drawer.open({ doctor: a.dataset.doctor || query.get('doctor'), service: a.dataset.service || query.get('service') });
    } else if (booking && a.dataset.doctor) { e.preventDefault(); booking.setDoctor(a.dataset.doctor); }
    else if (booking && a.dataset.service) { e.preventDefault(); booking.setService(a.dataset.service); }
  });
  // A new language crossfades in place where the browser can (motion.css, .vt-lang); elsewhere the words swap at once
  document.addEventListener('click', e => {
    const b = e.target.closest('.lang-switch button'); if (!b || b.dataset.lang === lang) return;
    const next = b.dataset.lang, root = document.documentElement;
    if (!document.startViewTransition) { setLang(next, true); return; }
    root.classList.add('vt-lang');
    const done = () => root.classList.remove('vt-lang');
    const vt = document.startViewTransition(() => setLang(next, true));
    vt.ready.catch(() => {}); vt.finished.then(done, done);
  });
  // Page changes (motion.css): the top bar holds still with the header only when it is on screen on this side of the
  // change; scrolled away, it just fades. A change the browser drops (a hidden tab) only means no animation, so it is
  // kept out of the console.
  ['pageswap', 'pagereveal'].forEach(type => window.addEventListener(type, e => {
    const vt = e.viewTransition; if (!vt) return;
    vt.ready.catch(() => {});
    const bar = document.querySelector('.util'); if (!bar) return;
    bar.classList.toggle('vt-pin', bar.getBoundingClientRect().bottom > 0);
    const unpin = () => bar.classList.remove('vt-pin'); vt.finished.then(unpin, unpin);
  }));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    const num = b.querySelector('.copy-num'); const label = b.querySelector('[data-copy-label]');
    copyText(b.dataset.copy).then(() => {
      b.classList.add('is-copied'); if (num) num.textContent = t('u.copied'); if (label) label.textContent = t('u.copied');
      setTimeout(() => { b.classList.remove('is-copied'); if (num) num.textContent = LINKS.phoneText; if (label) label.textContent = t('u.copy'); }, 2200);
    }).catch(() => {});
  });
  setLang(lang, false);
  if (location.hash === '#book' && booking) booking.show();
  mountGlide(); mountReveal();
  // iPhone Safari only shows :active (the pressed look, site.css) while a touch listener is on the page
  document.addEventListener('touchstart', () => {}, { passive: true });
})();
