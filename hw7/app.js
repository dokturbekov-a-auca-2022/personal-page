'use strict';
(async () => {
  const routes = ['home', 'services', 'about', 'international', 'partnerships', 'contact'];
  const app = document.getElementById('app');
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let language = 'en';
  let page = 'home';
  let text;
  let revealObserver;
  const url = target => `#/${language}/${target}`;
  const link = (label,target,style='text-link') => `<a class="${style}" href="${url(target)}">${escape(label)}${icon(style==='button'?'arrow-light':'arrow','direction')}</a>`;
  const eyebrow = value => `<div class="eyebrow">${escape(value)}</div>`;
  const title = index => `<section class="page-hero"><div class="wrap">${eyebrow(`MERCYMED / ${text.nav[index]}`)}<h1>${escape(text.titles[index])}</h1><p>${escape(text.intros[index])}</p></div></section>`;
  const faq = questions => `<div class="faq">${questions.map(item => `<details><summary>${escape(item[0])}</summary><p>${escape(item[1])}</p></details>`).join('')}</div>`;
  const data = () => window.MERCYMED_DATA;
  const external = (href,label) => /^https:\/\//.test(href||'') ? '<a class="button" href="'+escape(href)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+' ↗</a>' : '';
  const ui = (en,ru,ky) => ({en,ru,ky})[language];
  function person(p,mini=false) { return '<article class="person">'+(p.photo?'<img class="staff-photo" src="'+escape(p.photo)+'" alt="'+escape(p.alt)+'" loading="lazy">':'<span class="initials" aria-hidden="true">'+escape(p.name.split(' ').map(x=>x[0]).join(''))+'</span>')+'<h3>'+escape(p.name)+'</h3><p>'+escape(p.role[language])+'</p>'+(!mini&&p.bio[language]?'<p class="staff-bio">'+escape(p.bio[language])+'</p>':'')+'</article>'; }
  function gallery(){return data().gallery.length?'<section class="section"><div class="wrap"><h2>'+ui('Inside MercyMed','В клинике MercyMed','MercyMed клиникасында')+'</h2><div class="clinic-gallery">'+data().gallery.map(p=>'<figure><img src="'+escape(p.photo)+'" alt="'+escape(p.alt)+'" loading="lazy"><figcaption>'+escape(p.caption[language])+'</figcaption></figure>').join('')+'</div></div></section>':'';}
  function contactLinks(){const s=data().settings;return '<div class="actions contact-actions">'+(s.phone?'<a class="button" href="tel:'+escape(s.phone.replace(/[^+0-9]/g,''))+'">'+ui('Call reception','Позвонить','Каттоо бөлүмүнө чалуу')+'</a>':'')+(s.whatsapp?external('https://wa.me/'+encodeURIComponent(s.whatsapp),'WhatsApp'):'')+(s.email?'<a class="button" href="mailto:'+escape(s.email)+'">'+ui('Email','Эл. почта','Эл. почта')+'</a>':'')+external(s.map,ui('Open map','Открыть карту','Картаны ачуу'))+'</div>';}
  const copy = () => clinicCopy[language];
  const categories = ['all', 'adults', 'children', 'women', 'rehab'];
  let query = new URLSearchParams();

  function icon(name, className = '') {
    return `<img class="clinic-icon ${className}" src="assets/clinic/${name}.svg" alt="" aria-hidden="true">`;
  }

  function directoryItems() {
    return text.services.map(([name, description, group, , id], index) => {
      const definition = clinicServices.find(service => service.id === id);
      const prepIndex = clinicServices.indexOf(definition);
      return {
        id: definition?.id || 'item-' + index, name, description,
        group: definition ? Number(prepIndex >= 3) : Number(group === 'support'),
        categories: definition?.categories || [],
        icon: definition?.id || 'checkups',
        preparation: text.servicePreparation?.[prepIndex] || copy().visitText
      };
    });
  }

  function directoryState() {
    const items = directoryItems();
    const selected = items.find(item => item.id === query.get('service'));
    const requested = query.get('category');
    const category = categories.includes(requested) ? requested : selected?.categories[0] || 'all';
    const visible = items.filter(item => category === 'all' || item.categories.includes(category));
    const open = visible.find(item => item === selected) || visible[0];
    return {visible, category, open};
  }

  function header() {
    const langLabels = {en:'EN', ky:'КЫР', ru:'РУС'};
    const langNames = {en:'English', ky:'Кыргызча', ru:'Русский'};
    const languageLinks = Object.entries(langLabels).map(([key,label]) =>
      `<a lang="${key}" hreflang="${key}" aria-label="${langNames[key]}" href="#/${key}/${page}${query.size ? '?' + escape(query.toString()) : ''}"${key===language ? ' aria-current="true"' : ''}>${label}</a>`
    ).join('<span aria-hidden="true">/</span>');
    const navigation = routes.map((route,i) => `<a href="${url(route)}"${route===page ? ' aria-current="page"' : ''}${route==='contact' ? ' class="nav-contact"' : ''}>${escape(text.nav[i])}${route==='contact' ? icon('arrow-light') : ''}</a>`).join('');
    return `<div class="clinic-utility"><div class="wrap utility-inner"><span>${escape(copy().prototype)}</span>
        <nav class="clinic-languages" aria-label="${escape(text.language)}">${icon('globe')}${languageLinks}</nav></div></div>
      <header class="site-header clinic-header"><div class="wrap masthead"><a class="clinic-brand" href="${url('home')}">
        <img src="assets/mercymed-logo.jpeg" alt="" width="61" height="54"><span><strong>MercyMed</strong><small>${escape(copy().clinic)}</small></span></a>
        <button class="clinic-menu" type="button" aria-controls="site-navigation" aria-expanded="false">${escape(text.menu)} <span aria-hidden="true">☰</span></button>
        <nav id="site-navigation" class="clinic-navigation" aria-label="${escape(text.menu)}">${navigation}</nav></div></header>`;
  }

  function footer() {
    const c = copy();
    const phone = data().settings.phone;
    const navLink = (i) => `<a href="${url(routes[i])}">${escape(text.nav[i])}</a>`;
    return `<footer class="clinic-footer"><div class="wrap"><div class="clinic-foot-columns">
      <div><a class="clinic-wordmark" href="${url('home')}">MercyMed</a><p>${escape(c.city)}</p></div>
      <div><strong>${escape(c.reception)}</strong><p>${phone ? `<a href="tel:${escape(phone.replace(/[^+0-9]/g,''))}">${escape(phone)}</a>` : escape(c.contactPending)}</p></div>
      <nav aria-label="${escape(text.menu)}">${[1,3,2,4].map(navLink).join('')}</nav></div>
      <div class="clinic-foot-bottom"><span>${escape(c.prototype)}</span><a href="admin/">${escape(c.staffLogin)}</a></div></div></footer>`;
  }

  function initials(name) {
    return name.trim().split(/\s+/).map(word=>word[0]).filter(Boolean).slice(0,2).join('');
  }

  function serviceShortcut(item) {
    return `<li><a class="service-shortcut" href="${url('services?service='+item.id)}">
      ${icon(item.icon)}<span><strong>${escape(item.name)}</strong><span>${escape(item.description)}</span></span>${icon('arrow','direction')}</a></li>`;
  }

  function homeNavigation() {
    const guide = clinicGuide[language];
    const sections = [['care', text.nav[1]], ['tests', guide.jumpTests], ['visit', copy().before], ['location', guide.jumpReception]];
    return `<nav class="home-jumps" aria-label="${escape(guide.onPage)}"><div class="wrap">
      <strong>${escape(guide.onPage)}</strong>
      ${sections.map(([id, label]) => `<a href="${url('home?section=' + id)}">${escape(label)}</a>`).join('')}
    </div></nav>`;
  }

  function familyApproach() {
    return `<section class="home-approach"><div class="wrap guide-layout">
      <header><h2>${escape(text.aboutTitle)}</h2><p>${escape(text.aboutLead)}</p></header>
      <div class="guide-entries">${text.values.map(([heading, body]) => `<article><h3>${escape(heading)}</h3>
        <p>${escape(body)}</p></article>`).join('')}</div>
    </div></section>`;
  }

  function preventiveCare(items) {
    const guide = clinicGuide[language];
    const features = ['pediatrics', 'checkups', 'diagnostics', 'gynecology']
      .map(id => items.find(item => item.id === id)).filter(Boolean);
    if (!features.length) return '';
    return `<section class="home-testing wrap"><header>
        <h2 id="home-tests" tabindex="-1">${escape(guide.testing)}</h2><p>${escape(guide.testingIntro)}</p>
      </header><div class="testing-topics">${features.map(item => `<article>
        ${icon('detail-'+item.icon)}<div><h3>${link(item.name, 'services?service='+item.id)}</h3>
          <p>${escape(item.preparation)}</p></div></article>`).join('')}</div></section>`;
  }

  function outreachHistory() {
    return `<section class="home-outreach"><div class="wrap guide-layout">
      <header class="clinic-story"><h2>${escape(text.storyTitle)}</h2><p>${escape(text.outreachText)}</p>
        ${link(text.storyLink, 'about')}</header>
      <ol class="outreach-timeline">${text.history.map(([heading, body]) => `<li><h3>${escape(heading)}</h3>
        <p>${escape(body)}</p></li>`).join('')}</ol>
    </div></section>`;
  }

  function communityWork() {
    const partnerships = text.partnersHome?.[1] || [text.nav[4], '', text.nav[4]];
    return `<section class="home-community community-programs wrap">
      <h2>${escape(partnerships[0])}</h2>
      <div class="program-columns">${text.partnershipBlocks.map(([, heading, description]) => `<article>
        <h3>${escape(heading)}</h3><p>${escape(description)}</p></article>`).join('')}</div>
      ${link(partnerships[2], 'partnerships')}
    </section>`;
  }

  function clinicDirections() {
    const guide = clinicGuide[language];
    const { map, instagram } = data().settings;
    const confirmed = [1,2].map(i => [text.contactLabels[i],text.contactValues[i]])
      .filter(([label,value]) => label && value && value !== copy().pending);
    return `<section class="home-directions"><div class="wrap guide-layout">
      <header><h2 id="home-location" tabindex="-1">${escape(guide.reach)}</h2><p>${escape(text.contactIntro)}</p></header>
      <div>${confirmed.length ? `<dl>${confirmed.map(([label,value]) => `<dt>${escape(label)}</dt><dd>${escape(value)}</dd>`).join('')}</dl>` : ''}
        <div class="clinic-actions">${link(copy().receptionLink,'contact','clinic-primary')}
        ${map ? external(map,ui('Open map','Открыть карту','Картаны ачуу')) : ''}
        ${/^https:\/\//.test(instagram || '') ? `<a class="text-link" href="${escape(instagram)}" rel="noopener noreferrer" target="_blank">${escape(guide.instagram)}${icon('arrow','direction')}</a>` : ''}</div>
      </div></div></section>`;
  }

  function visitGuide() {
    const c = copy();
    const visitor = text.partnersHome?.[0] || [text.nav[3], text.intros[3], text.nav[3]];
    const documents = text.internationalBlocks?.[1];
    const process = text.process || [];
    const booking = [process[0], process.at(-1)].filter((step, i, steps) => step && steps.indexOf(step) === i).join(' ');
    const languages = text.spokenLanguages.map(escape).join(', ');
    const answers = [
      [c.bookingQuestion, escape(booking), link(c.receptionLink, 'contact')],
      [c.testsQuestion, escape(text.serviceNote), ''],
      [c.languageQuestion, [languages, escape(c.availability)].filter(Boolean).join('. '), link(c.languageHelp, 'international')]
    ];
    return `<section class="visit-band"><div class="wrap visit-columns">
      <div class="visit-guide"><h2 id="home-visit" tabindex="-1">${escape(c.before)}</h2>
        ${answers.map(([question, answer, next], i) => `<details${i === 0 ? ' open' : ''}>
          <summary>${escape(question)}<span class="guide-toggle" aria-hidden="true"></span></summary>
          <div class="visit-answer"><p>${answer}</p>${next}</div>
        </details>`).join('')}
      </div>
      <aside class="patient-travel"><h2>${escape(visitor[0])}</h2><p>${escape(visitor[1])}</p>
        ${documents ? `<h3>${escape(documents[0])}</h3><p>${escape(documents[1])}</p>` : ''}
        ${link(visitor[2], 'international')}</aside>
    </div></section>`;
  }

  const compactProfiles = matchMedia('(max-width: 760px)');
  compactProfiles.addEventListener('change', () => {
    for (const profile of app.querySelectorAll('.care-team details')) profile.open = !compactProfiles.matches;
  });

  function homeClinician(person) {
    const role = person.role[language].split(/\s*\/\s*/).map(part =>
      part.charAt(0).toLocaleUpperCase(language) + part.slice(1)).join(' · ');
    const label = `<span class="avatar" aria-hidden="true">${escape(initials(person.name))}</span>
      <span class="clinician-name"><strong>${escape(person.name)}</strong><span>${escape(role)}</span></span>`;
    const bio = person.bio?.[language];
    if (!bio) return `<li><div class="profile-line">${label}</div></li>`;
    return `<li><details${compactProfiles.matches ? '' : ' open'}>
      <summary class="profile-line">${label}<span class="guide-toggle" aria-hidden="true"></span></summary>
      <p class="clinician-bio">${escape(bio)}</p></details></li>`;
  }

  function home() {
    const c = copy();
    const staff = data().staff;
    const preferred = ['Jonathan Williams','Mahabat Alieva','Irina Pak'].map(name=>staff.find(p=>p.name===name)).filter(Boolean);
    const team = [...new Set([...preferred,...staff])].slice(0,3);
    const items = directoryItems();
    return `<section class="clinic-intro"><div class="wrap clinic-intro-grid"><div class="intro-message">
      <h1>${text.heroTitle.map(line=>`<span>${escape(line)}</span>`).join(' ')}</h1><p>${escape(text.heroIntro)}</p>
      <div class="clinic-actions">${link(c.find,'services','clinic-primary')}${link(text.request,'contact?demo=1')}</div>
      <small>${escape(c.appointmentNote)}</small></div><aside class="care-team"><h2>${escape(text.teamTitle)}</h2><ul>
      ${team.map(homeClinician).join('')}</ul>
      ${link(text.teamLink,'about?section=team')}</aside></div></section>
      ${homeNavigation()}
      <section class="home-directory wrap"><div class="directory-heading"><h2 id="home-care" tabindex="-1">${escape(text.servicesTitle)}</h2>${link(text.allServices,'services')}</div>
      <p class="directory-intro">${escape(text.servicesIntro)}</p>
      <div class="directory-groups">${c.groups.map((group,i)=>`<section><h3>${escape(group)}</h3><ul>${items.filter(item=>item.group===i).map(serviceShortcut).join('')}</ul></section>`).join('')}</div></section>
      ${familyApproach()}${preventiveCare(items)}${visitGuide()}${outreachHistory()}${communityWork()}${clinicDirections()}`;
  }

  function serviceResults({visible, open, category}) {
    const c = copy();
    return `<div class="list-heading"><h2>${escape(c.categories[categories.indexOf(category)])}</h2>
      <span role="status" id="service-count">${language==='ru' ? escape(c.units[0].toUpperCase()+c.units.slice(1))+': '+visible.length : visible.length+' '+escape(c.units)}</span></div>
      ${visible.map(item=>`<details class="service-detail" data-item="${item.id}"${item===open?' open':''}>
        <summary><span class="service-symbol">${icon('detail-'+item.icon)}</span><span class="summary-copy"><strong>${escape(item.name)}</strong>
        <span>${escape(item.description)}</span></span><span class="toggle-symbol" aria-hidden="true">${icon('expand','expand')}${icon('collapse','collapse')}</span></summary>
        <div class="service-preparation"><h3>${escape(c.expect)}</h3><p>${escape(item.preparation)}</p>${link(c.sample,'contact?service='+item.id)}</div></details>`).join('')}`;
  }

  function services() {
    const state = directoryState();
    const c = copy();
    return `<section class="service-page wrap"><header class="service-title"><h1>${escape(text.titles[1])}</h1><p>${escape(text.intros[1])}</p></header>
      <div class="category-tabs" role="group" aria-label="${escape(text.nav[1])}">${categories.map((cat,i)=>`<button type="button" data-filter="${cat}" aria-pressed="${cat===state.category}">${icon('check')}${escape(c.filters[i])}</button>`).join('')}</div>
      <div class="clinic-results"><div id="service-list">${serviceResults(state)}</div><aside class="visit-aside">
      <h2>${escape(c.visit)}</h2><p>${escape(c.visitText)}</p>${link(c.receptionLink,'contact')}<hr><h3>${escape(c.languages)}</h3><p>${escape(c.availability)}</p>
      ${link(c.languageHelp,'international')}</aside></div></section>`;
  }
  function about() {
    return `${title(2)}<section class="section"><div class="wrap split"><div>${eyebrow(text.aboutLabel)}<h2>${escape(text.historyTitle)}</h2><p class="section-intro">${escape(text.aboutLead)}</p></div><div class="timeline">${text.history.map(item => `<article><h3>${escape(item[0])}</h3><p>${escape(item[1])}</p></article>`).join('')}</div></div></section><section class="section wash"><div class="wrap">${eyebrow(text.teamLabel)}<h2 id="about-team" tabindex="-1">${escape(text.teamTitle)}</h2><p class="section-intro">${escape(text.teamIntro)}</p><div class="team-grid" style="margin-top:35px">${data().staff.map(p=>person(p)).join('')}</div><p class="small-note">${escape(text.teamNote)}</p></div></section><section class="section"><div class="wrap story-band"><div><div class="story-year">${escape(text.storyYear)}</div><p class="story-caption">${escape(text.storyCaption)}</p></div><div><h2>${escape(text.outreachTitle)}</h2><p>${escape(text.outreachText)}</p></div></div></section>${gallery()}`;
  }
  function international() {
    return `${title(3)}<section class="section"><div class="wrap split"><div><h2>${escape(text.languagesTitle)}</h2><p class="section-intro">${escape(text.languagesText)}</p><div class="language-chips">${text.spokenLanguages.map(label=>`<span class="language-chip">${escape(label)}</span>`).join('')}</div><p class="small-note">${escape(text.internationalNote)}</p></div><div>${text.internationalBlocks.map(item=>`<article class="editorial-card"><h3>${escape(item[0])}</h3><p>${escape(item[1])}</p></article>`).join('')}</div></div></section><section class="section wash"><div class="wrap"><h2>${escape(text.faqTitle)}</h2>${faq(text.internationalFaq)}</div></section>`;
  }
  function partnerships() {
    return `${title(4)}<section class="section"><div class="wrap two-cards">${text.partnershipBlocks.map(item=>`<article class="editorial-card"><div class="eyebrow">${escape(item[0])}</div><h2>${escape(item[1])}</h2><p>${escape(item[2])}</p></article>`).join('')}</div></section><section class="section wash"><div class="wrap split"><div><h2>${escape(text.partnershipNext)}</h2><p class="section-intro">${escape(text.partnershipNextText)}</p><div class="actions">${link(text.partnershipButton,'contact','button')}</div></div><aside class="info-box"><h3>${escape(text.outreachTitle)}</h3><p>${escape(text.outreachText)}</p></aside></div></section>`;
  }
  function requestPanel(serviceId) {
    const c = copy();
    const items = directoryItems();
    const selected = items.find(item => item.id === serviceId) || items[0];
    const options = items.map(item => `<option value="${item.id}"${item===selected?' selected':''}>${escape(item.name)}</option>`).join('');
    const samples = ['Alex','Example','2000-04-12','alex@example.org'];
    const staff = data().staff;
    return `      <section class="demo-panel" aria-labelledby="demo-title"><div class="demo-label">${escape(ui('Demo only · Nothing is sent, saved or booked.', 'Только пример · Ничего не отправляется, не сохраняется и не бронируется.', 'Үлгү гана · Эч нерсе жөнөтүлбөйт, сакталбайт жана жазылуу түзүлбөйт.'))}</div><h2 id="demo-title" tabindex="-1">${escape(text.demoTitle)}</h2>
      <p id="demo-description">${escape(text.demoText)}</p><div class="form-grid" role="group" aria-describedby="demo-description" aria-labelledby="demo-title">
      ${samples.map((v,i)=>`<label class="field">${escape(i===3 ? c.emailLabel : text.fields[i])}<input readonly value="${v}" autocomplete="off"></label>`).join('')}
      <label class="field full">${escape(text.fields[4])}<select id="consultation">${options}${staff.length?`<option value="doctor">${escape(c.doctorSpecific)}</option>`:''}</select></label>
      <label class="field full" id="clinician-field" hidden>${escape(c.doctor)}<select id="clinician">${staff.map((p,i)=>`<option value="${i}">${escape(p.name)}</option>`).join('')}</select></label></div>
      <button class="button" id="preview-request" type="button">${escape(text.demoButton)}</button><div id="demo-result" class="demo-result" role="status" hidden></div>
      </section>`;
  }
  function contact() {
    return `${title(5)}<section class="section"><div class="wrap contact-grid"><div><h2>${escape(text.contactTitle)}</h2>
      <dl class="contact-facts">${text.contactLabels.map((label,i)=>`<div><dt>${escape(label)}</dt><dd>${escape(text.contactValues[i])}</dd></div>`).join('')}</dl>
      ${contactLinks()}<div class="contact-actions">${external(data().settings.instagram,'Instagram')}</div><h3>${escape(text.processTitle)}</h3>
      <ol class="steps">${text.process.map(step=>`<li><p>${escape(step)}</p></li>`).join('')}</ol></div>
      ${requestPanel(query.get('service'))}</div></section>`;
  }
  function setupMotion() {
    if(matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:0.08});
    document.querySelectorAll('.section-heading,.service-card,.home-team,.visit-steps li,.page-hero,.timeline article,.info-box').forEach((el,i)=>{
      if(el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('reveal');el.style.setProperty('--delay',`${Math.min(i%3*45,90)}ms`);revealObserver.observe(el);
    });
  }
  const mobileQuery=matchMedia('(max-width: 1050px)');
  mobileQuery.addEventListener('change',()=>{const nav=document.querySelector('.clinic-navigation');if(nav)nav.inert=mobileQuery.matches&&!nav.classList.contains('open');});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>{revealObserver?.disconnect();document.querySelectorAll('.reveal').forEach(el=>el.classList.add('is-visible'));});

  function render({focusMain = false} = {}) {
    const [path, search] = location.hash.slice(1).split('?');
    const parts = path.replace(/^\//,'').split('/');
    query = new URLSearchParams(search);
    language = Object.hasOwn(window.MERCYMED, parts[0]) ? parts[0] : 'en';
    page = parts[1] || (parts[0] && !Object.hasOwn(window.MERCYMED, parts[0]) ? 'not-found' : 'home');
    text = window.MERCYMED[language];
    document.documentElement.lang = language;
    const pageIndex = routes.indexOf(page);
    document.title = `MercyMed — ${pageIndex >= 0 ? text.titles[pageIndex] : text.notFoundTitle}`;
  document.getElementById('skip-link').textContent = text.skip;
    const pages = {home,services,about,international,partnerships,contact};
    const body = Object.hasOwn(pages,page) ? pages[page]() : `<section class="section wrap"><h1>${escape(text.notFoundTitle)}</h1><p class="section-intro">${escape(text.notFoundText)}</p><div class="actions">${link(text.backHome,'home','button')}</div></section>`;
    revealObserver?.disconnect();
    app.innerHTML = `${header()}<main id="main" tabindex="-1">${body}</main>${footer()}`;
    bindEvents();
    setupMotion();
    if (page==='contact' && (query.has('service') || query.has('demo'))) {
      document.getElementById('demo-title').focus({preventScroll:true});
      document.querySelector('.demo-panel').scrollIntoView({block:'start',behavior:'instant'});
    } else if (page === 'home' && query.has('section')) {
      const target = document.getElementById('home-' + query.get('section'));
      if (target) {
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'start', behavior:'instant'});
      } else if (focusMain) document.getElementById('main').focus({preventScroll:true});
    } else if (page==='about' && query.get('section')==='team') {
      document.getElementById('about-team')?.focus();
    } else if (focusMain) document.getElementById('main').focus({preventScroll:true});
  }
  function bindEvents() {
    const toggle = document.querySelector('.clinic-menu');
    const nav = document.getElementById('site-navigation');
    function setMenu(open) {
      toggle.setAttribute('aria-expanded',String(open));
      toggle.innerHTML = `${escape(open?text.close:text.menu)} <span aria-hidden="true">${open?'×':'☰'}</span>`;
      nav.classList.toggle('open',open);
      nav.inert = mobileQuery.matches && !open;
    }
    setMenu(false);
    toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')==='false'));
    toggle.closest('header').addEventListener('keydown',event=>{
      if (event.key==='Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
    });
    document.querySelector('.home-jumps')?.addEventListener('click', event => {
      const anchor = event.target.closest('a');
      if (anchor && anchor.hash === location.hash && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        const target = document.getElementById('home-' + query.get('section'));
        target?.focus({preventScroll:true});
        target?.scrollIntoView({block:'start', behavior:'instant'});
      }
    });
    const tabs = document.querySelector('.category-tabs');
    tabs?.addEventListener('click',e=>{
      const button=e.target.closest('[data-filter]');
      if (!button) return;
      query = new URLSearchParams({category:button.dataset.filter});
      history.replaceState(null,'',url('services?'+query));
      tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      document.getElementById('service-list').innerHTML=serviceResults(directoryState());
      document.querySelectorAll('.clinic-languages a').forEach(a=>{ a.href='#/'+a.hreflang+'/services?'+query; });
    });
    const list=document.getElementById('service-list');
    list?.addEventListener('toggle',e=>{
      const row=e.target;
      if (!row.open || !row.matches('.service-detail') || !row.isConnected) return;
      list.querySelectorAll('details[open]').forEach(other=>{if(other!==row)other.open=false;});
      if (query.get('service')!==row.dataset.item) {
        const category=directoryState().category;
        query=new URLSearchParams({category,service:row.dataset.item});
        history.replaceState(null,'',url('services?'+query));
        document.querySelectorAll('.clinic-languages a').forEach(a=>{a.href='#/'+a.hreflang+'/services?'+query;});
      }
    },true);
    if (page==='contact') bindRequest();
    if (page==='home' || page==='services') {
      document.getElementById('main').addEventListener('click',event=>{
        const anchor=event.target.closest('a[href*="/contact?"]');
        if (!anchor || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        showRequest(new URLSearchParams(anchor.hash.split('?')[1]).get('service'),anchor);
      });
    }
  }

  function showRequest(serviceId, opener) {
    const dialog=document.createElement('dialog');
    dialog.className='clinic-dialog';
    dialog.setAttribute('aria-labelledby','demo-title');
    dialog.innerHTML=`<div class="dialog-heading"><small>${escape(copy().prototype)}</small><button type="button" class="dialog-close">${escape(text.close)} <span aria-hidden="true">×</span></button></div>${requestPanel(serviceId)}`;
    app.append(dialog);
    dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{dialog.remove();if(opener.isConnected)opener.focus({preventScroll:true});},{once:true});
    bindRequest(dialog);
    dialog.showModal();
    dialog.querySelector('#demo-title').focus({preventScroll:true});
  }

  function bindRequest(dialog) {
    const select = document.getElementById('consultation');
    const result = document.getElementById('demo-result');
    select?.addEventListener('change',()=>{
      document.getElementById('clinician-field').hidden = select.value!=='doctor';
      result.hidden=true;
    });
    document.getElementById('clinician')?.addEventListener('change',()=>{result.hidden=true;});
    document.getElementById('preview-request')?.addEventListener('click',()=>{
      const subject=select.value==='doctor' ? document.getElementById('clinician').selectedOptions[0]?.text : select.selectedOptions[0]?.text;
      result.innerHTML=`<strong>${escape(text.demoResultTitle)}</strong><p>${escape(subject || '')}</p><p>${escape(copy().safe)}</p>
        <div class="clinic-actions">${link(copy().back,'services'+(select.value==='doctor'?'':'?service='+select.value))}
        <button type="button" class="filter-button" id="reset-demo">${escape(text.resetDemo)}</button></div>`;
      result.hidden=false;
      if (dialog) {
        dialog.classList.add('preview-complete');
        dialog.setAttribute('aria-labelledby','request-result-title');
        result.querySelector('strong').id='request-result-title';
        result.tabIndex=-1;
        result.focus();
        result.querySelector('a').addEventListener('click',()=>dialog.close());
      }
      document.getElementById('reset-demo').addEventListener('click',()=>{
        result.hidden=true;
        result.replaceChildren();
        if (dialog) {
          dialog.classList.remove('preview-complete');
          dialog.setAttribute('aria-labelledby','demo-title');
        }
        select.selectedIndex=0;
        document.getElementById('clinician-field').hidden=true;
        select.focus();
      });
    });
  }
  document.getElementById('skip-link').addEventListener('click',event=>{
    event.preventDefault();document.getElementById('main').focus();
  });
  window.addEventListener('hashchange',()=>{window.scrollTo({top:0,behavior:'instant'});render({focusMain:true});});
  window.addEventListener('mercymed-content',()=>render());
  await window.mercymedReady;
  render();
})();
