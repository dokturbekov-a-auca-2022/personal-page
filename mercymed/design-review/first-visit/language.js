(() => {
  'use strict';
  const strings = {
    en: {
      shortRequest:'Request',
      skip:'Skip to content', services:'Services', doctors:'Our doctors', about:'About', contacts:'Contact', request:'Request a visit', menu:'Menu',
      titleA:'Your first visit', titleB:'to MercyMed.', intro:'Family medicine in Bishkek for adults and children. Meet the people who care for you and see what to expect before your appointment.', plan:'Plan your first visit',
      hearingAlt:'A child wearing headphones during a hearing test.', photoCaption:'Hearing test · from the clinic presentation',
      startTitle:'Which doctor should I see?', startBody:'A family doctor can listen to your concerns and help you decide what to do next.', demo:'Explore the request demo',
      directions:'Find your care', allServices:'All services', adults:'For adults', adultBody:'Family medicine, preventive check-ups and women’s health. If you need tests or an ultrasound, discuss them with your clinician first.', adultLink:'Preview an adult consultation request',
      kids:'For children', kidBody:'Our pediatricians see children and talk through parents’ concerns. Preventive check-ups, vision and hearing tests are also available.', kidLink:'Preview a pediatric visit request',
      rehab:'Recovery and movement', rehabBody:'MercyMed offers physical therapy. Explore the service and find a member of the team who can help.', rehabLink:'Preview a physical therapy request',
      people:'Who you’ll meet', allTeam:'Meet the whole team', irina:'Irina Pak', family:'Family medicine and pediatrics', simbat:'Simbat Sadyrbaeva', gyn:'Gynecology', madison:'Madison Smith', therapy:'Physical therapy',
      visit:'Before your visit', visitBody:'Three questions worth checking ahead of time.', f1:'Who confirms my appointment?', a1:'Reception confirms the time of a real appointment. On this website you can preview the request process using fictional details.',
      f2:'What language will my consultation be in?', a2:'It depends on the clinician. Tell reception which language you prefer for your visit and for any documents.',
      f3:'Where is the clinic?', a3:'In Tunguch, Bishkek, near Ayu Grand.', reach:'Mobile clinics', reachBody:'Before MercyMed opened its Bishkek clinic, the team was already travelling to provide consultations in the regions of Kyrgyzstan.', partners:'Partnerships', note:'Classroom prototype. Medical translations await clinic review.'
    },
    ky: {
      shortRequest:'Өтүнмө',
      skip:'Мазмунга өтүү', services:'Кызматтар', doctors:'Дарыгерлер', about:'Клиника жөнүндө', contacts:'Байланыш', request:'Кабыл алууга өтүнмө', menu:'Меню',
      titleA:'MercyMed клиникасына', titleB:'алгачкы келүү.', intro:'Бишкектеги чоңдор жана балдар үчүн үй-бүлөлүк клиника. Дарыгерлер менен таанышып, кабыл алууга кантип даярдануу керектигин билиңиз.', plan:'Алгачкы кабыл алуу жөнүндө',
      hearingAlt:'Кулакчын тагынган баланын угуусун текшерип жатышат.', photoCaption:'Угууну текшерүү · клиниканын презентациясынан',
      startTitle:'Кайсы дарыгерден баштасам болот?', startBody:'Үй-бүлөлүк дарыгер сизди угуп, кийинки кадамды тандоого жардам берет.', demo:'Өтүнмөнүн үлгүсүн көрүү',
      directions:'Медициналык жардам', allServices:'Бардык кызматтар', adults:'Чоңдор үчүн', adultBody:'Үй-бүлөлүк медицина, алдын алуу текшерүүлөрү жана аялдардын ден соолугу. Анализ же УЗИ керек болсо, адегенде дарыгер менен кеңешиңиз.', adultLink:'Чоңдор үчүн өтүнмөнүн үлгүсү',
      kids:'Балдар үчүн', kidBody:'Педиатрлар баланын ден соолугу боюнча үй-бүлөлөргө кеңеш беришет. Клиникада алдын алуу текшерүүлөрү, көрүүнү жана угууну текшерүү да жүргүзүлөт.', kidLink:'Педиатрга өтүнмөнүн үлгүсү',
      rehab:'Кыймыл жана калыбына келүү', rehabBody:'MercyMed клиникасында физикалык терапия бар. Кызматтар бөлүмүнөн ал жөнүндө окуп, адисти таба аласыз.', rehabLink:'Физикалык терапияга өтүнмөнүн үлгүсү',
      people:'Биздин адистер', allTeam:'Бардык адистер', irina:'Ирина Пак', family:'Үй-бүлөлүк медицина жана педиатрия', simbat:'Симбат Садырбаева', gyn:'Гинекология', madison:'Мэдисон Смит', therapy:'Физикалык терапия',
      visit:'Келээрдин алдында', visitBody:'Алдын ала тактап алчу үч суроо.', f1:'Кабыл алуу убактысын ким ырастайт?', a1:'Кабыл алуу убактысын каттоо бөлүмү ырастайт. Бул сайтта ойдон чыгарылган маалыматтар менен өтүнмөнүн үлгүсүн көрө аласыз.',
      f2:'Кеңеш кайсы тилде берилет?', a2:'Бул дарыгерге жараша болот. Кеңешти жана документтерди кайсы тилде алууну каалаганыңызды каттоо бөлүмүнө айтыңыз.',
      f3:'Клиника кайда жайгашкан?', a3:'Бишкек шаарынын Тунгуч кичи районунда, «Аю Гранддын» жанында.', reach:'Көчмө клиникалар', reachBody:'Бишкектеги клиника ачылганга чейин эле команда Кыргызстандын аймактарына барып, кеңеш берип келген.', partners:'Кызматташуу', note:'Окуу үчүн прототип. Медициналык котормолорду клиника текшерип чыгышы керек.'
    }
  };
  const textNodes = [...document.querySelectorAll('[data-t]')];
  const attrNodes = [...document.querySelectorAll('[data-alt],[data-label]')];
  const russian = Object.fromEntries(textNodes.map(el => [el.dataset.t,el.textContent]));
  attrNodes.forEach(el => {
    if(el.dataset.alt) russian[el.dataset.alt] = el.alt;
    if(el.dataset.label) russian[el.dataset.label] = el.getAttribute('aria-label');
  });
  strings.ru = russian;
  const select = document.getElementById('lang');
  const current = new URL(location.href);
  let stored = '';
  try { stored = localStorage.getItem('mm-lang'); } catch {}
  function setLanguage(code, userChoice) {
    const lang = Object.hasOwn(strings,code) ? code : 'ru';
    const words = strings[lang];
    document.documentElement.lang = lang;
    select.value = lang;
    textNodes.forEach(el => { el.textContent = words[el.dataset.t]; });
    attrNodes.forEach(el => {
      if(el.dataset.alt) el.alt = words[el.dataset.alt];
      if(el.dataset.label) el.setAttribute('aria-label',words[el.dataset.label]);
    });
    document.title = words.titleA + ' ' + words.titleB.replace(/\.$/,'');
    for(const link of document.querySelectorAll('a[href]')) {
      const href = link.getAttribute('href');
      if(!href.startsWith('../clinic/') && !href.startsWith('index.html')) continue;
      const [base, query=''] = href.split('?');
      const params = new URLSearchParams(query);
      params.set('lang',lang);
      link.setAttribute('href',base+'?'+params.toString());
    }
    if(userChoice) {
      try { localStorage.setItem('mm-lang',lang); } catch {}
      current.searchParams.set('lang',lang);
      try { history.replaceState(null,'',current.href); } catch {}
    }
  }
  setLanguage(current.searchParams.get('lang') || stored || 'ru',false);
  select.addEventListener('change',() => setLanguage(select.value,true));
  const menu = document.getElementById('mobile-nav');
  const toggle = document.getElementById('mobile-toggle');
  function changeMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded',String(open));
  }
  toggle.addEventListener('click',() => changeMenu(menu.hidden));
  document.addEventListener('keydown',event => {
    if(event.key === 'Escape' && !menu.hidden) { changeMenu(false); toggle.focus(); }
  });
  document.addEventListener('click',event => {
    if(!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) changeMenu(false);
  });
  matchMedia('(min-width:721px)').addEventListener('change',event => { if(event.matches) changeMenu(false); });
})();
