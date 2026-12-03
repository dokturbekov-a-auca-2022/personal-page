(() => {
  'use strict';
  const page = document.getElementById('page');
  const img = '../clinic/assets/img/';
  const photos = ['irina-pak.jpg', 'nasyikat-dononbaeva.jpg', 'simbat-sadyrbaeva.jpg'];
  const clinicians = ['ip','nd','ss'];
  const needs = ['pediatrics','family','womens','notsure'];
  const languages = { en:'English', ru:'Русский', ky:'Кыргызча' };
  const paths = {
    arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
    diagonal:'<path d="M5 19 19 5M6 5h13v13"/>',
    menu:'<path d="M3 8h18M3 16h18"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>',
    plus:'<path d="M4 12h16m-8-8v16"/>',
    child:'<path d="M5 10a7 7 0 0 1 14 0c1-1 3 0 3 2s-1 3-3 3a7 7 0 0 1-14 0c-2 0-3-1-3-3s2-3 3-2Z"/><path d="M10 15c1 1 3 1 4 0m-3-12c3 0 3 4 1 4"/>',
    adult:'<circle cx="12" cy="7" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    health:'<path d="M12 20S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11Z"/>',
    tests:'<path d="M8 3h8m-7 0v7l-5 8a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-5-8V3M7 15h10"/>',
    pin:'<path d="M20 9c0 6-8 12-8 12S4 15 4 9a8 8 0 1 1 16 0Z"/><circle cx="12" cy="9" r="2.5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    chevron:'<path d="m6 9 6 6 6-6"/>'
  };
  function icon(id, cls='') {
    return '<svg class="ico '+cls+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg>';
  }
  function storedLanguage() {
    try { return localStorage.getItem('mm-lang'); } catch { return null; }
  }
  const requested = new URLSearchParams(location.search).get('lang');
  let language = Object.hasOwn(languages, requested) ? requested : storedLanguage();
  if (!Object.hasOwn(languages, language)) language = 'en';
  let selected = -1;
  function route(name, query={}) {
    const search = new URLSearchParams({...query,lang:language});
    return '../clinic/'+name+'.html?'+search;
  }
  function home() { return './index.html?lang='+language; }
  function plainLink(url, label, cls='') {
    return '<a class="text-link '+cls+'" href="'+url+'">'+label+icon('arrow')+'</a>';
  }
  function requestLink(label, arg={}) {
    return '<a class="solid-btn" href="'+route('book',arg)+'">'+label+icon('diagonal')+'</a>';
  }
  function navLinks(c) {
    return [['services',c.services],['doctors',c.team],['mobile-clinics',c.outreach],['contact',c.contact]].map(([n,label])=>'<a href="'+route(n)+'">'+label+'</a>').join('');
  }
  function finderRows(c) {
    return c.paths.map((p,i)=>{
      const isOpen=selected===i;
      return '<div class="need-row'+(isOpen?' is-open':'')+'"><button type="button" class="need-trigger" id="need-'+i+'" aria-expanded="'+isOpen+'" aria-controls="answer-'+i+'" data-need="'+i+'">'+icon(['child','adult','health','tests'][i],'need-icon')+'<span>'+p[0]+'</span>'+icon('plus','expand')+'</button><div class="answer" id="answer-'+i+'" aria-labelledby="need-'+i+'"'+(isOpen?'':' hidden')+'><strong>'+p[1]+'</strong><p>'+p[2]+'</p>'+plainLink(route('book',{service:needs[i]}),p[3])+'</div></div>';
    }).join('');
  }
  function render() {
    const c=directoryCopy[language];
    document.documentElement.lang=language;
    document.title='MercyMed · '+c.title;
    const links=navLinks(c);
    const visitData=[
      ['pin',c.address,c.addressText,''],
      ['clock',c.hours,c.hoursText,c.breakText],
      ['globe',c.languages,c.languageText,'']
    ];
    page.innerHTML=`
    <a class="skip" href="#main">${c.skip}</a>
    <header><div class="frame mast">
      <a class="brand" href="${home()}" aria-label="${c.brand}"><img src="${img}mercymed-logo.png" width="640" height="550" alt="MercyMed"></a>
      <nav class="desktop-nav" aria-label="${c.nav}">${links}</nav>
      <div class="right-nav"><label class="language">${icon('globe')}<select aria-label="${c.lang}" id="language">${Object.entries(languages).map(([id,n])=>'<option lang="'+id+'" value="'+id+'" '+(id===language?'selected':'')+'>'+id.toUpperCase()+' · '+n+'</option>').join('')}</select>${icon('chevron')}</label>
      <div class="nav-book">${requestLink(c.book)}</div>
      <button type="button" class="menu-button" id="menu-btn" aria-label="${c.menu}" aria-expanded="false" aria-controls="menu-panel">${icon('menu')}</button></div>
    </div><nav class="mobile-nav" id="menu-panel" aria-label="${c.nav}" hidden>${links}<a href="${route('about')}">${c.about}</a></nav></header>
    <main id="main">
      <section class="hero frame" aria-labelledby="welcome">
        <div class="welcome">
          <p class="place">${icon('pin')}${c.title}</p>
          <h1 id="welcome"><span>${c.headline[0]}</span> <span>${c.headline[1]}</span></h1>
          <p class="lead">${c.lead}</p>
          <a class="mini-team" href="#people"><span class="mini-photos">${photos.map((f,i)=>'<img src="'+img+f+'" alt="" width="58" height="58">').join('')}</span><span>${c.teamLink}</span>${icon('arrow')}</a>
        </div>
        <div class="finder"><div class="finder-heading"><h2>${c.finder}</h2></div><div class="need-list" id="need-list">${finderRows(c)}</div>
        ${plainLink(route('services'),c.seeServices,'catalogue')}</div>
      </section>
      <div class="help-strip"><div class="frame help-inner"><span>${c.faq}</span>${plainLink(route('contact'),c.reception)}</div></div>
      <section class="people frame block" id="people" aria-labelledby="people-title">
        <div class="section-title"><div><h2 id="people-title">${c.teamHead}</h2><p>${c.teamDesc}</p></div>${plainLink(route('doctors'),c.teamAll)}</div>
        <div class="people-grid">${c.profiles.map(([n,r],i)=>'<a class="person" href="'+route('book',{doctor:clinicians[i]})+'" aria-label="'+c.clinicianLink+' · '+n+'"><div class="portrait"><img src="'+img+photos[i]+'" loading="lazy" alt="" width="220" height="226"></div><div class="person-text"><div><h3>'+n+'</h3><p>'+r+'</p></div>'+icon('diagonal')+'</div></a>').join('')}</div>
      </section>
      <section class="outreach" aria-labelledby="outreach-title"><div class="frame outreach-grid"><div class="outreach-copy"><h2 id="outreach-title">${c.story}</h2><p>${c.storyDesc}</p>${plainLink(route('mobile-clinics'),c.outLink)}</div><div class="outreach-photo"><img loading="lazy" src="${img}mobile-clinic.jpg" width="1068" height="1093" alt="${c.outAlt}"></div></div></section>
      <section class="visit frame block" aria-labelledby="visit-title"><div class="visit-intro"><h2 id="visit-title">${c.visit}</h2>${plainLink(route('contact'),c.visitLink)}</div><div class="visit-list">${visitData.map(([sym,label,l1,l2])=>'<div class="visit-row">'+icon(sym)+'<div><h3>'+label+'</h3><p>'+l1+'</p>'+(l2?'<p>'+l2+'</p>':'')+'</div></div>').join('')}</div></section>
    </main>
    <footer><div class="frame foot"><div class="foot-brand"><img src="${img}mercymed-logo.png" width="640" height="550" alt="MercyMed"><p>${c.foot}</p></div><nav aria-label="${c.more}"><a href="${route('about')}">${c.about}</a><a href="${route('contact')}">${c.contact}</a><a href="https://www.instagram.com/mercymed.kg/" target="_blank" rel="noopener">${c.insta}${icon('diagonal')}</a></nav></div><div class="frame demo">${c.demo}</div></footer>`;
  }
  function toggleMenu(open) {
    const btn=document.getElementById('menu-btn');
    const c=directoryCopy[language];
    btn.setAttribute('aria-expanded',String(open));
    btn.setAttribute('aria-label',open?c.close:c.menu);
    btn.innerHTML=icon(open?'close':'menu');
    document.getElementById('menu-panel').hidden=!open;
  }
  page.addEventListener('click',event=>{
    const btn=event.target.closest('[data-need]');
    if (btn) {
      const id=Number(btn.dataset.need);
      selected=selected===id?-1:id;
      document.querySelectorAll('[data-need]').forEach((b,i)=>{
        const open=i===selected;
        b.setAttribute('aria-expanded',String(open));
        b.closest('.need-row').classList.toggle('is-open',open);
        document.getElementById('answer-'+i).hidden=!open;
      });
    }
    if (event.target.closest('#menu-btn')) toggleMenu(document.getElementById('menu-panel').hidden);
  });
  page.addEventListener('change',event=>{
    if (event.target.id!=='language') return;
    language=event.target.value;
    try { localStorage.setItem('mm-lang',language); } catch {}
    const url=new URL(location.href);
    url.searchParams.set('lang',language);
    try { history.replaceState({},'',url); } catch {}
    render();
    document.getElementById('language').focus();
  });
  document.addEventListener('keydown',event=>{
    if (event.key==='Escape'&&!document.getElementById('menu-panel').hidden) {
      toggleMenu(false);
      document.getElementById('menu-btn').focus();
    }
  });
  window.matchMedia('(min-width: 1021px)').addEventListener('change',e=>{ if (e.matches) toggleMenu(false); });
  render();
})();
