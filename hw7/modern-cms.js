'use strict';
(() => {
 const blank={en:'',ru:'',ky:''};
 window.MERCYMED_DATA={locales:window.MERCYMED,staff:window.MERCYMED_STAFF.map((name,i)=>({name,role:Object.fromEntries(['en','ru','ky'].map(l=>[l,window.MERCYMED[l].staffRoles[i]])),bio:{...blank},photo:'',alt:''})),settings:{instagram:'https://www.instagram.com/mercymed.kg/'},gallery:[],posts:[]};
 function apply(source){const doc=clinicDocument(source);window.MERCYMED_DATA=doc;window.MERCYMED=doc.locales;window.MERCYMED_STAFF=doc.staff.map(x=>x.name);window.dispatchEvent(new Event('mercymed-content'));}
 apply(window.MERCYMED_DATA);
 const preview=new URLSearchParams(location.search).has('preview');
 if(preview)window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===window.parent&&window.parent!==window&&e.data?.type==='mercymed-preview')apply(e.data.document);});
 window.mercymedReady=fetch('fallback.json').then(r=>{if(!r.ok)throw Error('Content unavailable');return r.json();}).then(apply).catch(()=>{});
 // Bundled content supports local preview and static hosting. Published Vercel
 // pages additionally load updates from the existing staff content editor.
 if(!preview && location.hostname.endsWith('.vercel.app')){
   window.mercymedReady.then(()=>fetch('/api/mercymed?action=published',{cache:'no-store',signal:AbortSignal.timeout(8000)}).then(r=>{if(!r.ok)throw Error();return r.json();}).then(r=>{if(r.document)apply(r.document);}).catch(()=>{}));
 }
})();
