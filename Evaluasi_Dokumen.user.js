// ==UserScript==
// @name         AIRA Evaluasi Dokumen
// @namespace    inline-rekan
// @version      1.4.1
// @description  Evaluasi semua Dokumen Persyaratan dalam satu pop up; catatan tersimpan langsung ke INLINE
// @match        https://ngantor.esdm.go.id/inline/internal/PermohonanIzinStaf/*
// @match        https://ngantor.esdm.go.id/inline/internal/PermohonanIzinPre/*
// @match        https://formgen-perizinan.esdm.go.id/FormgenInline/*
// @grant        none
// @updateURL    https://raw.githubusercontent.com/admun-esdm/inline-script-bkat/main/Evaluasi_Dokumen.user.js
// @downloadURL  https://raw.githubusercontent.com/admun-esdm/inline-script-bkat/main/Evaluasi_Dokumen.user.js
// @homepageURL  https://github.com/admun-esdm/inline-script-bkat
// ==/UserScript==
// ===== AIRA: pop up pengganti alert/confirm/prompt bawaan browser (tampilan kuning ESDM + gerak halus) =====
const AIRA_MODAL=(()=>{
 const CSS=`:host{all:initial}*{box-sizing:border-box}
 .back{position:fixed;inset:0;z-index:2147483647;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;padding:16px;font:14px/1.5 "Segoe UI",Arial,sans-serif;color:#1d2939;animation:fade .2s ease-out}
 .back.out{animation:fadeout .18s ease-in forwards}.back.out .card{animation:popout .18s ease-in forwards}
 .card{width:min(var(--w,480px),100%);max-height:calc(100vh - 32px);display:flex;flex-direction:column;background:#fff;border-radius:18px;border-top:6px solid #f5e62a;box-shadow:0 24px 64px rgba(16,24,40,.35);overflow:hidden;animation:pop .26s cubic-bezier(.2,.9,.3,1.2)}
 .head{display:flex;gap:14px;align-items:flex-start;padding:20px 22px 6px}
 .ic{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font:800 22px "Segoe UI",Arial,sans-serif;animation:bounce .5s cubic-bezier(.2,.9,.3,1.5) .05s both}
 .t-ok .ic{background:#ecfdf3;color:#067647}.t-err .ic{background:#fef3f2;color:#b42318}.t-warn .ic{background:#fffaeb;color:#b54708}.t-ask .ic{background:#f5e62a;color:#111}.t-info .ic{background:#fffbd1;color:#6b6413}
 .brand{font:800 11px "Segoe UI",Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#98a2b3}
 h2{margin:1px 0 0;font:800 17px/1.3 "Segoe UI",Arial,sans-serif;color:#101828}
 .lead{margin:3px 0 0;color:#475467;font-size:13.5px}
 .body{padding:8px 22px 4px 80px;overflow:auto;animation:rise .3s cubic-bezier(.2,.9,.3,1) .06s both}
 .p{margin:0 0 6px;white-space:pre-wrap;word-break:break-word}
 .kv{display:grid;grid-template-columns:minmax(110px,max-content) 1fr;gap:0;border:1px solid #eee7a0;border-radius:12px;overflow:hidden;margin:4px 0 10px;background:#fff}
 .kv div{padding:7px 11px;border-bottom:1px solid #f3eeb8;word-break:break-word}.kv div:nth-last-child(-n+2){border-bottom:0}
 .kv .k{background:#fffbd1;color:#6b6413;font-weight:700;font-size:12.5px}
 .kv .v{white-space:pre-wrap}
 ul{margin:2px 0 10px;padding-left:18px}li{margin:2px 0}
 .note{margin:6px 0 10px;padding:9px 12px;border-radius:10px;background:#fffaeb;border:1px solid #fedf89;color:#93370d;font-size:13px;white-space:pre-wrap}
 .chg{border:1px solid #eee7a0;border-radius:12px;overflow:hidden;margin:4px 0 10px}
 .chg div{padding:8px 11px;border-bottom:1px solid #f3eeb8}.chg div:last-child{border-bottom:0}
 .chg b{display:block;font-size:12px;color:#6b6413;text-transform:uppercase;letter-spacing:.04em}
 .chg s{color:#98a2b3}.chg .to{color:#067647;font-weight:700}
 input.in{width:100%;margin:4px 0 8px;padding:9px 11px;border:1px solid #d0d5dd;border-radius:10px;font:600 14px "Segoe UI",Arial,sans-serif;color:#1d2939;transition:border-color .15s,box-shadow .15s}
 input.in:focus{outline:0;border-color:#b8a90f;box-shadow:0 0 0 3px rgba(245,230,42,.5)}
 .opts{display:flex;flex-direction:column;gap:6px;margin:4px 0 8px}
 .opt{text-align:left;font-weight:600;display:flex;align-items:center;gap:10px}
 .opt::before{content:'';width:16px;height:16px;border-radius:50%;border:2px solid #d0d5dd;flex:none;transition:all .15s}
 .opt.on{border-color:#e3d64a;background:#fffbd1}.opt.on::before{border:5px solid #111}
 button.pri:disabled{opacity:.5;cursor:not-allowed;transform:none;box-shadow:none}
 a.link{display:inline-flex;align-items:center;gap:6px;margin:2px 0 8px;color:#175cd3;font-weight:700;text-decoration:none}a.link:hover{text-decoration:underline}
 .foot{display:flex;gap:8px;justify-content:flex-end;padding:14px 22px 18px}
 button{position:relative;overflow:hidden;border:1px solid #d0d5dd;border-radius:10px;padding:9px 18px;font:600 14px "Segoe UI",Arial,sans-serif;cursor:pointer;background:#fff;color:#1d2939;transition:transform .16s cubic-bezier(.2,.9,.3,1.3),box-shadow .18s,background .18s}
 button.pri{background:#f5e62a;border-color:#e3d64a;color:#111;font-weight:800}
 button:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(17,17,17,.12)}button.pri:hover{background:#ffe94d}
 button:active{transform:scale(.97);transition-duration:.08s}
 button:focus{outline:0}button:focus-visible{outline:0;box-shadow:0 0 0 3px rgba(245,230,42,.65)}button.pri:focus-visible{box-shadow:0 0 0 3px rgba(17,17,17,.18)}
 .rp{position:absolute;border-radius:50%;pointer-events:none;background:rgba(17,17,17,.12);transform:scale(0);animation:rp .55s ease-out forwards}
 @keyframes rp{to{transform:scale(1);opacity:0}}
 @keyframes fade{from{opacity:0}}@keyframes fadeout{to{opacity:0}}
 @keyframes pop{from{transform:translateY(10px) scale(.96);opacity:0}}@keyframes popout{to{transform:translateY(6px) scale(.97);opacity:0}}
 @keyframes rise{from{transform:translateY(8px);opacity:0}}
 @keyframes bounce{from{transform:scale(.4) rotate(-12deg);opacity:0}}
 @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
 const ICON={ok:'✓',err:'!',warn:'!',ask:'?',info:'i'};
 let chain=Promise.resolve();
 const esc=s=>String(s??'');
 // Ubah teks biasa menjadi tampilan rapi: "Label: nilai" -> tabel, "a menjadi b" (revisi) -> daftar perubahan, "•/-" -> daftar.
 function render(body,text){
  const blocks=esc(text).replace(/\r/g,'').split(/\n{2,}/);
  for(const block of blocks){
   const lines=block.split('\n').map(l=>l.trim()).filter(Boolean);if(!lines.length)continue;
   if(lines.every(l=>/^.{1,60}?: .+ menjadi .+$/.test(l))){const c=document.createElement('div');c.className='chg';
    for(const l of lines){const m=l.match(/^(.{1,60}?): (.+) menjadi (.+)$/);const d=document.createElement('div');const b=document.createElement('b');b.textContent=m[1];const s=document.createElement('s');s.textContent=m[2];const t=document.createElement('span');t.className='to';t.textContent=' → '+m[3];d.append(b,s,t);c.append(d);}
    body.append(c);continue;}
   let kv=null,ul=null;
   for(const l of lines){
    const m=l.match(/^([A-Za-zÀ-ÿ0-9 ./()'-]{2,34}): (.+)$/);
    if(/^[•\-–]\s/.test(l)){kv=null;if(!ul){ul=document.createElement('ul');body.append(ul);}const li=document.createElement('li');li.textContent=l.replace(/^[•\-–]\s*/,'');ul.append(li);continue;}
    ul=null;
    if(m&&!/^https?$/i.test(m[1])){if(!kv){kv=document.createElement('div');kv.className='kv';body.append(kv);}
     for(const part of l.split(' | ')){const mm=part.match(/^([^:]{2,34}): (.*)$/);const k=document.createElement('div');k.className='k';const v=document.createElement('div');v.className='v';if(mm){k.textContent=mm[1];v.textContent=mm[2];}else{k.textContent='';v.textContent=part;}kv.append(k,v);}
     continue;}
    kv=null;const p=document.createElement('p');p.className=/^(catatan|perhatian|data teknis dan|metode\/pompa)/i.test(l)?'note':'p';p.textContent=l.replace(/ \| /g,' · ');body.append(p);
   }
  }
 }
 function open(o){
  const run=()=>new Promise(resolve=>{
   const host=document.createElement('div');host.setAttribute('data-aira-modal','');const root=host.attachShadow({mode:'open'});
   const tone=o.tone||'info';
   root.innerHTML=`<style>${CSS}</style><div class="back"><div class="card t-${tone}" role="${o.kind==='alert'?'alertdialog':'dialog'}" aria-modal="true"><div class="head"><div class="ic" aria-hidden="true">${ICON[tone]||'i'}</div><div><div class="brand">AIRA${o.source?' · '+o.source.replace(/[<>&]/g,''):''}</div><h2></h2><div class="lead"></div></div></div><div class="body"></div><div class="foot"></div></div></div>`;
   const q=s=>root.querySelector(s);if(o.width)q('.card').style.setProperty('--w',o.width+'px');
   q('h2').textContent=o.title||'';if(o.lead)q('.lead').textContent=o.lead;else q('.lead').remove();
   const body=q('.body');render(body,o.message||'');
   if(o.link){const a=document.createElement('a');a.className='link';a.href=o.link.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=o.link.text+' ↗';body.append(a);}
   let picked=null,okRef=null;
   if(o.kind==='choose'){const box=document.createElement('div');box.className='opts';box.setAttribute('role','radiogroup');for(const opt of o.options){const v=typeof opt==='object'?opt.value:opt,label=typeof opt==='object'?opt.label:opt;const b=document.createElement('button');b.type='button';b.className='opt';b.textContent=label;b.setAttribute('role','radio');b.onclick=()=>{picked=v;box.querySelectorAll('.opt').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-checked',String(x===b));});if(okRef)okRef.disabled=false;};box.append(b);}body.append(box);}
   let input=null;if(o.kind==='prompt'){input=document.createElement('input');input.className='in';input.value=o.value||'';input.spellcheck=false;body.append(input);}
   if(!body.childNodes.length)body.remove();
   const foot=q('.foot');let done=false;
   const finish=v=>{if(done)return;done=true;document.removeEventListener('keydown',key,true);q('.back').classList.add('out');setTimeout(()=>{host.remove();resolve(v);},180);};
   const mk=(text,pri,val)=>{const b=document.createElement('button');b.type='button';b.textContent=text;if(pri)b.className='pri';b.onclick=()=>finish(typeof val==='function'?val():val);foot.append(b);return b;};
   let okBtn;
   if(o.kind==='alert')okBtn=mk(o.ok||'OK',true,true);
   else if(o.kind==='choose'){mk(o.cancel||'Batal',false,null);okBtn=mk(o.ok||'Pilih',true,()=>picked);okBtn.disabled=true;okRef=okBtn;}
   else{mk(o.cancel||'Batal',false,o.kind==='prompt'?null:false);okBtn=mk(o.ok||'Lanjut',true,o.kind==='prompt'?()=>input.value:true);}
   const key=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();finish(o.kind==='alert'?true:(o.kind==='prompt'||o.kind==='choose'?null:false));}
    else if(e.key==='Enter'&&!(e.target&&e.target.tagName==='TEXTAREA')&&!okBtn.disabled){e.preventDefault();e.stopPropagation();okBtn.click();}};
   document.addEventListener('keydown',key,true);
   root.addEventListener('pointerdown',e=>{const b=e.composedPath().find(n=>n.tagName==='BUTTON');if(!b)return;const r=b.getBoundingClientRect(),size=Math.max(r.width,r.height)*2.2,s=document.createElement('span');s.className='rp';s.style.cssText='width:'+size+'px;height:'+size+'px;left:'+(e.clientX-r.left-size/2)+'px;top:'+(e.clientY-r.top-size/2)+'px';b.append(s);setTimeout(()=>s.remove(),600);});
   (document.body||document.documentElement).append(host);
   setTimeout(()=>{(input||(o.kind==='choose'?root.querySelector('.opt'):okBtn)).focus();if(input)input.select();},30);
  });
  const p=chain.then(run,run);chain=p.catch(()=>{});return p;
 }
 const toneOf=m=>/^(proses berhasil|berhasil|sudah tercatat|data teknis disalin|pengaturan inline tersimpan)|berhasil disimpan|tersimpan\.?$/i.test(String(m).trim())?'ok':'info';
 return {
  alert:(message,o={})=>open({kind:'alert',message,title:o.title||(toneOf(message)==='ok'?'Berhasil':'Informasi'),tone:o.tone||toneOf(message),...o,message}),
  error:(message,o={})=>open({kind:'alert',title:'Belum berhasil',tone:'err',...o,message}),
  confirm:(message,o={})=>open({kind:'confirm',title:'Konfirmasi',tone:'ask',...o,message}),
  prompt:(message,value,o={})=>open({kind:'prompt',title:'Masukkan pilihan',tone:'ask',...o,message,value}),
  choose:(message,options,o={})=>open({kind:'choose',title:'Pilih salah satu',tone:'ask',...o,message,options}),
  // Pesan lama berformat "Judul\nisi…": baris pertama menjadi judul.
  ask:(text,o={})=>{const [first,...rest]=String(text).split('\n');return open({kind:'confirm',tone:'ask',ok:'Kirim',...o,title:first,message:rest.join('\n')});},
  done:(text,o={})=>{const [first,...rest]=String(text).split('\n');return open({kind:'alert',tone:toneOf(first),...o,title:first.replace(/\s+—\s+/,' — '),message:rest.join('\n')});}
 };
})();

(() => {
'use strict';
// =====================================================================================
// AIRA · Evaluasi Dokumen
// Satu pop up untuk mengevaluasi semua Dokumen Persyaratan: dokumen terbuka di tengah,
// Setuju/Tolak + Uraian di kanan, lalu disimpan ke INLINE memakai form "Tambah Catatan
// Evaluasi Dokumen" yang sama (proses-evaluasi-dokumen). Berlaku untuk semua jenis izin.
// Juga menyediakan panel "📝 Evaluasi dokumen" untuk pop up AIRA lain (Cek Lokasi Sumur,
// Cek Gambar Konstruksi) lewat window.postMessage({kind:'AIRA_EVAL_OPEN', ...}).
// =====================================================================================
// ---- Di dalam iframe Data Teknis (formgen): kirim nama badan usaha/instansi/pokmas, seperti Cek Gambar Konstruksi ----
if(location.hostname==='formgen-perizinan.esdm.go.id'){
 const cl=s=>String(s??'').replace(/\s+/g,' ').trim();
 const nm=s=>cl(s).replace(/\*\)/g,'').replace(/[:*]+$/,'').trim().toLowerCase();
 const empty=v=>!v||/^(-+|pilih.*|—)$/i.test(cl(v));
 const nama=()=>{
  const rows=[];
  for(const tr of document.querySelectorAll('tr')){const c=tr.querySelectorAll(':scope > td');if(c.length<2)continue;const k=nm(c[0].textContent);if(!/^nama\b/.test(k))continue;
   const el=c[1].querySelector('input:not([type=hidden]):not([type=button]),textarea,select');let v;
   if(el)v=el.tagName==='SELECT'?cl(el.selectedOptions[0]?.textContent):cl(el.value);else{const x=c[1].cloneNode(true);x.querySelectorAll('a,button,i,script,style,small,.help-block').forEach(y=>y.remove());v=cl(x.textContent);}
   if(!empty(v))rows.push([k,v]);}
  for(const re of [/^nama (pelaku usaha|perusahaan|badan usaha|instansi|kelompok)/,/^nama pemohon/]){const h=rows.find(([k])=>re.test(k));if(h)return h[1];}
  return '';
 };
 window.addEventListener('message',e=>{
  if(e.origin!=='https://ngantor.esdm.go.id'||e.source!==window.parent||e.data?.kind!=='AIRA_EVD_NAMA')return;
  const coord={lat:'',lng:''};
  for(const tr of document.querySelectorAll('tr')){const c=tr.querySelectorAll(':scope > td');if(c.length<2)continue;const k=nm(c[0].textContent);if(/evaluator/.test(k))continue;
   const w=/^(latitude|lintang)/.test(k)?'lat':/^(longitude|bujur)/.test(k)?'lng':'';if(!w||coord[w])continue;
   const el=c[1].querySelector('input:not([type=hidden]):not([type=button]),textarea');let v;
   if(el)v=cl(el.value);else{const x=c[1].cloneNode(true);x.querySelectorAll('a,button,i,script,style,small,.help-block').forEach(y=>y.remove());v=cl(x.textContent);}
   coord[w]=v.replace(/\s*dalam decimal degree.*$/i,'');}
  window.parent.postMessage({kind:'AIRA_EVD_NAMA_RESULT',nonce:e.data.nonce,nama:nama(),coord},e.origin);
 });
 return;
}
if(window!==window.top)return;
const SOURCE='Evaluasi Dokumen';
document.documentElement.setAttribute('data-aira-evd','1'); // penanda: tombol 📝 di pop up AIRA lain hanya tampil bila script ini terpasang
const clean=s=>String(s??'').replace(/\s+/g,' ').trim();
const norm=s=>clean(s).toLowerCase();
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function labeled(label){
 const root=document.querySelector('#detilPermohonan')||document;
 for(const el of root.querySelectorAll('label'))if(norm(el.textContent)===norm(label))return clean(el.closest('.row')?.querySelector('span')?.textContent);
 return '';
}
// Nama badan usaha / instansi / pokmas: dari halaman ini, atau dari halaman Profile Perusahaan (step1) permohonan yang sama.
const NAME_RE=[/^nama (pelaku usaha|perusahaan|badan usaha|instansi|kelompok)/,/^nama pemohon/];
function nameIn(doc){
 const rows=[];for(const l of doc.querySelectorAll('label')){const k=norm(l.textContent);if(!/^nama\b/.test(k))continue;const r=l.closest('.row');const v=clean((r?.querySelector('span')||l.nextElementSibling)?.textContent);if(v&&v!=='-')rows.push([k,v]);}
 for(const re of NAME_RE){const hit=rows.find(([k])=>re.test(k));if(hit)return hit[1];}
 return '';
}
const FRAME={coord:null};
async function companyName(){
 const here=nameIn(document);
 // 1) Dari iframe Data Teknis (sumber yang sama dengan Cek Gambar Konstruksi & Cek Lokasi Sumur)
 const fromFrame=await new Promise(res=>{
  const ifr=document.querySelector('#fgenFormIframe');if(!ifr?.contentWindow)return res('');
  let origin='';try{origin=new URL(ifr.src,location.href).origin;}catch{}
  if(origin!=='https://formgen-perizinan.esdm.go.id')return res('');
  const nonce=crypto.randomUUID();
  const h=e=>{if(e.source===ifr.contentWindow&&e.origin===origin&&e.data?.kind==='AIRA_EVD_NAMA_RESULT'&&e.data.nonce===nonce){clearTimeout(t);window.removeEventListener('message',h);FRAME.coord=e.data.coord||null;res(clean(e.data.nama));}};
  const t=setTimeout(()=>{window.removeEventListener('message',h);res('');},4000);
  window.addEventListener('message',h);ifr.contentWindow.postMessage({kind:'AIRA_EVD_NAMA',nonce},origin);
 });
 if(here)return here;
 if(fromFrame)return fromFrame;
 // 2) Cadangan: halaman Profile Perusahaan (step1)
 const key='aira-evd-nama:'+(labeled('Nomor Tracking')||location.pathname);
 try{const c=sessionStorage.getItem(key);if(c)return c;}catch{}
 const re=/(?:https:\/\/ngantor\.esdm\.go\.id)?\/inline\/internal\/(?:PermohonanIzinStaf|PermohonanIzinPre)\/step1\/[^"'\s<>]+/;
 let url='';for(const sc of document.scripts){const m=String(sc.textContent||'').replace(/\\\//g,'/').match(re);if(m){url=m[0];break;}}
 if(!url){const a=[...document.querySelectorAll('a[href*="/step1/"]')][0];url=a?.href||'';}
 if(!url)return '';
 const u=new URL(url,location.origin);if(u.origin!==location.origin)return '';
 const r=await fetch(u,{credentials:'same-origin'});if(!r.ok)return '';
 const v=nameIn(new DOMParser().parseFromString(await r.text(),'text/html'));
 if(v)try{sessionStorage.setItem(key,v);}catch{}
 return v;
}
const CHIPS=[['Sesuai','Setuju','Dokumen sesuai.'],['Dokumen tidak terbaca','Tolak','Dokumen tidak terbaca, mohon unggah ulang dengan hasil pindai yang jelas.'],['Bukan dokumen yang diminta','Tolak','Dokumen yang diunggah bukan dokumen yang dipersyaratkan.'],['Belum ditandatangani','Tolak','Dokumen belum ditandatangani.'],['Masa berlaku habis','Tolak','Masa berlaku dokumen sudah habis.']];

// ---------------- Mesin: daftar, baca form, simpan ----------------
function evalUrl(){
 const page=new URL(location.href),role=page.pathname.match(/^\/inline\/internal\/(PermohonanIzinStaf|PermohonanIzinPre)\//)?.[1];
 const pattern=/(?:https:\/\/ngantor\.esdm\.go\.id)?\/inline\/internal\/(?:PermohonanIzinStaf|PermohonanIzinPre)\/evaluasi-dokumen\/[^"'\s<>]+/g;
 const found=new Set();
 for(const s of document.scripts)for(const m of String(s.textContent||'').replace(/\\\//g,'/').matchAll(pattern)){const u=new URL(m[0],page.origin);if(u.origin===page.origin)found.add(u.origin+u.pathname.replace(/\/$/,''));}
 const all=[...found],same=role?all.filter(u=>new URL(u).pathname.startsWith('/inline/internal/'+role+'/')):[];
 const c=same.length?same:all;
 if(c.length!==1)throw Error('Alamat form evaluasi dokumen tidak ditemukan di halaman ini. Refresh INLINE lalu coba lagi.');
 return c[0];
}
function listDocs(){
 const card=document.querySelector('#card_dokumenPersyaratan');if(!card)return [];
 const sel=card.querySelector('select[name$="_length"]');
 if(sel&&[...sel.options].some(o=>o.value==='-1')&&sel.value!=='-1'){sel.value='-1';sel.dispatchEvent(new Event('change',{bubbles:true}));}
 return [...card.querySelectorAll('.evaluasiCatatan')].map((a,i)=>{
  const tr=a.closest('tr'),cells=[...(tr?.querySelectorAll(':scope > td')||[])];
  const td=cells.find(c=>c.querySelector('div')&&clean(c.querySelector('div').textContent).replace(/\*required/i,'').length>3);
  const div=td?.querySelector('div'),required=/\*required/i.test(div?.textContent||'');
  const title=clean(div?.textContent||'Persyaratan '+(i+1)).replace(/\*required/ig,'').trim();
  const id=a.getAttribute('data-id');
  return {no:i+1,id,idPermohonan:a.getAttribute('data-idPermohonan')||a.getAttribute('data-idpermohonan')||id,idPerusahaan:a.getAttribute('data-idPerusahaan')||a.getAttribute('data-idperusahaan')||'',title,required,viewId:tr?.querySelector('.viewFIle')?.getAttribute('data-id')||id};
 }).filter(d=>/^\d+$/.test(d.id||''));
}
// Status dibaca dari catatan terakhir yang ditampilkan INLINE di bawah nama persyaratan.
function pageStatus(d){
 const t=clean(document.getElementById('catatanEvalDok'+d.id)?.textContent);
 if(!t)return {state:'',text:''};
 return {state:/\btolak\b/i.test(t)?'Tolak':/\bsetuju\b/i.test(t)?'Setuju':'ada',text:t};
}
const forms=new Map();
// Teks dengan baris baru dipertahankan (br, p, li, div).
function textOf(el){
 if(!el)return '';const c=el.cloneNode(true);
 c.querySelectorAll('button,script,style').forEach(x=>x.remove());
 c.querySelectorAll('br').forEach(x=>x.replaceWith('\n'));
 c.querySelectorAll('p,div,li,tr').forEach(x=>x.append('\n'));
 c.querySelectorAll('li').forEach(x=>x.prepend('• '));
 return String(c.textContent).split('\n').map(clean).filter(Boolean).join('\n');
}
const statusOf=t=>/\btolak\b/i.test(t)?'Tolak':/\bsetuju\b/i.test(t)?'Setuju':'';
// Buang label bawaan INLINE (Uraian, Keterangan, Setuju/Tolak, nama @ tanggal) dari isi catatan.
function tidy(t,x){
 return String(t).split('\n').map(l=>clean(l).replace(/^(uraian|catatan|catatan evaluasi)\s*:\s*/i,'')).filter(l=>l&&!/^(uraian|keterangan|catatan|status|hasil evaluasi)\s*:?$/i.test(l)&&!/^(keterangan\s*:?\s*)?(setuju|tolak)$/i.test(l)&&!(x&&x.who&&l.includes(x.who)&&x.when&&l.includes(x.when))).join('\n');
}
// Riwayat Catatan dokumen → [{who,when,status,text}] (urutan sesuai tampilan INLINE).
function parseEntries(tc){
 const out=[];if(!tc)return out;
 const boxes=[...tc.querySelectorAll('.border-dashed,.border.rounded')].filter(b=>!/placeholder/i.test(b.id||'')&&!b.parentElement?.closest('.border-dashed,.border.rounded'));
 for(const b of boxes){
  const all=textOf(b);if(!all||/^belum ada (riwayat )?catatan/i.test(all))continue;
  const head=b.querySelector(':scope > .d-flex');const h=clean(textOf(head)).replace(/copy\s*>+/i,'').trim();
  let who=h,when='';const at=h.lastIndexOf('@');if(at>0){who=clean(h.slice(0,at));when=clean(h.slice(at+1));}if(/^(setuju|tolak)$/i.test(who))who='';
  const rows=[...b.querySelectorAll('.row')].map(r=>({k:norm(r.querySelector('label')?.textContent),v:textOf(r.querySelector('.col')||r)}));
  const st=rows.find(r=>/keterangan|status|hasil/.test(r.k))?.v||'';
  let text=rows.find(r=>/uraian|catatan/.test(r.k))?.v;
  if(text==null){text=all;if(h)text=text.replace(h,'').trim();}
  out.push({who,when,status:statusOf(st)||(/^(setuju|tolak)\b/i.test(text)?statusOf(text):'')||statusOf(all),text:clean(text)?text:''});
 }
 if(!out.length)for(const item of tc.querySelectorAll('.timeline-content')){
  const copy=item.cloneNode(true);copy.querySelectorAll('.fs-5').forEach(x=>{if(/riwayat\s+catatan/i.test(x.textContent))x.remove();});
  const t=textOf(copy);if(t&&!/^belum ada/i.test(t))out.push({who:'',when:'',status:statusOf(t),text:t});
 }
 out.forEach(x=>{x.text=tidy(x.text,x);});
 return out.filter(x=>x.text);
}
async function loadForm(d,force){
 if(!force&&forms.has(d.id))return forms.get(d.id);
 const u=new URL(evalUrl());u.searchParams.set('data',d.id);u.searchParams.set('id_permohonan',d.idPermohonan);u.searchParams.set('id_perusahaan',d.idPerusahaan);
 const r=await fetch(u,{credentials:'same-origin',headers:{'X-Requested-With':'XMLHttpRequest','Accept':'text/html'}});
 if(!r.ok)throw Error('Form evaluasi gagal dibuka (HTTP '+r.status+'). Sesi INLINE mungkin habis; refresh lalu coba lagi.');
 const doc=new DOMParser().parseFromString(await r.text(),'text/html');
 const f=doc.querySelector('#form-evaluasi-dokumen')||doc.querySelector('form[data-action*="proses-evaluasi-dokumen"]');
 if(!f)throw Error('Form evaluasi dokumen tidak dikenali. Kemungkinan tampilan INLINE berubah.');
 const action=f.getAttribute('data-action')||f.getAttribute('action');
 const token=f.querySelector('[name="_token"]')?.value;
 const idDok=f.querySelector('[name="ID_DOKUMEN_PERMOHONAN"]')?.value;
 if(!action||!token||!idDok)throw Error('Form evaluasi tidak lengkap (alamat/token/ID dokumen tidak terbaca).');
 const au=new URL(action,location.href);if(au.origin!==location.origin)throw Error('Alamat simpan evaluasi tidak dikenali.');
 const pdf=clean(doc.querySelector('iframe.pdfViewer')?.getAttribute('src')).replace(/\s+/g,'');
 const options=[...(f.querySelector('select[name="KETERANGAN"]')?.options||[])].map(o=>o.value).filter(v=>v&&!/pilih/i.test(v));
 const entries=parseEntries(doc.querySelector('#riwayatCatatanEvaluasi'));
 const riwayat=entries.map(x=>[[x.who,x.when].filter(Boolean).join(' · '),x.status,x.text].filter(Boolean).join(' — '));
 const out={action:au.href,token,idDok,pdf:pdf?new URL(pdf,location.href).href:'',options:options.length?options:['Setuju','Tolak'],riwayat,entries};
 forms.set(d.id,out);return out;
}
const toHtml=t=>String(t).split(/\r?\n/).map(l=>l.trim()).filter(Boolean).map(l=>'<p>'+esc(l)+'</p>').join('')||'<p></p>';
async function saveEval(d,status,uraian){
 const f=await loadForm(d);
 if(!f.options.includes(status))throw Error('Pilihan keterangan "'+status+'" tidak tersedia di INLINE.');
 const fd=new FormData();fd.append('_token',f.token);fd.append('ID_DOKUMEN_PERMOHONAN',f.idDok);fd.append('URAIAN',toHtml(uraian));fd.append('KETERANGAN',status);
 const meta=document.querySelector('meta[name="csrf-token"]')?.content;
 const r=await fetch(f.action,{method:'POST',body:fd,credentials:'same-origin',headers:{'X-Requested-With':'XMLHttpRequest','Accept':'application/json',...(meta?{'X-CSRF-TOKEN':meta}:{})}});
 let j=null;try{j=JSON.parse(await r.text());}catch{}
 if(!r.ok||!j)throw Error((j&&j.message)||('Catatan gagal disimpan (HTTP '+r.status+'). Sesi INLINE mungkin habis; refresh lalu coba lagi.'));
 const box=document.getElementById('catatanEvalDok'+d.id);if(box&&j.catEval!=null)box.innerHTML=j.catEval;
 forms.delete(d.id); // token/riwayat diambil ulang saat dibuka lagi
 return clean(j.success)||'Catatan evaluasi tersimpan.';
}

// ---------------- Komponen isian evaluasi (dipakai pop up & panel) ----------------
const CSS_EVAL=`.lb{font-size:13px;font-weight:700;color:#344054;margin-bottom:6px}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.seg button{all:unset;box-sizing:border-box;cursor:pointer;border:2px solid #d0d5dd;border-radius:12px;padding:9px;text-align:center;font:800 15px "Segoe UI",Arial;background:#fff}
.seg .y{color:#067647}.seg .t{color:#B42318}.seg .y.on{border-color:#12B76A;background:#ECFDF3}.seg .t.on{border-color:#F04438;background:#FEF3F2}
textarea.ur{width:100%;min-height:130px;border:1px solid #d0d5dd;border-radius:10px;padding:10px 12px;font:14px/1.5 "Segoe UI",Arial;resize:vertical;outline:0;color:#101828}
textarea.ur:focus{border-color:#c4b500;box-shadow:0 0 0 3px rgba(255,245,0,.35)}
.qc{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.qc button{all:unset;cursor:pointer;border:1px solid #d0d5dd;border-radius:99px;padding:4px 10px;font:600 12px "Segoe UI",Arial;background:#fff;color:#101828}.qc button:hover{background:#f2f4f7}.qc button.ai{border-color:#e3cf00;background:#FFFBD6}.qc button.ai:hover{background:#FFF500}
.rw{border:1px solid #eaecf0;border-radius:12px;padding:9px 12px;background:#fcfcfd;font-size:12.5px;color:#475467}.rw h4{margin:0 0 6px;font:700 13px "Segoe UI",Arial;color:#101828}.rw .e{border-left:3px solid #D5B600;padding-left:10px;margin:6px 0;white-space:pre-wrap}
.msg{font-size:13px;border-radius:10px;padding:8px 12px}.msg.ok{background:#ECFDF3;color:#067647;font-weight:600}.msg.err{background:#FEF3F2;color:#B42318;font-weight:600}
.btn{all:unset;box-sizing:border-box;flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:42px;padding:0 18px;white-space:nowrap;cursor:pointer;border-radius:10px;border:1px solid #d0d5dd;font:700 14px/1 "Segoe UI",Arial,sans-serif;background:#fff;color:#101828;box-shadow:0 1px 2px rgba(16,24,40,.06)}
.btn:hover{background:#f9fafb}.btn.p{background:#FFF500;border-color:#e3cf00;color:#000}.btn.p:hover{background:#f5e900}.btn.gh{border-color:transparent;background:transparent;box-shadow:none;color:#475467}.btn[disabled]{opacity:.5;cursor:default}`;
// Isi kontainer dengan isian evaluasi untuk dokumen d. Kembalikan {save()}.
function evalForm(box,d,{suggest,auto}={}){
 let status='';
 box.innerHTML=`<div><div class="lb">Keterangan</div><div class="seg"><button type="button" class="y" data-s="Setuju">✓ Setuju</button><button type="button" class="t" data-s="Tolak">✕ Tolak</button></div></div>
 <div><div class="lb">Uraian</div><textarea class="ur" placeholder="Tulis catatan evaluasi dokumen ini…"></textarea>
 <div class="qc">${suggest?`<button type="button" class="ai" data-sg="1">✦ ${esc(suggest.label)}</button>`:''}${CHIPS.map((c,i)=>`<button type="button" data-c="${i}">+ ${esc(c[0])}</button>`).join('')}</div></div>
 <div class="rw"><h4>Riwayat Catatan</h4><div class="rl">Memuat…</div></div><div class="msg" hidden></div>`;
 const ta=box.querySelector('.ur'),msg=box.querySelector('.msg');
 const setStatus=s=>{status=s;box.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s===s));};
 const add=t=>{ta.value=ta.value.trim()?ta.value.trim()+'\n'+t:t;ta.focus();};
 box.addEventListener('click',e=>{
  const s=e.target.closest('[data-s]');if(s){setStatus(s.dataset.s);return;}
  const c=e.target.closest('[data-c]');if(c){const x=CHIPS[+c.dataset.c];add(x[2]);if(!status||x[1]==='Setuju')setStatus(x[1]);return;}
  if(e.target.closest('[data-sg]')){add(suggest.text);if(suggest.status&&!status)setStatus(suggest.status);}
 });
 const st=pageStatus(d);
 loadForm(d).then(f=>{const rl=box.querySelector('.rl');rl.innerHTML=f.riwayat.length?f.riwayat.map(t=>`<div class="e">${esc(t)}</div>`).join(''):(st.text?`<div class="e">${esc(st.text)}</div>`:'Belum ada catatan.');})
  .catch(e=>{box.querySelector('.rl').textContent=st.text||('Riwayat tidak terbaca: '+e.message);});
 // Dibuka dengan isian otomatis (mis. Kesimpulan Cek Lokasi Sumur): uraian & keterangan langsung terisi, evaluator tinggal memeriksa.
 if(auto&&suggest){ta.value=suggest.text;if(suggest.status)setStatus(suggest.status);box.querySelector('[data-sg]')?.remove();}
 return {
  async save(){
   msg.hidden=true;
   if(!status){msg.hidden=false;msg.className='msg err';msg.textContent='Pilih Setuju atau Tolak terlebih dahulu.';return false;}
   if(!clean(ta.value)){msg.hidden=false;msg.className='msg err';msg.textContent='Uraian wajib diisi.';ta.focus();return false;}
   try{const ok=await saveEval(d,status,ta.value);msg.hidden=false;msg.className='msg ok';msg.textContent='✓ '+ok+' ('+status+')';return true;}
   catch(e){msg.hidden=false;msg.className='msg err';msg.textContent=e.message;return false;}
  },
  get status(){return status;}
 };
}

// ---------------- Pop up Evaluasi Dokumen (semua persyaratan) ----------------
const CSS_POP=`:host{all:initial}*{box-sizing:border-box}
.back{position:fixed;inset:0;z-index:2147483600;background:rgba(16,24,40,.5);display:flex;align-items:center;justify-content:center;padding:14px;font:14px/1.45 "Segoe UI",Arial,sans-serif;color:#101828}
.m{width:min(1400px,100%);height:min(900px,100%);min-width:0;background:#fff;border-radius:18px;border-top:7px solid #FFF500;box-shadow:0 30px 90px rgba(0,0,0,.4);display:grid;grid-template-rows:auto 1fr auto;overflow:hidden}
.hd{display:flex;align-items:center;gap:16px;padding:14px 22px;border-bottom:1px solid #eaecf0}.hd img{height:38px}.hd h2{margin:0;font:800 21px/1.2 "Segoe UI",Arial}.hd .sub{font-size:13px;color:#475467;margin-top:2px}
.prog{margin-left:auto;display:flex;align-items:center;gap:10px;font-size:13px;color:#475467;white-space:nowrap}.bar{width:170px;height:8px;border-radius:99px;background:#eaecf0;overflow:hidden;display:flex}.bar i{display:block;height:100%}
.x{all:unset;cursor:pointer;font-size:24px;color:#667085;padding:4px 10px;border-radius:8px}.x:hover{background:#f2f4f7}
.bd{display:grid;grid-template-columns:300px minmax(0,1fr) 430px;grid-template-rows:minmax(0,1fr);min-height:0;min-width:0}.bd>*{min-width:0;min-height:0}
.ls{border-right:1px solid #eaecf0;overflow:auto;background:#fcfcfd}.lsh{padding:12px 16px;font-size:11px;font-weight:800;letter-spacing:.07em;color:#6b6413;text-transform:uppercase}
.it{display:flex;gap:11px;padding:11px 16px;border-bottom:1px solid #f2f4f7;cursor:pointer}.it:hover{background:#f9fafb}.it.on{background:#FFFBD6;box-shadow:inset 4px 0 0 #000}
.it .n{width:26px;height:26px;border-radius:8px;background:#f2f4f7;display:grid;place-items:center;font-weight:800;font-size:12.5px;flex:none}.it.on .n{background:#000;color:#FFF500}.it b{font-size:13px;font-weight:600;line-height:1.35;display:block}
.mt{display:flex;gap:6px;align-items:center;margin-top:5px}.mt em{font-style:normal;font-size:11px;color:#B42318}.ch{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:#f2f4f7;color:#475467}.ch.Setuju{background:#DCFAE6;color:#067647}.ch.Tolak{background:#FEE4E2;color:#B42318}.ch.ada{background:#EFF8FF;color:#175CD3}
.vw{background:#2f3337;display:grid;grid-template-rows:auto minmax(0,1fr);grid-template-columns:minmax(0,1fr);min-height:0;overflow:hidden}.tb{display:flex;gap:8px;align-items:center;padding:9px 12px;background:#24272a;color:#e4e7ec;font-size:13px}
.tb button{all:unset;cursor:pointer;background:#3a3f44;border-radius:8px;padding:6px 11px;font-weight:700;white-space:nowrap;flex:none;color:#e4e7ec}.tb button:hover{background:#4a5056}.tb .tt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cv{position:relative;min-height:0;overflow:hidden}.cv iframe{position:absolute;inset:0}.cv iframe{width:100%;height:100%;border:0;background:#525659}.cv .note{position:absolute;inset:0;display:grid;place-items:center;color:#d0d5dd;text-align:center;padding:30px}
.fm{padding:16px 22px;overflow-y:auto;overflow-x:hidden;display:flex;flex-direction:column;gap:14px}.jd{font-size:12px;color:#667085;font-weight:700;text-transform:uppercase;letter-spacing:.05em}.jt{font-weight:800;font-size:16px;margin-top:3px}
.ft{display:flex;align-items:center;gap:10px;padding:12px 22px;border-top:1px solid #eaecf0;background:#fcfcfd}.btn.ks{border:2px solid #111;font-weight:800}.it{transition:background .2s,box-shadow .2s}.bar i{transition:width .5s cubic-bezier(.2,.9,.3,1)}.cv iframe{animation:fin .35s ease-out}.co{border:1px solid #b9e6f2;background:#f0fbfe;border-radius:12px;padding:10px 13px;display:flex;flex-direction:column;gap:8px}.coh{font-weight:800;font-size:13px;color:#0b4f66}.coh span{display:block;font-weight:600;font-size:11.5px;color:#3f6f80}.cg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cl{display:block;font-size:11.5px;font-weight:700;color:#475467;margin-bottom:3px}.cv2{font:700 14px/1.3 Consolas,"Segoe UI",monospace;color:#101828;background:#fff;border:1px solid #d5eef5;border-radius:8px;padding:6px 9px;user-select:all;word-break:break-all}.cw{font-size:12px;font-weight:700;color:#B54708;background:#FFFAEB;border:1px solid #FEDF89;border-radius:8px;padding:6px 9px}.cb{display:flex;gap:8px;flex-wrap:wrap}.cbtn{all:unset;cursor:pointer;font:700 12px "Segoe UI",Arial;color:#0b4f66;border:1px solid #9fd8e8;background:#fff;border-radius:99px;padding:4px 11px;transition:background .15s}.cbtn:hover{background:#d9f2fa}.kgk{all:unset;cursor:pointer;display:flex;align-items:center;gap:10px;border:2px solid #0f6e8c;background:#effafd;color:#0b4f66;border-radius:12px;padding:10px 14px;font:800 14px "Segoe UI",Arial;transition:transform .15s,background .15s}.kgk:hover{background:#d9f2fa;transform:translateY(-1px)}.kgk small{display:block;font-weight:600;font-size:12px;color:#3f6f80}@keyframes fin{from{opacity:0}to{opacity:1}}@keyframes fout{to{opacity:0}}@keyframes pin{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}@keyframes pout{to{opacity:0;transform:translateY(10px) scale(.98)}}@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@keyframes pop{0%{transform:scale(.6)}60%{transform:scale(1.15)}100%{transform:scale(1)}}.back{animation:fin .2s ease-out}.back .m{animation:pin .32s cubic-bezier(.2,.9,.3,1)}.back.out{animation:fout .18s ease-in forwards}.back.out .m{animation:pout .18s ease-in forwards}.rise{animation:rise .28s cubic-bezier(.2,.9,.3,1) both}.btn,.seg button,.qc button,.tb button,.tl button{transition:transform .15s,background .15s,border-color .15s,box-shadow .15s}.btn:not([disabled]):hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(16,24,40,.12)}.btn:not([disabled]):active,.seg button:active,.qc button:active{transform:scale(.97)}.seg button.on{animation:pop .3s ease-out}.ch.new{animation:pop .45s ease-out}@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}.ft .nt{flex:1;min-width:0;font-size:13px;color:#667085}
${CSS_EVAL}`;
const LOGO='data:image/png;base64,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';
let popupOpen=false;
// Tombol Cek Gambar Konstruksi untuk persyaratan gambar konstruksi / laporan teknis (bila script-nya terpasang, bukan Dewatering).
const canKgk=d=>document.documentElement.hasAttribute('data-aira-kgk')&&!/dewatering/i.test(labeled('Jenis Izin'))&&/konstruksi|laporan\s+teknis/i.test(d.title);
// Sembunyikan panel AIRA selama pop up terbuka agar tidak menutupi isian.
let hidCount=0;const hidePanel=on=>{const pn=document.getElementById('inline-rekan-tools-panel');hidCount=Math.max(0,hidCount+(on?1:-1));if(pn)pn.style.visibility=hidCount?'hidden':'';};
async function openPopup(){
 if(popupOpen)return;
 const docs=listDocs();
 if(!docs.length){await AIRA_MODAL.alert('Tombol Evaluasi pada Dokumen Persyaratan tidak ditemukan di halaman ini. Buka bagian Dokumen Persyaratan permohonan, lalu coba lagi.',{title:'Belum tersedia',tone:'info',source:SOURCE});return;}
 try{evalUrl();}catch(e){await AIRA_MODAL.error(e.message,{source:SOURCE});return;}
 popupOpen=true;hidePanel(true);
 const host=document.createElement('div');document.body.append(host);const root=host.attachShadow({mode:'open'});
 const idOss=labeled('ID Izin (OSS)').replace(/^-+$/,''),tracking=labeled('Nomor Tracking');
 const subOf=nm=>[nm,idOss?'ID '+idOss:'',tracking?'Tracking '+tracking:'',labeled('Jenis Izin')].filter(Boolean).map(esc).join(' · ');const sub=subOf('');
 root.innerHTML=`<style>${CSS_POP}</style><div class="back"><div class="m" role="dialog" aria-label="Evaluasi Dokumen Persyaratan">
 <div class="hd"><img src="${LOGO}" alt="Kementerian ESDM"><div><h2>Evaluasi Dokumen Persyaratan</h2><div class="sub">${sub}</div></div><div class="prog"><div class="bar"></div><span class="pt"></span></div><button class="x" data-a="close" title="Tutup">✕</button></div>
 <div class="bd"><div class="ls"><div class="lsh">Persyaratan (${docs.length})</div><div class="items"></div></div>
 <div class="vw"><div class="tb"><button data-a="prev">‹ Sebelumnya</button><span class="tt"></span><button data-a="tab">↗ Tab baru</button><button data-a="next">Berikutnya ›</button></div><div class="cv"></div></div>
 <div class="fm"><div><div class="jd">Jenis Dokumen</div><div class="jt"></div></div><div class="cow"></div><div class="skw"></div><div class="kgkw"></div><div class="ev" style="display:flex;flex-direction:column;gap:14px"></div></div></div>
 <div class="ft"><span class="nt">Catatan tersimpan langsung ke INLINE setiap kali Simpan diklik, sama seperti tombol Evaluasi.</span><button class="btn gh" data-a="close">Tutup</button><button class="btn ks" data-a="kes" title="Pilih catatan persyaratan yang dimasukkan ke Kesimpulan Evaluasi">📋 Kesimpulan evaluasi</button><button class="btn" data-a="save">Simpan</button><button class="btn p" data-a="savenext">Simpan &amp; berikutnya →</button></div>
 </div></div>`;
 const $=s=>root.querySelector(s);
 companyName().then(nm=>{if(nm)$('.hd .sub').innerHTML='<b style="color:#101828">'+esc(nm)+'</b> · '+subOf('');renderCoord();}).catch(()=>{});
 // Koordinat isian pemohon: hanya satu baris status; pencocokan dilakukan lewat tombol Cocokkan Koordinat (script Cek Gambar Konstruksi).
 const cocokRec=()=>{try{return JSON.parse(localStorage.getItem('aira-cocok:'+(labeled('Nomor Tracking')||location.pathname))||'null');}catch{return null;}};
 const docKoord=d=>d&&/geotag|foto|dokumentasi|sipa/i.test(d.title);
 function renderCoord(){
  const box=$('.cow');const c=FRAME.coord;if(!box)return;if(!c||!(c.lat||c.lng)){box.innerHTML='';return;}
  const num=v=>(String(v).match(/-?\d+(?:\.\d+)?/)||[''])[0],r=cocokRec(),d=docs[cur];
  // Koordinat yang dipakai: hasil penyesuaian dengan foto geotagging (bila sudah dicocokkan); isian pemohon hanya pembanding.
  const pakaiGeo=!!(r?.geo&&num(r.geo.lat)&&num(r.geo.lng)),la=num(pakaiGeo?r.geo.lat:c.lat),lo=num(pakaiGeo?r.geo.lng:c.lng);
  const st=r?.status==='sesuai'?['#ecfdf3','#067647','✓ sesuai foto geotagging'+(r.perpanjangan?' & SIPA Lama':'')]:r?.status==='kembali'?['#fef3f2','#b42318','⚠ tidak sesuai — dikembalikan']:['#fffaeb','#93370d','belum dicocokkan'];
  box.innerHTML=`<div class="co" style="border-color:${st[1]}33;background:${st[0]}"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b>📍 ${pakaiGeo?'Koordinat sumur (sesuai foto geotagging)':'Koordinat sumur (isian pemohon)'}</b><span style="font:600 14px Consolas,monospace">${esc(la||'—')}, ${esc(lo||'—')}</span><span style="color:${st[1]};font-weight:700">${st[2]}</span></div>${pakaiGeo?`<div style="font-size:12px;color:#667085;margin-top:4px">Isian pemohon (pembanding): ${esc(num(c.lat))}, ${esc(num(c.lng))}${r.feSama?' · form evaluator INLINE sudah disesuaikan':' · <b style="color:#b54708">form evaluator INLINE belum disimpan dengan koordinat ini</b>'}</div>`:''}<div class="cb"><button type="button" class="cbtn" data-copy="${esc(la+', '+lo)}">Salin koordinat</button>${la&&lo?`<a class="cbtn" href="https://www.google.com/maps?q=${encodeURIComponent(la+','+lo)}" target="_blank" rel="noopener">Google Maps ↗</a>`:''}<button type="button" class="cbtn" data-a="cocok" style="${docKoord(d)?'background:#FFF500;border-color:#e3cf00;':''}font-weight:800">📍 ${r&&r.status!=='belum'?'Cocokkan ulang…':'Cocokkan koordinat…'}</button></div></div>`;
 }
 const session={};let cur=0,form=null;
 const state=d=>session[d.id]||pageStatus(d).state;
 function renderList(){
  $('.items').innerHTML=docs.map((d,i)=>{const s=state(d);const chip=s==='Setuju'?'<span class="ch Setuju">✓ Setuju</span>':s==='Tolak'?'<span class="ch Tolak">✕ Tolak</span>':s==='ada'?'<span class="ch ada">Ada catatan</span>':'<span class="ch">Belum</span>';
   return `<div class="it${i===cur?' on':''}" data-i="${i}"><span class="n">${d.no}</span><div><b>${esc(d.title)}</b><div class="mt">${chip}${d.required?'<em>*wajib</em>':''}</div></div></div>`;}).join('');
  const n=docs.filter(d=>state(d)).length,ok=docs.filter(d=>state(d)==='Setuju').length,no=docs.filter(d=>state(d)==='Tolak').length,other=n-ok-no;
  $('.bar').innerHTML=`<i style="width:${ok/docs.length*100}%;background:#12B76A"></i><i style="width:${no/docs.length*100}%;background:#F04438"></i><i style="width:${other/docs.length*100}%;background:#53B1FD"></i>`;
  $('.pt').textContent=n+' dari '+docs.length+' dievaluasi';
 }
 // Laporan Pendahuluan: tampilkan skala usaha + debit rencana pemohon (dari script Cek Lokasi Sumur) dan apakah dokumen ini wajib.
 // Wajib untuk Mikro/Kecil dengan debit > 10 m3/hari, serta untuk Menengah & Besar.
 let skalaInfo=null,skalaP=null;
 const mintaSkala=()=>skalaP||(skalaP=new Promise(res=>{const nonce=crypto.randomUUID();
  const h=e=>{if(e.origin!==location.origin||e.data?.kind!=='AIRA_SKALA_HASIL'||e.data.nonce!==nonce)return;clearTimeout(t);window.removeEventListener('message',h);res(e.data);};
  const t=setTimeout(()=>{window.removeEventListener('message',h);skalaP=null;res({error:'Script Cek Lokasi Sumur (v1.69 ke atas) tidak merespons.'});},60000);
  window.addEventListener('message',h);window.postMessage({kind:'AIRA_SKALA_REQ',nonce},location.origin);}));
 function renderSkala(d){
  const box=$('.skw');if(!box)return;if(!/laporan\s+pendahuluan/i.test(d?.title||'')){box.innerHTML='';return;}
  const tampil=r=>{if(docs[cur]!==d)return;
   if(!r){box.innerHTML='<div class="co" style="background:#f9fafb;border-color:#eaecf0">📊 Membaca skala usaha &amp; debit rencana…</div>';return;}
   const sk=r.skala||'',num=parseFloat((String(r.rencana||'').match(/\d[\d.,]*/)||[''])[0].replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.')),deb=Number.isFinite(num)?num:null;
   const umk=/mikro|kecil/i.test(sk),mb=/menengah|besar/i.test(sk);
   const v=mb?['wajib','Wajib — skala usaha '+sk]:umk&&deb!==null?(deb>10?['wajib','Wajib — '+sk+' dengan debit > 10 m³/hari']:['tidak','Tidak wajib — '+sk+' dengan debit ≤ 10 m³/hari']):['cek','Periksa manual — '+(sk?'debit rencana belum terbaca':'skala usaha belum terbaca')];
   const col=v[0]==='wajib'?['#fffaeb','#b54708']:v[0]==='tidak'?['#ecfdf3','#067647']:['#f9fafb','#475467'];
   box.innerHTML=`<div class="co" style="background:${col[0]};border-color:${col[1]}55"><div style="display:flex;gap:14px;flex-wrap:wrap;align-items:baseline"><span>📊 Skala usaha: <b>${esc(sk||'—')}</b></span><span>Debit rencana pemohon: <b>${deb!==null?esc(deb.toLocaleString('id-ID'))+' m³/hari':'—'}</b></span></div><div style="margin-top:6px;font-weight:800;color:${col[1]}">${esc(v[1])}</div>${r.error?`<div style="font-size:12px;color:#667085;margin-top:4px">${esc(r.error)}</div>`:''}<div style="font-size:11.5px;color:#667085;margin-top:4px">Laporan Pendahuluan wajib untuk Mikro/Kecil dengan debit &gt; 10 m³/hari serta Menengah &amp; Besar.</div></div>`;};
  if(skalaInfo&&!skalaInfo.error){tampil(skalaInfo);return;}
  // Langsung dari hasil yang sudah dihitung Cek Lokasi Sumur (pramuat saat halaman dibuka / klik Cek Lokasi).
  try{const c=JSON.parse(localStorage.getItem('aira-skala:'+(labeled('Nomor Tracking')||location.pathname))||'null');if(c&&(c.skala||c.rencana)){skalaInfo=c;tampil(c);return;}}catch{}
  tampil(null);mintaSkala().then(r=>{skalaInfo=r;tampil(r);});
 }
 // Pramuat skala usaha bila ada dokumen Laporan Pendahuluan
 if(docs.some(x=>/laporan\s+pendahuluan/i.test(x.title))){let ada=false;try{ada=!!localStorage.getItem('aira-skala:'+(labeled('Nomor Tracking')||location.pathname));}catch{}if(!ada)mintaSkala().then(r=>{if(!r.error)skalaInfo=r;});}
 async function show(i){
  cur=(i+docs.length)%docs.length;const d=docs[cur];renderList();
  $('.tt').textContent=d.no+' / '+docs.length+' · '+d.title;$('.jt').textContent=d.title;
  $('.cv').innerHTML='<div class="note">Membuka dokumen…</div>';
  $('.fm').classList.remove('rise');void $('.fm').offsetWidth;$('.fm').classList.add('rise');
  const kg=$('.kgkw');kg.innerHTML=canKgk(d)?'<button class="kgk" data-a="kgk"><span style="font-size:20px">▤</span><span>Cek Gambar Konstruksi<small>Cocokkan gambar dengan Data Teknis, lalu isi otomatis</small></span></button>':'';
  renderCoord();renderSkala(d);
  {const r=cocokRec();form=evalForm($('.ev'),d,docKoord(d)&&r?.narasi&&r.status!=='belum'?{suggest:{label:'Pakai hasil Cocokkan Koordinat'+(r.status==='kembali'?' (Tolak)':''),text:r.narasi,status:r.status==='kembali'?'Tolak':'Setuju'}}:{});}
  try{const f=await loadForm(d);if(docs[cur]!==d)return;$('.cv').innerHTML=f.pdf?`<iframe src="${esc(f.pdf)}" title="${esc(d.title)}"></iframe>`:'<div class="note">Pratinjau dokumen tidak tersedia. Gunakan ↗ Tab baru.</div>';}
  catch(e){if(docs[cur]===d)$('.cv').innerHTML=`<div class="note">${esc(e.message)}</div>`;}
 }
 const close=()=>{if(!popupOpen)return;popupOpen=false;hidePanel(false);document.removeEventListener('keydown',onKey,true);root.querySelector('.back')?.classList.add('out');setTimeout(()=>host.remove(),190);};
 const onKey=e=>{if(e.key==='Escape'&&host.style.display!=='none'&&!document.querySelector('[data-aira-eval]')){e.stopPropagation();close();}};document.addEventListener('keydown',onKey,true);
 root.addEventListener('click',async e=>{
  const cp=e.target.closest('[data-copy]');if(cp){try{await navigator.clipboard.writeText(cp.dataset.copy);cp.textContent='Tersalin ✓';setTimeout(()=>cp.textContent='Salin koordinat',1500);}catch{}return;}
  const it=e.target.closest('.it');if(it){show(+it.dataset.i);return;}
  const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
  if(a==='close')close();
  if(a==='kes'){openKesimpulan(docs,close);return;}
  if(a==='kgk'||a==='cocok'){
   const d=docs[cur];host.style.display='none';hidePanel(false);
   const back=e2=>{if(e2.source!==window||e2.origin!==location.origin||e2.data?.kind!=='AIRA_KGK_CLOSED')return;window.removeEventListener('message',back);
    if(!popupOpen)return;host.style.display='';hidePanel(true);const mm=$('.m');mm.style.animation='none';void mm.offsetWidth;mm.style.animation='';renderList();show(cur);};
   window.addEventListener('message',back);
   window.postMessage({kind:a==='cocok'?'AIRA_COCOK_OPEN':'AIRA_KGK_OPEN',docId:d.viewId,from:'evd'},location.origin);return;}
  if(a==='prev')show(cur-1);if(a==='next')show(cur+1);
  if(a==='tab'){const d=docs[cur];try{const f=await loadForm(d);if(f.pdf)window.open(f.pdf,'_blank');}catch(err){AIRA_MODAL.error(err.message,{source:SOURCE});}}
  if(a==='save'||a==='savenext'){
   const b=e.target.closest('button');b.disabled=true;const d=docs[cur];
   const ok=await form.save();b.disabled=false;
   if(ok){session[d.id]=form.status;renderList();root.querySelector(`.it[data-i="${cur}"] .ch`)?.classList.add('new');
    if(a==='savenext'){const next=docs.findIndex((x,k)=>k>cur&&!state(x));const n2=next>=0?next:docs.findIndex(x=>!state(x));if(n2>=0)setTimeout(()=>show(n2),500);else setTimeout(()=>AIRA_MODAL.alert('Semua persyaratan sudah memiliki catatan evaluasi.',{title:'Selesai',tone:'ok',source:SOURCE}),400);}}
  }
 });
 const first=docs.findIndex(d=>!pageStatus(d).state);show(first>=0?first:0);
}

// ---------------- Pilih catatan untuk Kesimpulan Evaluasi ----------------
const CSS_KES=`:host{all:initial}*{box-sizing:border-box}
.back{position:fixed;inset:0;z-index:2147483640;background:rgba(16,24,40,.45);display:flex;align-items:center;justify-content:center;padding:24px;font:14px/1.45 "Segoe UI",Arial,sans-serif;color:#101828}
.m{width:min(1180px,100%);height:min(820px,100%);background:#fff;border-radius:18px;border-top:7px solid #FFF500;box-shadow:0 30px 90px rgba(0,0,0,.45);display:grid;grid-template-rows:auto auto 1fr auto;overflow:hidden}
.hd{display:flex;align-items:center;gap:14px;padding:14px 22px;border-bottom:1px solid #eaecf0}.hd h2{margin:0;font:800 20px/1.2 "Segoe UI",Arial}.hd .sub{font-size:13px;color:#475467;margin-top:2px}
.x{all:unset;margin-left:auto;cursor:pointer;font-size:24px;color:#667085;padding:4px 10px;border-radius:8px}.x:hover{background:#f2f4f7}
.tl{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 22px;border-bottom:1px solid #eaecf0;background:#fcfcfd;font-size:13px;color:#475467}
.tl button{all:unset;cursor:pointer;border:1px solid #d0d5dd;border-radius:99px;padding:4px 12px;font:700 12.5px "Segoe UI",Arial;background:#fff;color:#101828}.tl button:hover{background:#f2f4f7}.tl .cnt{margin-left:auto;font-weight:700;color:#101828}
.bd{display:grid;grid-template-columns:minmax(0,1fr) 430px;grid-template-rows:minmax(0,1fr);min-height:0;min-width:0}.bd>*{min-width:0;min-height:0}
.ls{overflow:auto;padding:14px 22px;display:flex;flex-direction:column;gap:12px;border-right:1px solid #eaecf0}
.dc{flex:none;border:1px solid #eaecf0;border-radius:14px;overflow:hidden}.dh{display:flex;gap:10px;align-items:center;padding:9px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0}
.dh .n{width:24px;height:24px;border-radius:7px;background:#000;color:#FFF500;display:grid;place-items:center;font-weight:800;font-size:12px;flex:none}.dh b{font-size:13.5px;flex:1}
.ch{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:#f2f4f7;color:#475467;white-space:nowrap}.ch.Setuju{background:#DCFAE6;color:#067647}.ch.Tolak{background:#FEE4E2;color:#B42318}
.en{display:flex;gap:11px;padding:10px 14px;border-top:1px solid #f2f4f7;cursor:pointer}.en:first-of-type{border-top:0}.en:hover{background:#fcfcfd}.en.on{background:#FFFBD6}
.en input{width:18px;height:18px;margin:2px 0 0;accent-color:#000;flex:none;cursor:pointer}.en .w{font-size:12px;color:#667085;display:flex;gap:6px;align-items:center;flex-wrap:wrap}.en .t{white-space:pre-wrap;font-size:13.5px;margin-top:3px}
.em{padding:10px 14px;font-size:13px;color:#98A2B3;font-style:italic}.old{all:unset;cursor:pointer;display:block;padding:6px 14px 9px;font:700 12px "Segoe UI",Arial;color:#175CD3}
.pv{padding:14px 20px;display:flex;flex-direction:column;gap:10px;min-height:0;background:#fcfcfd}.lb{font-size:13px;font-weight:800}
.op{display:flex;flex-direction:column;gap:5px;font-size:13px}.op label{display:flex;gap:7px;align-items:center;cursor:pointer}.op input{accent-color:#000}
textarea{flex:1;min-height:160px;width:100%;border:1px solid #d0d5dd;border-radius:10px;padding:10px 12px;font:13.5px/1.5 "Segoe UI",Arial;resize:none;outline:0;color:#101828;background:#fff}textarea:focus{border-color:#c4b500;box-shadow:0 0 0 3px rgba(255,245,0,.35)}
.hint{font-size:12px;color:#667085}
.ft{display:flex;align-items:center;gap:10px;padding:12px 22px;border-top:1px solid #eaecf0;background:#fcfcfd}.ft .nt{flex:1;min-width:0;font-size:13px;color:#667085}
.btn{all:unset;box-sizing:border-box;flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:42px;padding:0 18px;white-space:nowrap;cursor:pointer;border-radius:10px;border:1px solid #d0d5dd;font:700 14px/1 "Segoe UI",Arial,sans-serif;background:#fff;color:#101828}
.btn.p{background:#FFF500;border-color:#e3cf00;color:#000}.btn.p:hover{background:#f5e900}.btn.gh{border-color:transparent;background:transparent;color:#475467}.btn[disabled]{opacity:.5;cursor:default}.en{transition:background .2s}.dc{animation:rise .3s cubic-bezier(.2,.9,.3,1) both}@keyframes fin{from{opacity:0}to{opacity:1}}@keyframes fout{to{opacity:0}}@keyframes pin{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}@keyframes pout{to{opacity:0;transform:translateY(10px) scale(.98)}}@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}@keyframes pop{0%{transform:scale(.6)}60%{transform:scale(1.15)}100%{transform:scale(1)}}.back{animation:fin .2s ease-out}.back .m{animation:pin .32s cubic-bezier(.2,.9,.3,1)}.back.out{animation:fout .18s ease-in forwards}.back.out .m{animation:pout .18s ease-in forwards}.rise{animation:rise .28s cubic-bezier(.2,.9,.3,1) both}.btn,.seg button,.qc button,.tb button,.tl button{transition:transform .15s,background .15s,border-color .15s,box-shadow .15s}.btn:not([disabled]):hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(16,24,40,.12)}.btn:not([disabled]):active,.seg button:active,.qc button:active{transform:scale(.97)}.seg button.on{animation:pop .3s ease-out}.ch.new{animation:pop .45s ease-out}@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
function kesEditor(){
 const ed=window.tinymce?.get?.('editorKesimpulan');
 const ta=document.getElementById('editorKesimpulan');
 return {ok:!!(ed||ta),get:()=>ed?ed.getContent():(ta?.value||''),set:h=>{if(ed)ed.setContent(h);else if(ta)ta.value=h;}};
}
const plainOf=h=>{const d=document.createElement('div');d.innerHTML=h;return clean(d.textContent);};
let kesOpen=false;
async function openKesimpulan(docs,closeParent){
 if(kesOpen)return;
 const trig=document.querySelector('[data-bs-target="#modalKesimpulanEvaluasi"]');
 if(!kesEditor().ok&&!trig){AIRA_MODAL.alert('Bagian Kesimpulan Evaluasi tidak ditemukan di halaman ini.',{title:'Belum tersedia',tone:'info',source:SOURCE});return;}
 kesOpen=true;
 const host=document.createElement('div');host.setAttribute('data-aira-eval','1');document.body.append(host);const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>${CSS_KES}</style><div class="back"><div class="m" role="dialog" aria-label="Kesimpulan Evaluasi">
 <div class="hd"><div><h2>📋 Kesimpulan Evaluasi</h2><div class="sub">Centang catatan persyaratan yang mau dimasukkan ke Catatan Kesimpulan INLINE.</div></div><button class="x" data-a="close" title="Kembali">✕</button></div>
 <div class="tl">Pilih cepat: <button data-q="last">Catatan terakhir semua</button><button data-q="tolak">Hanya yang Tolak</button><button data-q="none">Kosongkan</button><span class="cnt"></span></div>
 <div class="bd"><div class="ls"></div><div class="pv"><div class="lb">Pratinjau kesimpulan</div>
 <div class="op"><label><input type="checkbox" data-o="title" checked> Tulis nama persyaratan</label><label><input type="checkbox" data-o="status" checked> Tulis Setuju/Tolak</label></div>
 <textarea class="out" spellcheck="false"></textarea><div class="hint">Teks ini bisa diedit sebelum dimasukkan.</div>
 <div class="op"><label><input type="radio" name="md" value="add" checked> Tambahkan di bawah isi kesimpulan yang ada</label><label><input type="radio" name="md" value="rep"> Ganti isi kesimpulan</label><span class="hint cur"></span></div></div></div>
 <div class="ft"><span class="nt">Belum tersimpan: setelah dimasukkan, periksa lalu klik <b>Simpan</b> di jendela Kesimpulan Evaluasi INLINE.</span><button class="btn gh" data-a="close">Kembali</button><button class="btn p" data-a="put">Masukkan ke Kesimpulan →</button></div></div></div>`;
 const $=s=>root.querySelector(s),ls=$('.ls'),out=$('.out');
 const cur=plainOf(kesEditor().get());$('.cur').textContent='Isi kesimpulan saat ini: '+(cur?cur.length+' karakter':'kosong');
 const data=docs.map(d=>({d,entries:null,err:''}));const pick=new Set();let edited=false;const showOld=new Set();
 const key=(i,j)=>i+':'+j;
 const entriesOf=x=>{const e=x.entries||[];if(e.length)return e;const st=pageStatus(x.d);return st.text?[{who:'',when:'',status:st.state==='ada'?'':st.state,text:st.text}]:[];};
 // INLINE menampilkan catatan terbaru paling atas; catatan terakhir = urutan pertama.
 function render(){
  ls.innerHTML=data.map((x,i)=>{const e=entriesOf(x);const st=e[0]?.status||pageStatus(x.d).state;
   const chip=st==='Setuju'?'<span class="ch Setuju">✓ Setuju</span>':st==='Tolak'?'<span class="ch Tolak">✕ Tolak</span>':e.length?'<span class="ch">Ada catatan</span>':'<span class="ch">Belum</span>';
   const shown=showOld.has(i)?e:e.slice(0,1);
   const body=x.entries==null&&!x.err?'<div class="em">Memuat catatan…</div>':!e.length?'<div class="em">Belum ada catatan evaluasi.</div>':
    shown.map((en,j)=>`<label class="en${pick.has(key(i,j))?' on':''}"><input type="checkbox" data-k="${key(i,j)}" ${pick.has(key(i,j))?'checked':''}><div><div class="w">${j===0?'<b>Terakhir</b>':'Sebelumnya'}${en.who?' · '+esc(en.who):''}${en.when?' · '+esc(en.when):''}${en.status?` <span class="ch ${en.status}">${en.status}</span>`:''}</div><div class="t">${esc(en.text)}</div></div></label>`).join('')+
    (e.length>1&&!showOld.has(i)?`<button class="old" data-old="${i}">Lihat ${e.length-1} catatan sebelumnya</button>`:'');
   return `<div class="dc"><div class="dh"><span class="n">${x.d.no}</span><b>${esc(x.d.title)}</b>${chip}</div>${body}</div>`;}).join('');
  $('.cnt').textContent=pick.size+' catatan dipilih';
  if(!edited)out.value=compose();
 }
 function compose(){
  const wT=$('[data-o=title]').checked,wS=$('[data-o=status]').checked;const lines=[];let n=0;
  data.forEach((x,i)=>{const e=entriesOf(x);const sel=e.filter((_,j)=>pick.has(key(i,j)));if(!sel.length)return;n++;
   sel.forEach((en,k)=>{const tl=en.text.split('\n');
    const lead=wT?(k===0?n+'. '+x.d.title+(wS&&en.status?' ('+en.status+')':'')+': ':''):(wS&&en.status?en.status+': ':'');
    lines.push(lead+tl[0]);tl.slice(1).forEach(l=>lines.push(l));});});
  return lines.join('\n');
 }
 const quick=q=>{pick.clear();data.forEach((x,i)=>{const e=entriesOf(x);if(!e.length)return;if(q==='last'||(q==='tolak'&&(e[0].status||pageStatus(x.d).state)==='Tolak'))pick.add(key(i,0));});edited=false;render();};
 const close=()=>{if(!kesOpen)return;kesOpen=false;document.removeEventListener('keydown',onKey,true);root.querySelector('.back')?.classList.add('out');setTimeout(()=>host.remove(),190);};
 const onKey=e=>{if(e.key==='Escape'){e.stopPropagation();close();}};document.addEventListener('keydown',onKey,true);
 out.addEventListener('input',()=>{edited=true;});
 root.addEventListener('change',e=>{
  const k=e.target.dataset.k;if(k){e.target.checked?pick.add(k):pick.delete(k);edited=false;render();return;}
  if(e.target.dataset.o){edited=false;render();}
 });
 root.addEventListener('click',e=>{
  const q=e.target.closest('[data-q]')?.dataset.q;if(q){quick(q);return;}
  const o=e.target.closest('[data-old]');if(o){showOld.add(+o.dataset.old);render();return;}
  const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
  if(a==='close')close();
  if(a==='put'){
   const txt=out.value.trim();if(!txt){AIRA_MODAL.alert('Belum ada catatan yang dipilih.',{title:'Kesimpulan kosong',tone:'info',source:SOURCE});return;}
   const ed=kesEditor(),rep=root.querySelector('[name=md]:checked').value==='rep';
   const html=txt.split('\n').map(l=>'<p>'+esc(l.trim())+'</p>').join('');
   ed.set(rep?html:(plainOf(ed.get())?ed.get()+html:html));
   close();closeParent?.();
   const modal=document.getElementById('modalKesimpulanEvaluasi');
   if(!modal?.classList.contains('show'))trig?.click();
   setTimeout(()=>document.getElementById('card_kesimpulan')?.scrollIntoView({block:'center'}),100);
  }
 });
 render();
 let left=data.length;const done=()=>{if(--left===0&&!pick.size)quick('last');};
 const queue=data.map((x,i)=>async()=>{try{x.entries=(await loadForm(x.d)).entries;}catch(err){x.err=err.message;x.entries=[];}render();done();});
 const worker=async()=>{while(queue.length)await queue.shift()();};
 await Promise.all([worker(),worker(),worker(),worker()]);
}

// ---------------- Panel samping untuk pop up AIRA lain ----------------
const CSS_SIDE=`:host{all:initial}*{box-sizing:border-box}
.pn{position:fixed;top:14px;right:14px;bottom:14px;width:min(460px,calc(100vw - 28px));z-index:2147483647;background:#fff;border-radius:18px;border-top:7px solid #FFF500;box-shadow:0 30px 90px rgba(0,0,0,.45);display:flex;flex-direction:column;font:14px/1.45 "Segoe UI",Arial,sans-serif;color:#101828;animation:in .25s cubic-bezier(.2,.9,.3,1)}
@keyframes in{from{transform:translateX(30px);opacity:0}to{transform:none;opacity:1}}
.ph{display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid #eaecf0}.ph b{font:800 17px "Segoe UI",Arial}.ph small{display:block;font-size:12px;color:#667085;font-weight:500}
.x{all:unset;margin-left:auto;cursor:pointer;font:700 13px "Segoe UI",Arial;color:#475467;border:1px solid #d0d5dd;border-radius:8px;padding:6px 10px}.x:hover{background:#f2f4f7}
.pb{flex:1;overflow:auto;padding:16px 18px;display:flex;flex-direction:column;gap:14px}
select.ds{width:100%;border:1px solid #d0d5dd;border-radius:10px;padding:9px 10px;font:600 13.5px "Segoe UI",Arial;background:#fff;color:#101828}
.pf{display:flex;justify-content:flex-end;gap:10px;padding:12px 18px;border-top:1px solid #eaecf0;background:#fcfcfd}
${CSS_EVAL}`;
let side=null;
function openSide(req){
 side?.remove();side=null;
 const docs=listDocs();
 if(!docs.length){AIRA_MODAL.alert('Tombol Evaluasi pada Dokumen Persyaratan tidak ditemukan di halaman ini.',{title:'Belum tersedia',tone:'info',source:SOURCE});return;}
 let pick=docs.find(d=>req.docId&&(d.viewId===String(req.docId)||d.id===String(req.docId)));
 if(!pick&&req.prefer){try{const re=new RegExp(req.prefer,'i');pick=docs.find(d=>re.test(d.title)&&!pageStatus(d).state)||docs.find(d=>re.test(d.title));}catch{}}
 pick=pick||docs.find(d=>!pageStatus(d).state)||docs[0];
 const host=document.createElement('div');host.setAttribute('data-aira-eval','1');document.body.append(host);side=host;const root=host.attachShadow({mode:'open'});
 const tag=d=>{const s=pageStatus(d).state;return s==='Setuju'?' — ✓ Setuju':s==='Tolak'?' — ✕ Tolak':s?' — ada catatan':' — belum dievaluasi';};
 root.innerHTML=`<style>${CSS_SIDE}</style><div class="pn" role="dialog" aria-label="Evaluasi dokumen"><div class="ph"><div><b>📝 Evaluasi dokumen</b><small>dari ${esc(req.source||'AIRA')}</small></div><button class="x" data-a="close">${esc(req.back||'✕ Tutup')}</button></div>
 <div class="pb"><div><div class="lb">Persyaratan yang dievaluasi</div><select class="ds">${docs.map(d=>`<option value="${d.id}" ${d===pick?'selected':''}>${d.no}. ${esc(d.title)}${tag(d)}</option>`).join('')}</select></div><div class="ev" style="display:flex;flex-direction:column;gap:14px"></div></div>
 <div class="pf"><button class="btn gh" data-a="close">Batal</button><button class="btn p" data-a="save">Simpan ke INLINE</button></div></div>`;
 let form=evalForm(root.querySelector('.ev'),pick,{suggest:req.suggest,auto:req.auto});
 root.querySelector('.ds').addEventListener('change',e=>{pick=docs.find(d=>d.id===e.target.value);form=evalForm(root.querySelector('.ev'),pick,{suggest:req.suggest,auto:req.auto});});
 const close=()=>{host.remove();if(side===host)side=null;document.removeEventListener('keydown',onKey,true);};
 const onKey=e=>{if(e.key==='Escape'&&side===host){e.stopPropagation();close();}};document.addEventListener('keydown',onKey,true);
 root.addEventListener('click',async e=>{
  const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
  if(a==='close')close();
  if(a==='save'){const b=e.target.closest('button');b.disabled=true;const ok=await form.save();b.disabled=false;
   if(ok){const o=root.querySelector(`.ds option[value="${pick.id}"]`);if(o)o.textContent=pick.no+'. '+pick.title+(form.status==='Setuju'?' — ✓ Setuju':' — ✕ Tolak');b.textContent='Tersimpan ✓';setTimeout(()=>{b.textContent='Simpan ke INLINE';},1800);}}
 });
}
window.addEventListener('message',e=>{
 if(e.source!==window||e.origin!==location.origin||e.data?.kind!=='AIRA_EVAL_OPEN')return;
 const d=e.data;
 openSide({source:clean(d.source).slice(0,60),docId:d.docId?String(d.docId):'',prefer:typeof d.prefer==='string'?d.prefer.slice(0,200):'',back:typeof d.back==='string'?d.back.slice(0,40):'',auto:d.auto===true,
  suggest:d.suggest&&typeof d.suggest.text==='string'?{label:clean(d.suggest.label).slice(0,60)||'Pakai saran',text:String(d.suggest.text).slice(0,4000),status:['Setuju','Tolak'].includes(d.suggest.status)?d.suggest.status:''}:null});
});

// ---------------- Tombol (diatur ke grup Evaluasi oleh Panel AIRA) ----------------
const button=document.createElement('button');button.type='button';button.textContent='Evaluasi Dokumen';
button.style.cssText='position:fixed;right:25px;bottom:500px;z-index:99999;background:#5b3cc4;color:white;padding:14px;border:0;border-radius:8px;cursor:pointer';
document.body.append(button);button.onclick=()=>openPopup();
// Hanya tampil bila halaman memiliki tombol Evaluasi dokumen (berlaku untuk semua jenis izin, termasuk Dewatering).
const vis=()=>{button.style.display=document.querySelector('#card_dokumenPersyaratan .evaluasiCatatan')?'':'none';};
vis();setTimeout(vis,1500);setTimeout(vis,4000);setInterval(vis,5000);
})();
