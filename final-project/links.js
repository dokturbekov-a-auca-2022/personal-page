'use strict';

// A page shortcut only changes the selected path. Editing a section on an
// existing link preserves its query, including a booking's doctor or service.
function clinicLinkParts(value) {
  const match=/^((?:\.\/|\/site\/)?([a-z-]+)\.html|\/site\/)?(\?[^#]*)?(?:#(.*))?$/.exec(value);
  if(!value || !match) return null;
  const page=match[2] || (match[1]? 'index':pageId);
  if(!Object.hasOwn(pageNames,page)) return null;
  return {page,root:(match[1]||'')+(match[3]||''),fragment:match[4]||''};
}
function clinicLinkType(value) {
  if(clinicLinkParts(value))return 'page';
  if(/^tel:/i.test(value))return 'phone';
  if(/^mailto:/i.test(value))return 'email';
  return 'web';
}
function clinicLinkValue(raw,kind) {
  const value=raw.trim();
  // A pasted complete address always wins over the currently selected tool.
  if(!value || clinicLinkParts(value))return value;
  if(/^[^/?#\s:@]+\.[^/?#\s:@]+(?::\d+)?(?:[/?#]|$)/.test(value))return 'https://'+value;
  if(/^[a-z][a-z0-9+.-]*:/i.test(value))return value;
  if(/^\+?[\d() -]+$/.test(value))return 'tel:'+value;
  if(/^[^\s@/:]+@[^\s@/:]+$/.test(value))return 'mailto:'+value;
  if(kind==='phone')return 'tel:'+value;
  if(kind==='email')return 'mailto:'+value;
  return value;
}

function linkFields(node,key,base,row) {
  const box=el('div','linkDetail');
  const current=()=>draft[key]?.href??base.href;
  const site=workingData();
  const sectionsByPage={
    index:{services:'Services',book:'Booking',doctors:'Doctors',tests:'Lab',faq:'FAQ',instagram:'Instagram',visit:'Visit us'},
    services:{...Object.fromEntries(Object.entries(categories).filter(([id])=>site.services.some(s=>s.group===id))),
      'how-t':'How tests work','cta-t':'Get in touch'},
    about:{'ab.mission':'Mission','bring-t':'Our work',companies:'Companies'},
    book:{book:'Booking form','next-t':'Next steps'},
    'mobile-clinics':{'story-t':'Our story'},
    contact:{faq:'FAQ','cta-t':'Get in touch'},
    doctors:{'doc-q':'Find a doctor'}
  };
  const kinds={
    page:['Page','index.html#faq','Choose a page or enter a section such as #faq.'],
    web:['Web','www.example.com','Paste a web address. We add https:// if needed.'],
    phone:['Phone','+996 555 000 000','Enter the number with its country code.'],
    email:['Email','hello@example.com','Enter an email address to open a new message.']
  };
  let kind=clinicLinkType(current());
  if(base.label!=null) {
    slotField(box,'Link label · '+languages[locale],row.labels?.[locale]??base.label,300,
      value=>setSlot(key,'labels',value,base.label,true));
  }
  function group(label,cls='linkSwitch') {
    const wrap=el('div',cls);
    wrap.setAttribute('role','group');
    wrap.setAttribute('aria-label',label);
    return wrap;
  }
  const header=el('div','linkHeading');
  const reset=button('Use default',()=>commit(base.href),'link');
  reset.title='Restore '+base.href;
  header.append(el('h3','','Destination'),reset);
  const tools=group('Destination type');
  const field=el('input','linkAddress');
  field.setAttribute('aria-label','Destination');
  field.maxLength=2048;
  field.spellcheck=false;
  field.autocomplete='off';
  field.value=current();
  const hint=el('p','minor linkHint');
  const pages=group('Website pages','choices');
  const anchors=group('Page sections','choices');
  const jump=el('div','linkJump');
  jump.append(el('p','kicker','JUMP TO SECTION'),anchors);
  box.append(header,tools,field,hint,pages,jump);
  function pressed(b,selected) {b.setAttribute('aria-pressed',String(selected));}
  function commit(value) {
    kind=clinicLinkType(value);
    field.value=value;
    update(value);
  }
  function update(value) {
    setSlot(key,'href',value,base.href);
    refresh();
    schedule();
  }
  for(const [id,[title]] of Object.entries(kinds)) {
    const b=button(title,()=>{
      kind=id;
      // Choosing a tool alone must never replace a working destination.
      field.value=kind===clinicLinkType(current())?current():'';
      refresh();
      if(kind!=='page'){field.focus();field.select();}
    });
    b.dataset.kind=id;
    tools.append(b);
  }
  for(const [id,label] of Object.entries(pageNames)) {
    const b=button(label,()=>{
      const parts=clinicLinkParts(current());
      commit(parts?.page===id ? current():id+'.html');
    });
    b.dataset.page=id;
    pages.append(b);
  }
  function refresh() {
    const value=current(),parts=clinicLinkParts(value);
    for(const b of tools.children)pressed(b,b.dataset.kind===kind);
    reset.hidden=value===base.href;
    field.placeholder=kinds[kind][1];
    field.inputMode={page:'text',web:'url',phone:'tel',email:'email'}[kind];
    const pending=!field.value && value;
    hint.textContent=pending?'Current link · '+short(value,66)
      :field.value.trim()!==value?'Goes to '+value:kinds[kind][2];
    pages.hidden=kind!=='page';
    for(const b of pages.children)pressed(b,b.dataset.page===parts?.page);
    jump.hidden=pages.hidden || !parts;
    if(jump.hidden)return;
    // Keep the focused button in place when changing sections by keyboard.
    if(anchors.dataset.page!==parts.page){
      anchors.dataset.page=parts.page;
      anchors.replaceChildren();
      for(const [fragment,label] of Object.entries({'':'Top of page',...sectionsByPage[parts.page]})){
        const b=button(label,()=>{
          const link=clinicLinkParts(current());
          if(link.fragment===fragment)return;
          const root=link.root || (fragment && !key.startsWith('shared:')?'':link.page+'.html');
          commit(root+(fragment?'#'+fragment:''));
        });
        b.dataset.section=fragment;
        anchors.append(b);
      }
    }
    for(const b of anchors.children)pressed(b,b.dataset.section===parts.fragment);
  }
  field.oninput=()=>{
    const value=clinicLinkValue(field.value,kind);
    if(value && (clinicLinkParts(value) || /^(https:|tel:|mailto:)/i.test(value)))kind=clinicLinkType(value);
    update(value);
  };
  refresh();
  const target=group('Open in');
  for(const [label,value] of [['Same tab',false],['New tab',true]]) {
    const b=button(label,()=>{
      setSlot(key,'blank',value,base.blank);
      for(const other of target.children)pressed(other,other===b);
      schedule();
    });
    pressed(b,(row.blank??base.blank)===value);
    target.append(b);
  }
  box.append(el('h3','linkHeading','Open in'),target);
  const shared=group('Shared clinic settings','linkShared');
  if(/^(?:tel:|https:\/\/wa\.me\/)/i.test(base.href))
    shared.append(button('Edit shared phone and WhatsApp',()=>choose('contact'),'link'));
  if(Object.values(site.links).some(url=>base.href.startsWith(url)))
    shared.append(button('Edit shared clinic links',()=>choose('links'),'link'));
  if(shared.children.length)box.append(shared);
  const photos=[...node.querySelectorAll(selectors.pictures)];
  if(photos.length) {
    const thumbs=group('Linked photos','choices miniPics');
    for(const photo of photos) {
      const b=button('',()=>choose('pictures',slotKey(photo),photo));
      b.setAttribute('aria-label','Edit '+photoName(fileName(photo)));
      const image=photoPreview(fileName(photo));image.alt='';
      b.append(image);thumbs.append(b);
    }
    box.append(el('h3','linkHeading','Edit linked photos'),thumbs);
  }
  content.append(box);
}
