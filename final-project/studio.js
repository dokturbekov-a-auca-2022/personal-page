'use strict';
// Working values belong to this tab. The frame only receives server-validated
// data, never the raw draft or unchecked values recovered from a browser.
let work, tracked, checked={}, overlay='', comparing=false, issue=null, restored=false;
let undoStack=[], redoStack=[], lastTyping=null, inlineEdit=null;
const recoveryKey='mercymed:workspace:v2';
const workingData=()=>work || saved;
const modified=()=>!work?[]:Object.keys(sections).filter(k=>!equal(work[k],saved[k]));
const dirty=()=>modified().length>0;
const pendingValues=()=>Object.fromEntries(modified().map(k=>[k,work[k]]));
const currentView=()=>comparing?saved:{...saved,...checked};
const idleHint='Click the page to edit. Double-click a heading to type in place.';
function keepDraft() {
  try {
    if(!dirty())sessionStorage.removeItem(recoveryKey);
    else sessionStorage.setItem(recoveryKey,JSON.stringify({revision,changes:pendingValues()}));
    return true;
  } catch {return false;}
}
function initWorkspace() {
  work=clone(saved);
  tracked=clone(saved);
  try {
    const backup=JSON.parse(sessionStorage.getItem(recoveryKey));
    if(backup && backup.revision===revision && backup.changes && Object.keys(backup.changes).every(k=>
       Object.hasOwn(sections,k)&&backup.changes[k] && typeof backup.changes[k]==='object'&&
       Array.isArray(backup.changes[k])===Array.isArray(saved[k]))) {
      Object.assign(work,backup.changes);
      restored=dirty();
      if(restored){
        recordHistory();
        schedule(true);
      }
    } else if(backup)sessionStorage.removeItem(recoveryKey);
  } catch { /* Private browsers can restrict tab storage. */ }
}
function recordHistory() {
  const fields=Object.keys(sections).filter(k=>!equal(tracked[k],work[k]));
  if(!fields.length)return;
  const input=inlineEdit?.node||document.activeElement;
  const typing=inlineEdit||input?.matches('textarea,input:not([type=file])');
  const previous=undoStack.at(-1);
  const now=Date.now();
  if(typing && previous && lastTyping?.node===input && now-lastTyping.time<1300 &&
     fields.length===1 && previous.section===fields[0]){
    previous.after=clone(work[fields[0]]);
    if(equal(previous.before,previous.after))undoStack.pop();
  } else {
    for(const section of fields) {
      undoStack.push({section,before:tracked[section],after:clone(work[section])});
    }
    if(undoStack.length>60)undoStack.splice(0,undoStack.length-60);
  }
  lastTyping=typing?{node:input,time:now}:null;
  redoStack=[];
  for(const section of fields)tracked[section]=clone(work[section]);
}
function replaceDraft(next) {
  work=clone(next);
  tracked=clone(next);
  draft=active?work[active]:null;
  if(Array.isArray(draft)&&active!=='hours'&&!draft[selection])selection=null;
  lastTyping=null;
}
function historyStep(back) {
  if(busy)return;
  finishTyping();
  const stack=back?undoStack:redoStack, step=stack.pop();
  if(!step)return;
  (back?redoStack:undoStack).push(step);
  comparing=false;
  replaceDraft({...work,[step.section]:back?step.before:step.after});
  schedule(true);
  if(overlay==='review')renderReview();
  else if(!overlay)drawForm();
  if(!dirty())notice((back?'Undid ':'Redid ')+sections[step.section][0]+'. No pending changes.');
}
function controls() {
  const count=modified().length;
  $('actions').hidden=!count||overlay==='discard';
  $('approve').disabled=busy||!proposal||comparing||overlay==='discard';
  $('review').disabled=busy;
  $('review').textContent=overlay==='review'?'Edit':'Review';
  $('cancel').disabled=busy;
  $('cancel').textContent=count>1?'Discard':'Cancel';
  $('ask').disabled=busy||!saved;
  $('prompt').disabled=busy||!saved;
  $('examples').disabled=busy||!saved;
  $('undo').disabled=busy||!undoStack.length;
  $('redo').disabled=busy||!redoStack.length;
  $('status').disabled=busy||!count;
  $('status').className=count?'changed':'';
  $('status').replaceChildren(icon(count?'dot':'check',count?'#f8c36c':'#77ddbb',16),
    el('span','',count?(count===1?'Unsaved':count+' sections edited'):!saved?'Connecting…':revision?'Saved · v'+revision:'Saved'));
  $('status').title=count?'Review unsaved changes':'All changes saved';
  $('notice').hidden=overlay==='discard';
  content.querySelectorAll('input,textarea,button').forEach(e=>{
    if(busy&&!e.disabled){e.dataset.locked='true';e.disabled=true;}
    else if(!busy&&e.dataset.locked){e.disabled=false;delete e.dataset.locked;}
  });
  if(!count && !overlay && !busy && !active) $('notice').classList.add('calm');
}
function schedule(skipHistory=false) {
  if(!skipHistory)recordHistory();
  keepDraft();
  proposal=null;issue=null;comparing=false;
  const current=++serial;
  clearTimeout(timer);
  controls();
  if(!dirty()){
    checked={};restored=false;
    notice('No pending changes.');
    drawSite();
    return;
  }
  notice('Checking changes…');
  timer=setTimeout(async()=>{
    try {
      const result=await request('preview',{changes:pendingValues()});
      if(current!==serial)return;
      proposal=result;checked=proposal.changes;
      drawSite();
      // New rows only exist after validation. Bring a newly rendered card
      // into view even when it is off the end of the staff carousel.
      if(['team','faq','services'].includes(active) && selection!=null && checked[active]){
        requestAnimationFrame(focusSite);
      }
      notice(restored?'Draft recovered. Review before saving.':'Preview ready. You can keep editing or save.','review');
      restored=false;
    } catch(error) {
      if(current!==serial)return;
      issue=error;
      notice(error.message,'error');
      drawSite();
    }
    controls();
    if(overlay==='review')renderReview();
  },180);
}
function changedList() {
  schedule();
  drawForm();
}
function clearPending(){
  finishTyping();
  clearTimeout(timer);serial++;
  proposal=null;checked={};issue=null;restored=false;
  overlay='';comparing=false;
  replaceDraft(saved);
  undoStack=[];redoStack=[];
  keepDraft();
  showNormal();drawSite();drawForm();
  notice('Draft discarded. Saved content is unchanged.');
}
async function approveAll(){
  if(!proposal||busy||comparing||overlay==='discard')return;
  finishTyping();
  if(!proposal)return;
  busy=true;controls();
  try {
    const result=await request('approve',{...proposal,approve:true});
    revision=result.revision;saved=result.data;
    replaceDraft(saved);checked={};proposal=null;issue=null;restored=false;
    keepDraft();$('prompt').value='';
    showNormal();drawSite();drawForm();
    notice('Saved · Version '+revision+'.'+(undoStack.length?' Undo is available.':''),'success');
  } catch(error) {
    notice(error.message,'error');
  } finally {busy=false;controls();}
}
function closeSpecial() {
  overlay='';
  $('special').hidden=true;
  $('special').replaceChildren();
  if(comparing){comparing=false;drawSite();}
}
function showNormal(){
  closeSpecial();
  openMenu(false);
  controls();
}
function showSpecial(id) {
  if(busy||!saved)return;
  finishTyping();
  toggle(true);openMenu(false);
  overlay=id;
  $('normal').hidden=true;
  const box=$('special');box.hidden=false;box.scrollTop=0;
  const back=button('Back to editor',showNormal,'link back');
  back.prepend(icon('back','#2458c6',15));
  box.replaceChildren(back);
  controls();
  return box;
}
function confirmDiscard(){
  if(!dirty()||busy)return;
  if(modified().length===1 || overlay==='discard')return clearPending();
  const box=showSpecial('discard');
  box.append(el('h2','title','Discard all changes?'),el('p','muted','This clears your unsaved edits in '+modified().length+' sections. The last saved version will stay intact.'),
    button('Keep editing',showNormal,'blue wide'),button('Discard all changes',clearPending,'danger wide'));
  $('actions').hidden=true;
}
function photoComparison(box,from,to){
  const pair=el('div','group compareImages');
  for(const file of [from,to]) {
    if(!file||(!assets.includes(file)&&!uploads.includes(file)))continue;
    const image=photoPreview(file);
    pair.append(image);
  }
  if(pair.children.length)box.append(pair);
}
function compareValues(box,old,next) {
  if(equal(old,next))return;
  if(old!=null)box.append(el('p','before','− '+(old||'Empty')));
  if(next!=null)box.append(el('p','after','+ '+(next||'Empty')));
}
function reviewChanges(box,id,old,now) {
  if(Array.isArray(old)) {
    for(const r of old)if(!now.some(n=>equal(r,n)))compareValues(box,line(r),null);
    for(const r of now)if(!old.some(n=>equal(r,n)))compareValues(box,null,line(r));
    if(equal([...old].map(line).sort(),[...now].map(line).sort()))box.append(el('p','minor','Order changed'));
    return;
  }
  for(const key of new Set([...Object.keys(old),...Object.keys(now)])){
    const a=old[key],b=now[key];
    if(equal(a,b))continue;
    if(isMedia(id)){
      const node=slotNode(key);
      const base=node&&bridge?.describe(node);
      const page=pageNames[key.split(':')[0]]||'Shared';
      const title=node?mediaTitle(node):readable(key.split(':')[1]||id);
      box.append(el('h3','reviewLabel',page+' · '+title));
      if(id==='pictures'&&a?.image!==b?.image) {
        photoComparison(box,a?.image||base?.image,b?.image||base?.image);
        compareValues(box,a?.image?photoName(a.image):'Default image',b?.image?photoName(b.image):'Default image');
      }
      if(a?.href!==b?.href)compareValues(box,a?.href??base?.href??'Default link',b?.href??base?.href??'Default link');
      if(a?.blank!==b?.blank)compareValues(box,(a?.blank??base?.blank)?'New tab':'Same tab',(b?.blank??base?.blank)?'New tab':'Same tab');
      const field=id==='pictures'?'alt':'labels';
      for(const lang of Object.keys(languages)){
        const before=a?.[field]?.[lang],after=b?.[field]?.[lang];
        if(before!==after) {
          const fallback=(lang===locale?base?.[field==='alt'?'alt':'label']:null)??'Default';
          box.append(el('p','minor',languages[lang]+(field==='alt'?' · Alt text':' · Link label')));
          compareValues(box,before??fallback,after??fallback);
        }
      }
    } else if(id==='photos') {
      box.append(el('h3','reviewLabel',photoName(key)));
      photoComparison(box,a||key,b||key);
    } else if(id==='copy') {
      const [lang,word]=key.split(':');
      const fallback=plain(bridge?.original?.[lang]?.[word])||'Default text';
      box.append(el('h3','reviewLabel',languages[lang]));
      compareValues(box,a??fallback,b??fallback);
    } else {
      box.append(el('h3','reviewLabel',readable(key)));
      compareValues(box,a,b);
    }
  }
}
function renderReview(){
  if(!dirty()){showNormal();return;}
  const area=$('special'), oldTop=area.scrollTop;
  if(overlay!=='review'&&!showSpecial('review'))return;
  const back=area.firstElementChild;
  area.replaceChildren(back,el('h2','title','Review changes'));
  const compare=el('div','choices compareChoice');
  for(const [name,before] of [['Saved version',true],['Your draft',false]]) {
    const b=button(name,()=>{
      comparing=before;drawSite();renderReview();
    });
    b.setAttribute('aria-pressed',String(comparing===before));compare.append(b);
  }
  area.append(compare);
  if(issue)area.append(el('p','warning',issue.message));
  for(const id of modified()){
    const box=el('div','reviewBlock');
    const top=el('div','group split');
    const edit=button(sections[id][0],()=>{
      showNormal();
      choose(id);
    },'link');
    const revert=button('Revert',()=>{
      if(busy)return;
      work[id]=clone(saved[id]);draft=active?work[active]:null;
      comparing=false;drawForm();schedule();renderReview();
    },'subtle');
    top.append(edit,revert);box.append(top);
    reviewChanges(box,id,saved[id],proposal?.changes[id]||work[id]);
    area.append(box);
  }
  controls();
  area.scrollTop=oldTop;
}

function searchEditor(){
  if(!bridge||busy)return;
  const box=showSpecial('search');
  const input=el('input','searchBox');
  input.type='search';input.placeholder='Search text, photos, links or pages';
  input.setAttribute('aria-label','Search the website');
  const list=el('div','compactList resultList');
  box.append(el('h2','title','Find and edit'),input,list);
  function render() {
    list.replaceChildren();
    const q=input.value.trim().toLowerCase();
    function addGroup(title,rows) {
      const found=rows.filter(r=>!q||r.slice(0,2).join(' ').toLowerCase().includes(q));
      if(!found.length)return;
      list.append(el('p','kicker groupTitle',title+' · '+found.length));
      for(const [name,detail,art,fn] of found)list.append(item(short(name,62),short(detail,68),art(),fn));
    }
    addGroup('Pages',Object.entries(pageNames).map(([id,label])=>[label,'Open page',()=>tile('file'),()=>navigate(id,true)]));
    addGroup('Tools',Object.entries(sections).map(([id,[label,symbol]])=>[label,sectionDescription(id)||'Shared settings',()=>tile(symbol),()=>choose(id)]));
    if(!q)return;
    for(const [id,name] of [['team','Team'],['services','Services'],['faq','Questions']]){
      addGroup(name,work[id].map((row,i)=>[row.name||row.question||'Untitled',row.description||row.role||row.answer||'',()=>tile(sections[id][1]),()=>choose(id,i)]));
    }
    const nodes=textFields();
    const texts=[...new Set([...nodes.keys(),...Object.keys(bridge.original[locale])])].filter(k=>visibleText(k)&&!specialized(k));
    addGroup('Text · '+languages[locale],texts.map(key=>[visibleText(key),nodes.get(key)?pageNames[pageId]:fieldGroup(key),()=>tile('chat'),()=>choose('copy',key,nodes.get(key))]));
    for(const [id,selector] of Object.entries(selectors)){
      const photos=id==='pictures';
      const rows=[...doc.querySelectorAll(selector)].map(n=>[mediaTitle(n),region(n)+' · '+(photos?n.alt:n.getAttribute('href')),()=>{
        if(!photos)return tile('link');
        const img=photoPreview(fileName(n));img.className='searchThumb';img.alt='';return img;
      },()=>choose(id,slotKey(n),n)]);
      addGroup(sections[id][0]+' on '+pageNames[pageId],rows);
    }
    if(!list.children.length)list.append(el('p','minor','Nothing found. Try another word or switch pages.'));
  }
  input.oninput=render;
  input.onkeydown=e=>{if(e.key==='Enter')list.querySelector('button')?.click();};
  render();input.focus();
}
function keyboard(e){
  if(e.defaultPrevented||busy||e.isComposing)return;
  const key=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;
  if(mod&&key==='k'){e.preventDefault();searchEditor();return;}
  if(mod&&key==='s'){
    e.preventDefault();
    if(dirty())renderReview();
    else notice('All changes are saved.');
    return;
  }
  if(e.target.isContentEditable)return;
  if(key==='escape'){
    if(!open)toggle(true);
    else if(menu||overlay)showNormal();
    else if(!$('ideas').hidden)ideas(false);
    else if(active)choose(null);
    return;
  }
  if(mod&&!e.target.closest?.('textarea,input')&&(key==='z'||key==='y')){
    e.preventDefault();historyStep(key==='z'&&!e.shiftKey);
  }
}
// Inline editing mirrors a form control. Never paste HTML, edit layout nodes,
// or re-render the text underneath a moving caret.
function finishTyping(revert=false) {
  if(!inlineEdit)return;
  const {node,field,before}=inlineEdit;
  inlineEdit=null;
  node.removeAttribute('contenteditable');
  node.removeAttribute('spellcheck');
  node.oninput=node.onblur=node.onkeydown=null;
  if(revert){field.value=before;field.oninput();}
  lastTyping=null;
  previewLast='';
  drawSite();
}
function startTyping(e) {
  if(!open||busy||!bridge||!active||overlay||menu||inlineEdit||e.target.closest('a,button,input,textarea'))return;
  const node=e.target.closest('h1,h2,h3,h4,p');
  if(!node||node.querySelector('img,button,a,input,svg,[data-icon]'))return;
  const field=[...content.querySelectorAll('textarea,input:not([type=file])')].find(n=>
    plain(n.value)===plain(node.textContent)&&n.value&&!n.value.includes('{'));
  if(!field)return;
  e.preventDefault();
  inlineEdit={node,field,before:field.value};
  node.setAttribute('contenteditable','plaintext-only');
  node.setAttribute('spellcheck','true');
  node.focus({preventScroll:true});
  const range=doc.createRange();range.selectNodeContents(node);
  const sel=doc.getSelection();sel.removeAllRanges();sel.addRange(range);
  node.oninput=()=>{field.value=node.textContent;field.oninput();};
  node.onkeydown=event=>{
    if(event.isComposing)return;
    if(['Enter','Escape'].includes(event.key)){
      event.preventDefault();event.stopPropagation();finishTyping(event.key==='Escape');
    }
  };
  node.onblur=()=>setTimeout(()=>{if(inlineEdit?.node===node)finishTyping();},100);
  notice('Type on the page. Enter finishes, Esc restores the text.');
}
function setAskExpanded(expanded){
  $('askBox').hidden=!expanded;
  $('showAsk').setAttribute('aria-expanded',String(expanded));
  if(!expanded)ideas(false);
}
function studioSetup(){
  $('undo').onclick=()=>historyStep(true);
  $('redo').onclick=()=>historyStep(false);
  $('cancel').onclick=confirmDiscard;
  $('approve').onclick=approveAll;
  $('review').onclick=$('status').onclick=()=>overlay==='review'?showNormal():renderReview();
  $('search').onclick=searchEditor;
  $('showAsk').onclick=()=>{
    setAskExpanded($('askBox').hidden);
    if(!$('askBox').hidden)$('prompt').focus();
  };
  $('examples').onclick=()=>{
    setAskExpanded(true);ideas($('ideas').hidden);
  };
  $('prompt').oninput=()=>{$('prompt').rows=$('prompt').value.length>39?2:1;};
  $('prompt').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('ask').click();}};
  $('ask').onclick=async()=>{
    const prompt=$('prompt').value.trim();
    if(!prompt)return notice('Describe a change or select an example.','error');
    if(busy||!saved)return;
    finishTyping();
    busy=true;ideas(false);controls();
    notice('Preparing a preview…');
    try{
      const result=await request('ask',{prompt});
      const id=result.section, before=saved[id];
      if(!equal(work[id],before))throw Error('You have edits in '+sections[id][0]+'. Save or revert those first.');
      work[id]=clone(result.content);
      if(id==='team'){
        for(const r of work.team)if(!r.photo&&!r.uid&&!before.some(b=>b.name===r.name))
          r.uid='person'+crypto.randomUUID().replaceAll('-','').slice(0,12);
      }
      let index=null;
      if(Array.isArray(before)){
        const added=work[id].find(r=>!before.some(old=>equal(old,r)));
        const removed=before.find(r=>!work[id].some(now=>equal(now,r)));
        if(id==='hours')index=days.indexOf((added||removed).day);
        else if(added)index=work[id].indexOf(added);
      }
      busy=false;
      locale='en';switcher();
      schedule();
      choose(id,index);
    }catch(error){notice(error.message,'error');}
    finally{busy=false;controls();}
  };
  document.addEventListener('keydown',keyboard);
  window.addEventListener('beforeunload',e=>{
    if(dirty()&&!keepDraft()){e.preventDefault();e.returnValue='';}
  });
}
