(() => {
  'use strict';
  const pathCopy = {
    ru: {
      child:['На приём к педиатру','Можно обсудить здоровье ребёнка, его рост и профилактические осмотры.','Демо записи к педиатру'],
      adult:['Начните с семейного врача','Обсудите самочувствие, профилактику или направление к специалисту на консультации для взрослых.','Демо консультации'],
      tests:['Сначала поговорите с врачом','Врач поможет понять, нужны ли вам анализы, УЗИ или другие исследования и как к ним подготовиться.','Демо консультации']
    },
    ky: {
      child:['Педиатрдын кабыл алуусу','Баланын ден соолугу, өсүшү жана алдын алуу текшерүүлөрү тууралуу кеңеше аласыз.','Педиатрга жазылуунун үлгүсү'],
      adult:['Үй-бүлөлүк дарыгерден баштаңыз','Кабыл алууда өзүңүздү кандай сезип жатканыңызды, алдын алуу чараларын же адиске жолдомо алууну талкуулаңыз.','Кеңешке жазылуунун үлгүсү'],
      tests:['Адегенде дарыгер менен кеңешиңиз','Дарыгер анализ, УЗИ же башка текшерүү керекпи жана ага кантип даярдануу керектигин түшүндүрөт.','Кеңешке жазылуунун үлгүсү']
    },
    en: {
      child:['Start with a pediatrician','Talk through your child’s health, growth, and preventive check-ups with a pediatrician.','Try a pediatric visit request'],
      adult:['Start with a family doctor','An adult consultation is a good place to discuss how you feel, preventive care, or seeing a specialist.','Try a consultation request'],
      tests:['Talk with a doctor first','A clinician can help you decide whether you need lab tests, ultrasound, or another examination and how to prepare.','Try a consultation request']
    }
  };
  const translations = {
    ru: {title:'MercyMed — семейная клиника в Бишкеке',nav:'Главное меню',menu:'Меню',paths:'Выберите направление',home:'MercyMed — главная',outAlt:'Жители собрались у мобильной клиники.'},
    ky: {title:'MercyMed — Бишкектеги үй-бүлөлүк клиника',skip:'Мазмунга өтүү',nav:'Негизги меню',menu:'Меню',language:'Сайттын тили',home:'MercyMed — башкы бет',services:'Кызматтар',doctors:'Дарыгерлер',about:'Клиника жөнүндө',contact:'Байланыш',request:'Жазылуу',heading:'Эмнеден баштайбыз?',intro:'MercyMed — Бишкектеги үй-бүлөлүк клиника. Бүгүн сизге же жакыныңызга кандай жардам керек?',all:'Бардык кызматтар',paths:'Багытты тандаңыз',child:'Балдарга',adult:'Чоңдорго',tests:'Анализдер',teamTitle:'Келгиле, таанышалы',teamText:'MercyMed клиникасында Кыргызстандын жана башка өлкөлөрдүн дарыгерлери иштешет. Биздин адистердин айрымдары менен таанышыңыз.',teamLink:'Бардык адистер',irina:'Ирина Пак',family:'Үй-бүлөлүк медицина жана педиатрия',simbat:'Симбат Садырбаева',gyn:'Гинекология',visit:'Алгачкы кабыл алууга чейин',q1:'Кабыл алуу кантип ырасталат?',a1:'Чыныгы кабыл алуунун күнүн жана убактысын каттоо бөлүмү ырастайт. Бул сайтта ойдон чыгарылган маалыматтар менен өтүнмөнүн үлгүсүн көрө аласыз.',q2:'Кеңештин тилин тандасам болобу?',a2:'Кайсы тилде сүйлөшүү жана документ алуу сизге ыңгайлуу экенин каттоо бөлүмүнө айтыңыз. Бул дарыгерге жараша болот.',q3:'Клиника кайда жайгашкан?',a3:'Бишкектин Тунгуч кичи районунда, «Аю Гранддын» жанында.',outreach:'Дарыгер сизге келгенде',out:'Бишкектеги клиника ачылганга чейин эле биздин команда Кыргызстандын аймактарында кеңеш берип келген. Бул ишти көчмө клиникалар улантууда.',outlink:'Көчмө клиникалар жөнүндө',outAlt:'Жергиликтүү тургундар көчмө клиниканын жанына чогулушту.',partners:'Өнөктөштөргө',note:'Окуу үчүн прототип. Медициналык котормолорду клиника текшерип чыгышы керек.'},
    en: {title:'MercyMed — family clinic in Bishkek',skip:'Skip to content',nav:'Main navigation',menu:'Menu',language:'Website language',home:'MercyMed home',services:'Services',doctors:'Doctors',about:'About',contact:'Contact',request:'Request a visit',heading:'Where shall we start?',intro:'MercyMed is a family clinic in Bishkek. Choose the kind of care you or your family are looking for today.',all:'All clinic services',paths:'Choose a care pathway',child:'For children',adult:'For adults',tests:'Tests',teamTitle:'Come meet the team',teamText:'Clinicians from Kyrgyzstan and abroad work together at MercyMed. Meet a few of the people you might see.',teamLink:'Meet everyone',irina:'Irina Pak',family:'Family medicine and pediatrics',simbat:'Simbat Sadyrbaeva',gyn:'Gynecology',visit:'Before your first visit',q1:'Who confirms my appointment?',a1:'Reception confirms the date and time for a real appointment. On this website you can try a request with fictional details.',q2:'Can I choose a consultation language?',a2:'Tell reception which language you prefer for your consultation and documents. Available languages depend on the clinician.',q3:'Where can I find the clinic?',a3:'In Tunguch, Bishkek, near Ayu Grand.',outreach:'When the doctor comes to you',out:'Before the Bishkek clinic opened, our team provided consultations across the regions of Kyrgyzstan. Mobile clinics continue this work.',outlink:'About the mobile clinics',outAlt:'Residents gathered beside a mobile clinic.',partners:'Partnerships',note:'Classroom prototype. Medical translations await clinic review.'}
  };
  const words = [...document.querySelectorAll('[data-t]')];
  words.forEach(el => { translations.ru[el.dataset.t] = el.textContent; });
  const tabButtons = [...document.querySelectorAll('[role="tab"]')];
  const panel = document.getElementById('destination');
  const action = document.getElementById('path-link');
  const live = document.getElementById('announce');
  const select = document.getElementById('lang');
  const menu = document.getElementById('menu');
  const nav = document.getElementById('nav-main');
  const query = new URLSearchParams(location.search);
  const safeLanguages = ['ru','ky','en'];
  let remembered = '';
  try { remembered = localStorage.getItem('mm-lang'); } catch {}
  let lang = [query.get('lang'),remembered,'ru'].find(value => safeLanguages.includes(value));
  let active = 'child';
  const consultations = {child:'pediatrics',adult:'family',tests:'family'};
  function route(choice, animate) {
    active = choice;
    tabButtons.forEach(button => {
      const selected = button.dataset.need === active;
      button.setAttribute('aria-selected',String(selected));
      button.tabIndex = selected ? 0 : -1;
      button.querySelector('use').setAttribute('href',selected?'#dw-check':'#dw-plus');
      if(selected && animate) {
        button.classList.remove('turn');
        void button.offsetWidth;
        button.classList.add('turn');
      }
    });
    panel.dataset.active = active;
    panel.setAttribute('aria-labelledby','tab-'+active);
    const [title,desc,label] = pathCopy[lang][active];
    document.getElementById('path-title').textContent = title;
    document.getElementById('path-desc').textContent = desc;
    document.getElementById('path-action').textContent = label;
    action.href = '../../clinic/book.html?service='+consultations[active]+'&lang='+lang;
    if(animate) {
      panel.classList.remove('reveal');
      void panel.offsetWidth;
      panel.classList.add('reveal');
      live.textContent = title+'. '+desc;
    }
  }
  function applyLanguage(next,remember) {
    if(!safeLanguages.includes(next)) return;
    lang = next;
    document.documentElement.lang = lang;
    document.title = translations[lang].title;
    select.value=lang;
    words.forEach(el => { el.textContent = translations[lang][el.dataset.t]; });
    document.querySelectorAll('[data-aria]').forEach(el=>el.setAttribute('aria-label',translations[lang][el.dataset.aria]));
    document.querySelectorAll('[data-alt]').forEach(el=>el.alt=translations[lang][el.dataset.alt]);
    document.querySelectorAll('[data-home]').forEach(el=>{el.setAttribute('aria-label',translations[lang].home);el.href='index.html?lang='+lang;});
    document.querySelectorAll('a[href]').forEach(el=>{
      const url=new URL(el.href,location.href);
      if(!url.pathname.includes('/clinic/')) return;
      url.searchParams.set('lang',lang);el.href=url.href;
    });
    route(active,false);
    if(remember) {
      try {localStorage.setItem('mm-lang',lang);} catch {}
      try {const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);}catch{}
    }
  }
  tabButtons.forEach((button, index) => {
    button.addEventListener('click',() => route(button.dataset.need,true));
    button.addEventListener('keydown',event=>{
      let next;
      if(event.key==='ArrowRight') next=(index+1)%tabButtons.length;
      else if(event.key==='ArrowLeft') next=(index+tabButtons.length-1)%tabButtons.length;
      else if(event.key==='Home') next=0;
      else if(event.key==='End') next=tabButtons.length-1;
      else return;
      event.preventDefault();tabButtons[next].focus();route(tabButtons[next].dataset.need,true);
    });
  });
  function setMenu(open) {
    nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.querySelector('use').setAttribute('href',open?'#dw-close':'#dw-menu');
  }
  menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')) {setMenu(false);menu.focus();}});
  document.addEventListener('click',event=>{if(nav.classList.contains('open')&&!nav.contains(event.target)&&!menu.contains(event.target)) setMenu(false);});
  matchMedia('(min-width:761px)').addEventListener('change',e=>{if(e.matches)setMenu(false);});
  select.addEventListener('change',()=>applyLanguage(select.value,true));
  applyLanguage(lang,false);
})();
