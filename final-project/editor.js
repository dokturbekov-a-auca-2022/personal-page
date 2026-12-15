'use strict';
// Editor controls and preview bindings. See studio.js for the draft lifecycle.
const $ = id => document.getElementById(id);
const clone = value => JSON.parse(JSON.stringify(value));
function equal(a,b) {
  if (a===b) return true;
  if (!a || !b || typeof a!=='object' || typeof b!=='object') return false;
  const keys=Object.keys(a);
  return keys.length===Object.keys(b).length && keys.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]));
}
const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const sections = {
  copy:['Text & buttons','chat'],
  photos:['Shared photos & logo','picture'],
  pictures:['Photos','picture'],
  destinations:['Links & buttons','link'],
  services:['Service catalog','layers'],
  links:['Shared external links','link'],
  hours: ['Opening hours', 'clock'],
  team: ['Team cards', 'people'],
  welcome: ['Homepage introduction', 'home'],
  faq: ['Frequently asked questions', 'chat'],
  contact: ['Contact details', 'pin']
};
const examples = [
  'Set Saturday 10:00 to 14:00', 'Add Dr. Timur as Dentist',
  'Set headline to A family clinic for all ages',
  'Add FAQ Is there parking? Yes, parking is free.',
  'Set directions to Near Ayu Grand in Tunguch',
  'Rename service Family medicine to Family consultations'
];
const paths = {
  flower:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  check:'M4 12l5 5L20 6',dot:'M12 6a6 6 0 1 1 0 12a6 6 0 1 1 0-12',
  file:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h5',
  down:'M6 9l6 6 6-6', up:'M12 20V4M5 11l7-7 7 7',
  tablet:'M5 2h14v20H5zM11 18h2',
  undo:'M4 5v6h6M4 11c4-6 15-5 15 3 0 4-3 6-6 6',
  redo:'M20 5v6h-6M20 11C16 5 5 6 5 14c0 4 3 6 6 6',
  eye:'M2 12Q12-4 22 12 12 28 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  pen:'M4 16L16 4l4 4L8 20H4zM13 7l4 4',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
  picture:'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M17 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  link:'M10 13a5 5 0 0 0 7 .7l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.7l-3 3a5 5 0 0 0 7 7l2-2',
  layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
  people: 'M15 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 4a4 4 0 0 1 0 7m1 4a4 4 0 0 1 3 4v2',
  home: 'M3 10l9-8 9 8v11h-7v-7h-4v7H3z',
  chat: 'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 4V6a2 2 0 0 1 2-2M8 9h8M8 13h5',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  desktop: 'M3 4h18v13H3zM8 21h8M12 17v4',
  phone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1M11 18h2',
  panel: 'M3 4h18v16H3zM15 4v16',
  spark: 'M10 3c1 6 2 8 8 9-6 1-7 3-8 9-1-6-2-8-8-9 6-1 7-3 8-9M19 2v6m-3-3h6',
  arrow: 'M4 12h16m-7-7 7 7-7 7', next:'M9 6l6 6-6 6', back:'M15 6l-6 6 6 6'
};
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
function icon(name, color='#215ed5', size=19) {
  const image = el('img');
  image.alt = '';
  image.width = image.height = size;
  const source = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="' +
    color + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + paths[name] + '"/></svg>';
  image.src = 'data:image/svg+xml,' + encodeURIComponent(source);
  return image;
}
document.querySelectorAll('[data-icon]').forEach(e => {
  const id=e.dataset.icon;
  e.append(icon(id,id==='flower'?'#ffffff':id==='spark'?'#6644de':e.closest('.bar,.blue')?'#ffffff':'#395578',id==='flower'?22:17));
});
function button(text, fn, cls) {
  const b = el('button', cls, text);
  b.onclick = fn;
  return b;
}
let saved, original, revision, draft, active, selection, proposal, busy = false;
let serial = 0, timer, open = true, doc;
const panel = $('panel'), content = $('content');
// The team's original site is a separate document beside the staff controls.
// Give it its own browser viewport so its CSS and breakpoints stay independent.
const frame = document.createElement('iframe');
frame.id = 'clinic';
frame.title = 'MercyMed website preview';
frame.src = '/site/index.html?lang=en';
$('stage').replaceChildren(frame);
const notice = (message, kind='') => {
  $('notice').className = kind;
  $('notice').textContent = message;
};
async function request(action, body) {
  const response = await fetch('/api/' + action, body ? {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({...body,revision})
  } : {});
  const value = await response.json();
  if(!response.ok)throw Object.assign(new Error(value.error||'Please try again.'),{section:value.section,status:response.status});
  return value;
}
function toggle(show) {
  if(!show){finishTyping();showNormal();}
  open=show;
  panel.hidden=!show;
  panel.classList.toggle('open',show);
  $('stage').classList.toggle('browsing',!show);
  $('toggle').setAttribute('aria-expanded',String(show));
  $('toggleText').textContent=show?'Preview':'Edit site';
  $('toggleIcon').replaceChildren(icon(show?'eye':'pen','#182a48',17));
  $('toggle').title=show?'Hide editor and browse the preview':'Return to editing';
  decorate();
}
$('toggle').onclick=()=>toggle(!open);
const devices=['desktop','tablet','mobile'];
for(const id of devices)$(id).onclick=()=>{
  $('stage').classList.toggle('compact',id==='mobile');
  $('stage').classList.toggle('tablet',id==='tablet');
  for(const d of devices)$(d).setAttribute('aria-pressed',String(d===id));
  if(active)requestAnimationFrame(focusSite);
};
function ideas(show) {
  $('ideas').hidden = !show;
  $('examples').setAttribute('aria-expanded', String(show));
}

examples.forEach(t => $('ideas').append(button(t, () => {
  $('prompt').value = t;
  ideas(false);
  $('prompt').focus();
})));
function initials(name) {
  return name.replace(/^Dr\.?\s+/i,'').split(' ').map(s => s[0]).join('').slice(0,2).toUpperCase();
}
function item(title, detail, image, callback) {
  const b = button('',callback,'item');
  const words = el('span','words');
  words.append(el('span','',title),el('span','muted',detail));
  b.append(image,words,icon('next','#7186a4',16));
  return b;
}
function tile(symbol) {
  const box = el('span','tile');
  box.append(icon(symbol));
  return box;
}
const pageNames={index:'Home',services:'Services',doctors:'Doctors','mobile-clinics':'Mobile clinics',about:'About',contact:'Contact',book:'Book a visit'};
const languages={en:'English',ru:'Russian',ky:'Kyrgyz'};
let pageId='index',locale='en',bridge=null,assets=[],focusedKey=null,preferredNode=null;
let pageQuery='',photoKey=null,allPhotos=false,previewLast='',menu=false,waitingForPage=false;
const imgSrc=file=>'/site/assets/img/'+encodeURIComponent(file);
const readable=key=>key.replace(/\.[^.]+$/,'').replaceAll('-',' ').replace(/^\w/,c=>c.toUpperCase());
const plain=text=>String(text??'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const short=(s,n=65)=>s.length>n?s.slice(0,n-1)+'…':s;
const langKey=key=>locale+':'+key;
const homeSection={welcome:'index',team:'doctors',hours:'contact',faq:'index',contact:'contact',services:'services'};
const sectionPage={welcome:['index'],team:['index','doctors'],hours:['index','contact'],faq:['index','contact'],contact:['index','contact'],services:['services']};
const onPage=id=>!sectionPage[id]||sectionPage[id].includes(pageId);
const categories={g1:'Consultations',g2:'Tests',g3:'Prevention',g4:'Other care'};
function sectionDescription(id) {
  const saved=workingData();
  return {hours:saved.hours.length+' open days · Bishkek',team:saved.team.length+' people',
    welcome:'Headline and description',faq:saved.faq.length+' questions',contact:'Address, directions and phone',
    services:saved.services.length+' cards · Add, edit or remove',
    copy:'Headings, paragraphs, menus and forms',photos:'Replace one file across the site',
    pictures:'Upload, replace and describe photos',destinations:'Buttons, menus, phone and web addresses',
    links:'Instagram, map and O-Doctor'}[id];
}
function openMenu(show){
  if(show){finishTyping();closeSpecial();if(!open)toggle(true);}
  menu=show;
  $('choosePage').hidden=!show;
  $('normal').hidden=show||!!overlay;
  $('pages').setAttribute('aria-expanded',String(show));
  if(!show)return;
  const host=$('choosePage');
  const back=button('Back to editor',showNormal,'link back');back.prepend(icon('back','#205bda',15));
  host.replaceChildren(back,el('h2','title','Website pages'),el('p','muted','Switch pages without losing your edits.'));
  Object.entries(pageNames).forEach(([id,label])=>{
    const b=button(label,()=>navigate(id,true));
    b.prepend(icon(id==='index'?'home':'file'));
    if(id===pageId){b.setAttribute('aria-current','page');b.append(icon('check'));}
    host.append(b);
  });
}
$('pages').onclick=()=>{if(!busy&&saved)openMenu(!menu);};
function switcher(){
  $('pageTitle').textContent=pageNames[pageId]||'Website';
  $('languages').replaceChildren();
  for(const [id,label] of Object.entries(languages)){
    const b=button(id.toUpperCase(),()=>changeLanguage(id));
    b.setAttribute('aria-label',label);b.title=label;
    b.setAttribute('aria-pressed',String(id===locale));
    $('languages').append(b);
  }
}
function changeLanguage(id){
  if(!bridge||busy||!saved||!languages[id]||locale===id)return;
  finishTyping();
  locale=id;previewLast='';switcher();drawSite();
  if(isMedia(active))choose(active,slot);
  else if(active==='copy'&&focusedKey) {
    const hit=specialized(focusedKey)||['copy',focusedKey];choose(...hit);
  } else if(active==='welcome')choose('copy','cb.h1');
  else if(['links','photos','hours'].includes(active))drawForm();
  else choose(null);
}
function clearSelection(){
  active=null;draft=null;selection=null;slot=null;preferredNode=null;
  focusedKey=null;photoKey=null;pageQuery='';allPhotos=false;
}
function navigate(id,reset=false) {
  if(busy||!pageNames[id])return;
  finishTyping();showNormal();
  if(reset)clearSelection();
  if(id===pageId&&bridge){drawForm();drawSite();return;}
  waitingForPage=true;bridge=null;
  $('pageTitle').textContent=pageNames[id];
  content.replaceChildren(el('p','minor','Opening '+pageNames[id]+'…'));
  frame.src='/site/'+id+'.html?lang='+locale;
}
function home(){
  const list=el('div','compactList homeList');
  const header=el('div','group split inspectorTitle');
  header.append(el('h2','title','Edit '+pageNames[pageId]));
  content.append(header,list);
  const add=id=>{
    const [title,symbol]=sections[id];
    const row=item(title,sectionDescription(id),tile(symbol),()=>choose(id));
    if(modified().includes(id))row.classList.add('modified');
    list.append(row);
  };
  const hero=bridge&&doc.querySelector('.s-hero-photo img[data-cms-image]');
  if(hero) {
    const card=el('div','heroCard');
    const photo=button('',()=>choose('pictures',slotKey(hero),hero),'heroThumb');
    photo.setAttribute('aria-label','Change homepage hero photo');
    const image=photoPreview(fileName(hero));image.alt='';photo.append(image);
    const body=el('div','heroBody');
    const actions=el('div','group');
    const edit=button('Edit text',()=>locale==='en'?choose('welcome'):choose('copy','cb.h1'),'link');
    const pick=button('Change photo',()=>choose('pictures',slotKey(hero),hero),'link');
    body.append(el('h3','','Homepage introduction'),actions);
    actions.append(edit,pick);card.append(photo,body);list.append(card);
  }
  const entries=['services','team','faq','hours','contact'];
  if(!hero&&pageId==='index')entries.unshift('welcome');
  add('copy');
  entries.filter(onPage).forEach(add);
  list.append(el('p','kicker groupTitle','SITE SETTINGS'));
  entries.filter(id=>!onPage(id)).forEach(add);
  add('links');add('photos');
}
function choose(id,index,target=null){
  if(busy||!saved)return;
  finishTyping();
  showNormal();
  if(locale!=='en'&&['welcome','team','faq','services','contact'].includes(id)){
    locale='en';previewLast='';switcher();drawSite();
  }
  if(id!==active)clearSelection();
  active=id;draft=id?work[id]:null;
  preferredNode=target;
  selection=Number.isInteger(index)?index:id==='hours'?0:null;
  focusedKey=id==='copy'&&typeof index==='string'?index:null;
  photoKey=id==='photos'&&typeof index==='string'?index:null;
  slot=isMedia(id)&&typeof index==='string'?index:null;
  ideas(false);toggle(true);
  if(!dirty())notice(id?'Preview changes here before you save.':idleHint);
  if(id&&!onPage(id))return navigate(homeSection[id]);
  drawSite();drawForm();focusSite();
}
function textFields() {
  const dict=bridge?.original[locale]||{};
  const nodes=new Map();
  if(!bridge) return nodes;
  for(const n of doc.querySelectorAll('[data-i18n],[data-i18n-html],[data-i18n-attr],[data-edit-key]')) {
    const values=[n.dataset.i18n,n.dataset.i18nHtml,n.dataset.editKey,...(n.dataset.i18nAttr||'').split(';').map(k=>k.split(':')[1]?.trim())];
    for(const k of values) if (k && (dict[k] || doc.defaultView.I18N[locale][k]) && !nodes.has(k)) nodes.set(k,n);
  }
  const prefix={index:/^(cb\.|panel\.|u\.(lab|why|ig|night)|home\.)/,book:/^(bp|wz|u\.f|opt|bk|u\.who)\./,
    doctors:/^(dp|filter|doc)\./,services:/^(sf|svc)\./,about:/^ab\./,'mobile-clinics':/^mp\./,contact:/^ct\./}[pageId];
  for(const k of Object.keys(dict)) if(prefix?.test(k) && !nodes.has(k)) nodes.set(k,null);
  for(const k of ['title.'+(pageId==='index'?'home':pageId==='mobile-clinics'?'mobile':pageId),'meta.desc'])
    if(dict[k]&&!nodes.has(k))nodes.set(k,null);
  return nodes;
}
function specialized(key) {
  if (['ct.hours.d','footer.hours','util.hours','nav.phoneHours'].includes(key)) return ['hours'];
  if(locale!=='en') return;
  if (['cb.h1','cb.sub'].includes(key))return ['welcome'];
  if (['ct.addr.d','ct.addr.n','footer.addr1','footer.addr2','util.address'].includes(key))return ['contact'];
  if (/^faq\.[qa]\d+$/.test(key)) return ['faq',[1,7,2,4,3,5,8,6].indexOf(Number(key.slice(5)))];
  const service=work.services.findIndex(s=>key==='svc.'+s.id||key==='svc.'+s.id+'.d');
  if(service!==-1)return ['services',service];
  const doctor=bridge?.people().findIndex(id=>key==='doc.'+id+'.n'||key==='doc.'+id+'.r');
  if(doctor>=0)return ['team',doctor];
}
function visibleText(key) {
  return plain(doc?.defaultView?.I18N?.[locale]?.[key]||bridge?.original[locale]?.[key]||'');
}
function fieldGroup(k) {
  if (/^(nav|footer|util|u\.brand)\./.test(k)) return 'Shared navigation and footer';
  if (/^(cta|opt|wz|u\.f|cb|bk)\./.test(k)) return 'Buttons and booking';
  if (/^(title|meta)\./.test(k))return 'Page title and search';
  if (/^(svc|sf|panel)\./.test(k))return 'Services';
  if (/^doc\./.test(k))return 'Doctor profiles';
  return 'Page text';
}
function editCopy() {
  if (!bridge) return content.append(el('p','muted','Loading page text…'));
  if (focusedKey) {
    const key=focusedKey, path=langKey(key);
    const base=plain(bridge.original[locale][key]||visibleText(key));
    const text=draft[path]??base;
    const input=el('textarea');
    input.rows=text.length>130?7:4;
    input.maxLength=1200;
    input.value=text;
    input.setAttribute('aria-label','Page text');
    input.oninput=()=>{
      if (input.value===base) delete draft[path]; else draft[path]=input.value;
      schedule();
    };
    const label=el('p','meta',languages[locale]+' · '+fieldGroup(key));
    content.append(label,input);
    if (base.includes('{')) content.append(el('p','minor','Keep '+(base.match(/\{\w+\}/g)||[]).join(', ')+' for the values supplied by the site.'));
    content.append(el('p','minor','Repeated uses of this label update together in '+languages[locale]+'.'));
    if (saved.copy[path]!==undefined) content.append(button('Restore original wording',()=>{
      delete draft[path];changedList();
    },'wide'));
    return;
  }
  const search=el('input','searchBox');
  search.type='search';search.placeholder='Search wording across all pages';search.value=pageQuery;
  search.setAttribute('aria-label','Find website text');
  const list=el('div','compactList');
  content.append(search,list);
  function populate() {
    list.replaceChildren();
    const q=pageQuery.toLowerCase().trim(), fields=textFields();
    const keys=q?[...new Set([...fields.keys(),...Object.keys(bridge.original[locale])])]:[...fields.keys()];
    const matching=keys.filter(k=>!specialized(k) && visibleText(k) &&
      (!q || (visibleText(k)+' '+k).toLowerCase().includes(q)));
    list.append(el('p','minor',matching.length+' labels · '+languages[locale]));
    const groups=new Map();
    for(const k of matching) {
      const title=fieldGroup(k);
      if(!groups.has(title))groups.set(title,[]);
      groups.get(title).push(k);
    }
    for(const [title,group] of groups) {
      list.append(el('p','kicker groupTitle',title.toUpperCase()));
      for(const key of group) {
        const b=button(short(visibleText(key),90),()=>choose('copy',key,fields.get(key)),'wide textRow');
        if(draft[langKey(key)]!==undefined)b.classList.add('current');
        list.append(b);
      }
    }
  }
  search.oninput=()=>{pageQuery=search.value;populate();};
  populate();
}
function photoPreview(name) {
  const img=el('img');img.alt='Selected photo';img.src=imgSrc(name);return img;
}
// Pick a particular position on the page, even when the same file or URL appears twice.
let slot=null, uploads=[];
const selectors={pictures:'img[data-cms-image]', destinations:'a[data-cms-link]'};
const slotKey=n=>n.dataset.cmsImage||n.dataset.cmsLink;
const slotNode=(key=slot)=>key && doc?.querySelector('[data-cms-image="'+CSS.escape(key)+'"],[data-cms-link="'+CSS.escape(key)+'"]');
const photoName=name=>/^[a-f0-9]{64}\./.test(name)?'Upload · '+name.slice(0,6):readable(name);
const fileName=n=>n.getAttribute('src').split('/').pop();
const isMedia=id=>id==='pictures'||id==='destinations';
function showMode(id) {
  if (!saved || busy || !bridge) return;
  choose(id);
}
$('sectionsMode').onclick=()=>showMode(null);
$('photosMode').onclick=()=>showMode('pictures');
$('linksMode').onclick=()=>showMode('destinations');
function updateModes() {
  const id=['pictures','photos'].includes(active)?'photosMode':
    ['destinations','links'].includes(active)?'linksMode':'sectionsMode';
  for(const b of $('modes').children)b.setAttribute('aria-pressed',String(b.id===id));
}
function region(n) {
  if(n.closest('.action-bar'))return 'Phone action bar';
  if(n.closest('#mobile-menu,.mobile-menu'))return 'Mobile menu';
  if(n.closest('.util'))return 'Contact bar';
  if(n.closest('#site-header,header'))return 'Header';
  if(n.closest('#site-footer,footer'))return 'Footer';
  if(n.closest('.s-hero-photo'))return 'Hero photo';
  if(n.closest('.u-ig-grid'))return 'Instagram gallery';
  if(n.closest('.night-photo'))return 'Night clinic';
  const part=n.closest('[data-person-id],[data-service-id],.u-col,section,article');
  const h=part?.querySelector('h3,h2,h1');
  return short(plain(h?.textContent)||pageNames[pageId],42);
}
function linkTitle(node) {
  const info=bridge.describe(node);
  return short(plain((draft?.[slotKey(node)]?.labels?.[locale]??info?.label) ||
    node.getAttribute('aria-label')||node.querySelector('img')?.alt||node.textContent||'Image link'),58);
}
function mediaTitle(node) {
  if(node.matches('a'))return linkTitle(node);
  const name=fileName(node);
  return node.closest('.s-hero-photo')?'Hero photo':photoName(name);
}
function mediaScope(node) {
  return region(node)+(slotKey(node).startsWith('shared:')?' · Shared across pages':' · '+pageNames[pageId]);
}
function mediaList() {
  const pictures=active==='pictures';
  const nodes=[...doc.querySelectorAll(selectors[active])];
  const groups=new Map();
  for(const node of nodes) {
    const group=slotKey(node).startsWith('shared:')?region(node):pageNames[pageId];
    if(!groups.has(group))groups.set(group,[]);
    groups.get(group).push(node);
  }
  const input=el('input','searchBox');
  input.type='search';
  input.placeholder=pictures?'Find a photo or section':'Find a button, label or URL';
  input.setAttribute('aria-label',input.placeholder);
  input.value=pageQuery;
  const list=el('div','mediaList');
  const shared=button(pictures?'Replace a photo everywhere':'Shared social and map links',
    ()=>choose(pictures?'photos':'links'),'link tight');
  content.append(el('p','muted',pictures?'Choose a photo here or click it in the preview.':'Choose a link here or click a button in the preview.'),input,shared,list);
  if(!pictures)content.insertBefore(button('Phone and WhatsApp settings',()=>choose('contact'),'link tight'),list);
  function showResults() {
    list.replaceChildren();
    const needle=pageQuery.trim().toLowerCase();
    // Put the page's actual content before shared navigation and footer items.
    for (const group of new Set([pageNames[pageId],...groups.keys()])) {
      const rows=(groups.get(group)||[]).filter(node=>
        [mediaTitle(node),region(node),node.alt,node.getAttribute('href'),node.textContent,group].join(' ').toLowerCase().includes(needle));
      if(!rows.length)continue;
      list.append(el('p','kicker groupTitle',group.toUpperCase()+' · '+rows.length));
      const wrap=el('div',pictures?'album slotAlbum':'linkList');
      rows.forEach((node,index)=>{
        const key=slotKey(node);
        const chooseNode=()=>choose(active,key,node);
        const name=mediaTitle(node);
        const desc=group===pageNames[pageId]?region(node):group;
        let b;
        if(pictures) {
          b=button('',chooseNode);
          const img=photoPreview(fileName(node));img.alt='';
          b.append(img,el('span','thumbTitle',name),el('span','caption',desc===name?'Photo '+(index+1):desc));
        } else {
          const url=draft[key]?.href??bridge.describe(node).href;
          const symbol=node.querySelector('img')?'picture':'link';
          b=item(name,short(url,52),tile(symbol),chooseNode);
          b.title=desc+' · '+url;
          if(desc!==group)b.querySelector('.words').prepend(el('span','caption',desc));
        }
        if(draft[key])b.classList.add('hasEdit');
        wrap.append(b);
      });
      list.append(wrap);
    }
    if(!list.children.length)list.append(el('p','minor','No matches on this page.'));
  }
  input.oninput=()=>{pageQuery=input.value;showResults();};
  showResults();
}
function slotField(box,name,value,limit,change,multiline=false) {
  const wrap=el('div','field');
  const input=el(multiline?'textarea':'input');
  if(multiline)input.rows=2;
  input.value=value;
  input.maxLength=limit;
  input.setAttribute('aria-label',name);
  input.oninput=()=>{change(input.value);schedule();};
  wrap.append(el('span','',name),input);
  box.append(wrap);
  return input;
}
// Store just the fields this particular placement overrides. Everything else
// continues to follow shared contacts, global photo choices and translations.
function setSlot(key,prop,value,baseline,translated=false) {
  const row=draft[key]||{};
  const target=translated?(row[prop]||{}):row;
  const field=translated?locale:prop;
  if(value===baseline)delete target[field];else target[field]=value;
  if(translated) {
    if(Object.keys(target).length)row[prop]=target;else delete row[prop];
  }
  if(Object.keys(row).length)draft[key]=row;else delete draft[key];
}
function mediaEditor() {
  if(!bridge)return content.append(el('p','minor','Loading this page…'));
  if(!slot)return mediaList();
  const key=slot,node=slotNode(key),base=node && bridge.describe(node);
  const pictures=active==='pictures';
  if(!base) {
    content.append(el('p','minor','This item is currently hidden. Open it in the preview or choose another item.'));
  } else {
    content.append(el('p','meta',mediaScope(node)));
    if(pictures)pictureFields(node,key,base,draft[key]||{});
    else linkFields(node,key,base,draft[key]||{});
  }
  if(saved[active][key])content.append(button(pictures?'Restore photo defaults':'Restore original link',()=>{
    delete draft[key];changedList();
  },'wide'));
}
function editPhotos() {
  if (photoKey) {
    const key=photoKey;
    const box=el('div','asset');
    box.append(
      el('h3','',readable(key)),photoPreview(draft[key]||key),
      el('p','muted','Replaces this file wherever it is used, except photos you customized individually. JPG, PNG or WebP up to 4 MiB.'),
      uploadControl('Upload replacement',name=>draft[key]=name));
    if (draft[key]) box.append(button('Restore original photo',()=>{delete draft[key];changedList();},'link'));
    galleryPicker(box,draft[key]||key,name=>{if(name===key)delete draft[key];else draft[key]=name;});
    content.append(box);return;
  } else {
    content.append(button(allPhotos?'Show this page only':'Browse all clinic images',()=>{allPhotos=!allPhotos;drawForm();},'link tight'));
  }
  const onScreen=new Set([...doc?.querySelectorAll('img[data-clinic-photo]')||[]].map(i=>i.dataset.clinicPhoto));
  const group=el('div','album');
  for(const file of (photoKey?[...uploads,...assets]:assets)) {
    if(file===photoKey || (!photoKey && !allPhotos && !onScreen.has(file)))continue;
    const b=button(photoName(file),()=>{
      if(photoKey){draft[photoKey]=file;changedList();}
      else choose('photos',file);
    });
    b.prepend(photoPreview(photoKey?file:draft[file]||file));
    group.append(b);
  }
  content.append(group);
}
function editServices() {
  const row=draft[selection];
  if (row) {
    field(content,row,'name','Service name');
    field(content,row,'description','Service description','',4);
    content.append(el('p','kicker','CATEGORY'));
    const choices=el('div','choices');
    for(const [id,title] of Object.entries(categories)) {
      const b=button(title,()=>{row.group=id;changedList();});b.setAttribute('aria-pressed',String(row.group===id));choices.append(b);
    }
    content.append(choices);
    const servicePhoto=doc?.querySelector('[data-service-id="'+CSS.escape(row.id)+'"] .svc-media img[data-cms-image]');
    if (servicePhoto && !row.image) {
      const key=slotKey(servicePhoto);
      content.append(button('Edit service photo',()=>choose('pictures',key),'wide'));
    } else {
      const box=el('div','asset');
      box.append(el('h3','','Service photo'));
      if(row.image)box.append(photoPreview(row.image));
      box.append(uploadControl('Upload service photo',name=>row.image=name));
      galleryPicker(box,row.image,name=>row.image=name);
      if(row.image)box.append(button('Restore default service image',()=>{delete row.image;changedList();},'link'));
      content.append(box);
    }
    content.append(button('Remove service',()=>{
      if(draft.length===1)return notice('Keep at least one service.','error');
      draft.splice(selection,1);selection=null;changedList();
    },'danger wide'));
    return;
  }
  content.append(button('+ Add service',()=>{
    selection=draft.length;
    draft.push({id:'extra'+crypto.randomUUID().replaceAll('-','').slice(0,12),name:'',description:'',group:'g1'});
    changedList();content.querySelector('input').focus();
  },'wide'));
  draft.forEach((s,i)=>content.append(item(s.name||'New service',categories[s.group],tile('layers'),()=>choose('services',i))));
}
function field(container, record, key, label, placeholder='', rows=0) {
  const wrap = el('div','field'), input = el(rows ? 'textarea' : 'input');
  input.value = record[key];
  input.setAttribute('aria-label',label);
  input.placeholder = placeholder;
  if (rows) input.rows = rows;
  input.oninput = () => {
    record[key] = input.value;
    schedule();
  };
  wrap.append(el('span','',label),input);
  container.append(wrap);
  return input;
}
function editHours() {
  const tabs = el('div','days');
  content.append(tabs);
  days.forEach((day,i) => {
    const b = button(day.slice(0,3),()=>{ selection=i; drawForm(); focusSite(); });
    b.setAttribute('aria-pressed',String(i===selection));
    b.setAttribute('aria-label',day);
    tabs.append(b);
  });
  const day = days[selection], row = draft.find(r=>r.day===day);
  content.append(el('h3','',day + (row ? '' : ' · Closed')));
  if (row) {
    const times = el('div','group');
    field(times,row,'opens','Opens','09:00');
    field(times,row,'closes','Closes','17:00');
    content.append(times);
    field(content,row,'lunch','Break · optional','12:00-13:00');
    content.append(button('Close ' + day,()=>{
      draft.splice(draft.indexOf(row),1);
      changedList();
    },'danger wide'));
  } else {
    content.append(button('+ Add hours for ' + day,()=>{
      draft.push({day,opens:'09:00',closes:'17:00',lunch:''});
      draft.sort((a,b)=>days.indexOf(a.day)-days.indexOf(b.day));
      changedList();
    },'wide'));
  }
  const list = el('div','list');
  days.forEach((name,i)=>{
    const r = draft.find(x=>x.day===name), line = el('div','group split row');
    line.append(button(name,()=>{selection=i;drawForm();},'link'),
      el('span','muted',r ? r.opens+'–'+r.closes : 'Closed'));
    list.append(line);
  });
  content.append(list);
}
function editList() {
  const team = active === 'team';
  const noun = team ? 'team member' : 'question';
  if (selection != null && draft[selection]) {
    const r = draft[selection];
    if (team) {
      field(content,r,'name','Full name','Dr. Timur');
      field(content,r,'role','Role','Dentist');
      portrait(r);
    } else {
      field(content,r,'question','Question','What should I bring?',2);
      field(content,r,'answer','Answer','Write a short, clear answer.',4);
    }
    content.append(button('Remove ' + noun,()=>{
      if (draft.length===1) return notice('Keep at least one entry.','error');
      draft.splice(selection,1);
      selection=null;
      changedList();
    },'danger wide'));
    return;
  }
  content.append(button('+ Add ' + noun,()=>{
    selection = draft.length;
    draft.push(team ? {name:'',role:'',photo:'',uid:'person'+crypto.randomUUID().replaceAll('-','').slice(0,12)} : {question:'',answer:''});
    changedList();
    content.querySelector('input, textarea').focus();
  },'wide'));
  draft.forEach((r,i)=>{
    let face;
    if (team && (r.portrait||r.photo)) {
      face=el('img','portrait');
      face.alt='';
      face.src=imgSrc(r.portrait||work.photos[r.photo]||r.photo);
    } else face=el('span','portrait',team ? initials(r.name||'?') : i+1);
    content.append(item((team?r.name:r.question)||'New entry',team?r.role:'Edit answer',face,
      ()=>{selection=i;drawForm();drawSite();focusSite();}));
  });
}
function line(row) {
  if (row == null) return 'Removed';
  if (typeof row === 'string') return row || 'Empty';
  if (row.day) return row.day+' '+row.opens+'–'+row.closes+(row.lunch?' · break '+row.lunch:'');
  if (row.description) return row.name+' · '+categories[row.group]+' · '+row.description+(row.image?' · '+photoName(row.image):'');
  if (row.name) return row.name+' · '+row.role+(row.portrait?' · new portrait':row.photo?' · portrait':' · initials');
  return row.question+' '+row.answer;
}
function drawForm() {
  updateModes();
  content.replaceChildren();
  $('pageContext').textContent=pageNames[pageId]+' · '+languages[locale];
  setAskExpanded(!active);
  if (!active) home();
  else {
    const detail=isMedia(active)&&slot;
    const sublist=active==='copy'&&focusedKey||active==='photos'&&photoKey||
      ['team','faq','services'].includes(active)&&selection!=null;
    const back=button(detail?(active==='pictures'?'All photos':'All links'):sublist?sections[active][0]:'All content',
      ()=>choose(detail||sublist?active:null),'link back');
    back.prepend(icon('back','#205bda',15));
    const title=detail?(active==='pictures'?'Edit photo':'Edit link'):
      sublist?({team:'Team member',faq:'Question & answer',services:'Service details',photos:'Shared photo',copy:'Edit text'})[active]:sections[active][0];
    if(!isMedia(active)||detail)content.append(back);
    content.append(el('h2','title',title));
    if(active==='copy')editCopy();
    if(isMedia(active))mediaEditor();
    if(active==='photos')editPhotos();
    if(active==='services')editServices();
    if(active==='links'){
      field(content,draft,'instagram','Instagram profile');
      field(content,draft,'map','2GIS or Google Maps');
      field(content,draft,'doctor','O-Doctor listing');
      content.append(button('Phone and WhatsApp settings',()=>choose('contact'),'link tight'));
    }
    if(active==='hours')editHours();
    if(active==='team'||active==='faq')editList();
    if(active==='welcome'){
      field(content,draft,'headline','Headline','',3);
      field(content,draft,'intro','Description','',4);
      const hero=bridge&&doc.querySelector('.s-hero-photo img[data-cms-image]');
      if(hero)content.append(button('Change hero photo',()=>choose('pictures',slotKey(hero),hero),'wide'));
    }
    if(active==='contact'){
      field(content,draft,'address','Clinic address','',3);
      field(content,draft,'directions','Directions','',2);
      field(content,draft,'phone','Phone and WhatsApp','+996 770 23 18 13');
    }
    if(['welcome','team','faq','services','contact'].includes(active))
      content.append(el('p','minor scopeNote','English content · Switch languages to edit translated text.'));
  }
  controls();
  $('normal').scrollTop=0;
  $('scroll').scrollTop=0;
}
function targetFor(node) {
  if (!node || !bridge) return;
  const photo=node.closest(selectors.pictures);
  const link=node.closest(selectors.destinations);
  if(link && active==='destinations')return ['destinations',slotKey(link)];
  if(photo) return ['pictures',slotKey(photo)];
  if(active==='pictures' && !node.closest('button,input,textarea,form,.cb-card')){
    const behind=node.closest('.s-hero,.night-photo,.u-col,.u-ig-grid,.u-night,.svc-media,.u-doc-photo')?.querySelector(selectors.pictures);
    if(behind&&(!link||link.contains(behind)))return ['pictures',slotKey(behind)];
  }
  if(link && !node.closest('a h2,a h3,a p,a .u-col-body [data-i18n]'))return ['destinations',slotKey(link)];
  const service=node.closest('[data-service-id]');
  if(service && node.closest('h3,.svc-tile-body > p:not(.svc-who)')) {
    const key='svc.'+service.dataset.serviceId+(node.closest('h3')?'':'.d');
    if(locale!=='en')return ['copy',key];
    const i=(active==='services'?draft:work.services).findIndex(s=>s.id===service.dataset.serviceId);
    if(i>=0)return ['services',i];
  }
  const profile=node.closest('[data-person-id]');
  if (profile && locale!=='en' && node.closest('h3,.doc-role')) {
    const key='doc.'+profile.dataset.personId+(node.closest('h3')?'.n':'.r');
    if(bridge.original[locale][key])return ['copy',key];
  }
  const e=node.closest('[data-i18n],[data-i18n-html],[data-edit-key],img[data-clinic-photo],[data-faq-index],[data-person-id],[data-service-id],[data-clinic-href]');
  if(!e) return link?['destinations',slotKey(link)]:null;
  const key=e.dataset.i18n||e.dataset.i18nHtml||e.dataset.editKey;
  if(key) return specialized(key)||['copy',key];
  if (e.tagName==='IMG' && assets.includes(e.dataset.clinicPhoto))return ['photos',e.dataset.clinicPhoto];
  const person=e.closest('[data-person-id]');
  if(person) return ['team',bridge.people().indexOf(person.dataset.personId)];
  if(e.hasAttribute('data-faq-index'))return ['faq',Number(e.dataset.faqIndex)];
  if(e.dataset.serviceId)return ['services', (active==='services'?draft:work.services).findIndex(s=>s.id===e.dataset.serviceId)];
  if(e.dataset.clinicHref)return [/^(tel:|https:\/\/wa.me\/)/.test(e.dataset.clinicHref)?'contact':'links'];
}
function mapDynamicText() {
  if (!bridge) return;
  const labels=new Map();
  for(const [k,str] of Object.entries(doc.defaultView.I18N[locale])) {
    if(typeof str!=='string' || str.includes('{'))continue;
    const words=plain(str);
    if(words && !labels.has(words))labels.set(words,k);
  }
  for(const node of doc.querySelectorAll('h1,h2,h3,h4,p,label,small,span,b,strong,button,a,input,textarea,legend,option')) {
    const card=node.closest('[data-service-id]');
    if (card && node.matches('h3,.svc-tile-body > p:not(.svc-who)')) {
      node.dataset.editKey='svc.'+card.dataset.serviceId+(node.matches('h3')?'':'.d');
      continue;
    }
    if (node.matches('.cb-chip[data-cb-pick]')) {
      const key='cb.c.'+node.dataset.cbPick;
      if (bridge.original[locale][key]){node.dataset.editKey=key;continue;}
    }
    if (node.closest('[data-i18n],[data-i18n-html],[data-faq-index],.leaflet-container,.lang-switch,[data-person-id] h3,.doc-role'))continue;
    if(node.children.length && !node.matches('label,button'))continue;
    const raw=node.matches('input,textarea') ? node.placeholder : [...node.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('');
    const key=labels.get(plain(raw));
    if(key && !key.startsWith('doc.') && !node.hasAttribute('data-edit-key'))node.dataset.editKey=key;
  }
}
function selectedTarget() {
  if (!active||!bridge)return null;
  const q=s=>doc.querySelector(s);
  const pick=nodes=>[...nodes].find(n=>n.getClientRects().length);
  if(isMedia(active))return slotNode();
  if(active==='copy' && focusedKey) {
    if(preferredNode?.isConnected) return preferredNode;
    const k=CSS.escape(focusedKey);
    return pick(doc.querySelectorAll('[data-i18n="'+k+'"],[data-i18n-html="'+k+'"],[data-edit-key="'+k+'"]'));
  }
  if(active==='photos' && photoKey)return pick(doc.querySelectorAll('[data-clinic-photo="'+CSS.escape(photoKey)+'"]'));
  if(active==='services')return (selection!=null && draft?.[selection] && q('[data-service-id="'+CSS.escape(draft[selection].id)+'"]'))||q('[data-services]');
  if(active==='team') {
    const id=bridge.people()[selection];
    return (id&&q('[data-person-id="'+id+'"]'))||q('[data-strip-track],[data-doctors-page]');
  }
  if(active==='faq')return (selection!=null && q('[data-faq-index="'+selection+'"]'))||q('#faq .faq');
  if(active==='hours')return q('[data-i18n="ct.hours.d"]')?.parentElement;
  if(active==='contact') {
    const phone=document.activeElement?.getAttribute('aria-label')==='Phone and WhatsApp' || draft.phone!==saved.contact.phone;
    return phone?q('.u-phone,.contact-item a[href^="tel:"]'):q('[data-i18n="ct.addr.d"]')?.parentElement;
  }
  if(active==='welcome')return q(frame.clientHeight<480?'#hero-title':'.s-hero-copy');
  if(active==='links')return preferredNode?.isConnected?preferredNode:q('.socials');
}
function decorate() {
  if(!bridge)return;
  doc.documentElement.classList.toggle('editing-clinic',open&&!comparing);
  doc.documentElement.classList.toggle('selecting-photos',open && active==='pictures');
  doc.documentElement.classList.toggle('selecting-links',open && active==='destinations');
  if(!open||comparing)doc.querySelectorAll('[title^="Edit · "]').forEach(n=>n.removeAttribute('title'));
  doc.documentElement.classList.toggle('short-preview',frame.clientHeight<480);
  doc.querySelectorAll('.clinic-current').forEach(n=>n.classList.remove('clinic-current'));
  if(open&&!comparing)selectedTarget()?.classList.add('clinic-current');
}
function focusSite() {
  const target=selectedTarget();
  if(!target||!open||!target.getClientRects().length)return;
  if (target.tagName==='DETAILS')target.open=true;
  const strip=target.closest('[data-strip-track]');
  if(strip && strip!==target) {
    const bounds=strip.getBoundingClientRect(), card=target.getBoundingClientRect();
    if(card.left<bounds.left || card.right>bounds.right)
      strip.scrollBy({left:card.left-bounds.left,behavior:'instant'});
  }
  const rect=target.getBoundingClientRect();
  const visible=rect.bottom>85&&rect.top<frame.clientHeight-25&&rect.left>=0&&rect.right<=frame.clientWidth+1;
  if (!visible)target.scrollIntoView({behavior:'instant',block:rect.height>frame.clientHeight?'start':'center',inline:'center'});
}
function drawSite() {
  if(!saved || !bridge)return;
  if(inlineEdit)return;
  const data=currentView();
  const stamp=JSON.stringify(data);
  if(stamp!==previewLast||doc.documentElement.lang!==locale) {
    previewLast=stamp;
    bridge.refresh(data,locale);
  }
  decorate();
}
function bindPreview() {
  const next=frame.contentDocument;
  if (!next?.body || !next.defaultView?.clinicEditor || !saved) return;
  if (next===doc && bridge) return;
  const requested=waitingForPage;
  waitingForPage=false;
  const hadPage=!!doc;
  doc=next;
  bridge=doc.defaultView.clinicEditor;
  pageId=doc.location.pathname.split('/').pop().replace('.html','')||'index';
  if (!Object.hasOwn(pageNames,pageId))return;
  if(!requested && hadPage)clearSelection();
  doc.addEventListener('keydown',keyboard);
  doc.addEventListener('dblclick',startTyping,true);
  preferredNode=null;
  // Reuse only the blue selection rules from the single panel stylesheet.
  const marks=new doc.defaultView.CSSStyleSheet();
  const rules=[...document.styleSheets[0].cssRules];
  marks.replaceSync(rules.filter(r=>r.selectorText?.includes('.editing-clinic')).map(r=>r.cssText).join('\n'));
  doc.adoptedStyleSheets=[...doc.adoptedStyleSheets,marks];
  doc.defaultView.addEventListener('resize',decorate);
  doc.addEventListener('mouseover',e=>{
    if(!open || !bridge || !saved)return;
    const target=e.target.closest('[data-cms-link],[data-cms-image],.s-hero,[data-i18n],[data-i18n-html],[data-edit-key],[data-person-id],[data-service-id],[data-clinic-photo],[data-faq-index]');
    if(!target)return;
    const hit=targetFor(e.target);
    if(!hit)return;
    const hint='Edit · '+sections[hit[0]][0];
    if(!target.title || target.title.startsWith('Edit · '))target.title=hint;
  });
  let pending=false;
  const refreshHints=()=>{
    if(pending)return;
    pending=true;
    requestAnimationFrame(()=>{pending=false;if(bridge && next===doc && next===frame.contentDocument)mapDynamicText();});
  };
  const observer=new next.defaultView.MutationObserver(refreshHints);
  observer.observe(next.body,{subtree:true,childList:true});
  next.defaultView.addEventListener('pagehide',()=>{
    observer.disconnect();
    if(doc===next)bridge=null;
  },{once:true});
  doc.addEventListener('clinic-render',e=>{
    if(next!==doc)return;
    if(e.detail!==locale) {
      locale=e.detail;switcher();
      clearSelection();drawForm();
    }
    refreshHints();
  });
  doc.addEventListener('auxclick',e=>{
    if (open && e.target.closest(selectors.destinations)) e.preventDefault();
  },true);
  doc.addEventListener('click',e=>{
    if(next!==doc || !bridge)return;
    if(!open)return;
    if(inlineEdit?.node.contains(e.target))return;
    const lang=e.target.closest('[data-lang]');
    if(lang){e.preventDefault();e.stopImmediatePropagation();changeLanguage(lang.dataset.lang);return;}
    if(overlay||menu)showNormal();
    let hit=targetFor(e.target);
    // The full-bleed hero sits below a transparent grid, so its empty areas
    // cannot receive pointer events on the image element itself.
    if(!hit && e.target.closest('.s-hero') && !e.target.closest('button,input,textarea,a,form')) {
      const hero=doc.querySelector('.s-hero-photo img[data-cms-image]');
      if(hero)hit=['pictures',slotKey(hero)];
    }
    if(!hit)return;
    if(inlineEdit)finishTyping();
    e.preventDefault();e.stopImmediatePropagation();
    const node=e.target.closest('[data-i18n],[data-i18n-html],[data-edit-key],[data-clinic-photo],[data-clinic-href]');
    if(hit[0]==='copy' && hit[1]===undefined)return;
    choose(hit[0],hit[1],node);
    if(e.detail===2)startTyping(e);
  },true);
  previewLast='';
  if(doc.documentElement.lang!==locale)previewLast='';
  switcher();drawSite();mapDynamicText();drawForm();decorate();
  if(active)focusSite();
  else if(open&&frame.clientHeight<480) doc.querySelector('#hero-title')?.scrollIntoView({block:'center',behavior:'instant'});
}
frame.addEventListener('load',bindPreview);
studioSetup();toggle(true);switcher();
$('ask').disabled=true;
request('state').then(state=>{
  saved=state.data;original=state.initial;revision=state.revision;assets=state.images;uploads=state.uploads||[];
  $('mode').textContent=state.offline?'Offline':'Gemini';
  $('mode').title=state.offline?'Built-in example commands. No external calls.':'Antigravity SDK · Proposals only';
  $('prompt').placeholder=state.offline?'Try an example command':'Set Saturday 10:00 to 14:00';
  notice(idleHint);initWorkspace();
  drawForm();bindPreview();
}).catch(error=>notice(error.message+' Reload to reconnect.','error'));
