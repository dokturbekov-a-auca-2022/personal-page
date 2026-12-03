(() => {
  'use strict';
  const portraits = [
    ['ny','nancy-yau.jpg'], ['ss','simbat-sadyrbaeva.jpg'],
    ['ms','madison-smith.jpg'], ['ip','irina-pak.jpg']
  ];
  const copy = {
    ru: {
      menu:'Меню',prev:'Предыдущий специалист',next:'Следующий специалист',choose:'Выбрать направление',
      doctors:[
        ['Нэнси Яу','Педиатрия','К Нэнси можно обратиться с вопросами о здоровье ребёнка или по поводу профилактического осмотра.','Педиатрия'],
        ['Симбат Садырбаева','Гинекология','Симбат принимает по вопросам женского здоровья. Здесь можно познакомиться с запросом на консультацию гинеколога.','Женское здоровье'],
        ['Мэдисон Смит','Физическая терапия','Мэдисон работает в направлении физической терапии. С ней можно обсудить движение и восстановление.','Физическая терапия'],
        ['Ирина Пак','Педиатрия и семейная медицина','Ирина принимает детей и взрослых. К семейному врачу можно обратиться с общим вопросом или для профилактического осмотра.','Семейная медицина']
      ]
    },
    en: {
      skip:'Skip to content',services:'Services',team:'Doctors',about:'About',contact:'Contact',book:'Request a visit',menu:'Menu',
      hello:'Meet',hello2:'MercyMed.',intro:'Get to know the people at our family clinic in Bishkek and choose a starting point for your visit.',
      inAlbum:'In the album',prev:'Previous clinician',next:'Next clinician',choose:'Choose a specialty',demo:'Try the request demo',
      careHead:'Who can',careHead2:'help?',careText:'You can start with a family doctor. They can talk through your concerns and help you decide whether to see a specialist.',
      allServices:'Explore services',serviceText:'Consultations, check-ups and tests',allTeam:'Meet the whole team',teamText:'Our clinicians and their specialties',
      visit:'Prepare for a visit',visitText:'Find the clinic and get in touch with reception',before:'Before your visit',beforeSub:'Two things you may want to check with reception.',
      f1:'Who confirms my appointment?',a1:'Reception confirms real appointments. Here you can try a demonstration using fictional details.',
      f2:'Can I choose a consultation language?',a2:'This depends on the clinician. Let reception know which language you prefer for your visit and your documents.',
      outHead:'Beyond',outHead2:'Bishkek.',outText:'Before opening its family clinic, the MercyMed team was already travelling to offer consultations in the regions of Kyrgyzstan.',
      outLink:'Explore mobile clinics',outAlt:'People gathered near a mobile clinic in Kyrgyzstan.',partners:'Partnerships',notice:'Classroom prototype. Medical translations await clinic review.',
      doctors:[
        ['Nancy Yau','Pediatrics','You can see Nancy about your child’s health or for a preventive check-up.','Pediatrics'],
        ['Simbat Sadyrbaeva','Gynecology','Simbat sees patients with questions about women’s health. Explore how to request a gynecology consultation.','Women’s health'],
        ['Madison Smith','Physical therapy','Madison works in physical therapy. You can discuss movement and recovery with her.','Physical therapy'],
        ['Irina Pak','Pediatrics and family medicine','Irina sees both children and adults. A family doctor can help with general concerns and preventive check-ups.','Family medicine']
      ]
    },
    ky: {
      skip:'Мазмунга өтүү',services:'Кызматтар',team:'Дарыгерлер',about:'Клиника жөнүндө',contact:'Байланыш',book:'Өтүнмө',menu:'Меню',
      hello:'Таанышыңыз,',hello2:'MercyMed.',intro:'Бишкектеги үй-бүлөлүк клиникабыздын адистери менен таанышып, кайсы дарыгерге кайрылууну тандаңыз.',
      inAlbum:'Альбомдо',prev:'Мурунку адис',next:'Кийинки адис',choose:'Багытты тандоо',demo:'Өтүнмөнүн үлгүсүн көрүү',
      careHead:'Кимге',careHead2:'кайрылсам болот?',careText:'Үй-бүлөлүк дарыгерден баштасаңыз болот. Ал сурооңузду талкуулап, башка адиске кайрылуу керекпи же жокпу, айтып берет.',
      allServices:'Кызматтарды көрүү',serviceText:'Кеңеш алуу, кароо жана текшерүү',allTeam:'Бардык адистер менен таанышуу',teamText:'Дарыгерлер жана алардын багыттары',
      visit:'Кабыл алууга даярдануу',visitText:'Клиниканы табуу жана каттоо бөлүмү менен байланышуу',before:'Кабыл алууга чейин',beforeSub:'Каттоо бөлүмүнөн алдын ала тактап алчу эки суроо.',
      f1:'Кабыл алууну ким ырастайт?',a1:'Кабыл алууну каттоо бөлүмү ырастайт. Бул жерде ойдон чыгарылган маалыматтар менен окуу үчүн түзүлгөн үлгүнү колдонуп көрсөңүз болот.',
      f2:'Кеңеш кайсы тилде берилет?',a2:'Бул дарыгерге жараша болот. Кеңешти жана документтерди кайсы тилде алгыңыз келерин каттоо бөлүмүнө айтыңыз.',
      outHead:'Бишкектен',outHead2:'тышкары.',outText:'Үй-бүлөлүк клиника ачылганга чейин эле MercyMed командасы Кыргызстандын аймактарына барып, кеңеш берип келген.',
      outLink:'Көчмө клиникалар жөнүндө',outAlt:'Кыргызстандагы көчмө клиниканын жанына чогулган адамдар.',partners:'Кызматташуу',notice:'Окуу үчүн прототип. Медициналык котормолорду клиника текшерип чыгышы керек.',
      doctors:[
        ['Нэнси Яу','Педиатрия','Балаңыздын ден соолугу боюнча кеңеш же алдын алуу текшерүүсү үчүн Нэнсиге кайрылсаңыз болот.','Педиатрия'],
        ['Симбат Садырбаева','Гинекология','Симбат аялдардын ден соолугу боюнча кабыл алат. Гинекологго өтүнмө берүү үлгүсүн көрө аласыз.','Аялдардын ден соолугу'],
        ['Мэдисон Смит','Физикалык терапия','Мэдисон физикалык терапия багытында иштейт. Аны менен кыймыл жана калыбына келүү тууралуу сүйлөшсөңүз болот.','Физикалык терапия'],
        ['Ирина Пак','Педиатрия жана үй-бүлөлүк медицина','Ирина балдарды да, чоңдорду да кабыл алат. Жалпы суроолор же алдын алуу текшерүүсү боюнча үй-бүлөлүк дарыгерге кайрылсаңыз болот.','Үй-бүлөлүк медицина']
      ]
    }
  };
  const $ = id=>document.getElementById(id);
  const page=new URL(location.href);
  const labelNodes=[...document.querySelectorAll('[data-t]')];
  labelNodes.forEach(node=>{copy.ru[node.dataset.t]=node.textContent});
  copy.ru.outAlt=document.querySelector('[data-alt]').alt;
  let selected=0,lang='ru',timer;
  const order = n => (n+portraits.length)%portraits.length;
  const asset=i=>'../../clinic/assets/img/'+portraits[i][1];
  const langPicker=$('lang');
  const stage=$('album-stage');
  function show(index,animate){
    selected=order(index);
    const entry=copy[lang].doctors[selected], next=order(selected+1), prev=order(selected-1);
    stage.dataset.tone=String(selected);
    $('face').src=asset(selected); $('prev-photo').src=asset(prev); $('next-photo').src=asset(next);
    $('left-print').setAttribute('aria-label',copy[lang].doctors[prev][0]);$('back-print').setAttribute('aria-label',copy[lang].doctors[next][0]);
    $('cardname').textContent=entry[0]; $('person').textContent=entry[0]; $('role').textContent=entry[1]; $('blurb').textContent=entry[2];
    $('counter').textContent=String(selected+1).padStart(2,'0')+' / 04';
    $('doctor-link').href='../../clinic/book.html?doctor='+portraits[selected][0]+'&lang='+lang;
    [...$('tabs').children].forEach((button,i)=>{button.textContent=copy[lang].doctors[i][3];button.setAttribute('aria-pressed',String(i===selected));});
    if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      clearTimeout(timer);stage.classList.remove('turning');void stage.offsetWidth;stage.classList.add('turning');timer=setTimeout(()=>stage.classList.remove('turning'),320);
    }
  }
  function setLang(next, persist){
    lang=Object.hasOwn(copy,next)?next:'ru';
    const words=copy[lang];
    document.documentElement.lang=lang;document.title=words.hello+' '+words.hello2;langPicker.value=lang;
    labelNodes.forEach(el=>{el.textContent=words[el.dataset.t]});
    document.querySelectorAll('[data-label]').forEach(el=>el.setAttribute('aria-label',words[el.dataset.label]));
    document.querySelectorAll('[data-alt]').forEach(el=>{el.alt=words[el.dataset.alt]});
    $('tabs').setAttribute('aria-label',words.choose);
    for(const anchor of document.querySelectorAll('a[href]')){
      const target=new URL(anchor.href);
      if(target.pathname.includes('/clinic/')||anchor.classList.contains('brand')){target.searchParams.set('lang',lang);anchor.href=target.href;}
    }
    if(persist){try{localStorage.setItem('mm-lang',lang)}catch{};page.searchParams.set('lang',lang);try{history.replaceState(null,'',page.href)}catch{}}
    show(selected,false);
  }
  let saved='';try{saved=localStorage.getItem('mm-lang')||''}catch{}
  setLang(page.searchParams.get('lang')||saved||'ru',false);
  langPicker.addEventListener('change',()=>setLang(langPicker.value,true));
  for(const id of ['next','back-print']) $(id).addEventListener('click',()=>show(selected+1,true));
  for(const id of ['prev','left-print']) $(id).addEventListener('click',()=>show(selected-1,true));
  $('tabs').addEventListener('click',e=>{const b=e.target.closest('button[data-index]');if(b)show(Number(b.dataset.index),true)});
  stage.addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    if(!e.target.closest('button'))return;
    e.preventDefault();show(selected+(e.key==='ArrowLeft'?-1:1),true);
    if($('tabs').contains(e.target))$('tabs').children[selected].focus();
  });
  const swipe=$('swipe');let start=null, suppressClickUntil=0;
  swipe.addEventListener('pointerdown',e=>{if(e.isPrimary)start={x:e.clientX,y:e.clientY,id:e.pointerId}});
  swipe.addEventListener('pointercancel',()=>{start=null});
  swipe.addEventListener('pointerup',e=>{
    if(!start||start.id!==e.pointerId)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4){show(selected+(dx<0?1:-1),true);suppressClickUntil=performance.now()+400;}
  });
  swipe.addEventListener('click',e=>{if(performance.now()<suppressClickUntil){e.preventDefault();e.stopPropagation()}},true);
  const menu=document.querySelector('.menu'), nav=$('nav');
  function toggle(open){menu.setAttribute('aria-expanded',String(open));nav.hidden=!open}
  menu.addEventListener('click',()=>toggle(nav.hidden));nav.addEventListener('click',()=>toggle(false));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){toggle(false);menu.focus()}});
  document.addEventListener('click',e=>{if(!nav.hidden&&!nav.contains(e.target)&&!menu.contains(e.target))toggle(false)});
  matchMedia('(min-width:721px)').addEventListener('change',e=>{if(e.matches)toggle(false)});
})();
