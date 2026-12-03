(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const dictionary = window.visitWords;
  const clinic = '../../clinic/';
  const images = clinic+'assets/img/';
  const audiences = { adult:['general','womens','movement','tests'], child:['pediatric','prevention','tests'], unsure:['guidance','prevention','tests'] };
  const categories = {
    general:['family','family','irina-pak.jpg'], womens:['women','womens','simbat-sadyrbaeva.jpg'],
    movement:['phys','physio','madison-smith.jpg'], pediatric:['kid','pediatrics','nancy-yau.jpg'],
    prevention:['check','checkup','stethoscope.jpg'], tests:['test','tests','ultrasound.jpg'], guidance:['help','notsure','stethoscope.jpg']
  };
  let audience=null, reason=null, saved='';
  try { saved=localStorage.getItem('mm-lang'); } catch {}
  const query=new URL(location.href);
  let lang=query.searchParams.get('lang') || saved || 'ru';
  if(!Object.hasOwn(dictionary,lang)) lang='ru';
  const diagram=document.createElementNS('http://www.w3.org/2000/svg','svg');
  diagram.setAttribute('class','route-line'); diagram.setAttribute('viewBox','0 0 380 50'); diagram.setAttribute('aria-hidden','true'); diagram.setAttribute('preserveAspectRatio','xMinYMid meet');
  diagram.innerHTML='<path d="M9 29h63c24 0 20-17 46-17h48c27 0 30 26 55 26h68c26 0 26-17 48-17h33" stroke-dasharray="3 5"/><circle cx="10" cy="29" r="4"/><circle cx="152" cy="12" r="4"/><circle cx="290" cy="38" r="4"/><path d="m363 15 7 6-7 6"/>';
  document.querySelector('.guide').append(diagram);
  function render(userAction=false) {
    const t=dictionary[lang];
    document.documentElement.lang=lang;
    document.title=t.h1a+' '+t.h1b+' | MercyMed';
    $('language').value=lang;
    for(const el of document.querySelectorAll('[data-t]')) el.textContent=t[el.dataset.t];
    for(const el of document.querySelectorAll('[data-aria]')) el.setAttribute('aria-label',t[el.dataset.aria]);
    $('stage1').textContent=t.one; $('stage2').textContent=t.two;
    $('stage1').className=audience?'done':'current';
    $('stage2').className=reason?'done':audience?'current':'';
    $('question').textContent=t[audience?'ask2':'ask1'];
    $('undo').hidden=!audience;
    const list=audience?audiences[audience]:Object.keys(audiences);
    const choices=$('choices');
    choices.replaceChildren();
    for(const id of list){
      const b=document.createElement('button');
      b.type='button';b.className='option';b.dataset.option=id;b.textContent=t[id];
      if(audience) b.setAttribute('aria-pressed',String(reason===id));
      const ico=document.createElementNS('http://www.w3.org/2000/svg','svg');
      ico.setAttribute('aria-hidden','true');ico.innerHTML='<use href="#'+(reason===id?'ok':'choice')+'"/>';
      b.append(ico);choices.append(b);
    }
    const result=reason?categories[reason]:null;
    const title=result?t[result[0]+'Title']:t[audience?'partialTitle':'emptyTitle'];
    $('route-title').textContent=title;
    $('route-detail').textContent=result?t[result[0]+'Detail']:t[audience?'partialDetail':'emptyDetail'];
    $('route-action').textContent=result?t.routeAction:t[audience?'partialAction':'emptyAction'];
    const dest=new URL('book.html',new URL(clinic,location.href));
    const preset=result?.[1] || (audience==='adult'?'family':audience==='child'?'pediatrics':audience==='unsure'?'notsure':null);
    if(preset) dest.searchParams.set('service',preset);
    dest.searchParams.set('lang',lang);$('route-link').href=dest.href;
    $('pass-image').src=images+(result?.[2]||(audience==='child'?'nancy-yau.jpg':audience==='adult'?'irina-pak.jpg':'stethoscope.jpg'));
    $('step-count').textContent=(reason?2:audience?1:0)+' / 2';
    if(userAction){
      $('announcement').textContent=reason?title+'. '+$('route-detail').textContent:$('question').textContent;
      const section=$('pass');
      section.classList.remove('changed');void section.offsetWidth;section.classList.add('changed');
    }
  }
  $('choices').addEventListener('click',event=>{
    const b=event.target.closest('button[data-option]'); if(!b)return;
    const next=b.dataset.option;
    if(!audience){audience=next; render(true); $('question').focus({preventScroll:true});}
    else{reason=next;render(true);$('choices').querySelector('[aria-pressed=true]').focus({preventScroll:true});}
  });
  $('undo').addEventListener('click',()=>{
    const before=audience;audience=null;reason=null;render(true);
    $('choices').querySelector('[data-option="'+before+'"]')?.focus({preventScroll:true});
  });
  $('language').addEventListener('change',()=>{
    lang=$('language').value;try{localStorage.setItem('mm-lang',lang)}catch{}
    query.searchParams.set('lang',lang);try{history.replaceState(null,'',query.href)}catch{}
    render();
  });
  const toggle=$('menu-button'), nav=$('navigation');
  function menu(open){toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);}
  toggle.addEventListener('click',()=>menu(!nav.classList.contains('open')));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}});
  document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))menu(false)});
  matchMedia('(min-width:721px)').addEventListener('change',e=>{if(e.matches)menu(false)});
  render();
})();
