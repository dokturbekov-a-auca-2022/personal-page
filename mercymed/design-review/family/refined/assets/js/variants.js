/* Home page versions: version switcher (review tool), sticky booking bar (V4) and doctors strip arrows (V6). */
(function () {
  'use strict';
  const n = Number(document.body.dataset.variant || 0);
  const total = 10;
  const file = v => 'home-v' + String(v).padStart(2, '0') + '.html';
  if (n) {
    const nav = document.createElement('nav');
    nav.className = 'v-switch';
    nav.setAttribute('aria-label', 'Home page versions');
    nav.innerHTML = `<a href="${file(n === 1 ? total : n - 1)}" aria-label="Previous version">←</a><a href="variants.html">V${n} / ${total}</a><a href="${file(n === total ? 1 : n + 1)}" aria-label="Next version">→</a>`;
    document.body.appendChild(nav);
  }

  const bar = document.querySelector('.v-bar');
  if (bar) {
    const hero = document.querySelector('.hero');
    const book = document.getElementById('book');
    const footer = document.querySelector('footer.site-footer');
    const visible = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; };
    const update = () => {
      const pastHero = hero ? hero.getBoundingClientRect().bottom < 0 : true;
      bar.classList.toggle('is-on', pastHero && !visible(book) && !visible(footer));
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  document.querySelectorAll('[data-strip]').forEach(btn => btn.addEventListener('click', () => {
    const track = document.querySelector('.v-strip .doc-grid');
    if (track) track.scrollBy({ left: Number(btn.dataset.strip) * track.clientWidth * 0.75, behavior: 'smooth' });
  }));

  // V9: open or closed right now, from the listed hours (Mon–Fri 9:00–17:00, lunch 12:00–13:00) in Bishkek time.
  // The status text carries data-i18n, so the site's language switch re-translates it.
  const status = document.querySelector('[data-open-status]');
  if (status) {
    const text = status.querySelector('[data-status-text]');
    const update = () => {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bishkek', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
      const part = type => (parts.find(p => p.type === type) || {}).value;
      const day = part('weekday');
      const min = Number(part('hour')) * 60 + Number(part('minute'));
      const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day);
      let key = 'v.st.monday', state = 'closed';
      if (weekday && min >= 540 && min < 720) { key = 'v.st.open12'; state = 'open'; }
      else if (weekday && min >= 720 && min < 780) { key = 'v.st.lunch'; state = 'lunch'; }
      else if (weekday && min >= 780 && min < 1020) { key = 'v.st.open17'; state = 'open'; }
      else if (weekday && min < 540) key = 'v.st.today';
      else if (['Mon', 'Tue', 'Wed', 'Thu', 'Sun'].includes(day)) key = 'v.st.tomorrow';
      status.dataset.state = state;
      text.dataset.i18n = key;
      const dict = (window.I18N || {})[document.documentElement.lang] || (window.I18N || {}).en || {};
      text.textContent = dict[key] || '';
    };
    update();
    setInterval(update, 60000);
  }
})();
