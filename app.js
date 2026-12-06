/* «(admin)» etter navnet til admin, overalt der navn vises */
window.PMAT=id=>{try{return window.PM._.atag(id)||''}catch(e){return''}};

/* ===== Norrøne monstre: sjeldne i gresset, tre legendariske. Registreres helt først så de aldri ryddes bort ===== */
(function(){try{const G=window.PM&&window.PM._;if(!G||!G.SP)return;const N={
 no1:{t:null,t2:'k1',norse:1,n:['Mímirling','Mímisvokter','Mímir-orakel'],ty:'Visdom',tc:'#3a6a9a',mv:'Mímes brønn',c:['#8ec4f0','#3a6a9a','#dcefff'],lr:'Odin ga et øye for å drikke av Mímes brønn. Et prosjekt krever også at du betaler for kunnskap tidlig: det er midlertidig, unikt og utdypes gradvis.'},
 no2:{t:null,t2:'k2',norse:1,n:['Yggdrot','Yggrask','Yggdrasilion'],ty:'Verdenstre',tc:'#4a7a2a',mv:'Røtter i ni verdener',c:['#a8d878','#4a7a2a','#e8f8d4'],lr:'Yggdrasil binder ni verdener sammen, slik et system er deler som virker sammen mot mål. Feedback og feed-forward er sevjen som holder treet friskt.'},
 no3:{t:null,t2:'k4',norse:1,n:['Draupnling','Draupnir-ring','Gullgjerd'],ty:'Gull',tc:'#b8860b',mv:'Ni ringer hver niende natt',c:['#ffd966','#b8860b','#fff4c2'],lr:'Draupnir drypper nye gullringer hver niende natt, som renters rente. Men gull i fremtiden er verdt mindre i dag: diskonter kontantstrømmene før du regner NPV.'},
 no4:{t:null,t2:'k5',norse:1,n:['Tingling','Tingvokter','Allting-jarl'],ty:'Ting',tc:'#8a4a2a',mv:'Tingets dom',c:['#e0a070','#8a4a2a','#fbe2d0'],lr:'På tinget møttes alle med interesser i saken. Kartlegg interessentene etter makt og interesse, og hold nøkkelspillerne tett.'},
 no5:{t:null,t2:'k6',norse:1,n:['Gleipnling','Gleipnir-bånd','Fenrisbinder'],ty:'Bånd',tc:'#6a5a9a',mv:'Usynlig lenke',c:['#c4b4f0','#6a5a9a','#eee8ff'],lr:'Gleipnir så ut som et silkebånd, men holdt Fenrisulven. En god kontrakt er like sterk: pristaket i FPI binder kostnaden, og etter PTA betaler entreprenøren alt.'},
 no6:{t:null,t2:'k7',norse:1,n:['Surtling','Surtflamme','Muspelsurt'],ty:'Ild',tc:'#b8361a',mv:'Muspelheims glød',c:['#ff8a5a','#b8361a','#ffe0d0'],lr:'Surt venter i Muspelheim med flammesverdet. En risiko med lav sannsynlighet men enorm konsekvens kan likevel gi høy risikoeksponering: p · I.'},
 no7:{t:null,t2:'k8',norse:1,n:['Runling','Runestav','Runemester'],ty:'Rune',tc:'#5a5a6a',mv:'Rist og del',c:['#c8c8d8','#5a5a6a','#f0f0f6'],lr:'Runene ristes stav for stav. En WBS bryter også hele arbeidet ned nivå for nivå, til arbeidspakker én gruppe kan gjøre på rimelig tid.'},
 no8:{t:null,t2:'k9',norse:1,n:['Sleipling','Sleipnir-føll','Åttefot'],ty:'Vind',tc:'#6a7a8a',mv:'Åtte hovslag',c:['#c0d0e0','#6a7a8a','#eaf2fa'],lr:'Sleipnir har åtte bein og løper raskest av alle. Den kritiske linjen er den lengste veien: blir én aktivitet der forsinket, kommer hele prosjektet for sent.'},
 no9:{t:null,t2:'k10',norse:1,n:['Huginling','Hugin og Munin','Odinsravn'],ty:'Ravn',tc:'#2a2a3a',mv:'Melding til Odin',c:['#6a6a8a','#2a2a3a','#c8c8e0'],lr:'Hugin og Munin flyr ut hver morgen og forteller Odin hva som skjer. Earned value gjør det samme: BCWP, ACWP og BCWS forteller om du er bak skjema eller over budsjett.'},
 nl1:{t:null,t2:'k2',leg:1,norse:1,n:['Midgardsunge','Midgardsorm','Jormungand'],ty:'Legendarisk Orm',tc:'#1a6a6a',mv:'Halen i munnen',c:['#5ac8b8','#1a6a6a','#d4f6f0'],lr:'Midgardsormen ligger rundt hele verden og biter seg i halen. Prosjektets livssyklus går også i ring: erfaringene fra avslutningen mates tilbake til neste oppstart.'},
 nl2:{t:null,t2:'k6',leg:1,norse:1,n:['Mjølnerånd','Tordenvette','Torsguden'],ty:'Legendarisk Torden',tc:'#c09a1a',mv:'Mjølners slag',c:['#ffe07a','#8a6a10','#fff6cc'],lr:'Mjølner kommer alltid tilbake til Tor. Et fastpriskontrakt kommer også alltid tilbake til entreprenøren: alle overskridelser er deres.'},
 nl3:{t:null,t2:'k7',leg:1,norse:1,n:['Fenrisvalp','Fenrisulv','Ragnarokulv'],ty:'Legendarisk Ulv',tc:'#4a4a5a',mv:'Ragnarok',c:['#9a9ab0','#4a4a5a','#e0e0ea'],lr:'Fenrisulven vokste til ingen kunne binde den. Ubehandlede risikoer vokser på samme måte. Unngå, reduser, overfør eller aksepter dem før det er for sent.'}};
 Object.keys(N).forEach(k=>{if(!G.SP[k])G.SP[k]=N[k]})}catch(e){}})();
/* ===== Registrer Sems matcha drage FØRST, før noe annet kan rydde bort ukjente monstre ===== */
(function(){try{const G=window.PM&&window.PM._;if(G&&G.SP&&!G.SP.mt)G.SP.mt={n:['Sems matcha drage','Sems matcha drage','Sems matcha drage'],ty:'Te-drage',tc:'#3f7a2a',mv:'Teseremoni-storm',c:['#7cc35a','#2f6b25','#e3f7cf'],lr:'Det sterkeste monsteret i spillet. Det finnes ikke i gresset og kan ikke kjøpes. Bare den som ber Sem om unnskyldning og svarer riktig på alle 30 spørsmålene hans, får det.'}}catch(e){}})();
/* Prosjektmon som app på mobil: kompakt toppfelt, fast meny nederst og «Mer»-ark.
   Laget som et eget lag over resten: leser fanene fra #tabs og toppfeltet fra .top, så admin-skjulte faner og nye faner følger med. */
(function(){
 const MQ=matchMedia('(max-width:760px)');
 const PREF=['kart','idag','flervalg','butikk'];
 const ICON={kart:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',idag:'M3 11l9-7 9 7v9h-6v-6H9v6H3z',flervalg:'M4 20c2-6 4-9 8-9s6 3 8 9M8 8l2-4 2 4M14 9l2-4 2 4',butikk:'M4 8h16l-1.5 11h-13zM8 8a4 4 0 0 1 8 0',mer:'M5 12h.01M12 12h.01M19 12h.01'};
 const $=s=>document.querySelector(s);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tabs=()=>[...document.querySelectorAll('#tabs [data-tab]')].map(b=>({k:b.dataset.tab,n:b.textContent.trim(),on:b.hasAttribute('aria-current')}));
 const svg=d=>`<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 const goTab=k=>{const b=document.querySelector(`#tabs [data-tab="${k}"]`);if(b)b.click();else location.hash=k;closeSheet();window.scrollTo({top:0,behavior:'instant'in window?'instant':'auto'})};

 /* husk siste fane når siden åpnes uten fane i lenken */
 try{const h0=window.APP_H0;const last=localStorage.getItem('pm-last');if(!h0&&last&&last!=='kart')setTimeout(()=>{if(document.querySelector(`#tabs [data-tab="${last}"]`))goTab(last)},50)}catch(e){}
 window.addEventListener('hashchange',()=>{try{const k=location.hash.slice(1);if(k)localStorage.setItem('pm-last',k)}catch(e){}});

 /* elementer */
 const top=document.createElement('div');top.id='appTop';top.className='apptop';
 const bar=document.createElement('div');bar.id='appBar';bar.className='appbar';bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Hovedmeny');
 const sheet=document.createElement('div');sheet.id='appSheet';sheet.className='appsheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-label','Alle faner');sheet.hidden=true;
 top.addEventListener('click',e=>{if(e.target.closest('.at-ex')){e.preventDefault();e.stopPropagation();const f=document.getElementById('exFab');if(f)f.click()}},true);document.body.prepend(top);document.body.append(bar,sheet);

 function drawTop(){const spr=$('#tcSpr'),lv=$('#lvl'),coins=$('#coins'),cd=$('#cd');
  const lvTxt=lv?(lv.querySelector('span')||{}).textContent||'':'';const m=lvTxt.match(/Nivå\s*(\d+)/);const meter=lv&&lv.querySelector('.meter i');
  top.innerHTML=`<button class="at-me" data-k="idag" aria-label="Til Hjem"><span class="at-spr">${spr?(()=>{const c=spr.cloneNode(true);c.querySelectorAll('.tcname').forEach(x=>x.remove());return c.innerHTML})():''}</span><span class="at-t"><b>Prosjektmon</b><span class="at-lv"><span>Nv ${m?m[1]:'1'}</span><span class="at-m"><i style="width:${meter?meter.style.width:'0%'}"></i></span></span></span></button>
  <button class="at-ex" type="button" aria-label="Eksamenssenter" title="Eksamenssenter">📝${(()=>{const n=((document.getElementById('exFabN')||{}).textContent||'').trim();return n?`<i>${esc(n)}</i>`:''})()}</button><button class="at-nm" type="button" data-act="hdrName" aria-label="Bytt navn" title="Bytt navn">✏️</button><span class="at-chips"><span class="at-c" title="Mynter"><i class="at-coin"></i>${esc((coins&&coins.textContent||'0').replace(/\D+/g,'')||'0')}</span><span class="at-c" title="Dager til eksamen">${esc(cd?cd.textContent:'–')} d</span></span>`}
 function drawBar(){const all=tabs();if(!all.length)return;let main=PREF.filter(k=>all.some(t=>t.k===k));all.forEach(t=>{if(main.length<4&&!main.includes(t.k))main.push(t.k)});
  const cur=(all.find(t=>t.on)||{}).k;const inMain=main.includes(cur);
  bar.innerHTML=main.map(k=>{const t=all.find(x=>x.k===k);return`<button data-k="${k}"${k===cur?' aria-current="page"':''}>${svg(ICON[k]||ICON.kart)}<span>${esc(t.n.replace(/\s*\(\d+\)$/,''))}</span></button>`}).join('')+
   `<button id="appMore" aria-haspopup="dialog" aria-expanded="${!sheet.hidden}"${!inMain&&cur?' aria-current="page"':''}>${svg(ICON.mer)}<span>${!inMain&&cur?esc((all.find(t=>t.k===cur)||{}).n||'Mer'):'Mer'}</span></button>`}
 function drawSheet(){const all=tabs(),st=$('#status'),snd=$('#snd'),lay=$('#layBtn'),god=$('#godBtn');
  sheet.innerHTML=`<div class="as-back" data-close></div><div class="as-panel"><div class="as-grab" aria-hidden="true"></div><div class="as-h"><b>Alle faner</b><button class="as-x" data-close aria-label="Lukk">✕</button></div>
  <div class="as-grid">${all.map(t=>`<button data-k="${t.k}"${t.on?' aria-current="page"':''}>${esc(t.n)}</button>`).join('')}</div>
  <div class="as-row">${snd?`<button data-proxy="snd">${esc(snd.textContent)}</button>`:''}${lay?`<button data-proxy="layBtn">${esc(lay.textContent)}</button>`:''}${god?`<button data-proxy="godBtn">${esc(god.textContent)}</button>`:''}</div>${st?`<p class="as-st">${esc(st.textContent)}</p>`:''}</div>`}
 function openSheet(){drawSheet();sheet.hidden=false;document.documentElement.classList.add('as-open');drawBar();const f=sheet.querySelector('[aria-current="page"]')||sheet.querySelector('.as-grid button');f&&f.focus()}
 function closeSheet(){if(sheet.hidden)return;sheet.hidden=true;document.documentElement.classList.remove('as-open');drawBar()}
 function draw(){if(!MQ.matches)return;drawTop();drawBar();if(!sheet.hidden)drawSheet()}

 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='appMore'){sheet.hidden?openSheet():closeSheet();return}goTab(b.dataset.k)});
 top.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)goTab(b.dataset.k)});
 sheet.addEventListener('click',e=>{if(e.target.closest('[data-close]')){closeSheet();return}const p=e.target.closest('[data-proxy]');if(p){const o=document.getElementById(p.dataset.proxy);if(o)o.click();setTimeout(drawSheet,50);return}const b=e.target.closest('[data-k]');if(b)goTab(b.dataset.k)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});

 /* følg med på endringer i faner og toppfelt */
 let q=0;const sched=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;draw()})};
 const mo=new MutationObserver(sched);
 const watch=()=>{const t=$('#tabs'),h=$('header.top');if(t)mo.observe(t,{childList:true,subtree:true,attributes:true,characterData:true});if(h)mo.observe(h,{childList:true,subtree:true,attributes:true,characterData:true})};
 watch();MQ.addEventListener('change',()=>{closeSheet();draw()});draw();setTimeout(draw,600);
})();

/* ===== Admin-tillegg: belønning (maks 25), angre straff, fremgang per dag med varsel ===== */
(function(){
 const P=window.PMB;if(!P)return;const {R,ACT}=P,F=P.fn;
 const $=s=>document.querySelector(s);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const S=()=>P.S||{};
 const ls=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
 const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const isAdm=()=>!!document.querySelector('#tabs [data-tab="admin"]');
 const td=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 const dlab=d=>new Date(d+'T12:00').toLocaleDateString('nb-NO',{weekday:'short',day:'numeric',month:'short'});
 const wrapR=(k,f)=>{const o=R[k];R[k]=()=>{if(o)o();try{f()}catch(e){console.error(e)}}};
 const wrapA=(k,f)=>{const o=ACT[k];ACT[k]=(...a)=>f(o,...a)};

 /* ---------- 1. Belønning per riktig svar: tre valg, maks 25 ---------- */
 const RW=[[5,'Liten','5 mynter'],[10,'Middels','10 mynter'],[25,'Maks','25 mynter']];
 let rew=ls('pm-rew',10);if(!RW.some(r=>r[0]===rew))rew=10;
 const rewBox=id=>`<div class="rwpick" role="radiogroup" aria-label="Belønning per riktig svar" data-for="${id}">${RW.map(([v,n,t])=>`<button type="button" role="radio" aria-checked="${v===rew}" class="rwopt${v===rew?' on':''}" data-rw="${v}"><b>${t}</b><small>${n}</small></button>`).join('')}</div>`;
 function rewFix(root){['missR','qpR'].forEach(id=>{const s=root.querySelector('#'+id);if(!s||s.dataset.fixed)return;s.dataset.fixed=1;s.innerHTML=RW.map(([v,,t])=>`<option value="${v}">${t}</option>`).join('');s.value=String(rew);s.hidden=true;
  const lab=s.closest('label');const host=lab||s.parentNode;const sp=lab&&lab.querySelector('span');if(sp)sp.textContent='Belønning per riktig svar (maks 25)';
  if(lab){lab.style.flex='1 1 100%';lab.insertAdjacentHTML('beforeend',rewBox(id))}else s.insertAdjacentHTML('afterend',rewBox(id))})}
 document.addEventListener('click',e=>{const b=e.target.closest('.rwopt');if(!b)return;e.preventDefault();rew=+b.dataset.rw;lsSet('pm-rew',rew);
  document.querySelectorAll('#missR,#qpR').forEach(s=>s.value=String(rew));
  document.querySelectorAll('.rwopt').forEach(x=>{const on=+x.dataset.rw===rew;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)})});
 const clampSel=()=>document.querySelectorAll('#missR,#qpR').forEach(s=>{if(!RW.some(r=>String(r[0])===s.value))s.value=String(rew)});
 wrapA('sendSel',(o,...a)=>{clampSel();return o&&o(...a)});wrapA('sendQ',(o,...a)=>{clampSel();return o&&o(...a)});
 wrapR('spiller',()=>rewFix($('#v-spiller')||document));
 wrapR('admin',()=>rewFix($('#v-admin')||document));

 /* ---------- 2. Angre straff ---------- */
 const unKey=(drill,pid)=>drill+'_'+pid;
 let UNRES=[];
 wrapA('drSend',async(o,...a)=>{const rows=[...document.querySelectorAll('#drAdm tbody tr')].map(tr=>{const on=tr.querySelector('.drOn'),pen=tr.querySelector('.drPen');return on?{id:on.value,name:(tr.querySelector('td')||{}).textContent||'',on:on.checked,pen:!!(pen&&pen.checked)}:null}).filter(x=>x&&x.on);
  const before=S().lastDrill;const r=o&&await o(...a);const s=S();if(s.lastDrill&&s.lastDrill!==before){s.drSentTo={drill:s.lastDrill,at:Date.now(),to:rows};F.saveS()}return r});
 async function loadUn(){const db=P.db,uid=P.uid;if(!db||!uid)return;try{const r=await db.collection('drillres/'+uid+'/r').get();UNRES=r.docs.map(x=>({...x.data(),_id:x.id}))}catch(e){}drawUn()}
 function unRows(){const s=S(),sent=s.unpenSent||{},out=[];
  UNRES.filter(r=>r&&!r.pass&&!r.skip&&(r.pk||r.pen||r.ptxt)).forEach(r=>out.push({pid:r.by,name:r.name,drill:r.drill,at:+r.at||0,what:[r.pen,r.ptxt&&'«'+String(r.ptxt).slice(0,60)+'»'].filter(Boolean).join(' · ')||'Straff',st:r.undone?'done':sent[unKey(r.drill,r.by)]?'sent':'on'}));
  const L=s.drSentTo;if(L&&Array.isArray(L.to))L.to.filter(t=>t.pen&&!UNRES.some(r=>r.drill===L.drill&&r.by===t.id)).forEach(t=>out.push({pid:t.id,name:t.name,drill:L.drill,at:+L.at||0,what:'Ikke ferdig ennå (straffen er ikke gitt)',st:sent[unKey(L.drill,t.id)]?'sent':'on',pend:1}));
  return out.sort((a,b)=>b.at-a.at).slice(0,20)}
 function drawUn(){const v=$('#v-admin');if(!v||!isAdm())return;let box=$('#apUnpen');const html=unBox();if(!box){const after=$('#drAdm');if(!after)return;after.insertAdjacentHTML('afterend',`<div class="box gbw" id="apUnpen" style="margin-top:16px">${html}</div>`)}else box.innerHTML=html}
 function unBox(){const rows=unRows();const can=rows.filter(r=>r.st==='on');
  return`<h3>Ombestemt deg? Fjern straff</h3><p class="muted" style="margin-top:0">Fjerner du en straff, får spilleren tilbake mynter eller XP, klovnestempelet forsvinner, Butikken låses opp og egen straff-tekst slettes. Har de ikke tatt øvingen ennå, blir den uten straff. Det skjer innen 15 sekunder når de er pålogget.</p>
  ${rows.length?`<div class="scroll"><table><thead><tr><th>Trener</th><th>Øving</th><th>Straff</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(String(r.name||'Trener').slice(0,16))}</b></td><td>${r.at?esc(new Date(r.at).toLocaleString('nb-NO',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})):''}</td><td>${esc(r.what)}</td><td>${r.st==='done'?'<span class="okc">Straff fjernet</span>':r.st==='sent'?'<span class="muted">Sendt, fjernes når de er pålogget</span>':`<button class="btn" data-act="apUnpen" data-pid="${esc(r.pid)}" data-drill="${esc(r.drill)}">Fjern straff</button>`}</td></tr>`).join('')}</tbody></table></div>
  ${can.length>1?`<div class="row" style="margin-top:10px"><button class="btn ghost" data-act="apUnpenAll">Fjern straff for alle ${can.length}</button></div>`:''}`:'<p class="muted">Ingen straffer å fjerne.</p>'}`}
 async function unpen(pid,drill){const db=P.db,uid=P.uid;if(!db||!uid||!pid||!drill)return false;try{await db.collection('unpen/'+pid+'/u').add({drill,from:uid,at:Date.now()})}catch(e){return false}
  try{const d=await db.doc('drill/'+pid).get();if(d.exists){const x=d.data()||{};if(String(x.id)===String(drill)&&!x.nopen)await db.doc('drill/'+pid).set({...x,nopen:1})}}catch(e){}
  const s=S();s.unpenSent=s.unpenSent||{};s.unpenSent[unKey(drill,pid)]=Date.now();F.saveS();return true}
 ACT.apUnpen=async b=>{b.disabled=true;const ok=await unpen(b.dataset.pid,b.dataset.drill);F.toast(ok?'Straffen fjernes for '+(b.closest('tr').querySelector('b')||{}).textContent+'.':'Kunne ikke sende. Prøv igjen.');drawUn()};
 ACT.apUnpenAll=async b=>{b.disabled=true;let n=0;for(const r of unRows().filter(r=>r.st==='on'))if(await unpen(r.pid,r.drill))n++;F.toast('Straffen fjernes for '+n+' trener'+(n===1?'':'e')+'.');drawUn()};
 /* «Ombestemt deg? Fjern straff» er flyttet inn i lista «Hvem har fått straffeøving» (game3.js) */
 wrapR('admin',()=>{const x=$('#apUnpen');if(x)x.remove()});

 /* spiller: ta imot «fjern straff» */
 async function unpenPoll(){const db=P.db,uid=P.uid;if(!db||!uid||!P.ready)return;let docs;try{docs=(await db.collection('unpen/'+uid+'/u').get()).docs}catch(e){return}if(!docs.length)return;
  const s=S();s.unpenDone=s.unpenDone||{};let changed=false,msg=[];
  for(const doc of docs){if(s.unpenDone[doc.id])continue;const q=doc.data()||{},drill=String(q.drill||''),from=String(q.from||'');s.unpenDone[doc.id]=1;changed=true;if(!drill||!from)continue;{const g=(window.PM&&window.PM._)||{};if(!(g.admUid&&g.admUid(from)&&g.admUid(q.by||from)))continue}
   const D=s.drill;
   if(D&&String(D.id)===drill&&D.st!=='done'){if(D.pen){D.pen=null;msg.push('Øvingen du har fått, er nå uten straff.')}if($('#popDlg')&&ACT.drOpen)try{ACT.drOpen()}catch(e){}continue}
   let r=null;try{const x=await db.doc('drillres/'+from+'/r/'+drill+'_'+uid).get();r=x.exists?x.data():null}catch(e){}
   if(!r||r.pass||r.undone)continue;const amt=+((String(r.pen||'').match(/(\d+)/)||[])[1]||0),k=r.pk;
   if(k==='coins'&&amt){s.coins=(s.coins||0)+amt;msg.push(`Du fikk tilbake ${amt} mynter.`)}
   else if(k==='xp'&&amt){s.xp=(s.xp||0)+amt;msg.push(`Du fikk tilbake ${amt} XP.`)}
   else if(k==='shame'&&s.pen&&s.pen.shame){s.pen.shame=0;msg.push('Klovnestempelet er fjernet.')}
   else if(k==='lock'&&s.pen&&s.pen.lock&&String(s.pen.lock.orig)===drill){delete s.pen.lock;if(D&&D.retake&&String(D.orig)===drill&&D.st!=='done')D.st='done';msg.push('Butikken er åpen igjen.')}
   if(r.ff&&s.pen&&s.pen.cheat){s.pen.cheat=0;msg.push('Juksestempelet er fjernet.')}
   if(s.penTodo&&String(s.penTodo.drill)===drill){s.penTodo=null;msg.push('Du slipper den egne straffen.')}
   try{await db.doc('drillres/'+from+'/r/'+drill+'_'+uid).update({undone:1,uAt:Date.now()})}catch(e){}}
  for(const doc of docs)try{await doc.ref.delete()}catch(e){try{await db.doc('unpen/'+uid+'/u/'+doc.id).delete()}catch(_){}}
  if(changed){F.saveS();if(msg.length){F.toast('Admin har fjernet straffen din. '+msg[0]);try{F.burst()}catch(e){}}F.render()}}
 setInterval(unpenPoll,5000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')unpenPoll()});setTimeout(unpenPoll,7000);

 /* ---------- 3. Fremgang: riktig per dag og varsel når de går opp ---------- */
 const MIN=5;let ST={},stAt=0;
 const pctOf=x=>x&&x.n?Math.round(100*x.ok/x.n):null;
 function prog(id,st){const days=(Array.isArray(st.days)?st.days:[]).filter(x=>x&&x.d&&+x.n>0).map(x=>({d:String(x.d).slice(0,10),n:+x.n||0,ok:+x.ok||0})).sort((a,b)=>a.d<b.d?-1:1);
  const t=days.find(x=>x.d===td()),prev=days.filter(x=>x.d<td()&&x.n>=MIN).pop();const tp=t&&t.n>=MIN?pctOf(t):null,pp=prev?pctOf(prev):null;
  return{id,name:String(st.name||'Trener').slice(0,16),days:days.slice(-7),t,prev,tp,pp,delta:tp!=null&&pp!=null?tp-pp:null}}
 const sign=v=>v==null?'–':(v>0?'+':v<0?'−':'±')+Math.abs(v)+' pp';
 function progBox(){const uid=P.uid,rows=Object.entries(ST).filter(([id])=>id!==uid).map(([id,st])=>prog(id,st)).filter(r=>r.days.length).sort((a,b)=>(b.delta??-999)-(a.delta??-999)||(b.tp??-1)-(a.tp??-1));
  const N=ls('pm-up-log',[]);
  return`<div class="row" style="justify-content:space-between"><h3 style="margin:0">Fremgang: riktig per dag</h3><button class="btn ghost" data-act="apProgRef">Oppdater</button></div>
  <p class="muted">Prosent riktige svar hver dag, og endringen fra forrige øvingsdag i prosentpoeng (pp). Dager med færre enn ${MIN} svar teller ikke. Du får varsel når noen går opp eller ned.</p>
  ${N.length?`<div class="uplog">${N.slice(0,6).map(x=>`<div>${x.d<0?`<span class="noc">▼ ${esc(x.t)}</span>`:`<span class="okc">▲ ${esc(x.t)}</span>`} <small class="muted">${esc(new Date(x.at).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'}))}</small></div>`).join('')}</div>`:''}
  ${rows.length?`<div class="scroll"><table class="progt"><thead><tr><th>Trener</th><th class="n">I dag</th><th class="n">Forrige dag</th><th class="n">Endring</th><th>Siste 7 øvingsdager</th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(r.name)}</b>${r.t?`<br><small class="muted">${r.t.n} svar i dag</small>`:''}</td><td class="n">${r.tp!=null?r.tp+' %':r.t?'<small class="muted">for få svar</small>':'–'}</td><td class="n">${r.pp!=null?r.pp+' %<br><small class="muted">'+esc(dlab(r.prev.d))+'</small>':'–'}</td><td class="n"><b class="${r.delta>0?'okc':r.delta<0?'noc':''}">${r.delta>0?'▲ ':r.delta<0?'▼ ':''}${sign(r.delta)}</b></td><td><div class="spark">${r.days.map((x,i)=>{const p=pctOf(x),prv=i?pctOf(r.days[i-1]):null,up=prv!=null&&p>prv&&x.n>=MIN;return`<span title="${esc(dlab(x.d))}: ${p} % riktig av ${x.n} svar"><i class="${x.n<MIN?'few':up?'up':''}" style="height:${Math.max(3,Math.round(p*.4))}px"></i><small>${p}</small></span>`}).join('')}</div></td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Ingen øvingsdata ennå.</p>'}`}
 function drawProg(){const v=$('#v-admin');if(!v||!isAdm())return;let box=$('#apProg');if(!box){const h=v.querySelector('h2');const html=`<div class="box gbw" id="apProg" style="margin:12px 0 16px"></div>`;if(h)h.insertAdjacentHTML('afterend',html);else v.insertAdjacentHTML('afterbegin',html);box=$('#apProg')}box.innerHTML=progBox()}
 async function loadProg(){const db=P.db;if(!db||!isAdm())return;try{const r=await db.collection('stats').get();const o={};r.docs.forEach(d=>o[d.id]=d.data()||{});ST=o;stAt=Date.now()}catch(e){return}checkUp();if(P.cur==='admin')drawProg()}
 function checkUp(){const uid=P.uid,seen=ls('pm-up-seen',{}),log=ls('pm-up-log',[]),day=td(),fresh=[];
  /* varsel både når noen går opp og ned. Nytt varsel samme dag bare når endringen har blitt minst 5 pp større */
  Object.entries(ST).forEach(([id,st])=>{if(id===uid)return;const r=prog(id,st);if(r.delta==null||r.delta===0)return;
   if(r.delta>0){const key=id+'|'+day,last=seen[key];if(last==null||r.tp>=last+5){seen[key]=r.tp;fresh.push({t:`${r.name} er opp ${r.delta} pp i dag (${r.pp} % → ${r.tp} %)`,d:1})}}
   else{const key=id+'|d|'+day,last=seen[key];if(last==null||r.tp<=last-5){seen[key]=r.tp;fresh.push({t:`${r.name} er ned ${-r.delta} pp i dag (${r.pp} % → ${r.tp} %)`,d:-1})}}});
  Object.keys(seen).forEach(k=>{if(!k.endsWith('|'+day))delete seen[k]});lsSet('pm-up-seen',seen);if(!fresh.length)return;
  const nl=[...fresh.map(x=>({t:x.t,d:x.d,at:Date.now()})),...log].slice(0,30);lsSet('pm-up-log',nl);
  const un=ls('pm-up-un',0)+fresh.length;lsSet('pm-up-un',un);
  const ups=fresh.filter(x=>x.d>0).length,dn=fresh.length-ups;
  F.toast(fresh.length===1?(fresh[0].d>0?'📈 ':'📉 ')+fresh[0].t:[ups?`📈 ${ups} har gått opp`:'',dn?`📉 ${dn} har gått ned`:''].filter(Boolean).join(' · ')+' i prosent i dag');if(ups)try{F.burst()}catch(e){}bell()}
 function bell(){let b=$('#upBell');const n=ls('pm-up-un',0);if(!n||P.cur==='admin'){if(b)b.remove();if(P.cur==='admin')lsSet('pm-up-un',0);return}
  if(!b){b=document.createElement('button');b.id='upBell';b.className='btn em upbell';b.onclick=()=>{lsSet('pm-up-un',0);F.go('admin');window.scrollTo(0,0);setTimeout(()=>{const x=$('#apProg');if(x)x.scrollIntoView({block:'start'})},300);b.remove()};document.body.appendChild(b)}
  b.textContent='📊 '+n+' '+(n===1?'endring':'endringer')+' i fremgang'}
 ACT.apProgRef=()=>loadProg();
 wrapR('admin',()=>{if(!isAdm())return;drawProg();bell();if(Date.now()-stAt>30000)loadProg()});
 setInterval(()=>{if(isAdm()&&document.visibilityState==='visible')loadProg()},60000);
 setTimeout(()=>{if(isAdm())loadProg()},9000);
 window.addEventListener('hashchange',()=>setTimeout(bell,50));
})();

/* ===== Øving tilpasset hver elev: velg selv mynter og hvem som får ===== */
(function(){
 const P=window.PMB;if(!P)return;const {R,ACT,TOP,SHORT,MCQ}=P,F=P.fn;
 const $=s=>document.querySelector(s);
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ls=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
 const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const TK=Object.keys(TOP),num=v=>+v||0,MINR=5,MAXR=200;
 const AU={n:3,rw:Math.max(MINR,Math.min(MAXR,+ls('pm-au-rw',25)||25)),pick:{},all:false,sent:{},pl:{},st:{},at:0,busy:false,md:ls('pm-au-md','rnd')==='weak'?'weak':'rnd'};
 const isOn=id=>Date.now()-num((AU.pl[id]||{}).last)<60000;
 const pname=id=>String((AU.pl[id]||{}).name||(AU.st[id]||{}).name||'Trener').slice(0,16);
 function weak(id){const tp=(AU.st[id]||{}).tp||{};const r=TK.map(k=>{const o=tp[k]||{},m=num(o.n);return{k,m,a:m>=3?num(o.ok)/m:null}});const kn=r.filter(x=>x.a!=null).sort((a,b)=>a.a-b.a),un=r.filter(x=>x.a==null).sort((a,b)=>a.m-b.m);return[...kn.filter(x=>x.a<.8),...un,...kn.filter(x=>x.a>=.8)].slice(0,2)}
 const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 /* tilfeldige spørsmål fra alle temaer, eller tilfeldige spørsmål innen elevens to svakeste temaer */
 function qsFor(id,n){if(AU.md!=='weak')return shuf(MCQ.slice()).slice(0,n);const tp=weak(id).map(x=>x.k),inT=shuf(MCQ.filter(q=>tp.includes(q.t)));return inT.length>=n?inT.slice(0,n):inT.concat(shuf(MCQ.filter(q=>!tp.includes(q.t))).slice(0,n-inT.length))}
 const list=()=>{const uid=P.uid;return Object.keys(AU.pl).filter(id=>id!==uid&&(AU.all||isOn(id))).sort((a,b)=>(isOn(b)-isOn(a))||pname(a).localeCompare(pname(b),'nb'))};
 const chosen=()=>list().filter(id=>AU.pick[id]!==false);
 async function load(){const db=P.db;if(!db)return;try{const [p,s]=await Promise.all([db.collection('profiles').get(),db.collection('stats').get()]);const a={},b={};p.docs.forEach(d=>a[d.id]=d.data()||{});s.docs.forEach(d=>b[d.id]=d.data()||{});AU.pl=a;AU.st=b;AU.at=Date.now()}catch(e){}draw()}
 const spr=o=>{try{return window.PM&&window.PM._&&window.PM._.trainer?window.PM._.trainer(1.5,o):''}catch(e){return''}};
 function html(){const L=list(),C=chosen(),tot=C.length*AU.n;
  return`<div class="row"><span>Spørsmål:</span><button class="btn${AU.md==='rnd'?' em':' ghost'}" data-act="auMd" data-v="rnd">🎲 Tilfeldige</button><button class="btn${AU.md==='weak'?' em':' ghost'}" data-act="auMd" data-v="weak">🎯 Svakeste temaer</button></div><p class="muted" style="margin:4px 0 10px">${AU.md==='weak'?'Hver elev får tilfeldige spørsmål fra de to temaene de svarer dårligst på. Eleven ser «Dette er dine svakeste temaer».':'Hver elev får helt tilfeldige spørsmål fra alle temaer. Eleven ser «Tilfeldige spørsmål».'}</p>
  <div class="row"><span>Antall per elev:</span>${[1,2,3,5,8,10].map(n=>`<button class="btn${AU.n===n?' em':' ghost'}" data-act="auN" data-n="${n}">${n}</button>`).join('')}</div>
  <div class="aurw"><span><b>Mynter per riktig svar</b><br><small class="muted">Skriv inn selv (${MINR}–${MAXR}) eller trykk et forslag</small></span><input type="number" id="auRw" min="${MINR}" max="${MAXR}" step="1" value="${AU.rw}" aria-label="Mynter per riktig svar">${[5,10,25,50].map(v=>`<button class="btn${AU.rw===v?' em':' ghost'}" data-act="auRwQ" data-v="${v}">${v}</button>`).join('')}</div>
  <div class="row" style="justify-content:space-between;margin-top:12px"><b>Hvem skal få øvingen? (${C.length} av ${L.length} valgt)</b><span class="row"><button class="btn ghost" data-act="auSel" data-v="1">Velg alle</button><button class="btn ghost" data-act="auSel" data-v="0">Velg ingen</button></span></div>
  <label class="chk" style="padding:4px 0"><input type="checkbox" id="auAll"${AU.all?' checked':''}><span>Vis også de som ikke er pålogget (de får spørsmålene neste gang de åpner spillet)</span></label>
  <div class="autolist">${L.length?L.map(id=>{const w=weak(id),rec=AU.sent[id]&&Date.now()-AU.sent[id]<6e5,on=AU.pick[id]!==false;return`<label class="autor aupick${on?' on':''}"><input type="checkbox" class="auChk" value="${esc(id)}"${on?' checked':''} aria-label="Gi øving til ${esc(pname(id))}"><span class="spr">${spr((AU.pl[id]||{}).o)}</span><b>${esc(pname(id))}</b><small class="${isOn(id)?'okc':'muted'}">${isOn(id)?'● pålogget':'○ ikke pålogget'}</small><span class="tags">${w.map(x=>`<span class="tg ${x.a==null?'':x.a<.6?'b':'m'}">${esc(SHORT[x.k])}${x.a==null?' (lite øvd)':' '+Math.round(x.a*100)+' %'}</span>`).join('')}</span>${rec?'<small class="muted">fikk nylig</small>':''}</label>`}).join(''):`<p class="muted">${AU.at?'Ingen er pålogget akkurat nå. Huk av over for å se alle.':'Henter spillere …'}</p>`}</div>
  <div class="row" style="margin-top:10px"><button class="btn em" data-act="auSend"${C.length&&!AU.busy?'':' disabled'}>${AU.busy?'Sender …':`Send ${AU.n} spørsmål til ${C.length} valgte (${tot} totalt, ${AU.rw} mynter per riktig)`}</button></div>`}
 function draw(){const box=document.querySelector('#v-admin .autobox');if(!box)return;let mine=box.querySelector('#auMine');
  if(!mine){const kill=[box.querySelector('#autoR')&&box.querySelector('#autoR').closest('.row'),box.querySelector('.autolist'),box.querySelector('[data-act="autoSend"]')&&box.querySelector('[data-act="autoSend"]').closest('.row')];kill.forEach(x=>x&&x.remove());
   const p=box.querySelector('p.muted');if(p)p.textContent='Velg om elevene skal få tilfeldige spørsmål eller spørsmål fra sine svakeste temaer. Du velger også antall, mynter og hvem som får.';
   (p||box.querySelector('h3')).insertAdjacentHTML('afterend','<div id="auMine"></div>');mine=box.querySelector('#auMine')}
  const a=document.activeElement,keep=a&&a.id==='auRw'?{s:a.selectionStart}:null;mine.innerHTML=html();if(keep){const i=$('#auRw');if(i){i.focus();try{i.setSelectionRange(keep.s,keep.s)}catch(e){}}}}
 const setRw=v=>{AU.rw=Math.max(MINR,Math.min(MAXR,Math.round(+v||0)||AU.rw));lsSet('pm-au-rw',AU.rw)};
 ACT.auN=b=>{AU.n=+b.dataset.n;draw()};
 ACT.auMd=b=>{AU.md=b.dataset.v==='weak'?'weak':'rnd';lsSet('pm-au-md',AU.md);draw()};
 ACT.auRwQ=b=>{setRw(b.dataset.v);draw()};
 ACT.auSel=b=>{list().forEach(id=>AU.pick[id]=b.dataset.v==='1');draw()};
 document.addEventListener('change',e=>{const t=e.target;if(t.id==='auRw'){setRw(t.value);draw()}else if(t.id==='auAll'){AU.all=t.checked;draw()}else if(t.classList&&t.classList.contains('auChk')){AU.pick[t.value]=t.checked;draw()}});
 document.addEventListener('input',e=>{if(e.target.id==='auRw'){const v=+e.target.value;if(v>=MINR&&v<=MAXR){AU.rw=Math.round(v);lsSet('pm-au-rw',AU.rw);const b=document.querySelector('[data-act="auSend"]');if(b&&!AU.busy)b.textContent=`Send ${AU.n} spørsmål til ${chosen().length} valgte (${chosen().length*AU.n} totalt, ${AU.rw} mynter per riktig)`}}});
 ACT.auSend=async()=>{const db=P.db,uid=P.uid;const ids=chosen();if(!db||!uid||!ids.length||AU.busy)return;const i0=$('#auRw');if(i0)setRw(i0.value);AU.busy=true;draw();let tot=0,i=0;
  for(const id of ids){const tp=AU.md==='weak'?weak(id).map(x=>x.k):[];for(const q of qsFor(id,AU.n)){try{await db.collection('quiz/'+id+'/q').add({qid:q.id,from:uid,rw:AU.rw,md:AU.md,tp,at:Date.now()+i++});tot++}catch(e){}}AU.sent[id]=Date.now()}
  AU.busy=false;F.toast(`Sendt ${tot} spørsmål til ${ids.length} elev${ids.length===1?'':'er'} (${AU.rw} mynter per riktig).`);draw()};
 const o=R.admin;R.admin=()=>{if(o)o();try{draw();if(Date.now()-AU.at>20000)load()}catch(e){console.error(e)}};
 setInterval(()=>{if(P.cur==='admin'&&document.visibilityState==='visible'&&!document.activeElement?.closest?.('#auMine'))load()},20000);
})();

/* ===== Villmark: kombiner flere temaer ===== */
(function(){
 const P=window.PMB;if(!P)return;const {R,FV,TOP,SHORT}=P,F=P.fn;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const TK=Object.keys(TOP);let shown=false;
 const getMix=()=>{const s=P.S||{};let m=Array.isArray(FV.mix)?FV.mix:Array.isArray(s.fvMix)?s.fvMix:[];m=m.filter(k=>TOP[k]);if(!m.length)m=TK.slice(0,2);return FV.mix=m};
 /* nytt spørsmål fra blandingen, og et nytt monster som passer */
 function apply(){getMix();FV.t='mix';FV.q=null;FV.pick=null;FV.sum=false;FV.run=null;try{F.fvNext()}catch(e){}const t=FV.q&&FV.q.t;if(t&&TOP[t]){shown=true;FV.t=t;try{F.render()}finally{FV.t='mix';shown=false}}draw()}
 function draw(){const v=document.getElementById('v-flervalg');if(!v)return;const sel=v.querySelector('#fvT');
  if(sel&&!sel.querySelector('option[value="mix"]')){const o=document.createElement('option');o.value='mix';o.textContent='Kombiner temaer …';const after=sel.querySelector('option[value="d10"]');after?after.after(o):sel.prepend(o)}
  const mixOn=FV.t==='mix'||shown;if(sel&&mixOn)sel.value='mix';
  let bx=v.querySelector('#fvMix');if(!mixOn){if(bx)bx.remove();return}
  const m=getMix();const html=`<div class="mixh"><b>Kombiner temaer</b><small class="muted">${m.length} valgt · spørsmålene kommer fra alle temaene du huker av</small></div><div class="mixc">${TK.map(k=>`<label class="mixk${m.includes(k)?' on':''}"><input type="checkbox" class="mixChk" value="${k}"${m.includes(k)?' checked':''}><span>${esc(SHORT[k]||TOP[k].n)}</span></label>`).join('')}</div><div class="row" style="margin-top:6px"><button class="btn ghost" data-act="mixAll">Alle</button><button class="btn ghost" data-act="mixWeak">Mine 3 svakeste</button></div>`;
  if(!bx){const h=v.querySelector('.row');(h||v).insertAdjacentHTML(h?'afterend':'afterbegin',`<div class="box mixbox" id="fvMix"></div>`);bx=v.querySelector('#fvMix')}bx.innerHTML=html}
 const save=()=>{const s=P.S;if(s){s.fvMix=FV.mix.slice();F.saveS()}};
 const o=R.flervalg;R.flervalg=()=>{if(o)o();try{draw()}catch(e){console.error(e)}};
 document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='fvT'&&t.value==='mix'){apply();return}
  if(t.classList&&t.classList.contains('mixChk')){const m=getMix().filter(k=>k!==t.value);if(t.checked)m.push(t.value);if(!m.length){t.checked=true;F.toast('Velg minst ett tema.');return}FV.mix=TK.filter(k=>m.includes(k));save();apply()}});
 P.ACT.mixAll=()=>{FV.mix=TK.slice();save();apply()};
 P.ACT.mixWeak=()=>{const s=P.S||{},tp=s.tp||{};FV.mix=TK.map(k=>{const o=tp[k]||{n:0,ok:0};return{k,a:o.n?o.ok/o.n:.5}}).sort((a,b)=>a.a-b.a).slice(0,3).map(x=>x.k);save();apply()};
})();

/* ===== Gud modus (bare admin): riktig svar er grønt før man trykker ===== */
(function(){
 const P=window.PMB;if(!P)return;const F=P.fn;
 const isAdm=()=>!!document.querySelector('#tabs [data-tab="admin"]');
 let on=false;try{on=localStorage.getItem('pm-god')==='1'}catch(e){}
 const active=()=>on&&isAdm();
 const norm=t=>String(t||'').toLowerCase().replace(/[^a-z0-9æøåäöüé]/g,'');
 let MAP=null,mapN=0,QNOMAP=null,qnoLoading=false;
 const qkey=t=>String(t||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,48);
 function buildMap(){const M=new Map(),K=new Map();P.MCQ.forEach(q=>{if(!q||!q.q)return;M.set(norm(q.q),q);K.set(qkey(q.q),q)});
  if(QNOMAP)Object.entries(QNOMAP).forEach(([k,v])=>{const q=K.get(k);if(q&&Array.isArray(v)&&v[0])M.set(norm(v[0]),q)});MAP=M;mapN=P.MCQ.length+(QNOMAP?1e6:0)}
 async function loadQNO(){if(QNOMAP||qnoLoading)return;qnoLoading=true;try{const txt=await (await fetch('game3.js')).text();const o={};
   const a=txt.indexOf('const QNO=');if(a>=0){const b=txt.indexOf('};const qkey',a);if(b>0)try{Object.assign(o,JSON.parse(txt.slice(a+10,b+1)))}catch(e){}}
   let i=0;while((i=txt.indexOf('Object.assign(QNO,',i))>=0){const j=txt.indexOf('});',i);if(j<0)break;try{Object.assign(o,JSON.parse(txt.slice(i+18,j+1)))}catch(e){}i=j}
   QNOMAP=o;MAP=null;mark()}catch(e){}qnoLoading=false}
 function byText(el){if(!MAP||mapN!==P.MCQ.length+(QNOMAP?1e6:0))buildMap();let n=el;for(let d=0;n&&d<7;d++,n=n.parentElement){for(const c of n.querySelectorAll('.qq,.q,.pqq,p,h3,b,div')){if(c.children.length>3)continue;const q=MAP.get(norm(c.textContent));if(q)return q}}return null}
 function qFor(btn){const act=btn.dataset.act,S=P.S||{};
  if(act==='fvPick'&&P.FV.q)return P.FV.q;
  if(act==='drPick'&&S.drill&&S.drill.qs)return F.byId(S.drill.qs[S.drill.i]);
  if(act==='hoPick'&&S.hosp&&S.hosp.cur)return F.byId(S.hosp.cur);
  return byText(btn)}
 const SEL='button[data-o][data-act$="Pick"],button[data-pq]';
 function mark(){const btns=[...document.querySelectorAll(SEL)];
  if(!active()){btns.forEach(b=>b.classList.remove('godok'));document.querySelectorAll('.godok').forEach(b=>b.classList.remove('godok'));return}
  if(!QNOMAP)loadQNO();
  const groups=new Map();btns.forEach(b=>{const g=b.parentElement;if(!groups.has(g))groups.set(g,[]);groups.get(g).push(b)});
  groups.forEach(bs=>{const q=qFor(bs[0]);bs.forEach(b=>{const v=b.dataset.o!=null?b.dataset.o:b.dataset.pq;const ok=!!q&&q.o.length===bs.length&&+v===q.a;b.classList.toggle('godok',ok)})})}
 function btn(){let b=document.getElementById('godBtn');if(!isAdm()){if(b)b.remove();return}
  if(!b){const snd=document.getElementById('snd');b=document.createElement('button');b.id='godBtn';b.type='button';b.className='snd godbtn';if(snd)snd.after(b);else(document.querySelector('.count')||document.body).appendChild(b);
   b.addEventListener('click',()=>{on=!on;try{localStorage.setItem('pm-god',on?'1':'0')}catch(e){}btn();mark();F.toast(on?'⚡ Gud modus er på: riktig svar er grønt.':'Gud modus er av.')})}
  b.textContent=on?'⚡ Gud modus: på':'⚡ Gud modus: av';b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}
 let q=0;const sched=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;try{mark()}catch(e){}})};
 new MutationObserver(sched).observe(document.body,{childList:true,subtree:true});
 setInterval(btn,3000);setTimeout(btn,1500);
})();

/* ===== Toppliste: riktige svar vektet med treffsikkerhet ===== */
(function(){
 const P=window.PMB;if(!P||!P.R.toppliste)return;const F=P.fn;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const G=()=>(window.PM&&window.PM._)||{};const num=v=>+v||0;
 /* justert treffsikkerhet: starter på 50 % og nærmer seg ekte prosent jo flere svar du har */
 const adj=(ok,n)=>(ok+5)/(n+10);
 const pts=(ok,n)=>Math.round(10*ok*Math.pow(adj(ok,n),1.5));
 let PL={},at=0,busy=false,HIDE={},ADM=[],UNSH={},UNCH={},JVF={};
 const isAdm=()=>!!document.querySelector('#tabs [data-tab="admin"]');
 const hidden=id=>!!HIDE[id]&&ADM.includes(id);
 async function load(){const db=P.db;if(!db||busy)return;busy=true;try{const [s,h,a,g,us,uc,sx,jo]=await Promise.all([db.collection('profiles').get(),db.collection('lbhide').get().catch(()=>null),db.doc('config/admins').get().catch(()=>null),db.doc('global/admins').get().catch(()=>null),db.collection('unshame').get().catch(()=>null),db.collection('uncheat').get().catch(()=>null),db.collection('stats').get().catch(()=>null),db.collection('jvok').get().catch(()=>null)]);const o={};s.docs.forEach(d=>o[d.id]=d.data()||{});PL=o;const hh={};if(h)h.docs.forEach(d=>{if((d.data()||{}).hide)hh[d.id]=1});HIDE=hh;const ad=[];[a,g].forEach(x=>{if(x&&x.exists){const d=x.data()||{};if(Array.isArray(d.uids))ad.push(...d.uids);if(typeof d.owner==='string')ad.push(d.owner)}});ADM=ad;const uu={};if(us)us.docs.forEach(d=>{const v=d.data()||{};if(ad.includes(v.from))uu[d.id]=+v.at||0});UNSH=uu;const cc={};if(uc)uc.docs.forEach(d=>{const v=d.data()||{};if(ad.includes(v.from))cc[d.id]=+v.at||0});UNCH=cc;/* 🛡️ juksvakt: tall som ikke stemmer med dagsloggen */const jw=(window.PM&&window.PM._||{}).jvWhy,OK={},jf={};if(jo)jo.docs.forEach(d=>OK[d.id]=d.data()||{});if(jw&&sx)sx.docs.forEach(d=>{try{const w=jw(o[d.id]||{},d.data()||{},OK[d.id],d.id);if(w.length)jf[d.id]=w}catch(e){}});JVF=jf;at=Date.now()}catch(e){}busy=false;if(P.cur==='toppliste')draw();try{window.dispatchEvent(new Event('pmtop'))}catch(e){}}
 P.ACT.lbHide=async b=>{const db=P.db,uid=P.uid;if(!db||!uid||!isAdm())return;const h=!HIDE[uid];b.disabled=true;try{await db.doc('lbhide/'+uid).set({hide:h?1:0,at:Date.now()});HIDE[uid]=h?1:0;if(!ADM.includes(uid))ADM.push(uid);F.toast(h?'Du er skjult fra topplisten.':'Du vises på topplisten igjen.')}catch(e){F.toast('Kunne ikke lagre. Prøv igjen.')}draw()};
 function rows(){const uid=P.uid,S=P.S||{},out=[];
  Object.keys(PL).forEach(id=>{if(id===uid||hidden(id)||(JVF[id]&&!isAdm()))return;const p=PL[id]||{};out.push({id,name:String(p.name||'Trener').slice(0,16),o:p.o,k:p.k,ev:num(p.ev),xp:num(p.xp),mn:num(p.mons),an:num(p.an),aok:num(p.aok),on:Date.now()-num(p.last)<60000,shame:num(p.shame)>Date.now()&&!(UNSH[id]>num(p.shame)-864e5),cheat:num(p.cheat)>Date.now()&&!(UNCH[id]>num(p.cheat)-864e5),shU:num(p.shame),chU:num(p.cheat),jv:JVF[id],pa:num(p.pa)})});
  let an=0,aok=0;Object.values(S.tp||{}).forEach(v=>{an+=num(v&&v.n);aok+=num(v&&v.ok)});const me=PL[uid]||{};
  if(!(HIDE[uid]&&isAdm()))out.push({id:uid||'me',me:1,name:String(S.name||'Deg').slice(0,16),o:S.outfit||me.o,k:me.k,ev:num(me.ev),xp:num(S.xp),mn:Array.isArray(S.mons)?S.mons.length:num(me.mons),an,aok,on:true,shame:!!(S.pen&&S.pen.shame>Date.now()),cheat:!!(S.pen&&S.pen.cheat>Date.now()),shU:num(S.pen&&S.pen.shame),chU:num(S.pen&&S.pen.cheat),pa:num(S.ptsAdj)});
  out.forEach(r=>{r.acc=r.an?Math.round(100*r.aok/r.an):null;r.adj=Math.round(100*adj(r.aok,r.an));r.pts=Math.max(0,pts(r.aok,r.an)+Math.round(r.pa||0))});
  return out.sort((a,b)=>b.pts-a.pts||b.aok-a.aok||b.xp-a.xp)}
 function who(r,px){const g=G();let t='',s='';try{t=g.trainer?g.trainer(px,r.o,r.me?!!(g.admUid&&g.admUid(P.uid)):!!(g.admUid&&g.admUid(r.id))):''}catch(e){}try{const k=g.SP&&g.SP[r.k]?r.k:'k9';s=g.sprite?g.sprite(k,r.ev,px):''}catch(e){}return t+`<span class="spr">${s}</span>`}
 const ex=[[1,1],[80,100],[300,400],[200,210],[500,1000]];
 function draw(){const v=document.getElementById('v-toppliste');if(!v)return;const rs=rows(),me=rs.findIndex(r=>r.me),uid=P.uid,meHid=isAdm()&&!!HIDE[uid];
  const pod=rs.slice(0,3).map((r,i)=>`<div class="box p${i+1}"><span class="md">${i+1}</span><span class="who">${who(r,2)}</span><b>${esc(r.name)}</b><span>${r.pts} poeng</span><span class="muted"${i===0?' style="color:#3b2f00"':''}>${r.aok} av ${r.an} riktige · ${r.acc==null?'–':r.acc+' %'}</span></div>`).join('');
  v.innerHTML=`<div class="row" style="justify-content:space-between"><h2>Toppliste</h2><span class="row">${isAdm()?`<button class="btn${meHid?'':' ghost'}" data-act="lbHide">${meHid?'Vis meg på topplisten':'Skjul meg fra topplisten'}</button>`:''}<span class="chip">${meHid?'Du er skjult':`Du er nr. ${me+1} av ${rs.length}`}</span></span></div>${meHid?'<p class="box pink" style="margin:8px 0">Du er skjult fra topplisten. De andre ser deg ikke her, og du tar ikke plass fra noen.</p>':''}
  <p class="muted">Rangert etter hvor mye du kan av stoffet: antall riktige svar, vektet med hvor stor andel du har riktig. Mange riktige teller mest, men gjetting trekker ned.${at?'':' Henter de andre trenerne …'}</p>
  ${rs.length>1?`<div class="lbpod">${pod}</div>`:''}
  <div class="box scroll"><table class="lbt"><thead><tr><th class="rk">#</th><th>Trener</th><th class="n">Riktige</th><th class="n">% riktige</th><th class="n hm">Nivå</th><th class="n hm">Monstre</th><th class="n">Poeng</th></tr></thead><tbody>
  ${rs.map((r,i)=>`<tr class="${r.me?'me':''}"><td class="rk">${i+1}</td><td><span class="who">${who(r,2)}<span class="nm">${esc(r.name)}${window.PMAT(r.me?P.uid:r.id)}${r.me?' (deg)':''}${r.cheat?' <span class="lbcheat" title="Juksestempel: ga opp straffeøvingen">🚨 JUKSER</span>'+lbLeft(r,r.chU):''}${r.jv?' <span class="lbcheat" title="Juksvakt: '+esc(r.jv.join('; '))+'. Skjult for alle andre enn admin.">🛡️ Skjult av juksvakten</span>':''}${r.cheat&&isAdm()?` <button type="button" class="lbunsh" data-act="lbUncheat" data-id="${esc(r.me?P.uid:r.id)}" data-nm="${esc(r.name)}" title="Fjern juksestempelet" aria-label="Fjern juksestempelet til ${esc(r.name)}">✕ Fjern 🚨</button>`:''}${r.shame?' <span title="Klovnestempel fra admin-øving">🤡</span>'+lbLeft(r,r.shU):''}${!r.shame&&!r.me&&isAdm()?` <button type="button" class="lbunsh lbshame" data-act="lbShame" data-id="${esc(r.id)}" data-nm="${esc(r.name)}" title="Gi klovnestempel i 24 timer" aria-label="Gi klovnestempel til ${esc(r.name)}">🤡 Gi</button>`:''}${!r.cheat&&!r.me&&isAdm()?` <button type="button" class="lbunsh lbshame" data-act="lbCheatGive" data-id="${esc(r.id)}" data-nm="${esc(r.name)}" title="Gi juksestempel i 24 timer" aria-label="Gi juksestempel til ${esc(r.name)}">🚨 Gi</button>`:''}${r.shame&&isAdm()?` <button type="button" class="lbunsh" data-act="lbUnshame" data-id="${esc(r.me?P.uid:r.id)}" data-nm="${esc(r.name)}" title="Fjern klovnestempelet" aria-label="Fjern klovnestempelet til ${esc(r.name)}">✕ Fjern 🤡</button>`:''}</span>${r.on&&!r.me?'<span class="dot" title="Pålogget"></span>':''}</span></td><td class="n"><b>${r.aok}</b><br><small class="muted">av ${r.an}</small></td><td class="n">${r.acc==null?'–':r.acc+' %'}</td><td class="n hm">${F.lvl(r.xp)+1}</td><td class="n hm">${r.mn}</td><td class="n pts" title="${r.aok} riktige × justert treffsikkerhet ${r.adj} %">${r.pts}</td></tr>`).join('')}</tbody></table></div>
  <div class="box gbw" style="margin-top:16px"><h3>Slik regnes poengene</h3><p style="margin:0">Poeng = <b>riktige svar</b> × <b>justert treffsikkerhet</b>. Den justerte treffsikkerheten starter på 50 % og nærmer seg din ekte prosent jo flere spørsmål du har svart på, så noen få heldige svar ikke gir høy plassering. Nivå, XP og monstre teller ikke.</p>
  <table style="margin-top:10px"><thead><tr><th>Eksempel</th><th class="n">Prosent</th><th class="n">Poeng</th></tr></thead><tbody>${ex.map(([o,n])=>`<tr><td>${o} riktige av ${n}</td><td class="n">${Math.round(100*o/n)} %</td><td class="n"><b>${pts(o,n)}</b></td></tr>`).join('')}</tbody></table>
  <p class="muted" style="margin:8px 0 0">1 av 1 gir nesten ingenting, mens 80 av 100 gir mye. Den som har mange riktige ligger foran, men en som gjetter seg til 50 % kommer ikke forbi en som har 75 % på færre svar uten å ha mange flere riktige.</p></div>`}
 P.R.toppliste=()=>{draw();if(Date.now()-at>15000)load()};
 /* admin gir klovnestempel rett fra topplista (24 timer). Sendes som gave, så spillere som er avlogget får det når de åpner spillet */
 P.ACT.lbShame=async b=>{const db=P.db,uid=P.uid,id=b.dataset.id,nm=b.dataset.nm||'spilleren';if(!db||!uid||!id||!isAdm()||id===uid)return;if(!confirm(`Gi ${nm} klovnestempel 🤡 på topplista i 24 timer?`))return;b.disabled=true;
  try{await db.collection('gifts/'+id+'/g').add({kind:'shame',n:24,from:uid,note:'',at:Date.now()})}catch(e){b.disabled=false;F.toast('Kunne ikke gi klovnestempel. Prøv igjen.');return}
  if(PL[id])PL[id].shame=Date.now()+864e5;delete UNSH[id];F.toast(`🤡 ${nm} har fått klovnestempel i 24 timer.`);draw()};
 P.ACT.lbCheatGive=async b=>{const db=P.db,uid=P.uid,id=b.dataset.id,nm=b.dataset.nm||'spilleren';if(!db||!uid||!id||!isAdm()||id===uid)return;if(!confirm(`Gi ${nm} juksestempel 🚨 på topplista i 24 timer?`))return;b.disabled=true;
  try{await db.collection('gifts/'+id+'/g').add({kind:'cheatStamp',n:24,from:uid,note:'',at:Date.now()})}catch(e){b.disabled=false;F.toast('Kunne ikke gi juksestempel. Prøv igjen.');return}
  if(PL[id])PL[id].cheat=Date.now()+864e5;delete UNCH[id];F.toast(`🚨 ${nm} har fått juksestempel i 24 timer.`);draw()};
 /* admin fjerner klovnestempel rett fra topplista: lagres i unshame/<spiller> i Supabase.
    Spilleren sjekker selv at beskjeden kommer fra en admin og er nyere enn stempelet, og fjerner det innen 5 sek. */
 P.ACT.lbUnshame=async b=>{const db=P.db,uid=P.uid,id=b.dataset.id,nm=b.dataset.nm||'spilleren';if(!db||!uid||!id||!isAdm())return;b.disabled=true;
  try{await db.doc('unshame/'+id).set({from:uid,at:Date.now()})}catch(e){b.disabled=false;F.toast('Kunne ikke fjerne klovnestempelet. Prøv igjen.');return}
  if(id===uid){const S=P.S||{};if(S.pen)S.pen.shame=0;F.saveS()}else {if(PL[id])PL[id].shame=0;UNSH[id]=Date.now()}
  F.toast('🤡 Klovnestempelet til '+nm+' er fjernet.');draw()};
 /* juksestempel (fra å gi opp straffeøving): admin kan fjerne det, lagres i uncheat/<spiller> */
 P.ACT.lbUncheat=async b=>{const db=P.db,uid=P.uid,id=b.dataset.id,nm=b.dataset.nm||'spilleren';if(!db||!uid||!id||!isAdm())return;b.disabled=true;
  try{await db.doc('uncheat/'+id).set({from:uid,at:Date.now()})}catch(e){b.disabled=false;F.toast('Kunne ikke fjerne juksestempelet. Prøv igjen.');return}
  if(id===uid){const S=P.S||{};if(S.pen)S.pen.cheat=0;F.saveS()}else {if(PL[id])PL[id].cheat=0;UNCH[id]=Date.now()}
  F.toast('🚨 Juksestempelet til '+nm+' er fjernet.');draw()};
 async function uncheatPoll(){const db=P.db,uid=P.uid,S=P.S||{};if(!db||!uid||!(S.pen&&S.pen.cheat>Date.now()))return;
  try{const d=await db.doc('uncheat/'+uid).get();if(!d.exists)return;const v=d.data()||{},g=G();
   if(!(g.admUid&&g.admUid(v.from)))return;if(!((+v.at||0)>S.pen.cheat-864e5))return;
   S.pen.cheat=0;F.saveS();F.toast('🚨 Admin har fjernet juksestempelet ditt.');try{F.render()}catch(e){}}catch(e){}}
 setInterval(uncheatPoll,5000);
 /* tid igjen på stempelet: bare for admin og for spilleren selv */
 function lbLeft(r,u){if(!(r.me||isAdm()))return'';const ms=(+u||0)-Date.now();if(ms<=0)return'';const tm=Math.ceil(ms/6e4),h=Math.floor(tm/60),m=tm%60;return` <small class="lbleft" title="Tid igjen på stempelet">⏳ ${h?h+' t'+(m?' '+m+' min':''):m+' min'} igjen</small>`}
 async function unshamePoll(){const db=P.db,uid=P.uid,S=P.S||{};if(!db||!uid||!(S.pen&&S.pen.shame>Date.now()))return;
  try{const d=await db.doc('unshame/'+uid).get();if(!d.exists)return;const v=d.data()||{},g=G();
   if(!(g.admUid&&g.admUid(v.from)))return;if(!((+v.at||0)>S.pen.shame-864e5))return;
   S.pen.shame=0;F.saveS();F.toast('🤡 Admin har fjernet klovnestempelet ditt.');try{F.render()}catch(e){}}catch(e){}}
 setInterval(unshamePoll,5000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')unshamePoll()});
 window.PMTOP={top:()=>{const r=rows();return at&&r.length?r[0]:null},rows:()=>at?rows():[],load,get at(){return at}};
 setInterval(()=>{if(P.cur==='toppliste'&&document.visibilityState==='visible')load()},8000);
})();

/* ===== Sems Matcha Garden (tidligere Kontrolldalen) med Mesterligaen inni, Gym og Planhuset flyttet til Planskogen ===== */
(function(){
 const P=window.PMB;const G=window.PM&&window.PM._;if(!P||!G||!G.REG)return;const REG=G.REG,F=P.fn,R=P.R;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const NAME='Sems Matcha Garden',COIN=100;
 if(REG.dal){REG.dal.n=NAME;REG.dal.pal={g:'#a9d98c',g2:'#93c975'};delete REG.dal.gym;
  REG.dal.map=['tttttttttttttttt','t888.,.MMM.,.99t','t888...MMM...99t','t,..,..MMM.,.99t','t..,.,..p.,.,..t','<ppppppppppppppt','t,.ww,..p..,ww.t','t..www.,p,.www,t','t,.,.,..,..,.,.t','tttttttttttttttt']}
 if(REG.skog){REG.skog.gym=REG.skog.gym||'net1';
  REG.skog.map=['tttttttttttttttt','t111.tt..222..tt','t111.tt..222...t','t....tt.....GGtt','t..KK....tttGG.t','t..KKpppppppppp>','t.......tt...NNt','t.777...tt.wwNNt','t.777......ww..t','tttttttttttttttt']}

 /* pynt på kartet: kirsebærtrær, lykter, liljer, torii og skilt */
 function deco(){const T=32,m=REG.dal.map;let s='';const at=(x,y)=>(m[y]||'')[x];
  for(let y=0;y<10;y++)for(let x=0;x<16;x++){const c=at(x,y),X=x*T,Y=y*T;
   if(c==='t'&&(x+y)%2===0)s+=`<circle cx="${X+10}" cy="${Y+9}" r="5" fill="#ffc6dd"/><circle cx="${X+21}" cy="${Y+8}" r="6" fill="#ffb3d1"/><circle cx="${X+16}" cy="${Y+15}" r="5" fill="#ffd9e8"/><circle cx="${X+14}" cy="${Y+6}" r="1.6" fill="#fff"/><circle cx="${X+22}" cy="${Y+13}" r="1.4" fill="#fff"/>`;
   if(c==='w'){s+=`<ellipse cx="${X+11}" cy="${Y+20}" rx="6" ry="3.5" fill="#5fae4a" stroke="#2f6b25" stroke-width="1"/><circle cx="${X+21}" cy="${Y+11}" r="2.6" fill="#ffd1e3"/><circle cx="${X+21}" cy="${Y+11}" r="1" fill="#ffd23f"/>`}
   if(c===','&&(x*3+y)%4===0)s+=`<g transform="translate(${X+20},${Y+8})"><rect x="-4" y="14" width="8" height="3" fill="#8f8a7a"/><rect x="-1.5" y="6" width="3" height="8" fill="#a8a291"/><rect x="-6" y="3" width="12" height="3" fill="#8f8a7a"/><rect x="-4" y="-2" width="8" height="5" fill="#ffe7a3" stroke="#6b6555" stroke-width="1"/><path d="M-7 -2L0 -7L7 -2Z" fill="#6b6555"/></g>`}
  /* petals */
  for(let i=0;i<26;i++){const x=(i*97)%500+6,y=(i*61)%300+10;s+=`<ellipse class="petal" style="animation-delay:${(i%9)*.7}s" cx="${x}" cy="${y}" rx="2.2" ry="1.3" fill="#ffc0d9" transform="rotate(${i*37} ${x} ${y})"/>`}
  /* torii ved inngangen */
  s+=`<g transform="translate(40,118)"><rect x="4" y="10" width="5" height="46" fill="#d8361b" stroke="#1d1b33" stroke-width="1.5"/><rect x="47" y="10" width="5" height="46" fill="#d8361b" stroke="#1d1b33" stroke-width="1.5"/><path d="M-6 2Q28 -6 62 2L60 8L-4 8Z" fill="#1d1b33"/><rect x="0" y="14" width="56" height="4" fill="#d8361b" stroke="#1d1b33" stroke-width="1"/><rect x="24" y="8" width="8" height="8" fill="#1d1b33"/></g>`;
  /* bro over dammene */
  s+=`<g transform="translate(96,211)"><path d="M0 18Q16 4 32 18" fill="none" stroke="#b5651d" stroke-width="5"/><path d="M0 18Q16 4 32 18" fill="none" stroke="#1d1b33" stroke-width="1" transform="translate(0,-3)"/></g>`;
  /* matcha-skilt ved huset */
  s+=`<g transform="translate(310,38)"><rect x="0" y="0" width="54" height="22" rx="4" fill="#4c7a2b" stroke="#1d1b33" stroke-width="2"/><text x="27" y="15" text-anchor="middle" style="font:7px 'Press Start 2P',monospace;fill:#f3ffe4">MATCHA</text><rect x="25" y="22" width="4" height="10" fill="#7a4e2a"/></g>`;
  return`<g id="mgDeco" pointer-events="none">${s}</g>`}
 function decorate(){const P_=P.S||{};if((P_.reg||'start')!=='dal')return;const svg=document.querySelector('#v-kart svg.mp');if(!svg||svg.querySelector('#mgDeco'))return;
  const oth=svg.querySelector('#others');const tmp=document.createElementNS('http://www.w3.org/2000/svg','g');tmp.innerHTML=deco();const g=tmp.firstChild;oth?svg.insertBefore(g,oth):svg.appendChild(g);
  svg.querySelectorAll('g.bld[data-b="M"] text.m-lb').forEach(t=>t.textContent='Matcha · Mesterliga')}
 {const o=R.kart;R.kart=()=>{o&&o();try{decorate()}catch(e){console.error(e)}}}
 new MutationObserver(()=>{if(P.cur==='kart')try{decorate()}catch(e){}}).observe(document.getElementById('v-kart')||document.body,{childList:true,subtree:false});

 /* ---- tehuset inne i Mesterligaen ---- */
 const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 const GAP=4000,BATCH=3,REST=30*60000;
 const LSK='pm-matcha-lock';const lsGet=()=>{try{return JSON.parse(localStorage.getItem(LSK)||'{}')||{}}catch(e){return{}}};const lsPut=m=>{try{localStorage.setItem(LSK,JSON.stringify({b:m.b,rest:m.rest||0,sorry:m.sorry||0,next:m.next||0}))}catch(e){}};
 const MS=()=>{const s=P.S;s.matcha=s.matcha&&typeof s.matcha==='object'?s.matcha:{n:0,d:'',t:0};if(typeof s.matcha.b!=='number')s.matcha.b=0;{const L=lsGet(),m=s.matcha;if(+L.rest>Date.now()&&+L.rest>(+m.rest||0)){m.rest=+L.rest;m.b=Math.max(m.b,+L.b||0)}else if(!m.rest&&!(+L.rest>0)&&(+L.b||0)>m.b)m.b=+L.b;if(L.sorry&&!m.sorry)m.sorry=1}if(typeof s.matcha.c!=='number')s.matcha.c=s.matcha.n*5;if(s.matcha.b>BATCH)s.matcha.b=BATCH;if(s.matcha.d!==today()){s.matcha.d=today();s.matcha.t=0}return s.matcha};
 const LINES=['Mmm, perfekt skummet. Sem nikker fornøyd.','Grønn energi! Nå husker du EVA-formlene bedre.','Ceremonial grade. Sem skjenker en til.','Rolig sinn, skarpt hode. Klar for Mesterligaen.','Det smaker gress, ro og eksamensform.','Sem: «En kopp til? Det er gratis for mestere.»'];
 const scene=()=>`<svg class="mgscene" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sems Matcha Garden: tehus med kirsebærtrær, lykter og en matchaskål">
  <defs><linearGradient id="mgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3ec"/><stop offset="1" stop-color="#fff7e6"/></linearGradient><linearGradient id="mgTea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6e07a"/><stop offset="1" stop-color="#6ea83a"/></linearGradient></defs>
  <rect width="640" height="220" fill="url(#mgSky)"/>
  <circle cx="520" cy="56" r="28" fill="#fff0c2"/>
  <path d="M0 150L90 92L160 130L250 70L350 140L430 96L520 136L640 88V220H0Z" fill="#cfe8c0"/><path d="M0 170L120 128L220 160L330 120L450 166L560 132L640 150V220H0Z" fill="#a9d98c"/>
  <rect y="182" width="640" height="38" fill="#8cc46c"/>
  <g transform="translate(70,40)"><rect x="34" y="40" width="10" height="110" fill="#7a4e2a"/><path d="M39 70Q10 50 0 60M39 60Q70 40 86 52" stroke="#7a4e2a" stroke-width="5" fill="none"/>${[[0,30,26],[30,14,30],[64,28,26],[16,52,20],[56,58,20],[40,36,22]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffb7d2"/><circle cx="${x-6}" cy="${y-7}" r="${r/3}" fill="#ffd9e8"/>`).join('')}</g>
  <g transform="translate(250,60)"><path d="M-30 30Q70 0 170 30L160 42L-20 42Z" fill="#2c3a1f"/><rect x="-6" y="42" width="152" height="10" fill="#c9a26a"/><rect x="0" y="52" width="140" height="70" fill="#f4ead2" stroke="#2c3a1f" stroke-width="3"/>${[0,1,2,3].map(i=>`<rect x="${10+i*33}" y="60" width="24" height="44" fill="#fffaf0" stroke="#c9a26a" stroke-width="2"/><line x1="${22+i*33}" y1="60" x2="${22+i*33}" y2="104" stroke="#c9a26a" stroke-width="1.5"/>`).join('')}<rect x="52" y="-4" width="36" height="16" rx="3" fill="#4c7a2b"/><text x="70" y="7" text-anchor="middle" style="font:7px 'Press Start 2P',monospace;fill:#f3ffe4">茶 SEM</text></g>
  ${[[214,120],[430,120]].map(([x,y])=>`<g transform="translate(${x},${y})"><rect x="-10" y="52" width="20" height="8" fill="#8f8a7a"/><rect x="-3" y="30" width="6" height="22" fill="#a8a291"/><rect x="-13" y="24" width="26" height="6" fill="#8f8a7a"/><rect x="-9" y="10" width="18" height="14" fill="#ffe7a3" stroke="#6b6555" stroke-width="2"/><path d="M-15 10L0 0L15 10Z" fill="#6b6555"/><circle cx="0" cy="17" r="12" fill="#fff3b0" opacity=".35"/></g>`).join('')}
  <g transform="translate(520,150)"><ellipse cx="0" cy="36" rx="70" ry="12" fill="#6b4a2a"/><rect x="-62" y="22" width="124" height="14" rx="4" fill="#8a5a2b"/><path d="M-26 0Q0 34 26 0Z" fill="#3f6b2a" stroke="#1d1b33" stroke-width="2"/><ellipse cx="0" cy="0" rx="26" ry="6" fill="url(#mgTea)" stroke="#1d1b33" stroke-width="2"/><ellipse cx="-4" cy="-1" rx="10" ry="2" fill="#e6f7c8" opacity=".8"/>
   <g class="mgsteam"><path d="M-8 -10q-6 -10 0 -20t0 -20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><path d="M8 -12q-6 -10 0 -20t0 -20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/></g>
   <g transform="translate(40,8)"><path d="M0 14L4 -16L8 14Z" fill="#c9a26a" stroke="#1d1b33" stroke-width="1.5"/>${[0,1,2,3,4].map(i=>`<line x1="${1+i*1.5}" y1="14" x2="${1+i*1.5}" y2="22" stroke="#c9a26a" stroke-width="1"/>`).join('')}</g></g>
  ${[...Array(18)].map((_,i)=>`<ellipse class="petal" style="animation-delay:${(i%7)*.8}s" cx="${(i*71)%620+10}" cy="${(i*37)%160+10}" rx="3" ry="1.8" fill="#ffc0d9"/>`).join('')}
 </svg>`;
 function box(){const m=MS();return`<div class="box gbw mgbox" id="mgBox">${scene()}<div class="mgbody"><div><span class="chip">${esc(NAME)}</span><h3 style="margin:10px 0 6px">Velkommen inn i tehuset</h3><p style="margin:0">Sems Mesterliga holder til her inne i hagen. Sett deg ned og drikk matcha før kampen. Sem skjenker <b>${BATCH} kopper</b>, og hver kopp gir <b>${COIN} mynter</b>. Så må du hvile i 30 minutter før du får mer.</p><p class="mgline" id="mgLine" aria-live="polite"></p></div>
  <div class="mgside"><button class="btn em mgdrink" id="mgBtn" data-act="matchaDrink">🍵 Drikk matcha · +${COIN} mynter</button><button class="btn mgmore" id="mgMore" data-act="matchaMore" hidden>🍵 Drikk en kopp til</button><div class="mgcups" id="mgCups" aria-label="Kopper før pause"></div><p class="muted" style="margin:0;font-size:13px">Etter ${BATCH} kopper må du hvile i 30 minutter.</p><div class="mgstats"><div><b id="mgT">${m.t}</b><small>kopper i dag</small></div><div><b id="mgN">${m.n}</b><small>kopper totalt</small></div><div><b id="mgC">${m.c}</b><small>mynter fra matcha</small></div></div></div></div></div>`}
 R.sem&&(()=>{const o=R.sem;R.sem=()=>{o();try{const v=document.getElementById('v-sem');if(!v||v.querySelector('.semarena')||v.querySelector('#mgBox'))return;v.insertAdjacentHTML('afterbegin',`<h2 class="mgh">${esc(NAME)} · Sems Mesterliga</h2>`+box());tick()}catch(e){console.error(e)}}})();
 let li=0;
 function tick(){const b=document.getElementById('mgBtn');if(!b)return;const m=MS(),now=Date.now(),cups=document.getElementById('mgCups');
  if(m.rest&&now>=m.rest){m.rest=0;m.b=0;lsPut(m);F.saveS()}
  if(cups)cups.innerHTML=[...Array(BATCH)].map((_,i)=>`<i class="${i<m.b?'on':''}"></i>`).join('')+`<small>${m.rest?'Pause':m.b+' av '+BATCH+' før pause'}</small>`;
  if(m.sorry&&!m.rest){b.disabled=true;b.classList.add('rest');b.textContent='😠 Sem husker deg · be om unnskyldning først'}
  else if(m.rest){const l=Math.ceil((m.rest-now)/1000);b.disabled=true;b.classList.add('rest');b.textContent=`🍃 Pause · ${Math.floor(l/60)}:${String(l%60).padStart(2,'0')} igjen`}
  else if(m.next&&now<m.next){b.disabled=true;b.textContent=`🍵 Skjenker … ${Math.ceil((m.next-now)/1000)} s`}
  else{b.disabled=false;b.classList.remove('rest');b.textContent=`🍵 Drikk matcha · +${COIN} mynter`}if(m.rest||m.sorry)b.classList.add('rest');else b.classList.remove('rest');const mo=document.getElementById('mgMore');if(mo)mo.hidden=!m.rest}
 function kickOut(){const s=P.S,m=MS();if(document.getElementById('mgKick'))return;const had=s.coins||0,fine=Math.min(500,had);s.coins=had-fine;(Array.isArray(s.mons)?s.mons:[]).forEach(x=>{x.hp=0});m.sorry=1;lsPut(m);s.reg='start';s.pos={x:12,y:5};F.saveS();try{F.hdr()}catch(e){}
  const d=document.createElement('div');d.className='dlg on';d.id='mgKick';d.innerHTML=`<div class="box gbw mgkick" role="alertdialog" aria-labelledby="mgKT"><p class="admtag">Sems Matcha Garden</p><h3 id="mgKT">Sem setter tekoppen hardt ned.</h3><p>«Jeg skjenket deg tre kopper med glede, og ba deg bare om å hvile en stund. Du har tråkket på gjestfriheten min. Nå må du forlate hagen min.»</p><div class="box pink" style="margin:10px 0"><b>${fine?`Sem tar ${fine} mynter`:'Du har ingen mynter Sem kan ta'}</b> for uhøfligheten, og monstrene dine besvimer av skrekk. Ingen er borte, men de må til Sykehuset før de kan kjempe igjen.</div><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-act="mgKickOk">Gå ut</button><button class="btn em" data-act="mgKickHosp">Til Sykehuset</button></div></div>`;document.body.appendChild(d);d.querySelector('[data-act="mgKickHosp"]').focus()}
 let sneaking=false;
 P.ACT.matchaMore=b=>{const m=MS();if(!(m.rest&&Date.now()<m.rest)||sneaking)return;sneaking=true;if(b)b.disabled=true;
  const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};set('mgLine','Sem skjenker en kopp til og ser stille på deg mens du drikker …');
  const cups=document.getElementById('mgCups');if(cups)cups.insertAdjacentHTML('afterbegin','<i class="on"></i>');
  const box=document.getElementById('mgBox');if(box){box.classList.remove('sip');void box.offsetWidth;box.classList.add('sip')}
  setTimeout(()=>{sneaking=false;if(b)b.disabled=false;kickOut()},1800)};
 P.ACT.mgKickOk=()=>{const d=document.getElementById('mgKick');if(d)d.remove();F.go('kart');window.scrollTo(0,0)};
 P.ACT.mgKickHosp=()=>{const d=document.getElementById('mgKick');if(d)d.remove();F.go('sykehus');window.scrollTo(0,0)};
 setInterval(()=>{if(P.cur==='sem')tick()},500);
 P.ACT.matchaDrink=b=>{const s=P.S;if(!s)return;if(P.db&&!P.ready){F.toast('Vent litt, henter fremgangen din …');return}const m=MS(),now=Date.now();if(m.rest&&now<m.rest){kickOut();return}if(m.sorry){F.toast('Sem: «Jeg husker deg. Be om unnskyldning først.»');tick();return}if(m.next&&now<m.next){tick();return}m.n++;m.t++;m.b++;m.c+=COIN;m.next=now+GAP;if(m.b>=BATCH){m.rest=now+REST;m.next=0;setTimeout(()=>F.toast(`Du har drukket ${BATCH} kopper. Sem sier: «Nå holder det. Kom tilbake om 30 minutter.»`),400)}s.coins=(s.coins||0)+COIN;lsPut(m);F.saveS();try{F.hdr()}catch(e){}
  const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v};set('mgT',m.t);set('mgN',m.n);set('mgC',m.c);set('mgLine',LINES[li++%LINES.length]);
  const c=document.getElementById('coins');if(c)c.textContent=s.coins+' mynter';
  const box=document.getElementById('mgBox');if(box){box.classList.remove('sip');void box.offsetWidth;box.classList.add('sip')}tick();
  const f=document.createElement('span');f.className='mgplus';f.textContent='+'+COIN;const r=b.getBoundingClientRect();f.style.left=(r.left+r.width/2)+'px';f.style.top=(r.top+window.scrollY-6)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),900)};
})();

/* ===== Be Sem om unnskyldning: matchaboks, 5 spørsmål, sjeldent matchamonster eller tapt monster ===== */
(function(){
 const P=window.PMB;const G=window.PM&&window.PM._;if(!P||!G||!G.SP)return;const F=P.fn,R=P.R,SP=G.SP;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const K='mt',PRICE=100,NQ=30,LV=100,ASK=20,PHI=26;
 if(!SP[K])SP[K]={n:['Sems matcha drage','Sems matcha drage','Sems matcha drage'],ty:'Te-drage',tc:'#3f7a2a',mv:'Teseremoni-storm',c:['#7cc35a','#2f6b25','#e3f7cf'],lr:'Det sterkeste monsteret i spillet. Det finnes ikke i gresset og kan ikke kjøpes. Bare den som ber Sem om unnskyldning og svarer riktig på alle 30 spørsmålene hans, får det.'};
 const MS=()=>{const s=P.S||{};s.matcha=s.matcha&&typeof s.matcha==='object'?s.matcha:{n:0,d:'',t:0,b:0};return s.matcha};
 const mons=()=>{const s=P.S;if(!Array.isArray(s.mons))s.mons=[];return s.mons};
 const nm=m=>{const sp=SP[m.k]||{};return(sp.n&&sp.n[Math.max(0,Math.min(2,m.ev|0))])||'monsteret'};
 const spr=(k,ev,px)=>{if(k===K&&window.PMDRAGON)return window.PMDRAGON(1.15*px*(18+Math.max(0,Math.min(2,ev|0))*4)/26);try{return G.sprite(k,ev,px)}catch(e){return''}};
 function pickQs(){const s=P.S,tp=s.tp||{},sq=s.q||{},TOP=P.TOP;
  const weak=Object.keys(TOP).map(k=>{const o=tp[k]||{n:0,ok:0};return{k,a:o.n>=3?o.ok/o.n:.5}}).sort((a,b)=>a.a-b.a).slice(0,3).map(x=>x.k);
  const pool=P.MCQ.filter(q=>weak.includes(q.t)&&Array.isArray(q.o)&&q.o.length>=2);const miss=pool.filter(q=>sq[q.id]&&sq[q.id].l===0).sort(()=>Math.random()-.5);
  const out=miss.slice(0,3);pool.slice().sort(()=>Math.random()-.5).forEach(q=>{if(out.length<NQ&&!out.includes(q))out.push(q)});return out.map(q=>q.id)}
 function modal(html){let d=document.getElementById('apoDlg');if(!d){d=document.createElement('div');d.className='dlg on';d.id='apoDlg';document.body.appendChild(d)}d.innerHTML=`<div class="box gbw apobox" role="dialog" aria-modal="true">${html}</div>`;const f=d.querySelector('.btn.em,.opt');f&&f.focus()}
 const close=()=>{const d=document.getElementById('apoDlg');if(d)d.remove()};
 const stealable=()=>mons().filter(m=>m&&!m.s&&m.from!=='start');
 function warn(){const s=P.S,c=s.coins||0,st=stealable().length;
  modal(`<p class="admtag">Be Sem om unnskyldning</p><h3>Er du sikker?</h3><p>Du bøyer deg for Sem og gir ham en boks med fin matcha. Den koster <b>${PRICE} mynter</b>, og dem får du ikke tilbake.</p>
  <p>Sem stiller deg <b>${NQ} spørsmål</b> fra temaene du er svakest på.</p>
  <div class="apoodds"><div class="okbox"><b>Alle ${NQ} riktige</b><span>Sem tilgir deg og gir deg <b>${esc(SP[K].n[2])}</b>, den sterkeste dragen i spillet, på nivå ${LV}.</span><span class="spr">${spr(K,2,4)}</span></div>
  <div class="nobox"><b>Bare ett feil svar</b><span>Sem stjeler <b>et tilfeldig monster</b> fra hele samlingen din, både laget og lageret, også legendariske og sjeldne monstre. Bare startmonsteret ditt er trygt.${st?` Du har ${st} monster${st===1?'':'e'} han kan ta.`:' Akkurat nå har du ingen andre monstre han kan ta.'}</span></div></div>
  <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-act="apoCancel">Avbryt</button><button class="btn em" data-act="apoPay"${c<PRICE?' disabled':''}>${c<PRICE?`Du trenger ${PRICE} mynter`:`Betal ${PRICE} mynter og be om unnskyldning`}</button></div>`)}
 function ask(){const A=MS().apo;if(!A)return;if(A.i===ASK&&!A.asked){interrogate();return}if(A.i===PHI&&!A.philo){philo();return}const q=F.byId(A.qs[A.i]);if(!q){A.i++;if(A.i>=A.qs.length)win();else ask();return}if(!A.ord||A.ord.length!==q.o.length)A.ord=[...q.o.keys()].sort(()=>Math.random()-.5);
  modal(`<p class="admtag">Sems prøve · spørsmål ${A.i+1} av ${A.qs.length}</p><div class="apodots">${A.qs.map((_,i)=>`<i class="${i<A.i?'on':''}"></i>`).join('')}</div><span class="chip">${esc(P.TOP[q.t]?P.TOP[q.t].n:'')}</span><p class="qq" style="font-weight:700">${esc(q.q)}</p><div class="opts">${A.ord.map((oi,i)=>`<button class="opt" data-act="apoPick" data-o="${oi}"><kbd>${i+1}</kbd><span>${esc(q.o[oi])}</span></button>`).join('')}</div><p class="muted" style="margin:10px 0 0">Sem ser på deg uten å blunke. Alle ${NQ} må være riktige. Ett feil svar, og han tar et monster.</p>`)}
 function interrogate(){const A=MS().apo;modal(`<p class="admtag">Sems prøve · ${A.i} av ${A.qs.length}</p><h3>Sem setter ned tekoppen.</h3><div class="apowin"><span class="spr">${spr(K,2,4)}</span></div><p>«${A.i} riktige på rad. Det er … imponerende. Kanskje litt for imponerende.»</p><div class="box pink" style="margin:10px 0"><b>«Se meg i øynene. Jukser du?»</b></div><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-act="apoCheatYes">Ja, jeg jukser</button><button class="btn em" data-act="apoCheatNo">Nei, jeg kan dette</button></div>`)}
 /* spørsmål 27: Sem blir filosofisk, og drikker en kopp matcha */
 function philo(){const A=MS().apo;modal(`<p class="admtag">Sems prøve · spørsmål ${A.i+1} av ${A.qs.length}</p><h3>«Wow. Veldig imponerende.»</h3><div class="apowin"><span class="spr">${spr(K,2,4)}</span></div><p>Sem lener seg frem og ser deg rett inn i øynene.</p><div class="box pink" style="margin:10px 0"><b>«Har du lest fordi du vil ha dragen? Eller er dragen din fordi du er den som har lest?»</b></div><div class="apochoice"><button class="btn" data-act="apoPhi" data-v="1">«Jeg leser fordi jeg vil ha dragen.»</button><button class="btn" data-act="apoPhi" data-v="2">«Dragen er min fordi jeg er den som leser.»</button></div>`)}
 function semSip(v){let ang='';try{ang=G.angel?G.angel(4):''}catch(e){}
  modal(`<p class="admtag">Sems prøve</p><div class="semsip" aria-hidden="true"><div class="ssfig">${ang}</div><svg class="sscup" viewBox="0 0 40 30" width="80" height="60"><path d="M4 8h32l-4 18H8z" fill="#3f6b2a" stroke="#1d1b33" stroke-width="2"/><ellipse cx="20" cy="8" rx="16" ry="3.5" fill="#9fe07a" stroke="#1d1b33" stroke-width="2"/><ellipse cx="16" cy="7.6" rx="6" ry="1.2" fill="#e6f7c8"/></svg><svg class="sssteam" viewBox="0 0 40 40" width="70" height="70"><path d="M14 36q-6-8 0-16t0-16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M26 36q-6-8 0-16t0-16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg><div class="ssahh">Ahh …</div></div><p class="sstext">Sem tar en lang slurk matcha og smiler for seg selv.</p><p class="sstext2"><b>«${v==='1'?'Ærlig. Det liker jeg. Fortsett.':'Et svar verdig en mester. Fortsett.'}»</b></p><div class="row" style="justify-content:flex-end"><button class="btn em" data-act="apoGoOn" id="ssGo" disabled>Fortsett</button></div>`);
  setTimeout(()=>{const b=document.getElementById('ssGo');if(b){b.disabled=false;b.focus()}},2600)}
 P.ACT.apoPhi=b=>{const A=MS().apo;if(!A)return;A.philo=b.dataset.v||'1';F.saveS();semSip(A.philo)};
 const isLeg=m=>{const sp=SP[m.k]||{};return m.k===K||!!sp.leg};
 function confess(){const s=P.S,m=MS();m.apo=null;const pool=stealable();const legs=pool.filter(isLeg),src=legs.length?legs:pool;const best=src.slice().sort((a,b)=>(b.lv|0)-(a.lv|0)||(b.ev|0)-(a.ev|0))[0];
  if(best){if(best.k===K&&Array.isArray(s.mtVault))s.mtVault=s.mtVault.filter(id=>id!==best.id);s.mons=mons().filter(x=>x.id!==best.id);if(Array.isArray(s.party))s.party=s.party.filter(id=>id!==best.id);if(s.partner===best.id)s.partner=(s.mons.find(x=>x.s)||s.mons[0]||{}).id;if(s.stake===best.id)s.stake=null}F.saveS();
  modal(`<p class="admtag">Sems Matcha Garden</p><h3>Sem reiser seg sakte.</h3><p>«Takk for ærligheten. Den koster deg likevel.»</p>${best?`<div class="apowin"><span class="spr">${spr(best.k,best.ev,5)}</span></div><div class="box pink" style="margin:10px 0">Sem tar ${legs.length?'ditt beste legendariske monster':'ditt beste monster'}, <b>${esc(nm(best))}</b> (nivå ${best.lv|0}), og forsvinner inn i tehuset med det.</div>`:`<div class="box pink" style="margin:10px 0">Du har ingenting Sem vil ha. Han tar bare matchaboksen og peker mot døren.</div>`}<p class="muted">Prøven er over. Sem er fortsatt sur på deg.</p><div class="row" style="justify-content:flex-end"><button class="btn em" data-act="apoCancel">Gå ut</button></div>`);rerender()}
 function win(){const s=P.S,m=MS();m.apo=null;m.sorry=0;setTimeout(()=>{try{const d=(s.mons||[]).filter(x=>x.k===K).map(x=>x.id);s.mtVault=d;F.saveS()}catch(e){}},50);try{const L=JSON.parse(localStorage.getItem('pm-matcha-lock')||'{}')||{};L.sorry=0;localStorage.setItem('pm-matcha-lock',JSON.stringify(L))}catch(e){}const mon={id:'mt'+Date.now().toString(36),k:K,lv:LV,xp:0,ev:2,from:'matcha',s:0};mons().push(mon);if(Array.isArray(s.party)&&s.party.length<6)s.party.push(mon.id);s.dex=s.dex||{};s.dex[K]=s.dex[K]||{s:0,c:0};s.dex[K].s++;s.dex[K].c++;F.saveS();try{F.burst()}catch(e){}
  modal(`<p class="admtag">Sems Matcha Garden</p><h3>Sem tar imot boksen.</h3><div class="apowin"><span class="spr bob">${spr(K,2,7)}</span></div><p>Han lukter på matchaen, nikker sakte og skyver en liten tekopp over bordet. Ut av dampen klatrer <b>${esc(SP[K].n[2])}</b> (nivå ${LV}). Den er din nå.</p><div class="box pink" style="margin:10px 0"><b>«Jeg tilgir deg. Men ikke la det skje igjen.»</b></div><details class="dghowbox" open><summary>Slik bruker du dragen</summary><ol class="dghow"><li><b>Gå til Kart</b> og trykk <b>🐉 Ri dragen</b> i boksen under kartet.</li><li><b>Fly</b> med piltastene, WASD, pilknappene eller ved å trykke på kartet. Dragen flyr over vann og fjell.</li><li><b>Matchapust:</b> trykk mellomrom, F eller knappen. Den skremmer opp monstre i gresset foran deg, og alle på kartet ser den. Treffer du en annen spiller, mister de 1 mynt.</li><li><b>✈️ Drageflukt:</b> styr dragen inn i porten med riktig svar. 10 mynter per riktig.</li><li><b>I kamp:</b> sett dragen som leder i Monstre-fanen, så kjemper den for deg på nivå 100.</li></ol></details><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-act="apoDex">Se monstrene mine</button><button class="btn em" data-act="apoCancel">Takk, Sem</button></div>`);rerender()}
 function lose(q,pick){const s=P.S,m=MS();m.apo=null;const c=stealable();let taken=null;
  let where='';if(c.length){taken=c[Math.floor(Math.random()*c.length)];if(taken.k===K&&Array.isArray(s.mtVault))s.mtVault=s.mtVault.filter(id=>id!==taken.id);where=Array.isArray(s.party)&&s.party.includes(taken.id)?'fra laget ditt':'fra lageret ditt';s.mons=mons().filter(x=>x.id!==taken.id);if(Array.isArray(s.party))s.party=s.party.filter(id=>id!==taken.id);if(s.partner===taken.id)s.partner=(s.mons.find(x=>x.s)||s.mons[0]||{}).id;if(s.stake===taken.id)s.stake=null}F.saveS();
  modal(`<p class="admtag">Sems Matcha Garden</p><h3>Feil.</h3><p>Riktig svar var: <b>${esc(q.o[q.a])}</b>${pick!=null?`, ikke «${esc(q.o[pick])}»`:''}.</p>${taken?`<div class="apowin"><span class="spr">${spr(taken.k,taken.ev,5)}</span></div><div class="box pink" style="margin:10px 0">Sem setter ned tekoppen. <b>«En unnskyldning uten kunnskap er bare ord.»</b> Han tar <b>${esc(nm(taken))}</b> (nivå ${taken.lv|0}) ${where} og bærer det inn i tehuset.</div>`:`<div class="box pink" style="margin:10px 0">Sem rister på hodet. <b>«En unnskyldning uten kunnskap er bare ord.»</b> Du har ingen monstre han vil ha, så han beholder bare matchaboksen.</div>`}<p class="muted">Du kan prøve igjen med en ny matchaboks.</p><div class="row" style="justify-content:flex-end"><button class="btn em" data-act="apoCancel">Gå ut</button></div>`);rerender()}
 const rerender=()=>{try{if(P.cur==='sem')F.render()}catch(e){}};
 const A_=P.ACT;
 A_.apoStart=()=>warn();A_.apoCancel=()=>close();A_.apoDex=()=>{close();F.go('dex')};
 A_.apoPay=()=>{const s=P.S,m=MS();if((s.coins||0)<PRICE)return;const qs=pickQs();if(!qs.length){F.toast('Fant ingen spørsmål akkurat nå.');return}s.coins-=PRICE;m.apo={qs,i:0,ord:null,at:Date.now()};F.saveS();try{F.hdr()}catch(e){}ask()};
 A_.apoPick=b=>{const m=MS(),A=m.apo;if(!A)return;const q=F.byId(A.qs[A.i]);if(!q)return;const oi=+b.dataset.o;let ok=oi===q.a;if(window.PMCHEAT&&window.PMCHEAT(ok))ok=false;try{F.log('drill',q.t,ok,q.id)}catch(e){}
  if(!ok){lose(q,oi);return}A.i++;A.ord=null;F.saveS();if(A.i>=A.qs.length)win();else if(A.i===ASK&&!A.asked)interrogate();else if(A.i===PHI&&!A.philo)philo();else ask()};
 A_.apoCheatYes=()=>confess();A_.apoCheatNo=()=>{const A=MS().apo;if(!A)return;A.asked=1;F.saveS();modal(`<p class="admtag">Sems prøve</p><h3>Sem myser på deg.</h3><p>«Hm. Greit. Jeg tror deg … foreløpig.»</p><p class="muted">${A.qs.length-A.i} spørsmål igjen.</p><div class="row" style="justify-content:flex-end"><button class="btn em" data-act="apoGoOn">Fortsett</button></div>`)};A_.apoGoOn=()=>ask();
 document.addEventListener('keydown',e=>{const d=document.getElementById('apoDlg');if(!d)return;const n=+e.key;if(n>=1&&n<=4){const b=d.querySelectorAll('[data-act="apoPick"]')[n-1];if(b){e.preventDefault();e.stopPropagation();b.click()}}},true);
 /* i tehuset: vis knappen når Sem er sur, og fortsett en påbegynt prøve */
 {const o=R.sem;R.sem=()=>{o&&o();try{const v=document.getElementById('v-sem'),m=MS();if(!v||v.querySelector('.semarena')||v.querySelector('#apoBox'))return;const box=v.querySelector('#mgBox');if(!box)return;
  if(m.apo){if(!document.getElementById('apoDlg'))setTimeout(ask,50);return}
  if(!m.sorry)return;box.insertAdjacentHTML('beforebegin',`<div class="box gbw apocall" id="apoBox"><div class="row" style="flex-wrap:nowrap;gap:14px;align-items:center"><span class="spr">${spr(K,0,4)}</span><div style="flex:1"><b>Sem er fortsatt sur på deg.</b><p style="margin:4px 0 0">Gi ham en boks matcha og be om unnskyldning. Han husker deg, og skjenker ikke mer matcha før du har gjort det. Klarer du alle ${NQ} spørsmålene hans, får du Sems matcha drage, den sterkeste dragen i spillet.</p></div></div><div class="row" style="margin-top:10px"><button class="btn em" data-act="apoStart">🙇 Be Sem om unnskyldning</button></div></div>`)}catch(e){console.error(e)}}}
})();

/* ===== Sems matcha drage: egen animert pikseldrage som erstatter standardfiguren overalt ===== */
(function(){
 const G=window.PM&&window.PM._;if(!G||!G.sprite)return;
 const BODY=['........................','.............h...h......','.............hh..hh.....','..............hgggh.....','.............gggggggg...','............gggggepgg...','............ggggggggggn.','.............gggggllllg.','..............ggggggdd..','.............sgggggg....','............sdggggll....','...........sdgggglll....','..........sdggggglll....','.........sdgggggllll....','....tt..sdggggggllll....','...tgg.sdgggggggllll....','..tg..dggggggggllll.....','..tg.dggggggggglll......','..tddggggggggggggd......','...ddgggd.gggd.ggd......','.......gg..gg...gg......','......kkk..kkk..kkk.....'];
 const WING=['........................','........................','..W.....................','..WW....................','..WwW...................','..WwwW..................','..WwwwWW................','...WwwwwWW..............','...WwwwwwwWW............','....WwwwwwwwWW..........','.....WWwwwwwwwW.........','.......WWWwwwwW.........','..........WWWW..........'];
 const C={g:'#5fb84a',d:'#2c6b2a',l:'#dff7c8',h:'#f3e6b5',e:'#ffe14d',p:'#1d1b33',n:'#2c6b2a',s:'#b9f07a',t:'#2c6b2a',k:'#f3e6b5',W:'#2c6b2a',w:'#9fe07a'};
 const grid=(rows,cls)=>{const H=rows.length,W=rows[0].length,at=(x,y)=>y>=0&&y<H&&x>=0&&x<W&&rows[y][x]!=='.'?rows[y][x]:'';let s='';
  for(let y=-1;y<=H;y++)for(let x=-1;x<=W;x++){const c=at(x,y);if(c)s+=`<rect x="${x+1}" y="${y+1}" width="1.02" height="1.02" fill="${C[c]}"${c==='e'?' class="mteye"':''}/>`;else if(at(x+1,y)||at(x-1,y)||at(x,y+1)||at(x,y-1))s+=`<rect x="${x+1}" y="${y+1}" width="1.02" height="1.02" fill="#1d1b33"/>`}
  return`<g class="${cls}">${s}</g>`};
 const INNER=`<ellipse class="mtaura" cx="13" cy="23" rx="10" ry="1.6" fill="#7fe05a"/>${grid(WING,'mtwing')}<g class="mtbody">${grid(BODY,'')}</g><g class="mtpuff"><circle cx="24.6" cy="6.6" r="1.1" fill="#e8ffd8"/><circle cx="25.4" cy="5" r=".8" fill="#e8ffd8"/><rect x="23.5" y="3.4" width="1" height="1" fill="#9fe07a"/></g><g class="mtleaf"><rect x="3" y="2" width="1" height="1" fill="#9fe07a"/><rect x="20" y="1" width="1" height="1" fill="#b9f07a"/><rect x="8" y="0.5" width="1" height="1" fill="#e8ffd8"/></g>`;
 const dragon=(px,attrs)=>`<svg class="mtdr" viewBox="0 0 26 24" width="${(26*px/1).toFixed(1)}" height="${(24*px/1).toFixed(1)}" shape-rendering="crispEdges"${attrs||''} role="img" aria-label="Sems matcha drage">${INNER}</svg>`;
 window.PMDRAGON=u=>dragon(u);window.PMDRAGON_GRID={BODY,WING,C};window.PMDRAGON_INNER=INNER;
 /* kjenn igjen standardfiguren for 'mt' og bytt den ut */
 const SIG=new Map();
 try{[0,1,2].forEach(ev=>{const t=document.createElement('div');t.innerHTML=G.sprite('mt',ev,1);const s=t.firstElementChild;if(s)SIG.set(s.childElementCount+'|'+s.getAttribute('viewBox'),s.innerHTML)})}catch(e){}
 function swap(root){(root.querySelectorAll?root:document).querySelectorAll('svg[shape-rendering="crispEdges"]:not(.mtdr)').forEach(sv=>{const k=sv.childElementCount+'|'+sv.getAttribute('viewBox');const sig=SIG.get(k);if(!sig||sv.innerHTML!==sig)return;
   const w=parseFloat(sv.getAttribute('width'))||40,h=parseFloat(sv.getAttribute('height'))||40,st=sv.getAttribute('style');const t=document.createElement('div');t.innerHTML=dragon(1,'');const n=t.firstElementChild;const sc=Math.max(w,h)*1.15;n.setAttribute('width',(sc).toFixed(1));n.setAttribute('height',(sc*24/26).toFixed(1));if(st)n.setAttribute('style',st);
   if(sv.parentNode&&sv.ownerSVGElement){n.setAttribute('x',sv.getAttribute('x')||0);n.setAttribute('y',sv.getAttribute('y')||0)}sv.replaceWith(n);
   const card=n.closest('.dexc');if(card)card.querySelectorAll('.muted').forEach(m=>{if(/Finnes i butikken/.test(m.textContent))m.textContent='Bare fra Sem, ved å be om unnskyldning'})})}
 let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;try{swap(document)}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();

/* ===== Ri Sems matcha drage: fly over vann og fjell, matchapust og minispillet Drageflukt ===== */
(function(){
 const P=window.PMB;const G=window.PM&&window.PM._;if(!P||!G||!G.REG)return;const F=P.fn,R=P.R,A=P.ACT,REG=G.REG;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const OUT=['start','skog','kyst','fjell','dal'],ZK={1:'k1',2:'k2',3:'k4',4:'k5',5:'k6',6:'k7',7:'k8',8:'k9',9:'k10'},EX={'<':1,'>':1,'^':1,'_':1};
 const S=()=>P.S||{};
 const hasD=()=>(S().mons||[]).some(m=>m&&m.k==='mt');
 const reg=()=>S().reg||'start';
 /* dragen kan brukes overalt ute, men ikke inne i hus (kart som starter med vegg) */
 const indoor=r=>{const R_=REG[r];if(!R_||!Array.isArray(R_.map)||!R_.map[0])return true;const c=R_.map[0][0];return c==='W'||c==='#'};
 const outside=()=>!indoor(reg());
 const riding=()=>!!S().ride&&hasD()&&outside();
 const tile=(x,y)=>((REG[reg()]||REG.start).map[y]||'')[x]||'t';
 /* dragen flyr over gress, vann, fjell, lava og over fjellveggene/stigene på Forståelsesfjellet uten spørsmål */
 const fly=c=>c==='.'||c===','||c==='p'||c==='s'||c==='w'||c==='r'||c==='a'||c==='='||c==='l'||/[1-9]/.test(c);
 let face=1,last=0,busy=false,breathAt=0;
 const pos=()=>{const p=S().pos;return p&&Number.isFinite(+p.x)?{x:+p.x,y:+p.y}:{x:8,y:5}};
 /* rytter: dragen med treneren på ryggen */
 function riderSvg(take){let tr='';const adm=!!document.querySelector('#tabs [data-tab="admin"]');try{tr=G.trainer(1.25,null,adm)}catch(e){}const ov=tile(pos().x,pos().y)==='w'||tile(pos().x,pos().y)==='r';
  return`<g class="rider${ov?' over':''}${take?' takeoff':''}"><g class="rripple"><ellipse cx="22" cy="45" rx="9" ry="2.4"/><ellipse cx="22" cy="45" rx="9" ry="2.4" style="animation-delay:.6s"/></g><ellipse class="rshadow" cx="22" cy="44" rx="15" ry="3.5" fill="rgb(0 0 0/.25)"/><g class="rdust"><circle cx="10" cy="42" r="3"/><circle cx="34" cy="42" r="3"/><circle cx="22" cy="44" r="4"/></g><g class="rbob"><g id="rface" transform="${face<0?'translate(44,0) scale(-1,1)':''}">
   <g class="rspeed"><rect x="-16" y="12" width="12" height="1.6" rx=".8"/><rect x="-22" y="19" width="16" height="1.6" rx=".8"/><rect x="-14" y="26" width="10" height="1.6" rx=".8"/><rect x="-19" y="33" width="13" height="1.6" rx=".8"/></g>
   <g class="rtilt"><g class="raura"><ellipse cx="22" cy="24" rx="20" ry="16"/></g><svg x="0" y="0" width="44" height="40.6" viewBox="0 0 26 24" class="mtdr" shape-rendering="crispEdges">${window.PMDRAGON_INNER||''}</svg><g transform="translate(16,-6)"><g class="rrider">${tr}</g></g></g>
   <g class="rsparkle"><path d="M40 6l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/><path d="M4 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" style="animation-delay:.7s"/><path d="M36 30l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" style="animation-delay:1.3s"/></g></g></g></g>`}
 function place(x,y,dur){const t=document.getElementById('trn');if(!t)return;t.style.transitionDuration=(dur||.18)+'s';t.style.transform=`translate(${x*32-6}px,${y*32-14}px)`}
 function draw(take){const t=document.getElementById('trn');if(!t||!riding())return;const p=pos();t.innerHTML=riderSvg(take);if(take)setTimeout(()=>{const r=t.querySelector('.rider');if(r)r.classList.remove('takeoff')},900);t.classList.add('riding');place(p.x,p.y,0)}
 function trail(px,py,water){const svg=document.querySelector('#v-kart svg.mp');if(!svg)return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','rtrail'+(water?' wet':''));g.setAttribute('pointer-events','none');const cx=px*32+16,cy=py*32+24;let h='';if(water)h+=`<ellipse class="spl" cx="${cx}" cy="${cy+4}" rx="6" ry="2"/><ellipse class="spl" cx="${cx}" cy="${cy+4}" rx="6" ry="2" style="animation-delay:.15s"/>`;for(let i=0;i<6;i++){const ox=cx+(i*13%17)-8,oy=cy-8+(i*7%15)-6;h+=i%2?`<rect x="${ox}" y="${oy}" width="3" height="3" fill="${['#7fe05a','#b9f07a','#2f9a4a'][i%3]}" style="animation-delay:${i*40}ms"/>`:`<circle cx="${ox}" cy="${oy}" r="1.6" fill="#fff9c4" style="animation-delay:${i*40}ms"/>`}g.innerHTML=h;const trn=svg.querySelector('#trn');trn?svg.insertBefore(g,trn):svg.appendChild(g);setTimeout(()=>g.remove(),900)}
 function moveTo(x,y,dur){const s=S();const op=pos();trail(op.x,op.y,tile(op.x,op.y)==='w');s.pos={x,y};place(x,y,dur);{const t=document.getElementById('trn'),r=t&&t.querySelector('.rider');if(r){r.classList.add('moving');clearTimeout(moveTo.m);moveTo.m=setTimeout(()=>r.classList.remove('moving'),(dur||.12)*1000+260)}}const t=document.getElementById('trn');const g=t&&t.querySelector('.rider');if(g)g.classList.toggle('over',tile(x,y)==='w'||tile(x,y)==='r');clearTimeout(moveTo.t);moveTo.t=setTimeout(()=>F.saveS(),700)}
 function setFace(dx){if(!dx)return;face=dx<0?-1:1;const f=document.getElementById('rface');if(f)f.setAttribute('transform',face<0?'translate(44,0) scale(-1,1)':'')}
 function travel(c){const e=(REG[reg()]||{}).ex&&REG[reg()].ex[c];if(!e||!REG[e[0]])return;const s=S();s.reg=e[0];s.pos={x:e[1],y:e[2]};F.saveS();if(indoor(e[0])&&s.ride){F.toast('Dragen venter utenfor. Du går inn til fots.')}F.render()}
 function step(dx,dy){if(busy)return;const now=Date.now();if(now-last<75)return;last=now;const p=pos(),x=p.x+dx,y=p.y+dy,c=tile(x,y);setFace(dx);
  if(isEx(c)){travel(c);return}if(x<0||y<0||x>15||y>9)return;if(fly(c)){moveTo(x,y,.1);return}delegate(()=>MV0&&MV0({dataset:{d:dx+','+dy}}))}
 /* ting dragen ikke kan fly over (hus, dører, folk): la spillet ta seg av det. Gresset håndterer vi selv, så det kommer aldri ville monstre. */
 const GW=c=>c==='.'||c===','||c==='p'||c==='s'||/[1-9]/.test(c);
 const isEx=c=>!!(((REG[reg()]||{}).ex)||{})[c];
 function delegate(fn){const p=pos();if(!GW(tile(p.x,p.y)))return;try{fn()}catch(e){}setTimeout(()=>{if(riding()&&P.cur==='kart'){const q=pos();place(q.x,q.y,.15)}},40)}
 /* matchapust: skremmer opp monstre i gresset foran deg */
 function whoosh(){try{const s=S();if(s.flags&&s.flags.snd===0)return;const ac=whoosh.ac=whoosh.ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,len=1.1,buf=ac.createBuffer(1,ac.sampleRate*len,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,1.6);
  const src=ac.createBufferSource();src.buffer=buf;const f=ac.createBiquadFilter();f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(400,t);f.frequency.exponentialRampToValueAtTime(2400,t+.25);f.frequency.exponentialRampToValueAtTime(300,t+len);const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.08);g.gain.exponentialRampToValueAtTime(.0001,t+len);src.connect(f);f.connect(g);g.connect(ac.destination);src.start(t);
  const o=ac.createOscillator(),og=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(40,t+.6);og.gain.setValueAtTime(.08,t);og.gain.exponentialRampToValueAtTime(.0001,t+.6);o.connect(og);og.connect(ac.destination);o.start(t);o.stop(t+.62)}catch(e){}}
 function flame(x,y,f,mine){const svg=document.querySelector('#v-kart svg.mp');if(!svg)return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','mtbreath'+(mine?' mine':''));g.setAttribute('pointer-events','none');
  const ox=x*32+16+f*20,oy=y*32+4;let h=`<defs><radialGradient id="mbG${Date.now()%1e6}"><stop offset="0" stop-color="#fff9c4"/><stop offset=".45" stop-color="#b9f07a"/><stop offset="1" stop-color="#2f9a4a" stop-opacity="0"/></radialGradient></defs>`;const gid=h.match(/id="([^"]+)"/)[1];
  h+=`<ellipse class="mbglow" cx="${ox+f*48}" cy="${oy}" rx="58" ry="26" fill="url(#${gid})"/>`;
  for(let i=0;i<34;i++){const t=i/34,d=10+t*92,spread=(t*30+4)*((i*37%11)/5.5-1),cx=ox+f*d,cy=oy+spread,r=3+t*7*(.6+(i%4)/6);h+=`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${['#fff9c4','#e8ffd8','#b9f07a','#7fe05a','#ffe14d'][i%5]}" style="animation-delay:${Math.round(t*260)}ms"/>`}
  for(let i=0;i<10;i++){const d=30+i*9,cx=ox+f*d,cy=oy+((i*53)%40-20);h+=`<rect class="mbleaf" x="${cx}" y="${cy}" width="3" height="3" fill="#2f9a4a" style="animation-delay:${120+i*40}ms"/>`}
  g.innerHTML=h;svg.appendChild(g);setTimeout(()=>g.remove(),1300);const mw=document.querySelector('#v-kart .mapwrap');if(mw){mw.classList.remove('shake');void mw.offsetWidth;mw.classList.add('shake')}}
 function dmgPop(px,py,txt){const svg=document.querySelector('#v-kart svg.mp');if(!svg)return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','mbdmg');g.setAttribute('pointer-events','none');g.innerHTML=`<text x="${px*32+16}" y="${py*32-2}" text-anchor="middle">${txt}</text>`;svg.appendChild(g);setTimeout(()=>g.remove(),1200)}
 async function breath(){const now=Date.now();if(now-breathAt<1500)return;breathAt=now;const p=pos();flame(p.x,p.y,face,1);whoosh();const db=P.db,uid=P.uid,s=S();
  if(db&&uid){try{db.doc('fx/'+uid).set({reg:reg(),x:p.x,y:p.y,face,at:now,name:String(s.name||'Trener').slice(0,16)})}catch(e){}
   try{const ps=await db.collection('profiles').get();const hits=[];ps.docs.forEach(d=>{if(d.id===uid)return;const o=d.data()||{};if(Date.now()-(+o.last||0)>60000||(o.reg||'start')!==reg())return;const dx=((+o.px)-p.x)*face,dy=Math.abs((+o.py)-p.y);if(dx>=1&&dx<=3&&dy<=(dx>=2?1:0))hits.push({id:d.id,name:String(o.name||'Trener').slice(0,16),x:+o.px,y:+o.py})});
    for(const h of hits){dmgPop(h.x,h.y,'−1 🪙');try{await db.collection('burn/'+h.id+'/h').add({from:uid,name:String(s.name||'Trener').slice(0,16),at:Date.now()})}catch(e){}}
    if(hits.length)hitAlert('hit','🎯 TREFF!',`Matchapusten din traff ${hits.map(h=>h.name).join(', ')}.`,`${hits.length===1?'De':'Hver av dem'} mistet 1 mynt.`)}catch(e){}}
  let hit=null;for(let i=1;i<=3;i++){const c=tile(p.x+face*i,p.y);if(ZK[c]){hit=ZK[c];break}if(!fly(c))break}
  if(hit){busy=true;setTimeout(()=>F.toast('Matchapusten blåste et vilt monster ut av gresset!'),350);setTimeout(()=>{busy=false;A.goFv&&A.goFv({dataset:{t:hit}});window.scrollTo(0,0)},1100)}}
 /* tydelig varsel øverst på skjermen når noen blir truffet */
 function hitAlert(kind,title,line,sub){let w=document.getElementById('hitAlert');if(w)w.remove();w=document.createElement('div');w.id='hitAlert';w.className='hitalert '+kind;w.setAttribute('role','alert');
  w.innerHTML=`<div class="ha-in"><span class="ha-ico">${kind==='ouch'?'🔥':'🎯'}</span><div><b>${title}</b><span>${line.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</span><small>${sub}</small></div><button class="ha-x" aria-label="Lukk">✕</button></div>`;document.body.appendChild(w);
  w.querySelector('.ha-x').onclick=()=>w.remove();setTimeout(()=>{w.classList.add('out');setTimeout(()=>w.remove(),400)},4200);
  try{if(navigator.vibrate&&kind==='ouch')navigator.vibrate([120,60,120])}catch(e){}if(kind==='ouch')try{whoosh()}catch(e){}}
 /* se andres matchapust, og ta imot treff */
 let fxSub=null,burnSub=null;const fxSeen={},burnSeen={};
 function subs(){const db=P.db,uid=P.uid;if(!db||!uid||!P.ready)return;
  if(!fxSub&&db.collection('fx').onSnapshot){fxSub=db.collection('fx').onSnapshot(sn=>{sn.docs.forEach(d=>{if(d.id===uid)return;const o=d.data()||{},at=+o.at||0;if(fxSeen[d.id]===undefined){fxSeen[d.id]=at;return}if(at<=fxSeen[d.id])return;fxSeen[d.id]=at;
   if(Date.now()-at>6000||P.cur!=='kart'||(o.reg||'start')!==reg())return;const f=+o.face<0?-1:1;flame(+o.x,+o.y,f,0);whoosh()})},()=>{fxSub=null})}
  if(!burnSub&&db.collection('burn/'+uid+'/h').onSnapshot){burnSub=db.collection('burn/'+uid+'/h').onSnapshot(sn=>{let n=0,who=[];sn.docs.forEach(d=>{if(burnSeen[d.id])return;burnSeen[d.id]=1;const o=d.data()||{};try{d.ref?d.ref.delete():db.doc('burn/'+uid+'/h/'+d.id).delete()}catch(e){}if(Date.now()-(+o.at||0)>60000||o.from===uid)return;n++;who.push(String(o.name||'Noen').slice(0,16))});
   if(!n)return;const s=S();s.coins=Math.max(0,(s.coins||0)-n);F.saveS();try{F.hdr()}catch(e){}hitAlert('ouch','🔥 DU BLE TRUFFET!',`${[...new Set(who)].join(', ')} traff deg med matchapust.`,`Du mistet ${n} mynt${n===1?'':'er'}.`);document.documentElement.classList.remove('burnt');void document.documentElement.offsetWidth;document.documentElement.classList.add('burnt');setTimeout(()=>document.documentElement.classList.remove('burnt'),900);
   if(P.cur==='kart'){const p=pos();dmgPop(p.x,p.y,'−'+n+' 🪙')}},()=>{burnSub=null})}}
 setInterval(subs,3000);setTimeout(subs,4000);
 /* tastatur, knapper og klikk når du rir */
 window.addEventListener('keydown',e=>{if(P.cur!=='kart'||!riding()||document.querySelector('.dlg.on,#popDlg,#dfGame')||(e.target.closest&&e.target.closest('input,textarea,select')))return;
  const D={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],W:[0,-1],S:[0,1],A:[-1,0],D:[1,0]}[e.key];
  if(D){e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;rideHold(e.key,D)}else if(e.key===' '||e.key==='f'||e.key==='F'){e.preventDefault();e.stopImmediatePropagation();breath()}},true);
 const MV0=A.mv;let ptrAt=0,hold=null;
 /* hold inne: jevn takt (6 bilder = 100 ms per rute) styrt av skjermens oppdatering, ikke av tastaturets gjentakelse */
 const RH={k:null,raf:0};
 function rideStop(){cancelAnimationFrame(RH.raf);RH.raf=0;RH.k=null}
 function rideHold(k,D,ptr){RH.k=k;cancelAnimationFrame(RH.raf);last=0;step(D[0],D[1]);let next=performance.now()+200;
  const tick=t=>{if(RH.k!==k)return;if(P.cur!=='kart'||!riding()||document.querySelector('.dlg.on,#popDlg,#dfGame')){rideStop();return}if(t>=next-4){if(ptr)ptrAt=Date.now();last=0;step(D[0],D[1]);next+=100;if(next<t)next=t+100}RH.raf=requestAnimationFrame(tick)};RH.raf=requestAnimationFrame(tick)}
 window.addEventListener('keyup',e=>{if(RH.k&&RH.k!=='ptr'&&e.key.toLowerCase()===String(RH.k).toLowerCase())rideStop()},true);
 window.addEventListener('blur',rideStop);document.addEventListener('visibilitychange',()=>{if(document.hidden)rideStop()});
 {const o=A.mv;A.mv=(b,...r)=>{if(!riding())return o&&o(b,...r);if(Date.now()-ptrAt<700)return;const[x,y]=String(b.dataset.d||'0,0').split(',').map(Number);step(x,y)}}
 /* pilknappene på mobil: spillet går ellers direkte (med ville monstre) når man holder inne. Når du rir, styrer dragen selv. */
 window.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.dpad [data-act="mv"]');if(!b||!riding())return;e.stopImmediatePropagation();ptrAt=Date.now();const[x,y]=String(b.dataset.d||'0,0').split(',').map(Number);clearInterval(hold);last=0;step(x,y);rideHold('ptr',[x,y],true)},true);
 ['pointerup','pointercancel','pointerleave'].forEach(ev=>window.addEventListener(ev,()=>{clearInterval(hold);hold=null;if(RH.k==='ptr')rideStop()},true));
 /* inne i et hus: ta bort dragen fra figuren med en gang */
 setInterval(()=>{if(P.cur==='kart'&&!riding()&&document.querySelector('#trn .rider')){clearInterval(hold);window.__pmAct=Date.now();window.__pmSwitch=1;F.render()}},400);
 {const o=A.mapClick;A.mapClick=(b,e,...r)=>{if(!riding())return o&&o(b,e,...r);const rc=b.getBoundingClientRect(),x=Math.floor((e.clientX-rc.left)/rc.width*16),y=Math.floor((e.clientY-rc.top)/rc.height*10),c=tile(x,y);
  if(isEx(c)){travel(c);return}if(!fly(c)){delegate(()=>o&&o(b,e,...r));return}const p=pos();setFace(x-p.x);moveTo(x,y,Math.min(.9,.12*Math.hypot(x-p.x,y-p.y)))}}
 A.dgRide=()=>{const s=S();if(!hasD())return;s.ride=s.ride?0:1;if(s.ride&&s.carOn){s.carOn=''}F.saveS();if(s.ride)setTimeout(()=>{if(P.cur==='kart')draw(1)},60);F.toast(s.ride?'Du hopper opp på Sems matcha drage. Den kan fly over vann og fjell!':'Du hopper av dragen.');F.render()};
 A.dgBreath=()=>breath();
 /* panel på kartet */
 function panel(){if(!hasD())return'';const on=riding(),out=outside(),best=(S().dflukt||{}).best||0;
  return`<div class="box gbw dgpanel" id="dgPanel"><div class="row" style="flex-wrap:nowrap;gap:12px;align-items:center"><span class="dgicon">${window.PMDRAGON?window.PMDRAGON(2.2):''}</span><div style="flex:1"><b>Sems matcha drage</b><p class="muted" style="margin:2px 0 0">${on?'Du rir dragen. Fly over vann og fjell. Mellomrom eller F blåser matchapust, som skremmer opp monstre i gresset foran deg.':out?'Hopp opp på dragen og fly over vann og fjell.':'Dragen venter ute. Du kan ri den i områdene utendørs.'}</p></div></div>
  <div class="row" style="margin-top:10px">${out?`<button class="btn ${on?'ghost':'em'}" data-act="dgRide">${on?'Hopp av dragen':'🐉 Ri dragen'}</button>`:''}${on?'<button class="btn" data-act="dgBreath">🍃 Matchapust</button>':''}<button class="btn" data-act="dfOpen">✈️ Drageflukt${best?` · rekord ${best}`:''}</button></div><details class="dghowbox"${S().dgHowSeen?'':' open'}><summary>Slik bruker du dragen</summary><ol class="dghow"><li><b>Gå til Kart</b> og trykk <b>🐉 Ri dragen</b> i boksen under kartet.</li><li><b>Fly</b> med piltastene, WASD, pilknappene eller ved å trykke på kartet. Dragen flyr over vann og fjell.</li><li><b>Matchapust:</b> trykk mellomrom, F eller knappen. Den skremmer opp monstre i gresset foran deg, og alle på kartet ser den. Treffer du en annen spiller, mister de 1 mynt.</li><li><b>✈️ Drageflukt:</b> styr dragen inn i porten med riktig svar. 10 mynter per riktig.</li><li><b>I kamp:</b> sett dragen som leder i Monstre-fanen, så kjemper den for deg på nivå 100.</li></ol></details></div>`}
 {const o=R.kart;R.kart=()=>{o&&o();try{const v=document.getElementById('v-kart');if(!v)return;const mw=v.querySelector('.mapwrap');if(mw&&!v.querySelector('#dgPanel'))mw.insertAdjacentHTML('afterend',panel());draw()}catch(e){console.error(e)}}}
 document.addEventListener('toggle',e=>{const d=e.target;if(d.classList&&d.classList.contains('dghowbox')&&!d.open&&d.closest('#dgPanel')){const s=S();if(!s.dgHowSeen){s.dgHowSeen=1;F.saveS()}}},true);
 new MutationObserver(()=>{if(P.cur==='kart'&&riding()){const t=document.getElementById('trn');if(t&&!t.querySelector('.rider'))draw()}}).observe(document.getElementById('v-kart')||document.body,{childList:true,subtree:true});

 /* ===== Drageflukt: fly gjennom porten med riktig svar ===== */
 const DAYCAP=300,PER=10;
 const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 const DF=()=>{const s=S();s.dflukt=s.dflukt&&typeof s.dflukt==='object'?s.dflukt:{best:0,d:'',got:0,runs:0};if(s.dflukt.d!==today()){s.dflukt.d=today();s.dflukt.got=0}return s.dflukt};
 const god=()=>{try{return localStorage.getItem('pm-god')==='1'&&!!document.querySelector('#tabs [data-tab="admin"]')}catch(e){return false}};
 let GM=null;
 function pickQ(){const s=S(),tp=s.tp||{},sq=s.q||{},TOP=P.TOP;const w=Object.keys(TOP).map(k=>{const o=tp[k]||{n:0,ok:0};return{k,a:o.n>=3?o.ok/o.n:.5}}).sort((a,b)=>a.a-b.a).slice(0,4).map(x=>x.k);
  const pool=P.MCQ.filter(q=>Array.isArray(q.o)&&q.o.length>=2&&q.o.length<=4&&(Math.random()<.7?w.includes(q.t):true)&&!(GM&&GM.used.has(q.id)));const q=pool[Math.floor(Math.random()*pool.length)]||P.MCQ[0];GM&&GM.used.add(q.id);return q}
 function open(){if(!hasD()){F.toast('Du trenger Sems matcha drage for å fly.');return}const d=document.createElement('div');d.id='dfGame';d.className='dfwrap';
  d.innerHTML=`<div class="dfbox"><div class="dfhead"><b>✈️ Drageflukt</b><span id="dfHud"></span><button class="btn ghost" data-act="dfClose" aria-label="Lukk">✕</button></div><div class="dfq" id="dfQ"></div><div class="dfcv"><canvas id="dfCv" width="360" height="420" aria-label="Drageflukt: styr dragen opp og ned til porten med riktig svar"></canvas><div class="dfover" id="dfOver"></div></div><div class="dfctl"><button class="btn" data-act="dfUp" aria-label="Opp">▲ Opp</button><button class="btn" data-act="dfDown" aria-label="Ned">▼ Ned</button></div><p class="muted dfhelp">Les spørsmålet og fly dragen inn i porten med riktig bokstav. Piltaster, W/S, knappene eller trykk øverst eller nederst i bildet. Tre liv. ${PER} mynter per riktig svar, opptil ${DAYCAP} mynter om dagen.</p></div>`;document.body.appendChild(d);intro()}
 function intro(){const df=DF();const o=document.getElementById('dfOver');o.innerHTML=`<div class="dfcard"><div>${window.PMDRAGON?window.PMDRAGON(3):''}</div><h3>Klar for take-off?</h3><p>Rekord: <b>${df.best}</b> · i dag: <b>${df.got}</b> av ${DAYCAP} mynter</p><button class="btn em" data-act="dfStart">Start</button></div>`;o.hidden=false;document.getElementById('dfQ').textContent='';hud()}
 function hud(){const h=document.getElementById('dfHud');if(!h)return;if(!GM){h.textContent='';return}h.innerHTML=`${'❤'.repeat(GM.lives)}${'♡'.repeat(Math.max(0,3-GM.lives))} · ${GM.score} riktige${GM.combo>=2?` · combo ×${GM.combo}`:''}`}
 function newWave(){const q=pickQ();const n=q.o.length,ord=[...q.o.keys()].sort(()=>Math.random()-.5);GM.q=q;GM.ord=ord;GM.n=n;GM.gx=GM.W+40;GM.done=false;
  const L='ABCD';document.getElementById('dfQ').innerHTML=`<p class="dfqq">${esc(q.q)}</p><div class="dfopts">${ord.map((oi,i)=>`<span class="${god()&&oi===q.a?'god':''}"><b>${L[i]}</b> ${esc(q.o[oi])}</span>`).join('')}</div>`;
  GM.lane=Math.min(GM.lane,n-1);GM.speed=Math.min(1.25,.5+GM.score*.04)}
 function start(){GM={W:360,H:420,lane:0,y:0,lives:3,score:0,combo:0,used:new Set(),gx:0,t:0,parts:[],leaves:[],speed:.5,raf:0,last:performance.now(),flash:0,earned:0};document.getElementById('dfOver').hidden=true;newWave();GM.y=laneY(GM.lane);hud();loop()}
 const laneY=i=>{const n=GM.n||3;const top=40,bot=GM.H-30;return top+(bot-top)*(i+.5)/n};
 function move(d){if(!GM||GM.over)return;GM.lane=Math.max(0,Math.min(GM.n-1,GM.lane+d))}
 function loop(){const cv=document.getElementById('dfCv');if(!cv||!GM){return}const c=cv.getContext('2d'),now=performance.now(),dt=Math.min(40,now-GM.last)/16.67;GM.last=now;GM.t+=dt;
  if(!GM.over){GM.gx-=GM.speed*dt;GM.y+=(laneY(GM.lane)-GM.y)*.22*dt;
   if(!GM.done&&GM.gx<=82){GM.done=true;const hitLane=Math.max(0,Math.min(GM.n-1,Math.floor((GM.y-40)/((GM.H-70)/GM.n))));const oi=GM.ord[hitLane],ok=oi===GM.q.a;try{F.log('drill',GM.q.t,ok,GM.q.id)}catch(e){}
    if(ok){GM.score++;GM.combo++;const df=DF();if(df.got<DAYCAP){const g=Math.min(PER,DAYCAP-df.got);df.got+=g;GM.earned+=g;S().coins=(S().coins||0)+g;try{F.hdr()}catch(e){}}for(let i=0;i<24;i++)GM.parts.push({x:82,y:GM.y,vx:Math.random()*4-1,vy:Math.random()*4-2,l:40,c:i%2?'#b9f07a':'#ffe14d'})}
    else{GM.lives--;GM.combo=0;GM.flash=18;GM.wrong={txt:GM.q.o[GM.q.a],t:90}}
    hud();setTimeout(()=>{if(!GM)return;if(GM.lives<=0)end();else newWave()},650)}}
  /* tegn */
  const W=GM.W,H=GM.H;const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#ffe3ec');sky.addColorStop(.6,'#fff7e6');sky.addColorStop(1,'#cfe8c0');c.fillStyle=sky;c.fillRect(0,0,W,H);
  c.fillStyle='#b5dca0';for(let i=0;i<6;i++){const x=((i*90-GM.t*.6)%(W+120)+W+120)%(W+120)-60;c.beginPath();c.moveTo(x,H);c.lineTo(x+60,H-70-(i%3)*20);c.lineTo(x+120,H);c.fill()}
  c.fillStyle='rgba(255,192,217,.8)';for(let i=0;i<14;i++){const x=((i*53-GM.t*1.3)%W+W)%W,y=(i*37+GM.t*.4)%H;c.fillRect(x,y,3,2)}
  if(GM.q&&!GM.over){const L='ABCD',n=GM.n,gh=(H-70)/n;for(let i=0;i<n;i++){const y=40+i*gh,oi=GM.ord[i],g=god()&&oi===GM.q.a;c.fillStyle=g?'rgba(31,157,69,.35)':'rgba(76,122,43,.18)';c.fillRect(GM.gx-14,y+4,28,gh-8);c.fillStyle=g?'#1f9d45':'#d8361b';c.fillRect(GM.gx-18,y+2,6,gh-4);c.fillRect(GM.gx+12,y+2,6,gh-4);c.fillStyle='#1d1b33';c.fillRect(GM.gx-22,y,44,5);c.font='bold 20px Inter,sans-serif';c.textAlign='center';c.fillStyle='#1d1b33';c.fillText(L[i],GM.gx,y+gh/2+7)}}
  /* drage */
  const Gd=window.PMDRAGON_GRID;if(Gd){const sz=2.3,ox=46,oy=GM.y-26+Math.sin(GM.t*.15)*2;const flap=Math.sin(GM.t*.35);
   const paint=(rows,dy,sy)=>rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='.')return;c.fillStyle=Gd.C[ch]||'#1d1b33';c.fillRect(ox+x*sz,oy+(dy+(y-6)*sy+6)*sz,sz+.3,sz*Math.abs(sy)+.3)}));
   paint(Gd.WING,0,.6+.4*flap);paint(Gd.BODY,0,1);c.fillStyle='rgba(232,255,216,.8)';c.beginPath();c.arc(ox+60+Math.sin(GM.t*.3)*2,oy+15,3+Math.abs(flap)*2,0,7);c.fill()}
  GM.parts=GM.parts.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;c.fillStyle=p.c;c.fillRect(p.x,p.y,3,3);return p.l>0});
  if(GM.flash>0){GM.flash-=dt;c.fillStyle=`rgba(216,54,27,${GM.flash/40})`;c.fillRect(0,0,W,H)}
  if(GM.wrong&&GM.wrong.t>0){GM.wrong.t-=dt;c.fillStyle='rgba(29,27,51,.85)';c.fillRect(10,H-60,W-20,46);c.fillStyle='#fff';c.font='13px Inter,sans-serif';c.textAlign='left';c.fillText('Riktig var:',20,H-40);c.font='bold 13px Inter,sans-serif';c.fillText(String(GM.wrong.txt).slice(0,48),20,H-22)}
  GM.raf=requestAnimationFrame(loop)}
 function end(){GM.over=true;const df=DF();df.runs++;const rec=GM.score>df.best;if(rec)df.best=GM.score;F.saveS();const o=document.getElementById('dfOver');if(!o)return;
  o.innerHTML=`<div class="dfcard"><h3>${rec?'Ny rekord!':'Dragen lander'}</h3><p class="big" style="margin:6px 0">${GM.score}</p><p>riktige svar · +${GM.earned} mynter${df.got>=DAYCAP?' (dagens tak er nådd)':''}</p><div class="row" style="justify-content:center"><button class="btn em" data-act="dfStart">Fly igjen</button><button class="btn ghost" data-act="dfClose">Ferdig</button></div></div>`;o.hidden=false;if(rec){try{F.burst()}catch(e){}}}
 function close(){if(GM){cancelAnimationFrame(GM.raf);if(!GM.over&&GM.score){const df=DF();df.runs++;if(GM.score>df.best)df.best=GM.score}F.saveS()}GM=null;const d=document.getElementById('dfGame');if(d)d.remove();if(P.cur==='kart')F.render()}
 A.dfOpen=()=>open();A.dfStart=()=>{if(GM)cancelAnimationFrame(GM.raf);start()};A.dfClose=()=>close();A.dfUp=()=>move(-1);A.dfDown=()=>move(1);
 window.addEventListener('keydown',e=>{if(!document.getElementById('dfGame'))return;const k=e.key;if(k==='ArrowUp'||k==='w'||k==='W'){e.preventDefault();e.stopImmediatePropagation();move(-1)}else if(k==='ArrowDown'||k==='s'||k==='S'){e.preventDefault();e.stopImmediatePropagation();move(1)}else if(k==='Escape'){close()}},true);
 document.addEventListener('pointerdown',e=>{const cv=e.target.closest&&e.target.closest('#dfCv');if(!cv||!GM)return;const r=cv.getBoundingClientRect();move((e.clientY-r.top)<r.height/2?-1:1)});
})();

/* ===== Navnelapper med pil på kartet, og hvor alle andre er ===== */
(function(){
 const P=window.PMB;const G=window.PM&&window.PM._;if(!P||!G||!G.REG)return;const REG=G.REG,F=P.fn;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const NS='http://www.w3.org/2000/svg';
 const tag=(name,cx,top,me)=>{const t=String(name||'Trener').slice(0,30),w=Math.round(t.length*5.4+12);return`<g class="ntag${me?' me':''}" pointer-events="none"><rect x="${cx-w/2}" y="${top-13}" width="${w}" height="12" rx="6"/><path d="M${cx-4} ${top-1.5}L${cx} ${top+3.5}L${cx+4} ${top-1.5}Z"/><text x="${cx}" y="${top-4.2}" text-anchor="middle">${esc(t)}</text></g>`};
 let PL={},at=0,busy=false;
 async function load(){const db=P.db;if(!db||busy)return;busy=true;try{const s=await db.collection('profiles').get();const o={};s.docs.forEach(d=>o[d.id]=d.data()||{});PL=o;at=Date.now()}catch(e){}busy=false;if(P.cur==='kart')paint()}
 const online=o=>Date.now()-(+o.last||0)<60000;
 function others(){const uid=P.uid;return Object.entries(PL).filter(([id,o])=>id!==uid&&online(o)).map(([id,o])=>{const r={id,name:String(o.name||'Trener').slice(0,16),reg:o.reg||'start',x:+o.px,y:+o.py,tab:String(o.tab||'')};const b=bldIn(r.reg,r.tab);r.inside=b;if(b){r.x=b.dx;r.y=b.dy}return r})}
 const TABB={idag:'H',laer:'L',butikk:'S',sykehus:'C',online:'A',dex:'P',kort:'K',varianter:'G',arket:'F',drill:'T',lynrunde:'Y',sem:'M',plan:'N'};
 const BN={H:'Hjem',L:'Lab',S:'Butikken',C:'Sykehuset',A:'Arenaen',P:'Monster-huset',K:'Kortbiblioteket',G:'Gymmet',F:'Formelboka',T:'Treningssenteret',Y:'Lyn-arenaen',M:'Sems tehus',N:'Planhuset'};
 const walk=c=>c==='.'||c===','||c==='p'||c==='s'||/[1-9]/.test(c);
 function bldIn(rg,tab){const L=TABB[tab];const R_=REG[rg];if(!L||!R_)return null;let x1=99,x2=-1,y2=-1;R_.map.forEach((row,y)=>{for(let x=0;x<row.length;x++)if(row[x]===L){x1=Math.min(x1,x);x2=Math.max(x2,x);y2=Math.max(y2,y)}});if(x2<0)return null;const cx=Math.floor((x1+x2)/2);let dx=cx,dy=y2+1;const t=(R_.map[dy]||'')[dx]||'t';if(!walk(t)){dy=y2;}return{L,n:BN[L],x1,x2,y2,dx,dy:Math.min(9,dy),bx:(x1+x2+1)/2}}
 function paint(){const svg=document.querySelector('#v-kart svg.mp');if(!svg)return;const S=P.S||{};
  /* andre spillere: bytt navneteksten med en lapp og pil */
  svg.querySelectorAll('#others .oth').forEach(g=>{if(g.querySelector('.ntag'))return;const nm=g.querySelector('text.m-nm');const name=(nm?nm.textContent:'')+(G.atag?G.atag(g.dataset.id):'');if(nm)nm.style.display='none';g.insertAdjacentHTML('beforeend',tag(name,13,-3,0))});
  /* deg selv */
  const trn=svg.querySelector('#trn');if(trn&&!trn.querySelector('.ntag')){const rid=!!trn.querySelector('.rider');trn.insertAdjacentHTML('beforeend',tag((S.name||'Deg')+(G.atag?G.atag(P.uid):'')+' (deg)',rid?22:13,rid?-10:-3,1))}
  /* spillere i andre regioner: lapp ved utgangen som leder mot dem */
  svg.querySelectorAll('.exitppl').forEach(e=>e.remove());const cur=S.reg||'start',R_=REG[cur];if(!R_||!R_.ex)return;const os=others().filter(o=>o.reg!==cur);if(!os.length)return;
  const route=to=>routeFrom(cur,to);
  const by={};os.forEach(o=>{const c=route(o.reg);if(c)(by[c]=by[c]||[]).push(o)});
  Object.entries(by).forEach(([c,list])=>{let ex=null;R_.map.forEach((row,y)=>{const x=row.indexOf(c);if(x>=0&&!ex)ex={x,y}});if(!ex)return;const names=list.map(o=>o.name),txt=(names.length>2?names.slice(0,2).join(', ')+' +'+(names.length-2):names.join(', '));
   const arrow={'<':'◀','>':'▶','^':'▲','_':'▼'}[c];const w=Math.round(txt.length*5.4+30);let cx=ex.x*32+16,cy=ex.y*32+16;if(c==='<')cx+=w/2+14;if(c==='>')cx-=w/2+14;if(c==='^')cy+=30;if(c==='_')cy-=30;
   const g=document.createElementNS(NS,'g');g.setAttribute('class','exitppl');g.setAttribute('pointer-events','none');g.innerHTML=`<rect x="${cx-w/2}" y="${cy-9}" width="${w}" height="18" rx="9"/><text x="${cx}" y="${cy+3.5}" text-anchor="middle">${c==='<'||c==='^'?arrow+' ':''}${esc(txt)}${c==='>'||c==='_'?' '+arrow:''}</text>`;svg.appendChild(g)})}
 function routeFrom(cur,to){/* første utgang på korteste vei til regionen */const q=[[cur,null]],seen={[cur]:1};while(q.length){const[r,first]=q.shift();if(r===to)return first;const ex=(REG[r]||{}).ex||{};for(const[c,e]of Object.entries(ex)){if(!REG[e[0]]||seen[e[0]])continue;seen[e[0]]=1;q.push([e[0],first||c])}}return null}
 function dirTo(o){const S=P.S||{},cur=S.reg||'start';if(o.reg!==cur){const c=routeFrom(cur,o.reg);return{'<':'←','>':'→','^':'↑','_':'↓'}[c]||'•'}const p=S.pos||{x:8,y:5},dx=o.x-(+p.x),dy=o.y-(+p.y);if(!dx&&!dy)return'•';const a=Math.atan2(dy,dx),i=Math.round(((a+Math.PI)/(Math.PI/4)))%8;return['←','↖','↑','↗','→','↘','↓','↙'][i]}
 /* admin: teleporter spillere til deg */
 const isAdmT=()=>!!document.querySelector('#tabs [data-tab="admin"]');
 async function tpSend(ids){const db=P.db,uid=P.uid,S=P.S||{};if(!db||!uid||!isAdmT())return 0;const p=S.pos||{x:8,y:5},reg=S.reg||'start';let n=0;for(const id of ids){try{await db.doc('tp/'+id).set({from:uid,name:String(S.name||'Admin').slice(0,16),reg,x:+p.x,y:+p.y,at:Date.now()});n++}catch(e){}}return n}
 P.ACT.whoTp=async b=>{const o=find(b.dataset.id);if(!o)return;b.disabled=true;const n=await tpSend([o.id]);F.toast(n?`✨ ${o.name} blir teleportert til deg.`:'Kunne ikke teleportere.');setTimeout(()=>{b.disabled=false},1500)};
 P.ACT.whoTpAll=async b=>{const ids=others().map(o=>o.id);if(!ids.length)return;b.disabled=true;const n=await tpSend(ids);F.toast(`✨ ${n} spiller${n===1?'':'e'} blir teleportert til deg.`);setTimeout(()=>{b.disabled=false},2000)};
 /* spiller: ta imot teleportering, bare fra en admin */
 let ADM=null,admAt=0,tpSeen=0;try{tpSeen=+localStorage.getItem('pm-tp-seen')||0}catch(e){}
 async function admins(){if(ADM&&Date.now()-admAt<10000)return ADM;const db=P.db;const out=[];try{const [a,g]=await Promise.all([db.doc('config/admins').get(),db.doc('global/admins').get()]);[a,g].forEach(x=>{if(x&&x.exists){const d=x.data()||{};if(Array.isArray(d.uids))out.push(...d.uids);if(typeof d.owner==='string')out.push(d.owner)}})}catch(e){}ADM=out;admAt=Date.now();return ADM}
 async function tpPoll(){const db=P.db,uid=P.uid;if(!db||!uid||!P.ready)return;let d;try{const x=await db.doc('tp/'+uid).get();if(!x.exists)return;d=x.data()||{}}catch(e){return}const at=+d.at||0;if(at<=tpSeen)return;tpSeen=at;try{localStorage.setItem('pm-tp-seen',String(at))}catch(e){}
  if(Date.now()-at>120000)return;const ad=await admins();if(!ad.includes(d.from))return;const R_=REG[d.reg];if(!R_)return;const ok=(x,y)=>walk((R_.map[y]||'')[x]||'t');let tx=+d.x,ty=+d.y;
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1]]){if(ok(tx+dx,ty+dy)){tx+=dx;ty+=dy;break}}
  const S=P.S;S.reg=d.reg;S.pos={x:tx,y:ty};F.saveS();F.go('kart');F.render();window.scrollTo(0,0);
  tpFx(String(d.name||'Admin').slice(0,16))}
 function tpFx(who){const w=document.createElement('div');w.className='tpfx';w.setAttribute('role','alert');w.innerHTML=`<div class="tpbox"><div class="tpstar" aria-hidden="true">✨</div><b>Du ble teleportert!</b><span>${esc(who)} hentet deg til seg.</span></div>`;document.body.appendChild(w);setTimeout(()=>{w.classList.add('out');setTimeout(()=>w.remove(),400)},3000);
  setTimeout(()=>{const t=document.getElementById('trn');if(t){t.classList.remove('tparr');void t.getBoundingClientRect();t.classList.add('tparr');setTimeout(()=>t.classList.remove('tparr'),1200)}},350)}
 setInterval(tpPoll,3000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')tpPoll()});setTimeout(tpPoll,5000);
 /* liste under kartet: hvem er hvor */
 function list(){const v=document.getElementById('v-kart');if(!v)return;let box=v.querySelector('#whoBox');const os=others(),cur=(P.S||{}).reg||'start';
  const html=os.length?`<div class="row" style="justify-content:space-between"><b>Pålogget nå</b>${isAdmT()&&os.length?'<button class="btn em whotpall" data-act="whoTpAll">✨ Teleporter alle til meg</button>':''}</div><div class="whochips">${os.sort((a,b)=>(a.reg===cur?0:1)-(b.reg===cur?0:1)).map(o=>`<span class="whochip${o.reg===cur?' here':''}"><button class="whoname" data-act="whoPing" data-id="${esc(o.id)}" title="Vis hvor ${esc(o.name)} er"><span class="whoarr">${dirTo(o)}</span>${esc(o.name)}${window.PMAT(o.id)} <small>${o.inside?'i '+esc(o.inside.n)+(o.reg===cur?'':' · '+esc((REG[o.reg]||{}).n||o.reg)):o.reg===cur?'her':esc((REG[o.reg]||{}).n||o.reg)}</small></button><button class="whogo" data-act="whoGo" data-id="${esc(o.id)}" title="Gå til ${esc(o.name)}">Gå til</button><button class="whonick" data-act="nickEdit" data-id="${esc(o.id)}" title="Gi ${esc(o.name)} et kallenavn som bare du ser" aria-label="Kallenavn">✏️</button>${isAdmT()?`<button class="whotp" data-act="whoTp" data-id="${esc(o.id)}" title="Teleporter ${esc(o.name)} til deg">✨ Hent</button>`:''}</span>`).join('')}</div>`:'<span class="muted">Ingen andre er pålogget akkurat nå.</span>';
  if(!box){const mw=v.querySelector('.mapwrap');if(!mw)return;mw.insertAdjacentHTML('afterend',`<div class="box gbw whobox" id="whoBox"></div>`);box=v.querySelector('#whoBox')}if(box.dataset.h!==html){box.innerHTML=html;box.dataset.h=html}}
 /* spillere som er inne i et hus: lapp på huset som du kan trykke på */
 function inside(){const svg=document.querySelector('#v-kart svg.mp');if(!svg)return;svg.querySelectorAll('.inbld').forEach(e=>e.remove());const cur=(P.S||{}).reg||'start';const by={};others().filter(o=>o.reg===cur&&o.inside).forEach(o=>{(by[o.inside.L]=by[o.inside.L]||{b:o.inside,list:[]}).list.push(o)});
  Object.values(by).forEach(({b,list})=>{const cx=b.bx*32,cy=b.y2*32+30,txt=list.length>1?list.length+' inne':list[0].name+' er inne',w=Math.round(txt.length*5.4+26);const g=document.createElementNS(NS,'g');g.setAttribute('class','inbld');g.setAttribute('data-act','whoGo');g.setAttribute('data-id',list[0].id);g.innerHTML=`<rect x="${cx-w/2}" y="${cy-8}" width="${w}" height="16" rx="8"/><circle cx="${cx-w/2+9}" cy="${cy}" r="3.2"/><text x="${cx+5}" y="${cy+3.2}" text-anchor="middle">${esc(txt)}</text>`;svg.appendChild(g)})}
 /* pil som viser hvor en spiller er, i ett sekund */
 function ping(o){const svg=document.querySelector('#v-kart svg.mp');if(!svg)return;const cur=(P.S||{}).reg||'start';svg.querySelectorAll('.whoping').forEach(e=>e.remove());const g=document.createElementNS(NS,'g');g.setAttribute('class','whoping');g.setAttribute('pointer-events','none');
  if(o.reg===cur){const cx=o.x*32+16,cy=o.y*32;g.innerHTML=`<circle class="wpr" cx="${cx}" cy="${cy+16}" r="14"/><circle class="wpr" cx="${cx}" cy="${cy+16}" r="14" style="animation-delay:.25s"/><g class="wpa"><path d="M${cx-9} ${cy-30}h18v12h9l-18 18-18-18h9z"/></g><text x="${cx}" y="${cy-36}" text-anchor="middle">${esc(o.name)}</text>`}
  else{const c=routeFrom(cur,o.reg),R_=REG[cur];let ex=null;if(c)R_.map.forEach((row,y)=>{const x=row.indexOf(c);if(x>=0&&!ex)ex={x,y}});if(!ex){F.toast(o.name+' er i '+((REG[o.reg]||{}).n||o.reg)+'.');return}
   const rot={'<':90,'>':-90,'^':180,'_':0}[c],cx=ex.x*32+16+({'<':40,'>':-40}[c]||0),cy=ex.y*32+16+({'^':40,'_':-40}[c]||0);g.innerHTML=`<g class="wpa" transform="translate(${cx} ${cy}) rotate(${rot})"><path d="M-9 -24h18v12h9l-18 18-18-18h9z"/></g><text x="${cx}" y="${cy+(c==='_'?-30:34)}" text-anchor="middle">${esc(o.name)} · ${esc((REG[o.reg]||{}).n||'')}</text>`}
  svg.appendChild(g);setTimeout(()=>g.remove(),1000)}
 const find=id=>others().find(o=>o.id===id);
 P.ACT.whoPing=b=>{const o=find(b.dataset.id);if(!o)return;if(P.cur!=='kart'){F.go('kart');setTimeout(()=>ping(o),250)}else ping(o)};
 P.ACT.whoGo=b=>{const o=find(b.dataset.id);if(!o)return;const s=P.S;const R_=REG[o.reg];if(!R_)return;let tx=o.x,ty=o.y;const ok=(x,y)=>walk((R_.map[y]||'')[x]||'t');
  for(const[dx,dy]of[[0,1],[-1,0],[1,0],[0,-1],[-1,1],[1,1]]){if(ok(o.x+dx,o.y+dy)){tx=o.x+dx;ty=o.y+dy;break}}
  s.reg=o.reg;s.pos={x:tx,y:ty};F.saveS();F.go('kart');F.render();window.scrollTo(0,0);setTimeout(()=>{ping(o);F.toast(o.inside?`Du står utenfor ${o.inside.n}. ${o.name} er der inne.`:`Du er hos ${o.name}.`)},300)};
 {const o=P.R.kart;P.R.kart=()=>{o&&o();try{paint();list();inside();if(Date.now()-at>4000)load()}catch(e){console.error(e)}}}
 let q=0;new MutationObserver(()=>{if(q||P.cur!=='kart')return;q=requestAnimationFrame(()=>{q=0;try{paint()}catch(e){}})}).observe(document.getElementById('v-kart')||document.body,{childList:true,subtree:true});
 setInterval(()=>{if(P.cur==='kart'&&document.visibilityState==='visible')load().then(()=>{list();inside()})},5000);
})();

/* ===== Kulere klær: tegner treneren på nytt i dobbel oppløsning med detaljer ===== */
(function(){
 const G=window.PM&&window.PM._;if(!G||!G.trainer)return;
 const hx=c=>{c=String(c||'').trim();if(/^#[0-9a-f]{3}$/i.test(c))c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];return/^#[0-9a-f]{6}$/i.test(c)?c.toLowerCase():null};
 const mix=(c,t,f)=>{c=hx(c)||'#888888';t=hx(t)||'#000000';const a=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),b=[1,3,5].map(i=>parseInt(t.slice(i,i+2),16));return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*f).toString(16).padStart(2,'0')).join('')};
 const dk=(c,f)=>mix(c,'#000000',f||.28),lt=(c,f)=>mix(c,'#ffffff',f||.3);
 const SHIRT={'#c0392b':'hood','#ff8fb5':'hood','#ff3fa4':'drip','#2a2a38':'suit','#f4f4f4':'suit','#e0b400':'suit','#f2c200':'rain','#7a2bd1':'track','#ff8a2a':'sweater','#f4f6ff':'angel','#fafaf0':'sjeik','#8a6a4a':'fur','#f2f2f2':'tee'};
 const HAT={'#fbfbf5':'ghutra','#d9c79a':'bucket','#8a94a8':'helmet','#e0a800':'helmet','#15151c':'durag','#b3121d':'durag'};
 /* les antrekket ut av den gamle figuren */
 function decode(sv){const vb=(sv.getAttribute('viewBox')||'').split(/\s+/).map(Number);if(vb[2]!==14)return null;const N=vb[3]-2;if(N!==14&&N!==17)return null;const m={};for(const r of sv.children){if(r.tagName!=='rect')return null;m[(+r.getAttribute('x')-1)+','+(+r.getAttribute('y')-1)]=hx(r.getAttribute('fill'))}
  const yo=N===17?3:0,at=(x,y)=>m[x+','+(y+yo)]||null;if(at(3,13)!=='#3a2a1a'||at(3,11)!=='#2b3a67')return null;
  const E=v=>v&&v!=='#1d1b33'?v:null;const o={halo:!!yo};{const fh=E(at(0,13));if(fh&&fh!=='#3a2a1a')o.fem=fh}const r0=[E(at(2,0)),E(at(3,0)),E(at(4,0))];o.skin=at(3,3)||'#f1c27d';
  if(at(4,0)==='#4a2e1a'&&at(3,1)==='#4a2e1a')o.hat='bare';else if(r0[0]&&!r0[1])o.hat='crown';else if(!r0[1]&&r0[2])o.hat='beanie';else o.hat='cap';
  o.hc=at(5,1)||at(5,2)||'#d8361b';if(o.hat==='crown')o.hc=at(4,1)||'#ffc92e';if(HAT[o.hc]&&o.hat!=='bare'&&o.hat!=='crown')o.hat=HAT[o.hc];
  const g=at(3,4);o.glasses=g&&g!==o.skin&&g!=='#4a2e1a'?g:null;const gr=at(4,5);o.grill=gr&&gr!==o.skin?gr:null;const sc=E(at(3,6));o.scarf=sc&&sc!==o.skin?sc:null;
  o.shirt=at(2,7)||'#3b5bdb';const ch=at(3,7);o.chain=ch&&ch!==o.shirt?ch:null;const cp=E(at(0,8))||(at(0,8)==='#1d1b33'&&at(11,8)==='#1d1b33'&&at(0,9)==='#1d1b33'&&at(1,9)!=='#1d1b33'&&false?'#22222e':null);o.cape=cp&&cp!==o.skin&&cp!=='#dfe9ff'?cp:null;o.wings=at(0,8)==='#dfe9ff';
  o.kind=SHIRT[o.shirt]||'jacket';return o}
 /* tegn den nye figuren: 26 x 30 ruter (+6 med glorie) */
 function draw(o){const XK=o.hat==='crown'&&o.hc==='#b26bff',W=26,TOP=(o.halo?6:0)+(XK?8:0),H=30+TOP,g=Array.from({length:H},()=>Array(W).fill(null));
  let HL=0,YO=0;const HLS=new Set(),SPK=[];const P=(x,y,c)=>{y+=TOP+YO;if(x>=0&&x<W&&y>=0&&y<H&&c){g[y][x]=c;if(HL)HLS.add(x+','+y)}},R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x+i,y+j,c)};
  const sk=o.skin,skd=dk(sk,.18),hair='#3b2414',sh=o.shirt,shd=dk(sh,.22),shl=lt(sh,.25),pant='#2b3a67',pantd='#1f2a4d',shoe='#3a2a1a';
  if(o.halo){HL=1;YO=XK?1-TOP:0;R(9,0,8,1,'#ffe98a');R(7,1,2,1,'#ffd23f');R(17,1,2,1,'#ffd23f');P(6,2,'#ffd23f');P(19,2,'#ffd23f');R(7,3,2,1,'#e0a800');R(17,3,2,1,'#e0a800');R(9,4,8,1,'#e0a800');P(10,0,'#ffffff');P(8,1,'#fff6c2');HL=0;YO=0}
  /* vinger og kappe bak kroppen */
  if(o.wings){for(let i=0;i<6;i++){R(4-i,12+i,2+i,2,i%2?'#ffffff':'#dfe9ff');R(20,12+i,2+i,2,i%2?'#ffffff':'#dfe9ff')}R(0,18,4,3,'#c9d6f5');R(22,18,4,3,'#c9d6f5')}
  if(o.cape){const c=o.cape;R(1,15,24,13,c);R(2,14,22,1,c);for(let y=16;y<28;y+=2){P(1,y,dk(c,.2));P(24,y,dk(c,.2));P(12,y+0,dk(c,.12))}R(1,27,24,1,dk(c,.3));if(c==='#ffc92e'){P(2,26,'#fff6c2');P(23,26,'#fff6c2')}}
  /* sko og bein */
  R(5,28,7,2,shoe);R(14,28,7,2,shoe);R(5,29,7,1,'#e8e0d0');R(14,29,7,1,'#e8e0d0');P(6,28,lt(shoe,.25));P(15,28,lt(shoe,.25));
  if(o.fem){R(7,26,4,2,sk);R(15,26,4,2,sk);P(10,26,skd);P(15,26,skd);R(6,24,14,2,pant);R(5,25,16,1,pant);R(5,25,16,1,pantd);for(let x=7;x<20;x+=3)P(x,24,lt(pant,.15))}
  else{R(6,24,5,4,pant);R(15,24,5,4,pant);R(10,24,1,4,pantd);R(15,24,1,4,pantd);P(7,25,lt(pant,.15));P(16,25,lt(pant,.15))}
  /* belte */
  R(6,23,14,1,'#1d1b33');R(12,23,2,1,'#ffc92e');
  /* overkropp og armer */
  R(6,15,14,8,sh);R(3,16,3,6,sh);R(20,16,3,6,sh);R(4,15,2,1,sh);R(20,15,2,1,sh);
  R(17,16,3,7,shd);R(21,16,2,6,shd);R(7,16,2,3,shl);R(3,16,1,5,shl);
  R(3,22,3,2,sk);R(20,22,3,2,sk);P(5,23,skd);P(20,23,skd);
  const k=o.kind;
  if(k==='jacket'||k==='track'){R(12,15,2,8,'#d9dde6');P(12,17,'#9aa3bd');P(12,20,'#9aa3bd');R(9,15,2,1,shd);R(15,15,2,1,shd);R(7,20,3,1,shd);R(16,20,3,1,shd);if(k==='track'){R(3,16,1,6,'#ffffff');R(22,16,1,6,'#ffffff');R(6,15,1,8,'#ffffff');R(19,15,1,8,'#ffffff')}}
  if(k==='hood'||k==='drip'){R(7,14,12,2,shd);P(10,16,'#ffffff');P(10,17,'#ffffff');P(15,16,'#ffffff');P(15,17,'#ffffff');R(9,19,8,3,shd);R(9,19,8,1,dk(sh,.32));if(k==='drip'){R(11,17,4,1,'#ffd23f');P(10,17,'#ffd23f');P(15,17,'#ffd23f');R(8,21,1,1,'#7af0ff');R(17,18,1,1,'#7af0ff')}}
  if(k==='suit'){R(11,15,4,4,'#ffffff');R(12,16,2,5,sh==='#e0b400'?'#1d1b33':'#d8361b');R(12,16,2,1,sh==='#e0b400'?'#3a3a4a':'#a8241a');R(9,15,2,4,shd);R(15,15,2,4,shd);P(9,20,dk(sh,.4));P(16,20,dk(sh,.4));if(sh==='#e0b400'){R(7,16,1,6,'#fff3a0')}}
  if(k==='rain'){R(12,16,1,1,'#1d1b33');R(12,18,1,1,'#1d1b33');R(12,20,1,1,'#1d1b33');R(6,22,14,1,dk(sh,.15));R(8,14,10,2,shd)}
  if(k==='sweater'){R(6,22,14,1,shd);for(let x=6;x<20;x+=2)P(x,22,dk(sh,.35));R(6,18,14,1,lt(sh,.35));for(let x=7;x<20;x+=3)P(x,18,'#ffffff');R(10,15,6,1,shd)}
  if(k==='tee'){R(3,16,3,2,sh);R(3,18,3,4,sk);R(20,18,3,4,sk);R(20,16,3,2,sh);R(10,15,6,1,'#d9dde6');R(11,18,4,2,'#d8361b')}
  if(k==='fur'){for(let y=15;y<23;y++)for(let x=(y%2?6:7);x<20;x+=2)P(x,y,lt(sh,.22));R(7,14,12,2,'#e8dcc8');R(12,16,2,6,dk(sh,.4))}
  /* sjeik (admin): hvit thobe helt ned, med brun bisht (kappe) med gullkant over */
  if(k==='sjeik'){const th='#fafaf0',thd='#d9d6c8',bi='#5a3a1e',bid='#3e2712',gd='#e0b400';R(7,15,12,13,th);R(12,15,2,13,thd);R(11,15,4,2,'#ffffff');P(12,17,gd);P(12,19,gd);
   R(3,15,4,13,bi);R(19,15,4,13,bi);R(3,16,3,6,bi);R(20,16,3,6,bi);R(6,15,1,13,gd);R(19,15,1,13,gd);R(3,27,4,1,bid);R(19,27,4,1,bid);R(4,17,1,9,bid);R(21,17,1,9,bid);R(3,22,3,2,sk);R(20,22,3,2,sk)}
  if(k==='angel'){R(6,15,14,13,'#ffffff');R(6,15,14,1,'#ffd23f');R(6,27,14,1,'#ffd23f');R(12,16,2,11,'#e6ecff')}
  /* nakke og hode */
  R(10,13,6,2,sk);R(10,14,6,1,skd);
  R(7,5,12,8,sk);R(8,4,10,1,sk);R(8,13,10,1,sk);P(6,8,skd);P(6,9,skd);P(19,8,skd);P(19,9,skd);
  R(8,12,10,1,skd);
  /* øyne, bryn, kinn, munn */
  R(9,7,2,1,hair);R(15,7,2,1,hair);R(9,8,2,2,'#ffffff');R(15,8,2,2,'#ffffff');R(10,8,1,2,'#1d1b33');R(16,8,1,2,'#1d1b33');
  P(8,10,'#f3a3a3');P(17,10,'#f3a3a3');
  if(o.grill){R(11,11,4,1,o.grill);P(11,11,'#ffffff');P(10,11,'#1d1b33');P(15,11,'#1d1b33')}else if(o.fem){R(11,11,4,1,'#d6336c');P(12,11,'#f06595');P(10,10,'#b02a5b');P(15,10,'#b02a5b')}else{R(11,11,4,1,'#7a2030');P(10,10,'#7a2030');P(15,10,'#7a2030')}
  if(o.fem){P(8,7,'#1d1b33');P(17,7,'#1d1b33');P(9,6,'#1d1b33');P(16,6,'#1d1b33')}
  if(o.glasses){const c=o.glasses;R(8,8,4,2,c);R(14,8,4,2,c);R(12,8,2,1,c);P(7,8,c);P(18,8,c);P(9,8,'#ffffff');P(15,8,'#ffffff')}
  if(o.scarf){const c=o.scarf;R(8,13,10,2,c);R(15,15,2,4,c);for(let x=8;x<18;x+=3)P(x,14,dk(c,.25));P(15,18,lt(c,.3));P(16,18,lt(c,.3))}
  if(o.chain){const c=o.chain;for(let i=0;i<4;i++){P(8+i,15+i,c);P(17-i,15+i,c)}R(12,18,2,2,c);P(12,18,'#ffffff')}
  /* langt hår for dame: henger ned langs sidene, bak skuldrene */
  if(o.fem){const fh=o.fem,fd=dk(fh,.25),fl=lt(fh,.25);R(5,5,2,11,fh);R(19,5,2,11,fh);R(4,8,1,8,fd);R(21,8,1,8,fd);R(5,15,2,1,fd);R(19,15,2,1,fd);P(5,6,fl);P(20,6,fl);P(6,9,fl);P(19,9,fl)}
  /* hodeplagg */
  const hc=o.hc,hd=dk(hc,.25),hl=lt(hc,.3);
  if(o.hat==='bare'&&o.fem){const fh=o.fem,fl=lt(fh,.3);R(7,1,12,4,fh);R(8,0,10,1,fh);R(6,3,2,4,fh);R(18,3,2,4,fh);R(7,5,5,1,fh);R(15,5,3,1,fh);P(9,1,fl);P(10,1,fl);P(12,2,fl);R(13,5,1,1,fh)}
  else if(o.hat==='bare'){R(7,2,12,4,hair);R(6,4,2,4,hair);R(18,4,2,4,hair);R(8,6,3,1,hair);R(14,6,4,1,hair);P(9,3,'#5a3a22');P(10,2,'#5a3a22');P(13,3,'#5a3a22')}
  else if(XK){/* Aurakronen: bred, utsmykket gullkrone med buer, gnistrende spisser og gravert bånd med edelsteiner */
   const CR=['........WW........','.W...W..GG..W...W.','.G...G.GLLG.G...G.','GLG.GLGGDDGGLG.GLG','.G...G.GLLG.G...G.','.GD..GDGGGGDG..DG.','DLLLLLLLLLLLLLLLLD','GGEGGEGGEEGGEGGEGG','GNGGRGGGVVGGGRGGNG','GGEGGEGGEEGGEGGEGG','DDDDDDDDDDDDDDDDDD'];
   const CC={G:'#ffc92e',D:'#b07400',L:'#fff1a0',E:'#7a4a00',N:'#2fd06f',R:'#e3350d',V:'#b26bff'};
   CR.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i],x=4+i,y=j-7;if(ch==='W'){SPK.push([x,y]);continue}if(CC[ch])P(x,y,CC[ch])}});
   P(12,1,'#e9d4ff');P(8,1,'#ffb0a0');P(17,1,'#ffb0a0');R(6,4,1,3,hair);R(19,4,1,3,hair)}
  else if(o.hat==='crown'){R(7,3,12,3,hc);R(7,1,2,2,hc);R(12,0,2,3,hc);R(17,1,2,2,hc);R(7,5,12,1,hd);P(12,4,'#e3350d');P(13,4,'#e3350d');P(9,4,'#2f6fd0');P(16,4,'#2f6fd0');P(7,1,hl);P(12,0,hl);P(17,1,hl);R(6,6,1,2,hair);R(19,6,1,2,hair)}
  else if(o.hat==='beanie'){R(7,1,12,5,hc);R(8,0,10,1,hc);R(6,5,14,2,hd);for(let x=7;x<20;x+=2)P(x,5,hl);R(11,-0,4,1,hc);P(9,1,hl);P(10,2,hl);R(11,0,4,1,lt(hc,.55))}
  else if(o.hat==='helmet'){R(7,1,12,6,hc);R(8,0,10,1,hc);R(6,6,14,1,hd);R(12,0,2,6,hl);P(9,2,'#ffffff');R(18,7,2,2,hd)}
  else if(o.hat==='durag'){R(7,1,12,6,hc);R(8,0,10,1,hc);P(9,2,hl);P(10,1,hl);R(6,6,14,1,hd);R(19,5,4,1,hc);R(21,6,3,1,hc);R(22,7,2,1,hd)}
  else if(o.hat==='ghutra'){/* sjeik-hodeplagg (admin): hvitt tøy som henger ned over skuldrene, holdt av en svart dobbel snor */
   const cl='#fbfbf5',cd='#d9d6c8';R(7,1,12,5,cl);R(8,0,10,1,cl);R(6,4,2,11,cl);R(18,4,2,11,cl);R(5,7,2,8,cl);R(19,7,2,8,cl);R(5,13,1,2,cd);R(20,13,1,2,cd);R(7,5,12,1,cd);
   R(7,2,12,1,'#1d1b33');R(7,4,12,1,'#1d1b33');P(6,3,'#1d1b33');P(19,3,'#1d1b33');P(9,1,'#ffffff');P(10,1,'#ffffff')}
  else if(o.hat==='bucket'){R(8,0,10,4,hc);R(5,4,16,2,hd);R(8,3,10,1,dk(hc,.15));P(10,1,hl);P(11,1,hl)}
  else{/* caps */R(7,1,12,5,hc);R(8,0,10,1,hc);R(18,5,5,2,hd);R(18,5,5,1,dk(hc,.4));P(9,1,hl);P(10,1,hl);R(12,2,2,2,'#ffffff');P(13,3,hl);R(6,6,2,2,hair)}
  /* omriss */
  let s='';for(let y=-1;y<=H;y++)for(let x=-1;x<=W;x++){const c=(g[y]||[])[x];if(c)s+=`<rect x="${x+1}" y="${y+1}" width="1.02" height="1.02" fill="${c}"${HLS.has(x+','+y)?' class="hl"':''}/>`;else if(((g[y]||[])[x-1])||((g[y]||[])[x+1])||((g[y-1]||[])[x])||((g[y+1]||[])[x]))s+=`<rect x="${x+1}" y="${y+1}" width="1.02" height="1.02" fill="#1d1b33"/>`}
  if(XK){const cx=(W+2)/2,cy=(H+2)/2+1;s=`<g class="kaura"><ellipse cx="${cx}" cy="${cy}" rx="${cx}" ry="${cy-1}" fill="#b26bff" opacity=".16"/><ellipse cx="${cx}" cy="${cy}" rx="${cx-3}" ry="${cy-4}" fill="#ffd23f" opacity=".13"/><ellipse cx="${cx}" cy="${TOP-2}" rx="11" ry="5" fill="#ffe98a" opacity=".18"/></g><g class="ksp"><path d="M2 6l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4L-1.4 9.4 1 8.4z" fill="#fff3a0"/><path d="M25 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="#e9d4ff"/><path d="M3 ${H-6}l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="#ff7af0"/></g>`+s+SPK.map(([x,y],k)=>`<g class="kl" style="animation-delay:${(k*0.23).toFixed(2)}s"><path d="M${x+1.5} ${y+TOP-.6}v4.2M${x-.6} ${y+TOP+1.5}h4.2" stroke="#fff6c2" stroke-width=".45" opacity=".8"/><rect x="${x+1}" y="${y+TOP+1}" width="1.02" height="1.02" fill="#fffbe0"/></g>`).join('')}
  return{s,w:W+2,h:H+2,x:XK}}
 const cache=new Map();
 function swap(sv){const o=decode(sv);if(!o){sv.classList.add('tr0');return}const key=JSON.stringify(o);let d=cache.get(key);if(!d){d=draw(o);cache.set(key,d)}
  sv.setAttribute('viewBox',`0 0 ${d.w} ${d.h}`);sv.innerHTML=d.s;sv.classList.add('tr2');sv.classList.toggle('krx',!!d.x)}
 const run=root=>{(root||document).querySelectorAll('svg[viewBox^="0 0 14 "]:not(.tr2):not(.tr0)').forEach(sv=>{try{swap(sv)}catch(e){sv.classList.add('tr0')}})};
 let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;run(document)})}).observe(document.body,{childList:true,subtree:true});run(document);
 window.PMTRAINER2={decode,draw};
})();

/* ===== Sikkerhetsnett for Sems matcha drage ===== */
(function(){
 const P=window.PMB;if(!P)return;const F=P.fn;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const mk=id=>({id:id||('mt'+Date.now().toString(36)),k:'mt',lv:100,xp:0,ev:2,from:'matcha',s:0});
 /* husk dragene du eier, og legg dem tilbake hvis de forsvant uten at Sem tok dem */
 function guard(){const s=P.S;if(!s||(P.db&&!P.ready))return;s.mons=Array.isArray(s.mons)?s.mons:[];
  /* Sems matcha drage er alltid nivå 100 */
  if(s.mons.some(m=>m&&m.k==='mt'&&m.lv!==100)){s.mons.forEach(m=>{if(m&&m.k==='mt')m.lv=100});F.saveS()}const own=s.mons.filter(m=>m&&m.k==='mt').map(m=>m.id);
  if(!Array.isArray(s.mtVault)){if(own.length){s.mtVault=own;F.saveS()}return}
  if(Array.isArray(GONE)&&GONE.length){const before=s.mtVault.length;s.mtVault=s.mtVault.filter(id=>!GONE.includes(id));if(s.mtVault.length!==before)F.saveS()}
  const miss=s.mtVault.filter(id=>!own.includes(id));if(miss.length){miss.forEach(id=>s.mons.push(mk(id)));F.saveS();F.toast('Sems matcha drage var borte på grunn av en feil, men er lagt tilbake i laget ditt.');try{F.render()}catch(e){}}
  const add=own.filter(id=>!s.mtVault.includes(id));if(add.length){s.mtVault=[...s.mtVault,...add];F.saveS()}}
 /* drager admin har tatt med vilje skal ikke komme tilbake */
 let GONE=[];async function gone(){const db=P.db,uid=P.uid;if(!db||!uid)return;try{const d=await db.doc('mtgone/'+uid).get();GONE=d.exists&&Array.isArray((d.data()||{}).ids)?d.data().ids:[]}catch(e){}}
 setTimeout(()=>gone().then(guard),2500);setInterval(()=>gone().then(guard),5000);
})();

/* ===== Monsterdex: riktig tekst for norrøne monstre ===== */
(function(){const P=window.PMB;const G=window.PM&&window.PM._;if(!P||!G||!G.SP)return;const SP=G.SP,TOP=P.TOP;
 const names={};Object.keys(SP).forEach(k=>{if(SP[k].norse)SP[k].n.forEach(n=>names[n]=k)});
 function fix(){document.querySelectorAll('#v-dex .dexc').forEach(c=>{const b=c.querySelector('b.px');const k=b&&names[b.textContent.trim()];if(!k)return;const sp=SP[k];c.classList.add('norse');c.querySelectorAll('.muted').forEach(m=>{if(/Finnes i butikken/.test(m.textContent))m.textContent=(sp.leg?'Legendarisk, svært sjelden':'Sjelden')+' i gresset: '+(TOP[sp.t2]?TOP[sp.t2].n:'')})})}
 const o=P.R.dex;if(o)P.R.dex=()=>{o();try{fix()}catch(e){}};
 let q=0;new MutationObserver(()=>{if(q||P.cur!=='dex')return;q=requestAnimationFrame(()=>{q=0;try{fix()}catch(e){}})}).observe(document.getElementById('v-dex')||document.body,{childList:true,subtree:true});
})();

/* ===== Sanntid på kartet: send din posisjon raskt og flytt andre spillere jevnt ===== */
(function(){
 const P=window.PMB;if(!P)return;
 let last='',sentAt=0,pend=null;
 const S=()=>P.S||{};
 /* send egen posisjon når du flytter deg (gå eller ri) */
 function push(force){const db=P.db,uid=P.uid;if(!db||!uid||!P.ready)return;const s=S(),p=s.pos||{};const ride=s.ride&&(s.mons||[]).some(m=>m&&m.k==='mt')?1:0;const key=[s.reg||'start',p.x,p.y,ride].join('|');if(key===last&&!force)return;
  const now=Date.now();if(now-sentAt<220){clearTimeout(pend);pend=setTimeout(()=>push(),230);return}sentAt=now;last=key;
  try{db.doc('profiles/'+uid).update({reg:s.reg||'start',px:+p.x,py:+p.y,ride,mv:now,last:now}).catch(()=>{/* ny spiller uten profil ennå: lag den */try{if(typeof heartbeat==='function')heartbeat()}catch(e){}})}catch(e){}}
 setInterval(()=>{if(P.cur==='kart'&&document.visibilityState==='visible')push()},150);
 /* lytt på alle profiler i sanntid */
 let sub=null,PL={};
 function start(){const db=P.db;if(!db||sub||!P.ready||!db.collection('profiles').onSnapshot)return;sub=db.collection('profiles').onSnapshot(sn=>{const o={};sn.docs.forEach(d=>o[d.id]=d.data()||{});PL=o;apply()},()=>{sub=null})}
 setInterval(start,3000);setTimeout(start,3500);
 /* raske posisjoner fra appen (bare spillere som nettopp flyttet seg) */
 addEventListener('pm-pos',e=>{const pos=e.detail&&e.detail.pos;if(!pos)return;Object.keys(pos).forEach(id=>{const o=PL[id];if(o&&(+pos[id].mv||0)>(+o.mv||0))PL[id]=Object.assign({},o,pos[id])});try{apply()}catch(err){}});
 const dragon=()=>window.PMDRAGON_INNER?`<g class="othdr" transform="translate(-9,5)"><svg width="44" height="40.6" viewBox="0 0 26 24" class="mtdr" shape-rendering="crispEdges">${window.PMDRAGON_INNER}</svg></g>`:'';
 function apply(){if(P.cur!=='kart')return;try{ghosts()}catch(e){}const g=document.getElementById('others');if(!g)return;const cur=S().reg||'start';
  g.querySelectorAll('.oth').forEach(el=>{const o=PL[el.dataset.id];if(!o)return;if((o.reg||'start')!==cur){el.style.opacity='0';return}el.style.opacity='';
   const x=(+o.px||0)*32+3,y=(+o.py||0)*32+1,tr=`translate(${x}px,${y}px)`;if(el.style.transform!==tr){el.classList.add('live');el.style.transform=tr;clearTimeout(el._t);el.classList.add('walking');el._t=setTimeout(()=>el.classList.remove('walking'),420)}
   const has=el.querySelector('.othdr');if(o.ride&&!has){el.insertAdjacentHTML('afterbegin',dragon());el.classList.add('riding')}else if(!o.ride&&has){has.remove();el.classList.remove('riding')}})}
 /* spillere som har gått til menyen eller lagt bort telefonen: vis dem videre der de stod, litt gjennomsiktige */
 const IDLE=30*60000,esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function ghosts(){if(P.cur!=='kart')return;const g=document.getElementById('others');if(!g)return;const uid=P.uid,cur=S().reg||'start',now=Date.now(),want={};
  Object.entries(PL).forEach(([id,o])=>{if(id===uid)return;const age=now-(+o.last||0);if(age<60000||age>IDLE||(o.reg||'start')!==cur||!Number.isFinite(+o.px))return;want[id]=o});
  g.querySelectorAll('.oth.idle').forEach(el=>{if(!want[el.dataset.id])el.remove()});
  Object.entries(want).forEach(([id,o])=>{if(g.querySelector(`.oth[data-id="${CSS.escape(id)}"]:not(.idle)`))return;let el=g.querySelector(`.oth.idle[data-id="${CSS.escape(id)}"]`);const tr=`translate(${(+o.px||0)*32+3}px,${(+o.py||0)*32+1}px)`;
   if(!el){let t='';try{t=window.PM._.trainer(1.9,o.o,window.PM._.admUid(id))}catch(e){}const mins=Math.max(2,Math.round((now-(+o.last||0))/60000));g.insertAdjacentHTML('beforeend',`<g class="oth idle" data-act="othTap" data-id="${esc(id)}" style="transform:${tr}"><ellipse cx="13" cy="27" rx="10" ry="3" fill="rgb(0 0 0/.18)"/>${o.ride?dragon():''}<g>${t}</g><text class="m-nm" x="13" y="-2" text-anchor="middle">💤 ${esc(String(o.name||'Trener').slice(0,16))}</text><title>Borte i ${mins} min</title></g>`)}else el.style.transform=tr})}
 setInterval(()=>{try{ghosts()}catch(e){}},5000);
 /* når kartet tegnes på nytt, legg på sanntidsdata med en gang */
 const o=P.R.kart;if(o)P.R.kart=()=>{o();try{apply();push(true)}catch(e){}};
 new MutationObserver(()=>{try{apply()}catch(e){}}).observe(document.getElementById('v-kart')||document.body,{childList:true,subtree:true});
})();

/* ===== Styring: piltaster på PC, trykk på skjermen på mobil ===== */
(function(){
 const P=window.PMB;const G=window.PM&&window.PM._;if(!P||!G||!G.REG)return;const A=P.ACT,F=P.fn,REG=G.REG;
 const mq=matchMedia('(hover:none) and (pointer:coarse)');const touch=()=>mq.matches;
 const setCls=()=>document.documentElement.classList.toggle('pc-input',!touch());setCls();try{mq.addEventListener('change',setCls)}catch(e){}
 const tile=(x,y)=>{const s=P.S||{};return((REG[s.reg||'start']||REG.start).map[y]||'')[x]||'t'};
 let warned=0;
 {const o=A.mapClick;A.mapClick=(b,e,...r)=>{if(touch())return o&&o(b,e,...r);
  /* PC: klikk på hus og piler er lov, men ikke å flytte seg ved å klikke */
  const rc=b.getBoundingClientRect(),x=Math.floor((e.clientX-rc.left)/rc.width*16),y=Math.floor((e.clientY-rc.top)/rc.height*10),c=tile(x,y);
  if(/[A-Z]/.test(c)&&c!=='W'||'<>^_&'.includes(c))return o&&o(b,e,...r);
  /* Sindre Lorentzen i Startbyen kan alltid trykkes på */
  {const g=window.PM&&window.PM._&&window.PM._.gun,s=P.S||{};if(g&&(s.reg||'start')==='start'&&x===g.x&&y===g.y)return o&&o(b,e,...r)}
  /* innredning av eget hus: klikk i rommet for å sette ut eller fjerne møbler */
  if(document.querySelector('#v-kart .housebox [data-act="hDone"]'))return o&&o(b,e,...r);
  if(Date.now()-warned>4000){warned=Date.now();F.toast('På PC går du med piltastene (eller WASD).')}}}
 {const o=A.mv;A.mv=(b,...r)=>{if(!touch())return;return o&&o(b,...r)}}
 /* riktig hjelpetekst for enheten */
 function help(){const v=document.getElementById('v-kart');if(!v)return;v.querySelectorAll('.box.gbw p').forEach(p=>{if(/^Gå med piltastene/.test(p.textContent)&&!p.dataset.fx){p.dataset.fx=1;p.textContent=(touch()?'Trykk på kartet der du vil gå, eller bruk pilknappene. ':'Gå med piltastene (eller WASD). ')+'Monstrene gjemmer seg i det høye gresset. Gå inn i et hus, eller trykk på det, for å bytte modus. Pilene i kanten tar deg til andre regioner. Andre spillere som er pålogget, ser du på kartet. Trykk på dem for å se hva de har.'}})}
 const o=P.R.kart;if(o)P.R.kart=()=>{o();try{help()}catch(e){}};
 new MutationObserver(()=>{if(P.cur==='kart')try{help()}catch(e){}}).observe(document.getElementById('v-kart')||document.body,{childList:true,subtree:true});
})();

/* ===== Admin: kurv med flere handlinger på en gang, og bare ta det spilleren faktisk har ===== */
(function(){
 const P=window.PMB;const G=window.PM&&window.PM._;if(!P||!G)return;const F=P.fn,A=P.ACT,SP=G.SP||{};
 const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const isAdm=()=>!!document.querySelector('#tabs [data-tab="admin"]');
 /* 1) hver spiller deler hva de har, så admin bare kan ta ting som finnes */
 let invKey='';function pubInv(){const db=P.db,uid=P.uid,s=P.S;if(!db||!uid||!P.ready||!s)return;const d={w:Array.isArray(s.wardrobe)?s.wardrobe.slice(0,200):[],cars:Array.isArray(s.cars)?s.cars.slice(0,50):[],items:s.items&&typeof s.items==='object'?s.items:{},mons:(Array.isArray(s.mons)?s.mons:[]).filter(m=>m&&m.k).slice(0,200).map(m=>({id:m.id,k:m.k,ev:m.ev|0,lv:m.lv|0,s:m.s?1:0,from:m.from||''})),name:String(s.name||'Trener').slice(0,16),o:(()=>{const o=s.outfit&&typeof s.outfit==='object'?s.outfit:{hat:'cap-r',shirt:'sk-b',acc:'none'};const r={};['hat','shirt','acc','mouth','bling'].forEach(t=>{if(typeof o[t]==='string')r[t]=o[t].slice(0,40)});return r})()};const k=JSON.stringify(d);if(k===invKey)return;invKey=k;try{db.doc('inv/'+uid).set({...d,at:Date.now()})}catch(e){}}
 setInterval(pubInv,15000);setTimeout(pubInv,6000);
 let INV={},invAt=0,invBusy=false;
 async function loadInv(force){const db=P.db;if(!db||invBusy||(!force&&Date.now()-invAt<12000))return;invBusy=true;try{const r=await db.collection('inv').get();const o={};r.docs.forEach(d=>o[d.id]=d.data()||{});INV=o;invAt=Date.now()}catch(e){}invBusy=false;decorate()}
 /* 2) kurven: samle handlinger fra alle fanene og utfør alt samtidig */
 const CART=[];let TM=new Set();
 const pname=id=>{const l=document.querySelector(`.abp input[data-abto="${CSS.escape(id)}"]`);const b=l&&l.closest('.abp').querySelector('b');return b?b.textContent.replace(' (deg)',''):(INV[id]&&INV[id].name)||'Spiller'};
 function label(g,box){const t=k=>{const el=box&&box.querySelector(`.abtile[data-k="${CSS.escape(k)}"] b`);return el?el.textContent:k.split(':')[1]};const it=id=>{const el=box&&box.querySelector(`.abItN[data-id="${CSS.escape(id)}"]`);const b=el&&el.closest('.abit').querySelector('b');return b?b.textContent:id};
  switch(g.kind){case'coins':return(g.n<0?'ta ':'gi ')+Math.abs(g.n)+' mynter';case'coinsSet':return'sett myntene til '+g.n;case'xp':return(g.n<0?'ta ':'gi ')+Math.abs(g.n)+' XP';case'xpSet':return'sett XP til '+g.n;case'cheatStamp':return'gi juksestempel 🚨';case'pts':return(g.n<0?'ta ':'gi ')+Math.abs(g.n)+' poeng';case'ptsSet':return'sett poeng til '+g.n;case'mon':return'gi '+((SP[g.id]||{}).n||[g.id])[0]+' nv. '+g.n;case'cl':return'gi '+t('cl:'+g.id);case'clTake':return'ta '+t('cl:'+g.id);case'car':return'gi '+t('car:'+g.id);case'carTake':return'ta '+t('car:'+g.id);case'item':return'gi '+g.n+' × '+it(g.id);case'itemTake':return'ta '+g.n+' × '+it(g.id);case'itemsTake':return'ta alle gjenstandene';case'clTakeAll':return'ta alle klærne';case'monTake':return'ta beste monster';case'monTakeId':return'ta '+(g.nm||'monster');case'remind':return'påminnelse';default:return g.kind}}
 /* «ta»-handlinger sendes bare til spillere som faktisk har tingen, og aldri mer enn de har */
 const NOCL=['','hat-none','sk-none','none','mouth-none','bling-none'];
 const worn=p=>{const o=(INV[p]||{}).o||{};return Object.values(o).filter(id=>typeof id==='string'&&!NOCL.includes(id)&&!/^hud-/.test(id))};
 const ownsCl=(p,id)=>{const v=INV[p]||{};return(Array.isArray(v.w)&&v.w.includes(id))||worn(p).includes(id)};
 /* gratis-/spesialklær som ikke står i rutenettet, men som noen kan ha på seg */
 const XCL={'cap-r':['hat','Rød caps'],'sk-b':['shirt','Blå jakke'],'sk-angel':['shirt','Englekjortel (admin)'],'wings':['acc','Englevinger (admin)'],'kappe-champ':['acc','Mesterkappe (slo Sem)'],'sjeik-hat':['hat','Sjeik-hodeplagg (admin)'],'sjeik':['shirt','Sjeik-kappe (admin)']};
 const MIR={};
 let SKIP=0;function adjust(pid,g){const v=INV[pid];if(!v)return g;const has=a=>Array.isArray(a)?a:[];const ms=has(v.mons).filter(m=>!m.s&&m.from!=='start');
  switch(g.kind){case'clTake':return ownsCl(pid,g.id)?g:null;case'carTake':return has(v.cars).includes(g.id)?g:null;
   case'itemTake':{const o=+((v.items||{})[g.id])||0;return o>0?{...g,n:Math.min(+g.n||0,o)}:null}
   case'itemsTake':return Object.values(v.items||{}).some(n=>+n>0)?g:null;case'clTakeAll':return has(v.w).length||has(v.cars).length||worn(pid).length?g:null;
   case'monTake':return ms.length?g:null;case'monTakeId':return ms.some(m=>m.id===g.mid)?g:null;default:return g}}
 async function capture(box,fn,into){const db=P.db;if(!db)return 0;const orig=db.collection;let n=0;const tgt=into||CART;db.collection=function(path){if(typeof path==='string'&&path.startsWith('gifts/')){const pid=path.split('/')[1];return{add:async doc=>{let g={...doc};delete g.from;delete g.at;g=adjust(pid,g);if(!g){SKIP++;return{}}tgt.push({pid,g,label:label(g,box)});n++;return{}}}}return orig.apply(this,arguments)};try{await fn()}finally{db.collection=orig}return n}
 const takeTab=box=>{const tab=((box.querySelector('.abtabs .btn.em')||{}).textContent||'').trim(),m=((box.querySelector('.abmode .btn.em')||{}).textContent||'').trim();return tab==='Ta bort'||((tab==='Klær og biler'||tab==='Gjenstander'||tab==='Monstre')&&/^Ta/.test(m))};
 const skipMsg=()=>{const s=SKIP;SKIP=0;return s?` ${s} ble hoppet over fordi spilleren ikke har det.`:''};
 A.cartAdd=async b=>{const sc=b.dataset.sc,box=document.querySelector(`.actbox[data-sc="${CSS.escape(sc)}"]`);if(!box)return;const go=box.querySelector('[data-act="abGo"]');let n=0;
  const tab=(box.querySelector('.abtabs .btn.em')||{}).textContent||'';
  if(tab.trim()==='Admin-rolle'){F.toast('Admin-rollen kan ikke legges i kurven. Bruk «Utfør» for den.');return}
  SKIP=0;await loadInv(true);if(go&&!go.disabled)n+=await capture(box,()=>ORIG_GO(go));
  n+=addTM();const sk=skipMsg();if(!n){F.toast(sk?'Ingen av de valgte spillerne har dette.':'Velg spiller og hva som skal skje først.');drawCart();return}setTimeout(()=>F.toast(`Lagt i kurven: ${n} handling${n===1?'':'er'}.${sk} Velg mer, eller trykk «Utfør alt».`),30);drawCart()};
 /* vanlig «Utfør» på en ta-fane går også gjennom sjekken */
 {const _s=A.abSel,_t=A.abTab;A.abSel=b=>{const sc=b.dataset.sc,k=b.dataset.k;const m=MIR[sc]=MIR[sc]||new Set();m.has(k)?m.delete(k):m.add(k);return _s(b)};A.abTab=b=>{delete MIR[b.dataset.sc];return _t(b)}}
 const ORIG_GO0=A.abGo;const ORIG_GO=b=>{const sc=b.dataset.sc;return Promise.resolve(ORIG_GO0(b)).finally(()=>{delete MIR[sc]})};A.abGo=async b=>{const box=b.closest('.actbox');/* «Utfør alt»: først kurven og valgte monstre i «Ta bort», så det som er valgt i fanen nå */if(box&&P.db&&(CART.length||TM.size)){const only=b.dataset.tmOnly==='1'||b.dataset.cartOnly==='1';addTM();const list=CART.splice(0);b.disabled=true;if(list.length)await runItems(list);if(only){drawCart();decorate();return}}
  if(!box||!takeTab(box)||!P.db)return ORIG_GO(b);/* fersk oversikt over hva spillerne har, ellers kan noe de nettopp fikk bli hoppet over */await loadInv(true);const tmp=[];SKIP=0;await capture(box,()=>ORIG_GO(b),tmp);const sk=skipMsg();if(!tmp.length){setTimeout(()=>F.toast('Ingen av de valgte spillerne har dette. Ingenting ble tatt.'),30);return}await runItems(tmp,sk)};
 function addTM(){let n=0;TM.forEach(key=>{const[pid,mid]=key.split('|');const m=((INV[pid]||{}).mons||[]).find(x=>x.id===mid);if(!m)return;CART.push({pid,g:{kind:'monTakeId',mid,k:m.k,nm:((SP[m.k]||{}).n||[m.k])[m.ev|0]||m.k},label:'ta '+(((SP[m.k]||{}).n||[m.k])[m.ev|0]||m.k)+' nv. '+m.lv});n++});TM=new Set();return n}
 A.cartDel=b=>{CART.splice(+b.dataset.i,1);drawCart()};A.cartClear=()=>{CART.length=0;drawCart()};
 A.cartRun=async b=>{if(!CART.length)return;b.disabled=true;const list=CART.splice(0);await runItems(list)};
 async function runItems(LIST,extra){const db=P.db,uid=P.uid;if(!db||!LIST.length)return;const note=(document.querySelector('.actbox .abMsg')||{}).value||'';let i=0,done=0;const gone={};
  for(const it of LIST){try{await db.collection('gifts/'+it.pid+'/g').add({...it.g,note:(it.g.note||note).slice(0,2000),from:uid,at:Date.now()+i++});done++;if(it.g.kind==='monTakeId'&&it.g.k==='mt')(gone[it.pid]=gone[it.pid]||[]).push(it.g.mid)}catch(e){}}
  for(const[pid,ids]of Object.entries(gone)){try{const d=await db.doc('mtgone/'+pid).get();const old=d.exists&&Array.isArray((d.data()||{}).ids)?d.data().ids:[];await db.doc('mtgone/'+pid).set({ids:[...new Set([...old,...ids])].slice(-50),at:Date.now()})}catch(e){}}
  const ppl=new Set(LIST.map(x=>x.pid)).size;setTimeout(()=>F.toast(`Utført: ${done} handling${done===1?'':'er'} for ${ppl} spiller${ppl===1?'':'e'}.${extra||''}`),30);drawCart();setTimeout(()=>loadInv(true),4000)};
 function cartHtml(){if(!CART.length)return`<div class="cartbox empty"><b>🧺 Kurv</b><span class="muted">Velg noe i en fane og trykk «Legg i kurven». Bytt fane og legg til mer. Til slutt trykker du «Utfør alt».</span></div>`;
  const by={};CART.forEach((x,i)=>{(by[x.pid]=by[x.pid]||[]).push([x,i])});
  return`<div class="cartbox"><div class="row" style="justify-content:space-between"><b>🧺 Kurv · ${CART.length} handling${CART.length===1?'':'er'}</b><span class="row"><button class="btn ghost" data-act="cartClear">Tøm</button></span></div>${Object.entries(by).map(([pid,l])=>`<div class="cartp"><b>${esc(pname(pid))}</b><div class="cartl">${l.map(([x,i])=>`<span class="cartit">${esc(x.label)}<button data-act="cartDel" data-i="${i}" aria-label="Fjern">✕</button></span>`).join('')}</div></div>`).join('')}</div>`}
 /* kurven: én knapp, «Utfør alt», utfører kurven og det som er valgt i fanen */
 function drawCart(){document.querySelectorAll('.actbox').forEach(box=>{const go=box.querySelector('[data-act="abGo"]');if(!go)return;let c=box.querySelector('.cartwrap');if(!c){go.insertAdjacentHTML('beforebegin',`<button class="btn ghost cartadd" data-act="cartAdd" data-sc="${esc(box.dataset.sc)}">➕ Legg i kurven</button><div class="cartwrap"></div>`);c=box.querySelector('.cartwrap')}c.innerHTML=cartHtml();
  if(CART.length&&go.disabled){go.disabled=false;go.dataset.cartOnly='1'}else if(!CART.length&&go.dataset.cartOnly){delete go.dataset.cartOnly;go.disabled=true}
  /* «Utfør alt for Hevar og Malla»: alle som får noe, fra kurven og fra det som er valgt nå */
  const ppl=[...new Set([...CART.map(x=>x.pid),...(go.dataset.cartOnly?[]:chosen(box))])].map(pname),who=ppl.length>3?ppl.slice(0,3).join(', ')+` og ${ppl.length-3} til`:ppl.length>1?ppl.slice(0,-1).join(', ')+' og '+ppl[ppl.length-1]:ppl[0]||'';
  go.textContent=who?'Utfør alt for '+who:'Utfør alt'})}
 /* 3) vis bare det de valgte spillerne har når du skal ta noe */
 const chosen=box=>[...box.querySelectorAll('.abp input[data-abto]:checked')].map(i=>i.dataset.abto);
 function decorate(){document.querySelectorAll('.actbox').forEach(box=>{const ids=chosen(box);const modeTxt=((box.querySelector('.abmode .btn.em')||{}).textContent||'').trim();const tab=((box.querySelector('.abtabs .btn.em')||{}).textContent||'').trim();const body=box.querySelector('.abbody');if(!body)return;
   body.querySelectorAll('.abhas,.abnone,.montake,.abx').forEach(e=>e.remove());body.querySelectorAll('.abtile.abhide').forEach(e=>e.classList.remove('abhide'));
   const known=ids.filter(id=>INV[id]);
   if(tab==='Klær og biler'&&/^Ta/.test(modeTxt)){if(!ids.length){body.insertAdjacentHTML('afterbegin','<p class="abnone">Velg spilleren(e) først, så ser du hva de har.</p>');return}
    const grid=body.querySelector('.abgrid'),sc=box.dataset.sc,mir=MIR[sc]=MIR[sc]||new Set();
    if(grid){const have=new Set([...grid.querySelectorAll('.abtile[data-k]')].map(t=>t.dataset.k));const extra=[...new Set(known.flatMap(worn))].filter(id=>!have.has('cl:'+id));
     grid.insertAdjacentHTML('afterbegin',extra.map(id=>{const x=XCL[id]||['hat',id];let img='';try{img=G.trainer(2.6,{hat:'hat-none',shirt:'sk-none',acc:'none',[x[0]]:id})}catch(e){}return`<button class="abtile abx${mir.has('cl:'+id)?' on':''}" data-act="abSel" data-k="cl:${esc(id)}" data-sc="${esc(sc)}"><span class="spr">${img}</span><b>${esc(x[1])}</b><small>${x[0]==='hat'?'Hodeplagg':x[0]==='shirt'?'Overdel':'Tilbehør'}</small></button>`}).join(''))}
    let shown=0;body.querySelectorAll('.abtile[data-k]').forEach(t=>{if(t.dataset.k.startsWith('take:')){shown++;return}const[k,id]=t.dataset.k.split(':');const who=known.filter(p=>k==='car'?(INV[p].cars||[]).includes(id):ownsCl(p,id));if(!who.length&&known.length===ids.length){t.classList.add('abhide');if(t.classList.contains('on')){const k_=t.dataset.k;setTimeout(()=>{const x=box.isConnected&&box.querySelector(`.abtile.on[data-k="${CSS.escape(k_)}"]`);if(x)x.click()},0)}}else{shown++;if(who.length){const on=who.filter(p=>k!=='car'&&worn(p).includes(id));t.insertAdjacentHTML('beforeend',`<small class="abhas">har: ${esc(who.map(p=>pname(p)+(on.includes(p)?' (på)':'')).join(', ').slice(0,48))}</small>`)}}});
    if(!shown)body.insertAdjacentHTML('afterbegin','<p class="abnone">De valgte spillerne har ingen klær eller biler som kan tas.</p>');if(known.length<ids.length)body.insertAdjacentHTML('afterbegin','<p class="abnone">Henter hva noen av spillerne har …</p>')}
   if(tab==='Gjenstander'&&/^Ta/.test(modeTxt))body.querySelectorAll('.abItN').forEach(inp=>{const id=inp.dataset.id;const tot=known.map(p=>+((INV[p].items||{})[id])||0);const mx=tot.length?Math.max(...tot):0;inp.max=String(mx);if(known.length===ids.length&&ids.length){inp.disabled=mx===0;if(+inp.value>mx){inp.value=String(mx);inp.dispatchEvent(new Event('input',{bubbles:true}))}}inp.closest('.abit').insertAdjacentHTML('beforeend',`<small class="abhas">${known.length?'har: '+known.map(p=>pname(p)+' '+(+((INV[p].items||{})[id])||0)).join(', '):'velg spiller'}</small>`)});
   if(tab==='Ta bort'||tab==='Monstre'&&/^Ta/.test(modeTxt)){if(!ids.length){body.insertAdjacentHTML('beforeend','<div class="montake"><p class="abnone">Velg spilleren(e) for å se monstrene de har.</p></div>');return}
    const html=known.map(p=>{const ms=(INV[p].mons||[]).filter(m=>!m.s&&m.from!=='start');return`<div class="mtp"><b>${esc(pname(p))}</b>${ms.length?`<div class="abgrid">${ms.map(m=>{const key=p+'|'+m.id,nm=((SP[m.k]||{}).n||[m.k])[m.ev|0]||m.k;let img='';try{img=G.sprite(m.k,m.ev|0,2.4)}catch(e){}return`<button class="abtile${TM.has(key)?' on':''}" data-act="tmSel" data-key="${esc(key)}"><span class="spr">${img}</span><b>${esc(nm)}</b><small>nv. ${m.lv|0}</small></button>`}).join('')}</div>`:'<p class="muted">Ingen monstre som kan tas (startmonsteret er alltid trygt).</p>'}</div>`}).join('');
    body.insertAdjacentHTML('beforeend',`<div class="montake"><p class="abh">Ta bestemte monstre</p>${html||'<p class="abnone">Henter monstrene …</p>'}${TM.size?`<p class="muted">${TM.size} monster${TM.size===1?'':'e'} valgt. Trykk «Utfør alt».</p>`:''}</div>`);/* monstre alene er nok til å utføre */const go=box.querySelector('[data-act="abGo"]');if(go){if(TM.size&&go.disabled){go.disabled=false;go.dataset.tmOnly='1'}else if(!TM.size)delete go.dataset.tmOnly}}})}
 /* skjemaet slår av knappen når fanen er tom; med noe i kurven skal den fortsatt kunne trykkes */
 document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('.actbox'))setTimeout(drawCart,0)});
 A.tmSel=b=>{const k=b.dataset.key;TM.has(k)?TM.delete(k):TM.add(k);b.classList.toggle('on',TM.has(k));decorate()};
 A.tmNow=async b=>{const at=CART.length;const n=addTM();if(!n)return;b.disabled=true;const list=CART.splice(at,n);drawCart();await runItems(list)};
 /* 4) koble til fanene */
 function hook(){if(!isAdm())return;loadInv();drawCart();decorate()}
 ['admin','spiller'].forEach(k=>{const o=P.R[k];if(o)P.R[k]=()=>{o();try{hook()}catch(e){console.error(e)}}});
 document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('.abp input[data-abto]'))setTimeout(()=>{loadInv(true)},50)});
 document.addEventListener('input',e=>{const t=e.target;if(!t.matches||!t.matches('.abItN')||t.max===''||t.max==='50')return;const box=t.closest('.actbox');if(!box||!takeTab(box))return;const mx=+t.max;if(+t.value>mx)t.value=String(mx);if(+t.value<0)t.value='0'},true);
})();

/* ===== Kontoret: «Månedens ansatt» er alltid nr. 1 på topplisten ===== */
(function(){
 const P=window.PMB;if(!P)return;const G=()=>(window.PM&&window.PM._)||{};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const inOffice=()=>P.cur==='kart'&&((P.S||{}).reg||'start')==='kontor';
 let key='';
 function put(){if(!inOffice())return;const T=window.PMTOP;if(!T)return;if(!T.at||Date.now()-T.at>60000){T.load();if(!T.at)return}
  const r=T.top();const svg=document.querySelector('#v-kart svg.mp');if(!svg)return;svg.querySelectorAll('text').forEach(t=>{if(!t.closest('.motm')&&/Månedens ansatt/.test(t.textContent))t.style.display='none'});
  const nm=r?r.name:'Ingen ennå',k=JSON.stringify([nm,r&&r.o,r&&r.pts]);let g=svg.querySelector('.motm');
  if(g&&g.dataset.k===k)return;if(g)g.remove();
  let tr='';try{tr=r&&G().trainer?G().trainer(1,r.o,!!(G().admUid&&G().admUid(r.id))):''}catch(e){}tr=tr.replace('<svg','<svg x="214" y="5" width="20" height="23"');
  const short=nm.length>10?nm.slice(0,9)+'…':nm;
  svg.insertAdjacentHTML('beforeend',`<g class="motm" data-k="${esc(k)}" pointer-events="none"><rect x="207" y="1" width="66" height="30" rx="2" fill="#ffc92e" stroke="#1d1b33" stroke-width="2"/><rect x="210" y="4" width="60" height="24" fill="#2a2d44"/><rect x="211" y="5" width="26" height="22" fill="#f4e7c4"/>${tr}<text x="254" y="11" font-size="4.2" text-anchor="middle" fill="#ffd23f" font-family="'Press Start 2P',monospace">MÅNEDENS</text><text x="254" y="16.5" font-size="4.2" text-anchor="middle" fill="#ffd23f" font-family="'Press Start 2P',monospace">ANSATT</text><text x="254" y="24" font-size="4.6" text-anchor="middle" fill="#fff" font-weight="700" font-family="Inter,sans-serif">${esc(short)}</text><path class="motmstar" d="M240 2.5l1 2.2 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3z" fill="#fff6c2" stroke="#1d1b33" stroke-width=".5"/></g>`);
  const box=document.querySelector('#v-kart .kontorbox');let line=document.querySelector('#v-kart .motmline');
  const txt=r?`🏆 Månedens ansatt: <b>${esc(nm)}</b>, nr. 1 på topplisten${r.me?' (det er deg!)':''}.`:'🏆 Månedens ansatt: ingen ennå. Svar riktig for å komme øverst på topplisten.';
  if(box){if(!line){box.insertAdjacentHTML('afterend','<p class="motmline"></p>');line=document.querySelector('#v-kart .motmline')}line.innerHTML=txt}}
 {const o=P.R.kart;if(o)P.R.kart=(...a)=>{const r=o(...a);try{put()}catch(e){}return r}}
 window.addEventListener('pmtop',()=>{try{put()}catch(e){}});
 setInterval(()=>{if(inOffice()&&!document.querySelector('#v-kart svg.mp .motm'))try{put()}catch(e){}},1000);
})();

/* ===== Rabalder: tydelig barmeny + VIP-avdeling (nr. 1 på topplisten bestemmer gjestelisten, admin kommer alltid inn) ===== */
(function(){
 const P=window.PMB;const G=window.PM&&window.PM._;if(!P||!G||!G.REG||!G.REG.rabalder)return;const F=P.fn,R0=G.REG.rabalder;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const isAdm=()=>!!document.querySelector('#tabs [data-tab="admin"]');
 const here=()=>P.cur==='kart'&&((P.S||{}).reg||'start')==='rabalder';
 const pos=()=>{const p=(P.S||{}).pos;return p?{x:+p.x,y:+p.y}:{x:7,y:8}};
 const VIPT=[[12,1],[12,2],[13,2],[14,2]],inVip=(x,y)=>x>=12&&x<=14&&y>=1&&y<=2;
 const ORIG=R0.map.slice();let VIP={uids:[]},vipAt=0;
 const top=()=>{try{return window.PMTOP&&window.PMTOP.top()}catch(e){return null}};
 const amTop=()=>{const t=top();return !!(t&&t.me)};
 const allowed=()=>isAdm()||amTop()||VIP.uids.includes(P.uid);
 /* for dem som ikke står på listen er VIP-rutene stengt (kan ikke gås på) */
 function walk(){const ok=allowed();const rows=ORIG.slice();if(!ok)VIPT.forEach(([x,y])=>{rows[y]=rows[y].slice(0,x)+'v'+rows[y].slice(x+1)});for(let y=0;y<rows.length;y++)R0.map[y]=rows[y];
  const p=pos();if(!ok&&inVip(p.x,p.y)&&((P.S||{}).reg)==='rabalder'){P.S.pos={x:12,y:3};F.saveS();F.toast('Du står ikke lenger på VIP-listen og ble fulgt ut.');window.__pmAct=Date.now();F.render()}}
 async function loadVip(){const db=P.db;if(!db)return;try{const d=await db.doc('vip/list').get();const v=d.exists?d.data()||{}:{};VIP={uids:Array.isArray(v.uids)?v.uids.filter(x=>typeof x==='string').slice(0,60):[],by:v.by,at:v.at}}catch(e){}vipAt=Date.now();walk();draw()}
 async function setVip(id,on){const db=P.db;if(!db||!(amTop()))return;const s=new Set(VIP.uids);on?s.add(id):s.delete(id);VIP.uids=[...s];try{await db.doc('vip/list').set({uids:VIP.uids,by:P.uid,at:Date.now()})}catch(e){F.toast('Kunne ikke lagre gjestelisten.')}draw()}
 P.ACT.vipSet=b=>setVip(b.dataset.id,b.dataset.on==='1');
 /* tegning av VIP-hjørnet på kartet */
 function art(svg){if(svg.querySelector('.vipzone'))return;const T=32;
  let o=`<g class="vipzone" pointer-events="none"><rect x="${12*T}" y="${T}" width="${3*T}" height="${2*T}" fill="#3a0f2e"/><rect x="${12*T+3}" y="${T+3}" width="${3*T-6}" height="${2*T-6}" fill="none" stroke="#ffc92e" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  for(let i=0;i<3;i++)o+=`<rect x="${(12+i)*T+2}" y="${2*T+2}" width="${T-4}" height="${T-4}" fill="${i%2?'#4a1640':'#55194a'}"/>`;
  o+=`<rect x="${13*T+2}" y="${T+6}" width="${2*T-4}" height="20" rx="5" fill="#7a1f5a" stroke="#1d1b33" stroke-width="2"/><rect x="${13*T+2}" y="${T+6}" width="${2*T-4}" height="7" rx="3" fill="#a8327e"/>`;
  o+=`<rect x="${12*T+4}" y="${T+8}" width="${T-8}" height="18" fill="#2a1a10" stroke="#1d1b33" stroke-width="2"/><rect x="${12*T+4}" y="${T+8}" width="${T-8}" height="4" fill="#ffc92e"/><rect x="${12*T+9}" y="${T+1}" width="3" height="8" fill="#3e9a43"/><rect x="${12*T+15}" y="${T}" width="3" height="9" fill="#e0a800"/><rect x="${12*T+21}" y="${T+2}" width="3" height="7" fill="#c43b4b"/>`;
  /* tau og stolper */
  const post=(x,y)=>`<rect x="${x-2}" y="${y-10}" width="4" height="12" fill="#ffc92e" stroke="#1d1b33" stroke-width="1"/><circle cx="${x}" cy="${y-11}" r="3" fill="#ffe98a" stroke="#1d1b33" stroke-width="1"/>`;
  o+=`<path d="M${12*T} ${3*T-2} Q ${13.5*T} ${3*T+8} ${15*T-2} ${3*T-2}" fill="none" stroke="#c2185b" stroke-width="3"/><path d="M${12*T} ${T+4} Q ${12*T-6} ${2*T} ${12*T} ${3*T-2}" fill="none" stroke="#c2185b" stroke-width="3"/>`+post(12*T,3*T)+post(15*T-2,3*T)+post(12*T,T+6);
  o+=`<rect x="${12*T+14}" y="${3*T+6}" width="44" height="12" rx="3" fill="#1d1b33" stroke="#ffc92e" stroke-width="1.5"/><text x="${12*T+36}" y="${3*T+15}" font-size="7" text-anchor="middle" fill="#ffd23f" font-family="'Press Start 2P',monospace">VIP</text></g>`;
  const others=svg.querySelector('#others')||svg.querySelector('#trn');if(others)others.insertAdjacentHTML('beforebegin',o);else svg.insertAdjacentHTML('beforeend',o)}
 /* barmeny som spretter opp over kartet når du står ved disken */
 function sheet(){const wrap=document.querySelector('#v-kart .mapwrap');let sh=document.getElementById('barSheet');const src=document.querySelector('#v-kart .rabbox .drinks');
  if(!here()||!wrap||!src){if(sh)sh.remove();return}
  const p=pos(),vip=inVip(p.x,p.y);if(!sh){wrap.style.position='relative';wrap.insertAdjacentHTML('beforeend',`<div id="barSheet" class="barsheet" role="dialog" aria-label="Barmeny"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><b class="bsT"></b><button class="btn ghost bsX" aria-label="Lukk">✕</button></div><div class="bsD drinks"></div></div>`);sh=document.getElementById('barSheet');sh.querySelector('.bsX').onclick=()=>{sh.dataset.closed=String(p.x)+','+p.y;sh.hidden=true}}
  const key=p.x+','+p.y;if(sh.dataset.closed&&sh.dataset.closed!==key){delete sh.dataset.closed;sh.hidden=false}if(sh.dataset.closed===key)return;
  sh.querySelector('.bsT').textContent=vip?'🍸 VIP-baren · hva skal det være?':'🍹 Bartenderen: «Hva skal det være?»';const h=src.innerHTML;if(sh.querySelector('.bsD').innerHTML!==h)sh.querySelector('.bsD').innerHTML=h}
 /* VIP-boks i Rabalder-panelet */
 function draw(){if(!here())return;const box=document.querySelector('#v-kart .rabbox');if(!box)return;let v=document.querySelector('#v-kart .vipbox');if(!v){box.insertAdjacentHTML('afterend','<div class="vipbox"></div>');v=document.querySelector('#v-kart .vipbox')}
  const t=top(),me=P.uid,mine=amTop();let h=`<b>👑 VIP-avdelingen</b><p class="muted" style="margin:4px 0">Oppe til høyre bak tauet, med egen bar. ${t?`<b>${esc(t.name)}</b> er nr. 1 på topplisten og bestemmer hvem som kommer inn.`:'Nr. 1 på topplisten bestemmer hvem som kommer inn.'} Admin kommer alltid inn.</p>`;
  h+=allowed()?`<p style="margin:4px 0" class="okc">✓ Du har tilgang til VIP.${isAdm()&&!mine&&!VIP.uids.includes(me)?' (admin)':''}</p>`:`<p style="margin:4px 0" class="noc">Du står ikke på gjestelisten.</p>`;
  if(mine){let rs=[];try{rs=(window.PMTOP.rows&&window.PMTOP.rows())||[]}catch(e){}rs=rs.filter(r=>!r.me);
   h+=`<p style="margin:8px 0 4px"><b>Du er nr. 1, så du styrer gjestelisten:</b></p><div class="viplist">${rs.length?rs.map(r=>{const on=VIP.uids.includes(r.id);return`<div class="vipp"><span>${esc(r.name)}${on?' <span class="okc">· på listen</span>':''}</span><button class="btn${on?' ghost':' em'}" data-act="vipSet" data-id="${esc(r.id)}" data-on="${on?0:1}">${on?'Kast ut':'Slipp inn'}</button></div>`}).join(''):'<p class="muted">Ingen andre spillere ennå.</p>'}</div>`}
  if(v.innerHTML!==h)v.innerHTML=h}
 /* forsøk på å gå inn uten tilgang */
 const deny=()=>{const t=top();F.toast(`Vekteren: «VIP er bare for gjestelisten.${t?' Spør '+t.name+' (nr. 1 på topplisten).':''}»`)};
 document.addEventListener('keydown',e=>{if(!here()||allowed())return;const D={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}[e.key];if(!D)return;const p=pos();if(inVip(p.x+D[0],p.y+D[1]))deny()},true);
 document.addEventListener('click',e=>{if(!here()||allowed())return;const svg=e.target.closest&&e.target.closest('#v-kart svg.mp');if(!svg)return;const r=svg.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*16),y=Math.floor((e.clientY-r.top)/r.height*10);if(inVip(x,y))deny()},true);
 {const o=P.R.kart;if(o)P.R.kart=(...a)=>{walk();const r=o(...a);try{if(((P.S||{}).reg)==='rabalder'){const svg=document.querySelector('#v-kart svg.mp');if(svg)art(svg);draw();sheet()}}catch(e){}return r}}
 setInterval(()=>{if(!here()){const sh=document.getElementById('barSheet');if(sh)sh.remove();return}const svg=document.querySelector('#v-kart svg.mp');if(svg)art(svg);sheet();draw();if(Date.now()-vipAt>5000)loadVip();if(window.PMTOP&&(!window.PMTOP.at||Date.now()-window.PMTOP.at>60000))window.PMTOP.load()},500);
 window.addEventListener('pmtop',()=>{walk();draw()});
 loadVip();
})();

/* ===== Spørsmål til pålogget: nøyaktig antall, helt tilfeldige spørsmål, mynter + faste påminnelser ===== */
(function(){
 const P=window.PMB;if(!P||!window.PM||!window.PM._||!window.PM._.SOC)return;const F=P.fn,ACT=P.ACT,X=window.PM._,SOC=X.SOC;
 const esc=F.esc,toast=F.toast;
 const RQ={t:'alle',n:5,rw:25,ev:60,txt:'',busy:false};

 const EV=[[5,'Hvert 5. minutt'],[10,'Hvert 10. minutt'],[15,'Hvert kvarter'],[30,'Hver halvtime'],[60,'Hver time'],[120,'Hver 2. time'],[180,'Hver 3. time'],[240,'Hver 4. time'],[360,'Hver 6. time'],[720,'2 ganger om dagen'],[1440,'1 gang om dagen']];
 let REMS=[],remAt=0;/* flere faste spørsmålspåminnelser kan være på samtidig */
 /* Angre sletting av påminnelser: det som ble slettet huskes i ett døgn på denne enheten */
 const UK='pm-remUndo';
 const undoGet=()=>{try{const u=JSON.parse(localStorage.getItem(UK)||'null');return u&&Date.now()-u.at<864e5&&(u.txt||u.q)?u:null}catch(e){return null}};
 const undoPut=(k,v)=>{try{const u=undoGet()||{};u[k]=v;u.at=Date.now();localStorage.setItem(UK,JSON.stringify(u))}catch(e){}};
 const undoDrop=k=>{try{const u=undoGet();if(!u)return;delete u[k];localStorage.setItem(UK,JSON.stringify(u))}catch(e){}};
 const isAdm=()=>{try{return X.admUid(P.uid)}catch(e){return false}};
 const evTxt=m=>{const e=EV.find(x=>x[0]===m);return e?e[1].toLowerCase():m%1440===0?'hver '+m/1440+'. dag':m%60===0?'hver '+m/60+'. time':'hvert '+m+'. minutt'};
 const hm=t=>new Date(t).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'});
 const clampN=v=>Math.max(1,Math.min(50,Math.round(+v)||1));
 const clampRw=v=>Math.max(1,Math.min(10000,Math.round(+v)||25));
 /* helt tilfeldige spørsmål (før: svakeste først, som ga de samme spørsmålene om og om igjen) */
 function pickWeak(qs,tp,n,topic){const pool=P.MCQ.filter(q=>q&&q.id&&(topic==='alle'||q.t===topic));
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}return pool.slice(0,n)}
 async function statsOf(id){try{const d=await P.db.doc('stats/'+id).get();if(d.exists)return d.data()}catch(e){}return(SOC.stats||{})[id]||{}}
 function qsFromStats(st){const o={};(Array.isArray(st.miss)?st.miss:[]).forEach(m=>{if(m&&m.id)o[m.id]={n:+m.n||0,ok:+m.ok||0,l:m.l}});return o}
 async function sendTo(id,n,topic,rw,from){const st=await statsOf(id);const list=pickWeak(qsFromStats(st),st.tp||{},n,topic);let i=0;
  for(const q of list){try{await P.db.collection('quiz/'+id+'/q').add({qid:q.id,from,rw,at:Date.now()+i});i++}catch(e){}}return i}
 const online=()=>Object.keys(SOC.pl||{}).filter(id=>id!==P.uid&&X.isOnline(id));

 /* ---- påminnelse-dokument ---- */
 async function loadRem(){if(!P.db)return;try{const d=await P.db.doc('remind/cfg').get();const r=d.exists?d.data():null;
  /* nytt format: {list:[...]}; gammelt format: én påminnelse direkte i dokumentet */
  REMS=!r||!X.admUid(r.by)?[]:Array.isArray(r.list)?r.list.filter(x=>x&&x.id&&+x.every>0&&+x.set>0):r.on&&r.id?[r]:[]}catch(e){}remAt=Date.now()}
 const saveRems=list=>P.db.doc('remind/cfg').set({on:list.length>0,by:P.uid,at:Date.now(),list:list.slice(0,10)}).then(()=>{REMS=list.slice(0,10)});
 const remDesc=r=>`${r.n} spørsmål ${evTxt(r.every)}${r.t&&r.t!=='alle'&&P.TOP[r.t]?' fra '+esc(P.SHORT[r.t]||P.TOP[r.t].n):''} · ${r.rw} mynter per riktig`;
 const nextAt=r=>{const per=r.every*6e4,k=Math.floor((Date.now()-r.set)/per)+1;return r.set+k*per};

 /* ---- admin-boksen ---- */
 function boxHtml(on){const TOP=P.TOP;
  return`<h3>Til alle som er pålogget (${on.length})</h3>
  <label class="sl2"><span>Spørsmål fra tema</span><select id="rqT"><option value="alle">Alle temaer</option>${Object.keys(TOP).map(k=>`<option value="${k}"${RQ.t===k?' selected':''}>${esc(TOP[k].n)}</option>`).join('')}</select></label>
  <div class="rqrow"><label class="sl2"><span>Antall spørsmål</span><input type="number" id="rqN" min="1" max="50" step="1" inputmode="numeric" value="${RQ.n}"></label>
  <label class="sl2"><span>Mynter per riktig svar</span><input type="number" id="rqRw" min="1" max="10000" step="1" inputmode="numeric" value="${RQ.rw}"></label></div>
  <button class="btn em" data-act="rqSend"${on.length&&!RQ.busy?'':' disabled'}>${RQ.busy?'Sender …':`Send ${RQ.n} spørsmål til alle pålogget`}</button>
  <p class="muted" style="margin:8px 0 0">Bare de som er pålogget nå får spørsmålene. Hver spiller får sine egne, helt tilfeldige spørsmål. Riktig svar gir <b>${RQ.rw} mynter</b>.</p>
  <h3 style="margin-top:18px">Faste spørsmål</h3><p class="muted" style="margin:0 0 6px">Faste påminnelser med tekst ligger i «Melding til alle».</p>
  ${(()=>{const u=undoGet();if(!u)return'';const L=X.rems?X.rems():[];return[u.q&&!REMS.some(x=>x.id===u.q.id)?`<div class="rqundo"><span>Slettet: ${u.q.n} spørsmål ${evTxt(u.q.every)}${u.q.txt?' · «'+esc(u.q.txt)+'»':''}</span><button class="btn" data-act="rqUndoQ">↩ Angre</button></div>`:''].join('')})()}
  ${REMS.length?REMS.map((r,i)=>`<div class="rqon"><b>${REMS.length>1?(i+1)+'. ':''}På:</b> ${remDesc(r)}<br><small>Satt kl. ${hm(r.set)} · neste kl. ${hm(nextAt(r))}${r.txt?' · «'+esc(r.txt)+'»':''}</small><div class="row" style="margin-top:8px"><button class="btn ghost" data-act="rqRemDel" data-id="${esc(r.id)}">Fjern denne</button></div></div>`).join(''):'<p class="muted" style="margin:0 0 6px">Ingen fast påminnelse er på.</p>'}
  <label class="sl2"><span>Hvor ofte</span><select id="rqEv">${EV.map(([v,n])=>`<option value="${v}"${RQ.ev===v?' selected':''}>${n}</option>`).join('')}</select></label>
  <label class="sl2"><span>Melding (valgfri)</span><textarea id="rqTxt" class="msgTa" maxlength="1000" rows="3" placeholder="F.eks. Tid for en runde!">${esc(RQ.txt)}</textarea></label>
  <button class="btn" data-act="rqRemSave"${REMS.length>=10?' disabled':''}>${REMS.length?'➕ Legg til ny påminnelse':'Start påminnelse'}: ${RQ.n} spørsmål ${evTxt(RQ.ev)}</button>
  <p class="muted" style="margin:8px 0 0">Bruker tema, antall og mynter fra over. Tiden regnes fra når du starter den. Du kan ha flere påminnelser på samtidig (opptil 10). Bare spillere som er pålogget når tiden er inne, får spørsmålene.</p>`}
 function inject(){if(!isAdm())return;const b=document.querySelector('#v-admin [data-act="admQuizAll"]');const box=b&&b.closest('.box');if(!box||box.contains(document.activeElement)&&box.dataset.rq)return;
  box.dataset.rq=1;box.classList.add('rqbox');box.innerHTML=boxHtml(online())}
 {const o=P.R.admin;if(o)P.R.admin=(...a)=>{const r=o(...a);try{if(!box())inject();else refresh()}catch(e){console.error(e)}return r}}
 const box=()=>document.querySelector('#v-admin .rqbox');
 function refresh(){const bx=box(),ae=document.activeElement;if(bx&&!(bx.contains(ae)&&/^(INPUT|SELECT|TEXTAREA)$/.test(ae.tagName)))bx.innerHTML=boxHtml(online())}
 document.addEventListener('input',e=>{const t=e.target;if(t.id==='rqN'){RQ.n=clampN(t.value);const b=document.querySelector('[data-act="rqSend"]');if(b&&!RQ.busy)b.textContent=`Send ${RQ.n} spørsmål til alle pålogget`;const c=document.querySelector('[data-act="rqRemSave"]');if(c)c.textContent=`${REMS.length?'➕ Legg til ny påminnelse':'Start påminnelse'}: ${RQ.n} spørsmål ${evTxt(RQ.ev)}`}else if(t.id==='rqTxt')RQ.txt=t.value;else if(t.id==='rqRw'){RQ.rw=clampRw(t.value);document.querySelectorAll('.rqbox p.muted b').forEach(b=>{if(/mynter$/.test(b.textContent))b.textContent=RQ.rw+' mynter'})}},true);
 document.addEventListener('change',e=>{const t=e.target;if(t.id==='rqN'){RQ.n=clampN(t.value);t.value=RQ.n}else if(t.id==='rqT')RQ.t=t.value;else if(t.id==='rqRw'){RQ.rw=clampRw(t.value);t.value=RQ.rw}else if(t.id==='rqEv')RQ.ev=+t.value||60;else return;setTimeout(refresh,0)},true);
 ACT.rqSend=async()=>{if(RQ.busy)return;const n=clampN((document.getElementById('rqN')||{}).value||RQ.n);RQ.n=n;const on=online();if(!on.length){toast('Ingen andre er pålogget nå.');return}
  RQ.busy=true;refresh();let tot=0;try{for(const id of on)tot+=await sendTo(id,n,RQ.t,RQ.rw,P.uid)}finally{RQ.busy=false}refresh();toast(`${n} spørsmål sendt til ${on.length} pålogget (${RQ.rw} mynter per riktig)`);window.PMLOG&&window.PMLOG(`❓ ${n} spørsmål til alle pålogget (${RQ.rw} mynter per riktig)`,on,1)};
 /* «Send spørsmål» på en enkelt spiller bruker samme valg */
 ACT.admQuiz=async b=>{const id=b.dataset.id;const n=clampN(RQ.n);try{const k=await sendTo(id,n,RQ.t,RQ.rw,P.uid);toast(k+' spørsmål sendt til '+((SOC.pl[id]||{}).name||'spilleren'));window.PMLOG&&window.PMLOG('❓ '+k+' spørsmål',[id])}catch(e){toast('Kunne ikke sende.')}};
 ACT.admQuizAll=ACT.rqSend;
 ACT.rqRemSave=async()=>{await loadRem();if(REMS.length>=10){toast('Du kan ha opptil 10 påminnelser. Fjern en først.');return}const r={on:true,by:P.uid,set:Date.now(),every:RQ.ev,n:clampN(RQ.n),t:RQ.t,rw:RQ.rw,txt:String(RQ.txt||'').trim().slice(0,1000),id:Date.now().toString(36)};
  try{await saveRems([...REMS,r]);refresh();toast(`Påminnelse lagt til: ${r.n} spørsmål ${evTxt(r.every)}, første kl. ${hm(nextAt(r))}`);window.PMLOG&&window.PMLOG(`❓ Fast spørsmål-påminnelse til alle: ${r.n} spørsmål ${evTxt(r.every)}`,[],1);window.PM_UNDO&&window.PM_UNDO('Påminnelse lagt til',async()=>{await loadRem();await saveRems(REMS.filter(x=>x.id!==r.id));refresh();toast('Påminnelsen er fjernet igjen.')})}catch(e){toast('Kunne ikke lagre påminnelsen.')}};
 ACT.rqTxtOff=async b=>{try{const id=b&&b.dataset&&b.dataset.id,r=(X.rems?X.rems():[]).find(x=>x.id===id);if(!r)return;undoPut('txt',{...r});await X.remDel(r.id);toast('Tekstpåminnelsen er slått av.');window.PM_UNDO&&window.PM_UNDO('Tekstpåminnelsen er slått av',()=>ACT.rqUndoTxt())}catch(e){toast('Kunne ikke slå den av.')}setTimeout(refresh,300)};
 ACT.rqRemDel=async b=>{try{await loadRem();const id=b&&b.dataset&&b.dataset.id,r=REMS.find(x=>x.id===id)||(!id&&REMS[0]);if(!r)return;undoPut('q',{...r});await saveRems(REMS.filter(x=>x!==r));refresh();toast('Påminnelsen er fjernet.');window.PM_UNDO&&window.PM_UNDO('Påminnelsen er fjernet',()=>ACT.rqUndoQ())}catch(e){toast('Kunne ikke fjerne påminnelsen.')}};
 ACT.rqUndoTxt=async()=>{const u=undoGet();if(!u||!u.txt)return;try{await X.remAdd(u.txt);undoDrop('txt');toast('Tekstpåminnelsen er tilbake.')}catch(e){toast('Kunne ikke angre.')}setTimeout(refresh,300)};
 ACT.rqUndoQ=async()=>{const u=undoGet();if(!u||!u.q)return;const r={...u.q,on:true,by:P.uid};try{await loadRem();if(!REMS.some(x=>x.id===r.id))await saveRems([...REMS,r]);undoDrop('q');refresh();toast(`Påminnelsen er tilbake: ${r.n} spørsmål ${evTxt(r.every)}, neste kl. ${hm(nextAt(r))}`)}catch(e){toast('Kunne ikke angre.')}};

 /* ---- spillersiden: få spørsmål når tiden er inne ---- */
 async function tick(){if(!P.db||!P.uid)return;if(Date.now()-remAt>30000)await loadRem();if(!REMS.length||!SOC.init||isAdm()||document.querySelector('#tabs [data-tab="admin"]'))return;
  for(const r of REMS)try{await tick1(r)}catch(e){}}
 async function tick1(r){const S=P.S;if(!S)return;const per=r.every*6e4,slot=Math.floor((Date.now()-r.set)/per);if(slot<1)return;
  /* husk siste runde per påminnelse (S.remQs); gammelt S.remQ tas med */
  S.remQs=S.remQs&&typeof S.remQs==='object'?S.remQs:{};if(S.remQ&&S.remQ.id&&!S.remQs[S.remQ.id])S.remQs[S.remQ.id]=S.remQ.slot;
  const ids=REMS.map(x=>x.id);Object.keys(S.remQs).forEach(k=>{if(!ids.includes(k))delete S.remQs[k]});
  if(S.remQs[r.id]==null){S.remQs[r.id]=Date.now()-(r.set+slot*per)<180000?slot-1:slot;F.saveS();if(S.remQs[r.id]===slot)return}
  if(S.remQs[r.id]>=slot)return;
  const late=Date.now()-(r.set+slot*per);S.remQs[r.id]=slot;F.saveS();
  if(late>180000||document.visibilityState!=='visible'&&late>60000)return;/* bare til de som er pålogget når tiden er inne */
  const list=pickWeak(S.q||{},S.tp||{},clampN(r.n),r.t||'alle');let i=0;
  for(const q of list){try{await P.db.collection('quiz/'+P.uid+'/q').add({qid:q.id,from:r.by,rw:Math.max(1,Math.min(10000,+r.rw||25)),at:Date.now()+i});i++}catch(e){}}
  if(i)toast(`Fast påminnelse (${evTxt(r.every)}): ${i} spørsmål${r.txt?' · '+r.txt:''} (${r.rw} mynter per riktig)`)}
 let busy=false;setInterval(async()=>{if(busy)return;busy=true;try{await tick()}catch(e){}busy=false},15000);
 /* nedtelling til faste påminnelser: vises hele tiden, én boble per påminnelse.
    Boblene ligger i #pmDock nede til venstre, under felles quiz, så de aldri dekker hverandre. */
 const dock=()=>{let d=document.getElementById('pmDock');if(!d){d=document.createElement('div');d.id='pmDock';d.className='pmdock';document.body.appendChild(d)}return d};
 const PILLS=new Map();
 const cd=ms=>{const s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x};
 setInterval(()=>{const show=REMS.length&&P.uid&&P.ready&&SOC.init&&!isAdm()&&!document.querySelector('#tabs [data-tab="admin"]');
  const list=show?REMS.map(r=>({r,left:nextAt(r)-Date.now()})).filter(x=>x.left>=0).sort((a,b)=>a.left-b.left):[];
  const vis=list;const keep=new Set(vis.map(x=>x.r.id));
  for(const[id,el]of PILLS)if(!keep.has(id)){el.remove();PILLS.delete(id)}
  vis.forEach(({r,left},i)=>{let el=PILLS.get(r.id);if(!el){el=document.createElement('div');el.className='rqpill';el.setAttribute('role','timer');PILLS.set(r.id,el)}
   const d=dock();if(el.parentNode!==d||el.style.order!==String(10+i)){el.style.order=String(10+i);if(el.parentNode!==d)d.appendChild(el)}
   const h=`⏰ Fast påminnelse <small>(${evTxt(r.every)})</small><br>${r.n} spørsmål om <b>${cd(left)}</b>`;if(el.innerHTML!==h)el.innerHTML=h;el.classList.toggle('soon',left<60000)})},1000);
 setTimeout(()=>{loadRem().then(()=>{try{tick()}catch(e){}})},4000);
 window.__RQ={pickWeak,tick,loadRem,get REM(){return REMS[0]||null},get REMS(){return REMS}};
})();

/* ===== Admin: tekst du skriver forsvinner ikke når siden oppdateres ===== */
(function(){
 const P=window.PMB;if(!P||!P.R.admin)return;
 const typing=el=>el&&(el.tagName==='TEXTAREA'||(el.tagName==='INPUT'&&/^(text|number|search|)$/.test(el.type||'')));
 const drafts={};
 document.addEventListener('input',e=>{const t=e.target;if(t.id&&typing(t)&&t.closest('#v-admin'))drafts[t.id]=t.value},true);
 /* når en melding sendes, tøm utkastet */
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act]');if(b&&b.closest('#v-admin')){const box=b.closest('.box');if(box)box.querySelectorAll('textarea[id],input[id]').forEach(el=>{if(typing(el))setTimeout(()=>{if(!el.isConnected||el.value==='')delete drafts[el.id]},1500)})}},true);
 const o=P.R.admin;
 P.R.admin=(...a)=>{const ae=document.activeElement;
  /* ikke tegn admin på nytt mens du skriver i et felt der */
  if(typing(ae)&&ae.closest('#v-admin')&&document.getElementById('v-admin').classList.contains('on'))return;
  const r=o(...a);
  try{Object.entries(drafts).forEach(([id,v])=>{const el=document.getElementById(id);if(el&&typing(el)&&el.value===''&&v)el.value=v})}catch(e){}
  return r};
 /* etter sending: fjern utkastet som ble sendt */
 const A=P.ACT;['admBc'].forEach(k=>{const f=A[k];if(f)A[k]=async(...x)=>{const r=await f(...x);const el=document.getElementById(k);if(!el||el.value==='')delete drafts[k];return r}});
})();

/* ===== Chat på kartet: snakk med de som er i samme område ===== */
(function(){
 const P=window.PMB;if(!P||!window.PM||!window.PM._)return;const F=P.fn,REG=window.PM._.REG||{};const NS='http://www.w3.org/2000/svg';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const MAXAGE=20*6e4,BUB=7000;let MSG=[],at=0,draft='',lastSend=0,seen=0,loading=false;
 const reg=()=>(P.S||{}).reg||'start';
 const here=()=>P.cur==='kart'&&document.getElementById('v-kart');
 async function load(){if(!P.db||loading)return;loading=true;try{const s=await P.db.collection('mchat').orderBy('at','desc').limit(60).get();const now=Date.now();
   MSG=s.docs.map(d=>({id:d.id,...d.data()})).filter(m=>m&&typeof m.text==='string'&&now-(+m.at||0)<MAXAGE).sort((a,b)=>a.at-b.at);at=Date.now()}catch(e){}loading=false;draw()}
 const mine=()=>MSG;const inReg=()=>MSG.filter(m=>(m.reg||'start')===reg());
 const nm=m=>{const n=window.PMNICK&&window.PMNICK.of(m.uid);return(n||String(m.name||'Trener').slice(0,16))+window.PMAT(m.uid)};
 function myPos(){const t=document.getElementById('trn');const mm=t&&/translate\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px/.exec(t.style.transform||'');if(mm)return{x:Math.round((+mm[1]-3)/32),y:Math.round((+mm[2]+1)/32)};const s=(P.S||{}).pos;return s&&isFinite(+s.x)?{x:+s.x,y:+s.y}:null}
 function hm(t){return new Date(t).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'})}
 function draw(){const v=here();if(!v)return;const mw=v.querySelector('.mapwrap');if(!mw)return;let box=v.querySelector('#mchat');
  if(!box){mw.insertAdjacentHTML('afterend',`<div class="box gbw mchat" id="mchat"><div class="mch-h"><b>💬 Chat</b><small class="muted" id="mchReg"></small></div><div class="mch-l" id="mchList" aria-live="polite"></div><form class="mch-f" id="mchForm" autocomplete="off"><input type="text" id="mchIn" maxlength="140" placeholder="Skriv til alle …" enterkeyhint="send"><button class="btn em" type="submit">Send</button></form></div>`);
   box=v.querySelector('#mchat');const inp=box.querySelector('#mchIn');inp.value=draft;
   inp.addEventListener('input',()=>{draft=inp.value});
   inp.addEventListener('keydown',e=>e.stopPropagation());
   box.querySelector('#mchForm').addEventListener('submit',e=>{e.preventDefault();send()});
   if(draw.focus){inp.focus();try{inp.setSelectionRange(draft.length,draft.length)}catch(e){}draw.focus=false}}
  const R_=REG[reg()]||{};box.querySelector('#mchReg').textContent='alle ser det, uansett hvor de er';
  const list=box.querySelector('#mchList'),ms=mine().slice(-30),uid=P.uid;
  const html=ms.length?ms.map(m=>`<div class="mch-m${m.uid===uid?' me':''}"><b>${esc(nm(m))}</b> <span>${esc(m.text)}</span> <small>${hm(m.at)}${(m.reg||'start')!==reg()&&REG[m.reg]?' · '+esc(REG[m.reg].n||m.reg):''}</small></div>`).join(''):'<p class="muted" style="margin:0">Ingen har sagt noe ennå. Si hei!</p>';
  if(list.dataset.h!==html){const nearBottom=list.scrollHeight-list.scrollTop-list.clientHeight<40;list.innerHTML=html;list.dataset.h=html;if(nearBottom||!list.dataset.s){list.scrollTop=list.scrollHeight;list.dataset.s=1}}
  bubbles()}
 /* snakkebobler over hodet på den som skrev */
 function bubbles(){const svg=document.querySelector('#v-kart svg.mp');if(!svg)return;svg.querySelectorAll('.mbub').forEach(e=>e.remove());const now=Date.now(),me=P.uid,S=P.S||{};const last={};
  inReg().filter(m=>now-m.at<BUB).forEach(m=>last[m.uid]=m);
  Object.values(last).forEach(m=>{let x=+m.x,y=+m.y;if(m.uid===me){const q=myPos();if(q){x=q.x;y=q.y}}if(!isFinite(x)||!isFinite(y))return;
   const t=m.text.length>34?m.text.slice(0,33)+'…':m.text,w=Math.max(40,Math.round(t.length*5.2+16)),cx=x*32+16,top=y*32-36;
   const g=document.createElementNS(NS,'g');g.setAttribute('class','mbub');g.setAttribute('pointer-events','none');
   g.innerHTML=`<rect x="${cx-w/2}" y="${top-14}" width="${w}" height="18" rx="6"/><path d="M${cx-4} ${top+4}l4 5 4-5z"/><text x="${cx}" y="${top-1.5}" text-anchor="middle">${esc(t)}</text>`;svg.appendChild(g)})}
 async function send(){const inp=document.getElementById('mchIn');const t=(inp&&inp.value||'').replace(/\s+/g,' ').trim().slice(0,140);if(!t)return;
  if(!P.db||!P.uid){F.toast('Du må være logget inn for å chatte.');return}
  if(Date.now()-lastSend<1500){F.toast('Litt roligere …');return}lastSend=Date.now();
  const S=P.S||{},p=myPos()||S.pos||{},m={uid:P.uid,name:String(S.name||'Trener').slice(0,16),reg:reg(),x:+p.x||0,y:+p.y||0,text:t,at:Date.now()};
  inp.value='';draft='';MSG.push({id:'local'+m.at,...m});draw();
  try{await P.db.collection('mchat').add(m)}catch(e){F.toast('Meldingen ble ikke sendt.')}setTimeout(load,600)}
 {const o=P.R.kart;if(o)P.R.kart=(...a)=>{const ae=document.activeElement;draw.focus=!!(ae&&ae.id==='mchIn');const r=o(...a);try{draw()}catch(e){}return r}}
 /* ny melding fra andre i området: lite varsel hvis du er et annet sted */
 setInterval(()=>{if(document.visibilityState!=='visible')return;if(P.cur==='kart'||Date.now()-at>15000)load().then(()=>{const n=mine().filter(m=>m.uid!==P.uid&&m.at>seen);if(seen&&n.length&&P.cur!=='kart')F.toast('💬 '+nm(n[n.length-1])+': '+n[n.length-1].text.slice(0,60));if(MSG.length)seen=Math.max(seen,...MSG.map(m=>m.at))})},3000);
 setInterval(()=>{if(P.cur==='kart')bubbles()},1000);
 setTimeout(load,3000);
})();


/* ===== Kallenavn: gi andre spillere et navn som bare du ser ===== */
(function(){
 const P=window.PMB;if(!P)return;const F=P.fn;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const NK=()=>{const s=P.S||{};if(!s.nick||typeof s.nick!=='object')s.nick={};return s.nick};
 const REAL={};
 const nickOf=id=>{if(!id||id===P.uid)return null;const n=NK()[id];return typeof n==='string'&&n.trim()?n.trim().slice(0,16):null};
 window.PMNICK={of:nickOf,real:id=>REAL[id]||null,name:(id,fb)=>nickOf(id)||fb};
 /* bytt navn i alt som leses fra databasen: profiler, statistikk, kamprom */
 const fix=(id,v)=>{if(!v||typeof v!=='object'||typeof v.name!=='string')return v;REAL[id]=v.name;const n=nickOf(id);return n?{...v,name:n,realName:v.name}:v};
 const isCol=p=>/^(profiles|stats|toppliste)$/.test(p)||/^rooms\/[^/]+\/p$/.test(p);
 const isDoc=p=>/^(profiles|stats|inv|prog)\/[^/]+$/.test(p)||/^rooms\/[^/]+\/p\/[^/]+$/.test(p);
 const wDoc=d=>d?{id:d.id,exists:d.exists,ref:d.ref,metadata:d.metadata,get:k=>{const v=wDoc(d).data();return v?v[k]:undefined},data:()=>fix(d.id,d.data())}:d;
 const wSnap=s=>{if(!s||!Array.isArray(s.docs))return s;const docs=s.docs.map(wDoc);return{docs,size:s.size!=null?s.size:docs.length,empty:s.empty!=null?s.empty:!docs.length,metadata:s.metadata,query:s.query,forEach:f=>docs.forEach(f),docChanges:(...a)=>{try{return(s.docChanges?s.docChanges(...a):[]).map(c=>({...c,type:c.type,oldIndex:c.oldIndex,newIndex:c.newIndex,doc:wDoc(c.doc)}))}catch(e){return[]}}}};
 const wQ=q=>new Proxy(q,{get(t,k){const v=t[k];if(typeof v!=='function')return v;
  if(k==='get')return(...a)=>v.apply(t,a).then(wSnap);
  if(k==='onSnapshot')return(...a)=>{const i=a.findIndex(x=>typeof x==='function');if(i>=0){const cb=a[i];a[i]=s=>cb(wSnap(s))}return v.apply(t,a)};
  if(k==='where'||k==='orderBy'||k==='limit'||k==='limitToLast'||k==='startAfter')return(...a)=>wQ(v.apply(t,a));
  if(k==='doc')return(...a)=>wD(v.apply(t,a));
  return v.bind(t)}});
 const wD=r=>r&&typeof r==='object'?new Proxy(r,{get(t,k){const v=t[k];if(typeof v!=='function')return v;
  if(k==='get')return(...a)=>v.apply(t,a).then(wDoc);
  if(k==='onSnapshot')return(...a)=>{const i=a.findIndex(x=>typeof x==='function');if(i>=0){const cb=a[i];a[i]=s=>cb(wDoc(s))}return v.apply(t,a)};
  return v.bind(t)}}):r;
 let done=false;
 function hook(){const db=P.db;if(done||!db)return;done=true;try{const c0=db.collection.bind(db),d0=db.doc.bind(db);
  db.collection=(p,...a)=>{const q=c0(p,...a);return isCol(String(p))?wQ(q):q};
  db.doc=(p,...a)=>{const r=d0(p,...a);return isDoc(String(p))?wD(r):r}}catch(e){}}
 hook();const ht=setInterval(()=>{hook();if(done)clearInterval(ht)},30);
 /* redigering */
 function open(id){if(!id||id===P.uid)return;const real=REAL[id]||'spilleren',cur=nickOf(id)||'';document.getElementById('nickDlg')?.remove();
  const d=document.createElement('div');d.id='nickDlg';d.className='nickdlg';d.innerHTML=`<div class="box"><h3>Kallenavn</h3><p class="muted" style="margin-top:0">Ekte navn: <b>${esc(real)}</b>. Kallenavnet ser bare du. ${esc(real)} og alle andre ser det vanlige navnet.</p><input type="text" id="nickIn" maxlength="16" value="${esc(cur)}" placeholder="Skriv kallenavn …"><div class="row" style="margin-top:12px"><button class="btn em" type="button" data-nk="save">Lagre</button>${cur?'<button class="btn ghost" type="button" data-nk="del">Fjern kallenavn</button>':''}<button class="btn ghost" type="button" data-nk="x">Avbryt</button></div></div>`;
  document.body.appendChild(d);const inp=d.querySelector('#nickIn');setTimeout(()=>{inp.focus();inp.select()},30);
  const close=()=>d.remove();
  const save=v=>{v=String(v||'').replace(/\s+/g,' ').trim().slice(0,16);const nk=NK();if(v&&v!==REAL[id])nk[id]=v;else delete nk[id];F.saveS();close();F.toast(v&&v!==REAL[id]?`${REAL[id]||'Spilleren'} heter nå «${v}» for deg.`:`Kallenavnet er fjernet.`);refresh()};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-nk]');if(!b){if(e.target===d)close();return}const k=b.dataset.nk;if(k==='save')save(inp.value);else if(k==='del')save('');else close()});
  inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();save(inp.value)}else if(e.key==='Escape')close()})}
 /* oppdater navn som allerede er lastet inn */
 function refresh(){try{const soc=window.PM&&window.PM._&&window.PM._.SOC;if(soc&&soc.pl)Object.keys(soc.pl).forEach(id=>{const p=soc.pl[id];if(!p)return;const real=p.realName||p.name;REAL[id]=REAL[id]||real;const n=nickOf(id);soc.pl[id]={...p,name:n||REAL[id]||real,realName:n?REAL[id]||real:undefined}})}catch(e){}
  document.querySelectorAll('#whoBox').forEach(b=>{b.dataset.h=''});try{F.render()}catch(e){}}
 P.ACT.nickEdit=b=>open(b.dataset.id);
 window.PMNICK.open=open;
 /* reserve: hvis databasen ikke lot seg pakke inn, bytt navnene direkte på kartet og i listene */
 function hooked(){const db=P.db;try{return!!db&&String(db.collection).includes('isCol')}catch(e){return false}}
 function sweep(){const nk=NK(),ids=Object.keys(nk).filter(id=>nickOf(id));if(!ids.length)return;
  const soc=window.PM&&window.PM._&&window.PM._.SOC;const pairs=[];
  ids.forEach(id=>{const p=soc&&soc.pl&&soc.pl[id];const real=REAL[id]||(p&&(p.realName||p.name));if(real&&real!==nickOf(id))pairs.push([real,nickOf(id),id])});
  if(!pairs.length)return;
  if(soc&&soc.pl)pairs.forEach(([real,n,id])=>{const p=soc.pl[id];if(p&&p.name!==n){REAL[id]=REAL[id]||real;soc.pl[id]={...p,name:n,realName:real}}});
  const root=document.querySelector('#v-kart');if(!root)return;
  const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  root.querySelectorAll('svg.mp text, svg.mp tspan, #whoBox .whoname, #whoBox .whoname *, .vipbox *').forEach(el=>{
   for(const node of el.childNodes){if(node.nodeType!==3)continue;const t0=node.nodeValue;let t=t0;for(const[real,n]of pairs){if(t.includes(n))continue;t=t.replace(new RegExp('(^|[\\s(])'+rx(real)+'(?=$|[\\s,.)!?:])','g'),(m,p)=>p+n)}if(t!==t0)node.nodeValue=t}})}
 setInterval(()=>{if(P.cur==='kart'||!hooked())try{sweep()}catch(e){}},700);
})();

/* ===== Admin: varsel når noen får matcha-dragen + innsyn i alle chatter ===== */
(function(){
 const P=window.PMB;if(!P||!window.PM||!window.PM._||!window.PM._.SOC)return;const F=P.fn,X=window.PM._,SOC=X.SOC;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const isAdm=()=>{try{return!!P.uid&&X.admUid(P.uid)}catch(e){return false}};
 const nm=(id,fb)=>{const n=window.PMNICK&&window.PMNICK.of(id);return(n||fb||String((SOC.pl[id]||{}).name||'Trener').slice(0,16))+window.PMAT(id)};
 const hm=t=>new Date(+t||0).toLocaleString('nb-NO',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});

 /* ---- 1) matcha-dragen ---- */
 let mtBusy=false;
 async function mtCheck(){if(mtBusy||!isAdm()||!P.db||!P.ready||!SOC.init)return;mtBusy=true;try{const s=P.S;const r=await P.db.collection('inv').get();const now=[];const who={};
   r.docs.forEach(d=>{if(d.id===P.uid)return;const v=d.data()||{};(Array.isArray(v.mons)?v.mons:[]).forEach(m=>{if(m&&m.k==='mt'){const key=d.id+':'+m.id;now.push(key);who[key]={id:d.id,name:v.name}}})});
   const first=!Array.isArray(s.mtSeen);const seen=new Set(first?[]:s.mtSeen);const fresh=first?[]:now.filter(k=>!seen.has(k));
   s.mtSeen=[...new Set([...(first?[]:s.mtSeen),...now])].slice(-500);if(first||fresh.length)F.saveS();
   const byUser={};fresh.forEach(k=>{const w=who[k];(byUser[w.id]=byUser[w.id]||{n:0,name:w.name}).n++});
   Object.entries(byUser).forEach(([id,o])=>mtAlert(id,nm(id,o.name),o.n))}catch(e){}mtBusy=false}
 function mtAlert(id,name,n){let w=document.querySelector('.mtalerts');if(!w){w=document.createElement('div');w.className='mtalerts';document.body.appendChild(w)}
  const el=document.createElement('div');el.className='mtalert';el.setAttribute('role','alert');
  el.innerHTML=`<button type="button" class="mta-x" aria-label="Lukk">✕</button><div class="mta-i" aria-hidden="true">🐉</div><div><b>${esc(name)} fikk matcha-dragen din!</b><span>${n>1?n+' drager · ':''}${new Date().toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'})}</span><div class="row" style="margin-top:6px;gap:6px"><button type="button" class="btn em mta-go">Se fremgang</button></div></div>`;
  el.querySelector('.mta-x').onclick=()=>el.remove();
  el.querySelector('.mta-go').onclick=()=>{el.remove();try{P.ACT.viewP({dataset:{id}})}catch(e){}};
  w.appendChild(el);try{F.toast('🐉 '+name+' fikk matcha-dragen din!')}catch(e){}
  try{const A=new(window.AudioContext||window.webkitAudioContext)();[523,659,784,1047,1319].forEach((f,i)=>{const o=A.createOscillator(),g=A.createGain();o.type='square';o.frequency.value=f;o.connect(g);g.connect(A.destination);const t=A.currentTime+i*.1;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.12);o.start(t);o.stop(t+.13)})}catch(e){}}
 setTimeout(mtCheck,6000);setInterval(mtCheck,20000);

 /* ---- 2) alle chatter ---- */
 const AC={pairs:[],at:0,busy:false,open:null,msgs:[],draft:'',sending:false};
 const pk=(a,b)=>[a,b].sort().join('~');
 async function scan(){if(AC.busy||!P.db)return;AC.busy=true;draw();const ids=Object.keys(SOC.pl||{});const jobs=[];
  for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const a=ids[i],b=ids[j];jobs.push([a,b])}
  const out=[];for(let k=0;k<jobs.length;k+=25){await Promise.all(jobs.slice(k,k+25).map(async([a,b])=>{try{const r=await P.db.collection('chats/'+pk(a,b)+'/m').orderBy('at','desc').limit(1).get();if(r.docs&&r.docs.length){const m=r.docs[0].data()||{};out.push({a,b,last:m,at:+m.at||0})}}catch(e){}}))}
  AC.pairs=out.sort((x,y)=>y.at-x.at);AC.at=Date.now();AC.busy=false;draw()}
 async function loadOpen(){const o=AC.open;if(!o||!P.db)return;try{const r=await P.db.collection('chats/'+pk(o.a,o.b)+'/m').orderBy('at','desc').limit(80).get();if(AC.open!==o)return;AC.msgs=r.docs.map(d=>d.data()||{}).sort((p,q)=>(+p.at||0)-(+q.at||0));draw()}catch(e){}}
 function logHtml(){const o=AC.open;return AC.msgs.length?AC.msgs.map(m=>{const adm=X.admUid(m.from);return`<div class="acm${adm?' adm':''}${m.from===o.a?' l':m.from===o.b?' r':''}"><small>${esc(adm&&m.from!==o.a&&m.from!==o.b?'👑 Admin '+nm(m.from):nm(m.from))} · ${hm(m.at)}</small><span>${esc(String(m.text||'').slice(0,2000))}</span></div>`}).join(''):'<p class="muted" style="margin:0">Ingen meldinger.</p>'}
 function html(){if(AC.open){const o=AC.open;return`<div class="row" style="justify-content:space-between"><h3 style="margin:0">💬 ${esc(nm(o.a))} ↔ ${esc(nm(o.b))}</h3><button class="btn ghost" data-act="acBack">Tilbake</button></div>
   <div class="aclog" id="acLog">${logHtml()}</div>
   <form class="acf" id="acForm" autocomplete="off"><input type="text" id="acIn" maxlength="2000" placeholder="Skriv som admin …" value="${esc(AC.draft)}"><button class="btn em" type="submit"${AC.sending?' disabled':''}>Send</button></form>
   <p class="muted" style="margin:6px 0 0">De ser meldingen din merket som admin. De får ikke vite at du har lest chatten.</p>`}
  return`<div class="row" style="justify-content:space-between"><h3 style="margin:0">💬 Alle chatter (${AC.pairs.length})</h3><button class="btn ghost" data-act="acScan"${AC.busy?' disabled':''}>${AC.busy?'Leter …':'Oppdater'}</button></div>
  <p class="muted" style="margin:6px 0 10px">Les chattene mellom spillerne og skriv i dem hvis du vil. Spillerne ser ikke at du har lest.</p>
  ${AC.pairs.length?`<div class="aclist">${AC.pairs.map((c,i)=>`<button type="button" class="acrow" data-act="acOpen" data-i="${i}"><b>${esc(nm(c.a))} ↔ ${esc(nm(c.b))}</b><span>${esc(nm(c.last.from))}: ${esc(String(c.last.text||'').slice(0,80))}</span><small>${hm(c.at)}</small></button>`).join('')}</div>`:`<p class="muted">${AC.busy?'Henter chatter …':AC.at?'Ingen chatter ennå.':'Trykk Oppdater for å hente chattene.'}</p>`}`}
 function draw(){if(!isAdm())return;const v=document.getElementById('v-admin');if(!v||!v.classList.contains('on'))return;let box=v.querySelector('#acBox');
  if(!box){v.insertAdjacentHTML('beforeend','<div class="box gbw acbox" id="acBox" style="margin-top:16px"></div>');box=v.querySelector('#acBox')}
  const ae=document.activeElement;if(ae&&ae.id==='acIn'&&box.contains(ae)){const lg=box.querySelector('#acLog');if(lg){const end=lg.scrollTop+lg.clientHeight>=lg.scrollHeight-20;lg.innerHTML=logHtml();if(end)lg.scrollTop=lg.scrollHeight}return}
  const h=html();if(box.dataset.h===h)return;const lg0=box.querySelector('#acLog'),st=lg0?lg0.scrollTop:null,end=lg0?lg0.scrollTop+lg0.clientHeight>=lg0.scrollHeight-20:true;
  box.innerHTML=h;box.dataset.h=h;const lg=box.querySelector('#acLog');if(lg)lg.scrollTop=end||st==null?lg.scrollHeight:st;
  const f=box.querySelector('#acForm');if(f){f.addEventListener('submit',e=>{e.preventDefault();send()});const i=box.querySelector('#acIn');i.addEventListener('input',()=>{AC.draft=i.value});i.addEventListener('keydown',e=>e.stopPropagation())}}
 async function send(){const o=AC.open,i=document.getElementById('acIn');const t=(i&&i.value||'').trim().slice(0,2000);if(!o||!t||AC.sending)return;AC.sending=true;
  try{const at=Date.now();await P.db.collection('chats/'+pk(o.a,o.b)+'/m').add({from:P.uid,text:t,at,adm:1});
   [o.a,o.b].forEach(id=>P.db.collection('inbox/'+id+'/n').add({from:P.uid,text:t.slice(0,140),at,adm:1}).catch(()=>{}));
   AC.draft='';if(i)i.value='';F.toast('Sendt i chatten til '+nm(o.a)+' og '+nm(o.b))}catch(e){F.toast('Kunne ikke sende.')}AC.sending=false;box0().dataset.h='';await loadOpen();const lg=document.getElementById('acLog');if(lg)lg.scrollTop=lg.scrollHeight}
 const box0=()=>document.getElementById('acBox')||{dataset:{}};
 P.ACT.acScan=()=>scan();
 P.ACT.acOpen=b=>{const c=AC.pairs[+b.dataset.i];if(!c)return;AC.open=c;AC.msgs=[];AC.draft='';draw();loadOpen()};
 P.ACT.acBack=()=>{AC.open=null;draw()};
 {const o=P.R.admin;if(o)P.R.admin=(...a)=>{const r=o(...a);try{draw();if(!AC.at&&!AC.busy&&Object.keys(SOC.pl||{}).length)scan()}catch(e){}return r}}
 setInterval(()=>{if(P.cur!=='admin'||!isAdm())return;if(AC.open)loadOpen();else if(Date.now()-AC.at>60000)scan()},3000);
})();

/* ===== Felles quiz: admin inviterer, alle får samme spørsmål samtidig, best vinner premie ===== */
(function(){
 const P=window.PMB;if(!P||!window.PM||!window.PM._||!window.PM._.SOC)return;const F=P.fn,X=window.PM._,SOC=X.SOC;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const isAdm=()=>{try{return!!P.uid&&X.admUid(P.uid)}catch(e){return false}};
 const REV=5;/* sekunder med fasit mellom spørsmålene */
 const nm=(id,fb)=>{const n=window.PMNICK&&window.PMNICK.of(id);return(n||fb||String((SOC.pl[id]||{}).name||'Trener').slice(0,16))+window.PMAT(id)};
 const hm=t=>new Date(t).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'});
 const mmss=ms=>{ms=Math.max(0,ms);const s=Math.ceil(ms/1000),m=Math.floor(s/60);return m>=60?Math.floor(m/60)+' t '+(m%60)+' min':m+':'+String(s%60).padStart(2,'0')};
 const byId=id=>P.MCQ.find(q=>q.id===id);
 let Q=null,QAt=0,PART={},ANS={},partAt=0,ansAt=0;
 /* ---- tidsplan: alle regner ut samme runde ut fra klokka ---- */
 /* regneoppgaver får minst CALCS sekunder. Hvilke spørsmål som er regneoppgaver, avgjøres når quizen lages (qs[r].c), så alle regner likt */
 const CALCS=60;
 const isCalc=q=>!!q&&((String(q.q||'').match(/\d+(?:[.,]\d+)?/g)||[]).length>=2)&&/\d/.test(String((q.o||[])[q.a]||''));
 const qsec=(q,r)=>{const it=q.qs&&q.qs[r];return it&&it.c?Math.max(q.sec,CALCS):q.sec};
 const hasCalc=q=>!!(q&&q.qs&&q.qs.some(it=>it&&it.c));
 const secTxt=q=>q.sec+' s per spørsmål'+(hasCalc(q)&&q.sec<CALCS?', '+CALCS+' s på regneoppgaver':'');
 const endAt=q=>{let t=q.start;for(let r=0;r<q.n;r++)t+=(qsec(q,r)+REV)*1000;return t};
 function phase(q,now){now=now||Date.now();if(!q||q.st==='off')return{k:'off'};if(now<q.start)return{k:'wait',left:q.start-now};if(now>=endAt(q))return{k:'end'};
  let t0=q.start,r=0;for(;r<q.n;r++){const per=(qsec(q,r)+REV)*1000;if(now<t0+per)break;t0+=per}
  const qs_=qsec(q,r)*1000,per=qs_+REV*1000,inQ=now-t0<qs_;return{k:inQ?'q':'rev',r,t0,left:inQ?qs_-(now-t0):per-(now-t0)}}
 async function load(){if(!P.db)return;try{const d=await P.db.doc('lq/cur').get();const v=d.exists?d.data():null;Q=v&&v.id&&X.admUid(v.by)?v:null}catch(e){}QAt=Date.now()}
 async function loadPart(){if(!Q||!P.db)return;try{const r=await P.db.collection('lq/'+Q.id+'/p').get();const o={};r.docs.forEach(d=>o[d.id]=d.data()||{});PART=o}catch(e){}partAt=Date.now()}
 async function loadAns(){if(!Q||!P.db)return;try{const r=await P.db.collection('lq/'+Q.id+'/a').get();const o={};r.docs.forEach(d=>o[d.id]=d.data()||{});ANS=o}catch(e){}ansAt=Date.now()}
 function scores(upTo){if(!Q)return[];const rows=[];Object.entries(ANS).forEach(([id,a])=>{let n=0,ms=0;const an=a.ans||{},tm=a.ms||{};for(let r=0;r<=upTo&&r<Q.n;r++){const it=Q.qs[r];const q=it&&byId(it.id);if(an[r]!=null){ms+=+tm[r]||qsec(Q,r)*1000;if(q&&+an[r]===q.a)n++}}rows.push({id,name:nm(id,a.name),n,ms})});return rows.sort((a,b)=>b.n-a.n||a.ms-b.ms)}
 const joined=()=>Object.entries(PART).filter(([,p])=>p&&p.ok).map(([id,p])=>({id,name:nm(id,p.name),at:+p.at||0}));
 /* ---- premie ---- */
 function prizeTxt(p){if(!p)return'';if(p.kind==='coins')return(+p.n||0)+' mynter';if(p.kind==='cl'){const c=(X.CL||[]).find(x=>x.id===p.id);return c?c.n:'et klesplagg'}if(p.kind==='item'){const it=(X.SHOP_IT||[]).find(x=>x.id===p.id);return(+p.n||1)+' × '+(it?it.n:p.id)}if(p.kind==='txt')return String(p.txt||'').slice(0,80);return''}
 /* premien deles ut bare én gang per quiz: låst mens den deles ut, og husket per quiz-id (også etter omlasting),
    selv om lq/cur leses inn igjen med awarded:0 før lagringen er ferdig */
 const AWD=new Set((()=>{try{return JSON.parse(localStorage.getItem('pm-lqawd')||'[]')}catch(e){return[]}})());let awBusy=false;
 const awMark=id=>{AWD.add(id);try{localStorage.setItem('pm-lqawd',JSON.stringify([...AWD].slice(-30)))}catch(e){}};
 async function award(){if(!Q||!isAdm()||Q.awarded||Q.by!==P.uid||awBusy||AWD.has(Q.id))return;if(Date.now()<endAt(Q)+1500)return;awBusy=true;const qid=Q.id;
  try{await loadAns();if(!Q||Q.id!==qid||Q.awarded)return;awMark(qid);const sc=scores(Q.n-1).filter(r=>r.n>0);const w=sc[0]||null;const pz=Q.prize||{};
  try{if(w&&pz.kind&&pz.kind!=='txt'){const g=pz.kind==='coins'?{kind:'coins',n:Math.max(1,Math.min(100000,+pz.n||0))}:pz.kind==='cl'?{kind:'cl',id:pz.id}:{kind:'item',id:pz.id,n:Math.max(1,Math.min(50,+pz.n||1))};
    await P.db.collection('gifts/'+w.id+'/g').add({...g,from:P.uid,note:'Premie for å vinne felles quiz! 🏆',at:Date.now()})}
   Q={...Q,awarded:1,win:w?{id:w.id,name:w.name,n:w.n}:null,res:sc.slice(0,10)};await P.db.doc('lq/cur').set(Q);
   /* automatisk gratulasjon til vinneren: kommer som banner («Melding til alle») hos alle */
   if(w){const wn=String((ANS[w.id]||{}).name||(SOC.pl[w.id]||{}).name||'vinneren').slice(0,16);try{await P.db.collection('bc').add({text:'🏆 Gratulerer '+wn+', du er ordentlig nøøøøøørd!! (vant felles quiz med '+w.n+' av '+Q.n+' riktige)',from:P.uid,at:Date.now()})}catch(e){}}
   F.toast(w?'🏆 '+w.name+' vant felles quiz'+(pz.kind&&pz.kind!=='txt'?' og fikk premien':'')+'!':'Felles quiz ferdig. Ingen fikk poeng.')}catch(e){}}finally{awBusy=false}}
 /* ================= ADMIN ================= */
 const FORM={t:'alle',n:10,sec:20,when:'5',clock:'',pk:'coins',pn:500,pcl:'',pit:'candy',pin:3,ptxt:''};
 /* «Lag ny quiz»: den ferdige quizen skjules i admin-boksen, også etter at den lastes inn på nytt fra databasen */
 let HIDEQ='';try{HIDEQ=localStorage.getItem('pm-lqhide')||''}catch(e){}
 function startFrom(){if(FORM.when==='kl'){const m=/^(\d{1,2})[:.](\d{2})$/.exec(String(FORM.clock).trim());if(!m)return null;const d=new Date();d.setHours(+m[1],+m[2],0,0);if(d.getTime()<Date.now()-30000)d.setDate(d.getDate()+1);return d.getTime()}return Date.now()+(+FORM.when||1)*60000}
 function prizeFromForm(){const f=FORM;if(f.pk==='coins')return{kind:'coins',n:Math.max(1,Math.min(100000,Math.round(+f.pn)||0))};if(f.pk==='cl')return f.pcl?{kind:'cl',id:f.pcl}:null;if(f.pk==='item')return{kind:'item',id:f.pit,n:Math.max(1,Math.min(50,Math.round(+f.pin)||1))};const t=String(f.ptxt||'').trim();return t?{kind:'txt',txt:t.slice(0,80)}:null}
 function admHtml(){const ph=phase(Q);
  if(Q&&ph.k!=='off'&&!(ph.k==='end'&&(Q.id===HIDEQ||Q.awarded&&Date.now()-endAt(Q)>10*60000))){const js=joined(),nos=Object.entries(PART).filter(([,p])=>p&&!p.ok).map(([id,p])=>({id,name:nm(id,p.name)})),no=nos.length;
   const head=ph.k==='wait'?`<div class="lqcd"><span>Starter kl. ${hm(Q.start)}</span><b data-lqcd>${mmss(ph.left)}</b></div>`:ph.k==='end'?`<div class="lqcd done"><span>Ferdig</span><b>${Q.win?'🏆 '+esc(Q.win.name)+' vant med '+Q.win.n+' av '+Q.n:Q.awarded?'Ingen vinner':'Regner ut vinner …'}</b></div>`:`<div class="lqcd live"><span>Spørsmål ${ph.r+1} av ${Q.n}</span><b data-lqcd>${mmss(ph.left)}</b></div>`;
   const sc=ph.k==='wait'?[]:ph.k==='end'?(Q.res||scores(Q.n-1)):scores(ph.k==='q'?ph.r-1:ph.r);
   return`<h3>🎯 Felles quiz</h3>${head}<p style="margin:6px 0"><b>${Q.n} spørsmål</b> · ${secTxt(Q)} · ${esc(Q.t==='alle'?'alle temaer':Q.t==='hard'?'klassens vanskeligste':(P.SHORT[Q.t]||Q.t))} · premie: <b>${esc(prizeTxt(Q.prize))}</b></p>
   <h4 style="margin:12px 0 6px">Blir med (${js.length})</h4>${js.length?`<div class="lqjoin">${js.map(j=>`<span>${esc(j.name)}</span>`).join('')}</div>`:'<p class="muted" style="margin:0">Ingen har svart ja ennå.</p>'}
   ${no?`<h4 style="margin:12px 0 6px">Takket nei (${no}) 🙅</h4><div class="lqjoin lqno">${nos.map(j=>`<span>${esc(j.name)}</span>`).join('')}</div>`:''}
   ${sc.length?`<h4 style="margin:12px 0 6px">Stilling</h4><ol class="lqsc">${sc.slice(0,10).map(r=>`<li><b>${esc(r.name)}</b> ${r.n} riktige <small>${(r.ms/1000).toFixed(1)} s</small></li>`).join('')}</ol>`:''}
   <div class="row" style="margin-top:12px">${ph.k==='wait'?'<button class="btn em" data-act="lqNow">Start nå</button>':''}${ph.k!=='end'?'<button class="btn ghost" data-act="lqStop">Avbryt quizen</button>':'<button class="btn" data-act="lqNew">Lag ny quiz</button>'}</div>`}
  const TOP=P.TOP,CL=(X.CL||[]).filter(c=>c.p>0&&!c.adm&&!c.champ&&!c.excl),IT=(X.SHOP_IT||[]).filter(x=>x.id!=='egg'),f=FORM,o=(v,n,cur)=>`<option value="${esc(v)}"${String(cur)===String(v)?' selected':''}>${esc(n)}</option>`;
  return`<h3>🎯 Felles quiz</h3><p class="muted" style="margin-top:0">Alle pålogget får en invitasjon. De som blir med får de samme spørsmålene samtidig. Flest riktige vinner (ved likt: raskest). Vinneren får premien automatisk.</p>
  <div class="lqgrid"><label class="sl2"><span>Tema</span><select data-lqf="t">${o('alle','Alle temaer',f.t)}${window.__HARD&&window.__HARD().length?o('hard','🔥 Klassens vanskeligste spørsmål',f.t):''}${Object.keys(TOP).map(k=>o(k,TOP[k].n,f.t)).join('')}</select></label>
  <label class="sl2"><span>Antall spørsmål</span><input type="number" min="1" max="50" data-lqf="n" value="${f.n}"></label>
  <label class="sl2"><span>Sekunder per spørsmål</span><select data-lqf="sec">${[10,15,20,30,45,60].map(v=>o(v,v+' sekunder',f.sec)).join('')}</select></label>
  <label class="sl2"><span>Starter</span><select data-lqf="when">${[['1','om 1 minutt'],['2','om 2 minutter'],['5','om 5 minutter'],['10','om 10 minutter'],['15','om 15 minutter'],['30','om 30 minutter'],['kl','klokka …']].map(([v,n])=>o(v,n,f.when)).join('')}</select></label>
  ${f.when==='kl'?`<label class="sl2"><span>Klokkeslett</span><input type="text" inputmode="numeric" placeholder="16:00" maxlength="5" data-lqf="clock" value="${esc(f.clock)}"></label>`:''}
  <label class="sl2"><span>Premie</span><select data-lqf="pk">${o('coins','Mynter',f.pk)}${o('cl','Klesplagg',f.pk)}${o('item','Gjenstand',f.pk)}${o('txt','Egen premie (tekst)',f.pk)}</select></label>
  ${f.pk==='coins'?`<label class="sl2"><span>Antall mynter</span><input type="number" min="1" max="100000" data-lqf="pn" value="${f.pn}"></label>`:''}
  ${f.pk==='cl'?`<label class="sl2"><span>Klesplagg</span><select data-lqf="pcl"><option value="">Velg …</option>${CL.map(c=>o(c.id,c.n,f.pcl)).join('')}</select></label>`:''}
  ${f.pk==='item'?`<label class="sl2"><span>Gjenstand</span><select data-lqf="pit">${IT.map(x=>o(x.id,x.n,f.pit)).join('')}</select></label><label class="sl2"><span>Antall</span><input type="number" min="1" max="50" data-lqf="pin" value="${f.pin}"></label>`:''}
  ${f.pk==='txt'?`<label class="sl2"><span>Premie (tekst)</span><input type="text" maxlength="80" data-lqf="ptxt" value="${esc(f.ptxt)}" placeholder="F.eks. Sem spanderer pizza"></label>`:''}</div>
  <button class="btn em" data-act="lqSend">Send invitasjon til alle</button>`}
 function admDraw(){if(!isAdm())return;const v=document.getElementById('v-admin');if(!v||!v.classList.contains('on'))return;let box=v.querySelector('#lqBox');
  if(!box){const g=v.querySelector('.grid');(g||v.querySelector('h2')).insertAdjacentHTML('afterend','<div class="box gbw lqbox" id="lqBox" style="margin-top:16px"></div>');box=v.querySelector('#lqBox')}
  /* ikke tegn skjemaet på nytt mens admin skriver i det */
  const ae=document.activeElement;if(box.contains(ae)&&ae.dataset&&ae.dataset.lqf!=null)return;
  const h=admHtml();const key=h.replace(/data-lqcd>[^<]*/g,'');if(box.dataset.k!==key){box.innerHTML=h;box.dataset.k=key}else{const c=box.querySelector('[data-lqcd]');if(c){const ph=phase(Q);c.textContent=mmss(ph.left)}}}
 document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.lqf;if(k)FORM[k]=e.target.value},true);
 document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.lqf;if(k){FORM[k]=e.target.value;if(['when','pk'].includes(k)){const b=document.getElementById('lqBox');if(b){b.dataset.k='';e.target.blur();setTimeout(admDraw,0)}}}},true);
 P.ACT.lqSend=async()=>{const n=Math.max(1,Math.min(50,Math.round(+FORM.n)||10)),sec=Math.max(5,Math.min(120,+FORM.sec||20)),start=startFrom(),prize=prizeFromForm();
  if(!start){F.toast('Skriv klokkeslett som 16:00.');return}if(!prize){F.toast('Velg en premie.');return}
  const hard=FORM.t==='hard'&&window.__HARD?window.__HARD().map(x=>x.q):null;const pool=(hard||P.MCQ.filter(q=>q&&q.id&&(FORM.t==='alle'||q.t===FORM.t)).sort(()=>Math.random()-.5)).slice(0,n);if(!pool.length){F.toast('Fant ingen spørsmål.');return}
  const qs=pool.map(q=>({id:q.id,c:isCalc(q)?1:0,o:(q.o.length===2||/^Yes$|^No$/.test(q.o[0]))?[...q.o.keys()]:[...q.o.keys()].sort(()=>Math.random()-.5)}));
  const d={id:'q'+Date.now().toString(36),by:P.uid,byName:String((P.S||{}).name||'Admin').slice(0,16),st:'on',t:FORM.t,n:qs.length,sec,qs,start,prize,at:Date.now(),awarded:0,win:null};
  try{await P.db.doc('lq/cur').set(d);Q=d;PART={};ANS={};F.toast(`Invitasjon sendt! Quizen starter kl. ${hm(start)}.`);document.getElementById('lqBox').dataset.k='';admDraw()}catch(e){F.toast('Kunne ikke sende invitasjonen.')}};
 P.ACT.lqNow=async()=>{if(!Q)return;Q={...Q,start:Date.now()+5000};try{await P.db.doc('lq/cur').set(Q);F.toast('Quizen starter om 5 sekunder!')}catch(e){}admDraw()};
 P.ACT.lqStop=async()=>{if(!Q)return;const old={...Q};Q={...Q,st:'off'};try{await P.db.doc('lq/cur').set(Q);F.toast('Quizen er avbrutt.');window.PM_UNDO&&window.PM_UNDO('Felles quiz er avbrutt',async()=>{Q=old;await P.db.doc('lq/cur').set(old);F.toast('Quizen er tilbake.');admDraw()})}catch(e){}admDraw()};
 P.ACT.lqNew=()=>{if(Q&&Q.id){HIDEQ=Q.id;try{localStorage.setItem('pm-lqhide',HIDEQ)}catch(e){}}const b=document.getElementById('lqBox');if(b)b.dataset.k='';admDraw()};
 {const o=P.R.admin;if(o)P.R.admin=(...a)=>{const r=o(...a);try{admDraw()}catch(e){}return r}}
 /* ================= SPILLER ================= */
 let OV=null,myAns={},myMs={},shownAt={},inviteFor=null;
 const me=()=>PART[P.uid];
 function invite(){if(!Q||isAdm()||!P.uid)return;const ph=phase(Q);if(ph.k!=='wait'){const old=document.getElementById('lqInv');if(old){old.remove();if(!me())F.toast('Felles quiz har startet. Det er for sent å bli med nå.')}return}const s=P.S||{};s.lqSeen=s.lqSeen||{};if(s.lqSeen[Q.id]||me()||inviteFor===Q.id)return;inviteFor=Q.id;
  const d=document.createElement('div');d.className='lqinv';d.id='lqInv';
  d.innerHTML=`<div class="box"><div class="lqi-ic" aria-hidden="true">🎯</div><h3>Admin har invitert deg til en felles quiz!</h3><p><b>${Q.n} spørsmål</b>, ${Q.sec} sekunder på hvert${hasCalc(Q)&&Q.sec<CALCS?` (${CALCS} sekunder på regneoppgaver)`:''}. Alle får de samme spørsmålene samtidig.</p><p class="lqi-p">🏆 Premien er: <b>${esc(prizeTxt(Q.prize))}</b></p><p class="lqi-t">Starter kl. ${hm(Q.start)} · om <b data-lqi>${mmss(ph.left)}</b></p><p class="muted" style="margin:4px 0 0;font-size:14px">Du kan ombestemme deg når som helst helt til quizen starter. Etter start er det for sent å bli med.</p><p style="margin:10px 0 6px;font-weight:700">Vil du bli med?</p><div class="row"><button class="btn em" type="button" data-lqi-y>Ja!</button><button class="btn ghost" type="button" data-lqi-n>Nei, jeg er antisosial</button></div></div>`;
  document.body.appendChild(d);
  const ans=ok=>{d.remove();setJoin(ok)};
  d.querySelector('[data-lqi-y]').onclick=()=>ans(true);d.querySelector('[data-lqi-n]').onclick=()=>ans(false)}
 async function pick(r,oi){if(!Q||myAns[r]!=null)return;const ph=phase(Q);if(ph.k!=='q'||ph.r!==r)return;{const it=Q.qs[r],q=it&&byId(it.id);if(q&&window.PMCHEAT&&window.PMCHEAT(+oi===q.a))oi=-1}/* forlot siden: riktig svar teller ikke */myAns[r]=oi;myMs[r]=Math.round(Date.now()-ph.t0);draw(true);
  try{await P.db.doc('lq/'+Q.id+'/a/'+P.uid).set({name:String((P.S||{}).name||(SOC.pl[P.uid]||{}).name||'Trener').slice(0,16),ans:myAns,ms:myMs,at:Date.now()})}catch(e){F.toast('Svaret ble ikke sendt.')}}
 function ovHtml(ph){const qn=r=>{const it=Q.qs[r],q=it&&byId(it.id);return{it,q}};
  if(ph.k==='wait')return`<div class="lqo-top"><b>🎯 Felles quiz</b><span>${Q.n} spørsmål · premie: ${esc(prizeTxt(Q.prize))}</span></div><div class="lqo-wait"><p>Quizen starter kl. ${hm(Q.start)}</p><div class="lqo-big" data-lqcd>${mmss(ph.left)}</div><p class="muted">${joined().length} er med. Du kan spille videre så lenge, quizen dukker opp når den starter.</p></div>`;
  if(ph.k==='q'||ph.k==='rev'){const {it,q}=qn(ph.r);if(!q)return'<p>Laster …</p>';const mine=myAns[ph.r];
   const opts=it.o.map((oi,i)=>{let c='';if(ph.k==='rev'){if(oi===q.a)c=' ok';else if(oi===mine)c=' no'}else if(oi===mine)c=' sel';return`<button type="button" class="opt lqopt${c}" data-lqo="${oi}"${ph.k!=='q'||mine!=null?' disabled':''}><kbd>${i+1}</kbd><span>${esc(q.o[oi])}</span></button>`}).join('');
   const sc=ph.k==='rev'?scores(ph.r):[];const myRank=sc.findIndex(r=>r.id===P.uid);
   return`<div class="lqo-top"><b>Spørsmål ${ph.r+1} av ${Q.n}</b><span class="lqo-t${ph.k==='q'&&ph.left<5000?' hurry':''}" data-lqcd>${ph.k==='q'?mmss(ph.left):'Fasit'}</span></div><div class="q">${esc(q.q)}</div><div class="opts">${opts}</div>
   ${ph.k==='q'?(mine!=null?'<p class="muted">Svaret er låst. Venter på de andre …</p>':''):`<div class="expl"><b>${mine==null?'Du svarte ikke.':mine===q.a?'Riktig! 🎉':'Feil.'}</b> ${esc(q.e||'')}</div>${sc.length?`<ol class="lqsc">${sc.slice(0,5).map(r=>`<li${r.id===P.uid?' class="me"':''}><b>${esc(r.name)}</b> ${r.n} riktige</li>`).join('')}</ol>${myRank>=5?`<p class="muted">Du er på ${myRank+1}. plass.</p>`:''}`:''}`}`}
  if(ph.k==='end'){const sc=Q.res||scores(Q.n-1);const w=Q.win||(sc[0]&&sc[0].n>0?sc[0]:null);const mine=sc.find(r=>r.id===P.uid);
   return`<div class="lqo-top"><b>🎯 Felles quiz er ferdig</b></div><div class="lqo-wait"><div class="lqo-big">${w?'🏆':'🤷'}</div><p style="font-size:18px"><b>${w?(w.id===P.uid?'Du vant!':esc(nm(w.id,w.name))+' vant!'):'Ingen vinner denne gangen'}</b></p>${w?`<p class="lqcongr">🎉 Gratulerer ${w.id===P.uid?'':esc(String(w.name||'').replace(/ \(admin\)$/,''))+', '}du er ordentlig nøøøøøørd!!</p>`:''}${w?`<p>Premie: ${esc(prizeTxt(Q.prize))}${w.id===P.uid&&Q.prize&&Q.prize.kind!=='txt'?' (kommer straks)':''}</p>`:''}${mine?`<p class="muted">Du fikk ${mine.n} av ${Q.n} riktige.</p>`:''}<ol class="lqsc">${sc.slice(0,5).map(r=>`<li${r.id===P.uid?' class="me"':''}><b>${esc(nm(r.id,r.name))}</b> ${r.n} riktige</li>`).join('')}</ol></div>`}
  return''}
 /* bli med / meld av: når som helst før quizen starter, også etter at man har sagt nei */
  async function setJoin(ok){if(!Q||!P.uid)return;if(phase(Q).k!=='wait'){F.toast('Felles quiz har startet. Det er for sent å '+(ok?'bli med':'melde seg av')+' nå.');return}
   const s=P.S||{};s.lqSeen=s.lqSeen||{};s.lqSeen[Q.id]=ok?'ja':'nei';F.saveS();PART[P.uid]={ok:ok?1:0,name:s.name};draw();
   try{await P.db.doc('lq/'+Q.id+'/p/'+P.uid).set({name:String(s.name||'Trener').slice(0,16),ok:ok?1:0,at:Date.now()})}catch(e){F.toast('Fikk ikke lagret svaret. Prøv igjen.');return}
   F.toast(ok?'Du er med! Quizen dukker opp når den starter.':'Du er meldt av. Du kan bli med igjen helt til quizen starter.')}
  /* liten nedtelling nede i venstre hjørne hele ventetiden, øverst over faste påminnelser: den som sa nei kan fortsatt bli med */
  let PILL=null;
  function pill(ph,m){/* hele ventetiden, også for dem som sa nei: de kan ombestemme seg helt til start */
   const show=Q&&!isAdm()&&P.uid&&ph.k==='wait'&&!document.getElementById('lqInv');
   if(!show){if(PILL){PILL.remove();PILL=null}return}const inn=!!(m&&m.ok);
   if(!PILL){PILL=document.createElement('div');PILL.className='lqmini';PILL.setAttribute('role','timer');PILL.addEventListener('click',e=>{const b=e.target.closest('[data-lqm]');if(b)setJoin(b.dataset.lqm==='y')});PILL.style.order='0';let d=document.getElementById('pmDock');if(!d){d=document.createElement('div');d.id='pmDock';d.className='pmdock';document.body.appendChild(d)}d.appendChild(PILL)}
   const k=inn?'y':'n';if(PILL.dataset.k!==k){PILL.dataset.k=k;PILL.classList.toggle('in',inn);PILL.innerHTML=`<span class="lqm-t">🎯 Felles quiz om <b data-lqm-t></b></span><small>${inn?'✅ Du er med':'Du er ikke med'}</small><button type="button" class="lqm-b${inn?' off':''}" data-lqm="${inn?'n':'y'}">${inn?'Meld av':'Bli med'}</button>`}
   PILL.querySelector('[data-lqm-t]').textContent=mmss(ph.left);PILL.classList.toggle('soon',ph.left<60000)}
  function draw(force){if(!Q||isAdm()){if(OV){OV.remove();OV=null}pill({k:'off'});return}const m=me();const ph=phase(Q);pill(ph,m);
  const closed=(P.S||{}).lqClosed===Q.id;
  if(!m||!m.ok||ph.k==='off'||closed||(ph.k==='end'&&Date.now()-endAt(Q)>3*60000)){if(OV){OV.remove();OV=null}return}
  /* venter: bare en liten nedtelling i hjørnet, så de kan spille videre */
  if(ph.k==='wait'){if(OV){OV.remove();OV=null}return}
    if(!OV){OV=document.createElement('div');OV.className='lqov';OV.innerHTML='<div class="box lqo"><button type="button" class="lqo-x" aria-label="Lukk quizen">✕</button><div class="lqo-b"></div></div>';document.body.appendChild(OV);
   OV.querySelector('.lqo-x').onclick=()=>{if(phase(Q).k!=='end'&&!confirmLeave())return;const s=P.S||{};s.lqClosed=Q.id;F.saveS();OV.remove();OV=null};
   OV.addEventListener('click',e=>{const b=e.target.closest('[data-lqo]');if(b&&!b.disabled){const ph=phase(Q);pick(ph.r,+b.dataset.lqo)}})}
  const body=OV.querySelector('.lqo-b');const h=ovHtml(ph);const key=h.replace(/data-lqcd>[^<]*/g,'');
  if(force||body.dataset.k!==key){body.innerHTML=h;body.dataset.k=key}else{const c=body.querySelector('[data-lqcd]');if(c&&ph.k==='q'){c.textContent=mmss(ph.left);c.classList.toggle('hurry',ph.left<5000)}else if(c&&ph.k==='wait')c.textContent=mmss(ph.left)}}
 function confirmLeave(){return window.__lqLeave=(window.__lqLeave||0)+1,window.__lqLeave>1||(F.toast('Trykk ✕ en gang til for å forlate quizen.'),false)}
 document.addEventListener('keydown',e=>{if(!OV||!Q)return;const t=(e.target.tagName||'').toLowerCase();if(t==='input'||t==='textarea')return;if(/^[1-4]$/.test(e.key)){const ph=phase(Q);if(ph.k!=='q')return;const it=Q.qs[ph.r];const oi=it&&it.o[+e.key-1];if(oi!=null){e.preventDefault();e.stopPropagation();pick(ph.r,oi)}}},true);
 /* ---- løkke ---- */
 let lastPh='';
 async function tick(){if(!P.db||!P.uid)return;const now=Date.now();if(now-QAt>(Q&&phase(Q).k!=='off'&&phase(Q).k!=='end'?2500:8000))await load();if(!Q)return;
  if(Q.id!==tick.id){tick.id=Q.id;PART={};ANS={};myAns={};myMs={};partAt=0;ansAt=0;window.__lqLeave=0}
  /* ferdig quiz med kåret vinner: resultatet ligger i Q.res, så deltakere og svar hentes ikke lenger (det ga lagging i Admin) */
  const ph=phase(Q),done=ph.k==='end'&&Q.awarded;if(!done&&now-partAt>(isAdm()?2500:6000))await loadPart();
  const k=ph.k+':'+(ph.r??'');if(done){if(k!==lastPh&&!ansAt)await loadAns()}else if((ph.k==='rev'||ph.k==='end')&&(k!==lastPh||now-ansAt>3000))await loadAns();else if(isAdm()&&ph.k==='q'&&now-ansAt>3000)await loadAns();lastPh=k;
  if(ph.k==='end'){award();lqPay()}
  try{invite();draw();admDraw()}catch(e){console.error(e)}
  const inv=document.querySelector('#lqInv [data-lqi]');if(inv&&ph.k==='wait')inv.textContent=mmss(ph.left)}
 /* mynter per riktig svar (G.lqCoin), utbetalt når quizen er ferdig, så ingen ser fasiten før de andre. Én gang per quiz. */
 function lqPay(){const S_=P.S,g=X.G?X.G():{};if(!Q||!S_||!P.uid||!(+g.lqCoin>0))return;const pd=S_.lqPaid=S_.lqPaid&&typeof S_.lqPaid==='object'?S_.lqPaid:{};if(pd[Q.id])return;
  const a=(ANS[P.uid]||{}).ans||myAns,joined=ANS[P.uid]||Object.keys(myAns).length;if(!joined)return;let n=0;for(let r=0;r<Q.n;r++){const it=Q.qs[r],q=it&&byId(it.id);if(q&&a[r]!=null&&+a[r]===q.a)n++}
  pd[Q.id]=1;Object.keys(pd).slice(0,-20).forEach(k=>delete pd[k]);const c=Math.round(n*(+g.lqCoin)*(+g.coinMul||1));if(c)S_.coins=(+S_.coins||0)+c;try{F.saveS()}catch(e){}try{F.hdr()}catch(e){}if(c)try{F.toast('🎯 Felles quiz: '+n+' riktige = +'+c+' mynter')}catch(e){}}
 let busy=false;setInterval(async()=>{if(busy)return;busy=true;try{await tick()}catch(e){}busy=false},500);
 window.__LQ={get Q(){return Q},phase,scores,load};
})();

/* ===== Myk oppdatering: når en ny versjon lastes inn, havner du der du var ===== */
(function(){
 const P=window.PMB;if(!P)return;const F=P.fn,SOC=window.PM&&window.PM._&&window.PM._.SOC;const KEY='pm-resume';
 const get=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}};
 const put=v=>{try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}};
 const KEEP={};try{const o=JSON.parse(localStorage.getItem('pm-resume')||'null');if(o&&o.drafts&&Date.now()-o.at<86400000)Object.assign(KEEP,o.drafts)}catch(e){}
 const DRAFT_IDS=['mchIn','admBc','chatIn','acIn','rqTxt','arTxt','drIn','onCode'];
 function snap(){if(!P.cur)return;const FV=P.FV||{},v={at:Date.now(),tab:P.cur,sy:Math.round(window.scrollY),drafts:{}};
  if(FV.q&&FV.q.id)v.fv={t:FV.t,qid:FV.q.id,order:FV.order,pick:FV.pick,run:FV.run||null,sum:!!FV.sum};
  if(SOC&&SOC.chat)v.chat=SOC.chat;
  v.drafts={...KEEP};
  const ae=document.activeElement;if(ae&&ae.id&&DRAFT_IDS.includes(ae.id))v.focus=ae.id;
  put(v)}
 setInterval(()=>{if(document.visibilityState==='visible')snap()},1000);
 /* utkast: fyll inn igjen i nye felt, og følg med på hva som skrives */
 const SEEN=new WeakSet();
 setInterval(()=>{DRAFT_IDS.forEach(id=>{const el=document.getElementById(id);if(!el)return;
  if(!SEEN.has(el)){SEEN.add(el);if(!el.value&&KEEP[id]){el.value=KEEP[id];try{el.dispatchEvent(new Event('input',{bubbles:true}))}catch(e){}}return}
  if(el.value)KEEP[id]=String(el.value).slice(0,2000);else delete KEEP[id]})},250);
 window.addEventListener('pagehide',snap);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')snap()});
 window.addEventListener('beforeunload',snap);
 /* gjenopprett hvis siden ble lastet på nytt for under 3 minutter siden */
 const R0=get();if(!R0||Date.now()-R0.at>180000)return;
 let restored=false;
 function restore(){if(restored)return;restored=true;const v=R0;
  try{if(v.fv&&P.FV){const q=P.fn.byId(v.fv.qid);if(q){const FV=P.FV;FV.t=v.fv.t;FV.q=q;FV.order=Array.isArray(v.fv.order)&&v.fv.order.length===q.o.length?v.fv.order:[...q.o.keys()];FV.pick=v.fv.pick;FV.run=v.fv.run;FV.sum=v.fv.sum;FV.ai=''}}}catch(e){}
  try{if(v.chat&&SOC)SOC.chat=v.chat}catch(e){}
  try{if(v.tab&&v.tab!==P.cur&&document.querySelector(`#tabs [data-tab="${v.tab}"]`))F.go(v.tab);else F.render()}catch(e){}
  /* utkast og scroll når innholdet er tegnet */
  let n=0;const t=setInterval(()=>{n++;let left=0;

   if(n===2&&v.sy)window.scrollTo(0,v.sy);
   if(n===3&&v.focus){const el=document.getElementById(v.focus);if(el){try{el.focus({preventScroll:true});el.setSelectionRange(el.value.length,el.value.length)}catch(e){}}}
   if(n>16||(!left&&n>3))clearInterval(t)},250)}
 /* vent til lagringen er klar, så vi ikke tegner over noe */
 let tries=0;const w=setInterval(()=>{tries++;if(P.ready||tries>60){clearInterval(w);setTimeout(restore,300)}},100);
})();

/* ===== Reparasjon av tapt fremgang (admin legger en ordre i repair/<uid>) ===== */
(function(){
 const P=window.PMB;if(!P||!window.PM||!window.PM._)return;const F=P.fn,X=window.PM._;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let busy=false;
 async function check(){if(busy||!P.db||!P.uid||!P.ready||!X.SOC.init)return;busy=true;try{
  const d=await P.db.doc('repair/'+P.uid).get();const o=d.exists?d.data():null;const S=P.S;
  if(!o||!o.id||o.done||!X.admUid(o.by)||S.repairDone===o.id)return;
  /* dagsloggen er fasit: tell svar per tema der */
  const DAYS=P.DAYS||{};const byT={};let dn=0,dok=0,dxp=0;
  Object.values(DAYS).forEach(day=>{if(!day)return;dn+=+day.n||0;dok+=+day.ok||0;dxp+=+day.xp||0;Object.entries(day.byTopic||{}).forEach(([k,v])=>{const t=byT[k]=byT[k]||{n:0,ok:0};t.n+=+v.n||0;t.ok+=+v.ok||0})});
  S.tp=S.tp||{};let tn=0,tok=0;Object.values(S.tp).forEach(v=>{tn+=+v.n||0;tok+=+v.ok||0});
  const missN=Math.max(0,dn-tn),missOk=Math.max(0,dok-tok);
  Object.entries(byT).forEach(([k,v])=>{const t=S.tp[k]=S.tp[k]||{n:0,ok:0};if(v.n>t.n){t.n=v.n;t.ok=Math.max(t.ok,v.ok)}});
  const xp=dn&&dxp?Math.round(dxp*missN/dn):0;const coins=missOk*5;
  if(xp)S.xp=(S.xp||0)+xp;if(coins)S.coins=(S.coins||0)+coins;
  /* klær du har på deg men ikke eier lenger */
  const CL=X.CL||[];S.wardrobe=Array.isArray(S.wardrobe)?S.wardrobe:[];const back=[];
  Object.values(S.outfit||{}).forEach(id=>{const c=CL.find(x=>x.id===id);if(c&&c.p>0&&!c.adm&&!c.champ&&!S.wardrobe.includes(id)){S.wardrobe.push(id);back.push(c.n)}});
  S.repairDone=o.id;F.saveS();
  try{await P.db.doc('repair/'+P.uid).set({...o,done:1,doneAt:Date.now(),res:{missN,missOk,xp,coins,cl:back}})}catch(e){}
  const box=document.createElement('div');box.className='nickdlg';box.innerHTML=`<div class="box"><h3>Fremgangen din er reparert</h3><p>Noe av fremgangen din forsvant på grunn av en feil i spillet. Det er nå lagt tilbake:</p><ul>${missN?`<li>${missN} svar (${missOk} riktige) i temastatistikken</li>`:''}${xp?`<li>${xp} XP</li>`:''}${coins?`<li>${coins} mynter</li>`:''}${back.length?`<li>${esc(back.join(', '))}</li>`:''}</ul><button class="btn em" type="button">Takk!</button></div>`;
  box.querySelector('button').onclick=()=>box.remove();document.body.appendChild(box);try{F.render()}catch(e){}
 }catch(e){}finally{busy=false}}
 setTimeout(check,7000);setInterval(check,30000);
})();

/* ===== Sikkerhetskopi av fremgang + gjenoppretting fra admin ===== */
(function(){
 const PMT=window.__pmTrust||(()=>{});const P=window.PMB;if(!P||!window.PM||!window.PM._)return;const F=P.fn,X=window.PM._;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pad=n=>String(n).padStart(2,'0');
 const slot=d=>d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'-'+pad(d.getHours());
 const tpSum=tp=>{let n=0,ok=0;Object.values(tp||{}).forEach(o=>{n+=+(o&&o.n)||0;ok+=+(o&&o.ok)||0});return{n,ok}};
 function summary(s){s=s||{};const t=tpSum(s.tp);let dn=0,dok=0,dxp=0;Object.values(P.DAYS||{}).forEach(d=>{dn+=+d.n||0;dok+=+d.ok||0;dxp+=+d.xp||0});
  return{xp:+s.xp||0,coins:+s.coins||0,mons:Array.isArray(s.mons)?s.mons.length:0,monIds:(Array.isArray(s.mons)?s.mons:[]).map(m=>m&&m.k+':'+m.lv).slice(0,300),w:Array.isArray(s.wardrobe)?s.wardrobe.slice(0,200):[],items:s.items||{},cars:s.cars||[],badges:Object.keys(s.badges||{}).length,tpN:t.n,tpOk:t.ok,dayN:dn,dayOk:dok,dayXp:dxp,outfit:s.outfit||{}}}
 /* 1) sikkerhetskopi: én per time, med hele fremgangen */
 let lastBk=0;
 async function backup(force){const db=P.db,uid=P.uid,s=P.S;if(!db||!uid||!P.ready||!s||!Array.isArray(s.mons))return;if(!force&&Date.now()-lastBk<10*60000)return;lastBk=Date.now();
  try{const copy=JSON.parse(JSON.stringify(s));delete copy.ark;await db.doc('bk/'+uid+'/h/'+slot(new Date())).set({at:Date.now(),name:String(s.name||'').slice(0,16),sum:summary(s),s:JSON.stringify(copy).slice(0,800000)})}catch(e){}}
 let w0=0;const wt=setInterval(()=>{w0++;if(P.ready){clearInterval(wt);setTimeout(()=>backup(true),20000)}else if(w0>120)clearInterval(wt)},1000);
 setInterval(()=>{if(document.visibilityState==='visible')backup(false)},60000);
 /* 2) gjenoppretting: admin legger et dokument i config (bare eieren kan skrive der) */
 async function checkRestore(){const db=P.db,uid=P.uid,s=P.S;if(!db||!uid||!P.ready||!s)return;let d=null;for(const p of ['restore/'+uid,'config/restore-'+uid]){try{const r=await db.doc(p).get();const v=r.exists?r.data():null;if(v&&v.id&&X.admUid(v.by)&&!((s.restoreDone||{})[v.id])){d=v;break}}catch(e){}}
  if(!d||!d.id)return;PMT();s.restoreDone=s.restoreDone||{};if(s.restoreDone[d.id])return;
  const before=summary(s);const done=[];
  try{
   if(d.kind==='state'&&d.s){const v=typeof d.s==='string'?JSON.parse(d.s):d.s;const keep={restoreDone:s.restoreDone,_w:s._w,ark:s.ark};/* navnet beholdes: tilbakestilling skal ikke gi spilleren et gammelt navn */if(s.name)keep.name=s.name;if(s.nameLeft!=null)keep.nameLeft=s.nameLeft;Object.keys(s).forEach(k=>delete s[k]);Object.assign(s,v,keep);done.push('hele fremgangen fra '+(d.from||'sikkerhetskopi'))}
   if(d.kind==='fromDays'){/* bygg opp igjen ut fra dagsloggen, som ikke ble rørt */
    const byT={};let dn=0,dok=0,dxp=0;Object.values(P.DAYS||{}).forEach(day=>{dn+=+day.n||0;dok+=+day.ok||0;dxp+=+day.xp||0;Object.entries(day.byTopic||{}).forEach(([k,o])=>{const t=byT[k]=byT[k]||{n:0,ok:0};t.n+=+o.n||0;t.ok+=+o.ok||0})});
    const t0=tpSum(s.tp),lost=Math.max(0,dn-t0.n),lostOk=Math.max(0,dok-t0.ok);s.tp=s.tp||{};
    Object.entries(byT).forEach(([k,o])=>{const c=s.tp[k]||{n:0,ok:0};if(o.n>c.n)s.tp[k]={n:o.n,ok:Math.max(c.ok,o.ok)}});
    if(lost){const per=dxp&&dn?dxp/dn:(lostOk*10)/Math.max(1,lost);const add=Math.round(per*lost);s.xp=(+s.xp||0)+add;done.push(add+' XP');done.push(lost+' svar i statistikken')}
    let coins=d.coins!=null?+d.coins:lostOk*5;
    const wl=Array.isArray(d.wardrobe)?d.wardrobe:[];s.wardrobe=Array.isArray(s.wardrobe)?s.wardrobe:[];
    wl.forEach(id=>{const c=(X.CL||[]).find(x=>x.id===id);if(c&&!s.wardrobe.includes(id)){s.wardrobe.push(id);done.push(c.n);if(d.coins==null)coins-=+c.p||0}});
    coins=Math.max(0,Math.round(coins));if(coins){s.coins=(+s.coins||0)+coins;done.push(coins+' mynter')}}
   if(d.kind==='add'){if(+d.xp){s.xp=(+s.xp||0)+(+d.xp);done.push(d.xp+' XP')}if(+d.coins){s.coins=(+s.coins||0)+(+d.coins);done.push(d.coins+' mynter')}
    (Array.isArray(d.wardrobe)?d.wardrobe:[]).forEach(id=>{s.wardrobe=Array.isArray(s.wardrobe)?s.wardrobe:[];if(!s.wardrobe.includes(id)){s.wardrobe.push(id);done.push(id)}});
    Object.entries(d.items||{}).forEach(([k,n])=>{s.items=s.items||{};s.items[k]=(+s.items[k]||0)+(+n||0);done.push(n+' × '+k)});
    (Array.isArray(d.mons)?d.mons:[]).forEach(m=>{if(m&&m.k){s.mons=Array.isArray(s.mons)?s.mons:[];s.mons.push({id:Math.random().toString(36).slice(2,10),k:m.k,lv:Math.max(1,Math.min(50,+m.lv||5)),xp:0,ev:Math.max(0,Math.min(2,+m.ev||0)),from:'gjenopprettet',s:0});done.push('monster '+m.k)}})}
  }catch(e){console.error(e)}
  s.restoreDone[d.id]=Date.now();F.saveS();const after=summary(s);
  try{await db.doc('bk/'+uid+'/log/'+d.id).set({at:Date.now(),kind:d.kind,before,after,done})}catch(e){}
  try{F.render()}catch(e){}backup(true);
  /* satt tilbake på grunn av juks: egen melding som forklarer hvorfor og hva som endret seg */
  if(d.cheat&&d.kind==='state'){const c=d.cheat,tf=x=>new Date(+x).toLocaleString('nb-NO',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}),df=(a,b,u)=>{const n=b-a;return`<tr><td>${u}</td><td class="n">${a}</td><td class="n">${b}</td><td class="n" style="color:${n<0?'#c92a2a':'inherit'}">${n>0?'+':''}${n}</td></tr>`};
   const w=document.createElement('div');w.className='dlg on';w.style.zIndex=75;w.setAttribute('role','alertdialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-labelledby','cbH');
   w.innerHTML=`<div class="box" style="max-width:460px;text-align:center"><div style="font-size:44px" aria-hidden="true">🚨</div><h3 id="cbH">Ikke juks, admin fanga deg! 🤡</h3><p style="font-size:1.15em;margin:0 0 8px"><b>goofy ahhh goofy ahh</b></p><p>Du ${esc(c.what||'jukset')}${c.where?' ('+esc(c.where)+')':''}${c.when?' '+esc(tf(c.when)):''}.</p><p>Admin har derfor satt fremgangen din tilbake til slik den var <b>${esc(tf(c.to||d.at))}</b>. Alt du fikk etter det, er borte.</p><div class="scroll"><table style="margin:8px auto"><thead><tr><th></th><th class="n">Før</th><th class="n">Nå</th><th class="n">Endring</th></tr></thead><tbody>${df(before.coins,after.coins,'Mynter')}${df(before.xp,after.xp,'XP')}${df(before.mons,after.mons,'Monstre')}</tbody></table></div><p class="muted" style="font-size:.92em">Spill ærlig, så skjer ikke dette igjen.</p><button class="btn em" type="button">Jeg skjønner</button></div>`;
   w.querySelector('button').onclick=()=>w.remove();document.body.appendChild(w);try{F.hdr()}catch(e){}
   /* gi admin beskjed om at meldingen er levert */
   try{await db.collection('cheat').add({by:uid,name:String(s.name||'Trener').slice(0,16),at:Date.now(),kind:'seen',ref:d.id})}catch(e){}return}
  if(done.length){const w=document.createElement('div');w.className='dlg on';w.style.zIndex=75;w.innerHTML=`<div class="box" style="max-width:420px;text-align:center"><div style="font-size:40px">🛟</div><h3>Fremgangen din er reparert</h3><p>Noe av det du hadde forsvant på grunn av en feil i spillet. Admin har lagt det tilbake:</p><p><b>${done.map(esc).join(' · ')}</b></p><button class="btn em" type="button">Takk!</button></div>`;w.querySelector('button').onclick=()=>w.remove();document.body.appendChild(w)}}
 setInterval(()=>{try{checkRestore()}catch(e){}},30000);setTimeout(()=>{try{checkRestore()}catch(e){}},12000);
})();

/* ===== Admin: reparer fremgang (tap-sjekk + gjenoppretting) ===== */
(function(){
 const P=window.PMB;if(!P||!window.PM||!window.PM._||!window.PM._.SOC)return;const F=P.fn,X=window.PM._,SOC=X.SOC;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const isAdm=()=>{try{return!!P.uid&&X.admUid(P.uid)}catch(e){return false}};
 const nm=(id,fb)=>{const n=window.PMNICK&&window.PMNICK.of(id);return(n||fb||String((SOC.pl[id]||{}).name||'Trener').slice(0,16))+window.PMAT(id)};
 const ST={rows:[],at:0,busy:false,sel:'',inv:null,bk:[],log:[],msg:''};
 async function scan(){if(ST.busy||!P.db)return;ST.busy=true;draw();try{const r=await P.db.collection('stats').get();const rows=[];
   r.docs.forEach(d=>{const s=d.data()||{};let tn=0,tok=0;Object.values(s.tp||{}).forEach(o=>{tn+=+o.n||0;tok+=+o.ok||0});let dn=0,dok=0;(s.days||[]).forEach(x=>{dn+=+x.n||0;dok+=+x.ok||0});
    rows.push({id:d.id,name:s.name,tn,tok,dn,dok,lost:Math.max(0,dn-tn),xp:+s.xp||0})});
   ST.rows=rows.sort((a,b)=>b.lost-a.lost);ST.at=Date.now()}catch(e){}ST.busy=false;draw()}
 async function loadOne(id){ST.sel=id;ST.inv=null;ST.bk=[];ST.log=[];draw();try{const d=await P.db.doc('inv/'+id).get();ST.inv=d.exists?d.data():null}catch(e){}
  try{const r=await P.db.collection('bk/'+id+'/h').get();ST.bk=r.docs.map(d=>({id:d.id,...(d.data()||{}).sum,at:(d.data()||{}).at})).sort((a,b)=>b.at-a.at).slice(0,48)}catch(e){}
  try{const r=await P.db.collection('bk/'+id+'/log').get();ST.log=r.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.at||0)-(a.at||0))}catch(e){}draw()}
 function html(){const CL=X.CL||[];const r=ST.rows.find(x=>x.id===ST.sel);const inv=ST.inv;
  const worn=inv&&inv.o?Object.values(inv.o).filter(id=>{const c=CL.find(x=>x.id===id);return c&&c.p>0&&!c.adm&&!(inv.w||[]).includes(id)}):[];
  return`<h3>🛟 Reparer fremgang</h3><p class="muted" style="margin-top:0">Sjekker om noen har mistet fremgang. Dagsloggen lagres for seg, så hvis den viser flere svar enn statistikken, har noe blitt satt tilbake. Spillet tar også en sikkerhetskopi av alle hver time.</p>
  <div class="row"><button class="btn ghost" data-act="fxScan"${ST.busy?' disabled':''}>${ST.busy?'Sjekker …':'Sjekk alle'}</button></div>
  ${ST.rows.length?`<div class="fxscroll"><table class="fxt"><thead><tr><th>Spiller</th><th class="n">Svar i dagslogg</th><th class="n">Svar i statistikk</th><th>Status</th><th></th></tr></thead><tbody>${ST.rows.map(x=>`<tr${x.id===ST.sel?' class="on"':''}><td>${esc(nm(x.id,x.name))}</td><td class="n">${x.dn}</td><td class="n">${x.tn}</td><td>${x.lost>20?`<b class="noc">Mistet ca. ${x.lost} svar</b>`:'<span class="okc">OK</span>'}</td><td><button class="btn ghost" data-act="fxSel" data-id="${esc(x.id)}">Se</button></td></tr>`).join('')}</tbody></table></div>`:''}
  ${r?`<div class="fxone"><h4>${esc(nm(r.id,r.name))}</h4>
   ${r.lost>20?`<p>Mistet ca. <b>${r.lost}</b> svar (${Math.max(0,r.dok-r.tok)} riktige). «Reparer» legger tilbake statistikken, XP for de svarene, og mynter for de riktige svarene.</p>`:'<p class="muted">Ingen tap i statistikken.</p>'}
   ${worn.length?`<p>Har på seg, men eier ikke: <b>${worn.map(id=>esc((CL.find(c=>c.id===id)||{}).n||id)).join(', ')}</b>. Legges tilbake i garderoben.</p>`:''}
   <div class="row"><button class="btn em" data-act="fxFix" data-id="${esc(r.id)}">Reparer ${esc(nm(r.id,r.name))}</button></div>
   ${ST.log.length?`<h4 style="margin-top:12px">Reparasjoner</h4><ul class="fxl">${ST.log.map(l=>`<li>${new Date(l.at||0).toLocaleString('nb-NO',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}: ${esc((l.done||[]).join(' · ')||'ingen endring')}</li>`).join('')}</ul>`:''}
   ${ST.bk.length?`<h4 style="margin-top:12px">Sikkerhetskopier (én per time)</h4><div class="fxscroll"><table class="fxt"><thead><tr><th>Tid</th><th class="n">XP</th><th class="n">Mynter</th><th class="n">Monstre</th><th class="n">Klær</th><th class="n">Svar</th></tr></thead><tbody>${ST.bk.map(b=>`<tr><td>${new Date(b.at||0).toLocaleString('nb-NO',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</td><td class="n">${b.xp}</td><td class="n">${b.coins}</td><td class="n">${b.mons}</td><td class="n">${(b.w||[]).length}</td><td class="n">${b.tpN}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Ingen sikkerhetskopier ennå. De starter nå og tas hver time mens spilleren er pålogget.</p>'}
   ${ST.msg?`<p class="okc">${esc(ST.msg)}</p>`:''}</div>`:''}`}
 function draw(){if(!isAdm())return;const v=document.getElementById('v-admin');if(!v||!v.classList.contains('on'))return;let box=v.querySelector('#fxBox');
  if(!box){v.insertAdjacentHTML('beforeend','<div class="box gbw fxbox" id="fxBox" style="margin-top:16px"></div>');box=v.querySelector('#fxBox')}const h=html();if(box.dataset.h!==h){box.innerHTML=h;box.dataset.h=h}}
 P.ACT.fxScan=()=>scan();P.ACT.fxSel=b=>{ST.msg='';loadOne(b.dataset.id)};
 P.ACT.fxFix=async b=>{const id=b.dataset.id,CL=X.CL||[],inv=ST.inv;const worn=inv&&inv.o?Object.values(inv.o).filter(x=>{const c=CL.find(y=>y.id===x);return c&&c.p>0&&!c.adm&&!(inv.w||[]).includes(x)}):[];
  const d={id:'fix-'+Date.now().toString(36),kind:'fromDays',wardrobe:worn,by:P.uid,at:Date.now()};
  try{await P.db.doc('restore/'+id).set(d);ST.msg='Reparasjonen er sendt. Den skjer automatisk neste gang '+nm(id)+' er pålogget (innen 30 sekunder hvis hen er på nå).';F.toast('Reparasjon sendt til '+nm(id))}catch(e){ST.msg='';F.toast('Kunne ikke sende reparasjonen.')}draw()};
 {const o=P.R.admin;if(o)P.R.admin=(...a)=>{const r=o(...a);try{draw();if(!ST.at&&!ST.busy)scan()}catch(e){}return r}}
 setInterval(()=>{if(P.cur==='admin'&&isAdm()&&ST.sel&&Date.now()%60000<3000)loadOne(ST.sel)},3000);
})();

/* ===== Resultat etter spørsmål fra admin (sendte spørsmål og faste påminnelser) ===== */
(function(){
 const P=window.PMB;if(!P||!window.PM||!window.PM._||!window.PM._.SOC)return;const F=P.fn,SOC=window.PM._.SOC,A=P.ACT;
 const tally=()=>{const s=P.S||{};if(!s.qb||typeof s.qb!=='object')s.qb={n:0,ok:0,skip:0};return s.qb};
 function show(){const t=tally();const n=t.n+t.skip;if(!n)return;const ok=t.ok,pct=ok/n;P.S.qb={n:0,ok:0,skip:0};F.saveS();
  const lvl=pct>=.8?'hi':pct>=.5?'mid':'lo';
  const head=(lvl==='lo'?'':'Gratulerer! ')+`Du klarte ${ok} riktige av ${n} spørsmål`;
  const msg=lvl==='hi'?'Så bra! Eksamen ser lys ut. Du skal få A! 🅰️':lvl==='mid'?'Bra jobba! Litt mer øving, så sitter det helt. 💪':'Dette må du øve mer på! Tilbake til skolebenken. 📚';
  const icon=lvl==='hi'?'🏆':lvl==='mid'?'👍':'📚';
  const d=document.createElement('div');d.className='dlg on qbres';d.style.zIndex=74;
  d.innerHTML=`<div class="box ${lvl}"><div class="qb-i" aria-hidden="true">${icon}</div><h3>${head}</h3><div class="qb-bar"><i style="width:${Math.round(pct*100)}%"></i></div><p class="qb-p">${Math.round(pct*100)} % riktig${t.skip?` · ${t.skip} hoppet over`:''}</p><p class="qb-m">${msg}</p><button class="btn em" type="button">OK</button></div>`;
  d.querySelector('button').onclick=()=>d.remove();document.body.appendChild(d);
  if(lvl==='hi')try{F.burst()}catch(e){}}
 const pick=A.quizPick;if(pick)A.quizPick=b=>{const Z=SOC.quiz;const before=Z&&Z.pick;const r=pick(b);try{if(Z&&before==null&&Z.pick!=null){const q=F.byId(Z.qid);const t=tally();t.n++;if(q&&Z.pick===q.a)t.ok++;F.saveS()}}catch(e){}return r};
 const close=A.quizClose;if(close)A.quizClose=b=>{const last=(SOC.quizLeft||1)<=1;const r=close(b);if(last)setTimeout(()=>{if(!SOC.quiz)show()},900);return r};
 const skip=A.quizSkipAll;if(skip)A.quizSkipAll=async b=>{const left=Math.max(1,SOC.quizLeft||1);const t=tally();t.skip+=left;const r=await skip(b);setTimeout(show,600);return r};
})();

/* ===== Statue av dagens nr. 1 ved Sindre Lorentzen i Startbyen ===== */
(function(){
 const P=window.PMB;if(!P||!window.PM||!window.PM._)return;const F=P.fn,G=window.PM._;const NS='http://www.w3.org/2000/svg';
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pad=n=>String(n).padStart(2,'0');const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
 const SX=6,SY=4;let TOP=null,at=0,busy=false,key='';
 async function load(){if(busy||!P.db)return;busy=true;try{const [st,pr]=await Promise.all([P.db.collection('stats').get(),P.db.collection('profiles').get()]);const pl={};pr.docs.forEach(d=>pl[d.id]=d.data()||{});
   const allowed=window.PMTOP&&window.PMTOP.rows?new Set(window.PMTOP.rows().map(r=>r.me?P.uid:r.id)):null;const td=today();let best=null;
   st.docs.forEach(d=>{const s=d.data()||{};if(allowed&&allowed.size&&!allowed.has(d.id))return;const day=(s.days||[]).find(x=>x&&x.d===td);if(!day||!(+day.ok>0))return;const r={id:d.id,name:String((pl[d.id]||{}).name||s.name||'Trener').slice(0,16),ok:+day.ok,n:+day.n,o:(pl[d.id]||{}).o};if(!best||r.ok>best.ok||(r.ok===best.ok&&r.n<best.n))best=r});
   TOP=best;at=Date.now()}catch(e){}busy=false;paint()}
 function paint(){const svg=document.querySelector('#v-kart svg.mp');if(!svg)return;const here=((P.S||{}).reg||'start')==='start';let g=svg.querySelector('#statue1');
  if(!here||!TOP){if(g)g.remove();return}
  const nk=window.PMNICK&&window.PMNICK.of(TOP.id);const name=(nk||TOP.name)+window.PMAT(TOP.id);const k=TOP.id+'|'+name+'|'+TOP.ok+'|'+JSON.stringify(TOP.o||{});if(g&&g.dataset.k===k&&g.parentNode===svg&&svg.lastChild===g)return;
  if(g)g.remove();g=document.createElementNS(NS,'g');g.id='statue1';g.setAttribute('class','statue1');g.dataset.k=k;
  let fig='';try{fig=G.trainer(1.75,TOP.o||{})}catch(e){}
  /* gjør hele figuren svart-hvit direkte i tegningen (virker i alle nettlesere) */
  try{const T2=window.PMTRAINER2;const tmp=document.createElement('div');tmp.innerHTML=fig;const sv=tmp.querySelector('svg');const o=T2&&sv&&T2.decode(sv);
   if(o){const d=T2.draw(o);let s=d.s.replace(/<g class="(kaura|ksp|kl)"[\s\S]*?<\/g>/g,'');
    const gray=c=>{const m=/^#([0-9a-f]{6})$/i.exec(c);if(!m)return c;const v=parseInt(m[1],16),r=v>>16,g=v>>8&255,b=v&255;const y=Math.round(.299*r+.587*g+.114*b);const h=y.toString(16).padStart(2,'0');return'#'+h+h+h};
    s=s.replace(/fill="(#[0-9a-fA-F]{6})"/g,(m,c)=>'fill="'+gray(c)+'"').replace(/stroke="(#[0-9a-fA-F]{6})"/g,(m,c)=>'stroke="'+gray(c)+'"');
    const W=d.w,H=d.h,sc=Math.min(22/W,40/H);fig=`<svg class="tr2" width="${(W*sc).toFixed(1)}" height="${(H*sc).toFixed(1)}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" y="${(40-H*sc).toFixed(1)}">${s}</svg>`}}catch(e){}
  const X=SX*32,Y=SY*32,w=Math.max(30,Math.round(name.length*3.1+9));
  g.innerHTML=`<title>Dagens nr. 1: ${esc(name)} med ${TOP.ok} riktige i dag</title>
   <ellipse cx="${X+16}" cy="${Y+31}" rx="15" ry="3" fill="rgba(0,0,0,.25)"/>
   <rect x="${X+3}" y="${Y+21}" width="26" height="10" rx="1.5" fill="#b4b4b4" stroke="#1d1b33" stroke-width="1.2"/><rect x="${X+1}" y="${Y+19}" width="30" height="4" rx="1" fill="#d4d4d4" stroke="#1d1b33" stroke-width="1.2"/>
   <text x="${X+16}" y="${Y+29}" font-size="5.2" font-weight="900" text-anchor="middle" fill="#2a2a2a">NR 1</text>
   <g class="stfig" transform="translate(${X+3},${Y-21})">${fig}</g>
   <g class="stcrown"><path d="M${X+9} ${Y-12}l2 -5 3 3 3 -3 2 5z" fill="#e6e6e6" stroke="#1d1b33" stroke-width=".8"/></g>
   <rect x="${X+16-w/2}" y="${Y+33}" width="${w}" height="7" rx="3.5" fill="#f2f2f2" stroke="#1d1b33" stroke-width=".8"/><text x="${X+16}" y="${Y+38.3}" font-size="3.9" font-weight="800" text-anchor="middle" fill="#1d1b33">${esc(name)}</text>
   <text x="${X+16}" y="${Y-18}" font-size="5.6" font-weight="900" text-anchor="middle" fill="#1d1b33" stroke="#fffdf4" stroke-width="2" paint-order="stroke">NR1 I DAG</text>`;
  svg.appendChild(g)}
 window.__STATUE=()=>TOP;
 {const o=P.R.kart;if(o)P.R.kart=(...a)=>{const r=o(...a);try{paint()}catch(e){}return r}}
 setInterval(()=>{if(P.cur!=='kart')return;if(Date.now()-at>60000)load();else paint()},1500);setTimeout(load,4000);
})();


/* ===== Most Wanted-statue i sølv midt i gaten i Startbyen ===== */
(function(){
 const P=window.PMB;if(!P)return;const NS='http://www.w3.org/2000/svg';
 const MX=8,MY=5;/* midt i krysset, midt på kartet */
 const C={h:'#9aa1ab',H:'#c9ced5',f:'#dfe3e8',e:'#aeb4bc',g:'#3b3f47',G:'#f7f9fb',p:'#5a6069',n:'#b9bec6',m:'#868d97',w:'#7d838c',W:'#9aa0a8'};
 /* kort, bustete hår, runde briller, smil og t-skjorte */
 const ART=['..h.hHh.h.....','.hhHhhhHhhh...','..hhhhhhhhhh..','.hhffffffffhh.','.feeeffffeeef.','.gggggffggggg.','gGpGgggggGpGg.','.gGGgffffgGg..','..gg.ff.gg.f..','.fffffnnfffff.','..fffmmmmfff..','...ffffffff...','....ffffff....','..WWWwffwWWW..','.WWWWWwwWWWWW.','WWWWWWWWWWWWWW','WWWWWWWWWWWWWW'];
 function fig(x0,y0,u){let o='',i='';ART.forEach((r,y)=>[...r].forEach((k,x)=>{if(k==='.'||!C[k])return;o+=`<rect x="${(x0+x*u-.6).toFixed(2)}" y="${(y0+y*u-.6).toFixed(2)}" width="${(u+1.2).toFixed(2)}" height="${(u+1.2).toFixed(2)}" fill="#2b2e35"/>`;i+=`<rect x="${(x0+x*u).toFixed(2)}" y="${(y0+y*u).toFixed(2)}" width="${u}" height="${u}" fill="${C[k]}"/>`}));return o+i}
 function paint(){const svg=document.querySelector('#v-kart svg.mp');if(!svg)return;const here=((P.S||{}).reg||'start')==='start';let g=svg.querySelector('#mwStatue');
  if(!here){if(g)g.remove();return}
  if(g&&g.parentNode===svg)return;
  g=document.createElementNS(NS,'g');g.id='mwStatue';g.setAttribute('class','mwstatue');
  const X=MX*32,Y=MY*32,u=1.9,fx=X+16-7*u,fy=Y+17.5-ART.length*u;
  g.innerHTML=`<title>Most Wanted</title>
   <ellipse cx="${X+16}" cy="${Y+31}" rx="16" ry="3" fill="rgba(0,0,0,.28)"/>
   <rect x="${X+2}" y="${Y+20}" width="28" height="11" rx="1.5" fill="#b9bec6" stroke="#2b2e35" stroke-width="1.2"/>
   <rect x="${X}" y="${Y+17.5}" width="32" height="4" rx="1" fill="#e3e6ea" stroke="#2b2e35" stroke-width="1.2"/>
   <text x="${X+16}" y="${Y+26.4}" font-size="3.6" font-weight="900" text-anchor="middle" fill="#2b2e35">MOST</text>
   <text x="${X+16}" y="${Y+30}" font-size="3.6" font-weight="900" text-anchor="middle" fill="#2b2e35">WANTED</text>
   <g class="mwfig">${fig(fx,fy,u)}</g>
   <path d="M${X+5} ${fy+2}l1 -2 1 2 2 1 -2 1 -1 2 -1 -2 -2 -1z" fill="#fff"><animate attributeName="opacity" values="0;1;0" dur="2.4s" repeatCount="indefinite"/></path>
   <path d="M${X+27} ${fy+14}l.8 -1.6 .8 1.6 1.6 .8 -1.6 .8 -.8 1.6 -.8 -1.6 -1.6 -.8z" fill="#fff"><animate attributeName="opacity" values="1;0;1" dur="1.9s" repeatCount="indefinite"/></path>
   <text x="${X+16}" y="${fy-3}" font-size="5.6" font-weight="900" text-anchor="middle" fill="#c0262d" stroke="#fffdf4" stroke-width="2" paint-order="stroke">MOST WANTED</text>`;
  svg.appendChild(g)}
 {const o=P.R.kart;if(o)P.R.kart=(...a)=>{const r=o(...a);try{paint()}catch(e){}return r}}
 setInterval(()=>{if(P.cur==='kart')paint()},1500);setTimeout(paint,3000);
})();


/* ===== Trykk på statuen eller Månedens ansatt: les om den ===== */
(function(){
 const P=window.PMB;if(!P)return;const G=()=>(window.PM&&window.PM._)||{};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const nmOf=(id,n)=>{const k=window.PMNICK&&window.PMNICK.of(id);return(k||n||'Trener')+window.PMAT(id)};
 function dlg(html){document.getElementById('infoDlg')?.remove();const d=document.createElement('div');d.id='infoDlg';d.className='dlg on infodlg';d.style.zIndex=73;d.innerHTML=`<div class="box">${html}<div class="row" style="justify-content:center;margin-top:12px"><button class="btn em" type="button">Lukk</button></div></div>`;
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('button'))d.remove()});document.body.appendChild(d)}
 function statue(){const T=window.__STATUE&&window.__STATUE();if(!T)return;const me=T.id===P.uid;const nm=nmOf(T.id,T.name);const g=document.querySelector('#statue1 .stfig svg');const fig=g?g.outerHTML.replace(/ y="[^"]*"/,'').replace(/width="[^"]*" height="[^"]*"/,'width="66" height="110"'):'';const pct=T.n?Math.round(100*T.ok/T.n):0;
  dlg(`<div class="info-fig stone">${fig}</div><p class="info-tag">🗿 Statue · NR 1 I DAG</p><h3>${esc(nm)}${me?' (det er deg! 🎉)':''}</h3><p><b>${T.ok} riktige</b> av ${T.n} svar i dag (${pct} %).</p><p class="muted">Statuen ved Sindre Lorentzen hedrer den som har svart riktig på flest spørsmål i dag. Er det likt, vinner den som har brukt færrest forsøk. Den sjekkes hvert minutt og starter på nytt ved midnatt.</p><p><b>${me?'Hold plassen ut dagen!':'Vil du stå her? Svar riktig på flest spørsmål i dag!'}</b></p>`)}
 function motm(){const T=window.PMTOP;const r=T&&T.top&&T.top();if(!r){dlg('<p class="info-tag">🏆 Månedens ansatt</p><h3>Ingen ennå</h3><p>Månedens ansatt er alltid nr. 1 på topplisten. Svar riktig for å komme øverst!</p>');return}
  let fig='';try{fig=G().trainer?G().trainer(4,r.o):''}catch(e){}const nm=nmOf(r.me?P.uid:r.id,r.name);
  dlg(`<div class="info-fig gold">${fig}</div><p class="info-tag">🏆 Månedens ansatt · Kontoret</p><h3>${esc(nm)}${r.me?' (det er deg! 🎉)':''}</h3><p><b>Nr. 1 på topplisten</b> med ${r.pts} poeng.</p><p>${r.aok} riktige av ${r.an} svar${r.acc!=null?` (${r.acc} % riktig)`:''} · ${r.xp} XP</p><p class="muted">Rammen på veggen i Kontoret viser alltid den som er nr. 1 på topplisten. Poengene teller både hvor mange riktige du har og hvor stor andel som er riktig. Går noen forbi, bytter bildet med en gang.</p>`)}
 document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
  if(t.closest('#v-kart svg.mp #statue1')){e.stopPropagation();e.preventDefault();statue();return}
  if(t.closest('#v-kart svg.mp .motm')){e.stopPropagation();e.preventDefault();motm()}},true);
})();


/* ===== Admin: testbruker for å se appen som en vanlig spiller ===== */
(function(){
 const P=window.PMB;if(!P||!P.R)return;
 function box(){const v=document.getElementById('v-admin');if(!v||!v.classList.contains('on')||v.querySelector('#tstBox')||!window.PM_ACCOUNT||!window.PM_ACCOUNT.toTest)return;
  const h=v.querySelector('h2');if(!h)return;
  h.insertAdjacentHTML('afterend','<div class="box gbw tstbox" id="tstBox"><div><b>🧪 Testbruker</b><p class="muted" style="margin:2px 0 0">Spill som en vanlig spiller og sjekk at alt virker. Du kommer tilbake til admin med ett trykk øverst på skjermen.</p></div><button class="btn em" type="button" data-tst>Bytt til testbrukeren</button></div>');
  v.querySelector('[data-tst]').onclick=async e=>{const b=e.currentTarget;b.disabled=true;b.textContent='Bytter …';try{await window.PM_ACCOUNT.toTest()}catch(er){b.disabled=false;b.textContent='Bytt til testbrukeren';P.fn.toast('Klarte ikke å bytte: '+((er&&er.message)||er))}}}
 {const o=P.R.admin;if(o)P.R.admin=(...a)=>{const r=o(...a);try{box()}catch(e){}return r}}
})();


/* ===== Admin: klassens vanskeligste spørsmål og nedlasting av resultater ===== */
(function(){
 const P=window.PMB;if(!P||!P.R||!window.PM||!window.PM._)return;const F=P.fn,X=window.PM._,SOC=X.SOC;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const isAdm=()=>{try{return!!P.uid&&X.admUid(P.uid)}catch(e){return false}};
 const byId=id=>(P.MCQ||[]).find(q=>q.id===id);
 const nm=id=>{const n=window.PMNICK&&window.PMNICK.of(id);return n||String(((SOC.pl||{})[id]||{}).name||((SOC.stats||{})[id]||{}).name||'Trener').slice(0,16)};
 /* spørsmål flest i klassen bommer på: summerer feilsvar fra alle spillere */
 function hard(){const agg={};Object.entries(SOC.stats||{}).forEach(([id,st])=>{(Array.isArray(st&&st.miss)?st.miss:[]).forEach(m=>{if(!m||!m.id)return;const q=byId(m.id);if(!q)return;const a=agg[m.id]||(agg[m.id]={q,n:0,wrong:0,ppl:0});const n=+m.n||0,ok=+m.ok||0;a.n+=n;a.wrong+=Math.max(0,n-ok);a.ppl++})});
  return Object.values(agg).filter(a=>a.wrong>0).sort((a,b)=>b.ppl-a.ppl||b.wrong-a.wrong||(b.wrong/b.n)-(a.wrong/a.n)).slice(0,15)}
 window.__HARD=hard;
 let open=false;
 function html(){const H=hard();const top=open?H:H.slice(0,5);
  return`<div class="row" style="justify-content:space-between;align-items:center"><h3 style="margin:0">🔥 Klassens vanskeligste spørsmål</h3><button class="btn ghost" type="button" data-hd="csv">⬇️ Last ned resultater (Excel)</button></div>
  <p class="muted" style="margin:6px 0 10px">Spørsmålene flest spillere har svart feil på. Send ett til alle som er pålogget, eller velg «🔥 Klassens vanskeligste spørsmål» som tema i Felles quiz.</p>
  ${H.length?`<ol class="hdlist">${top.map(a=>`<li><div><b>${esc(a.q.q)}</b><small class="okc">Riktig: ${esc(a.q.o[a.q.a])}</small><small class="muted">${a.ppl} spiller${a.ppl===1?'':'e'} har bommet · ${a.wrong} feil av ${a.n} svar (${Math.round(100*a.wrong/Math.max(1,a.n))} % feil)</small></div><button class="btn em" type="button" data-hd="send" data-q="${esc(a.q.id)}">Send til alle</button></li>`).join('')}</ol>${H.length>5?`<button class="btn ghost" type="button" data-hd="more">${open?'Vis færre':'Vis alle '+H.length}</button>`:''}`:'<p class="muted">Ingen har bommet på noe ennå.</p>'}`}
 function draw(){if(!isAdm())return;const v=document.getElementById('v-admin');if(!v||!v.classList.contains('on'))return;let b=v.querySelector('#hdBox');
  if(!b){const after=v.querySelector('#lqBox')||v.querySelector('.grid')||v.querySelector('h2');if(!after)return;after.insertAdjacentHTML('afterend','<div class="box gbw hdbox" id="hdBox" style="margin-top:16px"></div>');b=v.querySelector('#hdBox')}
  const h=html();if(b.dataset.h!==h){b.innerHTML=h;b.dataset.h=h}}
 document.addEventListener('click',async e=>{const t=e.target.closest&&e.target.closest('#hdBox [data-hd]');if(!t)return;const k=t.dataset.hd;
  if(k==='more'){open=!open;draw();return}
  if(k==='csv'){csv();return}
  if(k==='send'){const on=Object.keys(SOC.pl||{}).filter(id=>id!==P.uid&&X.isOnline&&X.isOnline(id));if(!on.length){F.toast('Ingen andre er pålogget nå.');return}t.disabled=true;
   let n=0;for(const id of on){try{await P.db.collection('quiz/'+id+'/q').add({qid:t.dataset.q,from:P.uid,rw:25,at:Date.now()+n});n++}catch(er){}}
   F.toast(n?'Spørsmålet er sendt til '+n+' spiller'+(n===1?'':'e')+'.':'Kunne ikke sende.');t.disabled=false}});
 /* resultater som fil som åpnes i Excel (semikolon og BOM, så æøå og kolonner blir riktige) */
 function csv(){const td=new Date(),pad=n=>String(n).padStart(2,'0'),today=td.getFullYear()+'-'+pad(td.getMonth()+1)+'-'+pad(td.getDate());
  const TOP=P.TOP||{},rows=[['Navn','Sist aktiv','XP','Mynter','Svar totalt','Riktig %','Svar i dag','Riktig i dag %','Svakeste tema','Sterkeste tema','Prøveeksamener','Beste prøveeksamen','Monstre fanget']];
  const ids=[...new Set([...Object.keys(SOC.stats||{}),...Object.keys(SOC.pl||{})])].filter(id=>id!==P.uid);
  ids.forEach(id=>{const st=(SOC.stats||{})[id]||{},pl=(SOC.pl||{})[id]||{};let n=0,ok=0;const tp=st.tp||{};const r=Object.entries(tp).filter(([k,v])=>TOP[k]&&+v.n>=3).map(([k,v])=>({k,a:(+v.ok||0)/(+v.n||1)}));Object.values(tp).forEach(v=>{n+=+v.n||0;ok+=+v.ok||0});
   r.sort((a,b)=>a.a-b.a);const day=(st.days||[]).find(d=>d&&d.d===today)||{};const ex=(st.exams||[]);const last=Math.max(+pl.last||0,+st.at||0);
   rows.push([nm(id),last?new Date(last).toLocaleString('nb-NO'):'',st.xp||0,pl.coins!=null?pl.coins:(st.coins||0),n,n?Math.round(100*ok/n):'',+day.n||0,day.n?Math.round(100*(+day.ok||0)/day.n):'',r[0]?(TOP[r[0].k].n+' ('+Math.round(r[0].a*100)+' %)'):'',r.length>1?(TOP[r[r.length-1].k].n+' ('+Math.round(r[r.length-1].a*100)+' %)'):'',ex.length,ex.length?Math.max(...ex.map(x=>+x.score||0)):'',st.caught||0])});
  const q=v=>{v=String(v??'');return/[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const body='\ufeff'+rows.map(r=>r.map(q).join(';')).join('\r\n');
  const url=URL.createObjectURL(new Blob([body],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='prosjektmon-resultater-'+today+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  F.toast('Resultatene er lastet ned ('+(rows.length-1)+' spillere).')}
 /* boksen er fjernet etter ønske; __HARD brukes fortsatt av Felles quiz */
})();

/* ===== Daglig banner om Sems matcha drage =====
   Glir ned fra toppen (som «Melding til alle») én gang om dagen, bare for dem som ikke har dragen ennå.
   Venter til spilleren ikke er midt i noe (skriver, kjemper, svarer på spørsmål eller har et vindu åpent), og ikke når de allerede er hos Sem. */
(function(){
 const P=window.PMB,G=window.PM&&window.PM._;if(!P||!G||!G.hook)return;const F=P.fn,H=G.hook;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const MS=10000,LS='pm-mtnudge',t0=Date.now();
 const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
 const has=()=>{const s=P.S||{};return(Array.isArray(s.mons)?s.mons:[]).some(m=>m&&m.k==='mt')};
 const seen=()=>{const s=P.S||{};let l='';try{l=localStorage.getItem(LS)||''}catch(e){}return s.mtNudge===day()||l===day()};
 const MSG=[['Ta en matcha fra Sem i dag 🍵','Har du fått Sems matcha drage ennå? Gå innom tehuset, ta en kopp matcha.']];
 function busy(){const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return true;
  if(H.GS&&H.GS.busy)return true;return!!document.querySelector('#popDlg,.pq,.dlg.on,#lqInv,#admBanner,#mtBanner,#pmMust,#vlKnock,[data-busy]')}
 function show(){const s=P.S||{},d=day();s.mtNudge=d;try{localStorage.setItem(LS,d)}catch(e){}try{F.saveS()}catch(e){}
  const [h,t]=MSG[0];
  const n=document.createElement('div');n.id='mtBanner';n.setAttribute('role','status');n.setAttribute('aria-live','polite');
  n.innerHTML=`<span class="mbic">🐉</span><div class="mbtx"><p class="mbtag">Fra Sems Matcha Garden</p><p><b>${esc(h)}</b><br>${esc(t)}</p></div><div class="mbbt"><button type="button" class="btn em" data-mb="go">🍵 Gå til Sem</button></div><button type="button" class="anx" data-mb="x" aria-label="Lukk">✕</button><div class="abbar" aria-hidden="true"><i style="animation-duration:${MS}ms"></i></div>`;
  document.body.appendChild(n);requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add('on')));
  const hide=()=>{if(n._g)return;n._g=1;clearTimeout(tm);n.classList.remove('on');setTimeout(()=>n.remove(),350)},tm=setTimeout(hide,MS);
  n.addEventListener('click',e=>{const b=e.target.closest('[data-mb]');if(!b)return;hide();if(b.dataset.mb==='go'){try{F.go('kart')}catch(e){}try{H.travel('dal',8,4)}catch(e){}}})}
 function tick(){if(document.visibilityState!=='visible'||!P.uid||(P.db&&!P.ready))return;if(Date.now()-t0<30000)return;
  const s=P.S||{};if(!s.mons||has()||seen()||(s.reg||'start')==='dal'||busy())return;show()}
 setInterval(tick,5000);
})();


/* ===== Admin: navigasjon, søk og sammenleggbare bokser =====
   Endrer ikke innholdet i boksene, bare legger på en verktøylinje og lar deg folde bokser sammen.
   Linjen ligger rett før #v-admin (ikke inni), så «Flytt bokser» teller boksene som før. */
(function(){
 const P=window.PMB;if(!P)return;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const CK='pm-admCol';let col={};try{col=JSON.parse(localStorage.getItem(CK)||'{}')||{}}catch(e){}
 const saveCol=()=>{try{localStorage.setItem(CK,JSON.stringify(col))}catch(e){}};
 let q='';
 const view=()=>document.getElementById('v-admin');
 const head=b=>{const h=b.querySelector('h3,h2');if(!h||h.closest('.box')!==b)return null;let hd=h;while(hd.parentElement&&hd.parentElement!==b)hd=hd.parentElement;return hd.parentElement===b?{h,hd}:null};
 const title=h=>(h.textContent||'').replace(/\s*\(\d+\)\s*/g,' ').replace(/\s+/g,' ').trim();
 const boxes=()=>{const v=view();if(!v)return[];return[...v.querySelectorAll('.box')].filter(b=>!b.parentElement.closest('.box')&&!b.closest('.dlg,.nickdlg'))};
 function nav(){let n=document.getElementById('admNav');const v=view();if(!v)return null;
  if(!n){n=document.createElement('div');n.id='admNav';n.className='admnav';n.setAttribute('role','search');
   n.innerHTML=`<div class="admnav-r"><input type="search" id="admQ" placeholder="Søk i admin … (f.eks. påminnelse, mynter, spiller)" aria-label="Søk i admin" autocomplete="off"><button type="button" class="btn ghost" data-adm="fold">Fold sammen alle</button><button type="button" class="btn ghost" data-adm="open">Åpne alle</button></div><div class="admnav-c" role="list" aria-label="Hopp til boks"></div>`;
   v.parentNode.insertBefore(n,v);
   n.querySelector('#admQ').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();apply()});
   n.addEventListener('click',e=>{const b=e.target.closest('[data-adm],[data-go]');if(!b)return;
    if(b.dataset.adm==='fold'||b.dataset.adm==='open'){const c=b.dataset.adm==='fold';boxes().forEach(x=>{const t=x.dataset.admt;if(t){if(c)col[t]=1;else delete col[t]}});saveCol();apply();return}
    const t=b.dataset.go,x=boxes().find(y=>y.dataset.admt===t);if(!x)return;if(col[t]){delete col[t];saveCol();apply()}
    x.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});x.classList.remove('admflash');void x.offsetWidth;x.classList.add('admflash')})}
  return n}
 let busy=false;
 function apply(){if(busy)return;const v=view();if(!v||!v.classList.contains('on')){return}busy=true;try{
  const n=nav();if(!n)return;const list=[];
  {const st=[document.getElementById('appTop'),document.getElementById('tabs')].find(x=>x&&x.offsetParent!==null&&getComputedStyle(x).position==='sticky'),tp=(st?Math.round(st.getBoundingClientRect().height):0)+'px';if(n.style.getPropertyValue('--admtop')!==tp){n.style.setProperty('--admtop',tp);v.style.setProperty('--admtop',tp)}}
  boxes().forEach(b=>{const x=head(b);if(!x)return;const t=title(x.h);if(!t)return;b.dataset.admt=t;
   x.hd.classList.add('admhd');x.h.classList.add('admh');
   if(!x.h.dataset.admk){x.h.dataset.admk=1;x.h.tabIndex=0;x.h.setAttribute('role','button')}
   const c=!q&&!!col[t];b.classList.toggle('admc',c);x.h.setAttribute('aria-expanded',String(!c));
   const hit=!q||(b.textContent||'').toLowerCase().includes(q)||[...b.querySelectorAll('input,textarea')].some(i=>(i.value||'').toLowerCase().includes(q));
   b.classList.toggle('admq',!hit);if(hit)list.push(t)});
  const c=n.querySelector('.admnav-c'),h=list.map(t=>`<button type="button" role="listitem" class="admchip${col[t]&&!q?' off':''}" data-go="${esc(t)}">${esc(t.length>34?t.slice(0,32)+'…':t)}</button>`).join('')||'<span class="muted">Ingen treff.</span>';
  if(c.dataset.h!==h){c.dataset.h=h;c.innerHTML=h}}finally{busy=false}}
 const tog=h=>{const b=h.closest('.box'),t=b&&b.dataset.admt;if(!t||q)return;if(col[t])delete col[t];else col[t]=1;saveCol();apply()};
 document.addEventListener('click',e=>{const h=e.target.closest&&e.target.closest('#v-admin .admh');if(!h||e.target.closest('button,a,input,select,textarea,label'))return;tog(h)});
 document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const h=e.target.closest&&e.target.closest('#v-admin .admh');if(h&&e.target===h){e.preventDefault();tog(h)}});
 let t=0;const kick=()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;apply()})};
 const start=()=>{const v=view();if(!v){setTimeout(start,1000);return}
  new MutationObserver(m=>{if(m.every(r=>r.target.closest&&r.target.closest('#admNav')))return;kick()}).observe(v,{childList:true,subtree:true});
 /* mobil: søkelinja i admin skjules når man ruller nedover (så den ikke dekker skjermen) og kommer tilbake når man ruller opp */
 {let ly=window.scrollY;window.addEventListener('scroll',()=>{const n=document.getElementById('admNav');if(!n)return;const y=window.scrollY,dy=y-ly;ly=y;
  if(window.innerWidth>760||n.contains(document.activeElement)){n.classList.remove('hid');return}
  if(y<80||dy<-6)n.classList.remove('hid');else if(dy>6)n.classList.add('hid')},{passive:true})}
  new MutationObserver(kick).observe(v,{attributes:true,attributeFilter:['class']});kick()};
 start();
})();

/* ===== Én fane om gangen =====
   Samme bruker kan bare spille i én fane eller på én enhet om gangen. Åpner du spillet et nytt sted, låses det gamle:
   det viser en melding, lagrer ingenting (PM_LOCK, så det ikke overskriver fremgangen fra den nye fanen) og tar ikke imot tastetrykk.
   «Spill her» tar over og laster siden på nytt med fersk fremgang. Samme nettleser: BroadcastChannel (straks).
   Andre enheter: data/users/<uid>/tab oppdateres hvert 15. sekund. Admins kan ha så mange faner de vil. */
(function(){
 const P=window.PMB;if(!P||!window.PM||!window.PM._)return;const X=window.PM._;
 const SK='pm-tabsid',OFF='pm-taboff',HB=15000,STALE=45000;
 let sid='';try{sid=sessionStorage.getItem(SK)||''}catch(e){}if(!sid){sid='t'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);try{sessionStorage.setItem(SK,sid)}catch(e){}}
 const nonce=Math.random().toString(36).slice(2,10);
 let on=false,off=false,gen=0,started=false;/* gen: teller som øker hver gang en fane tar over. Klokkene på ulike enheter kan gå feil, så vi sammenligner ikke tidspunkter */
 const isAdm=()=>{try{return X.admUid(P.uid)}catch(e){return false}};
 const bc=('BroadcastChannel' in window)?new BroadcastChannel('pm-tab'):null;
 const path=()=>'data/users/'+P.uid+'/tab';
 function lock(where){if(off)return;off=true;on=false;window.PM_LOCK=true;try{sessionStorage.setItem(OFF,'1')}catch(e){}
  let d=document.getElementById('tabLock');if(!d){d=document.createElement('div');d.id='tabLock';d.className='tablock';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','tabLockH');document.body.appendChild(d)}
  d.innerHTML=`<div class="box"><h3 id="tabLockH">Spillet er åpent et annet sted</h3><p>Du spiller allerede i ${where==='dev'?'en annen nettleser eller på en annen enhet':'en annen fane'}. Du kan bare spille ett sted om gangen.</p><p class="muted" style="margin-top:0">Ingenting går tapt: fremgangen din lagres der du spiller nå.</p><button class="btn em" type="button" id="tabTake">Spill her i stedet</button></div>`;
  d.querySelector('#tabTake').onclick=take;setTimeout(()=>{const b=document.getElementById('tabTake');b&&b.focus()},50)}
 function take(){try{sessionStorage.removeItem(OFF)}catch(e){}window.PM_LOCK=false;claim(true).finally(()=>location.reload())}
 async function claim(force){on=true;off=false;if(bc)try{bc.postMessage({uid:P.uid,sid,nonce,k:'claim'})}catch(e){}
  if(P.db)try{const d=await P.db.doc(path()).get();const v=d.exists?d.data():null;gen=(+((v||{}).gen)||0)+1;await P.db.doc(path()).set({sid,gen,at:Date.now()})}catch(e){}}
 async function beat(){if(!on||off||!P.db||!P.uid||isAdm())return;
  try{const d=await P.db.doc(path()).get();const v=d.exists?d.data():null;
   if(v&&v.sid&&v.sid!==sid&&((+v.gen||0)>gen||(+v.gen||0)===gen&&String(v.sid)>sid)){lock('dev');return}
   await P.db.doc(path()).set({sid,gen:Math.max(gen,+((v||{}).gen)||0),at:Date.now()})}catch(e){}}
 if(bc)bc.onmessage=e=>{const m=e.data||{};if(!m||m.uid!==P.uid||isAdm())return;
  if(m.k==='claim'&&m.nonce!==nonce&&on)lock('tab');
  else if(m.k==='who'&&on&&m.nonce!==nonce)bc.postMessage({uid:P.uid,sid,nonce,k:'here',vis:document.visibilityState==='visible'});
  else if(m.k==='here'&&m.nonce!==nonce)GOT=true};
 let GOT=false;
 async function start(){if(started)return;if(!P.uid||!P.ready){setTimeout(start,1000);return}if(isAdm())return;started=true;
  let wasOff=false;try{wasOff=sessionStorage.getItem(OFF)==='1'}catch(e){}
  /* en fane som ble låst og så lastet seg selv på nytt (f.eks. ved oppdatering), forblir låst */
  if(wasOff){lock('tab');return}
  /* skjult fane: ikke ta over fra en fane som er i bruk */
  if(document.visibilityState!=='visible'){
   if(bc){GOT=false;bc.postMessage({uid:P.uid,nonce,k:'who'});await new Promise(r=>setTimeout(r,400));if(GOT){lock('tab');return}}
   if(P.db)try{const d=await P.db.doc(path()).get();const v=d.exists?d.data():null;if(v&&v.sid&&v.sid!==sid&&Date.now()-(+v.at||0)<STALE){lock('dev');return}}catch(e){}}
  await claim()}
 /* låst fane: ikke la taster eller klikk nå spillet */
 const stop=e=>{if(!off)return;const t=e.target;if(t&&t.closest&&t.closest('#tabLock'))return;e.stopPropagation();if(e.type!=='keyup')e.preventDefault()};
 ['keydown','keyup','click','pointerdown','touchstart'].forEach(k=>window.addEventListener(k,stop,true));
 setInterval(beat,HB);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')beat()});
 setTimeout(start,1500);
})();
