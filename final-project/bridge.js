// This file runs inside the clinic's renderer. Keep a pristine dictionary so
// Cancel can restore original markup as well as the value of a field.
function createClinic([initial, base]) {
  const clone = value => JSON.parse(JSON.stringify(value));
  const dictionaries = clone(window.I18N);
  const doctors = clone(DOCTORS), catalog = clone(SERVICES);
  const originalLinks = {...LINKS};
  const langs = ['en','ru','ky'];
  const week = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const short = {en:'Mon Tue Wed Thu Fri Sat Sun', ru:'Пн Вт Ср Чт Пт Сб Вс', ky:'Дш Шш Шр Бш Жм Иш Жк'};
  const faqBlocks = [...document.querySelectorAll('.faq')];
  const faqTemplates = faqBlocks.map(block => [...block.children].map(e=>e.cloneNode(true)));
  const action = document.querySelector('.u-lab-badge b');
  if (action) action.dataset.i18n='cms.discount';
  const rating = document.querySelector('#faq a.link-arrow span');
  if (rating) rating.dataset.i18n='cms.rating';
  for (const locale of langs) {
    dictionaries[locale]['cms.discount']='30%';
    dictionaries[locale]['cms.rating']='★ 5.0';
  }
  const slots=createPlacements();
  let data, scheduleChanged, faqKey, currentLocale;
  // Saving orders object keys. Compare the actual fields so a reload never
  // changes the untouched site's schedule or FAQ templates.
  const same = (a,b) => a.length===b.length && a.every((row,i)=>
    Object.keys(row).length===Object.keys(b[i]).length &&
    Object.keys(row).every(field=>row[field]===b[i][field]));
  function schedule(locale) {
    const stored=short[locale].split(' '), rows=[];
    for (const r of data.hours) {
      const index=week.indexOf(r.day);
      const brk={en:'break',ru:'перерыв',ky:'тыныгуу'}[locale];
      const time=r.opens+'–'+r.closes+(r.lunch?', '+brk+' '+r.lunch.replace('-','–'):'');
      const prev=rows.at(-1);
      if (prev && prev.last+1===index && prev.time===time) prev.last=index;
      else rows.push({first:index,last:index,time});
    }
    const closed=week.map((d,i)=>data.hours.some(r=>r.day===d)?'':stored[i]).filter(Boolean);
    const list=rows.map(({first,last,time})=>
      (first===last?(locale==='en'?week[first]:stored[first]):stored[first]+'–'+stored[last])+' '+time);
    if (closed.length) list.push(closed.join(', ')+' '+{en:'closed',ru:'выходной',ky:'дем алыш'}[locale]);
    return list.join(' · ');
  }
  function status(node,locale) {
    if (!scheduleChanged) return false;
    const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bishkek',weekday:'short',
      hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
    const part=k=>parts.find(p=>p.type===k).value;
    const row=data.hours.find(r=>r.day.startsWith(part('weekday')));
    const now=part('hour')+':'+part('minute');
    const open=row && row.opens<=now && now<row.closes;
    const brk=open && row.lunch && now>=row.lunch.slice(0,5) && now<row.lunch.slice(6);
    node.dataset.state=brk?'lunch':open?'open':'closed';
    const label=node.querySelector('[data-status-text]');
    label.textContent={en:['Closed','Open now','Lunch break'],ru:['Закрыто','Открыто','Перерыв'],
      ky:['Жабык','Ачык','Тыныгуу']}[locale][brk?2:open?1:0];
    return true;
  }
  function prepare(next) {
    data=clone(next);
    scheduleChanged=!same(data.hours,base.hours);
    window.I18N=clone(dictionaries);
    const digits=data.contact.phone.replace(/\D/g,'');
    Object.assign(LINKS,{phone:'tel:+'+digits,phoneRaw:'+'+digits,phoneText:data.contact.phone,
      wa:'https://wa.me/'+digits,ig:data.links.instagram,gis:data.links.map,odoctor:data.links.doctor});
    const seen=new Set();
    const ids=new Set(data.team.map(person=>person.uid).filter(Boolean));
    const edited=data.team.map((r,i)=>{
      let index=r.uid?-1:base.team.findIndex(b=>r.photo?b.photo===r.photo:b.name===r.name);
      if (!r.uid && index<0 && !r.photo && r.role===base.team.at(-1).role) index=base.team.length-1;
      if (seen.has(index)) index=-1;
      seen.add(index);
      let legacy=i;
      while(ids.has('clinic'+legacy))legacy++;
      const row=index<0 ? {id:r.uid||'clinic'+legacy,tags:['all'],services:['notsure']} : clone(doctors[index]);
      ids.add(row.id);
      row.photo=r.portrait||r.photo||null;
      row.initials=r.name.replace(/^Dr\.?\s+/i,'').split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase();
      for (const locale of langs) {
        if (locale==='en'||index<0) {
          window.I18N[locale]['doc.'+row.id+'.n']=r.name;
          window.I18N[locale]['doc.'+row.id+'.r']=r.role;
        }
      }
      return row;
    });
    DOCTORS.splice(0,DOCTORS.length,...edited);
    const services=data.services.map(r=>{
      const s=catalog.find(x=>x.id===r.id);
      for (const locale of langs) {
        if (locale==='en'||!s) {
          window.I18N[locale]['svc.'+r.id]=r.name;
          window.I18N[locale]['svc.'+r.id+'.d']=r.description;
        }
      }
      return {...(s||{id:r.id,docs:[],icon:'stethoscope',tags:[],book:'notsure',tile:true}),g:r.group,img:r.image||s?.img};
    });
    SERVICES.splice(0,SERVICES.length,...services);
    for (const locale of langs) {
      const d=window.I18N[locale];
      if (locale==='en') {
        if (data.welcome.headline!==base.welcome.headline) d['cb.h1']=data.welcome.headline;
        if (data.welcome.intro!==base.welcome.intro) d['cb.sub']=data.welcome.intro;
        if (data.contact.address!==base.contact.address) {
          d['ct.addr.d']=d['footer.addr1']=data.contact.address;
          d['util.address']=data.contact.address.split(',')[0];
        }
        if (data.contact.directions!==base.contact.directions) d['ct.addr.n']=d['footer.addr2']=data.contact.directions;
      }
      if (data.team.length!==base.team.length) {
        if(d['dp.stat1'])d['dp.stat1']=d['dp.stat1'].replace(/\b10\b/,data.team.length);
        if(d['docs.sub'])d['docs.sub']=d['docs.sub'].replace(/^(Ten|Десять|Он) /,data.team.length+' ');
      }
      if (scheduleChanged) {
        d['ct.hours.d']=d['footer.hours']=schedule(locale);
        d['util.hours']=d['nav.phoneHours']={en:'Opening hours',ru:'Часы работы',ky:'Иш убактысы'}[locale]+' · '+data.hours.length+'/7';
      }
      if (scheduleChanged || (locale==='en' && data.contact.address!==base.contact.address))
        d['cb.eyebrow']=d['util.address']+' · '+d['util.hours'];
    }
    for (const [field,text] of Object.entries(data.copy)) {
      const [locale,key]=field.split(':');
      window.I18N[locale][key]=text;
    }
  }
  function renderFAQ(locale) {
    if (!faqBlocks.length) return;
    const translated=locale!=='en'||same(data.faq,base.faq);
    const nextKey=translated?'template':JSON.stringify(data.faq);
    if (nextKey===faqKey) return;
    if (translated) {
      if (faqKey) faqBlocks.forEach((block,i)=>{
        block.replaceChildren(...faqTemplates[i].map(node=>node.cloneNode(true)));
        applyText(block); fillIcons();
      });
      document.querySelectorAll('.faq details').forEach(d=>{
        const key=d.querySelector('summary span')?.dataset.i18n;
        if(key) d.dataset.faqIndex=[1,7,2,4,3,5,8,6].indexOf(Number(key.slice(5)));
      });
    } else {
      const template=faqTemplates[0][0];
      faqBlocks.forEach(block=>block.replaceChildren());
      data.faq.forEach((row,i)=>{
        const node=template.cloneNode(true);
        node.dataset.faqIndex=i;
        node.open=i===0;
        const q=node.querySelector('summary span'),a=node.querySelector('p');
        q.removeAttribute('data-i18n');a.removeAttribute('data-i18n');
        q.textContent=row.question;a.textContent=row.answer;
        faqBlocks[i<Math.ceil(data.faq.length/2)?0:faqBlocks.length-1].append(node);
      });
      fillIcons();
    }
    faqKey=nextKey;
  }
  function images(root) {
    const list=root.matches?.('img')?[root]:root.querySelectorAll?.('img')||[];
    for (const img of list) {
      if(img.dataset.cmsImage)continue;
      const path=img.getAttribute('src')||'';
      if (!path.includes('assets/img/')) continue;
      const key=img.dataset.clinicPhoto||path.split('/').pop();
      img.dataset.clinicPhoto=key;
      const next=data.photos[key]||key;
      if (path.split('/').pop()!==next) img.setAttribute('src','assets/img/'+next);
    }
  }
  function finish(locale) {
    currentLocale=locale;
    renderFAQ(locale);
    for (const title of document.querySelectorAll('.svc-tile[data-service-id]')) {
      const key='svc.'+title.dataset.serviceId;
      title.querySelector('h3').dataset.editKey=key;
      title.querySelector('.svc-tile-body > p').dataset.editKey=key+'.d';
    }
    document.querySelectorAll('a[href]').forEach(link=>{
      const old=link.dataset.clinicHref||link.getAttribute('href');
      if (!/^(?:tel:|https:\/\/(?:wa.me|(?:www\.)?instagram.com|2gis.kg|odoctor.kg)\/)/.test(old)) return;
      link.dataset.clinicHref=old;
      if (old.startsWith('tel:')) {
        link.href=LINKS.phone;
        for(const node of [link,...link.querySelectorAll('span')])
          if(!node.children.length && node.textContent.trim().startsWith('+996')) node.textContent=LINKS.phoneText;
      } else if (old.startsWith('https://wa.me/')) {
        link.href=old.replace(/^https:\/\/wa.me\/\d+/,LINKS.wa);
      } else if (old.startsWith(originalLinks.gis)) {
        const map=new URL(LINKS.gis);
        if (old.endsWith('/tab/reviews') && /^2gis\.(kg|ru|com)$/.test(map.hostname)
            && /\/firm\/\d+\/?$/.test(map.pathname))
          map.pathname=map.pathname.replace(/\/?$/,'/tab/reviews');
        link.href=map.href;
      }
      else if (old.startsWith(originalLinks.ig)) link.href=LINKS.ig;
      else if (old.startsWith(originalLinks.odoctor)) link.href=LINKS.odoctor;
    });
    const name=new URL(LINKS.ig).pathname.split('/').filter(Boolean)[0]||'Instagram';
    document.querySelectorAll('.u-ig-handle span,.footer-col a,.contact-item a').forEach(node=>{
      if (node.firstChild?.nodeType===3 && node.firstChild.nodeValue.trim().startsWith('@'))
        node.firstChild.nodeValue='@'+name;
    });
    images(document);
    slots.apply(document,data,locale);
    document.dispatchEvent(new CustomEvent('clinic-render',{detail:locale}));
  }
  prepare(initial);
  new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(node=>{
    if (node.nodeType!==1 || !node.isConnected || !currentLocale) return;
    // The first observer flush can include already rendered subtrees.
    if (!node.matches('a[href],img') && !node.querySelector('a[href],img')) return;
    images(node);
    slots.apply(node,data,currentLocale);
  }))).observe(document,{childList:true,subtree:true});
  const api={
    original:dictionaries, originalLinks, status, finish,
    reset:()=>slots.reset(),describe:node=>slots.describe(node),
    people:()=>DOCTORS.map(r=>r.id),
    refresh(next,locale) { prepare(next); setLang(locale||lang,false); }
  };
  window.clinicEditor=api;
  return api;
}
