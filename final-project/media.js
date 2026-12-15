'use strict';

// Uploaded filenames are content hashes. Keep a human name only in this tab.
const uploadNames = new Map();
function galleryName(file) {
  return uploadNames.get(file) || photoName(file);
}

function uploadControl(label, onReady) {
  const wrap = el('div','uploadArea');
  const input = el('input');
  input.type = 'file';
  input.accept = 'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp';
  input.hidden = true;
  input.setAttribute('aria-label',label);
  const target = button('',()=>{ if (!busy) input.click(); },'uploadTarget');
  target.setAttribute('aria-label',label);
  const copy = el('span','uploadWords');
  const title = el('span','uploadTitle',label);
  copy.append(title,el('span','uploadHint','Or drop a JPG, PNG or WebP here · 4 MiB max'));
  target.append(icon('picture','#2556d8',21),copy);
  const error = el('p','uploadError');
  error.setAttribute('role','alert');
  error.hidden = true;
  wrap.append(target,input,error);

  function warn(message) {
    error.textContent = message;
    error.hidden = false;
    notice(message,'error');
  }
  async function receive(files) {
    if (!files?.length || busy || !wrap.isConnected) return;
    const file = files[0];
    if (files.length > 1) return warn('Choose just one photo at a time.');
    if (!file.size) return warn('That file is empty. Choose another photo.');
    if (file.size > 4194304) return warn('This photo is larger than 4 MiB. Choose a smaller copy.');
    if (file.type && !/^image\/(jpeg|png|webp)$/i.test(file.type))
      return warn('Choose a JPG, PNG or still WebP image.');

    error.hidden = true;
    busy = true;
    target.setAttribute('aria-busy','true');
    title.textContent = 'Checking photo…';
    controls();
    notice('Checking photo…');
    const url = URL.createObjectURL(file);
    let name;
    try {
      const img = new Image();
      img.src = url;
      try { await img.decode(); }
      catch { throw Error('This image cannot be opened. Try a different file.'); }
      if (Math.max(img.naturalWidth,img.naturalHeight)>8192 || img.naturalWidth*img.naturalHeight>24000000)
        throw Error('Use an image up to 8192 px per side and 24 megapixels total.');
      title.textContent = 'Uploading photo…';
      const response = await fetch('/api/photo',{
        method:'POST',headers:{'X-Clinic-Upload':'photo'},body:file
      });
      const result = await response.json();
      if (!response.ok) throw Error(result.error || 'Could not upload this photo.');
      name = result.name;
    } catch (e) {
      warn(e instanceof TypeError || e instanceof SyntaxError
        ? 'Upload failed. Check the editor connection and try again.' : e.message);
      return;
    } finally {
      URL.revokeObjectURL(url);
      target.removeAttribute('aria-busy');
      title.textContent = label;
      busy = false;
      controls();
    }
    uploads = [name,...uploads.filter(item=>item!==name)];
    uploadNames.set(name,readable(file.name));
    if (!wrap.isConnected) {
      notice('Photo uploaded. Choose it from the gallery.');
      return;
    }
    onReady(name);
    changedList();
  }
  input.onchange = () => {
    const files = [...input.files];
    input.value = '';
    receive(files);
  };
  wrap.ondragover = e => {
    if (!e.dataTransfer?.types.includes('Files')) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = busy ? 'none' : 'copy';
    target.classList.toggle('dragActive',!busy);
  };
  wrap.ondragleave = e => {
    if (!wrap.contains(e.relatedTarget)) target.classList.remove('dragActive');
  };
  wrap.ondrop = e => {
    e.preventDefault();
    target.classList.remove('dragActive');
    receive(e.dataTransfer?.files);
  };
  return wrap;
}

function galleryPicker(box,current,onPick,onlyUploads=false) {
  const label = onlyUploads ? 'Use a previous upload' : 'Choose from gallery';
  const panel = el('div','galleryBox');
  panel.hidden = true;
  const search = el('input','gallerySearch');
  search.type = 'search';
  search.placeholder = onlyUploads ? 'Search uploads' : 'Search photos';
  search.setAttribute('aria-label',search.placeholder);
  const list = el('div','galleryResults');
  const info = el('p','galleryInfo');
  info.setAttribute('role','status');
  const toggle = button(label,()=>show(panel.hidden),'galleryButton');
  toggle.setAttribute('aria-expanded','false');
  panel.append(search,info,list);
  box.append(toggle,panel);

  function show(opened) {
    panel.hidden = !opened;
    toggle.setAttribute('aria-expanded',String(opened));
    toggle.textContent = opened ? 'Close gallery' : label;
    if (!opened) {
      toggle.focus({preventScroll:true});
      return;
    }
    render();
    search.focus({preventScroll:true});
    toggle.scrollIntoView({block:'start'});
  }
  function render() {
    list.replaceChildren();
    const query = search.value.trim().toLowerCase().replace(/[-_]/g,' ');
    let count = 0;
    function group(name,files) {
      const found = files.filter(file=>[galleryName(file), file, name].join(' ')
        .toLowerCase().replace(/[-_]/g,' ').includes(query));
      if (!found.length) return;
      count += found.length;
      const grid = el('div','photoChoices');
      list.append(el('p','galleryHeading',name+' · '+found.length),grid);
      for (const file of found) {
        const title = galleryName(file);
        const pick = button('',()=>{
          if (busy) return;
          if (file===current) return show(false);
          onPick(file);
          changedList();
        },'photoOption');
        pick.setAttribute('aria-pressed',String(current===file));
        pick.setAttribute('aria-label',title);
        pick.title = title;
        const image = photoPreview(file);
        image.alt = '';
        image.loading = 'lazy';
        pick.append(image,el('span','',short(title,23)));
        grid.append(pick);
      }
    }
    group('Recent uploads',uploads);
    if (!onlyUploads) group('Clinic photos',assets);
    info.textContent = count ? '' : 'No matching photos. Try another name.';
    info.hidden = count>0;
  }
  search.oninput = render;
  panel.onkeydown = e => {
    if (e.key!=='Escape') return;
    e.preventDefault();
    e.stopPropagation();
    show(false);
  };
}

function pictureFields(node,key,base,row) {
  const box = el('div','photoDetail');
  const current = row.image || base.image;
  const pick = name=>setSlot(key,'image',name,base.image);
  const holder = el('div','mainPhoto');
  const preview = photoPreview(current);
  const caption = el('div','photoCaption');
  const size = el('span','pixelSize');
  caption.append(el('span','',short(galleryName(current),30)),size);
  preview.onload = ()=>{size.textContent = preview.naturalWidth+' × '+preview.naturalHeight;};
  preview.onerror = ()=>{size.textContent = 'Image unavailable';};
  holder.append(preview);
  box.append(holder,caption,uploadControl('Upload a new photo',pick));
  galleryPicker(box,current,pick);
  if (row.image) {
    box.append(button('Use the default image here',()=>{
      pick(base.image);
      changedList();
    },'link imageDefault'));
  }
  const alt = slotField(box,'Alt text · '+languages[locale],row.alt?.[locale]??base.alt,300,
    value=>setSlot(key,'alt',value,base.alt,true),true);
  alt.placeholder = 'Describe the photo for screen readers';
  box.append(el('p','minor','Leave blank for a decorative image.'));
  const anchor = node.closest(selectors.destinations);
  const original = node.dataset.clinicPhoto;
  const shared = assets.includes(original) && !row.image;
  if (anchor || shared) {
    const related = el('div','photoActions');
    if (anchor) {
      const link = button('Edit this photo’s link',()=>choose('destinations',slotKey(anchor),anchor),'link');
      link.prepend(icon('link','#2556d8',16));
      related.append(link);
    }
    if (shared) {
      const global = button('Replace all uses of this file',()=>choose('photos',original),'link');
      global.prepend(icon('layers','#2556d8',16));
      related.append(global);
    }
    box.append(related);
  }
  content.append(box);
}

function portrait(row) {
  const box = el('div','asset profileAsset');
  const file = row.portrait || workingData().photos[row.photo] || row.photo;
  const header = el('div','portraitHeader');
  if (file) header.append(photoPreview(file));
  else header.append(el('span','portrait',initials(row.name || '?')));
  const caption = el('div');
  caption.append(el('h3','','Profile photo'),el('p','minor',file ? short(galleryName(file),32) : 'Showing initials'));
  header.append(caption);
  const update = name=>{row.portrait = name;};
  box.append(header,uploadControl('Upload portrait',update));
  if (uploads.length) galleryPicker(box,row.portrait,update,true);
  if (row.portrait) box.append(button('Remove uploaded portrait',()=>{
    delete row.portrait;
    changedList();
  },'link'));
  content.append(box);
}
