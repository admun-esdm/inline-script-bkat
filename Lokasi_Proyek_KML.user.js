// ==UserScript==
// @name         INLINE Unduh KML Lokasi Proyek
// @namespace    inline-rekan
// @version      1.70
// @description  Unduh KML dan cek koordinat sumur dalam poligon data_lokasi_proyek
// @match        https://ngantor.esdm.go.id/inline/internal/PermohonanIzinStaf/*
// @match        https://ngantor.esdm.go.id/inline/internal/PermohonanIzinPre/*
// @match        https://formgen-perizinan.esdm.go.id/*
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      formgen-perizinan.esdm.go.id
// @connect      server.arcgisonline.com
// @connect      mt0.google.com
// @connect      mt1.google.com
// @connect      mt2.google.com
// @connect      mt3.google.com
// @updateURL    https://raw.githubusercontent.com/admun-esdm/inline-script-bkat/main/Lokasi_Proyek_KML.user.js
// @downloadURL  https://raw.githubusercontent.com/admun-esdm/inline-script-bkat/main/Lokasi_Proyek_KML.user.js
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
const clean=s=>String(s??'').replace(/\s+/g,' ').trim();
const norm=s=>clean(s).toLowerCase().replace(/[^a-z0-9]/g,'');
const xml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function readLocations(doc){
 const found=[];
 for(const table of doc.querySelectorAll('table')){
  const rows=[...table.querySelectorAll('tr')].filter(r=>r.closest('table')===table);
  let columns=null;
  for(const row of rows){
   const cells=[...row.children].filter(c=>c.tagName==='TH'||c.tagName==='TD');
   const headers=cells.map(c=>norm(c.textContent));
   const index=headers.indexOf('datalokasiproyek');
   if(index>=0){columns={data:index,id:headers.indexOf('idproyeklokasi'),address:headers.indexOf('alamatusaha')};continue;}
   if(!columns || !cells[columns.data])continue;
   const cell=cells[columns.data];
   const input=cell.querySelector('textarea,input:not([type=hidden])');
   const raw=clean(input?input.value:cell.textContent);
   // Pertahankan baris kosong agar dapat dibedakan dari tabel yang belum ditemukan.
   found.push({raw,id:columns.id>=0?clean(cells[columns.id]?.textContent):'',address:columns.address>=0?clean(cells[columns.address]?.textContent):''});
  }
 }
 return found;
}
function noProjectData(raw){
 if(!clean(raw)||clean(raw)==='-')return true;
 let records;try{records=JSON.parse(raw);}catch{return false;}
 return Array.isArray(records)&&records.every(r=>r&&(!clean(r.lat_lng)||clean(r.lat_lng)==='-'));
}
function polygonPoints(raw){
 let records;try{records=JSON.parse(raw);}catch{throw Error('data_lokasi_proyek bukan JSON yang valid. Pastikan seluruh teks koordinat tampil.');}
 if(!Array.isArray(records))throw Error('data_lokasi_proyek harus berupa daftar titik.');
 const points=[];
 for(const [index,record] of records.entries()){
  if(record?.lat_lng == null || clean(record.lat_lng)==='' || clean(record.lat_lng)==='-')throw Error('Batas lokasi proyek belum lengkap: titik ke-'+(index+1)+' pada data_lokasi_proyek kosong atau berisi tanda -. Koordinat sumur tidak bermasalah karena pesan ini. Periksa data_lokasi_proyek; pengecekan memerlukan poligon lengkap dengan minimal tiga titik valid.');
  if(typeof record?.lat_lng!=='string')throw Error('Titik proyek tidak memiliki lat_lng.');
  const match=record.lat_lng.match(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*,\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*$/);
  if(!match)throw Error('Format koordinat harus bujur,lintang: '+record.lat_lng);
  const pair=[Number(match[1]),Number(match[2])];
  if(!pair.every(Number.isFinite)||Math.abs(pair[0])>180||Math.abs(pair[1])>90)throw Error('Koordinat di luar rentang bujur/lintang.');
  if(!points.length || pair[0]!==points.at(-1)[0] || pair[1]!==points.at(-1)[1])points.push(pair);
 }
 if(new Set(points.map(p=>p.join(','))).size<3)throw Error('Batas proyek memerlukan minimal tiga titik berbeda.');
 const first=points[0],last=points.at(-1);
 if(first[0]!==last[0]||first[1]!==last[1])points.push([...first]);
 return points;
}
function polygon(raw){return polygonPoints(raw).map(p=>p.join(',')+',0').join(' ');}
function pointInPolygon(point,ring){
 // Toleransi komputasi 1e-9 derajat, bukan toleransi akurasi survei.
 const eps=1e-9,[x,y]=point;let inside=false;
 for(let i=0;i<ring.length-1;i++){
  const [ax,ay]=ring[i],[bx,by]=ring[i+1],dx=bx-ax,dy=by-ay;
  const length=Math.hypot(dx,dy);
  if(length>0 && Math.abs(dx*(y-ay)-dy*(x-ax))/length<=eps && x>=Math.min(ax,bx)-eps && x<=Math.max(ax,bx)+eps && y>=Math.min(ay,by)-eps && y<=Math.max(ay,by)+eps)return 'boundary';
  if((ay>y)!==(by>y) && x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
 }
 return inside?'inside':'outside';
}
// Aturan baru: sumur paling jauh 10 m dari batas luar poligon lokasi proyek OSS masih dinyatakan masuk (diberi catatan).
const TOLERANSI_PROYEK_M=10;
function jarakKeBatas(point,ring){
 // Proyeksi lokal (meter) di sekitar titik sumur; cukup teliti untuk jarak puluhan meter.
 const [x0,y0]=point,ky=110574,kx=111320*Math.cos(y0*Math.PI/180),P=([x,y])=>[(x-x0)*kx,(y-y0)*ky];
 let best=Infinity;
 for(let i=0;i<ring.length-1;i++){const [ax,ay]=P(ring[i]),[bx,by]=P(ring[i+1]),dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy;
  const t=l2?Math.max(0,Math.min(1,-(ax*dx+ay*dy)/l2)):0;best=Math.min(best,Math.hypot(ax+t*dx,ay+t*dy));}
 return best;
}
// R18: form Persetujuan Penggunaan Sumur Pantau/Imbuhan (satu form; koordinat hanya dari data pemohon).
const SETUJU_DEBIT='JUMLAH_MAKSIMUM_PENGAMBILAN_AIR_TANAH_EVALUATOR';
// R19: form Persetujuan Penggunaan Air Tanah (satu form; data pemohon + input evaluator).
function readWellSetuju(doc){
 const form=[...doc.querySelectorAll('form[id^="formColumnar_"]')].find(f=>f.querySelector('[name="__'+SETUJU_DEBIT+'"],[name="'+SETUJU_DEBIT+'"]'));
 if(!form)return null;
 const rowValue=label=>{for(const row of form.querySelectorAll('tr')){const cells=[...row.children].filter(c=>c.tagName==='TD');if(cells.length<2||norm(cells[0].textContent.replace(/\*\)/g,''))!==norm(label))continue;const cell=cells[1].cloneNode(true);cell.querySelectorAll('script,style,a,button,i,input[type=button]').forEach(e=>e.remove());const input=cell.querySelector('input:not([type=hidden]),textarea,select');return clean(input?(input.tagName==='SELECT'?input.selectedOptions[0]?.textContent:input.value):cell.textContent);}return '';};
 const value=n=>{const e=form.querySelector('[name="'+n+'"]');return clean(e?.tagName==='SELECT'?(/pilih/i.test(e.selectedOptions[0]?.textContent||'')?'':e.selectedOptions[0]?.textContent):e?.value);};
 const coord=clean(form.querySelector('[idElement="KOORDINAT_LOKASI"]')?.getAttribute('coord')||rowValue('Koordinat Sumur').replace(/contoh.*$/i,''));
 const m=coord.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/);
 let lat=m?m[1]:'',lng=m?m[2]:'';if(m&&Math.abs(Number(lat))>90){[lat,lng]=[lng,lat];}
 return {setuju:true,peruntukan:value('PERUNTUKAN_AIR_TANAH_EVALUATOR')||rowValue('Peruntukan Air Tanah'),screen:value('KEDUDUKAN_SARINGAN_EVALUATOR')||rowValue('Kedudukan Saringan'),kedalaman:value('KEDALAMAN_SUMUR_BOR_EVALUATOR')||value('__KEDALAMAN_SUMUR_BOR_EVALUATOR')||rowValue('Kedalaman Sumur Bor'),lng,lat,
  name:clean((value('NOMOR_URUT_SUMUR_BOR_EVALUATOR')||rowValue('Nomor Urut Sumur Bor/Gali')).replace(/-/g,' ')),company:rowValue('Nama Instansi/Kelompok Masyarakat')||rowValue('Nama Pemohon'),rencana:rowValue('Rencana Debit yang Dimohonkan')};
}
function readWellImbuhan(doc){
 const form=[...doc.querySelectorAll('form[id^="formColumnar_"]')].find(f=>f.querySelector('[name="NOMOR_URUT_SUMUR_BOR_EVALUATOR"]')&&!f.querySelector('[name="__'+SETUJU_DEBIT+'"],[name="'+SETUJU_DEBIT+'"]'));
 if(!form)return null;
 const rowValue=label=>{for(const row of form.querySelectorAll('tr')){const cells=[...row.children].filter(c=>c.tagName==='TD');if(cells.length<2||norm(cells[0].textContent.replace(/\*\)/g,''))!==norm(label))continue;const cell=cells[1].cloneNode(true);cell.querySelectorAll('script,style,a,button,i,input[type=button]').forEach(e=>e.remove());const input=cell.querySelector('input:not([type=hidden]),textarea,select');return clean(input?input.value:cell.textContent);}return '';};
 const value=n=>clean(form.querySelector('[name="'+n+'"]')?.value);
 const coord=clean(form.querySelector('[idElement="KOORDINAT_LOKASI_PENGGUNAAN_AIR_TANAH"]')?.getAttribute('coord')||rowValue('Koordinat Lokasi'));
 const m=coord.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
 let lat=m?m[1]:'',lng=m?m[2]:'';if(m&&Math.abs(Number(lat))>90){[lat,lng]=[lng,lat];}
 return {imbuhan:true,peruntukan:clean(doc.getElementById('lbl_PERUNTUKAN_PENGGUNAAN_AIR_TANAH')?.textContent),screen:value('KEDUDUKAN_SARINGAN_EVALUATOR')||rowValue('Kedudukan Saringan'),kedalaman:value('KEDALAMAN_SUMUR_EVALUATOR')||value('__KEDALAMAN_SUMUR_EVALUATOR')||rowValue('Kedalaman Sumur'),lng,lat,name:clean((value('NOMOR_URUT_SUMUR_BOR_EVALUATOR')||rowValue('Nomor Urut Sumur')).replace(/-/g,' ')),company:rowValue('Nama Perusahaan/ Instansi')||rowValue('Nama Pemohon'),rencana:''};
}
function readWell(doc){
 const pairs=[['formColumnar_2055','formColumnar_2054'],['formColumnar_2053','formColumnar_2052'],['formColumnar_2057','formColumnar_2056']];
 const available=pairs.filter(([a,b])=>doc.getElementById(a)||doc.getElementById(b));
 if(!available.length)return readWellSetuju(doc)||readWellImbuhan(doc);
 if(available.length!==1)return null;
 const form=doc.getElementById(available[0][0]),source=doc.getElementById(available[0][1]);
 const value=n=>clean(form?.querySelector('[name="'+n+'"]')?.value);
 const rowValue=label=>{
  if(!source)return '';
  for(const row of source.querySelectorAll('tr')){
   const cells=[...row.children].filter(c=>c.tagName==='TD'||c.tagName==='TH');
   if(cells.length<2||norm(cells[0].textContent.replace(/\*\)/g,''))!==norm(label))continue;
   const cell=cells[1].cloneNode(true);cell.querySelectorAll('script,style,a,button,i').forEach(e=>e.remove());
   const input=cell.querySelector('input:not([type=hidden]),textarea,select');
   return clean(input?input.value:cell.textContent);
  }return '';
 };
 return {screen:value('RENTANG_KEDALAMAN_SCREEN'),kedalaman:value('KEDALAMAN_SUMUR_BOR')||value('__KEDALAMAN_SUMUR_BOR')||rowValue('Kedalaman Sumur Bor / Gali')||rowValue('Kedalaman Sumur Bor'),lng:value('LONGITUDE_TITIK_LOKASI'),lat:value('LATITUDE_TITIK_LOKASI'),name:clean((value('NOMOR_URUT_SUMUR_BOR')||rowValue('Nomor Urut Sumur Bor / Gali')).replace(/-/g,' ')),company:value('NAMA_PERUSAHAAN')||rowValue('Nama Perusahaan'),rencana:rowValue('Debit Rencana yang Diajukan')};
}
function wellPoint(well){
 if(!well)throw Error('Buka Data Teknis Input Evaluator dahulu. Pastikan script aktif pada formgen lalu refresh INLINE.');
 const number=(v,label)=>{if(typeof v!=='string'||!/^[-+]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(v.trim()))throw Error(label+' evaluator kosong atau tidak valid.');return Number(v.replace(',','.'));};
 const lng=number(well.lng,'Bujur'),lat=number(well.lat,'Lintang');
 if(Math.abs(lng)>180||Math.abs(lat)>90)throw Error('Koordinat evaluator di luar rentang bujur/lintang.');
 return [lng,lat];
}
function makeKML(locations,title){
 const placemarks=locations.map((r,i)=>`<Placemark><name>${xml(r.id&&r.id!=='-'?r.id:'Batas Lokasi Proyek '+(i+1))}</name><description>${xml(r.address)}</description><styleUrl>#batas</styleUrl><Polygon><tessellate>1</tessellate><altitudeMode>clampToGround</altitudeMode><outerBoundaryIs><LinearRing><coordinates>${polygon(r.raw)}</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark>`).join('\n');
 return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${xml(title)}</name><Style id="batas"><LineStyle><color>ffff6600</color><width>2</width></LineStyle><PolyStyle><color>400066ff</color></PolyStyle></Style>${placemarks}</Document></kml>`;
}
// ---------- Isi Otomatis isian evaluator (R18) ----------
const FILL_PAIRS=[['formColumnar_2055','formColumnar_2054'],['formColumnar_2053','formColumnar_2052'],['formColumnar_2057','formColumnar_2056']];
const fillNorm=s=>clean(s).replace(/\*\)/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
function fillForms(doc){
 const imb=[...doc.querySelectorAll('form[id^="formColumnar_"]')].find(f=>f.querySelector('[name="NOMOR_URUT_SUMUR_BOR_EVALUATOR"]'));
 if(imb&&!FILL_PAIRS.some(([e])=>doc.getElementById(e)))return {form:imb,source:imb};
 const found=FILL_PAIRS.filter(([e])=>doc.getElementById(e));
 if(found.length!==1)throw Error(found.length?'Lebih dari satu formulir evaluator terbuka.':'Formulir Data Teknis evaluator tidak ditemukan.');
 return {form:doc.getElementById(found[0][0]),source:doc.getElementById(found[0][1])};
}
function fillRowControl(root,test){
 if(!root)return null;
 for(const tr of root.querySelectorAll('tr')){
  const c=tr.querySelectorAll(':scope > td');if(c.length<2||!test(fillNorm(c[0].textContent)))continue;
  return {cell:c[1],el:c[1].querySelector('input:not([type=hidden]):not([type=button]):not([type=file]),textarea,select')};
 }
 return null;
}
const fillValueOf=el=>!el?'':el.tagName==='SELECT'?clean(el.selectedOptions[0]?.textContent):clean(el.value);
function fillApplicantAddress(form,source){
 const byName=source?.querySelector('[name="ALAMAT_LOKASI_SUMUR"]');if(byName&&clean(byName.value))return clean(byName.value);
 const r=fillRowControl(source,l=>/alamat.*lokasi.*sumur|alamatsumur/.test(l));
 if(r){if(r.el)return fillValueOf(r.el);const c=r.cell.cloneNode(true);c.querySelectorAll('a,button,i,script,style,small').forEach(x=>x.remove());const t=clean(c.textContent);if(t&&t!=='-')return t;}
 return '';
}
// Kolom angka formgen = kotak tampilan "__NAMA" (autoNumeric) + input tersembunyi "NAMA" yang disimpan.
// Yang diisi kotak tampilan; input tersembunyi ikut diperbarui di fillSet. Cadangan: cocokkan label baris.
const FILL_LABELS={JUMLAH_MAKSIMUM_PENGAMBILAN_AIR_TANAH:/debithasilevaluasi|jumlahmaksimumpengambilan/,VOLUME_HARIAN:/^volumeharian/,MASA_BERLAKU:/^masaberlaku/,SKALA_USAHA:/^skalausaha/};
function fillField(form,name){
 const shown=form.querySelector('[name="__'+name+'"]');if(shown)return shown;
 const el=form.querySelector('[name="'+name+'"]:not([type=hidden])');if(el)return el;
 const re=FILL_LABELS[name];return re?fillRowControl(form,l=>re.test(l))?.el||null:null;
}
function fillHidden(el){
 if(el.name&&el.name.startsWith('__'))return el.form?.querySelector('input[type=hidden][name="'+el.name.slice(2)+'"]')||el.ownerDocument.querySelector('input[type=hidden][name="'+el.name.slice(2)+'"]');
 return null;
}
function fillTargets(doc,plan){
 const {form,source}=fillForms(doc);
 const targets=[];
 for(const [name,label,value] of plan.fields){
  const el=fillField(form,name);
  targets.push({name,label,el,value:String(value),editable:name==='JUMLAH_MAKSIMUM_PENGAMBILAN_AIR_TANAH'||(plan.editable||[]).includes(name)});
 }
 if(plan.noAddress){const ov=plan.overrides||{};for(const t of targets)if(t.editable&&typeof ov[t.label]==='string'){t.value=ov[t.label];t.edited=true;}return targets;}
 const pemohon=fillApplicantAddress(form,source);
 const adminText=plan.admin.map(a=>a[2]).join(', ');
 const alamat=[pemohon,adminText].filter(Boolean).join(', ');
 targets.push({label:'Alamat Lokasi Sumur Bor / Gali',el:form.querySelector('[name="ALAMAT_LOKASI_SUMUR"]')||fillRowControl(form,l=>/alamat.*lokasi.*sumur/.test(l))?.el,value:alamat,editable:true,note:pemohon?'':'alamat pemohon tidak terbaca; hanya administrasi'});
 // Nilai yang diedit evaluator di jendela konfirmasi menggantikan nilai otomatis.
 const ov=plan.overrides||{};for(const t of targets)if(t.editable&&typeof ov[t.label]==='string'){t.value=ov[t.label];t.note='';t.edited=true;}
 // Volume Harian selalu sama dengan Debit Hasil Evaluasi (termasuk bila debit diedit di jendela konfirmasi).
 const deb=targets.find(t=>t.name==='JUMLAH_MAKSIMUM_PENGAMBILAN_AIR_TANAH'),vol=targets.find(t=>t.name==='VOLUME_HARIAN');if(deb&&vol){vol.value=deb.value;vol.note='mengikuti Debit Hasil Evaluasi';}
 return targets;
}
function fillOption(el,value){
 // Cocokkan "Kabupaten Karawang" dengan "KAB. KARAWANG"/"Kabupaten Karawang"; Kota tidak pernah dicocokkan dengan Kabupaten.
 // Awalan "Usaha" diabaikan: "Besar" cocok dengan "Usaha Besar".
 const canon=t=>fillNorm(t).replace(/^usaha(?=mikro|kecil|menengah|besar)/,'').replace(/^kabupaten/,'kab').replace(/^(provinsi|propinsi|prov)/,'').replace(/^(desa|kelurahan|kel|kecamatan|kec)/,'');
 const bare=t=>canon(t).replace(/^(kab|kota)/,'');
 const opts=[...el.options].filter(o=>!/pilih/i.test(o.textContent));
 const exact=opts.find(o=>fillNorm(o.textContent)===fillNorm(value))||opts.find(o=>canon(o.textContent)===canon(value));
 if(exact)return exact;
 const loose=opts.filter(o=>!/^(kab|kota)/.test(canon(o.textContent))&&bare(o.textContent)===bare(value));
 return loose.length===1?loose[0]:null;
}
function fillSet(el,value){
 if(el.tagName==='SELECT'){const o=fillOption(el,value);if(!o)return false;el.value=o.value;}
 else{const proto=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(el,value);}
 for(const t of ['input','change','blur'])el.dispatchEvent(new Event(t,{bubbles:true}));
 try{const jq=el.ownerDocument.defaultView.jQuery;if(jq){jq(el).trigger('change');jq(el).trigger('blur');}}catch{}
 const hidden=el.tagName!=='SELECT'&&fillHidden(el);
 if(hidden){const raw=String(value).replace(/\s/g,'');hidden.value=/,\d+$/.test(raw)?raw.replace(/\./g,'').replace(',','.'):raw.replace(/,/g,'');}
 el.style.background='#fff6c7';el.style.outline='2px solid #e0b100';
 return true;
}
async function fillRun(doc,plan,apply){
 const targets=fillTargets(doc,plan);
 const rows=[];
 for(const t of targets){
  const row={label:t.label,current:fillValueOf(t.el),value:t.value,note:t.note||'',editable:!!t.editable,edited:!!t.edited};
  if(!t.el){row.status='skip';row.note='kolom tidak ditemukan di formulir evaluator';rows.push(row);continue;}
  if(t.el.disabled||t.el.readOnly){row.status='skip';row.note='kolom terkunci';rows.push(row);continue;}
  if(!apply){row.status=t.el.tagName==='SELECT'&&!t.admin&&!fillOption(t.el,t.value)?'skip':'plan';if(row.status==='skip')row.note='pilihan "'+t.value+'" tidak ada di daftar';rows.push(row);continue;}
  let ok=fillSet(t.el,t.value);
  // Dropdown wilayah bertingkat: tunggu daftar berikutnya dimuat.
  if(!ok&&t.admin&&t.el.tagName==='SELECT'){for(let i=0;i<20&&!ok;i++){await new Promise(r=>setTimeout(r,250));ok=fillSet(t.el,t.value);}}
  row.status=ok?'done':'fail';if(!ok)row.note='pilihan "'+t.value+'" tidak ditemukan, isi manual';
  rows.push(row);
 }
 return rows;
}

const parentOrigin='https://ngantor.esdm.go.id';
if(location.hostname==='formgen-perizinan.esdm.go.id'){
 window.addEventListener('message',e=>{
  if(e.origin!==parentOrigin || e.source!==window.parent || e.data?.kind!=='OSS_KML_READ')return;
  window.parent.postMessage({kind:'OSS_KML_RESULT',nonce:e.data.nonce,locations:readLocations(document),well:readWell(document)},e.origin);
 });
 window.addEventListener('message',async e=>{
  if(e.origin!==parentOrigin || e.source!==window.parent || e.data?.kind!=='OSS_KML_FILL')return;
  let reply;try{reply={rows:await fillRun(document,e.data.plan,e.data.apply===true)};}catch(err){reply={error:err.message};}
  window.parent.postMessage({kind:'OSS_KML_FILL_RESULT',nonce:e.data.nonce,...reply},e.origin);
 });return;
}
if(window!==window.top)return;
function readFrame(frame,wantWell=false){
 const origin=new URL(frame.src,location.href).origin;
 if(origin!==parentOrigin && origin!=='https://formgen-perizinan.esdm.go.id')return Promise.resolve(wantWell?null:[]);
 try{if(frame.contentDocument)return Promise.resolve(wantWell?readWell(frame.contentDocument):readLocations(frame.contentDocument));}catch{}
 return new Promise(resolve=>{
  const nonce=crypto.randomUUID();
  const finish=rows=>{clearTimeout(timer);window.removeEventListener('message',handler);resolve(rows);};
  const handler=e=>{if(e.origin===origin && e.source===frame.contentWindow && e.data?.kind==='OSS_KML_RESULT' && e.data.nonce===nonce)finish(wantWell?e.data.well:(Array.isArray(e.data.locations)?e.data.locations:[]));};
  const timer=setTimeout(()=>finish(wantWell?null:[]),2000);
  window.addEventListener('message',handler);frame.contentWindow.postMessage({kind:'OSS_KML_READ',nonce},origin);
 });
}
// Bagian "Masa Berlaku Izin" di halaman INLINE (Jumlah Tahun / Jumlah Bulan Berlaku Izin). Bulan diisi 0.
function masaSelect(re){
 for(const l of document.querySelectorAll('label')){
  if(!re.test(clean(l.textContent)))continue;
  const id=l.getAttribute('for');if(id){const x=document.getElementById(id);if(x?.tagName==='SELECT')return x;}
  let n=l.parentElement;for(let i=0;i<4&&n;i++,n=n.parentElement){const x=n.querySelector('select');if(x)return x;}
 }
 return null;
}
function masaOption(sel,n,unit){
 return [...sel.options].find(o=>new RegExp('^\\s*'+n+'\\s*'+unit,'i').test(clean(o.textContent)))||[...sel.options].find(o=>clean(o.value)===String(n));
}
function masaRows(years,apply){
 const rows=[],y=Number(String(years??'').replace(',','.'));
 const parts=[[/jumlah\s+tahun\s+berlaku/i,y,'Tahun'],[/jumlah\s+bulan\s+berlaku/i,0,'Bulan']];
 for(const [re,n,unit] of parts){
  const label='Masa Berlaku Izin · Jumlah '+unit,sel=masaSelect(re);
  const row={label,current:sel?clean(sel.selectedOptions[0]?.textContent):'',value:n+' '+unit,note:''};
  if(!sel){row.status='skip';row.note='bagian Masa Berlaku Izin tidak ditemukan di halaman ini';rows.push(row);continue;}
  if(!Number.isInteger(n)||n<0){row.status='skip';row.note='masa berlaku bukan angka tahun';rows.push(row);continue;}
  const opt=masaOption(sel,n,unit);
  if(!opt){row.status='skip';row.note='pilihan "'+n+' '+unit+'" tidak ada di daftar';rows.push(row);continue;}
  if(!apply){row.status='plan';rows.push(row);continue;}
  sel.value=opt.value;for(const t of ['input','change'])sel.dispatchEvent(new Event(t,{bubbles:true}));
  try{const w=typeof unsafeWindow!=='undefined'?unsafeWindow:window;if(w.jQuery)w.jQuery(sel).trigger('change');}catch{}
  sel.style.background='#fff6c7';sel.style.outline='2px solid #e0b100';
  row.status=sel.value===opt.value?'done':'fail';row.note=row.status==='done'?(unit==='Bulan'?'lalu klik "Simpan Masa Berlaku Izin"':''):'isi manual';rows.push(row);
 }
 return rows;
}
function fillFrame(plan,apply){
 try{if(FILL_PAIRS.some(([e])=>document.getElementById(e))||document.querySelector('[name="NOMOR_URUT_SUMUR_BOR_EVALUATOR"]'))return fillRun(document,plan,apply);}catch(e){return Promise.reject(e);}
 const frames=[...document.querySelectorAll('iframe[src]')].filter(f=>new URL(f.src,location.href).origin==='https://formgen-perizinan.esdm.go.id');
 if(!frames.length)return Promise.reject(Error('Formulir Data Teknis evaluator belum terbuka.'));
 const frame=frames[0],origin='https://formgen-perizinan.esdm.go.id';
 return new Promise((resolve,reject)=>{
  const nonce=crypto.randomUUID();
  const handler=e=>{if(e.origin===origin&&e.source===frame.contentWindow&&e.data?.kind==='OSS_KML_FILL_RESULT'&&e.data.nonce===nonce){clearTimeout(timer);window.removeEventListener('message',handler);e.data.error?reject(Error(e.data.error)):resolve(e.data.rows);}};
  const timer=setTimeout(()=>{window.removeEventListener('message',handler);reject(Error('Formulir evaluator belum merespons. Refresh INLINE lalu coba lagi.'));},15000);
  window.addEventListener('message',handler);frame.contentWindow.postMessage({kind:'OSS_KML_FILL',nonce,plan,apply},origin);
 });
}
function fetchFrame(url){
 return new Promise((resolve,reject)=>GM_xmlhttpRequest({method:'GET',url,timeout:30000,
  onload:r=>r.status>=200&&r.status<300?resolve(readLocations(new DOMParser().parseFromString(r.responseText,'text/html'))):reject(Error('Formulir gagal dibaca: HTTP '+r.status)),
  onerror:()=>reject(Error('Koneksi formulir gagal.')),ontimeout:()=>reject(Error('Waktu pembacaan formulir habis.'))}));
}
function detail(label){
 for(const e of document.querySelectorAll('#detilPermohonan label'))if(norm(e.textContent)===norm(label))return clean(e.closest('.row')?.querySelector('span')?.textContent);
 return '';
}
async function locations(){
  let rows=readLocations(document);
  const frames=[...document.querySelectorAll('iframe[src]')];
  if(!rows.length)rows=(await Promise.all(frames.map(f=>readFrame(f)))).flat();
  if(!rows.length){
   const f=frames.find(f=>new URL(f.src,location.href).origin==='https://formgen-perizinan.esdm.go.id');
   if(f)rows=await fetchFrame(f.src);
  }
  if(!rows.length)throw Error('Kolom data_lokasi_proyek belum ditemukan atau kosong. Buka tab/bagian INLINE yang menampilkan tabel lokasi proyek, lalu klik kembali.');
  rows=rows.filter((r,i,a)=>a.findIndex(x=>x.id===r.id&&x.raw===r.raw)===i);
  return rows;
}

function regionLookup(point,choose=false,screen="",kedalaman=""){return new Promise((resolve,reject)=>{const nonce=crypto.randomUUID();let timer;const handler=e=>{let v;try{v=JSON.parse(e.detail);}catch{return;}if(v.nonce!==nonce)return;clearTimeout(timer);document.removeEventListener('INLINE_REGION_RESPONSE',handler);v.error?reject(Error(v.error)):resolve(v.result);};document.addEventListener('INLINE_REGION_RESPONSE',handler);timer=setTimeout(()=>{document.removeEventListener('INLINE_REGION_RESPONSE',handler);reject(Error('Pengecekan wilayah belum merespons. Pastikan script INLINE Data Wilayah Sumur aktif dan data wilayah sudah diimpor.'));},300000);document.dispatchEvent(new CustomEvent('INLINE_REGION_REQUEST',{detail:JSON.stringify({nonce,point,choose,screen,kedalaman})}));});}


function scaleMoney(raw){
 const s=clean(raw).replace(/^Rp\.?\s*/i,'').replace(/\s/g,'');
 if(!s||s==='-')return null;
 if(/^\d+$/.test(s))return Number(s);
 if(/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(s))return Number(s.replace(/\./g,'').replace(',','.'));
 if(/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(s))return Number(s.replace(/,/g,''));
 if(/^\d+[.,]\d{1,2}$/.test(s))return Number(s.replace(',','.'));
 return null;
}
function scaleClass(v){return v<=1e9?'Mikro':v<=5e9?'Kecil':v<=1e10?'Menengah':'Besar';}
function scaleSpecial(code){const p=Number(String(code).slice(0,3));return p>=681&&p<=682||p>=551&&p<=559||p>=11&&p<=16||p===32;}
function readScaleData(doc=document){
 const fields={};for(const label of doc.querySelectorAll('label')){
  const r=label.closest('.row');if(!r)continue;const span=r.querySelector('span');if(span)fields[norm(label.textContent)]=clean(span.textContent);
 }
 const get=(...keys)=>keys.map(k=>fields[norm(k)]).find(Boolean)||'';
 const codes=[];for(const table of doc.querySelectorAll('table')){
  let ci=-1;for(const row of table.querySelectorAll('tr')){
   const cells=[...row.children].filter(c=>/^(TH|TD)$/.test(c.tagName));const hi=cells.findIndex(c=>norm(c.textContent)==='kbli');
   if(hi>=0){ci=hi;continue;}if(ci>=0&&/^\d{5}$/.test(clean(cells[ci]?.textContent)))codes.push(clean(cells[ci].textContent));
  }
 }
 const direct=get('kbli');if(/^\d{5}$/.test(direct))codes.push(direct);
 return {idIzin:get('ID Izin (OSS)'),idProyek:get('ID Proyek (OSS)'),company:get('Nama Pemohon / Perusahaan','Nama Perusahaan','nama perusahaan'),date:get('Tanggal Pengajuan Permohonan'),type:get('Jenis Izin','Jenis Permohonan'),codes:[...new Set(codes)],total:scaleMoney(get('jumlah investasi','total investasi')),land:scaleMoney(get('investasi tanah','pembelian pematang tanah','pembelian pematangan tanah')),building:scaleMoney(get('investasi bangunan','bangunan gedung'))};
}
function scaleCalculate(d){
 if(!/^\d{4}-\d{2}-\d{2}/.test(d.date)||d.date.slice(0,10)<='2026-04-01')return 'Tidak dihitung: hanya permohonan setelah 1 April 2026.';
 if(!d.codes.length)return 'Tidak dihitung: KBLI belum terbaca.';
 const groups=[...new Set(d.codes.map(scaleSpecial))];if(groups.length!==1)return 'Tidak dihitung: terdapat beberapa KBLI dengan dasar perhitungan berbeda. Pilih proyek/KBLI yang sesuai secara manual.';
 // Permen Investasi/BKPM 5/2025 Ps. 25 ayat (6): 6 kegiatan (properti, akomodasi, pertanian, perkebunan, peternakan, perikanan budidaya)
 // memakai total investasi (tanah & bangunan ikut dihitung); KBLI lain memakai total investasi − tanah − bangunan.
 const special=groups[0];if(d.total===null||!special&&(d.land===null||d.building===null))return 'Tidak dihitung: rincian investasi belum lengkap. Isian kosong tidak dianggap nol.';
 const v=special?d.total:d.total-d.land-d.building;if(!Number.isFinite(v)||v<0)return 'Tidak dihitung: nilai investasi tidak valid/negatif.';
 const rp=n=>'Rp'+n.toLocaleString('id-ID',{maximumFractionDigits:2});
 return 'Skala usaha berdasarkan Kalkulator Skala Usaha: '+scaleClass(v)+'\nKBLI: '+d.codes.join(', ')+'\nDasar: '+(special?'Total investasi (KBLI properti/akomodasi/pertanian/perkebunan/peternakan/budidaya perikanan: tanah & bangunan ikut dihitung)':'Total investasi − investasi tanah − investasi bangunan')+'\nNilai: '+(special?'':rp(d.total)+' − '+rp(d.land)+' − '+rp(d.building)+' = ')+rp(v);
}
function scaleLookup(data){return new Promise((resolve,reject)=>{
 let settled=false;const nonce=crypto.randomUUID();const done=(v,err)=>{if(settled)return;settled=true;clearTimeout(timer);document.removeEventListener('INLINE_SCALE_RESPONSE',handler);err?reject(Error(err)):resolve(v);};
 const handler=e=>{let v;try{v=JSON.parse(e.detail);}catch{return;}if(v.nonce===nonce)done(v.result,v.error);};
 const timer=setTimeout(()=>done(null,'Database belum merespons. Pastikan script Data Lengkap dan Apps Script versi revisi aktif.'),50000);
 document.addEventListener('INLINE_SCALE_RESPONSE',handler);document.dispatchEvent(new CustomEvent('INLINE_SCALE_REQUEST',{detail:JSON.stringify({nonce,data})}));
});}
// Hasil skala usaha disimpan 10 menit di halaman (dipakai pramuat & klik ulang); hasil gagal tidak disimpan.
const SKALA_CACHE=new Map();
function scaleLookupCached(d){const k=JSON.stringify(d),h=SKALA_CACHE.get(k);if(h&&Date.now()-h.t<600000)return h.p;
 const p=scaleLookup(d);SKALA_CACHE.set(k,{t:Date.now(),p});p.then(r=>{if(!r||!/^(found|none)$/.test(r.status))SKALA_CACHE.delete(k);},()=>SKALA_CACHE.delete(k));return p;}
async function scaleSummary(company){
 const d=readScaleData();if(!d.company)d.company=company||'';
 try{const r=await scaleLookupCached(d);
  if(r.status==='found')return 'Skala usaha tercatat di Database Izin Air Tanah: '+r.scale+'\nPencocokan: '+r.match+' | KBLI: '+r.codes.join(', ')+' | Baris: '+r.rows.join(', ');
  if(r.status==='none')return 'Skala usaha tercatat di Database Izin Air Tanah: tidak ditemukan untuk identitas + KBLI yang cocok.\n'+(r.message?r.message+'\n':'')+scaleCalculate(d);
  return 'Skala usaha tercatat di Database Izin Air Tanah: perlu pemeriksaan manual.\n'+r.message;
 }catch(e){return 'Skala usaha belum dapat dicek: '+e.message+'\nPerhitungan cadangan tidak dijalankan karena pencarian database belum terkonfirmasi.';}
}

// ---------- Saran debit dan masa berlaku (R18) ----------
// Mengikuti slide "Evaluasi Permohonan Debit" dan "Masa Berlaku". Hasil hanya saran; evaluator tetap memutuskan.
// Penataan: ubah ke true saat aturan baru (PP 28/2025, paling lama 2 tahun) mulai diberlakukan.
const PENATAAN_ATURAN_BARU=false;
function adviceNumber(raw){
 const m=clean(raw).match(/\d[\d.,]*/);if(!m)return null;let t=m[0].replace(/[.,]$/,'');
 if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t))t=t.replace(/\./g,'').replace(',','.');
 else if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(t))t=t.replace(/,/g,'');
 else t=t.replace(',','.');
 const n=Number(t);return Number.isFinite(n)?n:null;
}
// Masa berlaku Persetujuan Penggunaan Air Tanah (Permen ESDM 14/2024 dan 4/2026).
// Kebutuhan pokok ditebak dari kata pada Peruntukan; evaluator tetap memeriksa.
const SETUJU_TEKS={orang:'Selama pemegang Persetujuan Penggunaan Air Tanah masih hidup',kelompok:'Selama kelompok masyarakat masih ada dan masih menggunakan Air Tanah untuk memenuhi kebutuhan pokok sehari-hari'};
function setujuMasa(well){
 const p=clean(well?.peruntukan),tipe=detail('TIPE USER')||detail('Tipe User');
 const lain=/industri|usaha|komersi|pabrik|hotel|restoran|rumah\s*makan|kafe|cafe|perkantoran|kantor|niaga|toko|ruko|produksi|pertanian|perkebunan|peternakan|perikanan|tambak|cuci|laundry|spbu|rumah\s*sakit|klinik|puskesmas|sekolah|kampus|pendidikan|wisata|kolam\s*renang|olahraga|konstruksi|proyek|bengkel|gudang|apartemen|mall|pasar/i;
 const pokok=/kebutuhan\s+pokok|sehari|rumah\s*tangga|domestik|warga|perumahan|pemukiman|permukiman|penduduk|masyarakat|ibadah|masjid|mushol+a|musala|langgar|surau|gereja|pura|vihara|klenteng|pesantren|\bmck\b|air\s+(?:minum|bersih)/i;
 const kind=!p?'':lain.test(p)?'lain':pokok.test(p)?'pokok':'';
 const who=/kelompok/i.test(tipe)?'kelompok':/perorangan|perseorangan|individu|pribadi/i.test(tipe)?'orang':'';
 const dasar='Peruntukan "'+(p||'belum terbaca')+'"'+(tipe?', TIPE USER '+tipe:'');
 if(kind==='lain')return {masa:'paling lama 7 tahun',fill:'7 tahun',why:'selain pemenuhan kebutuhan pokok sehari-hari — '+dasar};
 if(kind==='pokok'&&who)return {masa:SETUJU_TEKS[who],fill:SETUJU_TEKS[who],why:'pemenuhan kebutuhan pokok sehari-hari ('+(who==='kelompok'?'kelompok masyarakat':'perseorangan')+') — '+dasar};
 return {masa:'belum dapat ditetapkan otomatis — pilih: (1) "'+SETUJU_TEKS.orang+'" (perseorangan, kebutuhan pokok); (2) "'+SETUJU_TEKS.kelompok+'" (kelompok masyarakat, kebutuhan pokok); (3) paling lama 7 tahun (selain kebutuhan pokok)',fill:null,why:dasar+(kind==='pokok'?' — kebutuhan pokok, tetapi TIPE USER bukan perseorangan/kelompok masyarakat':' — kebutuhan pokok atau bukan belum dapat dikenali')};
}
function adviceType(){
 const t=[detail('Jenis Izin'),detail('Jenis Permohonan')].filter(Boolean).join(' | ');
 const kind=/dewatering/i.test(t)?'dewatering':/persetujuan\s+penggunaan/i.test(t)?'persetujuan':'pengusahaan';
 const type=/penataan|keterlanjuran/i.test(t)?'Penataan':/perpanjangan/i.test(t)?'Perpanjangan':/perubahan/i.test(t)?'Perubahan':/\bbaru\b/i.test(t)?'Baru':'';
 return {text:t,kind,type};
}
function adviceZone(z){
 const u=clean(z).toUpperCase();
 if(/NON[\s-]*CAT/.test(u))return 'noncat';if(/IMBUHAN|PERLINDUNGAN/.test(u))return 'perlindungan';
 if(/RUSAK/.test(u))return 'rusak';if(/KRITIS/.test(u))return 'kritis';if(/RAWAN/.test(u))return 'rawan';if(/AMAN/.test(u))return 'aman';return '';
}
const fmt=n=>Number(n.toFixed(2)).toLocaleString('id-ID')+' m3/hari';
// R18: Sumur Pantau/Imbuhan tidak memakai saran debit; masa berlaku selama sumur masih berfungsi.
// Teks masa berlaku mengikuti jenis sumur (maks. 50 karakter pada form).
function imbuhanJenis(well){const p=String(well.peruntukan||'').toLowerCase(),n=String(well.name||'').toUpperCase();return /imbuhan/.test(p)?'imbuhan':/pantau/.test(p)?'pantau':/^SI\b/.test(n)?'imbuhan':/^SP\b/.test(n)?'pantau':'';}
const imbuhanMasa=well=>{const j=imbuhanJenis(well);return 'Selama sumur '+(j?j+' ':'')+'masih berfungsi dengan baik';};
function imbuhanAdvice(well){
 return ['SARAN EVALUASI (otomatis — periksa kembali sebelum diputuskan)','Jenis sumur: '+(well.peruntukan||'Sumur Pantau/Imbuhan'),
  'Saran masa berlaku: '+imbuhanMasa(well),'  Dasar: sumur pantau atau sumur imbuhan diberikan selama sumur masih berfungsi dengan baik (Permen ESDM 14/2024 dan 4/2026).',
  '  Catatan: Saran debit tidak berlaku untuk sumur pantau/imbuhan.'].join('\n');
}
let ADVICE=null;
function adviceSummary(region,well){
 ADVICE=null;
 const head='SARAN EVALUASI (otomatis — periksa kembali sebelum diputuskan)';
 const jenis=adviceType();
 const lines=[head,'Jenis permohonan: '+(jenis.kind==='persetujuan'?'Persetujuan Penggunaan Air Tanah':jenis.type||'belum dikenali')+(jenis.text?' ('+jenis.text+')':'')];
 if(jenis.kind==='dewatering'){lines.push('Saran masa berlaku: paling lama 1 tahun (kegiatan Dewatering).');return lines.join('\n');}
 let depth=region?.depth,area=region?.area,multi=null;
 // Titik masuk >1 poligon administrasi: saran tetap dihitung bila CAT, zona, dan debit optimumnya sama.
 if(region&&(!depth||!area)&&Array.isArray(region.options)&&region.options.length>1){
  const o=region.options,same=o.every(x=>x.area.cat===o[0].area.cat&&x.depth?.zone===o[0].depth?.zone&&x.depth?.debit===o[0].depth?.debit&&x.depth?.complete===o[0].depth?.complete);
  const list=o.map(x=>'Desa/Kelurahan '+x.area.desa+', Kec. '+x.area.kecamatan+', '+x.area.kabupaten+' (CAT '+x.area.cat+', Zona '+(x.depth?.zone||'?')+', Qopt '+(x.depth?.debit??'?')+')');
  if(!same){lines.push('Saran debit & masa berlaku belum dapat dihitung: titik sumur berada di '+o.length+' wilayah dengan CAT/zona/debit optimum berbeda:\n'+list.map(x=>'  • '+x).join('\n')+'\nPeriksa koordinat sumur di peta, lalu tetapkan wilayah secara manual.');return lines.join('\n');}
  depth=o[0].depth;area=o[0].area;multi=list;
 }
 if(region&&!('area' in region)){lines.push('Saran debit & masa berlaku memerlukan INLINE Data Wilayah Sumur versi 1.3.7. Perbarui script tersebut lalu refresh INLINE.');return lines.join('\n');}
 if(!depth||!area){lines.push('Saran debit & masa berlaku belum dapat dihitung: '+(region?.onBoundary?'titik sumur tepat berada di garis batas wilayah administrasi/CAT, sehingga wilayahnya belum dapat ditetapkan. Periksa koordinat sumur di peta.':region?'koordinat sumur tidak tercakup data wilayah/CAT (di luar data referensi atau koordinat tidak valid). Periksa koordinat sumur.':'data wilayah belum terbaca.'));return lines.join('\n');}
 if(multi)lines.push('Catatan wilayah: titik berada di '+multi.length+' wilayah administrasi dengan CAT, zona, dan debit optimum yang sama; saran memakai wilayah pertama, alamat perlu diperiksa.\n'+multi.map(x=>'  • '+x).join('\n'));
 if(!depth.zone||!Number.isFinite(depth.debit)){lines.push('Saran debit & masa berlaku belum dapat dihitung: zona/debit optimum belum ditetapkan (lihat PERLU DIPERIKSA).');return lines.join('\n');}
 const pending=depth.complete?'':' (sementara; ada catatan PERLU DIPERIKSA)';
 const zone=adviceZone(depth.zone),ranges=depth.ranges||[];
 const free=ranges.some(r=>r.lo<40),shallow=ranges.length&&ranges.every(r=>r.hi<=40);
 const rencana=adviceNumber(well?.rencana);
 // Debit
 const caps=[{v:depth.debit,why:'debit optimum peta zona konservasi ('+depth.zone+')'}];
 const notes=[];
 if(zone==='perlindungan')caps.push({v:25,why:'Zona Perlindungan maksimum 25 m3/hari'});
 if(zone==='aman'&&jenis.type==='Baru')caps.push({v:100,why:'permohonan Baru di Zona Aman maksimum 100 m3/hari'});
 if(zone==='kritis')caps.push({v:10,why:'Zona Kritis maksimum 10 m3/hari'});
 if(zone==='rusak')caps.push({v:10,why:'Zona Rusak: perpanjangan maksimum 10 m3/hari'});
 if(zone==='noncat'){caps.push({v:50,why:'Non-CAT 50 m3/hari'});notes.push('Non-CAT: debit dapat diubah setelah dilakukan uji pemompaan.');}
 if(/bangka\s*belitung|kepulauan\s+riau/i.test(area.provinsi)){caps.push({v:50,why:'Daerah khusus ('+area.provinsi+') maksimum 50 m3/hari'});notes.push('Daerah khusus: debit dapat diubah setelah uji pemompaan.');}
 if(/cilacap/i.test(area.kabupaten))notes.push('Kabupaten Cilacap: jika termasuk Cilacap Pesisir, debit maksimum 50 m3/hari (periksa manual).');
 if(free){caps.push({v:10,why:'screen menyadap akuifer tidak tertekan (<40 m) maksimum 10 m3/hari'});notes.push('Pengecualian batas 10 m3/hari akuifer tidak tertekan: potensi air tanah >40 m sangat kecil/langka, kualitas >40 m payau/asin/tercemar, atau pemanfaatan langsung panas bumi.');}
 if(['aman','rawan','perlindungan'].includes(zone))notes.push('Jika hasil uji pemompaan menunjukkan Qopt lebih besar, Qopt dapat digunakan sebagai dasar pemberian debit.');
 notes.push('Akumulasi dalam luasan 1 x 1 km maksimum 20 m3/hari per entitas belum dihitung otomatis.');
 const limit=Math.min(...caps.map(c=>c.v));
 const basis=caps.filter(c=>c.v===limit).map(c=>c.why);
 let saran;
 if(zone==='rusak'&&jenis.type==='Baru'){lines.push('Saran debit: TIDAK DIBERIKAN — izin baru di Zona Rusak ditolak.');}
 else{
  saran=rencana===null?limit:Math.min(rencana,limit);
  lines.push('Saran debit'+pending+': '+fmt(saran));
  lines.push('  Batas maksimum: '+fmt(limit)+' — '+basis.join('; '));
  if(zone==='aman'&&depth.debit>0)lines.push('  Q SIPA : Qopt = '+Math.round(saran/depth.debit*100)+'% ('+fmt(saran)+' : '+fmt(depth.debit)+', Zona '+depth.zone+(area.cat?', CAT '+area.cat:'')+')');
  lines.push('  Debit rencana pemohon: '+(rencana===null?'belum terbaca'+(well?.rencana?' ("'+well.rencana+'")':''):fmt(rencana)+(rencana>limit?' → dibatasi ke batas maksimum':' → tidak melebihi batas, mengikuti rencana')));
 }
 notes.forEach(n=>lines.push('  Catatan: '+n));
 // Masa berlaku
 let masa,masaWhy='';
 let setujuFill=null;
 if(jenis.kind==='persetujuan'){const sm=setujuMasa(well);masa=sm.masa;masaWhy=sm.why+' (Permen ESDM 14/2024 dan 4/2026; periksa kembali)';setujuFill=sm.fill;}
 else if(jenis.type==='Perubahan'){masa='melanjutkan masa berlaku SIPA yang sudah terbit';}
 else if(jenis.type==='Penataan'){
  if(PENATAAN_ATURAN_BARU){masa='paling lama 2 tahun'+(zone==='rusak'?', tanpa perpanjangan (Zona Rusak)':', dapat diperpanjang');masaWhy='keterlanjuran (PP 28/2025)';}
  else{masa='paling lama 5 tahun';masaWhy='keterlanjuran, masih mengikuti Permen ESDM 14/2024 (aturan baru 2 tahun belum diberlakukan)';}
 }
 else if(zone==='rusak'&&jenis.type==='Baru'){masa='tidak diberikan — izin baru di Zona Rusak ditolak';}
 else if(shallow){masa='paling lama 3 tahun';masaWhy='sumur bor dangkal/gali yang menyadap akuifer bebas (<40 m)';}
 else{
  const d=saran??limit,ratio=Number.isFinite(depth.debit)&&depth.debit>0?d/depth.debit:null,pct=ratio===null?'':' (Q SIPA/Qopt = '+Math.round(ratio*100)+'%)';
  if(zone==='perlindungan'){masa='paling lama 3 tahun';masaWhy='Zona Perlindungan/Imbuhan';}
  else if(zone==='aman'){
   // Jenis izin -> kelas debit (Q SIPA) -> rasio Q SIPA/Qopt -> masa berlaku. Syarat rasio tidak terpenuhi: paling lama 4 tahun.
   const q=fmt(d),r=ratio===null?'?':Math.round(ratio*100)+'%',chain=(cls,cond)=>(jenis.type||'Baru/Perpanjangan')+' → Q SIPA '+q+' ('+cls+') → Q SIPA/Qopt '+r+(cond?' ('+cond+')':'');
   if(d<100){masa='paling lama 7 tahun';masaWhy=chain('<100 m3/hari');}
   else if(d<=500){const ok=ratio!==null&&ratio<0.5;masa=ok?'paling lama 5 tahun':'paling lama 4 tahun';masaWhy=chain('100–500 m3/hari',ok?'<50%, syarat terpenuhi':'≥50%, syarat <50% tidak terpenuhi');}
   else{masa='paling lama 3 tahun';masaWhy=chain('>500 m3/hari');}
  }
  else if(zone==='rawan'){masa=d<=100?'paling lama 5 tahun':'paling lama 3 tahun';masaWhy='Zona Rawan, debit '+(d<=100?'≤100':'>100')+' m3/hari';}
  else if(zone==='kritis')masa='paling lama 4 tahun';
  else if(zone==='rusak')masa='paling lama 3 tahun (khusus perpanjangan)';
  else if(zone==='noncat')masa='paling lama 3 tahun';
  else masa='belum dapat ditetapkan: jenis zona "'+depth.zone+'" tidak dikenali';
  if(!masaWhy&&zone)masaWhy='Zona '+depth.zone+' (PP 28/2025, Permen ESDM 7/2026)';
  if(!jenis.type)masaWhy+=(masaWhy?'; ':'')+'jenis permohonan belum dikenali, dihitung sebagai Baru/Perpanjangan';
  if(free&&!shallow)masaWhy+=(masaWhy?'; ':'')+'sebagian screen di akuifer bebas — sumur bor dangkal/gali paling lama 3 tahun';
 }
 lines.push('Saran masa berlaku'+pending+': '+masa+(masaWhy?'\n  Dasar: '+masaWhy:''));
 const years=String(masa).match(/^paling lama (\d+) tahun/);
 ADVICE={debit:saran??null,years:years?Number(years[1]):null,complete:!!depth.complete,area,multi:!!multi,setujuFill};
 return lines.join('\n');
}

// Pecah ringkasan wilayah menjadi bagian per judul "Pengecekan ...:".
// ---------- Jarak antarsumur (Kepmen ESDM 195.K & 196.K/HK.02/MEM.G/2021) ----------
// Koordinat sumur permohonan dibandingkan dengan koordinat sumur lain milik perusahaan yang sama di Form Data Teknis Evaluator (Master data).
// ---------- Unduh tabel Jarak antarsumur: Excel (.xlsx) dan gambar (.jpg), mengikuti urutan tabel yang sedang tampil ----------
function tabelData(sec,t){
 const kelas=tr=>tr.classList.contains('y')?'y':tr.classList.contains('w')?'w':tr.classList.contains('g')?'g':'';
 const rows=[...t.rows].slice(1).map(tr=>({c:[...tr.cells].map(td=>clean(td.textContent)),k:kelas(tr)}));
 const jauh=(sec.table2?.rows||[]).map(r=>({c:r.map(x=>clean(x)),k:'x'}));
 const m=sec.table.meta||{};
 const info=['Perusahaan: '+(m.pers||'-'),'Sumur dimohonkan: '+(m.sumur||'-')+' ('+(m.titik||'-')+')',(m.cat?'CAT '+m.cat:'')+(m.aturan?' · '+m.aturan:''),m.tracking?'Tracking: '+m.tracking:''].filter(Boolean);
 return {umum:!!sec.table.umum,head:sec.table.head,rows,jauh,info,judul:'Jarak Antarsumur'+(m.pers?' — '+m.pers:''),nama:('Jarak_antarsumur_'+(m.pers||'')+'_'+(m.tracking||'')).replace(/[^\w]+/g,'_').replace(/_+$/,'').slice(0,90)};
}
function unduhBlob(blob,nama){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nama;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}
// .xlsx minimal (ZIP tanpa kompresi) — terbuka di Excel dan Google Sheets.
function buatXlsx(d){
 const esc=v=>String(v).replace(/[<&>"]/g,c=>({'<':'&lt;','&':'&amp;','>':'&gt;','"':'&quot;'}[c]));
 const col=i=>{let s='';i++;while(i){const r=(i-1)%26;s=String.fromCharCode(65+r)+s;i=Math.floor((i-1)/26);}return s;};
 const isNum=v=>/^-?\d+(\.\d+)?$/.test(v)&&!/^0\d/.test(v)&&v.length<16;
 const style={'':0,h:1,w:2,g:3,y:4,x:5,t:6,i:7};
 let r=0;const xr=[];
 const row=(cells,st)=>{r++;xr.push('<row r="'+r+'">'+cells.map((v,i)=>{const ref=col(i)+r,s=style[st]||0;if(v===''||v==null)return '<c r="'+ref+'" s="'+s+'"/>';return isNum(v)?'<c r="'+ref+'" s="'+s+'"><v>'+v+'</v></c>':'<c r="'+ref+'" s="'+s+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is></c>';}).join('')+'</row>');};
 row([d.judul],'t');for(const x of d.info)row([x],'i');row([]);
 row(d.head,'h');for(const x of d.rows)row(x.c,x.k);
 if(d.jauh.length){row([]);row(['Sumur di lokasi usaha lain (lebih dari 1 km) — tidak dihitung'],'i');row(d.head,'h');for(const x of d.jauh)row(x.c,'x');}
 row([]);row(['Keterangan warna: '+(d.umum?'kuning = kurang dari 100 m':'merah = kurang dari jarak minimal')+'; hijau = memenuhi; ⧉ ganda = No. Registrasi tercatat di lebih dari satu baris.'],'i');
 const lebar=[22,9,26,24,14,13,13,24,14];
 const sheet='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"/></sheetViews><cols>'+d.head.map((_,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+(lebar[i]||16)+'" customWidth="1"/>').join('')+'</cols><sheetData>'+xr.join('')+'</sheetData></worksheet>';
 const fill=c=>'<fill><patternFill patternType="solid"><fgColor rgb="FF'+c+'"/><bgColor indexed="64"/></patternFill></fill>';
 const styles='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><name val="Calibri"/></font><font><i/><sz val="10"/><color rgb="FF667085"/><name val="Calibri"/></font></fonts>'
  +'<fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+fill('FFF500')+fill('FEE4E2')+fill('DCFAE6')+fill('FEF7C3')+fill('F2F4F7')+'</fills>'
  +'<borders count="2"><border/><border><left style="thin"><color rgb="FFD0D5DD"/></left><right style="thin"><color rgb="FFD0D5DD"/></right><top style="thin"><color rgb="FFD0D5DD"/></top><bottom style="thin"><color rgb="FFD0D5DD"/></bottom></border></borders>'
  +'<cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="8"><xf/><xf fontId="1" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf fillId="3" borderId="1" applyFill="1" applyBorder="1"/><xf fillId="4" borderId="1" applyFill="1" applyBorder="1"/><xf fontId="1" fillId="5" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/><xf fillId="6" borderId="1" applyFill="1" applyBorder="1"/><xf fontId="2" applyFont="1"/><xf fontId="3" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
 const files=[
  ['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
  ['_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
  ['xl/workbook.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Jarak antarsumur" sheetId="1" r:id="rId1"/></sheets></workbook>'],
  ['xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
  ['xl/worksheets/sheet1.xml',sheet],['xl/styles.xml',styles]];
 // ZIP (metode simpan)
 const enc=new TextEncoder(),T=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0;}
 const crc=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=T[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;};
 const parts=[],cent=[];let off=0;
 const u16=v=>[v&255,(v>>8)&255],u32=v=>[v&255,(v>>8)&255,(v>>16)&255,(v>>>24)&255];
 for(const [n,txt] of files){const nm=enc.encode(n),data=enc.encode(txt),c=crc(data);
  const lh=new Uint8Array([...u32(0x04034b50),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(data.length),...u32(data.length),...u16(nm.length),...u16(0)]);
  parts.push(lh,nm,data);
  cent.push(new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(data.length),...u32(data.length),...u16(nm.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]),nm);
  off+=lh.length+nm.length+data.length;}
 const cl=cent.reduce((a,b)=>a+b.length,0);
 const end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(cl),...u32(off),...u16(0)]);
 return new Blob([...parts,...cent,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
// Gambar tabel (.jpg) digambar ulang di canvas.
function buatJpg(d){
 const F='"Segoe UI",system-ui,Arial,sans-serif',pad=10,rh=30,S=2;
 const cv=document.createElement('canvas'),g=cv.getContext('2d');
 const all=[{c:d.head,k:'h'},...d.rows,...(d.jauh.length?[{sep:'Sumur di lokasi usaha lain (lebih dari 1 km) — tidak dihitung'},{c:d.head,k:'h'},...d.jauh]:[])];
 g.font='600 13px '+F;const w=d.head.map((_,i)=>Math.max(...all.filter(r=>r.c).map(r=>{g.font=(r.k==='h'?'700 ':'400 ')+'13px '+F;return g.measureText(r.c[i]||'').width;}))+pad*2);
 const W=Math.max(760,w.reduce((a,b)=>a+b,0)+40),top=40+d.info.length*20+20,H=top+all.length*rh+60;
 cv.width=W*S;cv.height=H*S;g.scale(S,S);g.fillStyle='#fff';g.fillRect(0,0,W,H);
 g.fillStyle='#FFF500';g.fillRect(0,0,W,6);g.fillStyle='#101828';g.font='800 18px '+F;g.fillText(d.judul,20,32);
 g.font='400 12.5px '+F;g.fillStyle='#475467';d.info.forEach((x,i)=>g.fillText(x,20,54+i*20));
 const bg={h:'#fffbd6',w:'#fee4e2',g:'#ecfdf3',y:'#fef7c3',x:'#f2f4f7','':'#fff'},fg={h:'#5c4f00',w:'#b42318',g:'#067647',y:'#713b12',x:'#667085','':'#101828'};
 let y=top;
 for(const r of all){
  if(r.sep){g.fillStyle='#667085';g.font='italic 600 12.5px '+F;g.fillText(r.sep,20,y+20);y+=rh;continue;}
  g.fillStyle=bg[r.k]||'#fff';g.fillRect(20,y,W-40,rh);g.strokeStyle='#eaecf0';g.beginPath();g.moveTo(20,y+rh);g.lineTo(W-20,y+rh);g.stroke();
  g.font=(r.k==='h'?'700 ':r.k==='y'?'600 ':'400 ')+'13px '+F;g.fillStyle=fg[r.k]||'#101828';
  let x=20;r.c.forEach((v,i)=>{g.fillText(v||'',x+pad,y+20);x+=w[i];});y+=rh;}
 g.font='italic 11.5px '+F;g.fillStyle='#667085';g.fillText((d.umum?'Kuning: kurang dari 100 m':'Merah: kurang dari jarak minimal')+' · Hijau: memenuhi · ⧉ ganda: No. Registrasi tercatat di lebih dari satu baris · AIRA — BKAT',20,y+26);
 return new Promise(res=>cv.toBlob(res,'image/jpeg',0.93));
}
function unduhTabelBar(sec,t){
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
 const bar=el('div','retrybar');bar.style.marginTop='8px';
 const b1=el('button','b retry','⬇ Unduh Excel (.xlsx)'),b2=el('button','b retry','⬇ Unduh gambar (.jpg)');b1.type=b2.type='button';
 b1.onclick=e=>{e.preventDefault();const d=tabelData(sec,t);unduhBlob(buatXlsx(d),d.nama+'.xlsx');};
 b2.onclick=async e=>{e.preventDefault();const d=tabelData(sec,t);unduhBlob(await buatJpg(d),d.nama+'.jpg');};
 const k=el('span','muted',' mengikuti urutan tabel yang sedang tampil');k.style.cssText='font-size:12px;color:#98a2b3;align-self:center';
 bar.append(b1,b2,k);return bar;
}
// Header tabel dapat diklik untuk mengurutkan (naik/turun). ID OSS diurutkan berdasarkan tanggal pengajuan (I-YYYYMMDD…).
function urutkanTabel(t,head){
 const kunci=(h,v)=>{v=String(v??'').trim();if(!v||v==='—')return null;
  if(/^jarak/i.test(h)){if(/^sama/i.test(v))return 0;const m=v.match(/([\d.,]+)\s*(km|m)\b/);if(!m)return null;const n=parseFloat(m[1].replace(',','.'));return m[2]==='km'?n*1000:n;}
  if(/^id oss/i.test(h)){const m=v.match(/(\d{8})/);return m?m[1]+'|'+v:'~'+v;}
  if(/registrasi/i.test(h)){const m=v.match(/^[\d.]+/);return m?m[0].split('.').map(x=>x.padStart(6,'0')).join('.'):'~'+v;}
  if(/debit|bujur|lintang/i.test(h)){const n=parseFloat(v.replace(',','.'));return isNaN(n)?null:n;}
  if(/^sumur/i.test(h)){const m=v.match(/^(\D*?)\s*(\d+)/);return m?m[1].toUpperCase()+'|'+m[2].padStart(5,'0'):v.toUpperCase();}
  return v.toUpperCase();};
 const ths=[...t.rows[0].cells];let aktif=-1,arah=1;
 ths.forEach((th,i)=>{th.classList.add('srt');const ic=document.createElement('span');ic.className='sic';ic.textContent='↕';th.append(ic);th.title='Klik untuk mengurutkan';
  th.onclick=()=>{arah=aktif===i?-arah:1;aktif=i;
   ths.forEach((x,j)=>{x.querySelector('.sic').textContent=j===i?(arah>0?'▲':'▼'):'↕';x.classList.toggle('on',j===i);});
   const rows=[...t.rows].slice(1).map((tr,k)=>({tr,k,v:kunci(head[i],tr.cells[i]?.textContent.replace(/\s*⚠\s*$/,''))}));
   rows.sort((a,b)=>{if(a.v==null||b.v==null)return a.v==null&&b.v==null?a.k-b.k:a.v==null?1:-1;
    const c=typeof a.v==='number'&&typeof b.v==='number'?a.v-b.v:String(a.v).localeCompare(String(b.v),'id',{numeric:true});return c?c*arah:a.k-b.k;});
   rows.forEach(r=>t.append(r.tr));};});
}
const SAMA_MAKS=50;
function jarakAturan(cat,zone){
 const c=String(cat||''),z=String(zone||'').toLowerCase().replace(/\s+/g,' ').trim().replace(/^zona /,'');
 if(/jakarta/i.test(c)){const kep='Kepmen ESDM 195.K/HK.02/MEM.G/2021 tentang Penetapan Zona Konservasi Air Tanah pada CAT Jakarta';
  if(/^aman/.test(z))return {m:150,kep};if(/^rawan/.test(z))return {m:200,kep};return {m:null,kep};}
 if(/serang/i.test(c)){const kep='Kepmen ESDM 196.K/HK.02/MEM.G/2021 tentang Penetapan Zona Konservasi Air Tanah pada CAT Serang-Tangerang';
  if(/^aman ii\b/.test(z))return {m:300,kep};if(/^aman( i)?\b/.test(z))return {m:150,kep};if(/^rawan/.test(z))return {m:200,kep};return {m:null,kep};}
 return null;
}
function jarakMeter(a,b){const R=6371008.8,rad=x=>x*Math.PI/180,dLat=rad(b[1]-a[1]),dLng=rad(b[0]-a[0]);
 const h=Math.sin(dLat/2)**2+Math.cos(rad(a[1]))*Math.cos(rad(b[1]))*Math.sin(dLng/2)**2;return 2*R*Math.asin(Math.min(1,Math.sqrt(h)));}
const angkaKoord=v=>{const m=String(v??'').replace(/\s/g,'').replace(/,(?=\d)/,'.').match(/-?\d+(?:\.\d+)?/);const n=m?Number(m[0]):NaN;return Number.isFinite(n)?n:NaN;};
const CARI_CACHE=new Map();
function cariSumurPerusahaan(nama){
 const key=String(nama||'').toLowerCase().trim(),hit=CARI_CACHE.get(key);if(hit&&Date.now()-hit.t<300000)return hit.p;
 const p=cariSumurPerusahaanBaru(nama);CARI_CACHE.set(key,{t:Date.now(),p});p.then(r=>{if(!r.ok)CARI_CACHE.delete(key);});return p;
}
function cariSumurPerusahaanBaru(nama){
 return new Promise(res=>{
  const W=typeof unsafeWindow!=='undefined'?unsafeWindow:window,nonce=Math.random().toString(36).slice(2)+Date.now();
  const h=e=>{if(e.origin!==location.origin||!e.data||e.data.kind!=='AIRA_SUMUR_HASIL'||e.data.nonce!==nonce)return;clearTimeout(t);W.removeEventListener('message',h);res(e.data);};
  const t=setTimeout(()=>{W.removeEventListener('message',h);res({ok:false,message:'Script "Lampiran & Data Lengkap" tidak merespons. Pastikan versi 3.22 terpasang dan token sudah diisi.'});},95000);
  W.addEventListener('message',h);W.postMessage({kind:'AIRA_SUMUR_CARI',nonce,nama},location.origin);
 });
}
async function jarakSection(point,nama,region,well){
 const jarakTeksAwal=d=>d==null?'—':d>=1000?(d/1000).toFixed(2).replace('.',',')+' km':Math.round(d)+' m';
 // Nomor sumur sama = sumur yang sama (data izin/evaluasi sebelumnya); berlaku untuk semua jenis Pengusahaan dan Persetujuan.
 const nomorSumur=w=>{const m=String(w||'').match(/(\d+)/);return m?Number(m[1]):null;},nomorIni=nomorSumur(well?.name);
 // Nomor sama dianggap sumur yang sama hanya bila lokasinya sama: kecamatan lalu desa/kelurahan (berurutan).
 // Bila berbeda, berarti perusahaan yang sama punya sumur di lokasi lain (tidak apa-apa).
 const admKey=v=>String(v||'').toLowerCase().replace(/^\s*(desa\s*\/\s*kelurahan|desa|kelurahan|kel\.?|kecamatan|kec\.?)\s+/,'').replace(/[^a-z0-9]/g,'');
 const areaNow=region?.area||region?.options?.[0]?.area||{};
 const lokasiSama=w=>{const k1=admKey(areaNow.kecamatan),k2=admKey(w.kecamatan);if(k1&&k2&&k1!==k2)return false;const d1=admKey(areaNow.desa),d2=admKey(w.desa);if(d1&&d2&&d1!==d2)return false;return true;};
 const area=region?.area||region?.options?.[0]?.area,zone=String(region?.depth?.zone||region?.options?.[0]?.depth?.zone||'').replace(/^zona\s+/i,'');
 let aturan=jarakAturan(area?.cat,zone);
 // CAT selain Jakarta dan Serang-Tangerang (belum ada Kepmen jarak): batas evaluasi 100 m dari sumur yang dimohonkan.
 if(!aturan){if(!clean(area?.cat))return null;aturan={m:100,kep:'',umum:true};}
 const sec={title:'Jarak antarsumur',lines:[]};
 const batas=aturan.m?'Zona '+zone+' CAT '+area.cat+': Jarak antarsumur minimal '+aturan.m+' meter':'Zona '+(zone||'?')+' CAT '+area.cat+': Jarak antarsumur mengacu peraturan perundang-undangan';
 if(aturan.umum)sec.lines.push('CAT '+area.cat+': Jarak antarsumur minimal 100 meter dari sumur yang dimohonkan (batas evaluasi untuk CAT selain CAT Jakarta dan CAT Serang-Tangerang).');
 else if(!aturan.info)sec.lines.push(batas+' ('+aturan.kep+').');
 if(!clean(nama)){sec.badge={tone:'mid',text:'Nama perusahaan belum terbaca'};return sec;}
 const r=await cariSumurPerusahaan(nama);
 if(!r.ok){sec.badge={tone:'mid',text:'Belum dapat dicek'};sec.lines.push('Pencarian di Form Data Teknis Evaluator gagal: '+r.message);sec.retry=()=>jarakSection(point,nama,region,well);return sec;}
 const tracking=clean(detail('Nomor Tracking')),idOss=clean(detail('ID Izin (OSS)'));
 const list=[];
 for(const w of r.rows||[]){
  if(tracking&&clean(w.tracking)===tracking)continue; // baris permohonan ini sendiri
  const p=[angkaKoord(w.lng),angkaKoord(w.lat)];const ok=Number.isFinite(p[0])&&Number.isFinite(p[1])&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90;
  const nomorCocok=nomorIni!=null&&nomorSumur(w.sumur)===nomorIni;
  const d=ok?jarakMeter(point.map(Number),p):null;
  // Nomor sama + lokasi sama + jarak <= 50 m = sumur yang sama. Lebih jauh: dihitung sebagai sumur lain biasa.
  list.push({...w,d,samaNo:nomorCocok&&lokasiSama(w)&&(d==null||d<=SAMA_MAKS),lainLokasi:nomorCocok&&!lokasiSama(w)});
 }
 list.sort((a,b)=>(a.d??1e12)-(b.d??1e12));
 const tunggal='Tidak ada kepemilikan sumur lebih dari satu untuk '+clean(nama);
 const metaDasar={m:aturan.m,kep:aturan.kep,zona:'Zona '+zone+' CAT '+area.cat,nama:clean(nama),near:[],info:!!aturan.info};
 if(!list.length){sec.badge={tone:'ok',text:tunggal};sec.lines.push('Dicari di Form Data Teknis Evaluator (tanpa PT, CV, dan SB x): tidak ditemukan sumur lain selain sumur yang dimohonkan.');sec.meta={...metaDasar,tunggal:true};return sec;}
 // Nomor sumur sama dengan sumur ini = sumur yang sama dari izin sebelumnya (mis. perpanjangan): tidak dihitung jaraknya.
 const isSame=w=>w.samaNo||(w.d!=null&&w.d<5);
 const same=list.filter(isSame),near=aturan.m?list.filter(w=>!isSame(w)&&w.d!=null&&w.d<aturan.m):[];
 // Lebih dari 1 km = sumur di lokasi usaha lain: dipisah ke bagian tersendiri dan tidak dihitung.
 const JAUH=1000,jauh=list.filter(w=>!isSame(w)&&w.d!=null&&w.d>JAUH),dekat=list.filter(w=>!jauh.includes(w));
 const lain=dekat.filter(w=>!isSame(w));
 sec.badge=!lain.length?{tone:'ok',text:jauh.length?'Tidak ada sumur lain milik '+clean(nama)+' dalam radius 1 km':tunggal}:near.length?{tone:aturan.umum?'mid':'bad',text:'Terdapat '+near.length+' sumur yang memiliki jarak kurang dari '+aturan.m+' meter'}:aturan.m?{tone:'ok',text:'Semua sumur memiliki jarak aman dengan sumur yang dimohonkan'}:aturan.info?{tone:'info',text:'Terdapat '+lain.length+' sumur lain milik '+clean(nama)+'; terdekat '+jarakTeksAwal(lain.find(w=>w.d!=null)?.d)}:{tone:'mid',text:list.length+' sumur lain ditemukan'};
 // Alasan: jarak minimal berlaku terhadap SETIAP sumur lain; cukup satu sumur yang terlalu dekat untuk diberi peringatan.
 const nm=w=>clean(w.sumur)||'Baris '+w.row;
 const samaNo=list.filter(w=>w.samaNo),samaKoord=list.filter(w=>!w.samaNo&&w.d!=null&&w.d<5);
 if(samaNo.length)sec.lines.push(samaNo.map(nm).join(', ')+' adalah sumur yang sama dengan sumur yang dimohonkan (data izin/evaluasi sebelumnya), tidak dihitung dalam aturan jarak.');
 {const beda=list.filter(w=>w.lainLokasi);if(beda.length)sec.lines.push(beda.map(w=>nm(w)+' ('+[clean(w.desa),clean(w.kecamatan)&&(/^kec/i.test(clean(w.kecamatan))?clean(w.kecamatan):'Kec. '+clean(w.kecamatan))].filter(Boolean).join(', ')+')').join(', ')+' bernomor sama tetapi berada di lokasi lain, jadi dihitung sebagai sumur lain milik perusahaan.');}
 // No. Registrasi ganda: satu No. Registrasi di 2+ baris dengan nomor urut sumur berbeda ATAU lokasi berjauhan (> 50 m) -> ditandai "⧉ ganda".
 // Nomor urut sama dan lokasi berdekatan dianggap riwayat sumur yang sama (aman, tidak ditandai).
 const regKey=w=>{const r=clean(w.reg);return r&&!/^0$/.test(r)?r:'';},regGrup=new Map();for(const w of list){const k=regKey(w);if(k){if(!regGrup.has(k))regGrup.set(k,[]);regGrup.get(k).push(w);}}
 const regCount=new Map();
 for(const [k,ws] of regGrup){if(ws.length<2)continue;let beda=false;
  for(let a=0;a<ws.length&&!beda;a++)for(let b=a+1;b<ws.length&&!beda;b++){const A=ws[a],B=ws[b];
   if(nomorSumur(A.sumur)!==nomorSumur(B.sumur)){beda=true;break;}
   const pa=[angkaKoord(A.lng),angkaKoord(A.lat)],pb=[angkaKoord(B.lng),angkaKoord(B.lat)];
   if(pa.every(Number.isFinite)&&pb.every(Number.isFinite)&&jarakMeter(pa,pb)>SAMA_MAKS)beda=true;}
  if(beda)regCount.set(k,ws.length);}
 if(regCount.size)sec.lines.push('No. Registrasi ganda (nomor urut atau lokasi sumur berbeda, ditandai ⧉): '+[...regCount.keys()].map(k=>k+' ('+regGrup.get(k).map(w=>nm(w)+' '+jarakTeksAwal(w.d)).join(', ')+')').join('; ')+'. Periksa kemungkinan salah input No. Registrasi.');
 if(samaKoord.length)sec.lines.push('Koordinat '+samaKoord.map(nm).join(', ')+' sama dengan sumur ini: periksa apakah sumur yang sama atau koordinat yang keliru.');
 if(dekat.length)sec.lines.push(!lain.length?'Data sumur ini di Form Data Teknis Evaluator:':dekat.length+' sumur lain milik '+clean(nama)+' dalam radius 1 km di Form Data Teknis Evaluator'+(r.more?' (300 pertama)':'')+(dekat.length>8?', urut dari yang terdekat':'')+':');
 const jarakTeks=(d,w)=>(d==null?'koordinat tidak terbaca':d<5?'sama (0 m)':d>=1000?(d/1000).toFixed(2).replace('.',',')+' km':Math.round(d)+' m')+(w&&w.samaNo?' (sumur sama)':'');
 const shown=dekat;
 const regT=w=>{const r=clean(w.reg);return r&&!/^0$/.test(r)?r+((regCount.get(r)||0)>1?' ⧉ ganda':''):'—';};
 sec.table={head:['No. Registrasi','Sumur','Jenis Perizinan','Jarak','Debit Akhir (m³/hari)','Bujur','Lintang','ID OSS','Tracking'],
  rows:shown.map(w=>[regT(w),nm(w),clean(w.jenis)||'—',jarakTeks(w.d,w)+(!isSame(w)&&w.d!=null&&aturan.m&&w.d<aturan.m?' ⚠':''),clean(w.debit)||'—',clean(w.lng)||'—',clean(w.lat)||'—',clean(w.id)||'—',clean(w.tracking)||'—']),
  warn:shown.map(w=>!isSame(w)&&w.d!=null&&!!aturan.m&&w.d<aturan.m),
  pass:shown.map(w=>!isSame(w)&&w.d!=null&&!!aturan.m&&w.d>=aturan.m),
  umum:!!aturan.umum};
 if(sec.table)sec.table.meta={pers:clean(nama),sumur:clean(well?.name)||'',titik:Number(point[1]).toFixed(6)+', '+Number(point[0]).toFixed(6),cat:clean(area?.cat)||'',aturan:aturan.m?'Jarak minimal '+aturan.m+' m':'',tracking:clean(detail('Nomor Tracking'))};
 if(!shown.length)delete sec.table;
 // Data peta sebaran: sumur yang dimohonkan di tengah, sumur lain dalam radius 1 km (koordinat terbaca).
 {const pts=dekat.filter(w=>w.d!=null).map(w=>({n:nm(w),lng:angkaKoord(w.lng),lat:angkaKoord(w.lat),d:w.d,reg:regT(w),debit:clean(w.debit)||'—',jenis:clean(w.jenis)||'—',same:isSame(w),warn:!isSame(w)&&!!aturan.m&&w.d<aturan.m}));
  if(pts.length)sec.map={lng:Number(point[0]),lat:Number(point[1]),nama:clean(well?.name)||'Sumur dimohonkan',m:aturan.m||null,umum:!!aturan.umum,pers:clean(nama),pts};}
 const baris=w=>[regT(w),nm(w),clean(w.jenis)||'—',jarakTeks(w.d,w),clean(w.debit)||'—',clean(w.lng)||'—',clean(w.lat)||'—',clean(w.id)||'—',clean(w.tracking)||'—'];
 if(jauh.length)sec.table2={title:'Sumur di lokasi usaha lain (lebih dari 1 km) · '+jauh.length+' sumur — tidak dihitung',head:['No. Registrasi','Sumur','Jenis Perizinan','Jarak','Debit Akhir (m³/hari)','Bujur','Lintang','ID OSS','Tracking'],rows:jauh.map(baris)};
 sec.plainRows=[...(sec.table?sec.table.rows:[]).map(r=>'  '+r.join(' | ')),...(sec.table2?['  -- lokasi usaha lain (> 1 km), tidak dihitung --',...sec.table2.rows.map(r=>'  '+r.join(' | '))]:[])];
 sec.meta={...metaDasar,near:near.map(w=>({n:nm(w),d:Math.round(w.d)})),tunggal:!lain.length&&!jauh.length,radius:!lain.length&&!!jauh.length,lain:lain.length,terdekat:jarakTeksAwal(lain.find(w=>w.d!=null)?.d)};
 return sec;
}
// ---------- Izin Perpanjangan: kesesuaian koordinat SIPA lama dengan data teknis INLINE (toleransi 50 m) ----------
// Data teknis dianggap sama dengan foto geotagging. Koordinat SIPA diambil dari Form Data Teknis Evaluator (sumur yang sama) bila ada,
// dan dapat diketik/diubah evaluator sesuai PDF SIPA Lama.
const TOLERANSI_SIPA_M=50;
// Lampiran Dokumen Persyaratan (sama dengan Download Lampiran): dipakai untuk membuka PDF SIPA Lama.
function lampiranBase(){
 const page=new URL(location.href),role=page.pathname.match(/^\/inline\/internal\/(PermohonanIzinStaf|PermohonanIzinPre)\//)?.[1];
 const pattern=/(?:https:\/\/ngantor\.esdm\.go\.id)?\/inline\/internal\/(?:PermohonanIzinStaf|PermohonanIzinPre)\/view-dokumen-persyaratan\/[^"'\s<>]+/g,routes=new Set();
 for(const sc of document.scripts)for(const m of String(sc.textContent||'').replace(/\\\//g,'/').matchAll(pattern)){const u=new URL(m[0],page.origin);if(u.origin===page.origin&&!u.search&&!u.hash)routes.add(u.href.replace(/\/$/,''));}
 const all=[...routes],same=role?all.filter(u=>new URL(u).pathname.startsWith('/inline/internal/'+role+'/')):[],c=same.length?same:all;
 return c.length===1?c[0]:null;
}
function lampiranSipa(){
 const card=document.querySelector('#card_dokumenPersyaratan');if(!card)return null;
 const list=[...card.querySelectorAll('.viewFIle')].map(a=>{const td=[...(a.closest('tr')?.querySelectorAll(':scope > td')||[])].find(c=>c.querySelector('div')&&clean(c.querySelector('div').textContent).replace(/\*required/i,'').length>3);
  return {id:a.getAttribute('data-id'),title:clean(td?.querySelector('div')?.firstChild?.textContent||td?.querySelector('div')?.textContent||'').replace(/\*required/i,'').trim()};}).filter(x=>/^\d+$/.test(x.id||''));
 return list.find(x=>/sipa\s*lama/i.test(x.title))||list.find(x=>/\bsipa\b/i.test(x.title))||list.find(x=>/izin\s+(lama|sebelumnya)/i.test(x.title))||null;
}
const LAMPIRAN_URL=new Map();
async function bukaLampiran(item){
 if(LAMPIRAN_URL.has(item.id))return LAMPIRAN_URL.get(item.id);
 const base=lampiranBase();if(!base)throw Error('Alamat lampiran tidak ditemukan. Buka Dokumen Persyaratan lalu coba lagi.');
 const r=await fetch(base+'/'+item.id,{credentials:'same-origin'});if(!r.ok)throw Error('Lampiran gagal dibuka: HTTP '+r.status);
 const bytes=new Uint8Array(await r.arrayBuffer()),head=String.fromCharCode(...bytes.slice(0,8));
 const type=head.startsWith('%PDF-')?'application/pdf':bytes[0]===0xFF&&bytes[1]===0xD8?'image/jpeg':head.slice(1,4)==='PNG'?'image/png':'';
 if(!type)throw Error('Lampiran bukan PDF/gambar (mungkin sesi INLINE habis). Refresh INLINE lalu coba lagi.');
 const out={url:URL.createObjectURL(new Blob([bytes],{type})),type};LAMPIRAN_URL.set(item.id,out);return out;
}
// ---------- Hasil tombol Cocokkan Koordinat (script Cek Gambar Konstruksi), disimpan per nomor tracking ----------
const PW=typeof unsafeWindow!=='undefined'?unsafeWindow:window;
function cocokRec(){try{const t=clean(detail('Nomor Tracking'));return JSON.parse(PW.localStorage.getItem('aira-cocok:'+(t||PW.location.pathname))||'null');}catch{return null;}}
function cocokGeoPoint(r){const n=v=>{const t=String(v??'').trim().replace(',','.');return /^-?\d{1,3}(\.\d+)?$/.test(t)?Number(t):NaN;};
 if(!r?.geo)return null;let la=n(r.geo.lat),lo=n(r.geo.lng);if(!Number.isFinite(la)||!Number.isFinite(lo))return null;if(Math.abs(la)>90)[la,lo]=[lo,la];return [lo,la];}
function cocokSection(){
 const tampil=(body,el)=>{body.textContent='';const r=cocokRec();
  const badge=!r||r.status==='belum'?{tone:'mid',text:'Belum dicocokkan dengan foto geotagging'+(r?.perpanjangan?' / SIPA Lama':'')}:r.status==='kembali'?{tone:'bad',text:'Tidak sesuai — berkas dikembalikan'}:{tone:'ok',text:'Sesuai foto geotagging'+(r.perpanjangan?' dan SIPA Lama':'')};
  body.append(el('span','badge '+badge.tone,badge.text));
  const f=v=>(v||0).toFixed(1).replace('.',',')+' m';
  const baris=[];
  if(r?.geo)baris.push('Foto geotagging: '+r.geo.lat+', '+r.geo.lng+(r.dGeo!=null?' (beda '+f(r.dGeo)+', toleransi 10 m)':''));
  if(r?.sipa)baris.push('SIPA Lama: '+r.sipa.lat+', '+r.sipa.lng+(r.dSipa!=null?' (beda '+f(r.dSipa)+', toleransi 50 m)':''));
  for(const b of baris){const d=el('div','line',b);d.style.marginTop='6px';body.append(d);}
  if(r?.narasi){const d=el('div','line'+(r.status==='kembali'?' warn':''),r.narasi);d.style.marginTop='8px';body.append(d);}
  const bar=el('div','retrybar');const b=el('button','b retry','📍 '+(r&&r.status!=='belum'?'Buka lagi':'Buka')+' Cocokkan Koordinat');b.type='button';b.onclick=()=>PW.postMessage({kind:'AIRA_COCOK_OPEN'},PW.location.origin);bar.append(b);body.append(bar);
  const ket=el('div','line muted','Cek lokasi memakai koordinat di form evaluator INLINE; samakan dengan foto geotagging lewat tombol 💾 Simpan di Cocokkan Koordinat. Jarak antarsumur memakai koordinat foto geotagging bila sudah diisi.');body.append(ket);};
 return {title:'Koordinat sumur (Cocokkan Koordinat)',custom:(body,el)=>{tampil(body,el);
  const dengar=e=>{if(!body.isConnected){PW.removeEventListener('message',dengar);return;}if(e.origin!==PW.location.origin||e.data?.kind!=='AIRA_COCOK_HASIL')return;tampil(body,el);};PW.addEventListener('message',dengar);}};
}
async function sipaSection(point,nama,well){
 const nomor=w=>{const m=String(w||'').match(/(\d+)/);return m?Number(m[1]):null;},target=nomor(well?.name);
 let cand=null,info='';
 if(clean(nama)){const r=await cariSumurPerusahaan(nama);
  if(r.ok){const tracking=clean(detail('Nomor Tracking'));
   const rows=(r.rows||[]).filter(w=>clean(w.tracking)!==tracking&&Number.isFinite(angkaKoord(w.lng))&&Number.isFinite(angkaKoord(w.lat)));
   const same=target==null?[]:rows.filter(w=>nomor(w.sumur)===target);
   // Utamakan sumur bernomor sama yang berjarak <= 50 m dari sumur yang dimohonkan (data terbaru); bila tidak ada, yang terdekat.
   // Sumur bernomor sama tetapi jauh kemungkinan salah nomor urut, jadi tidak dipakai lebih dulu.
   const jr=w=>jarakMeter(point.map(Number),[angkaKoord(w.lng),angkaKoord(w.lat)]);
   const dekat=same.filter(w=>jr(w)<=SAMA_MAKS).sort((a,b)=>b.row-a.row);
   cand=dekat[0]||same.sort((a,b)=>jr(a)-jr(b)||b.row-a.row)[0]||null;
   info=cand?'Koordinat SIPA diisi dari Form Data Teknis Evaluator baris '+cand.row+' ('+(clean(cand.sumur)||'sumur')+(clean(cand.reg)&&!/^0$/.test(clean(cand.reg))?', No. Registrasi '+clean(cand.reg):'')+(cand.jenis?', '+cand.jenis:'')+(cand.tanggal?', evaluasi '+cand.tanggal:'')+'). Cocokkan dengan PDF SIPA Lama.':'Sumur '+(well?.name||'ini')+' belum ditemukan di Form Data Teknis Evaluator. Ketik koordinat dari PDF SIPA Lama.';
  }else{info='Pencarian di Form Data Teknis Evaluator gagal ('+r.message+'). Ketik koordinat dari PDF SIPA Lama.';var gagalCari=true;}
 }else info='Nama perusahaan belum terbaca. Ketik koordinat dari PDF SIPA Lama.';
 const sec={title:'Koordinat SIPA (Perpanjangan)',lines:[]};
 if(typeof gagalCari!=='undefined'&&gagalCari)sec.retry=()=>sipaSection(point,nama,well);
 let pt=point.map(Number);
 const hasil=(lng,lat)=>{const a=angkaKoord(lng),b=angkaKoord(lat);if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a)>180||Math.abs(b)>90)return null;const d=jarakMeter(pt,[a,b]);return {d,ok:d<=TOLERANSI_SIPA_M};};
 const teks=h=>h==null?'Isi Bujur dan Lintang sesuai SIPA Lama':(h.ok?'Koordinat sesuai: selisih '+h.d.toFixed(1).replace('.',',')+' m (toleransi maksimal '+TOLERANSI_SIPA_M+' m)':'Koordinat tidak sesuai: selisih '+(h.d>=1000?(h.d/1000).toFixed(2).replace('.',',')+' km':h.d.toFixed(1).replace('.',',')+' m')+', melebihi toleransi '+TOLERANSI_SIPA_M+' m');
 const awal=cand?hasil(cand.lng,cand.lat):null;sec.state=awal;
 sec.plain=['Aturan: toleransi perbedaan koordinat SIPA yang diperpanjang dengan foto geotagging/data teknis maksimal '+TOLERANSI_SIPA_M+' m, sepanjang masih di area wilayah usaha pemohon.',info,
  'Data teknis INLINE: Bujur '+point[0]+', Lintang '+point[1],'SIPA: '+(cand?'Bujur '+clean(cand.lng)+', Lintang '+clean(cand.lat):'belum diisi'),'Hasil: '+teks(awal)];
 sec.lines=sec.plain;
 sec.custom=(body,mk)=>{
  body.append(mk('div','line','Toleransi perbedaan koordinat SIPA yang diperpanjang dengan foto geotagging/data teknis maksimal '+TOLERANSI_SIPA_M+' m, sepanjang masih di area wilayah usaha pemohon.'));
  const badge=mk('span','badge');badge.style.marginTop='8px';
  const grid=mk('div','sg');
  const row=(label,lng,lat,edit)=>{const r=mk('div','sr');r.append(mk('div','sl',label));
   const f=(v,ph)=>{if(!edit){const x=mk('div','sv',v);return x;}const x=document.createElement('input');x.className='si';x.value=v||'';x.placeholder=ph;x.inputMode='decimal';return x;};
   const a=f(lng,'Bujur, mis. 106.812345'),b=f(lat,'Lintang, mis. -6.212345');r.append(a,b);grid.append(r);return [a,b];};
  const [da,db]=row('Data teknis INLINE',String(point[0]),String(point[1]),false);
  const [ia,ib]=row('SIPA Lama',cand?clean(cand.lng):'',cand?clean(cand.lat):'',true);
  const upd=()=>{const h=hasil(ia.value,ib.value);sec.state=h;badge.className='badge '+(h==null?'mid':h.ok?'ok':'bad');badge.textContent=teks(h);};
  ia.addEventListener('input',upd);ib.addEventListener('input',upd);
  body.append(grid,badge,mk('div','line muted',info));upd();
  // Tombol buka PDF SIPA Lama dari Dokumen Persyaratan, tampil di dalam bagian ini (bisa dibandingkan sambil mengetik).
  const lamp=lampiranSipa(),bar=mk('div','pdfbar');
  if(lamp){const bt=mk('button','b pdfb','📄 Lihat PDF SIPA Lama');bt.type='button';const tab=mk('button','b pdfb gh','↗ Tab baru');tab.type='button';const nm=mk('span','pdfn',lamp.title);
   const view=mk('div','pdfv');view.hidden=true;
   bt.onclick=async()=>{if(!view.hidden){view.hidden=true;bt.textContent='📄 Lihat PDF SIPA Lama';return;}bt.textContent='Membuka…';
    try{const f=await bukaLampiran(lamp);view.innerHTML='';if(f.type==='application/pdf'){const fr=document.createElement('iframe');fr.src=f.url+'#view=FitH';view.append(fr);}else{const im=document.createElement('img');im.src=f.url;view.append(im);}view.hidden=false;bt.textContent='✕ Tutup PDF';view.scrollIntoView({block:'nearest',behavior:'smooth'});}
    catch(e){bt.textContent='📄 Lihat PDF SIPA Lama';view.hidden=false;view.textContent=e.message;}};
   tab.onclick=async()=>{try{const f=await bukaLampiran(lamp);window.open(f.url,'_blank');}catch(e){view.hidden=false;view.textContent=e.message;}};
   bar.append(bt,tab,nm);body.append(bar,view);}
  else{bar.append(mk('span','pdfn','Lampiran SIPA Lama tidak ditemukan di Dokumen Persyaratan halaman ini.'));body.append(bar);}
  // Cocokkan koordinat isian INLINE dengan foto geotagging (pop up Cek Gambar Konstruksi, mode koordinat).
  // Koordinat diubah di Cek Gambar Konstruksi (pop up apa pun) -> baris Data teknis INLINE di sini ikut berubah.
  // Catatan: script ini berjalan di sandbox Tampermonkey, jadi pesan antar-script didengar lewat unsafeWindow.
  const W=typeof unsafeWindow!=='undefined'?unsafeWindow:window;
  const terapkan=c=>{const a=angkaKoord(c?.lng),b=angkaKoord(c?.lat);if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a)>180||Math.abs(b)>90)return;
   if(a===pt[0]&&b===pt[1])return;pt=[a,b];da.textContent=clean(c.lng);db.textContent=clean(c.lat);da.style.background=db.style.background='#fffbd1';upd();};
  const dengar=e=>{if(!body.isConnected){W.removeEventListener('message',dengar);return;}if(e.origin!==location.origin)return;const k=e.data?.kind;if(k==='AIRA_KOORDINAT_BERUBAH'||k==='AIRA_KGK_CLOSED')terapkan(e.data.coord);};
  W.addEventListener('message',dengar);
  if(document.documentElement.hasAttribute('data-aira-kgk')){const gb=mk('button','b pdfb','📍 Cocokkan koordinat dengan foto geotagging');gb.type='button';bar.prepend(gb);
   gb.onclick=()=>W.postMessage({kind:'AIRA_KGK_OPEN',mode:'koordinat',sipa:{lng:clean(ia.value),lat:clean(ib.value),info:cand?'Form Data Teknis Evaluator baris '+cand.row+(clean(cand.reg)&&!/^0$/.test(clean(cand.reg))?', No. Registrasi '+clean(cand.reg):''):''}},location.origin);}
 };
 return sec;
}
function regionSections(summary){
 const out=[];let cur=null;
 for(const line of String(summary||'').split('\n')){
  const m=line.match(/^Pengecekan (.+):$/);
  if(m){const t=m[1].replace(/^cat dan zona konservasi$/i,'CAT dan zona konservasi');cur={title:t.charAt(0).toUpperCase()+t.slice(1),lines:[]};out.push(cur);continue;}
  if(!cur){cur={title:'Wilayah',lines:[]};out.push(cur);}
  cur.lines.push(line);
 }
 return out;
}

// ---------- Jendela hasil Cek Lokasi Sumur (R18; tampilan AIRA R20) ----------
const AIRA_LOGO='data:image/png;base64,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';
function showReport(sections,plain,fill){
 document.getElementById('inline-cek-sumur-host')?.remove();
 const host=document.createElement('div');host.id='inline-cek-sumur-host';
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{all:initial}
 *{box-sizing:border-box}
 .back{position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:16px;font:14px/1.5 "Segoe UI",Arial,sans-serif;color:#1d2939;animation:fade .2s ease-out}
 .win{background:#fff;border-radius:18px;box-shadow:0 24px 64px rgba(16,24,40,.35);width:min(1240px,100%);max-height:calc(100vh - 24px);display:flex;flex-direction:column;overflow:hidden;animation:pop .26s cubic-bezier(.2,.9,.3,1.2);border:1px solid rgba(17,17,17,.12)}
 .closing .back,.back.closing{animation:fadeout .18s ease-in forwards}.back.closing .win{animation:popout .18s ease-in forwards}
 @keyframes fade{from{opacity:0}to{opacity:1}}@keyframes fadeout{to{opacity:0}}
 @keyframes pop{from{transform:translateY(10px) scale(.96);opacity:0}to{transform:none;opacity:1}}
 @keyframes popout{to{transform:translateY(6px) scale(.97);opacity:0}}
 @keyframes rise{from{transform:translateY(8px);opacity:0}to{transform:none;opacity:1}}
 header{background:#f5e62a;color:#111;padding:16px 20px;display:flex;align-items:center;gap:14px;border-bottom:1px solid rgba(17,17,17,.12)}
 header .logo{height:84px;width:auto;flex:none;object-fit:contain}
 header h2{margin:0;font:800 17px "Segoe UI",Arial,sans-serif;color:#111;letter-spacing:.01em}
 header .brand{font:700 11px "Segoe UI",Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#6b6413}
 header .sub{font-size:12px;color:#3d3a12;margin-top:2px}
 header .who{font:700 14px "Segoe UI",Arial,sans-serif;margin-top:4px;color:#111}
 header .meta{font-size:12.5px;margin-top:1px;color:#3d3a12}
 .x{all:unset;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-size:22px;line-height:1;color:#111;cursor:pointer;transition:background .15s,transform .15s}
 .x:hover{background:rgba(17,17,17,.1);transform:rotate(90deg)}
 main{overflow:auto;padding:16px 20px;display:flex;flex-direction:column;gap:12px;background:#fffdf0}
 section{border:1px solid #eee7a0;border-radius:14px;overflow:hidden;flex-shrink:0;background:#fff;animation:rise .3s cubic-bezier(.2,.9,.3,1) both}
 section:nth-child(2){animation-delay:.04s}section:nth-child(3){animation-delay:.08s}section:nth-child(4){animation-delay:.12s}section:nth-child(5){animation-delay:.16s}section:nth-child(n+6){animation-delay:.2s}
 section h3{margin:0;padding:9px 14px;background:#fffbd1;font:800 11.5px "Segoe UI",Arial,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#6b6413;border-bottom:1px solid #f3eeb8}
 .body{padding:11px 14px}
 .line{white-space:pre-wrap;word-break:break-word}
 .warn{color:#b42318;font-weight:700}
 .muted{color:#667085;font-size:12.5px}
 .badge{display:inline-block;padding:5px 12px;border-radius:999px;font-weight:700}
 .sg{display:grid;gap:6px;margin:8px 0}.pdfbar{display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap}button.b.pdfb{padding:7px 14px;font-size:13px}button.b.pdfb.gh{background:#fff}.pdfn{font-size:12.5px;color:#667085;min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pdfv{margin-top:8px;height:460px;border:1px solid #eee7a0;border-radius:10px;overflow:hidden;background:#525659;color:#fff;font-size:13px}.pdfv[hidden]{display:none}.pdfv iframe{width:100%;height:100%;border:0}.pdfv img{max-width:100%;display:block;margin:auto;background:#fff}.sr{display:grid;grid-template-columns:170px 1fr 1fr;gap:8px;align-items:center}.sl{font-weight:700;color:#5c4f00;font-size:13px}.sv{font:600 13.5px Consolas,monospace;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;padding:7px 10px}.si{font:600 13.5px Consolas,monospace;border:1px solid #d0d5dd;border-radius:8px;padding:7px 10px;outline:0;min-width:0}.si:focus{border-color:#c4b500;box-shadow:0 0 0 3px rgba(255,245,0,.35)}.line.muted{color:#667085;font-size:12.5px;margin-top:6px}
 .retrybar{margin-top:10px}button.b.retry{padding:7px 14px;font-size:13px}.jmapbox{margin-top:10px;border:1px solid #eee7a0;border-radius:10px;overflow:hidden}.jmapbox>summary{cursor:pointer;padding:8px 12px;font-weight:700;font-size:13px;background:#fffbd6;color:#5c4f00}.jmapw{position:relative;background:#1d2939}.jmap{display:block;width:100%;height:auto;user-select:none}.jctl{position:absolute;top:10px;left:10px;display:flex;flex-direction:column;gap:4px}.jctl button{all:unset;box-sizing:border-box;min-width:30px;height:30px;padding:0 8px;text-align:center;line-height:30px;background:#fff;color:#101828;font:700 14px system-ui;border-radius:6px;box-shadow:0 1px 4px rgba(0,0,0,.35);cursor:pointer}.jctl button.jly{font-size:11.5px;font-weight:600}.jctl button.on{background:#fff500}.jtip{position:absolute;z-index:3;max-width:220px;background:rgba(16,24,40,.94);color:#fff;font:12px/1.45 system-ui;padding:7px 9px;border-radius:7px;pointer-events:none}.jatt{position:absolute;right:0;bottom:0;background:rgba(255,255,255,.75);color:#344054;font:10px system-ui;padding:1px 5px}.jmsg{position:absolute;left:50%;top:10px;transform:translateX(-50%);background:#fffaeb;color:#93370d;border:1px solid #fedf89;font:12px system-ui;padding:6px 10px;border-radius:6px;max-width:70%}.jleg{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;padding:8px 12px;font-size:12px;color:#475467;border-top:1px solid #f2f4f7}.jleg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin:0 4px 0 6px;vertical-align:-1px}.jbtn{all:unset;cursor:pointer;padding:5px 10px;border:1px solid #d0d5dd;border-radius:7px;background:#fff;color:#101828;font:600 12px system-ui}.jbtn:hover{background:#fffbd6}.jlg{color:#667085}.waktu{font-size:11.5px;color:#98a2b3;text-align:right;padding:2px 4px 6px}.jt th.srt{cursor:pointer;user-select:none}.jt th.srt:hover{background:#fff3a3}.jt th .sic{margin-left:4px;font-size:10px;color:#b8a900}.jt th.on .sic{color:#5c4f00}.jls,.jld{display:inline-block;width:22px;height:0;border-top:2.5px solid #12b76a;margin:0 4px 0 8px;vertical-align:3px}.jld{border-top:2px dashed #06aed4}.jctl button.jan{margin-top:6px}.jt td:nth-child(3){white-space:normal;min-width:110px;max-width:170px}.jt td:nth-child(4){white-space:normal;min-width:90px}.jt th{white-space:normal!important;vertical-align:bottom}.jt2{margin-top:10px}.jt2>summary{cursor:pointer;font-size:13px;font-weight:700;color:#667085;padding:6px 0}.jt tr.jx td{color:#98a2b3;background:#fafafa}.jt{margin-top:10px;overflow:auto;max-height:340px;border:1px solid #eee7a0;border-radius:10px}.jt table{border-collapse:separate!important;border-spacing:0;width:100%;font-size:12.5px;table-layout:auto;border:0;border-radius:0;overflow:visible!important}.jt th{box-shadow:inset 0 -1px 0 #eee7a0}.jt td{word-break:normal}.jt th{background:#fffbd6;text-align:left;padding:7px 8px;font-weight:800;color:#5c4f00;white-space:nowrap;position:sticky;top:0;z-index:1}.jt td{padding:6px 8px;border-top:1px solid #f2ecb8;white-space:nowrap}.jt tr.y td{background:#fef7c3;color:#713b12;font-weight:600}.jt tr.yw td:nth-child(4){color:#b42318;font-weight:800}.jt tr.w td{background:#fef3f2;color:#b42318;font-weight:700}.jt tr.g td{background:#ecfdf3;color:#067647}
 .ok{background:#ecfdf3;color:#067647}.mid{background:#fffaeb;color:#93370d}.info{background:#eff8ff;color:#175cd3}.bad{background:#fef3f2;color:#b42318}
 .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-bottom:8px}
 .card{border:1px solid #e3d64a;border-radius:14px;padding:12px 14px;background:linear-gradient(180deg,#fffbd1,#fff);transition:transform .18s cubic-bezier(.2,.9,.3,1.3),box-shadow .18s}
 .card:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(17,17,17,.08)}
 .card .k{font-size:11.5px;color:#6b6413;font-weight:800;text-transform:uppercase;letter-spacing:.05em}
 .card .v{font-size:21px;font-weight:800;margin-top:2px;color:#111}
 .card.no{border-color:#fecdca;background:linear-gradient(180deg,#fef3f2,#fff)}.card.no .k{color:#b42318}
 .detail{padding-left:12px;border-left:3px solid #eee7a0;margin:3px 0}
 .advhead{font-size:12px;color:#93370d;margin-bottom:8px}
 footer{border-top:1px solid #eee7a0;padding:12px 20px;display:flex;gap:8px;justify-content:flex-end;align-items:center;background:#fff}
 footer span{flex:1;font-size:12px;color:#067647}
 button.b.eval{border:2px solid #111;font-weight:800}button.b.eval:hover{background:#111;color:#FFF500}
 button.b{position:relative;overflow:hidden;border:1px solid #d0d5dd;border-radius:10px;padding:9px 18px;font:600 13.5px "Segoe UI",Arial,sans-serif;cursor:pointer;background:#fff;color:#1d2939;transition:transform .16s cubic-bezier(.2,.9,.3,1.3),box-shadow .18s,background .18s,border-color .18s}
 button.b:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 4px 12px rgba(17,17,17,.12)}
 button.b:active:not(:disabled){transform:scale(.97);box-shadow:0 1px 3px rgba(17,17,17,.12);transition-duration:.08s}
 button.b:focus-visible{outline:2px solid #111;outline-offset:2px}
 .copy{background:#fff;color:#1d2939}.close{background:#fff;color:#1d2939}
 button.b.fill{background:#f5e62a;border-color:#e3d64a;color:#111;font-weight:800}button.b.fill:hover:not(:disabled){background:#ffe94d}
 button.b.fill:disabled{background:#f2f4f7;border-color:#eaecf0;color:#98a2b3;cursor:not-allowed}
 .ripple{position:absolute;border-radius:50%;pointer-events:none;background:rgba(17,17,17,.12);transform:scale(0);animation:ripple .55s ease-out forwards}
 .fill .ripple{background:rgba(255,255,255,.55)}
 @keyframes ripple{to{transform:scale(1);opacity:0}}
 .confirm{display:none;overflow:auto;padding:16px 20px;background:#fffdf0;animation:rise .25s cubic-bezier(.2,.9,.3,1)}
 .ask{background:#fffbd1;border:1px solid #e3d64a;border-radius:14px;padding:12px 14px;margin-bottom:12px;color:#3d3a12}
 .ask strong{display:block;font-size:16px;margin-bottom:4px;color:#111}
 table{border-collapse:separate;border-spacing:0;width:100%;font-size:13px;table-layout:fixed;background:#fff;border:1px solid #eee7a0;border-radius:12px;overflow:hidden}
 td{word-break:break-word}
 th,td{border-bottom:1px solid #f3eeb8;padding:8px 10px;text-align:left;vertical-align:top}
 tr:last-child td{border-bottom:0}
 th{background:#fffbd1;font-size:11.5px;color:#6b6413;text-transform:uppercase;letter-spacing:.05em}
 td.new{background:#fffdf0;font-weight:700}
 .st-done{color:#067647;font-weight:700;animation:rise .25s ease-out}.st-fail,.st-skip{color:#b42318;font-weight:700}
 .warnbox{color:#b42318;margin:0 0 10px;padding-left:18px}
 .edit{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:7px 9px;font:600 13px/1.4 "Segoe UI",Arial,sans-serif;color:#1d2939;background:#fff;transition:border-color .15s,box-shadow .15s}
 .edit:focus{outline:0;border-color:#b8a90f;box-shadow:0 0 0 3px rgba(245,230,42,.5)}
 .edit.bad{border-color:#b42318;box-shadow:0 0 0 3px rgba(180,35,24,.15);animation:shake .3s}
 @keyframes shake{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
 textarea.edit{min-height:110px;resize:vertical;overflow:hidden}
 .hint{font-size:11.5px;color:#667085;margin-top:3px;font-weight:normal}
 @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
 </style>
 <div class="back"><div class="win" role="dialog" aria-modal="true" aria-label="Hasil Cek Lokasi Sumur">
 <header><img class="logo" alt="Kementerian ESDM" src="${AIRA_LOGO}"><div style="flex:1"><div class="brand">AIRA</div><h2>Hasil Cek Lokasi Sumur</h2><div class="who"></div><div class="meta"></div><div class="sub"></div></div><button class="x" title="Tutup">×</button></header>
 <main></main>
 <div class="confirm"></div>
 <footer><span></span><button class="b fill">Isi Otomatis</button><button class="b copy kes" title="Kesimpulan hasil cek, dapat dicatat ke evaluasi persyaratan">Kesimpulan</button><button class="b close">Tutup</button></footer>
 </div></div>`;
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
 const main=root.querySelector('main');
 root.querySelector('.sub').textContent=sections.subtitle||'';
 root.querySelector('.who').textContent=sections.who||'';
 root.querySelector('.meta').textContent=sections.meta||'';
 for(const k of ['who','meta'])if(!sections[k])root.querySelector('.'+k).remove();
 if(sections.waktu)setTimeout(()=>main.append(el('div','waktu','⏱ '+sections.waktu)),0);
 for(const sec of sections.items){
  const box=el('section');box.append(el('h3',null,sec.title));const body=el('div','body');box.append(body);
  // Isi bagian digambar lewat draw() agar bisa digambar ulang saat tombol "Coba lagi" diklik.
  const draw=(body,sec)=>{
  if(sec.custom){sec.custom(body,el);}
  else if(sec.badge){body.append(el('span','badge '+sec.badge.tone,sec.badge.text));for(const line of sec.lines||[]){if(!clean(line))continue;const d=el('div','line'+(/PERLU DIPERIKSA|belum dapat|gagal/i.test(line)?' warn':''),line);d.style.marginTop='6px';body.append(d);}
   if(sec.map){const M=sec.map,ESRI='https://server.arcgisonline.com/ArcGIS/rest/services/',
     LAY={sat:{g:'s',e:['World_Imagery']},hib:{g:'y',e:['World_Imagery','Reference/World_Transportation','Reference/World_Boundaries_and_Places']},peta:{g:'m',e:['World_Street_Map']}};
    let lay='hib',src='google',antar='dekat';const W=1100,H=450,DPR=Math.min(2,window.devicePixelRatio||1);
    const wx=(lng,z)=>256*2**z*(lng+180)/360,wy=(lat,z)=>{const s=Math.sin(lat*Math.PI/180);return 256*2**z*(0.5-Math.log((1+s)/(1-s))/(4*Math.PI));};
    const mpp=z=>156543.03392*Math.cos(M.lat*Math.PI/180)/2**z;
    const KX=Math.cos(M.lat*Math.PI/180)*111320,KY=110540,dm=(a,b)=>Math.hypot((a.lng-b.lng)*KX,(a.lat-b.lat)*KY);
    const pts=M.pts.filter(p=>isFinite(p.lng)&&isFinite(p.lat)&&p.lng&&p.lat);
    // sumur terdekat (selain sumur yang sama) diberi tanda merah
    {const c=pts.filter(p=>!p.same&&p.d>=5);if(c.length){const mn=Math.min(...c.map(p=>p.d));c.forEach(p=>{if(p.d===mn)p.near=true;});}}
    // pasangan antarsumur (tidak termasuk sumur yang dimohonkan); titik berimpit (< 5 m) diabaikan
    const pairs=[];for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const d=dm(pts[i],pts[j]);if(d>=5)pairs.push({a:pts[i],b:pts[j],d});}
    const pairNear=new Set();for(const p of pts){let best=null;for(const q of pairs)if((q.a===p||q.b===p)&&(!best||q.d<best.d))best=q;if(best)pairNear.add(best);}
    const ex=Math.max(30,M.m||0,...pts.map(p=>Math.abs(p.lng-M.lng)*KX)),ey=Math.max(30,M.m||0,...pts.map(p=>Math.abs(p.lat-M.lat)*KY));
    let z=20;while(z>3&&(ex/mpp(z)>W/2-110||ey/mpp(z)>H/2-50))z--;
    const POLY=(M.poly||[]).filter(q=>q.ring?.length>=3);let showPoly=POLY.length>0;
    // Status sumur terhadap poligon (dalam / di luar, jarak ke batas)
    let polyInfo='';if(POLY.length){const pt=[M.lng,M.lat];const ins=POLY.some(q=>{try{return pointInPolygon(pt,q.ring)!=='outside';}catch{return false;}});
     if(!ins){let dmin=Infinity;for(const q of POLY){try{dmin=Math.min(dmin,jarakKeBatas(pt,q.ring));}catch{}}
     // Aturan toleransi: titik sumur di luar garis batas poligon paling jauh TOLERANSI_PROYEK_M (10 m) tetap dinyatakan masuk.
     polyInfo=!Number.isFinite(dmin)?'Sumur di LUAR poligon lokasi proyek':dmin<=TOLERANSI_PROYEK_M?'Sumur '+dmin.toFixed(1).replace('.',',')+' m di luar garis poligon — masih masuk (toleransi '+TOLERANSI_PROYEK_M+' m)':'Sumur di LUAR poligon lokasi proyek ('+(dmin>=1000?(dmin/1000).toFixed(2).replace('.',',')+' km':Math.round(dmin)+' m')+' dari batas, toleransi '+TOLERANSI_PROYEK_M+' m)';}else polyInfo='Sumur di dalam poligon lokasi proyek';}
    const fitPoly=()=>{const all=[[M.lng,M.lat],...POLY.flatMap(q=>q.ring)];let fz=20;const f=zz=>{const xs=all.map(p=>wx(p[0],zz)),ys=all.map(p=>wy(p[1],zz));return [Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys),(Math.max(...xs)+Math.min(...xs))/2,(Math.max(...ys)+Math.min(...ys))/2];};
     while(fz>3){const [w,h]=f(fz);if(w<=W-180&&h<=H-90)break;fz--;}const r=f(fz);z=fz;cx=r[2];cy=r[3];draw2();};
    let cx=wx(M.lng,z),cy=wy(M.lat,z);
    const box=document.createElement('details');box.className='jmapbox';box.open=false;const su=document.createElement('summary');su.textContent='🛰 Peta sebaran sumur (citra satelit, radius 1 km) — klik untuk membuka';
    const wrap=el('div','jmapw'),cv=document.createElement('canvas');cv.width=W*DPR;cv.height=H*DPR;cv.className='jmap';const g=cv.getContext('2d');
    const tip=el('div','jtip');tip.hidden=true;const ctl=el('div','jctl');const att=el('div','jatt');const msg=el('div','jmsg');msg.hidden=true;
    wrap.append(cv,ctl,tip,att,msg);
    const btn=(t,ti,f)=>{const b=el('button','',t);b.type='button';b.title=ti;b.onclick=e=>{e.preventDefault();f(b);};ctl.append(b);return b;};
    const tiles=new Map();const stat={google:{ok:0,err:0},esri:{ok:0,err:0}};
    const urlOf=(S,L,tz,tx,ty)=>S==='google'?'https://mt'+((tx+ty)%4)+'.google.com/vt/lyrs='+L+'&hl=id&x='+tx+'&y='+ty+'&z='+tz:ESRI+L+'/MapServer/tile/'+tz+'/'+ty+'/'+tx;
    const tile=(S,L,tz,tx,ty)=>{const n=2**tz;tx=((tx%n)+n)%n;if(ty<0||ty>=n)return null;const k=S+'|'+L+'/'+tz+'/'+ty+'/'+tx;let t=tiles.get(k);
     if(!t){t={img:null};tiles.set(k,t);const bad=()=>{t.err=1;stat[S].err++;draw2();};
      try{GM_xmlhttpRequest({method:'GET',url:urlOf(S,L,tz,tx,ty),responseType:'blob',timeout:20000,
       onload:r=>{if(r.status!==200||!r.response)return bad();createImageBitmap(r.response).then(b=>{t.img=b;stat[S].ok++;draw2();}).catch(bad);},
       onerror:bad,ontimeout:bad});}catch(e){bad();}}
     return t;};
    const toS=(lng,lat)=>[wx(lng,z)-cx+W/2,wy(lat,z)-cy+H/2];
    let raf=0;const draw2=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;render();});};
    const lbl=(t,x,y,o={})=>{g.font=(o.w||600)+' '+(o.s||12)+'px system-ui,sans-serif';g.textAlign=o.a||'left';g.lineJoin='round';g.lineWidth=3.5;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(t,x,y);g.fillStyle=o.c||'#fff';g.fillText(t,x,y);};
    // tulisan jarak sejajar garis, di tengah garis (selalu terbaca, tidak terbalik)
    const lblGaris=(x1,y1,x2,y2,t,c,s)=>{let ang=Math.atan2(y2-y1,x2-x1);if(ang>Math.PI/2)ang-=Math.PI;if(ang<-Math.PI/2)ang+=Math.PI;
     g.font='700 '+(s||11)+'px system-ui,sans-serif';if(Math.hypot(x2-x1,y2-y1)<g.measureText(t).width+28)return;
     g.save();g.translate((x1+x2)/2,(y1+y2)/2);g.rotate(ang);lbl(t,0,-5,{a:'center',w:700,s:s||11,c});g.restore();};
    // CAT selain Jakarta & Serang-Tangerang (batas 100 m): sumur di bawah batas berwarna kuning/oranye, bukan merah.
    const WC=M.umum?'#fdb022':'#f04438',WT=M.umum?'#fedf89':'#ffb4ad',txtCol=p=>p.warn?WT:p.near?'#ffb4ad':'#fff';
    const warna=p=>p.same?'#d0d5dd':p.warn?WC:p.near?'#f04438':M.m?'#32d583':'#53b1fd';
    let hits=[],segs=[],hov=null,hovKey='';
    function render(){g.setTransform(DPR,0,0,DPR,0,0);g.fillStyle='#1d2939';g.fillRect(0,0,W,H);
     if(src==='google'&&stat.google.err>=4&&!stat.google.ok)src='esri';
     att.textContent=src==='google'?'Citra & peta © Google':'Citra © Esri, Maxar, Earthstar Geographics';
     const Ls=src==='google'?[LAY[lay].g]:LAY[lay].e;
     const x0=cx-W/2,y0=cy-H/2,t0x=Math.floor(x0/256),t0y=Math.floor(y0/256),t1x=Math.floor((x0+W)/256),t1y=Math.floor((y0+H)/256),n=2**z;
     for(const L of Ls)for(let ty=t0y;ty<=t1y;ty++)for(let tx=t0x;tx<=t1x;tx++){const t=tile(src,L,z,tx,ty);if(!t)continue;const dx=tx*256-x0,dy=ty*256-y0;
      if(t.img){g.drawImage(t.img,dx,dy,256,256);continue;}
      const wtx=((tx%n)+n)%n;for(let up=1;up<=5&&z-up>=0;up++){const p=tiles.get(src+'|'+L+'/'+(z-up)+'/'+(ty>>up)+'/'+(wtx>>up));if(p&&p.img){const s=256/2**up;g.drawImage(p.img,(wtx%2**up)*s,(ty%2**up)*s,s,s,dx,dy,256,256);break;}}}
     const st=stat[src];msg.hidden=!(st.err&&!st.ok);msg.textContent='Citra satelit gagal dimuat (cek koneksi / izinkan akses domain peta di Tampermonkey). Posisi sumur tetap ditampilkan.';
     const [sx,sy]=toS(M.lng,M.lat);
     if(showPoly)for(const q of POLY){g.beginPath();q.ring.forEach((p,i)=>{const [x,y]=toS(p[0],p[1]);i?g.lineTo(x,y):g.moveTo(x,y);});g.closePath();g.fillStyle='rgba(46,144,250,.20)';g.fill();g.lineWidth=2.5;g.strokeStyle='#2e90fa';g.setLineDash([]);g.stroke();
      let ax=0,ay=0;for(const p of q.ring){const [x,y]=toS(p[0],p[1]);ax+=x;ay+=y;}ax/=q.ring.length;ay/=q.ring.length;lbl('▱ Lokasi proyek '+q.name,ax,ay,{a:'center',w:700,c:'#b2ddff',s:12});}
     if(M.m){const r=M.m/mpp(z);g.beginPath();g.arc(sx,sy,r,0,7);g.fillStyle=M.umum?'rgba(253,176,34,.12)':'rgba(240,68,56,.10)';g.fill();g.setLineDash([7,5]);g.lineWidth=2;g.strokeStyle=M.umum?'#fdb022':'#ff5a4f';g.stroke();g.setLineDash([]);lbl('batas '+M.m+' m',sx+r*0.71+4,sy-r*0.71-4,{c:WT,w:700});}
     const P=new Map(pts.map(p=>[p,toS(p.lng,p.lat)]));
     // garis antarsumur: putus-putus biru muda
     const ps=antar==='semua'?pairs:antar==='dekat'?[...pairNear]:[];
     g.setLineDash([5,4]);g.lineWidth=1.5;g.strokeStyle='#67e8f9';for(const q of ps){const [a,b]=[P.get(q.a),P.get(q.b)];g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();}g.setLineDash([]);
     for(const q of ps){const [a,b]=[P.get(q.a),P.get(q.b)];lblGaris(a[0],a[1],b[0],b[1],Math.round(q.d)+' m','#a5f3fc',10.5);}
     segs=ps.map(q=>{const [a,b]=[P.get(q.a),P.get(q.b)];return {a:q.a,b:q.b,d:q.d,x1:a[0],y1:a[1],x2:b[0],y2:b[1],antar:true};});
     // garis dari sumur yang dimohonkan: garis penuh
     hits=[];const urut=pts.slice().sort((a,b)=>(a.near?1:0)-(b.near?1:0));
     for(const p of urut){const [x,y]=P.get(p);segs.push({a:null,b:p,d:p.d,x1:sx,y1:sy,x2:x,y2:y});}
     for(const p of urut){const [x,y]=P.get(p),col=warna(p);g.beginPath();g.moveTo(sx,sy);g.lineTo(x,y);g.lineWidth=p.near?4:p.warn?3:2;g.strokeStyle=col;g.globalAlpha=p.near||p.warn?1:.8;g.stroke();g.globalAlpha=1;}
     for(const p of urut){const [x,y]=P.get(p),col=warna(p);if(p.d>=5)lblGaris(sx,sy,x,y,Math.round(p.d)+' m',txtCol(p),p.near?12:11);}
     for(const p of urut){const [x,y]=P.get(p),col=warna(p);g.beginPath();g.arc(x,y,p.near?9:p.warn?8:7,0,7);g.fillStyle=col;g.fill();g.lineWidth=p.near?3:2;g.strokeStyle=p.near?'#fff500':'#fff';g.stroke();hits.push({x,y,p});}
     for(const h of hits)if(h.p.d>=5)lbl(h.p.n+(h.p.near?' (terdekat)':''),h.x+12,h.y+4,{w:700,c:txtCol(h.p)});
     g.beginPath();g.arc(sx,sy,10,0,7);g.fillStyle='#fff500';g.fill();g.lineWidth=3;g.strokeStyle='#000';g.stroke();
     lbl(M.nama+' (dimohonkan)',sx,sy+26,{a:'center',w:800,c:'#fff500'});
     // Sorotan saat kursor berada di atas garis atau titik
     if(hov){const terang=sg=>{g.lineCap='round';g.beginPath();g.moveTo(sg.x1,sg.y1);g.lineTo(sg.x2,sg.y2);g.lineWidth=10;g.strokeStyle='rgba(255,245,0,.45)';g.stroke();g.lineWidth=3.5;g.strokeStyle='#fff500';g.setLineDash(sg.antar?[7,4]:[]);g.stroke();g.setLineDash([]);g.lineCap='butt';
       lblGaris(sg.x1,sg.y1,sg.x2,sg.y2,Math.round(sg.d)+' m','#fff500',13.5);};
      const cincin=(x,y)=>{g.beginPath();g.arc(x,y,14,0,7);g.lineWidth=3.5;g.strokeStyle='#fff500';g.stroke();g.beginPath();g.arc(x,y,18,0,7);g.lineWidth=2;g.strokeStyle='rgba(255,245,0,.45)';g.stroke();};
      if(hov.kind==='l'){terang(hov.s);for(const e of [hov.s.a,hov.s.b]){const q=e?P.get(e):[sx,sy];cincin(q[0],q[1]);}}
      else{const q=P.get(hov.p);const sg=segs.find(x=>!x.antar&&x.b===hov.p);if(sg&&hov.p.d>=5)terang(sg);cincin(q[0],q[1]);}}
     const nice=[5,10,20,25,50,100,200,250,500,1000,2000,5000].find(v=>v/mpp(z)>=80)||5000,len=nice/mpp(z);
     g.fillStyle='rgba(255,255,255,.85)';g.fillRect(10,H-30,len+16,22);g.fillStyle='#101828';g.fillRect(18,H-14,len,3);g.font='600 11px system-ui';g.textAlign='left';g.fillText(nice>=1000?nice/1000+' km':nice+' m',18,H-18);
     lbl('U ▲',W-14,22,{a:'right',w:800,s:13});
     if(POLY.length&&polyInfo){g.font='700 12.5px system-ui,sans-serif';const tw=g.measureText(polyInfo).width+20,ox=(W-tw)/2,luar=/LUAR/.test(polyInfo);g.fillStyle=luar?'rgba(254,243,242,.95)':'rgba(239,248,255,.95)';g.fillRect(ox,10,tw,26);g.strokeStyle=luar?'#f04438':'#2e90fa';g.lineWidth=1.5;g.strokeRect(ox,10,tw,26);g.fillStyle=luar?'#b42318':'#175cd3';g.textAlign='center';g.fillText(polyInfo,W/2,28);}}
    const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];};
    const zoomAt=(nz,px,py)=>{nz=Math.max(3,Math.min(src==='google'?21:19,nz));if(nz===z)return;const f=2**(nz-z);cx=(cx+px-W/2)*f-(px-W/2);cy=(cy+py-H/2)*f-(py-H/2);z=nz;draw2();};
    let drag=null;cv.addEventListener('mousedown',e=>{drag=[e.clientX,e.clientY,cx,cy];cv.style.cursor='grabbing';e.preventDefault();});
    const dSeg=(x,y,s2)=>{const vx=s2.x2-s2.x1,vy=s2.y2-s2.y1,L=vx*vx+vy*vy||1,t=Math.max(0,Math.min(1,((x-s2.x1)*vx+(y-s2.y1)*vy)/L));return Math.hypot(x-(s2.x1+t*vx),y-(s2.y1+t*vy));};
    const setHov=v=>{const k=v?(v.kind==='p'?'p'+pts.indexOf(v.p):'l'+segs.indexOf(v.s)):'';if(k!==hovKey){hovKey=k;hov=v;draw2();}};
    const mv=e=>{if(drag){const r=cv.getBoundingClientRect(),k=W/r.width;cx=drag[2]-(e.clientX-drag[0])*k;cy=drag[3]-(e.clientY-drag[1])*k;tip.hidden=true;return draw2();}
     if(!cv.isConnected)return;const r=cv.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){tip.hidden=true;setHov(null);return;}
     const [x,y]=pos(e),h=hits.slice().reverse().find(h=>Math.hypot(h.x-x,h.y-y)<10);
     if(!h){let best=null,bd=7;for(const s2 of segs){const d=dSeg(x,y,s2);if(d<bd){bd=d;best=s2;}}
      if(!best){tip.hidden=true;cv.style.cursor='grab';setHov(null);return;}
      setHov({kind:'l',s:best});cv.style.cursor='pointer';const nmA=best.a?best.a.n:M.nama+' (dimohonkan)';
      tip.innerHTML='<b></b><br>'+(best.antar?'Jarak antarsumur':'Jarak ke sumur dimohonkan')+': <b>'+Math.round(best.d)+' m</b>';tip.querySelector('b').textContent=nmA+' ↔ '+best.b.n;
      tip.hidden=false;tip.style.left=Math.min(x*r.width/W+12,r.width-240)+'px';tip.style.top=(y*r.height/H+12)+'px';return;}
     setHov({kind:'p',p:h.p});cv.style.cursor='pointer';const p=h.p;
     tip.innerHTML='<b></b><br><span></span><br>Jarak ke sumur dimohonkan: '+(p.d<5?'0':Math.round(p.d))+' m'+(p.same?' (sumur sama)':p.near?' — terdekat':'')+(p.warn?' ⚠ < '+M.m+' m':'')+'<br>Debit akhir: '+p.debit+' m³/hari<br>No. Reg: '+p.reg+'<br>'+p.lat+', '+p.lng;
     tip.querySelector('b').textContent=p.n;tip.querySelector('span').textContent=p.jenis;
     tip.hidden=false;tip.style.left=Math.min(h.x*r.width/W+12,r.width-240)+'px';tip.style.top=(h.y*r.height/H+12)+'px';};
    const up=()=>{if(drag){drag=null;cv.style.cursor='grab';}};
    window.addEventListener('mousemove',mv);window.addEventListener('mouseup',up);
    cv.addEventListener('wheel',e=>{e.preventDefault();const [x,y]=pos(e);zoomAt(z+(e.deltaY<0?1:-1),x,y);},{passive:false});
    cv.addEventListener('dblclick',e=>{const [x,y]=pos(e);zoomAt(z+1,x,y);});
    btn('+','Perbesar',()=>zoomAt(z+1,W/2,H/2));btn('−','Perkecil',()=>zoomAt(z-1,W/2,H/2));
    const z0=z;btn('⌖','Kembali ke sumur dimohonkan',()=>{z=z0;cx=wx(M.lng,z);cy=wy(M.lat,z);draw2();});
    if(POLY.length){const pb=btn('▱ Lihat poligon proyek','Perkecil peta agar poligon lokasi proyek OSS dan sumur yang dimohonkan terlihat bersamaan',()=>{showPoly=true;fitPoly();});pb.className='jly on';}
    if(POLY.length)su.textContent='🛰 Peta sebaran sumur & poligon lokasi proyek (citra satelit) — klik untuk membuka';
    const lb={};for(const [k,t] of [['sat','Satelit'],['hib','Hibrid'],['peta','Peta']]){lb[k]=btn(t,'Ganti tampilan: '+t,()=>{lay=k;for(const b of Object.values(lb))b.classList.toggle('on',b===lb[lay]);draw2();});lb[k].className='jly'+(k===lay?' on':'');}
    const AN={dekat:'↔ Terdekat',semua:'↔ Semua',off:'↔ Sembunyi'},ab=btn(AN[antar],'Garis jarak antarsumur: terdekat / semua pasangan / sembunyikan',b=>{antar=antar==='dekat'?'semua':antar==='semua'?'off':'dekat';b.textContent=AN[antar];draw2();});ab.className='jly jan';
    const bar=el('div','jleg');
    const kml=()=>{const esc=s=>String(s).replace(/[<&>]/g,c=>({'<':'&lt;','&':'&amp;','>':'&gt;'}[c]));
     const pm=(n,lng,lat,st,d)=>'<Placemark><name>'+esc(n)+'</name><description>'+esc(d)+'</description><styleUrl>#'+st+'</styleUrl><Point><coordinates>'+lng+','+lat+',0</coordinates></Point></Placemark>';
     const sty=(id,c)=>'<Style id="'+id+'"><IconStyle><color>'+c+'</color><scale>1.1</scale><Icon><href>http://maps.google.com/mapfiles/kml/paddle/wht-blank.png</href></Icon></IconStyle></Style>';
     const s='<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>'+esc('Sebaran sumur '+(M.pers||''))+'</name>'+sty('mohon','ff00f5ff')+sty('dekat','ff3844f0')+sty('batas','ff3844f0')+sty('aman','ff83d532')+sty('sama','ffb3a298')+
      pm(M.nama+' (dimohonkan)',M.lng,M.lat,'mohon','Sumur yang dimohonkan')+pts.map(p=>pm(p.n+' · '+(p.d<5?'0':Math.round(p.d))+' m',p.lng,p.lat,p.same?'sama':p.near?'dekat':p.warn?'batas':'aman',p.jenis+'; Jarak '+(p.d<5?'0':Math.round(p.d))+' m; Debit akhir '+p.debit+' m³/hari; No. Reg '+p.reg)).join('')+'</Document></kml>';
     const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'application/vnd.google-earth.kml+xml'}));a.download='Sebaran_sumur_'+String(M.pers||'perusahaan').replace(/[^\w]+/g,'_').slice(0,60)+'.kml';document.body.append(a);a.click();a.remove();};
    const b1=el('button','jbtn','🌍 Unduh KML (buka di Google Earth)');b1.type='button';b1.onclick=e=>{e.preventDefault();kml();};
    const b2=el('a','jbtn','🗺 Buka di Google Maps');b2.href='https://www.google.com/maps/search/?api=1&query='+M.lat+','+M.lng;b2.target='_blank';b2.rel='noopener';
    const lg=el('span','jlg');lg.innerHTML='<i style="background:#fff500;border:2px solid #000"></i>dimohonkan <i style="background:#f04438;border:2px solid #fff500;box-shadow:0 0 0 1px #999"></i>terdekat '+(M.m?'<i style="background:'+WC+'"></i>&lt; '+M.m+' m <i style="background:#32d583"></i>aman ':'<i style="background:#53b1fd"></i>sumur lain ')+'<i style="background:#d0d5dd"></i>sumur sama '+(POLY.length?'<i style="background:rgba(46,144,250,.3);border:2px solid #2e90fa;border-radius:2px"></i>lokasi proyek OSS ':'')+'<b class="jls"></b>jarak ke sumur dimohonkan <b class="jld"></b>jarak antarsumur';
    bar.append(b1,b2,lg);box.append(su,wrap,bar);body.append(box);cv.style.cursor='grab';
    // Peta diperkecil saat pop up dibuka; citra baru dimuat ketika peta dibuka.
    let sudah=false;box.addEventListener('toggle',()=>{if(box.open&&!sudah){sudah=true;if(!pts.length&&POLY.length)fitPoly();render();}});}
   if(sec.table){const wrap=el('div','jt');const t=document.createElement('table');const hr=document.createElement('tr');sec.table.head.forEach(h=>hr.append(el('th',null,h)));t.append(hr);
    sec.table.rows.forEach((r,i)=>{const tr=document.createElement('tr');if(sec.table.kuning?.[i])tr.className='y'+(sec.table.warn[i]?' yw':'');else if(sec.table.warn[i])tr.className=sec.table.umum?'y':'w';else if(sec.table.pass?.[i])tr.className='g';r.forEach(c=>tr.append(el('td',null,c)));t.append(tr);});urutkanTabel(t,sec.table.head);wrap.append(t);body.append(wrap);body.append(unduhTabelBar(sec,t));}
   if(sec.table2){const d=document.createElement('details');d.className='jt2';const su=document.createElement('summary');su.textContent=sec.table2.title;d.append(su);const wrap=el('div','jt');const t=document.createElement('table');const hr=document.createElement('tr');sec.table2.head.forEach(h=>hr.append(el('th',null,h)));t.append(hr);sec.table2.rows.forEach(r=>{const tr=document.createElement('tr');tr.className='jx';r.forEach(c=>tr.append(el('td',null,c)));t.append(tr);});urutkanTabel(t,sec.table2.head);wrap.append(t);d.append(wrap);body.append(d);}}
  else if(sec.advice){
   const cards=el('div','cards');body.append(el('div','advhead',sec.advice.head));
   let cur=null;
   for(const line of sec.advice.lines){
    const m=line.match(/^(Saran debit|Saran masa berlaku)([^:]*):\s*(.*)$/);
    if(m){if(!cards.isConnected)body.append(cards);const no=/TIDAK DIBERIKAN|tidak diberikan|belum dapat/i.test(m[3]);const c=el('div','card'+(no?' no':''));c.append(el('div','k',m[1]+m[2]),el('div','v',m[3].replace(/^paling lama /,'maks. ')));cards.append(c);cur=c;continue;}
    if(/^\s+/.test(line)&&cur){cur.append(el('div','detail '+(/Catatan:/.test(line)?'muted':'line'),line.trim()));continue;}
    body.append(el('div','line',line));
   }
  }
  else for(const line of sec.lines){if(!clean(line))continue;body.append(el('div','line'+(/PERLU DIPERIKSA|belum dapat|tidak tersedia|gagal/i.test(line)?' warn':''),line));}
   if(sec.retryAll&&!sec.retry){const rb=el('button','b retry','↻ Coba lagi (cek ulang)');rb.type='button';rb.title='Menjalankan ulang Cek Lokasi Sumur';rb.onclick=()=>{close();setTimeout(()=>check.click(),220);};const bar=el('div','retrybar');bar.append(rb);body.append(bar);}
   if(sec.retry){const rb=el('button','b retry','↻ Coba lagi');rb.type='button';rb.onclick=async()=>{rb.disabled=true;rb.textContent='Memuat ulang…';
    let ns=null;try{ns=await sec.retry();}catch(e){ns=null;}
    if(!ns){rb.disabled=false;rb.textContent='↻ Coba lagi';return;}
    const i=sections.items.indexOf(sec);if(i>=0)sections.items[i]=ns;body.textContent='';draw(body,ns);};
    const bar=el('div','retrybar');bar.append(rb);body.append(bar);}
  };
  draw(body,sec);
  main.append(box);
 }
 let closing=false;
 const close=()=>{if(closing)return;closing=true;document.removeEventListener('keydown',esc,true);
  let reduce=false;try{reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;}catch{}
  if(reduce)return host.remove();root.querySelector('.back').classList.add('closing');setTimeout(()=>host.remove(),190);};
 root.addEventListener('pointerdown',e=>{const b=e.target.closest('button.b');if(!b||b.disabled)return;
  const r=b.getBoundingClientRect(),size=Math.max(r.width,r.height)*2.2,s=document.createElement('span');s.className='ripple';
  s.style.cssText='width:'+size+'px;height:'+size+'px;left:'+(e.clientX-r.left-size/2)+'px;top:'+(e.clientY-r.top-size/2)+'px';b.append(s);setTimeout(()=>s.remove(),600);});
 const esc=e=>{if(e.key==='Escape'&&!document.querySelector('[data-aira-eval]')){e.stopPropagation();close();}};
 document.addEventListener('keydown',esc,true);
 root.querySelector('.x').onclick=close;root.querySelector('.close').onclick=close;
 root.querySelector('.back').addEventListener('click',e=>{if(e.target.classList.contains('back'))close();});
 // Kesimpulan: dibuat otomatis dari hasil cek (dapat diedit), lalu dapat dicatat ke evaluasi persyaratan (script AIRA Evaluasi Dokumen).
 const kesimpulan=()=>{
  const find=t=>sections.items.find(x=>new RegExp(t,'i').test(x.title));
  const issues=[],info=[];
  const lok=find('^lokasi proyek');
  if(lok?.badge){const t=lok.badge.text;
   if(lok.badge.tone==='bad')issues.push('Lokasi sumur berada di luar data lokasi proyek usaha pada OSS. Mohon koordinat sumur disesuaikan dengan lokasi usaha atau data lokasi proyek pada OSS diperbarui.');
   else if(/Tidak ada data lokasi usaha/i.test(t))issues.push('Data lokasi proyek usaha belum tersedia pada OSS. Mohon data lokasi proyek dilengkapi.');
   else if(/di dalam/.test(t))info.push('lokasi sumur berada di dalam data lokasi proyek usaha (OSS)'+((lok.lines||[]).length?' dengan toleransi jarak maksimal '+TOLERANSI_PROYEK_M+' m dari batas poligon':''));}
  const adm=find('^administrasi');const admLine=clean((adm?.lines||[])[0]||'').replace(/\s*\|\s*/g,', ');
  const cat=find('^cat');const catLine=(cat?.lines||[]).map(clean).filter(Boolean).filter(l=>!/^Debit optimum/i.test(l)).slice(0,2).map(l=>l.replace(/^Zona konservasi(\s*\([^)]*\))?:\s*/i,'Zona ')).join(', ');
  const kaw=find('^kawasan');if(kaw&&(kaw.lines||[]).some(l=>/Ya, masuk zona bebas/i.test(l)))issues.push('Lokasi sumur berada di Zona Bebas Air Tanah.');
  const jar=find('^jarak antarsumur');
  if(jar?.meta){const m=jar.meta;
   if(m.near.length)issues.push('Terdapat '+m.near.length+' sumur milik '+m.nama+' yang memiliki jarak kurang dari '+m.m+' meter dengan sumur yang dimohonkan ('+m.near.map(x=>x.n+': '+x.d+' m').join('; ')+'), tidak sesuai ketentuan jarak antarsumur '+m.zona+(m.kep?' ('+m.kep+')':'')+'. Mohon titik sumur disesuaikan.');
   else if(m.radius)info.push('tidak ada sumur lain milik '+m.nama+' dalam radius 1 km');
   else if(m.tunggal)info.push('tidak ada kepemilikan sumur lebih dari satu untuk '+m.nama+' di Form Data Teknis Evaluator');
   else if(m.info&&m.lain)info.push(m.nama+' memiliki '+m.lain+' sumur lain di Form Data Teknis Evaluator (terdekat '+m.terdekat+' dari sumur yang dimohonkan)');
   else if(m.m)info.push('jarak dengan sumur lain milik perusahaan memenuhi jarak minimal '+m.m+' meter ('+m.zona+')');}
  {const r=cocokRec();if(r?.status==='kembali'&&r.narasi)issues.push(r.narasi);
   else if(r?.status==='sesuai')info.push('koordinat sumur sesuai dengan foto geotagging'+(r.perpanjangan?' dan SIPA lama yang diperpanjang':''));}
  const head='Berdasarkan hasil pengecekan lokasi '+(sections.subtitle||'sumur').replace(/^Sumur /,'sumur ').replace(/ · Bujur /,' (Bujur ').replace(/ · Lintang /,', Lintang ')+(/Bujur/.test(sections.subtitle||'')?')':'');
  const lokasi=[admLine,catLine].filter(Boolean).join('; ');
  if(issues.length)return {bad:true,text:head+', permohonan perlu diperbaiki dengan catatan:\n'+issues.map((x,k)=>(k+1)+'. '+x).join('\n')+(lokasi?'\nLokasi sumur: '+lokasi+'.':'')};
  return {bad:false,text:head+', lokasi sumur telah sesuai'+(info.length?': '+info.join('; '):'')+'.'+(lokasi?'\nLokasi sumur: '+lokasi+'.':'')};
 };
 const evdAda=()=>!!document.querySelector('#card_dokumenPersyaratan .evaluasiCatatan')&&document.documentElement.hasAttribute('data-aira-evd');
 root.querySelector('.copy').onclick=()=>{
  const k=kesimpulan();
  main.style.display='none';confirmBox.style.display='block';confirmBox.textContent='';
  root.querySelector('.copy').style.display='none';fillBtn.style.display='none';foot.textContent='';
  const ask=el('div','ask');if(k.bad){ask.style.background='#fef3f2';ask.style.borderColor='#fecdca';}else{ask.style.background='#e3f6e8';ask.style.borderColor='#b7e2c3';}
  ask.append(el('strong',null,k.bad?'Kesimpulan: perlu diperbaiki / dikembalikan':'Kesimpulan: sesuai'),el('div',null,'Dibuat otomatis dari hasil cek di atas. Periksa dan sesuaikan sebelum dipakai.'));
  const ta=el('textarea','edit');ta.value=k.text;ta.spellcheck=false;ta.style.cssText='width:100%;min-height:270px;margin-top:12px;font:14px/1.55 "Segoe UI",Arial,sans-serif;box-sizing:border-box';
  const msg=el('div','muted');msg.style.marginTop='8px';
  const bar=el('div');bar.style.cssText='display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:12px';
  const back=el('button','b close','Kembali ke hasil cek'),salin=el('button','b close','Salin kesimpulan'),lengkap=el('button','b close','Salin hasil lengkap');
  bar.append(back,lengkap,salin);
  if(evdAda()){const ev=el('button','b fill','📝 Catat ke evaluasi persyaratan →');ev.title='Buka evaluasi persyaratan dengan kesimpulan ini sebagai uraian';bar.append(ev);
   ev.onclick=()=>(typeof unsafeWindow!=='undefined'?unsafeWindow:window).postMessage({kind:'AIRA_EVAL_OPEN',source:'Cek Lokasi Sumur',prefer:'geotag|lokasi|koordinat|peta|denah|kkpr|tata ruang',auto:true,suggest:{label:'Pakai kesimpulan cek lokasi',text:ta.value.trim(),status:k.bad?'Tolak':'Setuju'}},location.origin);}
  else msg.textContent='Evaluasi persyaratan tersedia di langkah Dokumen Persyaratan (script Evaluasi Dokumen).';
  const copy=async t=>{try{await navigator.clipboard.writeText(t);}catch{const x=document.createElement('textarea');x.value=t;document.body.append(x);x.select();document.execCommand('copy');x.remove();}msg.textContent='Tersalin ke clipboard.';};
  salin.onclick=()=>copy(ta.value);lengkap.onclick=()=>copy(plain);
  back.onclick=()=>{showMain();fillBtn.disabled=!fill||!!fill.blocked;};
  confirmBox.append(ask,ta,bar,msg);ta.focus();ta.setSelectionRange(0,0);ta.scrollTop=0;
 };

 // Isi Otomatis: pratinjau -> konfirmasi "Cek kembali" / "Lanjut" -> isi formulir evaluator.
 const fillBtn=root.querySelector('.fill'),confirmBox=root.querySelector('.confirm'),foot=root.querySelector('footer span');
 const showMain=()=>{confirmBox.style.display='none';main.style.display='flex';root.querySelector('.copy').style.display='';fillBtn.style.display='';};
 if(!fill||fill.blocked){fillBtn.disabled=true;fillBtn.title=fill?.blocked||'Isi otomatis tidak tersedia.';}
 const table=(rows,done)=>{
  const t=el('table');const cg=el('colgroup');for(const w of ['24%','26%','50%']){const c=el('col');c.style.width=w;cg.append(c);}t.append(cg);const h=el('tr');['Isian evaluator','Isian sekarang',done?'Hasil':'Akan diisi'].forEach(x=>h.append(el('th',null,x)));t.append(h);
  for(const r of rows){const tr=el('tr');tr.append(el('td',null,r.label),el('td',null,r.current||'—'));
   const c=el('td',r.status==='plan'||r.status==='done'?'new':null);
   if(r.status==='skip'||r.status==='fail')c.append(el('span','st-'+r.status,(r.status==='fail'?'Gagal: ':'Dilewati: ')+r.note));
   else if(!done&&r.editable){const multi=/alamat/i.test(r.label);const inp=el(multi?'textarea':'input','edit');if(!multi)inp.type='text';inp.value=r.value;inp.dataset.label=r.label;inp.spellcheck=false;const grow=()=>{if(multi){inp.style.height='auto';inp.style.height=Math.max(110,inp.scrollHeight+2)+'px';}};inp.addEventListener('input',()=>{inp.classList.remove('bad');grow();});requestAnimationFrame(grow);c.append(inp,el('div','hint',/jumlah|debit/i.test(r.label)?'Dapat diedit; angka m3/hari (koma untuk desimal).':'Dapat diedit sebelum diisi.'));if(r.note)c.append(el('div','muted',r.note));}
   else{c.append(el('div',null,r.value));if(r.status==='done')c.append(el('div','st-done','✓ terisi'+(r.edited?' (diedit)':'')));if(r.note)c.append(el('div','muted',r.note));}
   tr.append(c);t.append(tr);}
  return t;
 };
 fillBtn.onclick=async()=>{
  fillBtn.disabled=true;foot.textContent='Membaca isian evaluator…';
  try{
   const rows=await fill.preview();
   main.style.display='none';confirmBox.style.display='block';confirmBox.textContent='';
   root.querySelector('.copy').style.display='none';fillBtn.style.display='none';foot.textContent='';
   const ask=el('div','ask');ask.append(el('strong',null,'Apakah Anda yakin?'),el('div',null,'Pastikan hasil cek sudah diperiksa kembali. Isian di bawah akan ditimpa dan ditandai kuning; formulir belum disimpan.'));
   confirmBox.append(ask);
   if(fill.warnings?.length){const w=el('ul','warnbox');fill.warnings.forEach(x=>w.append(el('li',null,x)));confirmBox.append(w);}
   confirmBox.append(table(rows,false));
   const bar=el('div');bar.style.cssText='display:flex;gap:8px;justify-content:flex-end;margin-top:12px';
   const back=el('button','b close','Cek kembali'),go=el('button','b fill','Lanjut');bar.append(back,go);confirmBox.append(bar);
   back.onclick=()=>{showMain();fillBtn.disabled=false;};
   go.onclick=async()=>{
    // Ambil nilai yang diedit; debit wajib angka positif.
    const overrides={};let bad=null;
    for(const inp of confirmBox.querySelectorAll('.edit')){
     const v=clean(inp.value);inp.classList.remove('bad');
     if(/alamat|masa berlaku/i.test(inp.dataset.label)){if(!v){bad=inp;break;}overrides[inp.dataset.label]=v;continue;}
     if(!/^\d+(?:[.,]\d+)?$/.test(v)||Number(v.replace(',','.'))<=0){bad=inp;break;}
     overrides[inp.dataset.label]=v.replace('.',',');
    }
    if(bad){bad.classList.add('bad');bad.focus();foot.textContent='';AIRA_MODAL.alert(/alamat|masa berlaku/i.test(bad.dataset.label)?bad.dataset.label+' tidak boleh kosong.':'Debit harus angka lebih dari 0, tanpa satuan (contoh: 75 atau 12,5).',{title:'Periksa isian',tone:'warn',source:'Isi Otomatis'});return;}
    go.disabled=true;back.disabled=true;go.textContent='Mengisi…';
    try{
     const res=await fill.apply(overrides);confirmBox.textContent='';
     const ok=res.filter(r=>r.status==='done').length,bad=res.filter(r=>r.status!=='done').length;
     const done=el('div','ask');done.style.background=bad?'#fff4d6':'#e3f6e8';done.style.borderColor=bad?'#eadca7':'#b7e2c3';if(!bad)done.style.color='#14692e';
     done.append(el('strong',null,ok+' isian terisi'+(bad?', '+bad+' perlu diisi manual':'')),el('div',null,'Rapikan Alamat Lokasi Sumur, periksa kembali isian yang ditandai kuning, lalu simpan formulir seperti biasa.'+(res.some(r=>/^Masa Berlaku Izin/.test(r.label)&&r.status==='done')?' Masa Berlaku Izin juga terisi: klik "Simpan Masa Berlaku Izin".':'')));
     confirmBox.append(done,table(res,true));
     const bar2=el('div');bar2.style.cssText='display:flex;gap:8px;justify-content:flex-end;margin-top:12px';
     const back2=el('button','b close','Kembali ke hasil cek');bar2.append(back2);confirmBox.append(bar2);back2.onclick=()=>{showMain();fillBtn.disabled=false;};
    }catch(err){go.disabled=false;back.disabled=false;go.textContent='Lanjut';foot.textContent='';AIRA_MODAL.error(err.message,{title:'Isi otomatis gagal',source:'Isi Otomatis'});}
   };
  }catch(err){foot.textContent='';fillBtn.disabled=false;AIRA_MODAL.error(err.message,{title:'Isi otomatis gagal',source:'Isi Otomatis'});}
 };
 document.body.append(host);root.querySelector('.copy').focus();
}

const check=document.createElement('button');check.type='button';check.textContent='Cek Lokasi Sumur';
check.style.cssText='position:fixed;right:25px;bottom:270px;z-index:99999;background:#a65e0a;color:white;padding:14px;border:0;border-radius:8px;cursor:pointer';
document.body.append(check);
// Skala usaha + debit rencana disimpan per nomor tracking, supaya Evaluasi Dokumen (Laporan Pendahuluan) bisa langsung menampilkan tanpa menunggu.
function skalaDari(txt){const m=String(txt||'').match(/:\s*(Mikro|Kecil|Menengah|Besar)\b/i)||String(txt||'').match(/\b(Mikro|Kecil|Menengah|Besar)\b/i);return m?m[1].charAt(0).toUpperCase()+m[1].slice(1).toLowerCase():'';}
function simpanSkala(well,txt){try{const t=clean(detail('Nomor Tracking'))||PW.location.pathname;const rec={t:Date.now(),skala:skalaDari(txt),rencana:clean(well?.rencana||''),teks:String(txt||'')};
 if(!rec.skala&&!rec.rencana)return rec;PW.localStorage.setItem('aira-skala:'+t,JSON.stringify(rec));return rec;}catch{return null;}}
// Pramuat data dari Apps Script (sumur perusahaan & skala usaha) saat halaman dibuka, agar klik Cek Lokasi Sumur tinggal menampilkan hasil.
const pramuat=async()=>{try{if(check.style.display==='none'||check.disabled)return;let well=null;try{well=readWell(document);}catch{}
 if(!well){const r=(await Promise.all([...document.querySelectorAll('iframe[src]')].map(f=>readFrame(f,true).catch(()=>null)))).filter(Boolean);if(r.length!==1)return;well=r[0];}
 if(!well||well.imbuhan)return;let pc='';try{pc=readScaleData().company;}catch{}pc=pc||well.company||'';
 if(clean(pc))cariSumurPerusahaan(pc);
 if(!well.setuju)scaleSummary(well.company).then(t=>simpanSkala(well,t)).catch(()=>{});}catch(e){}};
setTimeout(pramuat,3000);setTimeout(pramuat,12000);
// Info untuk Evaluasi Dokumen (Laporan Pendahuluan): skala usaha + debit rencana pemohon.
PW.addEventListener('message',async e=>{if(e.origin!==PW.location.origin||e.data?.kind!=='AIRA_SKALA_REQ')return;const nonce=e.data.nonce;
 try{let well=null;try{well=readWell(document);}catch{}
  if(!well){const r=(await Promise.all([...document.querySelectorAll('iframe[src]')].map(f=>readFrame(f,true).catch(()=>null)))).filter(Boolean);well=r[0]||null;}
  if(!well)throw Error('Data Teknis belum terbaca; buka bagian Data Teknis lalu buka lagi dokumen ini.');
  const txt=well.setuju||well.imbuhan?'Skala usaha tidak diperlukan untuk jenis persetujuan ini.':await scaleSummary(well.company||'');
  if(!well.setuju&&!well.imbuhan)simpanSkala(well,txt);
  PW.postMessage({kind:'AIRA_SKALA_HASIL',nonce,skala:skalaDari(txt),teks:txt,rencana:clean(well.rencana||'')},PW.location.origin);}
 catch(err){PW.postMessage({kind:'AIRA_SKALA_HASIL',nonce,error:err.message},PW.location.origin);}});
 // Dewatering memakai daftar banyak sumur; Cek Lokasi Sumur belum mendukungnya, jadi tombol disembunyikan.
 const checkVis=()=>{check.style.display=/dewatering/i.test(detail('Jenis Izin'))?'none':'';};checkVis();setTimeout(checkVis,1500);setTimeout(checkVis,4000);
check.onclick=async()=>{
 check.disabled=true;check.textContent='Mengecek lokasi…';
 try{
  // Semua pengecekan dijalankan bersamaan; waktu tiap bagian dicatat di bawah hasil.
  const T0=performance.now(),T={};const ukur=(k,p)=>{const s0=performance.now();return Promise.resolve(p).finally(()=>{T[k]=performance.now()-s0;});};
  const locP=ukur('Lokasi OSS',locations());locP.catch(()=>{});
  let rows=[],projectError="";
  let well=readWell(document);
  if(!well){
   const results=(await Promise.all([...document.querySelectorAll('iframe[src]')].map(f=>readFrame(f,true)))).filter(Boolean);
   if(results.length>1)throw Error('Beberapa formulir evaluator terbaca. Buka satu permohonan saja.');
   well=results[0];
  }
  const point=wellPoint(well);
  // Mulai cari sumur perusahaan sejak awal (paralel dengan cek wilayah), hasilnya dipakai bagian Jarak antarsumur.
  if(!well.imbuhan){let pc='';try{pc=readScaleData().company;}catch{}pc=pc||well.company||'';if(clean(pc))cariSumurPerusahaan(pc);}
  const [region,scale]=await Promise.all([ukur('Wilayah & CAT',regionLookup(point,false,well.screen,well.kedalaman)),ukur('Skala usaha',well.imbuhan?Promise.resolve('Skala usaha: tidak diperlukan untuk Persetujuan Penggunaan Sumur Pantau/Imbuhan.'):well.setuju?Promise.resolve('Skala usaha: tidak diperlukan untuk Persetujuan Penggunaan Air Tanah.'):scaleSummary(well.company))]);
  if(!well.setuju&&!well.imbuhan)simpanSkala(well,scale);
  try{rows=await locP;}catch(e){projectError=e.message;}
  const missingProject=rows.length>0&&rows.every(r=>noProjectData(r.raw));
  let results=[];try{results=rows.filter(r=>!noProjectData(r.raw)).map((r,i)=>{const ring=polygonPoints(r.raw);let status=pointInPolygon(point,ring),dist=null;if(status==='outside'){dist=jarakKeBatas(point,ring);if(dist<=TOLERANSI_PROYEK_M)status='near';}return {name:r.id&&r.id!=='-'?r.id:'Lokasi '+(i+1),status,dist};});}catch(e){projectError=e.message;}
  const overall=projectError?'Lokasi proyek belum dapat dicek: '+projectError:missingProject?'Tidak ada data lokasi usaha pada OSS':results.some(r=>r.status==='inside')?'Lokasi sumur berada di dalam data lokasi proyek usaha':results.some(r=>r.status==='boundary'||r.status==='near')?'Lokasi sumur berada di dalam data lokasi proyek usaha':'Lokasi sumur berada di luar data lokasi proyek usaha';
  // Catatan toleransi 10 m (hanya bila tidak ada poligon yang memuat titik secara penuh).
  const nearest=projectError||missingProject||results.some(r=>r.status==='inside')?null:results.some(r=>r.status==='boundary')?0:results.some(r=>r.status==='near')?Math.min(...results.filter(r=>r.status==='near').map(r=>r.dist)):null;
  const projNote=nearest===null?'':nearest===0?'Catatan: titik sumur tepat pada garis batas poligon lokasi proyek; dinyatakan masuk (toleransi maksimal '+TOLERANSI_PROYEK_M+' m dari batas luar poligon).':'Catatan: titik sumur berada '+nearest.toFixed(1).replace('.',',')+' m dari garis batas luar poligon lokasi proyek; masih dinyatakan masuk (toleransi maksimal '+TOLERANSI_PROYEK_M+' m).';
  const overallShown=well.imbuhan?'Lokasi proyek OSS tidak berlaku untuk Persetujuan Sumur Pantau/Imbuhan':well.setuju?'Lokasi proyek OSS tidak berlaku untuk Persetujuan Penggunaan Air Tanah':overall;
  const advice=well.imbuhan?imbuhanAdvice(well):adviceSummary(region,well);
  // Identitas permohonan untuk judul jendela. Persetujuan Penggunaan tidak menampilkan ID Izin OSS.
  const jenisText=detail('Jenis Izin')||detail('Jenis Permohonan');
  const persetujuan=/persetujuan/i.test(jenisText);
  let pemohon='';try{pemohon=readScaleData().company;}catch{}
  pemohon=pemohon||well.company||'';
  const meta=[jenisText,detail('Nomor Tracking'),!persetujuan&&detail('ID Izin (OSS)')].filter(Boolean).join(' · ');
  const identity=[pemohon,meta].filter(Boolean).join('\n');
  const plain=(identity?identity+'\n':'')+'Sumur: '+(well.name||'—')+' | Bujur: '+point[0]+' | Lintang: '+point[1]+'\n'+overallShown+(projNote&&!well.imbuhan&&!well.setuju?'\n'+projNote:'')+'\n'+region.summary+'\n\n'+scale+'\n\n'+advice;
  const tone=well.imbuhan||well.setuju?'mid':/di dalam/.test(overall)?'ok':/di batas|Tidak ada data/.test(overall)?'mid':'bad';
  const [advHead,...advLines]=advice.split('\n');
  let fill={blocked:'Saran debit belum dapat dihitung; isi otomatis tidak tersedia.'};
  if(well.imbuhan){const plan={fields:[['MASA_BERLAKU','Masa Berlaku',imbuhanMasa(well)]],admin:[],editable:['MASA_BERLAKU'],noAddress:true};fill={plan,warnings:[],preview:()=>fillFrame(plan,false),apply:overrides=>fillFrame({...plan,overrides:overrides||{}},true)};}
  else if(well.setuju&&ADVICE&&ADVICE.debit!=null&&ADVICE.complete&&ADVICE.area){
   const fields=[[SETUJU_DEBIT,'Jumlah Maksimum Debit Air Tanah yang Diperbolehkan (m3/hari)',String(Number(ADVICE.debit.toFixed(2))).replace('.',',')]];
   const warnings=[];
   if(ADVICE.setujuFill)fields.push(['MASA_BERLAKU','Masa Berlaku',ADVICE.setujuFill]);else warnings.push('Masa berlaku tidak diisi otomatis: kebutuhan pokok/tipe pemohon belum dapat dikenali. Isi manual.');
   warnings.push('Masa berlaku persetujuan ditebak dari kolom Peruntukan dan TIPE USER; pastikan sesuai.');
   if(ADVICE.multi)warnings.push('Titik berada di lebih dari satu wilayah administrasi; periksa kembali.');
   const plan={fields,admin:[],editable:[SETUJU_DEBIT,'MASA_BERLAKU'],noAddress:true};
   fill={plan,warnings,preview:()=>fillFrame(plan,false),apply:overrides=>fillFrame({...plan,overrides:overrides||{}},true)};
  }
  else if(ADVICE&&ADVICE.debit!=null&&ADVICE.complete&&ADVICE.area){
   const ar=ADVICE.area,kab=/^(Kabupaten|Kota)\b/i.test(ar.kabupaten)?ar.kabupaten:'Kabupaten/Kota '+ar.kabupaten;
   const skala=(scale.match(/Database Izin Air Tanah:\s*(Mikro|Kecil|Menengah|Besar)\b/i)||scale.match(/Kalkulator Skala Usaha:\s*(Mikro|Kecil|Menengah|Besar)\b/i)||[])[1];
   const fields=[['JUMLAH_MAKSIMUM_PENGAMBILAN_AIR_TANAH','Debit Hasil Evaluasi (m3/hari)',String(Number(ADVICE.debit.toFixed(2))).replace('.',',')]];
   fields.push(['VOLUME_HARIAN','Volume Harian (m3/hari)',fields[0][2]]);
   if(ADVICE.years)fields.push(['MASA_BERLAKU','Masa Berlaku (tahun)',ADVICE.years]);
   if(skala)fields.push(['SKALA_USAHA','Skala Usaha',skala]);
   const plan={fields,admin:[['Desa/Kelurahan',ar.desa,'Desa/Kelurahan '+ar.desa],['Kecamatan',ar.kecamatan,'Kecamatan '+ar.kecamatan],['Kabupaten/Kota',ar.kabupaten,kab],['Provinsi',ar.provinsi,'Provinsi '+ar.provinsi]]};
   const warnings=[];
   if(!/di dalam/.test(overall))warnings.push(overall.replace(/\.*$/,'.'));
   if(projNote)warnings.push(projNote);
   if(ADVICE.multi)warnings.push('Titik berada di lebih dari satu wilayah administrasi; alamat memakai wilayah pertama, periksa kembali.');
   if(!ADVICE.years)warnings.push('Masa berlaku tidak diisi otomatis (saran bukan angka tahun).');
   if(!skala)warnings.push('Skala usaha tidak diisi otomatis (belum terbaca dari hasil cek).');
   // Masa Berlaku Izin di halaman INLINE ikut diisi (tahun dari saran/isian yang diedit, bulan 0).
   const yearsOf=o=>{const v=o&&o['Masa Berlaku (tahun)'];return v!=null&&/^\d+$/.test(clean(v))?Number(clean(v)):ADVICE.years;};
   fill={plan,warnings,preview:async()=>[...await fillFrame(plan,false),...(ADVICE.years?masaRows(ADVICE.years,false):[])],apply:async overrides=>[...await fillFrame({...plan,overrides:overrides||{}},true),...(ADVICE.years?masaRows(yearsOf(overrides),true):[])]};
  }
  let jarak=null;const geoP=cocokGeoPoint(cocokRec());
  if(!well.imbuhan){check.textContent='Mengecek jarak sumur…';try{jarak=await ukur('Jarak antarsumur',jarakSection(geoP||point,pemohon,region,well));
   if(jarak?.lines)jarak.lines.unshift(geoP?'Jarak dihitung dari koordinat foto geotagging ('+geoP[1]+', '+geoP[0]+') hasil Cocokkan Koordinat.':'Jarak dihitung dari koordinat data teknis; koordinat foto geotagging belum diisi di Cocokkan Koordinat.');}catch(err){jarak={title:'Jarak antarsumur',badge:{tone:'mid',text:'Belum dapat dicek'},lines:[err.message]};}}
  // Poligon lokasi proyek OSS ikut ditampilkan di peta sebaran sumur (cek poligon nyasar / jauh dari sumur).
  if(jarak&&!well.imbuhan&&!well.setuju){const poly=[];rows.filter(r=>!noProjectData(r.raw)).forEach((r,i)=>{try{const ring=polygonPoints(r.raw);if(ring.length>=3)poly.push({name:r.id&&r.id!=='-'?r.id:'Lokasi '+(i+1),ring});}catch{}});
   if(poly.length){const c=geoP||point;if(!jarak.map)jarak.map={lng:Number(c[0]),lat:Number(c[1]),nama:clean(well?.name)||'Sumur dimohonkan',m:null,umum:false,pers:pemohon,pts:[]};jarak.map.poly=poly;}}
  const sipa=cocokSection(),cr=cocokRec();sipa.lines=[cr?.narasi||'Koordinat belum dicocokkan (tombol Cocokkan Koordinat).'];
  const plainAll=plain+(sipa?'\n\nKOORDINAT SUMUR (COCOKKAN KOORDINAT)\n'+sipa.lines.join('\n'):'')+(jarak?'\n\nJARAK ANTARSUMUR: '+jarak.badge.text+'\n'+jarak.lines.join('\n')+(jarak.plainRows?'\n  No. Registrasi | Sumur | Jarak | Debit Akhir (m³/hari) | Bujur | Lintang | ID OSS | Tracking\n'+jarak.plainRows.join('\n'):''):'');
  const dt=x=>(x/1000).toFixed(1).replace('.',',')+' s';
  const waktu='Waktu cek '+dt(performance.now()-T0)+' — '+Object.entries(T).map(([k,v])=>k+' '+dt(v)).join(' · ');
  showReport({waktu,who:pemohon,meta,subtitle:'Sumur '+(well.name||'—')+' · Bujur '+point[0]+' · Lintang '+point[1],items:[
   {title:'Lokasi proyek (OSS)',badge:{tone,text:overallShown},lines:projNote&&!well.imbuhan&&!well.setuju?[projNote]:[],retryAll:!!projectError&&!well.imbuhan&&!well.setuju},
   ...regionSections(region.summary).map(x=>x.lines.some(l=>/belum dapat|gagal|tidak merespons|terlalu lama/i.test(l))?{...x,retryAll:true}:x),
   ...(sipa?[sipa]:[]),
   ...(jarak?[jarak]:[]),
   {title:'Skala usaha',lines:scale.split('\n'),retryAll:/belum dapat dicek|gagal|tidak merespons|terlalu lama/i.test(scale)},
   {title:'Saran evaluasi',advice:{head:advHead.replace(/^SARAN EVALUASI\s*/,'').replace(/^\(|\)$/g,''),lines:advLines}}
  ]},plainAll,fill);
 }catch(e){var ulang=await AIRA_MODAL.confirm(e.message,{title:'Belum berhasil',tone:'err',source:'Cek Lokasi Sumur',ok:'↻ Coba lagi',cancel:'Tutup'});}finally{check.disabled=false;check.textContent='Cek Lokasi Sumur';}
 if(typeof ulang!=='undefined'&&ulang)setTimeout(()=>check.click(),200);
};
const button=document.createElement('button');button.type='button';button.textContent='Unduh KML Lokasi Proyek';
button.style.cssText='position:fixed;right:25px;bottom:210px;z-index:99999;background:#7c3e98;color:white;padding:14px;border:0;border-radius:8px;cursor:pointer';
document.body.append(button);
button.onclick=async()=>{
 button.disabled=true;button.textContent='Membuat KML…';
 try{
  const rows=(await locations()).filter(r=>!noProjectData(r.raw));
  if(!rows.length){await AIRA_MODAL.alert('Permohonan ini tidak memiliki data lokasi usaha di OSS, sehingga file KML tidak dapat dibuat.',{title:'Data lokasi OSS tidak tersedia',tone:'warn',source:'Unduh KML Lokasi Proyek'});return;}
  const id=detail('ID Izin (OSS)'),tracking=detail('Nomor Tracking');
  let identity=readWell(document);
  if(!identity){
   const identities=(await Promise.all([...document.querySelectorAll('iframe[src]')].map(f=>readFrame(f,true)))).filter(Boolean);
   if(identities.length>1)throw Error('Beberapa formulir terbaca. Buka satu permohonan saja.');
   identity=identities[0];
  }
  if(!id||!tracking||!identity?.company||!identity?.name)throw Error('Nama file belum lengkap. Buka formulir data teknis agar ID Izin OSS, tracking, nama perusahaan, dan nomor sumur dapat dibaca.');
  const title=['Batas Lokasi Proyek',id,tracking,identity.company+' '+identity.name].join(' - ');
  const text=makeKML(rows,title);
  const filename=title.replace(/[<>:"/\\|?*\x00-\x1f]/g,' ').replace(/\s+/g,' ').trim().slice(0,180)+'.kml';
  const url=URL.createObjectURL(new Blob([text],{type:'application/vnd.google-earth.kml+xml;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 }catch(e){await AIRA_MODAL.error(e.message,{source:'Unduh KML Lokasi Proyek'});}finally{button.disabled=false;button.textContent='Unduh KML Lokasi Proyek';}
};
})();
