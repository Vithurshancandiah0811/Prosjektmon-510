/* ===== Villa H&V: Hevar og Vithus mansion =====
   Hage med privatjet (TikTok-kulisse), 5 etasjer + kjeller og Tullerommene.
   Bare eierne går rett inn. Andre må spørre om lov ved porten i Boligfeltet.
   Hver eier har sitt eget dokument villaown/<bruker>, signert med den hemmelige eierkoden (ECDSA P-256).
   Bare dokumenter med gyldig signatur for nettopp den brukeren teller. Ordkoden (nøkkel ADMK) teller bare for admins. */
try{delete window.__pmTrust}catch(e){window.__pmTrust=undefined}/* tillitsfunksjonen skal ikke kunne kalles fra konsollen */
(function(){
'use strict';
const P=window.PMB,G=window.PM&&window.PM._;if(!P||!G||!G.hook||!G.REG)return;
const H=G.hook,REG=G.REG,F=P.fn,A=P.ACT,R=P.R,SOC=G.SOC||{};
const S=()=>P.S||{};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=32;
const rk=()=>S().reg||'start';
const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const toast=m=>{try{F.toast(m)}catch(e){}};
const sfx=k=>{try{H.sfx(k)}catch(e){}};
const save=()=>{try{F.saveS()}catch(e){}try{F.hdr&&F.hdr()}catch(e){}};
const coins=()=>S().coins||0;
const pay=n=>{H.coin(n);save()};
const myName=()=>String(S().name||'Trener').slice(0,16);
const rnd=a=>a[Math.floor(Math.random()*a.length)];

/* ---------------- kartene ---------------- */
const V={
 v_ute:{n:'Villa H&V · Hagen',map:['mmmmmmmmmmmmaaaa','mmmmmmmmmmmm...a','mmmmmmmmmmmm...a','mmmmmmmdmmmr...a','a..............a','a.bb.ff...jjjjj.','a.bb.ff...jjjjj.','a..............a','a..............a','aaaaaaaggaaaaaaa']},
 v_e1:{n:'Villa H&V · 1. etasje',map:['WWWWWWWWWWWWWWWW','WttttttEEkkkkkkW','W..............W','g.vvv.....iiii.W','W.........iiii.W','W.ooo..........W','g.....l...nnnn.g','Wff......bnnnn.W','W..............W','WWWWWWWddWWWWWWW']},
 v_k:{n:'Villa H&V · Kjelleren',map:['WWWWWWWWWWWWWWWW','WvvvvvEEWaa..bbW','W.......W......W','W.......W......W','W.ooooo.Wcc..eeW','W..............W','Wuu.....W......W','Wh.....uW......W','W.......W......W','WWWWWWWWWWWWrrrW']},
 v_e2:{n:'Villa H&V · 2. etasje',map:['WWWWWWWWWWWWWWWW','WzzyyllEE..hhhhW','W.........n....W','W.qqq....kkkk..W','W.qqq....kkkk..W','W.........u....W','W........jjjj..W','W.mm.....jjjj..W','W..............W','WWWWWWWWWWWWWWWW']},
 v_e3:{n:'Villa H&V · 3. etasje',map:['WWWWWWWWWWWWWWWW','W..........EEafW','W.sssssssss....W','W.sssssssss.e..W','Wbsssssssss....W','W.sssssssss.a.fW','W.sssssssss....W','W..........aff.W','Wll............W','WWWWWWWWWWWWWWWW']},
 v_e4:{n:'Villa H&V · 4. etasje',map:['WWWWWWWWWWWWWWWW','WgggvvWEEWvvgggW','W.....W..W.....W','Wbb...W..W...bbW','Wbb..........bbW','W.....W..W.....W','Wm....W..W....mW','W.....W..W.....W','W.....W..W.....W','WWWWWWWxxWWWWWWW']},
 v_e5:{n:'Villa H&V · 5. etasje',map:['WWWWWWWWWWWWWWWW','fffffeeeeeeyyyyy','W..t...........W','W..............W','W.iii....dd..EEW','W.iii....dd....W','W..............W','Wggg..hx..m...jW','W..............W','WWWWWWWWWWWWWWWW']},
 v_tull:{n:'Villa H&V · Tullerommene',map:['WWWWWWWWWWWWWWWW','WWaWWbWWcWWdWWWW','W..............W','W..............W','W..............W','W......k.......W','W..............W','W..............W','WWeWWfWWgWWhWxxW','WWWWWWWWWWWWWWWW']}
};
const VK=Object.keys(V);
const ADMK=2;/* nøkkelen til ordkoden: gjelder bare for admins */
const isAdm=id=>{try{return!!(G.admUid&&G.admUid(id))}catch(e){return false}};
VK.forEach(k=>{REG[k]={n:V[k].n,pal:{g:'#cfc6b0',g2:'#c6bda6'},map:V[k].map.slice(),ex:{}}});
const inV=()=>VK.includes(rk());
H.FLY.v_ute=[7,8];
/* porten fra Boligfeltet */
if(REG.bolig&&REG.bolig.map[9]){const m=REG.bolig.map;m[9]=m[9].slice(0,8)+'v'+m[9].slice(9)}

/* ---------------- eiere og lov til å gå inn ---------------- */
const VS={owners:[],open:'',mine:null,loaded:0,reqs:{},handled:{},wait:null,guest:[]};
const db=()=>P.db,uid=()=>P.uid;
const ownerList=()=>VS.owners;
const isOwner=id=>ownerList().includes(id||uid());
/* bare villaens eiere styrer villaen: ikke admins og ikke appens eier */
const canManage=()=>isOwner();
const pn=id=>{if(id===uid())return myName();const p=(SOC.pl||{})[id]||{};return String(p.name||'Ukjent').slice(0,16)};
const ownerNames=()=>{const n=ownerList().map(pn);return n.length?n.join(' og '):'Hevar og Vithu'};
const online=id=>Date.now()-(+(((SOC.pl||{})[id]||{}).last)||0)<60000;
/* eiernøkler: én til Hevar, én til Vithu og én ordkode. Bare de offentlige delene står her. */
const VPUBS=[{kty:'EC',crv:'P-256',x:'CPK0f7fTFc3JY9gEJlAaPfdYToCQKCZUts8Ag8RzZtM',y:'EdSvPsoEF-jrOL8XMWM2u3xhz1IXanstXV3x3xeRzmY'},{kty:'EC',crv:'P-256',x:'UDrYdqxyao171ABjD7z29ts2W4qFecii30rwIRvl9LE',y:'_P7YwR8vBSGTn4U4e6T_Z4kh_h_StAWRk5AuHN_3OeU'},{kty:'EC',crv:'P-256',x:'MeM9glwzFDuEbe6vE2mGFsfZZjaDR4w9uLomavznpqs',y:'oD-xoRcVyO7HXxBs_QJOa038hlG9BbpDQNfeRfauXMQ'}];
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=t=>{t=String(t).replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';const s_=atob(t),u=new Uint8Array(s_.length);for(let i=0;i<s_.length;i++)u[i]=s_.charCodeAt(i);return u};
const vmsg=id=>new TextEncoder().encode('villa-hv:'+id);
const PUBK={};const pubKey=async n=>PUBK[n]||(PUBK[n]=await crypto.subtle.importKey('jwk',VPUBS[n],{name:'ECDSA',namedCurve:'P-256'},false,['verify']));
const VOK={};async function sigOk(id,sig,n){n=+n||0;if(!VPUBS[n])return false;const k_=id+'|'+n+'|'+sig;if(k_ in VOK)return VOK[k_];let ok=false;try{ok=await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},await pubKey(n),ub64(sig),vmsg(id))}catch(e){}return VOK[k_]=ok}
async function loadCfg(){try{const d=db();if(!d)return;const sn=await d.collection('villaown').get();const own=[],guest=[];let open='';VS.mine=null;
 for(const doc of sn.docs){const v=doc.data()||{};if(typeof v.sig!=='string'||!(await sigOk(doc.id,v.sig,v.k)))continue;if(+v.k===ADMK&&!isAdm(doc.id))continue;own.push(doc.id);if(v.open===day())open=v.open;if(v.gk&&typeof v.gk.h==='string'&&+v.gk.exp>Date.now())guest.push({h:v.gk.h,exp:+v.gk.exp,by:String(v.gk.by||v.name||'').slice(0,16)});if(doc.id===uid())VS.mine=v}
 VS.owners=own;VS.open=open;VS.guest=guest;VS.loaded=Date.now()}catch(e){}}
async function saveMine(patch){const v={...(VS.mine||{}),...patch,at:Date.now()};await db().doc('villaown/'+uid()).set(v);VS.mine=v}
setInterval(()=>{if(document.visibilityState==='visible')loadCfg()},30000);setTimeout(()=>loadCfg().then(claim),2500);
/* hemmelig eierlenke (?villa=…): den som åpner den mens den er logget inn, blir eier. Bare fingeravtrykket av koden står her. */
/* den hemmelige eierkoden er den private nøkkelen (d). Med den signerer du din egen bruker. */
const VKEY='pm-villa-code';
/* prøv koden mot begge nøklene. Svarer med signatur og hvilken nøkkel, eller null. */
/* en kort kode (som et ord) gjøres om til nøkkel med SHA-256, så selve ordet står aldri i koden */
async function codeKeys(c){c=String(c).trim();const ds=[c];try{ds.push(b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(c))))}catch(e){}return ds}
async function signWith(c,id){const ds=await codeKeys(c);for(const d of ds)for(let n=0;n<VPUBS.length;n++){try{const key=await crypto.subtle.importKey('jwk',{...VPUBS[n],d,ext:true},{name:'ECDSA',namedCurve:'P-256'},false,['sign']);const sig=b64u(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,vmsg(id)));if(await sigOk(id,sig,n))return{sig,k:n}}catch(e){}}return null}
/* er du logget inn på en ekte konto (ikke en tom gjestespiller)? I Claude-versjonen finnes ikke gjester. */
async function realUser(){try{const B=window.PM_BACKEND,c=B&&B.client&&B.client();if(!c)return true;const r=await c.auth.getUser();const u=r&&r.data&&r.data.user;return!!(u&&!u.is_anonymous)}catch(e){return true}}
/* gjør deg til eier med koden. Svarer med en melding om hvordan det gikk. */
async function claimCode(c){if(!uid()||!db())return{ok:false,wait:true,msg:'Spillet er ikke ferdig lastet ennå.'};
 if(!(await signWith(c,'test')))return{ok:false,msg:'Eierkoden er feil. Sjekk at du har kopiert hele koden.'};
 if(!(await realUser()))return{ok:false,wait:true,msg:'Du er ikke logget inn på brukeren din her. Logg inn (🔐 nede i hjørnet), så blir du eier av villaen med en gang.'};
 await loadCfg();if(VS.owners.includes(uid()))return{ok:true,msg:'Du er allerede eier av Villa H&V.'};
 const sg=await signWith(c,uid());if(sg&&sg.k===ADMK&&!isAdm(uid()))return{ok:false,msg:'Denne eierkoden virker bare for admins.'};if(!sg)return{ok:false,msg:'Klarte ikke å lage eierbeviset. Prøv igjen.'};
 try{await saveMine({sig:sg.sig,k:sg.k,name:myName()})}catch(e){return{ok:false,msg:'Databasen ville ikke lagre deg som eier ('+(e&&(e.code||e.message)||'feil')+').'}}
 await loadCfg();if(!VS.owners.includes(uid()))return{ok:false,msg:'Lagringen ble ikke med. Prøv igjen om litt.'};
 return{ok:true,msg:'🏰 Du er nå eier av Villa H&V!'}}
/* eierlenke (?villa=…): huskes til du er logget inn, så du kan logge inn etter at du åpnet lenken */
async function claim(){const q=new URLSearchParams(location.search),c=q.get('villa');
 if(c){try{localStorage.setItem(VKEY,c)}catch(e){}q.delete('villa');const r=q.toString();history.replaceState(null,'',location.pathname+(r?'?'+r:'')+location.hash)}
 let k='';try{k=localStorage.getItem(VKEY)||''}catch(e){}if(!k)return;
 const res=await claimCode(k);
 if(res.wait){if(!claim.told&&uid()){claim.told=1;toast(res.msg)}setTimeout(claim,4000);return}
 try{localStorage.removeItem(VKEY)}catch(e){}toast(res.msg);if(res.ok)try{F.render()}catch(e){}}

/* ---------------- gjestekode: en eier lager en kode som virker i 10 minutter ----------------
   Bare fingeravtrykket (SHA-256) av koden lagres i eierens villaown-dokument, sammen med når den går ut. */
const GMIN=10,GCH='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const gnorm=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
async function sha(t){return b64u(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))}
const ghash=c=>sha('villa-guest:'+gnorm(c));
/* koden admin virker for admins (fingeravtrykket av ordet, ikke ordet selv) */
const ADMH='jGl25bVBBBW96Qi9Te4V37Fnqchz_Eu4qB9vKrRIqRg';
async function makeGuest(){const r=crypto.getRandomValues(new Uint8Array(6));const c=[...r].map(x=>GCH[x%GCH.length]).join('');
 const exp=Date.now()+GMIN*60000;await saveMine({gk:{h:await ghash(c),exp,by:myName()}});return{c,exp}}
async function useGuest(c){if(!uid()||!db())return{ok:false,msg:'Spillet er ikke ferdig lastet ennå.'};
 const raw=String(c||'').trim();if(!raw)return{ok:false,msg:'Skriv inn gjestekoden først.'};
 let by='';if(await sha(raw)===ADMH){if(!isAdm(uid()))return{ok:false,msg:'Denne koden virker bare for admins.'};by='admin'}
 else{await loadCfg();const h=await ghash(raw),g=VS.guest.find(x=>x.h===h&&x.exp>Date.now());if(!g)return{ok:false,msg:'Gjestekoden er feil eller har gått ut. Gjestekoder virker bare i '+GMIN+' minutter.'};by=g.by||'eieren'}
 S().villaPass={day:day(),by};S().villaBan=null;save();return{ok:true,msg:'🎟️ Gjestekoden virker! Velkommen til Villa H&V.'}}
const mmss=ms=>{ms=Math.max(0,ms);return Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0')};
function guestWin(c,exp){const o=ov('🎟️ Gjestekode',`<p>Gi denne koden til den som skal inn. Den skrives inn ved porten.</p><div class="oncode" style="font-size:28px;letter-spacing:4px;text-align:center;margin:10px 0;user-select:all">${esc(c)}</div><p class="muted" style="text-align:center" data-gt>Virker i ${mmss(exp-Date.now())}</p><p class="muted">Den som bruker koden, får pass ut dagen. En ny kode erstatter den gamle.</p><div class="row"><button class="btn" data-v="copy">📋 Kopier</button><button class="btn ghost" data-v="kill">Slett koden</button></div>`,o=>{
  const t=setInterval(()=>{const e=o.querySelector('[data-gt]');if(!e)return;const l=exp-Date.now();e.textContent=l>0?'Virker i '+mmss(l):'Koden har gått ut.'},1000);o._stop=()=>clearInterval(t);
  o.on('copy',()=>{try{navigator.clipboard.writeText(c);toast('Koden er kopiert.')}catch(e){toast('Kunne ikke kopiere. Skriv den av.')}});
  o.on('kill',async()=>{try{await saveMine({gk:null});await loadCfg();closeOv();toast('Gjestekoden er slettet.')}catch(e){toast('Kunne ikke slette koden.')}})})}

const banned=()=>{const b=S().villaBan;return!!(b&&b.day===day())};
const hasPass=()=>{const p=S().villaPass;if(isOwner())return true;if(banned())return false;return!!(p&&p.day===day())||VS.open===day()};
function gate(){if(H.GS.busy)return;
 if(hasPass()){H.travel('v_ute',7,8);setTimeout(()=>toast(isOwner()?'Velkommen hjem, '+myName()+'!':'Porten glir opp. Velkommen til Villa H&V!'),300);return}
 const on=ownerList().filter(online);
 ov('🔒 Villa H&V er privat',`<div class="vlgate">${gateSvg()}</div><p>Bare <b>${esc(ownerNames())}</b> kan gå rett inn. Vil du inn, må du spørre en av dem om lov.</p>${banned()?`<p><b>🚪 Du ble kastet ut i dag av ${esc(S().villaBan.by||'eieren')}.</b> Du kan spørre om lov igjen, men en eier må slippe deg inn.</p>`:''}
 <p class="muted">${on.length?'Pålogget nå: '+esc(on.map(pn).join(', '))+'.':'Ingen av eierne er pålogget akkurat nå, men du kan prøve likevel. Forespørselen venter i 3 minutter.'}</p>
 <div class="row"><button class="btn em" data-v="ask">🔔 Spør om lov</button>${canManage()?'<button class="btn ghost" data-v="mgr">Hvem eier villaen?</button>':''}</div>
 <details style="margin-top:12px"><summary class="muted" style="cursor:pointer">🎟️ Jeg har gjestekode</summary><div class="row" style="margin-top:8px"><input type="text" data-vguest placeholder="Skriv inn gjestekoden" autocomplete="off" autocapitalize="characters" style="flex:1;min-width:0"><button class="btn" data-v="guest">Gå inn</button></div><p class="muted" data-vgmsg style="margin:6px 0 0"></p></details>
 <details style="margin-top:8px"><summary class="muted" style="cursor:pointer">🔑 Jeg er eier og har eierkode</summary><div class="row" style="margin-top:8px"><input type="text" data-vcode placeholder="Lim inn eierkoden" autocomplete="off" style="flex:1;min-width:0"><button class="btn" data-v="code">Bli eier</button></div><p class="muted" data-vmsg style="margin:6px 0 0"></p></details>`,o=>{
  o.on('ask',()=>{closeOv();ask()});o.on('mgr',()=>{closeOv();manager()});
  o.on('guest',async b=>{const m=o.querySelector('[data-vgmsg]');b.disabled=true;m.textContent='Sjekker …';const r=await useGuest(o.querySelector('[data-vguest]').value);b.disabled=false;m.textContent=r.msg;if(r.ok){sfx('lvl');toast(r.msg);setTimeout(()=>{closeOv();gate()},700)}});
  o.on('code',async b=>{const inp=o.querySelector('[data-vcode]'),m=o.querySelector('[data-vmsg]');let c=String(inp.value||'').trim();const mm=/[?&]villa=([^&#\s]+)/.exec(c);if(mm)c=decodeURIComponent(mm[1]);if(!c){m.textContent='Lim inn koden først.';return}
   b.disabled=true;m.textContent='Sjekker …';const r=await claimCode(c);b.disabled=false;m.textContent=r.msg;if(r.ok){toast(r.msg);setTimeout(()=>{closeOv();gate()},900)}})})}
function gateSvg(){return`<svg viewBox="0 0 220 90" width="220" height="90" aria-hidden="true"><rect x="0" y="70" width="220" height="20" fill="#7cc46a"/><rect x="18" y="12" width="16" height="70" fill="#e8d8a8" stroke="#1d1b33" stroke-width="2"/><rect x="186" y="12" width="16" height="70" fill="#e8d8a8" stroke="#1d1b33" stroke-width="2"/><circle cx="26" cy="10" r="8" fill="#ffc92e" stroke="#1d1b33" stroke-width="2"/><circle cx="194" cy="10" r="8" fill="#ffc92e" stroke="#1d1b33" stroke-width="2"/>${[...Array(13)].map((_,i)=>`<rect x="${38+i*11.3}" y="${24-Math.sin(i/12*Math.PI)*12}" width="4" height="${58+Math.sin(i/12*Math.PI)*12}" fill="#c99a00" stroke="#1d1b33" stroke-width="1"/>`).join('')}<rect x="36" y="44" width="148" height="5" fill="#c99a00" stroke="#1d1b33" stroke-width="1"/><rect x="80" y="30" width="60" height="18" rx="3" fill="#1d1b33"/><text x="110" y="43" text-anchor="middle" font-family="'Press Start 2P',monospace" font-size="8" fill="#ffc92e">H&amp;V</text></svg>`}
async function ask(){const d=db(),me=uid();if(!d||!me){toast('Du må være pålogget for å spørre.');return}
 const at=Date.now();try{await d.doc('villareq/'+me).set({name:myName(),at,st:'ask'})}catch(e){toast('Kunne ikke sende forespørselen.');return}
 sfx('msg');VS.wait={at,until:at+180000};
 const o=ov('🔔 Du banker på porten',`<div class="vlwait"><span class="vlbell">🔔</span><p>Venter på svar fra <b>${esc(ownerNames())}</b> …</p><p class="muted" id="vlWaitT">3:00 igjen</p></div><div class="row"><button class="btn ghost" data-v="stop">Gi opp</button></div>`,o=>{o.on('stop',()=>{VS.wait=null;closeOv();try{db().doc('villareq/'+me).set({name:myName(),at:Date.now(),st:'gone'})}catch(e){}})});
 o.dataset.wait=1}
async function pollAnswer(){const w=VS.wait;if(!w)return;const d=db(),me=uid();if(!d||!me)return;
 const t=document.getElementById('vlWaitT');const left=Math.max(0,w.until-Date.now());if(t)t.textContent=Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0')+' igjen';
 if(!left){VS.wait=null;closeOv();ov('Ingen svar',`<p>Ingen svarte på døra. Kanskje de sover, eller sitter i bassenget med hodetelefoner på.</p><p class="muted">Prøv igjen senere.</p>`);return}
 try{const a=await d.doc('villaok/'+me).get();if(!a.exists)return;const v=a.data()||{};if(+v.req!==w.at)return;VS.wait=null;closeOv();
  if(v.ok){S().villaPass={day:day(),by:String(v.by||'')};S().villaBan=null;save();sfx('lvl');ov('🎉 Du fikk lov!',`<p><b>${esc(v.by||'Eieren')}</b> slapp deg inn i Villa H&V. Passet gjelder ut dagen.</p><div class="row"><button class="btn em" data-v="in">Gå inn</button></div>`,o=>o.on('in',()=>{closeOv();H.travel('v_ute',7,8)}))}
  else{sfx('no');ov('🚫 Nei',`<p><b>${esc(v.by||'Eieren')}</b> sa nei denne gangen.</p><p class="muted">Butleren rister beklagende på hodet og lukker porten.</p>`)}}catch(e){}}
setInterval(pollAnswer,2500);
/* eierne får varsel når noen banker på */
async function pollReqs(){const d=db();if(!d||!uid()||!isOwner()||document.visibilityState!=='visible')return;
 try{const sn=await d.collection('villareq').get();const now=Date.now();
  for(const doc of sn.docs){const id=doc.id,v=doc.data()||{},at=+v.at||0;if(id===uid()||v.st!=='ask'||now-at>180000||VS.handled[id]===at)continue;
   try{const a=await d.doc('villaok/'+id).get();if(a.exists&&+(a.data()||{}).req===at){VS.handled[id]=at;continue}}catch(e){}
   VS.handled[id]=at;knock(id,String(v.name||'Noen').slice(0,16),at)}}catch(e){}}
setInterval(pollReqs,4000);
/* når noen banker på: banner som glir ned fra toppen, ikke et vindu over hele skjermen.
   Står til en eier svarer, eller til forespørselen går ut (3 min). Timeren nederst viser hvor lang tid som er igjen. */
const KQ=[],KMS=180000;
function knock(id,name,at){if(document.getElementById('vlKnock')){if(!KQ.some(k=>k[0]===id&&k[2]===at))KQ.push([id,name,at]);return}
 const left=at+KMS-Date.now();if(left<=0)return;sfx('msg');try{navigator.vibrate&&navigator.vibrate([80,40,80])}catch(e){}
 const n=document.createElement('div');n.id='vlKnock';n.setAttribute('role','alert');
 n.innerHTML=`<span class="vkic">🔔</span><div class="vktx"><p class="vktag">Det banker på porten til Villa H&amp;V</p><p><b>${esc(name)}</b> spør om å komme inn.</p></div><div class="vkbt"><button class="btn em" data-k="yes">✅ Slipp inn</button><button class="btn ghost" data-k="no">🚫 Nei</button></div><div class="vkbar" aria-hidden="true"><i style="animation-duration:${KMS}ms;animation-delay:-${KMS-left}ms"></i></div>`;
 document.body.appendChild(n);requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.add('on')));
 const hide=()=>{if(n._gone)return;n._gone=1;clearTimeout(tm);clearInterval(chk);n.classList.remove('on');setTimeout(()=>{n.remove();knockNext()},350)};
 const tm=setTimeout(hide,left);
 /* har en annen eier allerede svart? da står det hvem som slapp inn (eller sa nei), og banneret forsvinner etter 4 sek */
 const chk=setInterval(async()=>{if(n._mine||n._done)return;try{const a=await db().doc('villaok/'+id).get();const v=a.exists?a.data()||{}:null;if(!v||+v.req!==at||n._mine||n._done)return;
  n._done=1;clearTimeout(tm);clearInterval(chk);const by=String(v.by||'En annen eier').slice(0,16);
  n.querySelector('.vktx').innerHTML=`<p class="vktag">Det banket på porten til Villa H&amp;V</p><p>${v.ok?'✅':'🚫'} <b>${esc(by)}</b> ${v.ok?'slapp':'sa nei til'} <b>${esc(name)}</b>${v.ok?' inn':''}.</p>`;
  const bt=n.querySelector('.vkbt');if(bt)bt.remove();const bar=n.querySelector('.vkbar');if(bar)bar.remove();setTimeout(hide,4000)}catch(e){}},2000);
 const ans=async ok=>{if(n._done)return;n._mine=1;n.querySelectorAll('button').forEach(b=>b.disabled=true);try{await db().doc('villaok/'+id).set({ok:ok?1:0,by:myName(),at:Date.now(),req:at});toast(ok?name+' er sluppet inn.':'Du sa nei til '+name+'.')}catch(e){toast('Kunne ikke sende svaret.');n._mine=0;n.querySelectorAll('button').forEach(b=>b.disabled=false);return}hide()};
 n.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b&&!b.disabled)ans(b.dataset.k==='yes')})}
function knockNext(){while(KQ.length){const k=KQ.shift();if(Date.now()-k[2]<KMS){knock(...k);return}}}
function manager(){if(!isOwner()){toast('Bare eierne kan endre villaen.');return}
 const o=ov('🏰 Eiere av Villa H&V',`<p>Eiere: <b>${esc(ownerNames())}</b></p><p class="muted">Eierne går rett inn, får varsel når noen banker på, og kan slippe folk inn. Man blir eier med den hemmelige eierkoden, og ingen andre kan endre det. Admins kan bli eier med admin-koden.</p>
 <label class="vlownr" style="margin-top:10px"><input type="checkbox" data-open${VS.open===day()?' checked':''}> <b>Åpent hus i dag</b> <small>(alle kan gå inn uten å spørre)</small></label>
 <div class="row" style="margin-top:10px"><button class="btn em" data-v="save">Lagre</button><button class="btn" data-v="gk">🎟️ Lag gjestekode (${GMIN} min)</button></div>`,o=>{
  o.on('gk',async b=>{b.disabled=true;try{const g=await makeGuest();await loadCfg();guestWin(g.c,g.exp)}catch(e){b.disabled=false;toast('Kunne ikke lage gjestekode ('+(e&&(e.code||e.message)||'feil')+').')}});
  o.on('save',async()=>{const on=o.querySelector('[data-open]').checked;try{await saveMine({open:on?day():''})}catch(e){toast('Kunne ikke lagre ('+(e&&(e.code||e.message)||'feil')+').');return}await loadCfg();closeOv();toast(on?'Åpent hus i dag! Alle kan gå inn.':'Villaen er privat igjen.');try{F.render()}catch(e){}})})}

/* ---------------- felles vindu ---------------- */
function ov(title,html,setup,force){if(!force)closeOv();const d=document.createElement('div');d.className='pq vlov';d.dataset.busy='1';
 d.innerHTML=`<div class="pqbox vlpb"><div class="vlhd"><b>${title}</b><button class="vlx" data-vx aria-label="Lukk">✕</button></div><div class="vlbd">${html}</div></div>`;
 document.body.appendChild(d);const hs={};d.on=(k,f)=>{hs[k]=f};
 d.addEventListener('click',e=>{if(e.target.closest('[data-vx]')){closeOv(d);return}const b=e.target.closest('[data-v]');if(b&&!b.disabled&&hs[b.dataset.v])hs[b.dataset.v](b,e)});
 if(setup)setup(d);return d}
function closeOv(d){(d?[d]:[...document.querySelectorAll('.vlov')]).forEach(o=>{try{o._stop&&o._stop()}catch(e){}if(o.dataset.wait&&VS.wait){VS.wait=null}o.remove()})}
window.addEventListener('keydown',e=>{const o=document.querySelector('.vlov');if(!o)return;if(e.target.closest&&e.target.closest('input,textarea,select'))return;
 if(e.key==='Escape'){closeOv();return}if(o._key){const r=o._key(e,true);if(r){e.preventDefault()}}
 if(/^(Arrow|w$|a$|s$|d$|W$|A$|S$|D$| $|e$|E$)/.test(e.key)){e.stopImmediatePropagation();if(e.key.startsWith('Arrow')||e.key===' ')e.preventDefault()}},true);
window.addEventListener('keyup',e=>{const o=document.querySelector('.vlov');if(o&&o._keyup)o._keyup(e)},true);

/* ---------------- lyd ---------------- */
let AC=null;const sndOn=()=>!(S().flags&&S().flags.snd===0);
const ac=()=>{if(!sndOn())return null;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}};
function tone(f,dur,type,vol,when,slide){const a=ac();if(!a)return;const t=a.currentTime+(when||0),o=a.createOscillator(),g=a.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.2,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.05)}
function noise(dur,vol,freq,when,type){const a=ac();if(!a)return;const t=a.currentTime+(when||0),n=Math.max(1,Math.floor(a.sampleRate*dur)),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=type||'highpass';f.frequency.value=freq||1000;const g=a.createGain();g.gain.value=vol||.3;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}
const nf=n=>440*Math.pow(2,(n-69)/12);

/* ---------------- belønning fra minispill (maks 300 mynter om dagen) ---------------- */
const CAP=300;
function reward(n,what){n=Math.max(0,Math.round(n));const s=S();if(!s.vlDay||s.vlDay.d!==day())s.vlDay={d:day(),c:0};const room=Math.max(0,CAP-s.vlDay.c),g=Math.min(n,room);s.vlDay.c+=g;if(g)pay(g);else save();
 return g?`+${g} mynter${what?' for '+what:''}`:n?'Du har tjent maks fra villaspillene i dag (300 mynter). Spill for æren!':''}

/* ---------------- tegning ---------------- */
const INK='#1d1b33';
const r=(x,y,w,h,f,ex)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${ex?' '+ex:''}/>`;
const sk=(w)=>`stroke="${INK}" stroke-width="${w||2}"`;
const tx=(x,y,t,sz,f,ex)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="'Press Start 2P',monospace" font-size="${sz}" fill="${f}"${ex?' '+ex:''}>${t}</text>`;
const sh=(x,y,w)=>`<ellipse cx="${x+w/2}" cy="${y}" rx="${w/2}" ry="4" fill="#000" opacity=".2"/>`;
const npc=(o,X,Y,name)=>`<g transform="translate(${X+3},${Y+1})">${(()=>{try{return G.trainer(1.9,o,false)}catch(e){return''}})()}${name?`<text class="m-nm" x="13" y="-2" text-anchor="middle">${esc(name)}</text>`:''}</g>`;
const BUTLER={hat:'hat-none',shirt:'sk-s',acc:'none',skin:'hud-1'},DEAL1={hat:'hat-none',shirt:'sk-w',acc:'none',skin:'hud-3'},DEAL2={hat:'hat-none',shirt:'sk-gd',acc:'none',skin:'hud-4'};
/* sammenhengende grupper av samme tegn */
function comps(map){const seen={},out=[];for(let y=0;y<10;y++)for(let x=0;x<16;x++){const c=map[y][x],k=x+','+y;if(seen[k])continue;seen[k]=1;const q=[[x,y]];let x1=x,y1=y,x2=x,y2=y;
 while(q.length){const[a,b]=q.pop();x1=Math.min(x1,a);y1=Math.min(y1,b);x2=Math.max(x2,a);y2=Math.max(y2,b);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const nx=a+dx,ny=b+dy,kk=nx+','+ny;if(nx<0||ny<0||nx>15||ny>9||seen[kk]||map[ny][nx]!==c)return;seen[kk]=1;q.push([nx,ny])})}
 out.push({c,x:x1,y:y1,w:x2-x1+1,h:y2-y1+1})}return out}
const liftSvg=(X,Y,W)=>`${r(X,Y,W,32,'#b08a3a',sk())}${r(X+3,Y+4,W/2-4,26,'#e8d9a8',sk(1.2))}${r(X+W/2+1,Y+4,W/2-4,26,'#e8d9a8',sk(1.2))}<path d="M${X+W/2-8} ${Y+12}h4M${X+W/2+4} ${Y+12}h4" stroke="#b08a3a" stroke-width="2"/>${r(X+W/2-9,Y-1,18,7,'#1d1b33')}${tx(X+W/2,Y+5,'HEIS',4,'#ffc92e')}`;
/* gulv */
function floor(k,x,y){const X=x*T,Y=y*T;
 if(k==='v_ute'){const drive=(x===7||x===8)&&y>=4&&y<=8||y===4&&x>=7&&x<=11;if(drive)return r(X,Y,32,32,'#d9cfb8')+r(X+1,Y+1,14,14,'#e6dcc4')+r(X+17,Y+17,14,14,'#e6dcc4');if(x>=12&&y>=1&&y<=3)return r(X,Y,32,32,'#9aa0ad');return r(X,Y,32,32,(x+y)%2?'#7cc46a':'#74bb62')+((x*7+y*3)%5===0?r(X+8,Y+10,3,3,'#ffd23f')+r(X+20,Y+21,3,3,'#ff8fb5'):'')}
 if(k==='v_e1')return r(X,Y,32,32,(x+y)%2?'#f4efe4':'#e6dcc8')+`<path d="M${X} ${Y}l32 32" stroke="#d8ccb0" stroke-width=".6" opacity=".7"/>`;
 if(k==='v_k')return x>=9?r(X,Y,32,32,'#5a5e68')+((x===11||x===12)?r(X+15,Y,2,32,'#ffc92e'):'')+r(X,Y+31,32,1,'#4a4e58'):r(X,Y,32,32,(x+y)%2?'#2a2340':'#251f3a')+r(X,Y+30,32,2,'#3a2f5a');
 if(k==='v_e2')return r(X,Y,32,32,'#7a1a24')+`<path d="M${X+16} ${Y+4}l12 12l-12 12l-12 -12z" fill="#8e2430" stroke="#c99a3a" stroke-width=".8"/>`+r(X+15,Y+15,2,2,'#ffc92e');
 if(k==='v_e3')return x>=11?r(X,Y,32,32,(x+y)%2?'#cfe3c4':'#c4dab8')+r(X+4,Y+4,24,24,'none','stroke="#b2cba6" stroke-width="1"'):r(X,Y,32,32,(x+y)%2?'#e8f4fb':'#d8ecf6')+r(X,Y+31,32,1,'#bcd6e6')+r(X+31,Y,1,32,'#bcd6e6');
 if(k==='v_e4'){const L=x<6,Rr=x>9,c=L?['#c08a5a','#b47e50']:Rr?['#b98b5e','#ab7e52']:['#d8c8a8','#cfbf9e'];let s='';for(let i=0;i<4;i++)s+=r(X,Y+i*8,32,8,c[(x+i+y)%2])+r(X+((x*5+i*11)%4)*8,Y+i*8,1,8,'#8a5a34',`opacity=".4"`);return s}
 if(k==='v_e5')return r(X,Y,32,32,(x+y)%2?'#1c1f2b':'#202433')+`<path d="M${X+4} ${Y+28}l10 -10" stroke="#fff" stroke-width="1" opacity=".07"/>`;
 if(k==='v_tull')return r(X,Y,32,32,(x+y)%2?'#ff5ab0':'#ffe14a')+`<circle cx="${X+16}" cy="${Y+16}" r="4" fill="${(x+y)%2?'#ffe14a':'#5ad8ff'}" opacity=".7"/>`;
 return r(X,Y,32,32,'#ccc')}
/* vegger */
function wall(k,x,y){const X=x*T,Y=y*T,back=y===0||(k==='v_tull'&&y<=1)||(k==='v_e4'&&y===1&&(x===6||x===9)),bot=y===9||(k==='v_tull'&&y===8);
 const C={v_e1:['#f6ead0','#c99a3a'],v_k:['#1a1530','#7a2aff'],v_e2:['#3a1a14','#c99a3a'],v_e3:['#f4fbff','#5ab0e0'],v_e4:[x<7?'#2f3f6b':x>8?'#2f5e45':'#e8dcc4','#c99a3a'],v_e5:['#14161f','#ffc92e'],v_tull:['#7a2bd1','#ffe14a']}[k]||['#888','#555'];
 if(bot)return r(X,Y,32,32,C[0])+r(X,Y,32,4,C[1])+r(X,Y+4,32,1.5,'#000','opacity=".25"');
 if(back)return r(X,Y,32,32,C[0])+r(X,Y+26,32,6,C[1])+r(X,Y+26,32,1.5,'#fff','opacity=".35"')+(k==='v_tull'?`<circle cx="${X+10}" cy="${Y+10}" r="3" fill="#ffe14a"/><circle cx="${X+24}" cy="${Y+18}" r="2" fill="#5ad8ff"/>`:'');
 return r(X,Y,32,32,C[0])+r(X+(x===0?27:x===15?0:12),Y,5,32,C[1],'opacity=".8"')}

/* gjenstander: DR[region][tegn](X,Y,W,H,x,y) */
const trophy=(X,Y,c,s)=>`<path d="M${X-5*s} ${Y}h${10*s}l-1 ${6*s}q-4 ${4*s} -8 0z" fill="${c}" stroke="${INK}" stroke-width="1"/><path d="M${X-5*s} ${Y+1*s}q-3 0 -2 ${3*s}l2 ${1*s}M${X+5*s} ${Y+1*s}q3 0 2 ${3*s}l-2 ${1*s}" stroke="${c}" stroke-width="1.4" fill="none"/>${r(X-1,Y+6*s,2,3*s,c)}${r(X-3*s,Y+9*s,6*s,2*s,'#5a3a1a')}`;
const car=(X,Y,c,c2,flip)=>`<g transform="${flip?`translate(${X*2+64},0) scale(-1,1)`:''}">${sh(X+4,Y+28,56)}${r(X+6,Y+3,8,6,INK,'rx="2"')}${r(X+6,Y+23,8,6,INK,'rx="2"')}${r(X+46,Y+3,8,6,INK,'rx="2"')}${r(X+46,Y+23,8,6,INK,'rx="2"')}<path d="M${X+3} ${Y+10}q0 -5 6 -6h40q10 1 12 8v8q-2 7 -12 8h-40q-6 -1 -6 -6z" fill="${c}" ${sk()}/><path d="M${X+22} ${Y+8}h16q6 2 6 8q0 6 -6 8h-16q-3 -8 0 -16z" fill="#1d2a44" stroke="${INK}" stroke-width="1.2"/><path d="M${X+26} ${Y+10}h8" stroke="#9fd8ff" stroke-width="1.5"/>${r(X+3,Y+14,4,4,c2)}${r(X+54,Y+9,4,3,'#fff3a0')}${r(X+54,Y+20,4,3,'#fff3a0')}${r(X+10,Y+15,10,2,c2)}</g>`;
const arcade=(X,Y,scr,lbl,col)=>`${sh(X+2,Y+31,28)}${r(X+4,Y-14,24,45,col,sk()+' rx="2"')}${r(X+7,Y-10,18,14,'#0a0a14',sk(1))}${scr}${r(X+4,Y+8,24,6,'#2a2a3a')}<circle cx="${X+11}" cy="${Y+11}" r="2" fill="#ff3a3a"/><circle cx="${X+21}" cy="${Y+11}" r="2" fill="#3aa0ff"/>${tx(X+16,Y-15,lbl,3.5,'#fff')}`;
const plant=(X,Y,k)=>k?`${sh(X+6,Y+30,20)}${r(X+10,Y+20,12,10,'#c0703a',sk(1.5))}<path d="M${X+16} ${Y+20}q-14 -6 -12 -18M${X+16} ${Y+20}q14 -6 12 -18M${X+16} ${Y+20}v-20M${X+16} ${Y+20}q-8 -12 -2 -20M${X+16} ${Y+20}q8 -12 2 -20" stroke="#2f8a3a" stroke-width="4" fill="none" stroke-linecap="round"/>`:`${sh(X+8,Y+30,16)}${r(X+10,Y+20,12,10,'#e0e0e0',sk(1.5))}<circle cx="${X+12}" cy="${Y+14}" r="5" fill="#3aa04a"/><circle cx="${X+20}" cy="${Y+13}" r="5" fill="#3aa04a"/><circle cx="${X+11}" cy="${Y+11}" r="3" fill="#ff5ab0"/><circle cx="${X+21}" cy="${Y+9}" r="3" fill="#ffe14a"/><circle cx="${X+16}" cy="${Y+15}" r="3" fill="#fff"/>`;
const palm=(X,Y)=>`${sh(X+6,Y+30,20)}<path d="M${X+16} ${Y+30}q-3 -12 2 -22" stroke="#8a5a2a" stroke-width="5" fill="none"/><path d="M${X+18} ${Y+8}q-12 -6 -18 4M${X+18} ${Y+8}q12 -6 16 4M${X+18} ${Y+8}q-4 -10 -14 -8M${X+18} ${Y+8}q6 -10 14 -6M${X+18} ${Y+8}q0 -8 2 -10" stroke="#2f9a3a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="${X+17}" cy="${Y+10}" r="2" fill="#7a4e2a"/><circle cx="${X+20}" cy="${Y+10}" r="2" fill="#7a4e2a"/>`;
const ART=[ /* små malerier */
 (X,Y,w,h)=>r(X,Y,w,h,'#5ab0ff')+`<circle cx="${X+w*.7}" cy="${Y+h*.35}" r="${h*.18}" fill="#ffe14a"/><path d="M${X} ${Y+h}l${w*.35} ${-h*.6}l${w*.3} ${h*.6}z" fill="#3a7a3a"/>`,
 (X,Y,w,h)=>r(X,Y,w,h,'#1d2a6b')+`<path d="M${X} ${Y+h*.6}q${w*.25} -6 ${w*.5} 0t${w*.5} 0" stroke="#ffe14a" stroke-width="2" fill="none"/><circle cx="${X+w*.3}" cy="${Y+h*.3}" r="2" fill="#ffe14a"/><circle cx="${X+w*.75}" cy="${Y+h*.25}" r="3" fill="#fff3a0"/>`,
 (X,Y,w,h)=>r(X,Y,w,h,'#e8a050')+`<ellipse cx="${X+w/2}" cy="${Y+h*.55}" rx="${w*.22}" ry="${h*.3}" fill="#f4c89a" stroke="${INK}" stroke-width=".8"/><path d="M${X+w*.4} ${Y+h*.7}q${w*.1} 3 ${w*.2} 0" stroke="${INK}" stroke-width=".8" fill="none"/>`,
 (X,Y,w,h)=>r(X,Y,w,h,'#ff7a3a')+`<path d="M${X} ${Y+h*.5}q${w/2} ${-h*.4} ${w} 0" stroke="#3a1a6b" stroke-width="3" fill="none"/><ellipse cx="${X+w/2}" cy="${Y+h*.65}" rx="${w*.12}" ry="${h*.2}" fill="#f4e8c8"/>`,
 (X,Y,w,h)=>r(X,Y,w,h,'#f4f0e8')+r(X+3,Y+3,w*.4,h*.5,'#d8361b')+r(X+w*.5,Y+h*.4,w*.4,h*.5,'#2f5fd0')+r(X+3,Y+h*.65,w*.3,h*.3,'#ffe14a')
];
const frame=(X,Y,w,h,i)=>r(X-2,Y-2,w+4,h+4,'#c99a3a',sk(1.2))+ART[i%ART.length](X,Y,w,h);
const DR={
 v_ute:{
  m:(X,Y,W,Hh)=>{let s=r(X,Y,W,Hh,'#7cc46a');const fl=5,fh=(Hh-10)/fl;s+=r(X+6,Y+2,W-12,Hh-4,'#f6f2ea',sk());for(let i=0;i<fl;i++){const yy=Y+2+i*fh;s+=r(X+6,yy+fh-3,W-12,3,'#c99a3a');for(let j=0;j<11;j++){const xx=X+14+j*31;if(i===fl-1&&(j===6||j===7||j===10))continue;s+=r(xx,yy+4,20,fh-10,i===0?'#9fd8ff':'#7ab8e8',sk(1))+r(xx+2,yy+5,3,fh-13,'#fff','opacity=".5"')}}
   s+=r(X+W/2-54,Y-2,108,14,'#1d1b33',' rx="3"')+tx(X+W/2,Y+9,'VILLA H&amp;V',7,'#ffc92e');
   s+=r(X+7*T+2,Y+3*T+2,28,30,'#6a3a1a',sk())+r(X+7*T+15,Y+3*T+2,2,30,'#3a1a08')+`<circle cx="${X+7*T+12}" cy="${Y+3*T+18}" r="1.6" fill="#ffc92e"/><circle cx="${X+7*T+20}" cy="${Y+3*T+18}" r="1.6" fill="#ffc92e"/>`+r(X+6*T+20,Y+3*T-6,T*2-8,6,'#c99a3a',sk(1));
   s+=r(X+11*T+1,Y+3*T+3,30,29,'#9aa0ad',sk())+[0,1,2,3,4].map(i=>r(X+11*T+3,Y+3*T+6+i*5,26,2,'#6a707d')).join('')+tx(X+11*T+16,Y+3*T,'GARASJE',3.5,'#1d1b33');
   s+=`<g opacity=".95">${tx(X+60,Y+Hh-6,'HEVAR',5,'#c81e1e')}${tx(X+W-70,Y+Hh-6,'VITHU',5,'#2f5fd0')}</g>`;return s},
  a:(X,Y)=>palm(X,Y),
  b:(X,Y,W,Hh)=>casPile(X,Y,W,Hh),
  f:(X,Y,W,Hh)=>`${sh(X+4,Y+Hh-2,W-8)}<ellipse cx="${X+W/2}" cy="${Y+Hh/2+6}" rx="${W/2-2}" ry="${Hh/2-8}" fill="#e8e0d0" ${sk()}/><ellipse cx="${X+W/2}" cy="${Y+Hh/2+6}" rx="${W/2-7}" ry="${Hh/2-13}" fill="#4aa8e8"/>${r(X+W/2-4,Y+12,8,24,'#e8e0d0',sk(1.5))}<g class="vlfount"><path d="M${X+W/2} ${Y+12}q-12 -10 -20 8M${X+W/2} ${Y+12}q12 -10 20 8M${X+W/2} ${Y+12}v-10" stroke="#bfe6ff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`,
  j:(X,Y,W,Hh)=>{const cx=X+W/2,cy=Y+Hh/2;return`${r(X-4,Y+Hh-6,W+8,10,'#5a5e68')}${[0,1,2,3,4,5].map(i=>r(X+i*28,Y+Hh-2,14,2,'#fff')).join('')}<ellipse cx="${cx}" cy="${cy+18}" rx="${W/2-6}" ry="6" fill="#000" opacity=".18"/>
   <path d="M${X+8} ${cy}q4 -12 30 -12h${W-60}q22 0 30 12q-8 12 -30 12h-${W-60}q-26 0 -30 -12z" fill="#fbfbff" ${sk()}/><path d="M${cx-20} ${cy-10}l-14 -24h16l20 24zM${cx-20} ${cy+10}l-14 24h16l20 -24z" fill="#e8ecf6" ${sk(1.5)}/><path d="M${X+W-20} ${cy-6}l10 -14h8l-4 16z" fill="#c81e1e" ${sk(1.2)}/>
   ${[...Array(9)].map((_,i)=>`<circle cx="${X+40+i*10}" cy="${cy-3}" r="2.4" fill="#7ab8e8" stroke="${INK}" stroke-width=".7"/>`).join('')}<path d="M${X+16} ${cy-5}q4 -4 10 -3v6z" fill="#1d2a44"/>${r(X+40,cy+3,90,2,'#c99a3a')}${tx(cx+10,cy+11,'H&amp;V AIR',4,'#1d1b33')}
   <g class="vlrec"><circle cx="${X+W-14}" cy="${Y+4}" r="5" fill="#ff2a5a"/>${tx(X+W-30,Y+7,'REC',4,'#ff2a5a')}</g>`},
  g:(X,Y,W)=>`${r(X,Y,W,32,'#7cc46a')}${r(X-6,Y-6,8,38,'#e8d8a8',sk(1.5))}${r(X+W-2,Y-6,8,38,'#e8d8a8',sk(1.5))}${[...Array(7)].map((_,i)=>r(X+4+i*8.4,Y+2,3,28,'#c99a00',sk(.8))).join('')}${r(X+2,Y+14,W-4,3,'#c99a00')}${r(X+W/2-14,Y+4,28,9,INK,'rx="2"')}${tx(X+W/2,Y+11,'H&amp;V',5,'#ffc92e')}`,
  d:()=>'',r:()=>''
 },
 v_e1:{
  t:(X,Y,W)=>{let s=r(X,Y-10,W,40,'#6a3a1a',sk())+r(X+3,Y-7,W-6,34,'#2a1a10');s+=r(X+3,Y+8,W-6,2,'#c99a3a');const cols=['#ffc92e','#d8d8e8','#d88a3a','#ffc92e','#ffe14a','#c8d0e8','#ffc92e','#d88a3a','#ffc92e','#d8d8e8','#ffe14a','#ffc92e'];for(let i=0;i<12;i++)s+=trophy(X+10+i*15.5,Y-4+(i%2?2:0),cols[i],.9)+trophy(X+10+i*15.5+7,Y+12,cols[(i+5)%12],.8);s+=`<path class="vlglint" d="M${X+20} ${Y-6}l2 4 4 1-4 1-2 4-2-4-4-1 4-1z" fill="#fff"/>`+tx(X+W/2,Y-12,'TROFEVEGGEN',4,'#c99a3a');return s},
  E:(X,Y,W)=>liftSvg(X,Y,W),
  k:(X,Y,W)=>{let s=r(X,Y-8,W,40,'#f4f4f4',sk())+r(X,Y-8,W,8,'#d8dde4',sk(1.2));s+=r(X+W-30,Y-16,28,48,'#c8ccd6',sk())+r(X+W-28,Y-14,2,44,'#e8ecf2')+r(X+W-10,Y-6,2,12,'#6a707d')+r(X+W-10,Y+10,2,12,'#6a707d');s+=r(X+8,Y+2,44,22,'#2a2a34',sk(1.2));[[18,9],[38,9],[18,19],[38,19]].forEach(([a,b])=>s+=`<circle cx="${X+a}" cy="${Y+b}" r="5" fill="none" stroke="#ff5a2a" stroke-width="1.5" class="vlhot"/>`);s+=r(X+70,Y+4,40,18,'#aab4c0',sk(1.2)+' rx="3"')+`<path d="M${X+90} ${Y+4}v-10h6" stroke="#8a94a8" stroke-width="2.5" fill="none"/>`+r(X+122,Y-4,22,10,'#c43b4b',' rx="2"')+tx(X+W/2-20,Y-10,'STORKJØKKEN',4,'#1d1b33');return s},
  i:(X,Y,W,Hh)=>`${sh(X+4,Y+Hh,W-8)}${r(X+2,Y+4,W-4,Hh-6,'#ece8e0',sk()+' rx="4"')}${r(X+6,Y+8,W-12,Hh-14,'#f8f6f2',' rx="3"')}${r(X+10,Y+12,36,22,'#3a3a44',sk(1)+' rx="2"')}${[0,1,2].map(i=>`<circle cx="${X+18+i*10}" cy="${Y+23}" r="4" fill="#8a4a2a" stroke="#5a2a10"/>`).join('')}<g class="vlsteam"><path d="M${X+18} ${Y+12}q-3 -5 0 -10M${X+28} ${Y+12}q3 -5 0 -10M${X+38} ${Y+12}q-3 -5 0 -10" stroke="#fff" stroke-width="1.5" fill="none" opacity=".8"/></g>${[0,1,2,3].map(i=>`<ellipse cx="${X+62+i*14}" cy="${Y+22}" rx="6" ry="4" fill="#e8a040" stroke="${INK}" stroke-width=".8"/>`).join('')}<circle cx="${X+64}" cy="${Y+42}" r="4" fill="#c43b4b"/><circle cx="${X+80}" cy="${Y+44}" r="4" fill="#3aa04a"/><circle cx="${X+96}" cy="${Y+42}" r="4" fill="#ffe14a"/>${tx(X+W/2,Y+Hh-6,'🍔 BURGERSTASJON',4,'#c43b4b')}`,
  v:(X,Y,W)=>`${r(X+4,Y+20,W-8,10,'#3a2a1a',sk(1.5))}${r(X+2,Y-12,W-4,32,INK,' rx="2"')}${r(X+5,Y-9,W-10,26,'#2a6ad8')}<path d="M${X+5} ${Y+17}l20 -26h12l-20 26z" fill="#fff" opacity=".15"/>${tx(X+W/2,Y+6,'VILLA TV',5,'#ffe14a')}`,
  o:(X,Y,W)=>`${sh(X,Y+30,W)}${r(X,Y+2,W,28,'#6a2a8a',sk()+' rx="6"')}${r(X+6,Y+5,W-12,13,'#8a3aaa',' rx="4"')}${r(X,Y+18,W,12,'#5a1a7a',sk()+' rx="5"')}${r(X,Y+2,8,28,'#5a1a7a',sk()+' rx="4"')}${r(X+W-8,Y+2,8,28,'#5a1a7a',sk()+' rx="4"')}${r(X+20,Y+7,12,9,'#ffc92e',sk(1)+' rx="3"')}`,
  g:(X,Y,W,Hh,x,y)=>wall('v_e1',x,y)+frame(X+(x===0?4:6),Y+4,22,22,x+y),
  l:(X,Y)=>plant(X,Y,1),
  n:(X,Y,W,Hh)=>`${sh(X+2,Y+Hh,W-4)}${r(X+2,Y+6,W-4,Hh-10,'#5a3018',sk()+' rx="3"')}${r(X+6,Y+10,W-12,Hh-18,'#f4efe4',' rx="2"')}${[0,1,2,3].map(i=>`<circle cx="${X+18+i*28}" cy="${Y+20}" r="6" fill="#fff" stroke="#c8c0b0"/><circle cx="${X+18+i*28}" cy="${Y+44}" r="6" fill="#fff" stroke="#c8c0b0"/>`).join('')}${r(X+W/2-2,Y+22,4,16,'#c99a3a')}<circle cx="${X+W/2}" cy="${Y+20}" r="2.5" fill="#ffb02a" class="vlglint"/>`,
  b:(X,Y)=>npc(BUTLER,X,Y,'Butler Bernhard')+`<path d="M${X+12} ${Y+15}l4 2 4-2-4 2z" stroke="${INK}" stroke-width="1.5"/>`,
  f:(X,Y,W)=>`${r(X+2,Y-6,W-4,36,'#8a8478',sk())}${r(X+10,Y+6,W-20,22,'#1d1414',sk(1.2))}<g class="vlfire"><path d="M${X+20} ${Y+28}q-4 -10 4 -16q0 8 6 6q-2 -10 6 -14q2 12 8 10q2 8 -4 14z" fill="#ff8a2a"/><path d="M${X+26} ${Y+28}q-2 -6 3 -9q1 5 4 3q0 6 4 6z" fill="#ffe14a"/></g>${r(X,Y-8,W,6,'#6a6458',sk(1.2))}`,
  d:(X,Y,W)=>`${r(X+2,Y+1,W-4,31,'#6a3a1a',sk())}${r(X+W/2-1,Y+1,2,31,'#3a1a08')}<circle cx="${X+W/2-6}" cy="${Y+16}" r="2" fill="#ffc92e"/><circle cx="${X+W/2+6}" cy="${Y+16}" r="2" fill="#ffc92e"/>${r(X+6,Y+5,W/2-10,10,'#9fd8ff','opacity=".6"')}${r(X+W/2+4,Y+5,W/2-10,10,'#9fd8ff','opacity=".6"')}`
 },
 v_k:{
  v:(X,Y,W)=>`${r(X+2,Y-12,W-4,40,INK,' rx="3"')}${r(X+6,Y-8,W-12,32,'#0a1a3a')}<path d="M${X+6} ${Y+24}l${W-12} -12v12z" fill="#2f9a4a"/>${r(X+W/2-1,Y-8,2,32,'#fff','opacity=".3"')}<circle cx="${X+W/2+20}" cy="${Y+12}" r="3" fill="#fff"/>${tx(X+W/2,Y+2,'FOTBALL 26',5,'#fff')}${tx(X+W/2,Y+12,'2 - 1',6,'#ffe14a')}<g class="vlneon">${tx(X+W/2,Y-16,'GUTTA CAVE',6,'#ff2a8a')}</g>`,
  E:(X,Y,W)=>liftSvg(X,Y,W),
  a:(X,Y)=>car(X,Y,'#c81e1e','#ffe14a'),b:(X,Y)=>car(X,Y,'#ffc92e','#1d1b33',1),c:(X,Y)=>car(X,Y,'#1d1b33','#c81e1e'),e:(X,Y)=>car(X,Y,'#2fa0ff','#fff',1),
  o:(X,Y,W)=>`${sh(X,Y+30,W)}${r(X,Y+2,W,28,'#1a1a22',sk()+' rx="6"')}${r(X+6,Y+5,W-12,13,'#2a2a34',' rx="4"')}${r(X,Y+27,W,3,'#7a2aff',' class="vlrgb"')}${r(X+30,Y+8,14,8,'#ff2a8a',' rx="2"')}`,
  u:(X,Y,W,Hh,x)=>`${sh(X+4,Y+29,24)}<ellipse cx="${X+16}" cy="${Y+19}" rx="13" ry="11" fill="${x%2?'#ff8a2a':'#2fa0ff'}" ${sk()}/><ellipse cx="${X+13}" cy="${Y+15}" rx="5" ry="3" fill="#fff" opacity=".3"/>`,
  h:(X,Y)=>`${sh(X+4,Y+30,24)}${r(X+4,Y-6,24,36,'#c8ccd6',sk())}${r(X+7,Y-3,18,30,'#bfe6ff',sk(1))}${[0,1,2].map(i=>[0,1,2].map(j=>r(X+9+j*5,Y+i*9,3,7,['#3aa04a','#ff2a8a','#ffe14a'][(i+j)%3])).join('')).join('')}`,
  r:(X,Y,W)=>`${r(X,Y,W,32,'#9aa0ad',sk())}${[0,1,2,3,4,5].map(i=>r(X+3,Y+3+i*5,W-6,2,'#6a707d')).join('')}${tx(X+W/2,Y-3,'UT ▼',4,'#ffe14a')}`
 },
 v_e2:{
  z:(X,Y,W,Hh,x)=>arcade(X,Y,`${r(X+8,Y-9,16,12,'#3a3a44')}${r(X+15,Y-9,2,12,'#fff','opacity=".6"')}${r(X+11,Y-3,4,5,'#ff3a3a')}`,'BIL',x%2?'#c81e1e':'#ff8a2a'),
  y:(X,Y,W,Hh,x)=>arcade(X,Y,`<circle cx="${X+16}" cy="${Y-3}" r="4" fill="none" stroke="#ff3a3a" stroke-width="1.5"/><path d="M${X+16} ${Y-9}v12M${X+10} ${Y-3}h12" stroke="#ff3a3a" stroke-width="1"/>`,'SKYT',x%2?'#2f5fd0':'#1d8a5a'),
  l:(X,Y)=>arcade(X,Y,`${tx(X+16,Y-1,'777',5,'#ffe14a')}`,'777','#c99a00'),
  E:(X,Y,W)=>liftSvg(X,Y,W),
  h:(X,Y,W)=>`${r(X,Y-12,W,10,'#3a2010')}${[...Array(12)].map((_,i)=>r(X+4+i*10,Y-20+(i%3)*2,5,10-(i%3)*2,['#3e9a43','#c43b4b','#e0a800','#bfe6ff','#7a2aff'][i%5],'opacity=".9"')).join('')}${r(X,Y+6,W,24,'#5a2a1a',sk())}${r(X,Y+6,W,5,'#c08040')}${tx(X+W/2,Y+24,'BAR 0,0 %',4,'#ffe14a')}`,
  q:(X,Y,W,Hh)=>`${sh(X+2,Y+Hh,W-4)}${r(X+2,Y+4,W-4,Hh-8,'#6a3a1a',sk()+' rx="5"')}${r(X+8,Y+10,W-16,Hh-20,'#1d8a4a',' rx="2"')}${[[8,10],[W/2,9],[W-8,10],[8,Hh-10],[W/2,Hh-9],[W-8,Hh-10]].map(([a,b])=>`<circle cx="${X+a}" cy="${Y+b}" r="4" fill="#111"/>`).join('')}${[[0,0,'#ffe14a'],[5,-3,'#c81e1e'],[5,3,'#2f5fd0'],[10,-6,'#7a2aff'],[10,0,'#111'],[10,6,'#ff8a2a']].map(([a,b,c])=>`<circle cx="${X+W*.62+a}" cy="${Y+Hh/2+b}" r="3" fill="${c}" stroke="${INK}" stroke-width=".5"/>`).join('')}<circle cx="${X+W*.28}" cy="${Y+Hh/2}" r="3" fill="#fff" stroke="${INK}" stroke-width=".5"/><path d="M${X+W*.28-4} ${Y+Hh/2}h-26" stroke="#c8a060" stroke-width="2"/>`,
  k:(X,Y,W,Hh)=>`${sh(X+2,Y+Hh,W-4)}<rect x="${X+2}" y="${Y+4}" width="${W-4}" height="${Hh-8}" rx="${Hh/2-4}" fill="#5a2a14" ${sk()}/><rect x="${X+8}" y="${Y+10}" width="${W-16}" height="${Hh-20}" rx="${Hh/2-10}" fill="#1d7a4a"/>${[0,1,2,3,4].map(i=>r(X+W/2-32+i*13,Y+Hh/2-8,9,13,'#fff',sk(.8)+' rx="1.5"')).join('')}${[0,1,2].map(i=>`<circle cx="${X+16+i*6}" cy="${Y+Hh-16}" r="4" fill="${['#c81e1e','#2f5fd0','#111'][i]}" stroke="#fff" stroke-width="1"/>`).join('')}${tx(X+W/2,Y+Hh-12,'POKER',4,'#ffe14a')}`,
  n:(X,Y)=>npc(DEAL1,X,Y,'Dani'),
  j:(X,Y,W,Hh)=>`${sh(X+2,Y+Hh,W-4)}<path d="M${X+2} ${Y+6}h${W-4}v10q-${(W-4)/2} ${Hh+10} -${W-4} 0z" fill="#5a2a14" ${sk()}/><path d="M${X+8} ${Y+10}h${W-16}v6q-${(W-16)/2} ${Hh} -${W-16} 0z" fill="#1d4a9a"/>${tx(X+W/2,Y+22,'BLACKJACK',4,'#ffe14a')}${tx(X+W/2,Y+30,'BETALER 3 TIL 2',3,'#fff')}${[0,1].map(i=>r(X+W/2-12+i*12,Y+36,9,13,'#fff',sk(.8)+' rx="1.5"')).join('')}`,
  u:(X,Y)=>npc(DEAL2,X,Y,'Diana'),
  m:(X,Y,W)=>`${sh(X+2,Y+31,W-4)}<path d="M${X+4} ${Y+30}v-26q${W/2-4} -20 ${W-8} 0v26z" fill="#c81e1e" ${sk()}/><path d="M${X+10} ${Y+28}v-20q${W/2-10} -14 ${W-20} 0v20z" fill="#ffe14a" class="vlrgb2"/>${r(X+18,Y+12,W-36,10,'#1d1b33')}${tx(X+W/2,Y+20,'♪',6,'#ff2a8a')}`
 },
 v_e3:{
  E:(X,Y,W)=>liftSvg(X,Y,W),
  s:(X,Y,W,Hh)=>`${r(X-4,Y-4,W+8,Hh+8,'#f4fbff',sk(1.5)+' rx="6"')}<rect x="${X}" y="${Y}" width="${W}" height="${Hh}" rx="4" fill="url(#vlWater)"/>${[1,2,3].map(i=>`<path d="M${X} ${Y+i*Hh/4}h${W}" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 4" opacity=".5"/>`).join('')}<g class="vlcaus">${[...Array(10)].map((_,i)=>`<path d="M${X+10+(i*53)%(W-30)} ${Y+10+(i*37)%(Hh-20)}q6 -4 12 0t12 0" stroke="#bfe6ff" stroke-width="1.5" fill="none" opacity=".7"/>`).join('')}</g>
   <g class="vlbot b1">${r(X+10,Y+8,22,14,'#ffe14a',sk(1.5)+' rx="4"')}${r(X+12,Y+20,18,4,INK)}<circle cx="${X+17}" cy="${Y+14}" r="2" fill="${INK}"/><circle cx="${X+25}" cy="${Y+14}" r="2" fill="${INK}"/></g><g class="vlbot b2">${r(X+W-40,Y+Hh-26,22,14,'#ff5ab0',sk(1.5)+' rx="4"')}${r(X+W-38,Y+Hh-14,18,4,INK)}<circle cx="${X+W-33}" cy="${Y+Hh-20}" r="2" fill="${INK}"/><circle cx="${X+W-25}" cy="${Y+Hh-20}" r="2" fill="${INK}"/></g>
   ${r(X+W-14,Y-6,3,16,'#c8ccd6')}${r(X+W-6,Y-6,3,16,'#c8ccd6')}${tx(X+W/2,Y-6,'BASSENGET',4,'#2f7ab0')}`,
  b:(X,Y)=>`${r(X+4,Y+8,34,14,'#2fa0ff',sk(1.5)+' rx="2"')}${r(X+2,Y+4,8,22,'#c8ccd6',sk(1.2))}`,
  a:(X,Y)=>palm(X,Y),f:(X,Y)=>plant(X,Y,0),
  e:(X,Y)=>`${sh(X+2,Y+28,28)}${r(X+2,Y+10,28,12,'#8a5a2a',sk(1.5)+' rx="2"')}${r(X+2,Y+4,28,6,'#6a3a1a',sk(1.2)+' rx="2"')}`,
  l:(X,Y,W,Hh,x)=>`${sh(X+4,Y+30,24)}${r(X+6,Y+2,20,28,x%2?'#ff8a2a':'#2fa0ff',sk(1.5)+' rx="3"')}${[0,1,2,3].map(i=>r(X+6,Y+6+i*6,20,2,'#fff','opacity=".6"')).join('')}${r(X+8,Y+3,16,6,'#fff',' rx="2"')}`
 },
 v_e4:{
  g:(X,Y,W,Hh,x)=>{const H_=x<8;let s=r(X,Y-14,W,46,'#4a2e1a',sk())+r(X+3,Y-11,W-6,40,'#2a1a10')+r(X+3,Y-9,W-6,2,'#c8ccd6');const suits=H_?[['#1d1b33','#fff'],['#f4f4f4','#1d1b33'],['#c99a3a','#fff'],['#c81e1e','#ffe14a'],['#2f5fd0','#c81e1e']]:[['#1d1b33','#fff'],['#2a2a3a','#c81e1e'],['#f4f4f4','#1d1b33'],['#2f9a4a','#ffe14a'],['#7a2aff','#ffc92e']];
   suits.forEach(([c,c2],i)=>{const xx=X+8+i*17,hero=i>=3;s+=`<path d="M${xx+6} ${Y-8}v3" stroke="#c8ccd6" stroke-width="1.2"/><path d="M${xx} ${Y-4}h12l2 22h-16z" fill="${c}" stroke="${INK}" stroke-width="1"/>`+(hero?`<path d="M${xx-2} ${Y-3}l-3 24h7zM${xx+14} ${Y-3}l3 24h-7z" fill="${c2}" opacity=".9"/><path d="M${xx+3} ${Y+4}l3 3 3-3-3 6z" fill="${c2}"/>`:`<path d="M${xx+6} ${Y-4}l-3 8M${xx+6} ${Y-4}l3 8" stroke="${c2}" stroke-width="1.5"/>${r(xx+5,Y+2,2,10,c2)}`)});
   s+=tx(X+W/2,Y-16,H_?'HEVARS GARDEROBE':'VITHUS GARDEROBE',3.5,'#ffc92e');return s},
  v:(X,Y,W)=>`${r(X+4,Y+18,W-8,10,'#3a2a1a',sk(1.2))}${r(X+2,Y-10,W-4,28,INK,' rx="2"')}${r(X+5,Y-7,W-10,22,'#7a2aff')}<circle cx="${X+W/2}" cy="${Y+4}" r="6" fill="#ffe14a"/>`,
  b:(X,Y,W,Hh,x)=>{const H_=x<8,c=H_?'#c81e1e':'#2f5fd0';return`${sh(X+2,Y+Hh,W-4)}${r(X+2,Y-6,W-4,12,'#4a2e1a',sk()+' rx="3"')}${r(X+4,Y+2,W-8,Hh-6,'#fff',sk())}${r(X+8,Y+6,W/2-10,12,'#f4f4f4',' rx="4" stroke="#c8ccd6"')}${r(X+W/2+2,Y+6,W/2-10,12,'#f4f4f4',' rx="4" stroke="#c8ccd6"')}${r(X+4,Y+22,W-8,Hh-26,c,sk())}${r(X+4,Y+22,W-8,6,'#fff',sk(1))}${tx(X+W/2,Y+46,H_?'H':'V',10,'#ffe14a')}`},
  m:(X,Y)=>`${r(X+6,Y-10,20,38,'#c99a3a',sk(1.5)+' rx="8"')}${r(X+9,Y-7,14,32,'#bfe6ff',' rx="6"')}<path d="M${X+11} ${Y+18}l8 -20" stroke="#fff" stroke-width="2" opacity=".7"/>`,
  E:(X,Y,W)=>liftSvg(X,Y,W),
  x:(X,Y,W)=>`${r(X+2,Y+2,W-4,30,'#ff5ab0',sk())}${r(X+W/2-1,Y+2,2,30,INK)}<circle cx="${X+W/2-6}" cy="${Y+18}" r="2" fill="#ffe14a"/><circle cx="${X+W/2+6}" cy="${Y+18}" r="2" fill="#ffe14a"/>${r(X-4,Y-8,W+8,10,'#ffe14a',sk(1.2)+' rx="2"')}${tx(X+W/2,Y,'TULLEROM',4.5,'#7a2bd1')}`
 },
 v_e5:{
  t:(X,Y)=>`${sh(X+6,Y+30,20)}<path d="M${X+16} ${Y+18}l-8 12M${X+16} ${Y+18}l8 12M${X+16} ${Y+18}v12" stroke="#6a6458" stroke-width="2"/><path d="M${X+4} ${Y+6}l24 -8l2 6l-24 8z" fill="#c99a3a" ${sk(1.5)}/><circle cx="${X+28}" cy="${Y+1}" r="4" fill="#bfe6ff" stroke="${INK}"/>`,
  i:(X,Y,W,Hh)=>`${sh(X+2,Y+Hh,W-4)}<path d="M${X+4} ${Y+4}h${W-20}q16 0 16 20q0 ${Hh-30} -16 ${Hh-28}h-${W-20}z" fill="#111" ${sk()}/><path d="M${X+12} ${Y+12}h${W-36}q10 0 10 14q0 ${Hh-44} -10 ${Hh-42}h-${W-36}z" fill="#2a2a34"/>${r(X+4,Y+4,10,Hh-8,'#fff',sk(1))}${[...Array(7)].map((_,i)=>r(X+5,Y+8+i*7,8,1,INK)).join('')}${tx(X+W/2+6,Y+Hh/2+4,'♫',8,'#ffc92e')}`,
  d:(X,Y,W,Hh)=>`${sh(X+2,Y+Hh,W-4)}<ellipse cx="${X+W/2}" cy="${Y+Hh/2+8}" rx="14" ry="11" fill="#c81e1e" ${sk()}/><ellipse cx="${X+W/2}" cy="${Y+Hh/2+6}" rx="10" ry="7" fill="#f4f4f4"/><ellipse cx="${X+12}" cy="${Y+14}" rx="9" ry="7" fill="#f4f4f4" ${sk(1.5)}/><ellipse cx="${X+W-12}" cy="${Y+14}" rx="9" ry="7" fill="#f4f4f4" ${sk(1.5)}/><ellipse cx="${X+8}" cy="${Y+Hh-12}" rx="8" ry="4" fill="#ffc92e" ${sk(1)}/><ellipse cx="${X+W-8}" cy="${Y+Hh-14}" rx="9" ry="4" fill="#ffc92e" ${sk(1)}/><path d="M${X+20} ${Y+4}l10 10M${X+W-20} ${Y+4}l-8 12" stroke="#d8b878" stroke-width="2"/>${tx(X+W/2,Y+Hh/2+10,'H&amp;V',4,'#c81e1e')}`,
  E:(X,Y,W)=>liftSvg(X,Y,W),
  g:(X,Y,W)=>{let s=r(X,Y-12,W,8,'#3a2a1a',sk(1.2));const cs=['#c81e1e','#ffc92e','#2f5fd0'];cs.forEach((c,i)=>{const xx=X+8+i*30;s+=r(xx+6,Y-10,3,20,'#6a3a1a')+`<path d="M${xx+7} ${Y+8}q-10 4 -8 14q2 8 8 8q6 0 8 -8q2 -10 -8 -14z" fill="${c}" ${sk(1.5)}/><circle cx="${xx+7}" cy="${Y+18}" r="3" fill="${INK}"/>`});return s+tx(X+W/2,Y-15,'GITARER',4,'#ffc92e')},
  h:(X,Y)=>`${sh(X+6,Y+30,20)}<path d="M${X+8} ${Y+30}v-34q14 0 18 14l-2 20z" fill="none" stroke="#c99a3a" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<path d="M${X+10+i*3} ${Y-2+i*2}v${28-i*2}" stroke="#fff" stroke-width=".8"/>`).join('')}`,
  x:(X,Y)=>`<path d="M${X+12} ${Y-4}v24q0 8 8 8q6 0 6 -8v-6" fill="none" stroke="#ffc92e" stroke-width="4" stroke-linecap="round"/><path d="M${X+22} ${Y+14}h8l-2 6h-6z" fill="#ffc92e" ${sk(1)}/>${[0,1,2].map(i=>`<circle cx="${X+15}" cy="${Y+2+i*6}" r="1.4" fill="${INK}"/>`).join('')}`,
  m:(X,Y)=>`${r(X+15,Y+4,2,26,'#8a94a8')}${r(X+10,Y+28,12,3,'#6a707d')}<ellipse cx="${X+16}" cy="${Y+2}" rx="5" ry="7" fill="#3a3a44" ${sk(1.2)}/>${tx(X+16,Y-8,'KARAOKE',3,'#ff5ab0')}`,
  j:(X,Y)=>`${r(X+1,Y+6,30,24,'#1d1b33',sk(1.5))}<circle cx="${X+9}" cy="${Y+14}" r="5" fill="#2a2a3a" stroke="#aaa"/><circle cx="${X+23}" cy="${Y+14}" r="5" fill="#2a2a3a" stroke="#aaa"/>${[0,1,2,3].map(i=>r(X+6+i*6,Y+22,3,6,'#2ad0ff',' class="vleq" style="animation-delay:-'+i*.2+'s"')).join('')}${tx(X+16,Y+3,'DJ',4,'#2ad0ff')}`
 },
 v_tull:{}
};
const TULL={a:['1 STOL','#2f9a4a'],b:['BALLER','#ff8a2a'],c:['404','#1d1b33'],d:['SPEIL','#8ad8ff'],e:['MANDAG','#6a707d'],f:['BANAN','#ffd23f'],g:['HEMMELIG','#7a2bd1'],h:['LITE','#c81e1e']};
Object.entries(TULL).forEach(([c,[n,col]])=>{DR.v_tull[c]=(X,Y,W,Hh,x,y)=>{const small=c==='h';return wall('v_tull',x,y)+r(X+(small?11:4),Y+(small?18:2),small?10:24,small?14:30,col,sk(1.5)+' rx="3"')+`<circle cx="${X+(small?18:23)}" cy="${Y+(small?26:18)}" r="${small?1:2}" fill="#ffe14a"/>`+r(X-4,y===1?Y+24:Y-2,40,9,'#fff',sk(1)+' rx="2"')+tx(X+16,y===1?Y+31:Y+5,n,n.length>6?3:4,INK)}});
DR.v_tull.k=(X,Y)=>`${sh(X+6,Y+30,20)}${r(X+8,Y+12,16,18,'#e8e0d0',sk(1.5))}<ellipse cx="${X+16}" cy="${Y+12}" rx="9" ry="5" fill="#c81e1e" ${sk(1.5)} class="vlpulse"/>${r(X-6,Y-8,44,10,'#fff',sk(1)+' rx="2"')}${tx(X+16,Y,'IKKE TRYKK',3.5,'#c81e1e')}`;
DR.v_tull.x=(X,Y,W)=>`${r(X+2,Y+2,W-4,30,'#3a2a1a',sk())}${tx(X+W/2,Y+20,'TIL 4.',4,'#ffe14a')}`;
const TILEDRAW={v_ute:'a',v_e1:'g',v_k:'u',v_e2:'zyl',v_e3:'afl',v_e4:'m',v_e5:'',v_tull:''};
const WALLISH={v_e1:'gd',v_ute:'',v_k:'r',v_e2:'',v_e3:'',v_e4:'x',v_e5:'fey',v_tull:'abcdefghx'};
/* utsikten i 5. etasje: Fuji, Paris og pyramidene */
function panorama(){const W=512,Hh=64;let s=`<defs><linearGradient id="vlSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb36a"/><stop offset=".6" stop-color="#ffd9a0"/><stop offset="1" stroke-color="#fff0d0" stop-color="#fff0d0"/></linearGradient></defs>${r(0,0,W,Hh,'url(#vlSky)')}`;
 /* Fuji */
 s+=`<circle cx="40" cy="20" r="9" fill="#ff4a3a"/><path d="M0 64l80 -46l80 46z" fill="#5a6a9a"/><path d="M64 28l16 -10l16 10l-6 3l-5 -3l-5 4l-5 -4l-5 3z" fill="#fff"/><path d="M0 64q40 -10 80 -4t80 4z" fill="#3a7a4a"/>${[[14,52],[128,50],[146,56]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="7" fill="#ffb3d1"/><circle cx="${a+5}" cy="${b-3}" r="5" fill="#ffc6dd"/>`).join('')}`;
 /* Paris */
 s+=`<path d="M160 64v-14h14v-6h10v6h12v-10h16v10h10v14z" fill="#8a7a9a"/><path d="M262 64l-10 0l12 -22l2 -14l2 -16l1 -10l1 10l2 16l2 14l12 22h-10l-6 -10h-4z" fill="#4a3a5a"/><path d="M256 50h22M260 38h14M262 28h10" stroke="#4a3a5a" stroke-width="2"/><circle cx="267" cy="3" r="1.5" fill="#ffe14a" class="vlglint"/><path d="M290 64v-18h12v-6h8v6h14v-12h10v12h12v18z" fill="#9a8aaa"/><path d="M160 64h192" stroke="#4a6aa0" stroke-width="3"/>`;
 /* pyramider */
 s+=`<path d="M352 64v-6q80 -6 160 0v6z" fill="#e8c878"/><circle cx="480" cy="16" r="10" fill="#fff3a0"/><path d="M372 60l34 -36l34 36z" fill="#d8b060"/><path d="M406 24l34 36h-14z" fill="#b89040"/><path d="M432 60l24 -24l24 24z" fill="#d8b060"/><path d="M456 36l24 24h-10z" fill="#b89040"/><path d="M482 60l14 -14l14 14z" fill="#d8b060"/><path d="M380 60q4 -6 8 -2q2 -6 6 0" stroke="#6a4a2a" stroke-width="2" fill="none"/>`;
 /* vindusrammer og etiketter */
 s+=[0,64,128,160,224,288,352,416,480,511].map(x=>r(x-1,0,3,Hh,'#14161f')).join('')+r(0,0,W,3,'#14161f')+r(0,Hh-5,W,5,'#ffc92e')+r(0,Hh-5,W,1,'#fff','opacity=".5"');
 s+=[[80,'MOUNT FUJI'],[256,'PARIS'],[432,'PYRAMIDENE']].map(([x,t])=>r(x-36,Hh-17,72,11,'#1d1b33','rx="2" opacity=".8"')+tx(x,Hh-9,t,5,'#ffc92e')).join('');
 return`<g class="vlpano">${s}</g>`}

function villaSvg(k){const M=REG[k].map,at=(x,y)=>(M[y]||'')[x]||'W';let f=`<defs><linearGradient id="vlWater" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ad0ff"/><stop offset="1" stop-color="#1a7ad8"/></linearGradient></defs>`,o='',top='';
 const tiles=TILEDRAW[k]||'',wallish=WALLISH[k]||'';
 for(let y=0;y<10;y++)for(let x=0;x<16;x++){const c=at(x,y);if(c==='W'||wallish.includes(c))f+=wall(k,x,y);else f+=floor(k,x,y)}
 if(k==='v_e5')f+=panorama();
 if(k==='v_e1')f+=`<rect x="${7*T+4}" y="${2*T}" width="${2*T-8}" height="${7*T}" fill="#b8323c" opacity=".85"/><rect x="${7*T+8}" y="${2*T}" width="${2*T-16}" height="${7*T}" fill="none" stroke="#f2d48a" stroke-width="2"/>`;
 if(k==='v_e4')f+=`<rect x="${2*T}" y="${5*T+4}" width="${3*T}" height="${3*T-8}" rx="6" fill="#c81e1e" opacity=".7"/><rect x="${10*T}" y="${5*T+4}" width="${3*T}" height="${3*T-8}" rx="6" fill="#2f5fd0" opacity=".7"/>`+tx(3.5*T,6.7*T+4,'HEVAR',8,'#fff')+tx(11.5*T,6.7*T+4,'VITHU',8,'#fff');
 const cs=comps(M);
 cs.forEach(g=>{const fn=(DR[k]||{})[g.c];if(!fn||g.c==='W'||g.c==='.')return;if(tiles.includes(g.c)){for(let yy=g.y;yy<g.y+g.h;yy++)for(let xx=g.x;xx<g.x+g.w;xx++)if(at(xx,yy)===g.c)o+=fn(xx*T,yy*T,T,T,xx,yy);return}
  o+=fn(g.x*T,g.y*T,g.w*T,g.h*T,g.x,g.y)});
 if(k==='v_e1')top+=`<g class="vlchand"><path d="M${8*T} 0v${2*T}" stroke="#c99a3a" stroke-width="1.5"/><path d="M${8*T-26} ${2*T+6}q26 14 52 0" stroke="#c99a3a" stroke-width="3" fill="none"/>${[-24,-12,0,12,24].map(d=>`<circle cx="${8*T+d}" cy="${2*T+8+Math.abs(d)/-4+6}" r="3" fill="#fff3a0" class="vlglint"/>`).join('')}</g>`;
 if(k==='v_e2')top+=`<g class="vlneon">${r(5*T,1,6*T,14,'#1d1b33','rx="3" opacity=".9"')}${tx(8*T,11,'★ KASINO H&amp;V ★',6,'#ff2a8a')}</g>`;
 if(k==='v_e3')top+=[11,12,13,14].map(x=>`<path d="M${x*T} 0v${9*T}" stroke="#fff" stroke-width="1" opacity=".35"/>`).join('')+tx(12.9*T,2*T+18,'VINTERHAGEN',4,'#2f6b25');
 if(k==='v_k')top+=tx(11.5*T,8*T+20,'GARASJEN',6,'#ffe14a','opacity=".7"');
 if(k==='v_tull')top+=`<g transform="translate(70,150) rotate(180 20 10)">${frame(0,0,40,24,3)}</g>${[[120,90],[380,210],[300,130]].map(([a,b])=>`<g transform="translate(${a},${b})"><ellipse cx="8" cy="10" rx="8" ry="6" fill="#ffe14a" stroke="${INK}"/><circle cx="12" cy="3" r="4" fill="#ffe14a" stroke="${INK}"/><path d="M15 3l4 1-4 1z" fill="#ff8a2a"/></g>`).join('')}`;
 return f+o+top}
/* vann over spillerne i bassenget */
function waterTop(){if(rk()!=='v_e3')return'';const M=REG.v_e3.map;let s='';for(let y=0;y<10;y++)for(let x=0;x<16;x++)if(M[y][x]==='s')s+=`<rect x="${x*T}" y="${y*T+17}" width="32" height="15" fill="#2a90e0" opacity=".72"/><path d="M${x*T} ${y*T+18}q8 -3 16 0t16 0" stroke="#bfe6ff" stroke-width="1.5" fill="none" class="vlwave"/>`;return s}
H.wrap('mapSvg',o=>function(){let s=o();const k=rk();
 if(k==='bolig'){const X=8*T,Y=9*T;s+=`<g pointer-events="none">${r(X-6,Y,44,32,'#d9cfb8')}${r(X-2,Y+4,36,28,'#c99a00',sk(1.5))}${[0,1,2,3,4].map(i=>r(X+2+i*7,Y+6,2,26,'#8a6a00')).join('')}${r(X-30,Y-14,92,14,INK,'rx="3"')}${tx(X+16,Y-4,'VILLA H&amp;V',5,'#ffc92e')}</g>`;return s}
 if(!VK.includes(k))return s;return s+villaSvg(k)});

/* ---------------- ting du kan gjøre ---------------- */
const JOKES=['Hvorfor spiller ikke spøkelser poker? De blir alltid gjennomskuet.','Hva kaller du en bjørn uten tenner? En gummibjørn.','Hva sa nullen til åtteren? Fint belte!','Hva er brunt og klistrete? En pinne.','Jeg spurte bassengroboten hvordan det går. Den sa at det går rundt.','Pokerdealeren og jeg har mye til felles. Vi deler begge ut ting ingen har bedt om.','Vet du hvorfor villaen har fem etasjer? Fire var for fattigslig.','Jeg prøvde å fortelle en vits om privatjeten, men den tok aldri av.','Hvorfor er IND510 som et godt basseng? Det er dypere enn du tror.','Boka om antigravitasjon var så spennende at den var umulig å legge fra seg.','Hva kaller du en dinosaur med stort ordforråd? En tesaurus.','Hvorfor krysset høna veien? For å komme seg unna Hevars grillfest.','Jeg har jobbet her i tjue år, og jeg har fortsatt ikke funnet ut hvor mange bad det er.','Butler-tips: Finner du ikke Vithu, se i kjøleskapet. Der står sjokolademelken hans.','Hva sa den ene veggen til den andre? Vi møtes i hjørnet.','Hvorfor tok matteboka kontakt med psykolog? Den hadde for mange problemer.','Hva sier en snømann til en annen snømann? Lukter det gulrot her?','Hvorfor la Vithu klokka si i banken? Han ville spare tid.','Hevar ba meg stryke skjorta hans. Så jeg strøk den fra lista.','Hva gjør en ku når den kjeder seg? Drar på mu-seum.','Jeg skulle fortelle en vits om taket, men den går nok over hodet på deg.','Hvorfor er biljardbordet så rolig? Det har alltid kula i behold.','Jeg ble spurt om jeg kunne servere noe kult. Så jeg tok med isbiter.','Hvorfor får aldri skjeletter gjort noe? De har ikke mage til det.'];
const joke=()=>rnd(JOKES);
const go=(k,x,y)=>{H.travel(k,x,y)};
const FLOORS=[['v_e5','5','Utsikten og musikkrommet',[13,5]],['v_e4','4','Soverommene og garderobene',[7,2]],['v_e3','3','Bassenget og vinterhagen',[11,2]],['v_e2','2','Spillrommet og kasinoet',[7,2]],['v_e1','1','Hall, stue og storkjøkken',[7,2]],['v_k','K','Gutta cave og garasjen',[6,2]]];
function elevator(){const cur=rk();ov('🛗 Heisen',`<p class="muted">Heismusikk spiller lavt. Hvor skal du?</p><div class="vlfloors">${FLOORS.map(([k,n,t])=>`<button class="btn${k===cur?'':' ghost'} vlfl" data-v="f" data-k="${k}"${k===cur?' disabled':''}><b>${n}</b><span>${esc(t)}</span></button>`).join('')}</div>`,o=>{
 [523,659,784].forEach((f,i)=>tone(f,.5,'sine',.06,i*.35));
 o.on('f',b=>{const fl=FLOORS.find(x=>x[0]===b.dataset.k);if(!fl)return;closeOv();tone(880,.25,'sine',.15);tone(1175,.4,'sine',.12,.2);go(fl[0],...fl[3])})})}
function butler(){ov('🎩 Butler Bernhard',`<div class="vlnpc">${npcBig(BUTLER)}<div class="vlspeech" id="vlJoke">«${esc(joke())}»</div></div><div class="row"><button class="btn em" data-v="more">En vits til!</button></div>`,o=>{o.on('more',()=>{const j=o.querySelector('#vlJoke');if(j)j.textContent='«'+joke()+'»';tone(330,.12,'square',.05);tone(262,.2,'square',.05,.12)})})}
const npcBig=(o,px)=>`<span class="vlnpcspr">${(()=>{try{return G.trainer(px||5,o,false)}catch(e){return''}})()}</span>`;
const TROPH=[['🏆','Verdens beste villa','Boligfeltet, 4 år på rad'],['🥇','NM i Fotball 26','Gutta cave-mesterskapet'],['🍔','Raskeste burgerkokk','Hevar, 11 burgere på ett minutt'],['🎱','Biljard-legende','Vithu, rensket bordet på 9 støt'],['🏊','Bassengkonge','Butler Bernhard (han sklei uti)'],['🃏','Pokerkongen','Ingen vet hvem. Han hadde solbriller.'],['📚','IND510-overlever','Begge to. Med nød og neppe.'],['🎤','Karaoke-katastrofe','Spesialpris fra naboene'],['✈️','Mest sett TikTok','Fra jeten som ikke kan fly'],['🧠','Høyest IQ i huset','Bassengroboten'],['🥈','Nest best til å komme for sent','Den beste kom ikke'],['🎖️','Ærespris for å finne Tullerommene','Ingen har funnet utgangen ennå']];
function trophies(){ov('🏆 Troféveggen',`<div class="vltro">${TROPH.map(([e,n,d])=>`<div class="vltc"><span class="vlte">${e}</span><b>${esc(n)}</b><small>${esc(d)}</small></div>`).join('')}<div class="vltc gold"><span class="vlte">💰</span><b>Formuen din</b><small>${coins()} mynter</small></div></div>`)}
const PAINT=[['Mona Hevar','Smiler hun? Smiler hun ikke? Ingen vet. Verdi: 3 millioner mynter.',2],['Skrik før eksamen','Malt kvelden før IND510-eksamen. Kunstneren hadde ikke lest.',3],['Stjernenatt over Startbyen','Viser Startbyen slik den ser ut klokka tre om natten når man pugger.',1],['Fuji ved solnedgang','Butleren malte den fra 5. etasje. Han brukte ketchup.',0],['Komposisjon i burger og sennep','Moderne kunst. Hevar hengte den opp ned, og ingen merket det.',4]];
function gallery(){ov('🖼️ Kunstsamlingen',`<div class="vlgal">${PAINT.map(([n,d,i])=>`<div class="vlpaint"><svg viewBox="0 0 64 48" width="128" height="96">${frame(4,4,56,40,i)}</svg><b>${esc(n)}</b><small>${esc(d)}</small></div>`).join('')}</div>`)}
function info(t,html){ov(t,html)}
const CARS={a:['Rød Rakett GT','780 hk · 0–100 på 2,9 s','Hevars favoritt. Den er så rask at fartsbøtene kommer før du kjører.','#c81e1e'],b:['Gul Lyn S','640 hk · 0–100 på 3,1 s','Vithu kjøpte den fordi den matcher sjokolademelken.','#ffc92e'],c:['Svart Panter','820 hk · 0–100 på 2,7 s','Kjøres bare om natten. Av butleren.','#1d1b33'],e:['Blå Bølge EV','1020 hk · elektrisk','Helt lydløs, så butleren lager motorlyden selv med munnen.','#2fa0ff']};
function carPop(c){const C=CARS[c];if(!C)return;ov('🏎️ '+C[0],`<div class="vlcar"><svg viewBox="0 0 70 34" width="210" height="102">${car(3,1,C[3],'#fff')}</svg></div><p><b>${esc(C[1])}</b></p><p>${esc(C[2])}</p><div class="row"><button class="btn em" data-v="rev">🔑 Start motoren</button><button class="btn ghost" data-v="horn">📯 Tut</button></div>`,o=>{
 o.on('rev',()=>{if(c==='e'){toast('Butler Bernhard: «VRRROOOOM!»');return}tone(55,1.2,'sawtooth',.18,0,160);tone(70,1,'square',.06,.1,190);noise(.8,.08,300,0,'lowpass')});o.on('horn',()=>{tone(392,.35,'square',.12);tone(494,.35,'square',.1)})})}
const WARD={h:[['Svart dress','sk-s',0],['Hvit dress','sk-w',0],['Gulldress','sk-gd',0],['Kaptein Eksamen','sk-r','#ffe14a'],['Blålynet','sk-b','#c81e1e']],v:[['Svart dress','sk-s',0],['Nattuglen','sk-k','#c81e1e'],['Hvit dress','sk-w',0],['Den grønne gnisten','sk-g','#ffe14a'],['Lilla lynet','sk-l','#ffc92e']]};
function wardrobe(x){const w=x<8?'h':'v',L=WARD[w],me=H.outfit();ov(w==='h'?'👔 Hevars garderobe':'👔 Vithus garderobe',`<p class="muted">Dresser til fest og superheltdrakter til … også fest. Trykk på en for å prøve den foran speilet.</p><div class="vlward">${L.map(([n,sh,cape],i)=>`<button class="vlsuit" data-v="try" data-i="${i}"><span>${suitSvg(me,sh,cape,3)}</span><b>${esc(n)}</b></button>`).join('')}</div><div class="vlmirror" id="vlMir"></div>`,o=>{
 o.on('try',b=>{const[n,sh,cape]=L[+b.dataset.i];const m=o.querySelector('#vlMir');if(m)m.innerHTML=`<div>${suitSvg(me,sh,cape,6)}</div><p><b>${esc(n)}</b>: ${esc(rnd(['Speilet sier: «Du ser fantastisk ut.»','Butleren nikker anerkjennende.','Passer som hånd i hanske.','Litt trang i skuldrene, men du bærer den.','Superkraft: å se bra ut på eksamen.']))}</p>`;tone(784,.12,'sine',.08);tone(1047,.2,'sine',.08,.1)})})}
function suitSvg(me,sh,cape,px){let t='';try{t=G.trainer(px,{...me,shirt:sh},isAdm(uid()))}catch(e){}if(!cape)return t;return`<span class="vlcape" style="--c:${cape}">${t}</span>`}
const VIEWS={f:['🗻 Mount Fuji','Japans høyeste fjell, 3776 meter. Butleren påstår han har vært på toppen. Han har ikke det.'],e:['🗼 Paris','Eiffeltårnet blinker hver time om kvelden. Herfra ser det ut som det vinker til deg.'],y:['🔺 Pyramidene','Over 4500 år gamle. Fortsatt eldre enn butlerens vitser, men bare så vidt.']};
function view(c){const v=VIEWS[c];const off={f:0,e:-160,y:-352}[c];ov(v[0],`<div class="vlview"><svg viewBox="${-off} 0 160 64" width="100%" preserveAspectRatio="xMidYMid slice">${panorama()}</svg></div><p>${esc(v[1])}</p>`)}
const TELE=['Du ser en kamel som tar selfie foran pyramidene.','Du ser noen som spiser croissant øverst i Eiffeltårnet.','Mount Fuji har på seg en snølue i dag.','Du ser … en annen kikkert som ser rett på deg.','Du ser Hevars bil i et fartskontroll-bilde. Det er ikke bra.','Du ser en ørn som bærer en burger. Den er fra kjøkkenet ditt.'];
/* tullerommene */
function tull(c){const me=H.outfit();
 if(c==='a')return info('🪑 Rommet med bare én stol',`<svg viewBox="0 0 80 80" width="120" height="120"><rect x="20" y="40" width="40" height="6" fill="#8a5a2a" stroke="${INK}" stroke-width="2"/><rect x="20" y="10" width="6" height="66" fill="#8a5a2a" stroke="${INK}" stroke-width="2"/><rect x="54" y="40" width="6" height="36" fill="#8a5a2a" stroke="${INK}" stroke-width="2"/></svg><p>Det er en stol her. Bare én stol. Du setter deg. Det skjer ingenting.</p><p class="muted">Anmeldelse: 10/10, beste stol i villaen.</p>`);
 if(c==='b'){const o=info('🟠 Ballbingen',`<div class="vlballs">${[...Array(60)].map((_,i)=>`<i style="--x:${Math.random()*100}%;--d:${(Math.random()*1.5).toFixed(2)}s;background:${['#ff5a4e','#ffe14a','#2fa0ff','#3aa04a','#ff5ab0'][i%5]}"></i>`).join('')}</div><p>Du hoppet ut i ballbingen! Nederst fant du en pommes frites fra 2019 og en fjernkontroll ingen har sett på flere år.</p>`);tone(523,.1,'square',.06);tone(659,.1,'square',.06,.1);tone(784,.2,'square',.06,.2);return o}
 if(c==='c')return info('404',`<div class="vl404">404</div><p>Rommet ble ikke funnet. Prøv å slå villaen av og på igjen.</p>`);
 if(c==='d'){let s='';try{for(let i=0;i<9;i++)s+=`<span style="${i%2?'transform:scaleX(-1)':''}">${G.trainer(3,me,isAdm(uid()))}</span>`}catch(e){}return info('🪞 Speilrommet',`<div class="vlmirs">${s}</div><p>Du ser deg selv overalt. Én av dem blunket. Det var ikke deg.</p>`)}
 if(c==='e')return info('😩 Rommet der det alltid er mandag',`<div class="vlmon">MAN 07:45</div><p>Det er mandag. Det er alltid mandag her. Kaffemaskinen er tom og det er IND510-forelesning om ett kvarter.</p>`);
 if(c==='f')return ov('🍌 Bananrommet',`<div class="vlban"><span>🍌</span></div><p>Midt i rommet står én banan på en sokkel, beskyttet av laserstråler. Et skilt sier: «IKKE RØR BANANEN».</p><div class="row"><button class="btn em" data-v="touch">Rør bananen</button></div>`,o=>{o.on('touch',()=>{for(let i=0;i<6;i++)tone(i%2?660:880,.25,'square',.08,i*.25);const p=o.querySelector('.vlbd');if(p)p.insertAdjacentHTML('beforeend','<p class="vlalarm">🚨 ALARM! Butler Bernhard kommer løpende: «IKKE BANANEN!»</p>')})});
 if(c==='g')return ov('🔐 Det hemmelige rommet',`<p>Døra har et lite tastatur. Over står det: «Skriv passordet. Hint: faget alle elsker.»</p><div class="row"><input type="text" id="vlPw" maxlength="12" placeholder="Passord" autocomplete="off"><button class="btn em" data-v="pw">Lås opp</button></div><div id="vlPwR"></div>`,o=>{o.on('pw',()=>{const v=(o.querySelector('#vlPw').value||'').replace(/\s/g,'').toUpperCase(),res=o.querySelector('#vlPwR');if(v==='IND510'){sfx('lvl');const s=S();let t='Døra glir opp. Inne er det … en ny dør. Og bak den en kiste med mynter!';if(!s.vlSecret){s.vlSecret=1;pay(100);t+=' <b>+100 mynter!</b>'}else t+=' Kista er tom. Du har allerede tatt myntene.';res.innerHTML='<p>'+t+'</p>'}else{sfx('no');res.innerHTML='<p>Feil passord. Døra ler høyt av deg.</p>'}})});
 if(c==='h')return info('🤏 Rommet som er for lite',`<p>Du åpner døra. Rommet er 30 × 30 centimeter. Du får inn én fot.</p><p class="muted">Arkitekten ble sparket. Han jobber nå i Bananrommet.</p>`);
 if(c==='k'){document.documentElement.classList.add('vlflip');noise(.6,.25,200,0,'lowpass');tone(110,.5,'sawtooth',.12,0,60);setTimeout(()=>document.documentElement.classList.remove('vlflip'),2600);toast('Du trykket. Selvfølgelig trykket du.');return}}
const SPOT={
 v_ute:{d:()=>go('v_e1',7,8),r:()=>go('v_k',13,8),g:()=>go('bolig',8,8),j:()=>tiktok(),f:()=>fountain(),b:()=>casInfo()},
 v_e1:{d:()=>go('v_ute',7,4),E:elevator,t:trophies,k:()=>burger(),i:()=>burger(),v:()=>info('📺 Villa TV','<p>Nyhetene: «Villa H&V kåret til Boligfeltets fineste hus for fjerde år på rad. Naboene er sjokkerte. Igjen.»</p>'),o:()=>toast('Du synker ned i fløyelssofaen. Den er så myk at du nesten ikke kommer opp igjen.'),g:gallery,n:()=>toast('Spisebordet er dekket til 8 personer. Butleren dekker alltid på til gjester som aldri kommer.'),b:butler,f:()=>toast('Peisen knitrer. Det lukter bål og … pizza?'),l:()=>toast('En stor monstera. Butleren har gitt den navnet Monstera Margrethe.')},
 v_k:{E:elevator,v:()=>cave(),a:()=>carPop('a'),b:()=>carPop('b'),c:()=>carPop('c'),e:()=>carPop('e'),o:()=>toast('Gamingsofaen har innebygd kjøleskap, massasje og 14 USB-porter.'),u:()=>toast('Du sank så dypt ned i saccosekken at du nesten ble borte.'),h:()=>info('🧃 Minikjøleskapet','<p>Inni: 14 energidrikker, pizza fra i går, og én sjokolademelk med lapp: <b>«VITHU – IKKE RØR»</b>.</p>'),r:()=>go('v_ute',11,4)},
 v_e2:{E:elevator,z:()=>racing(),y:()=>shooting(),l:()=>casGate(slots),h:()=>bar(),q:()=>billiard(),k:()=>fbPick('pk','pk:v_e2:k'),n:()=>fbPick('pk','pk:v_e2:n'),j:()=>fbPick('bj','v_e2:j'),u:()=>fbPick('bj','v_e2:u'),m:()=>jukebox()},
 v_e3:{E:elevator,b:()=>dive(),a:()=>garden(),f:()=>garden(),e:()=>toast('Du setter deg på benken i vinterhagen. Det er stille, bortsett fra bassengrobotene som synger.'),l:()=>toast('Du legger deg i solsenga. Butleren kommer med en paraplydrink uten alkohol.')},
 v_e4:{E:elevator,g:(x)=>wardrobe(x),v:()=>info('📺 Soveroms-TV','<p>På skjermen: «IND510: hele pensum på to timer». Noen har sovnet foran den før.</p>'),b:(x)=>toast(x<8?'Du la deg i Hevars seng. Den er så myk at du sovnet i tre sekunder.':'Du la deg i Vithus seng. Under puta ligger en sjokolademelk.'),m:()=>toast(rnd(['Speilet: «Du ser bra ut i dag.»','Speilet: «Har du sovet i det hele tatt?»','Speilet: «Klar for eksamen? Nei? Greit.»'])),x:()=>go('v_tull',13,7)},
 v_e5:{E:elevator,f:()=>view('f'),e:()=>view('e'),y:()=>view('y'),t:()=>info('🔭 Kikkerten',`<p>${esc(rnd(TELE))}</p>`),i:()=>music('piano'),d:()=>music('drums'),g:()=>music('guitar'),h:()=>music('harp'),x:()=>music('sax'),m:()=>music('karaoke'),j:()=>music('dj')},
 v_tull:{a:()=>tull('a'),b:()=>tull('b'),c:()=>tull('c'),d:()=>tull('d'),e:()=>tull('e'),f:()=>tull('f'),g:()=>tull('g'),h:()=>tull('h'),k:()=>tull('k'),x:()=>go('v_e4',7,8)}};
const spotFn=(k,c)=>(SPOT[k]||{})[c];
function fountain(){if(coins()<1){toast('Du har ingen mynter å kaste i fontenen.');return}pay(-1);tone(1319,.15,'sine',.1);noise(.3,.08,2000,.15);toast('Du kastet en mynt i fontenen og ønsket deg '+rnd(['A på eksamen.','en egen villa.','at butleren slutter med vitsene.','en privatjet som faktisk kan fly.','uendelig med sjokolademelk.'])+' (−1 mynt)')}
function cave(){ov('🎮 Gutta cave',`<p>Den største skjermen i Boligfeltet. Hva blir det i kveld?</p><div class="row"><button class="btn em" data-v="fb">⚽ Fotballkveld</button><button class="btn" data-v="film">🍿 Filmkveld</button><button class="btn" data-v="cup">🏆 Gaming-turnering</button></div><div id="vlCave"></div>`,o=>{const out=t=>{const d=o.querySelector('#vlCave');if(d)d.innerHTML='<p>'+t+'</p>'};
 o.on('fb',()=>{const a=Math.floor(Math.random()*5),b=Math.floor(Math.random()*5);out(`Hevar ${a} – ${b} Vithu. ${a>b?'Hevar jubler så høyt at naboene ringer.':a<b?'Vithu tar en seiersrunde rundt sofaen.':'Uavgjort. Butleren krever omkamp.'}`)});
 o.on('film',()=>out('I kveld: «'+rnd(['Fast & Fiskeboller 12','Ringenes Herre: Den lange pausen','Hjem alene i villaen','Haien i bassenget','Eksamen: Hevns time'])+'». Popkornet er ferdig om 3 minutter.'));
 o.on('cup',()=>out(rnd(['Hevar','Vithu','Butler Bernhard','Bassengroboten'])+' vant turneringen! '+rnd(['Ingen tok det med fatning.','Det blir omkamp i morgen.','Premien er en sjokolademelk.'])))})}
function bar(){ov('🍹 Baren (0,0 %)',`<p>Bartenderen er på ferie, så du lager selv. Alt er alkoholfritt.</p><div class="row">${['🍹 Villa Mojito','🥤 Sjokolademelk deluxe','🍋 Fuji-lemonade','🧋 Boba fra Paris'].map(d=>`<button class="btn ghost" data-v="d" data-d="${esc(d)}">${esc(d)}</button>`).join('')}</div>`,o=>{o.on('d',b=>{tone(988,.1,'sine',.08);tone(1319,.15,'sine',.08,.1);toast('Skål! '+b.dataset.d+' smakte fantastisk.')})})}
function jukebox(){const mel=[[67,.25],[69,.25],[71,.25],[74,.5],[71,.25],[74,.75],[76,.25],[74,.25],[71,.25],[67,.5],[69,.75]];let t=0;mel.forEach(([n,d])=>{tone(nf(n),d*.9,'square',.05,t);t+=d});toast('Jukeboksen spiller «Villa-vibes» med DJ Bassengrobot.')}
function garden(){info('🌿 Vinterhagen','<p>Bananpalmer, orkideer, en kaktus som heter Kåre, og en tomatplante butleren snakker med hver morgen. Det er 27 grader her hele året.</p><p class="muted">Kåre stikker. Ikke klapp Kåre.</p>')}
function dive(){if(H.GS.busy)return;H.GS.busy=true;tone(600,.3,'sine',.12,0,1200);setTimeout(()=>{H.GS.busy=false;H.moveTo(3,4);noise(.5,.3,800,0,'lowpass');const svg=document.querySelector('#v-kart svg.mp');if(svg){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','vlsplash');g.innerHTML=[...Array(10)].map((_,i)=>`<circle cx="${3*T+16+Math.cos(i)*14}" cy="${4*T+14+Math.sin(i)*8}" r="3" fill="#bfe6ff"/>`).join('');svg.appendChild(g);setTimeout(()=>g.remove(),900)}toast('SPLASH! Dommerne gir deg '+(7+Math.floor(Math.random()*30)/10).toFixed(1)+' av 10.')},350)}

/* ---------------- bevegelse og trykk ---------------- */
let lastSpot=0;
function useSpot(x,y){const c=H.tile(x,y),f=spotFn(rk(),c);if(!f)return false;if(document.querySelector('.vlov'))return true;if(Date.now()-lastSpot<600)return true;lastSpot=Date.now();try{f(x,y)}catch(e){console.error(e)}return true}
H.wrap('step',o=>function(dx,dy){const k=rk();
 if(k==='bolig'&&!H.GS.busy){const p=H.pos();if(H.tile(p.x+dx,p.y+dy)==='v'){gate();return}}
 if(!VK.includes(k))return o(dx,dy);if(H.GS.busy||document.querySelector('.vlov'))return;
 const p=H.pos(),x=p.x+dx,y=p.y+dy;if(useSpot(x,y))return;if(!H.WALK(H.tile(x,y)))return;return o(dx,dy)});
function near(x,y){const p=H.pos();return Math.abs(p.x-x)+Math.abs(p.y-y)<=1}
function approach(x,y,fn){if(near(x,y)){fn();return}const p=H.pos();let best=null,bd=1e9;for(const[dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>15||ny>9||!H.WALK(H.tile(nx,ny)))continue;const d=Math.abs(nx-p.x)+Math.abs(ny-p.y);if(d<bd){bd=d;best=[nx,ny]}}
 if(!best){fn();return}H.moveTo(best[0],best[1]);setTimeout(fn,380)}
{const o=A.mapClick;A.mapClick=(b,e,...rest)=>{const k=rk();if(k!=='bolig'&&!VK.includes(k))return o&&o(b,e,...rest);
 const rc=b.getBoundingClientRect(),x=Math.floor((e.clientX-rc.left)/rc.width*16),y=Math.floor((e.clientY-rc.top)/rc.height*10),c=H.tile(x,y);
 if(k==='bolig'){if(c==='v'){gate();return}return o&&o(b,e,...rest)}
 if(H.GS.busy)return;if(spotFn(k,c)){approach(x,y,()=>{lastSpot=0;useSpot(x,y)});return}if(!H.WALK(c))return;return o&&o(b,e,...rest)}}
document.addEventListener('keydown',e=>{if(P.cur!=='kart'||!inV()||document.querySelector('.vlov,#popDlg,.pq')||(e.target.closest&&e.target.closest('input,textarea,select')))return;if(e.key!=='e'&&e.key!=='E'&&e.key!==' '&&e.key!=='Enter')return;const p=H.pos();for(const[dx,dy]of[[0,-1],[1,0],[-1,0],[0,1]]){if(spotFn(rk(),H.tile(p.x+dx,p.y+dy))){e.preventDefault();lastSpot=0;useSpot(p.x+dx,p.y+dy);return}}});
{const o=A.fly;A.fly=(b,...rest)=>{if(b&&b.dataset&&b.dataset.r==='v_ute'){gate();return}return o&&o(b,...rest)}}

/* ---------------- boks under kartet ---------------- */
const INFO={v_ute:['Hagen','Velkommen til Villa H&V! Fem etasjer, kjeller, basseng og en privatjet som du kan lage TikTok i (den er egentlig fake). Gå inn hoveddøra, eller inn i garasjen til høyre.'],
 v_e1:['1. etasje: hall, stue og storkjøkken','Butler Bernhard tar imot deg (og forteller vitser hele tiden). Lag burgere på burgerstasjonen, se troféveggen og malerisamlingen. Heisen tar deg til alle etasjene.'],
 v_k:['Kjelleren: gutta cave og garasjen','Verdens største TV, saccosekker og kjøleskap. Til høyre står bilene. Trykk på en bil for å starte motoren.'],
 v_e2:['2. etasje: spillrom og kasino','Bilspill og skytespill i arkademaskinene, biljard, og et ekte kasino med poker og blackjack. Dealerne deler ut, og du satser mynter.'],
 v_e3:['3. etasje: bassenget og vinterhagen','Gå ut i vannet for å svømme. Bassengrobotene holder vannet rent. Hopp fra stupebrettet til venstre.'],
 v_e4:['4. etasje: soverommene','Hevar til venstre, Vithu til høyre. Garderobene er fulle av dresser og superheltdrakter. Døra nederst fører til Tullerommene …'],
 v_e5:['5. etasje: utsikten og musikkrommet','Utsikt mot Mount Fuji, Paris og pyramidene. Spill piano, trommer, gitar, harpe, saksofon, DJ og karaoke.'],
 v_tull:['Tullerommene','Åtte dører. Ingen av dem gir mening. Og ikke trykk på den røde knappen.']};
function infoBox(){const k=rk(),i=INFO[k];if(!i)return'';const own=isOwner();
 return`<div class="vlinfo"><div class="row" style="justify-content:space-between;align-items:center"><b>🏰 ${esc(i[0])}</b>${k!=='v_ute'&&k!=='v_tull'?'<button class="btn ghost" data-act="vlLift">🛗 Heis</button>':''}</div><p style="margin:4px 0">${esc(i[1])}</p><small class="muted">Gå inn i ting, trykk på dem, eller trykk E/mellomrom når du står ved siden av.${own?' Du er eier: du får beskjed når noen banker på porten.':''}</small>${canManage()?'<div class="row" style="margin-top:6px"><button class="btn ghost" data-act="vlOwners">Eiere, åpent hus og gjestekode</button></div>':''}${own?'<div class="vlpeople" id="vlPeople">'+peopleHtml()+'</div>':''}</div>`}
A.vlLift=()=>elevator();A.vlOwners=()=>manager();A.vlGate=()=>gate();
/* ---------------- hvem er i huset, og kast ut ---------------- */
const ROOM={v_ute:'hagen',v_e1:'1. etasje',v_k:'kjelleren',v_e2:'2. etasje',v_e3:'3. etasje',v_e4:'4. etasje',v_e5:'5. etasje',v_tull:'Tullerommene'};
const KICKED={};
function inHouse(){const me=uid();return Object.keys(SOC.pl||{}).filter(id=>{const p=SOC.pl[id]||{};return id!==me&&VK.includes(p.reg)&&online(id)&&!(KICKED[id]&&Date.now()-KICKED[id]<20000)})}
function peopleHtml(){const ids=inHouse().sort((a,b)=>(isOwner(a)?0:1)-(isOwner(b)?0:1)||pn(a).localeCompare(pn(b),'nb'));
 return`<b>👥 I huset nå (${ids.length})</b>`+(ids.length?`<div class="vlplist">${ids.map(id=>{const p=SOC.pl[id]||{};return`<div class="vlprow"><span><b>${esc(pn(id))}</b> <small class="muted">${esc(ROOM[p.reg]||'')}</small></span>${isOwner(id)?'<small class="muted">eier</small>':`<button class="btn ghost vlkick" data-act="vlKick" data-id="${esc(id)}">🚪 Kast ut</button>`}</div>`}).join('')}</div>`:'<p class="muted" style="margin:4px 0 0">Ingen andre er her akkurat nå.</p>')}
setInterval(()=>{const el=document.getElementById('vlPeople');if(!el)return;if(!isOwner()){el.remove();return}const h=peopleHtml();if(el.innerHTML!==h)el.innerHTML=h},2500);
A.vlKick=async b=>{const id=b.dataset.id,me=uid();if(!isOwner()||!id||isOwner(id)||!db())return;b.disabled=true;
 try{await db().doc('villakick/'+id+'/k/'+me).set({by:me,name:myName(),at:Date.now()});KICKED[id]=Date.now();toast(pn(id)+' er kastet ut av Villa H&V.');const el=document.getElementById('vlPeople');if(el)el.innerHTML=peopleHtml()}
 catch(e){b.disabled=false;toast('Kunne ikke kaste ut ('+(e&&(e.code||e.message)||'feil')+').')}};
/* blir du kastet ut: ut av porten, og ikke inn igjen i dag før en eier slipper deg inn */
async function kickPoll(){const d=db(),me=uid();if(!d||!me)return;let sn;try{sn=await d.collection('villakick/'+me+'/k').get()}catch(e){return}if(!sn.docs.length)return;
 if(!VS.loaded)await loadCfg();let hit=null;
 for(const doc of sn.docs){const v=doc.data()||{};try{await d.doc('villakick/'+me+'/k/'+doc.id).delete()}catch(e){}if(Date.now()-(+v.at||0)>600000)continue;if(!isOwner(doc.id)||isOwner(me))continue;if(!hit||(+v.at||0)>(+hit.at||0))hit=v}
 if(!hit)return;S().villaPass=null;S().villaBan={day:day(),by:String(hit.name||'Eieren').slice(0,16)};save();closeOv();
 if(inV()){H.travel('bolig',8,8)}
 setTimeout(()=>ov('🚪 Du ble kastet ut',`<p><b>${esc(hit.name||'Eieren')}</b> kastet deg ut av Villa H&V.</p><p class="muted">Butleren følger deg til porten. Du kommer ikke inn igjen i dag, med mindre en av eierne slipper deg inn.</p><div class="row"><button class="btn em" data-vx>OK</button></div>`),400)}
setInterval(kickPoll,3000);
function bub(){const w=document.querySelector('#v-kart .mapwrap');if(!w)return;let b=w.querySelector('.vlbub');if(rk()!=='v_e1'){if(b)b.remove();return}if(!b){b=document.createElement('div');b.className='vlbub';b.style.left=(9*T+16)/512*100+'%';b.style.top=(7*T-16)/320*100+'%';w.appendChild(b)}b.textContent=joke();b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
setInterval(()=>{if(P.cur==='kart'&&rk()==='v_e1'&&document.visibilityState==='visible')bub()},9000);
{const o=R.kart;R.kart=()=>{o&&o();try{const v=document.getElementById('v-kart');if(!v)return;
 v.querySelectorAll('[data-act="fly"]').forEach(b=>{const r_=b.dataset.r;if(r_&&r_.startsWith('v_')&&r_!=='v_ute')b.remove();if(r_==='v_ute'){b.textContent='🏰 Villa H&V';b.classList.add('ghost')}});
 const box=v.querySelector('.maprow .box');
 if(rk()==='bolig'&&box&&!box.querySelector('.vlinfo'))box.insertAdjacentHTML('afterbegin',`<div class="vlinfo"><b>🏰 Villa H&V</b><p style="margin:4px 0">Porten nederst på Boligfeltet fører til Hevar og Vithus villa. ${isOwner()?'Du er eier og går rett inn.':'Er du ikke eier, må du spørre om lov.'}</p><button class="btn ghost" data-act="vlGate">Gå til porten</button></div>`);
 if(!inV())return;if(box&&!box.querySelector('.vlinfo'))box.insertAdjacentHTML('afterbegin',infoBox());
 const svg=v.querySelector('svg.mp');if(svg&&rk()==='v_e3'&&!svg.querySelector('#vlTop')){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='vlTop';g.setAttribute('pointer-events','none');g.innerHTML=waterTop();svg.appendChild(g)}
 if(rk()==='v_e1')setTimeout(bub,600)}catch(e){console.error(e)}}}
/* første gang du kommer inn */
let lastReg='';setInterval(()=>{const k=rk();if(k===lastReg)return;const prev=lastReg;lastReg=k;if(!prev)return;
 if(k==='v_e1'&&prev==='v_ute')setTimeout(()=>toast('Butler Bernhard: «Velkommen til Villa H&V. Skoene av, takk. Det er marmor.»'),700);
 if(k==='v_tull')setTimeout(()=>toast('Velkommen til Tullerommene. Ingenting her gir mening.'),700);
 if(k==='v_e3')setTimeout(()=>toast('Bassengrobotene vinker. Gå ut i vannet for å svømme!'),700)},800);

/* ================= minispill ================= */
const best=(k,v)=>{const s=S();s.vlBest=s.vlBest||{};if(v!=null&&v>(s.vlBest[k]||0)){s.vlBest[k]=v;save();return true}return false};
const bestOf=k=>((S().vlBest||{})[k])||0;
function canvasOv(title,w,h,extra){const o=ov(title,`<div class="vlcv"><canvas width="${w}" height="${h}"></canvas><div class="vlhud"></div></div>${extra||''}`);const cv=o.querySelector('canvas');return{o,cv,cx:cv.getContext('2d'),hud:o.querySelector('.vlhud')}}
const ptr=(cv,e)=>{const r_=cv.getBoundingClientRect();return{x:(e.clientX-r_.left)/r_.width*cv.width,y:(e.clientY-r_.top)/r_.height*cv.height}};
function endCard(o,title,lines,again){const d=document.createElement('div');d.className='vlend';d.innerHTML=`<b>${title}</b>${lines.map(l=>`<p>${l}</p>`).join('')}<div class="row" style="justify-content:center"><button class="btn em" data-v="again">Spill igjen</button><button class="btn ghost" data-vx>Ferdig</button></div>`;o.querySelector('.vlcv').appendChild(d);o.on('again',()=>{again()})}

/* ---- TikTok i privatjeten ---- */
function tiktok(){const me=H.outfit();let tr='';try{tr=G.trainer(5,me,isAdm(uid()))}catch(e){}
 /* @-navnet er spillerens eget navn, ikke hardkodet */
 const at='@'+(String((S()||{}).name||'trener').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/æ/g,'ae').replace(/ø/g,'o').replace(/å/g,'a').replace(/[^a-z0-9._]+/g,'.').replace(/^\.+|\.+$/g,'').slice(0,24)||'trener');
 ov('✈️ H&V AIR · TikTok-studio',`<div class="vltt"><div class="vlphone" id="vlPh"><div class="vlcabin"><div class="vlwins">${[0,1,2].map(i=>`<span><i style="animation-delay:-${i*1.3}s"></i></span>`).join('')}</div><div class="vlseat">${tr}</div><div class="vlring"></div><div class="vlttui"><span>${esc(at)}</span><span>🎵 Private jet vibes ✈️</span></div><div class="vlrecdot" hidden>● REC</div><div class="vlprops" hidden><b>BAK KULISSENE</b><p>Jeten er av papp og står på bukker i hagen. Vinduene er nettbrett som viser skyer, og «vinden» er en vifte. Turbulensen? Butler Bernhard som rister i setet.</p></div></div></div>
 <div class="vlttc"><div class="row">${['Ingen','Gull','Neon','Retro','Svart-hvitt'].map((f,i)=>`<button class="btn ghost vlfil" data-v="fil" data-f="${i}">${f}</button>`).join('')}</div><input type="text" id="vlCap" maxlength="60" placeholder="Skriv en tekst til videoen …" value="Bare en vanlig tirsdag i jeten ✈️"><div class="row"><button class="btn em" data-v="rec">🔴 Spill inn</button><button class="btn ghost" data-v="bts">👀 Bak kulissene</button></div><div id="vlTtOut"></div></div></div>`,o=>{
 const ph=o.querySelector('#vlPh');let rec=false;
 o.on('fil',b=>{ph.dataset.f=b.dataset.f;tone(1047,.08,'sine',.06)});
 o.on('bts',()=>{ph.classList.toggle('bts');o.querySelector('.vlprops').hidden=!ph.classList.contains('bts')});
 o.on('rec',async()=>{if(rec)return;rec=true;const dot=o.querySelector('.vlrecdot'),out=o.querySelector('#vlTtOut');dot.hidden=false;
  for(let i=5;i>0;i--){out.innerHTML=`<p class="vlcount">${i}</p>`;tone(660,.08,'sine',.08);await new Promise(r_=>setTimeout(r_,800));if(!o.isConnected)return}
  dot.hidden=true;const v=Math.floor(Math.random()*Math.random()*4e6)+1200,l=Math.floor(v*(.05+Math.random()*.12)),cap=(o.querySelector('#vlCap').value||'').slice(0,60);
  const s=S();s.vlTt=(s.vlTt||0)+1;save();sfx('lvl');out.innerHTML=`<div class="vlpost"><b>Lagt ut! 🎉</b><p>«${esc(cap)}»</p><p>👀 ${v.toLocaleString('nb-NO')} visninger · ❤️ ${l.toLocaleString('nb-NO')} likes</p><p class="muted">Toppkommentar: «${esc(rnd(['Hvor er dere på vei? 😍','Er det … en vifte i bakgrunnen?','Butleren i bakgrunnen 💀','Jeten har hjul fra en handlevogn?','Ta meg med!!!','Den jeten står i en hage. Jeg ser plenen.']))}»</p></div>`;rec=false})})}

/* ---- Burgerkjøkkenet ---- */
const ING=[['bunn','Brød (bunn)','#e8a040'],['kjott','Burger','#6a3a1a'],['ost','Ost','#ffd23f'],['salat','Salat','#3aa04a'],['tomat','Tomat','#e0302a'],['lok','Løk','#efe0f5'],['bacon','Bacon','#c0504a'],['saus','Dressing','#ff8a2a'],['topp','Brød (topp)','#e8a040']];
const INGM=Object.fromEntries(ING.map(x=>[x[0],x]));
function burger(){const CUST=['Hevar','Vithu','Butler Bernhard','Bassengroboten','Dealer Diana','En mystisk gjest'];let st=null;
 const o=ov('🍔 Burgerkjøkkenet',`<div class="vlbg"><div class="vlbgtop"><span id="bgT">60</span><span id="bgS">0 burgere</span><span class="muted">Rekord ${bestOf('burger')}</span></div><div class="vlbgmain"><div class="vlorder" id="bgO"></div><div class="vlplate" id="bgP"></div></div><div class="vlings">${ING.map(([k,n,c])=>`<button class="vling" data-v="ing" data-k="${k}" style="--c:${c}">${esc(n)}</button>`).join('')}</div><div id="bgEnd"></div><div class="row" id="bgStart"><button class="btn em" data-v="start">Start! (60 sekunder)</button></div></div>`,o=>{
 const newOrder=()=>{const mid=['kjott'],pool=['ost','salat','tomat','lok','bacon','saus','kjott'];const n=1+Math.floor(Math.random()*Math.min(4,1+st.n));for(let i=0;i<n;i++)mid.push(rnd(pool));mid.sort(()=>Math.random()-.5);st.ord=['bunn',...mid,'topp'];st.stack=[];st.cust=rnd(CUST);draw()};
 const draw=()=>{if(!st)return;o.querySelector('#bgO').innerHTML=`<b>${esc(st.cust)} vil ha:</b><br><small class="muted">Bygg nedenfra og opp</small><ol>${st.ord.slice().reverse().map((k,i)=>{const j=st.ord.length-1-i;return`<li class="${j<st.stack.length?'ok':''}">${esc(INGM[k][1])}</li>`}).join('')}</ol>`;
  o.querySelector('#bgP').innerHTML=st.stack.map(k=>`<i class="vll ${k}" style="--c:${INGM[k][2]}"></i>`).join('')+'<span class="vlplt"></span>';o.querySelector('#bgS').textContent=st.n+' burgere'};
 const end=()=>{clearInterval(st.t);const n=st.n;st.over=1;const rec=best('burger',n);const rw=reward(n*5,'burgerne');o.querySelector('#bgEnd').innerHTML=`<div class="vlpost"><b>Tiden er ute!</b><p>Du lagde ${n} burgere.${rec?' Ny rekord! 🏆':''}</p><p>${rw}</p></div>`;o.querySelector('#bgStart').hidden=false;o.querySelector('#bgStart button').textContent='Spill igjen';sfx('lvl')};
 o.on('start',()=>{st={n:0,time:60,over:0};o.querySelector('#bgStart').hidden=true;o.querySelector('#bgEnd').innerHTML='';newOrder();st.t=setInterval(()=>{st.time--;const t=o.querySelector('#bgT');if(t)t.textContent=Math.max(0,st.time);if(st.time<=0)end()},1000)});
 o.on('ing',b=>{if(!st||st.over)return;const k=b.dataset.k,need=st.ord[st.stack.length];if(k===need){st.stack.push(k);tone(600+st.stack.length*60,.08,'square',.05);if(st.stack.length===st.ord.length){st.n++;tone(784,.1,'square',.07);tone(1047,.15,'square',.07,.1);const p=o.querySelector('#bgP');p.classList.add('done');setTimeout(()=>{p.classList.remove('done');if(!st.over)newOrder()},350)}draw()}
  else{tone(160,.3,'sawtooth',.08);st.stack=[];st.time=Math.max(0,st.time-3);const p=o.querySelector('#bgP');p.classList.add('fail');setTimeout(()=>p.classList.remove('fail'),400);toast('Feil rekkefølge! Burgeren havnet i søpla (−3 sekunder).');draw()}});
 o._stop=()=>{if(st)clearInterval(st.t)}})}

/* ---- Bilspillet ---- */
function racing(){const W=300,Hh=420,{o,cv,cx,hud}=canvasOv('🏎️ Bilspill · Villa Grand Prix',W,Hh,'<p class="muted">Styr med ← → eller A/D, eller trykk på venstre/høyre side. Plukk mynter, unngå bilene.</p>');
 let g,raf;const LX=l=>60+l*90;
 const start=()=>{const e=o.querySelector('.vlend');if(e)e.remove();g={l:1,x:LX(1),sp:4,d:0,obs:[],cn:0,t:0,dead:0,last:performance.now()};cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};
 const loop=now=>{const dt=Math.min(40,now-g.last)/16.67;g.last=now;if(g.dead)return;g.t+=dt;g.sp=4+g.d/900;g.d+=g.sp*dt;g.x+=(LX(g.l)-g.x)*.3*dt;
  if(Math.random()<.025*dt*(1+g.d/4000))g.obs.push({l:Math.floor(Math.random()*3),y:-60,c:rnd(['#2f5fd0','#3aa04a','#7a2aff','#ff8a2a','#1d1b33']),coin:Math.random()<.35});
  g.obs.forEach(b=>b.y+=g.sp*dt*(b.coin?1:.75));g.obs=g.obs.filter(b=>{if(b.y>Hh+60)return false;if(Math.abs(LX(b.l)-g.x)<36&&Math.abs(b.y-360)<(b.coin?28:52)){if(b.coin){g.cn++;tone(1319,.08,'square',.05);return false}g.dead=1;crash();return false}return true});
  draw_();raf=requestAnimationFrame(loop)};
 const carD=(x,y,c,me)=>{cx.fillStyle='rgba(0,0,0,.25)';cx.fillRect(x-17,y-26,38,56);cx.fillStyle=c;cx.fillRect(x-18,y-28,36,56);cx.fillStyle='#1d2a44';cx.fillRect(x-13,me?y-14:y+2,26,12);cx.fillStyle='#111';[[-21,-20],[15,-20],[-21,10],[15,10]].forEach(([a,b])=>cx.fillRect(x+a,y+b,6,12));cx.fillStyle=me?'#fff3a0':'#ff3a3a';cx.fillRect(x-14,me?y-28:y+24,7,4);cx.fillRect(x+7,me?y-28:y+24,7,4)};
 const draw_=()=>{cx.fillStyle='#3aa04a';cx.fillRect(0,0,W,Hh);cx.fillStyle='#3a3a44';cx.fillRect(15,0,W-30,Hh);cx.fillStyle='#fff';const off=(g.d*1.5)%40;for(let y=-40;y<Hh;y+=40){cx.fillRect(103,y+off,4,22);cx.fillRect(193,y+off,4,22)}cx.fillStyle='#c81e1e';for(let y=-20;y<Hh;y+=20){cx.fillRect(15,y+(off%20),6,10);cx.fillRect(W-21,y+(off%20),6,10)}
  g.obs.forEach(b=>{if(b.coin){cx.fillStyle='#ffc92e';cx.beginPath();cx.arc(LX(b.l),b.y,11,0,7);cx.fill();cx.fillStyle='#c99a00';cx.fillRect(LX(b.l)-2,b.y-6,4,12)}else carD(LX(b.l),b.y,b.c,0)});carD(g.x,360,'#c81e1e',1);
  hud.textContent=`${Math.floor(g.d/10)} m · ${g.cn} 🪙 · ${Math.round(g.sp*25)} km/t`};
 const crash=()=>{noise(.6,.3,400,0,'lowpass');tone(90,.5,'sawtooth',.1,0,40);const sc=Math.floor(g.d/10);const rec=best('racing',sc);const rw=reward(Math.floor(sc/120)+g.cn,'løpet');endCard(o,'💥 KRÆSJ!',[`Du kjørte ${sc} meter og plukket ${g.cn} mynter.${rec?' Ny rekord! 🏆':' Rekord: '+bestOf('racing')+' m'}`,rw],start)};
 const steer=d=>{if(!g||g.dead)return;g.l=Math.max(0,Math.min(2,g.l+d));tone(330,.05,'square',.03)};
 o._key=(e)=>{if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A'){steer(-1);return true}if(e.key==='ArrowRight'||e.key==='d'||e.key==='D'){steer(1);return true}};
 cv.addEventListener('pointerdown',e=>{const p=ptr(cv,e);steer(p.x<W/2?-1:1)});o._stop=()=>cancelAnimationFrame(raf);start()}

/* ---- Skytespillet ---- */
function shooting(){const W=480,Hh=300,{o,cv,cx,hud}=canvasOv('🎯 Skytespill · Villa-tivoli',W,Hh,'<p class="muted">Sikt og trykk for å skyte. Røde blinker 10, ender 15, gullstjerner 50. Ikke skyt bombene!</p>');
 let g,raf,mx=W/2,my=Hh/2;
 const start=()=>{const e=o.querySelector('.vlend');if(e)e.remove();g={t:30,sc:0,hit:0,shot:0,ts:[],holes:[],fl:0,last:performance.now(),over:0};cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};
 const spawn=()=>{const row=Math.floor(Math.random()*3),dir=row%2?-1:1,k=Math.random(),type=k<.08?'gold':k<.2?'bomb':k<.55?'duck':'target';g.ts.push({x:dir>0?-30:W+30,y:70+row*80,v:dir*(1.5+Math.random()*1.5+(30-g.t)/15)*(type==='gold'?2:1),type,r:type==='gold'?13:18})};
 const loop=now=>{const dt=Math.min(40,now-g.last)/16.67;g.t-=(now-g.last)/1000;g.last=now;if(g.t<=0){finish();return}if(Math.random()<.05*dt)spawn();g.ts.forEach(t=>t.x+=t.v*dt);g.ts=g.ts.filter(t=>t.x>-40&&t.x<W+40);g.fl=Math.max(0,g.fl-dt);draw_();raf=requestAnimationFrame(loop)};
 const draw_=()=>{const gr=cx.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#2a1a4a');gr.addColorStop(1,'#5a2a6a');cx.fillStyle=gr;cx.fillRect(0,0,W,Hh);[0,1,2].forEach(i=>{cx.fillStyle='#8a5a2a';cx.fillRect(0,92+i*80,W,8)});cx.fillStyle='#c81e1e';for(let x=0;x<W;x+=40){cx.beginPath();cx.moveTo(x,0);cx.lineTo(x+20,22);cx.lineTo(x+40,0);cx.fill()}
  g.holes.forEach(h=>{cx.fillStyle='rgba(0,0,0,.5)';cx.beginPath();cx.arc(h.x,h.y,3,0,7);cx.fill()});
  g.ts.forEach(t=>{const{x,y,r:rr,type}=t;if(type==='target'){['#c81e1e','#fff','#c81e1e','#fff'].forEach((c,i)=>{cx.fillStyle=c;cx.beginPath();cx.arc(x,y,rr-i*4.5,0,7);cx.fill()})}else if(type==='duck'){cx.fillStyle='#ffd23f';cx.beginPath();cx.ellipse(x,y+4,rr,rr*.7,0,0,7);cx.fill();cx.beginPath();cx.arc(x+(t.v>0?10:-10),y-10,9,0,7);cx.fill();cx.fillStyle='#ff8a2a';cx.fillRect(x+(t.v>0?17:-25),y-12,8,4);cx.fillStyle='#111';cx.fillRect(x+(t.v>0?11:-13),y-13,3,3)}else if(type==='gold'){cx.fillStyle='#ffc92e';cx.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,R_=i%2?rr*.45:rr;cx.lineTo(x+Math.cos(a)*R_,y+Math.sin(a)*R_)}cx.fill()}else{cx.fillStyle='#111';cx.beginPath();cx.arc(x,y,rr-2,0,7);cx.fill();cx.strokeStyle='#ff8a2a';cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y-rr);cx.lineTo(x+6,y-rr-8);cx.stroke()}});
  if(g.fl){cx.fillStyle='rgba(255,240,180,'+(g.fl/6)+')';cx.fillRect(0,0,W,Hh)}cx.strokeStyle='#ff3a3a';cx.lineWidth=2;cx.beginPath();cx.arc(mx,my,14,0,7);cx.moveTo(mx-20,my);cx.lineTo(mx+20,my);cx.moveTo(mx,my-20);cx.lineTo(mx,my+20);cx.stroke();
  hud.textContent=`${Math.ceil(g.t)} s · ${g.sc} poeng · treff ${g.hit}/${g.shot}`};
 const shoot=(x,y)=>{if(!g||g.over)return;g.shot++;g.fl=2;noise(.12,.25,1500);let hit=null;for(let i=g.ts.length-1;i>=0;i--){const t=g.ts[i];if(Math.hypot(t.x-x,t.y-y)<t.r+3){hit=i;break}}
  if(hit==null){g.holes.push({x,y});if(g.holes.length>30)g.holes.shift();return}const t=g.ts.splice(hit,1)[0];const pts={target:10,duck:15,gold:50,bomb:-20}[t.type];g.sc=Math.max(0,g.sc+pts);if(pts>0){g.hit++;tone(pts>20?1568:988,.1,'square',.06)}else{tone(120,.4,'sawtooth',.12);noise(.4,.3,300,0,'lowpass')}};
 const finish=()=>{g.over=1;draw_();const rec=best('shoot',g.sc);const rw=reward(Math.floor(g.sc/25),'skytingen');endCard(o,'🎯 Tiden er ute!',[`${g.sc} poeng, ${g.hit} treff på ${g.shot} skudd.${rec?' Ny rekord! 🏆':' Rekord: '+bestOf('shoot')}`,rw],start)};
 cv.addEventListener('pointermove',e=>{const p=ptr(cv,e);mx=p.x;my=p.y});cv.addEventListener('pointerdown',e=>{const p=ptr(cv,e);mx=p.x;my=p.y;shoot(p.x,p.y)});o._key=e=>{if(e.key===' '){shoot(mx,my);return true}};o._stop=()=>cancelAnimationFrame(raf);start()}

/* ---- Biljard ---- */
function billiard(){const W=560,Hh=300,{o,cv,cx,hud}=canvasOv('🎱 Biljard',W,Hh,'<p class="muted">Dra bakover fra den hvite kula (som en sprettert) og slipp for å støte. Senk alle fargede kuler, og den svarte til slutt. Senker du den svarte for tidlig, taper du.</p>');
 const L=34,Tp=34,Rr=W-34,B=Hh-34,BR=8,PK=[[L,Tp],[W/2,Tp-4],[Rr,Tp],[L,B],[W/2,B+4],[Rr,B]];let g,raf,aim=null;
 const start=()=>{const e=o.querySelector('.vlend');if(e)e.remove();const bs=[{x:150,y:Hh/2,c:'#fff',cue:1}];const cols=['#ffd23f','#2f5fd0','#c81e1e','#7a2aff','#ff8a2a','#3aa04a','#8a1a3a'];let i=0;for(let row=0;row<4;row++)for(let k=0;k<=row;k++){const x=380+row*15,y=Hh/2+(k-row/2)*16.5;bs.push(row===2&&k===1?{x,y,c:'#111',eight:1}:{x,y,c:cols[i++%7]})}
  bs.forEach(b=>{b.vx=0;b.vy=0;b.in=0});g={bs,shots:0,over:0,msg:''};cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};
 const moving=()=>g.bs.some(b=>!b.in&&(Math.abs(b.vx)>.02||Math.abs(b.vy)>.02));
 const loop=()=>{for(let s=0;s<4;s++)phys();draw_();if(!moving()&&g.pend){g.pend=0;settle()}raf=requestAnimationFrame(loop)};
 const phys=()=>{const bs=g.bs.filter(b=>!b.in);bs.forEach(b=>{b.x+=b.vx/4;b.y+=b.vy/4;b.vx*=.9965;b.vy*=.9965;if(Math.hypot(b.vx,b.vy)<.03){b.vx=0;b.vy=0}
  if(b.x<L+BR){b.x=L+BR;b.vx=-b.vx*.8}if(b.x>Rr-BR){b.x=Rr-BR;b.vx=-b.vx*.8}if(b.y<Tp+BR){b.y=Tp+BR;b.vy=-b.vy*.8}if(b.y>B-BR){b.y=B-BR;b.vy=-b.vy*.8}
  for(const[px,py]of PK)if(Math.hypot(b.x-px,b.y-py)<15){b.in=1;b.vx=b.vy=0;tone(220,.15,'sine',.12);g.potted=(g.potted||[]).concat(b);break}});
  for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const a=bs[i],b=bs[j];if(a.in||b.in)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<BR*2&&d>0){const nx=dx/d,ny=dy/d,ov_=BR*2-d;a.x-=nx*ov_/2;a.y-=ny*ov_/2;b.x+=nx*ov_/2;b.y+=ny*ov_/2;const p=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(p>0){a.vx-=p*nx;a.vy-=p*ny;b.vx+=p*nx;b.vy+=p*ny;if(p>1)tone(1400,.03,'square',Math.min(.06,p/80))}}}};
 const settle=()=>{const pot=g.potted||[];g.potted=[];const cue=g.bs[0],left=g.bs.filter(b=>!b.in&&!b.cue&&!b.eight).length;
  if(pot.some(b=>b.eight)){g.over=1;if(left===0&&!pot.some(b=>b.cue)){const rec=!bestOf('poolLow')||g.shots<bestOf('poolLow');if(rec){const s=S();s.vlBest=s.vlBest||{};s.vlBest.poolLow=g.shots;save()}const rw=reward(Math.max(5,50-g.shots*2),'biljarden');sfx('lvl');endCard(o,'🎱 Bordet er ryddet!',[`Du klarte det på ${g.shots} støt.${rec?' Ny rekord! 🏆':' Rekord: '+bestOf('poolLow')+' støt'}`,rw],start)}else{sfx('no');endCard(o,'💀 Den svarte gikk for tidlig!',['Den svarte kula skal senkes til slutt. Butler Bernhard rister på hodet.'],start)}return}
  if(pot.some(b=>b.cue)){cue.in=0;cue.x=150;cue.y=Hh/2;while(g.bs.some(b=>b!==cue&&!b.in&&Math.hypot(b.x-cue.x,b.y-cue.y)<BR*2))cue.y+=BR*2;g.shots++;g.msg='Hvit i hullet! +1 støt i straff.';tone(160,.3,'sawtooth',.08)}else g.msg=pot.length?`Senket ${pot.length}!`:''};
 const draw_=()=>{cx.fillStyle='#5a2e14';cx.fillRect(0,0,W,Hh);cx.fillStyle='#1d8a4a';cx.fillRect(L-8,Tp-8,Rr-L+16,B-Tp+16);cx.fillStyle='#24a058';cx.fillRect(L,Tp,Rr-L,B-Tp);cx.fillStyle='rgba(255,255,255,.15)';cx.fillRect(150,Tp,1,B-Tp);
  PK.forEach(([x,y])=>{cx.fillStyle='#0a0a0a';cx.beginPath();cx.arc(x,y,14,0,7);cx.fill()});
  g.bs.forEach(b=>{if(b.in)return;cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.arc(b.x+2,b.y+2,BR,0,7);cx.fill();cx.fillStyle=b.c;cx.beginPath();cx.arc(b.x,b.y,BR,0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.6)';cx.beginPath();cx.arc(b.x-2.5,b.y-2.5,2.4,0,7);cx.fill();if(b.eight){cx.fillStyle='#fff';cx.beginPath();cx.arc(b.x,b.y,3.5,0,7);cx.fill();cx.fillStyle='#111';cx.font='5px sans-serif';cx.fillText('8',b.x-1.5,b.y+2)}});
  const cue=g.bs[0];if(aim&&!moving()&&!g.over){const dx=cue.x-aim.x,dy=cue.y-aim.y,d=Math.hypot(dx,dy)||1,pw=Math.min(d,160)/160;cx.strokeStyle='rgba(255,255,255,.7)';cx.setLineDash([6,6]);cx.lineWidth=1.5;cx.beginPath();cx.moveTo(cue.x,cue.y);cx.lineTo(cue.x+dx/d*220,cue.y+dy/d*220);cx.stroke();cx.setLineDash([]);cx.strokeStyle='#c8a060';cx.lineWidth=5;cx.beginPath();cx.moveTo(cue.x-dx/d*(14+pw*40),cue.y-dy/d*(14+pw*40));cx.lineTo(cue.x-dx/d*(200+pw*40),cue.y-dy/d*(200+pw*40));cx.stroke();
   cx.fillStyle='#ffe14a';cx.fillRect(W/2-60,Hh-18,120*pw,8);cx.strokeStyle='#fff';cx.lineWidth=1;cx.strokeRect(W/2-60,Hh-18,120,8)}
  const left=g.bs.filter(b=>!b.in&&!b.cue&&!b.eight).length;hud.textContent=`Støt: ${g.shots} · Igjen: ${left} + den svarte${g.msg?' · '+g.msg:''}`};
 cv.addEventListener('pointerdown',e=>{if(!g||g.over||moving())return;aim=ptr(cv,e);try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(aim)aim=ptr(cv,e)});
 cv.addEventListener('pointerup',e=>{if(!aim||!g||g.over)return;const p=ptr(cv,e),cue=g.bs[0],dx=cue.x-p.x,dy=cue.y-p.y,d=Math.hypot(dx,dy);aim=null;if(d<6)return;const pw=Math.min(d,160)/160*16;cue.vx=dx/d*pw;cue.vy=dy/d*pw;g.shots++;g.msg='';g.pend=1;g.potted=[];tone(800,.05,'square',.08)});
 o._stop=()=>cancelAnimationFrame(raf);start()}

/* ---- kort ---- */
const SU=['♠','♥','♦','♣'],RN={11:'J',12:'Q',13:'K',14:'A'};
const shoe=n=>{const d=[];for(let k=0;k<n;k++)for(let s=0;s<4;s++)for(let r_=2;r_<=14;r_++)d.push({r:r_,s});for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d};
const cardH=(c,hid)=>hid?'<span class="vlcard back"></span>':`<span class="vlcard${c.s===1||c.s===2?' red':''}"><b>${RN[c.r]||c.r}</b><i>${SU[c.s]}</i></span>`;
const hand=(cs,hideFrom)=>cs.map((c,i)=>cardH(c,hideFrom!=null&&i>=hideFrom)).join('');
function chips(o,cur,cb){const box=o.querySelector('.vlchips');if(!box)return;box.innerHTML=[10,25,50,100,250,500].map(v=>`<button class="vlchip c${v}" data-v="chip" data-c="${v}"${coins()<v?' disabled':''}>${v}</button>`).join('')+'<button class="btn ghost" data-v="chip" data-c="0">Nullstill</button>'}

/* ---- Kasinoet: kortene stokkes og deles ut i databasen (pm_casino), så gevinsten godkjennes av myntvakten ---- */
const kc=k=>({r:k%13+2,s:Math.floor(k/13)});
async function casRPC(g,a,bet){const call=async()=>{await window.PM_BACKEND.init();const r=await window.PM_BACKEND.client().rpc('pm_casino',{p_g:g,p_a:a,p_bet:bet||0});if(r.error)throw new Error(r.error.message||'feil');return r.data};
 try{return await call()}catch(e){/* myntene er kanskje ikke lagret ennå: vent på lagringen og prøv én gang til */if(!/Ikke nok mynter/.test(e.message))throw e;save();await new Promise(r=>setTimeout(r,1500));return await call()}}
const casErr=e=>{const m=String(e&&e.message||'');toast(/Ikke nok mynter/.test(m)?'Kasinoet godtar bare mynter som er lagret. Vent litt og prøv igjen.':/Ingen runde/.test(m)?'Runden er over. Start en ny.':'Kasinoet svarer ikke akkurat nå. Prøv igjen.')};
const casBack=()=>{const c=S().casino;if(c)c.left=(+c.left||0)+1;save()};/* runden telles ikke når kasinoet ikke svarte */

/* ---- Blackjack ---- */
function blackjack(){let st={bet:0,ph:'bet'},busy=false;
 const o=ov('🃏 Blackjack med Dealer Diana',`<div class="vltable bj"><div class="vldealer">${npcBig(DEAL2,3)}<div class="vlspeech" id="bjSay">«Velkommen til bordet. Plasser innsatsen din.»</div></div><div class="vlrowc"><small>Dealer <span id="bjDv"></span></small><div class="vlhand" id="bjD"></div></div><div class="vlrowc"><small>Du <span id="bjPv"></span></small><div class="vlhand" id="bjP"></div></div>
 <div class="vlbet"><span>Innsats: <b id="bjB">0</b></span><span class="muted">Du har <b id="bjC">${coins()}</b> mynter</span></div><div class="vlchips"></div><div class="row" id="bjAct"></div></div><p class="muted">Kom nærmest 21 uten å gå over. Dealeren trekker til 17. Blackjack betaler 3 til 2. Bruk sjetongene, skriv inn hvilken innsats du vil (minst 10), eller trykk halv in eller all in.</p>`,o=>{
 const say=t=>{const s=o.querySelector('#bjSay');if(s)s.textContent='«'+t+'»'};
 const val=cs=>{let v=0,a=0;cs.forEach(c=>{v+=c.r>=11&&c.r<=13?10:c.r===14?11:c.r;if(c.r===14)a++});while(v>21&&a){v-=10;a--}return v};
 const ui=()=>{o.querySelector('#bjB').textContent=st.bet;o.querySelector('#bjC').textContent=coins();const hide=st.ph==='play'?1:null;o.querySelector('#bjD').innerHTML=hand(st.ph==='play'&&st.d&&st.d.length===1?st.d.concat([{r:2,s:0}]):(st.d||[]),hide);o.querySelector('#bjP').innerHTML=hand(st.p||[]);o.querySelector('#bjPv').textContent=st.p&&st.p.length?'('+val(st.p)+')':'';o.querySelector('#bjDv').textContent=st.d&&st.d.length&&st.ph!=='play'?'('+val(st.d)+')':'';
  const a=o.querySelector('#bjAct');a.innerHTML=st.ph==='bet'?`<button class="btn em" data-v="deal"${st.bet<10?' disabled':''}>Del ut</button>`:st.ph==='play'?`<button class="btn em" data-v="hit">Trekk (hit)</button><button class="btn" data-v="stand">Stå</button>${st.p.length===2&&coins()>=st.bet?'<button class="btn ghost" data-v="dbl">Doble</button>':''}`:`<button class="btn em" data-v="new">Ny runde</button>`;
  o.querySelector('.vlchips').style.display=st.ph==='bet'?'':'none'};
 /* blackjack: valgfri innsats (skriv inn), halv in og all in; ingen øvre grense utover det man har */
 const allIn=()=>{const bx=o.querySelector('.vlchips');if(bx&&!bx.querySelector('[data-v="allin"]'))bx.insertAdjacentHTML('beforeend','<button class="btn em vlallin" data-v="halfin">🌗 Halv in</button><button class="btn em vlallin" data-v="allin">🔥 All in</button><span class="vlown" style="display:inline-flex;gap:6px;align-items:center"><input id="bjIn" type="number" inputmode="numeric" min="10" step="1" placeholder="Egen innsats" style="width:8.5em"><button class="btn" data-v="own">Sett</button></span>')};
 chips(o);allIn();ui();
 o.on('halfin',()=>{if(st.ph!=='bet')return;const c=Math.floor(coins()/2);if(c<10){toast('Du trenger minst 20 mynter.');return}st.bet=c;st.all=1;say('Halv in. '+c+' mynter på bordet.');tone(650,.12,'square',.07);ui()});
 o.on('own',()=>{if(st.ph!=='bet')return;const i=o.querySelector('#bjIn'),v=Math.floor(+(i&&i.value));if(!(v>=10)){toast('Skriv inn minst 10 mynter.');return}if(v>coins()){toast('Du har bare '+coins()+' mynter.');return}st.bet=v;st.all=v>=coins()?1:0;say(v+' mynter på bordet.');tone(800,.08,'square',.06);ui()});
 o.on('allin',()=>{if(st.ph!=='bet')return;const c=coins();if(c<10){toast('Du trenger minst 10 mynter.');return}st.bet=c;st.all=1;say('All in? Modig. '+c+' mynter på bordet.');tone(700,.12,'square',.07);ui()});
 o.on('chip',b=>{const v=+b.dataset.c;if(st.ph!=='bet')return;st.all=0;if(!v){st.bet=0}else if(st.bet+v<=coins())st.bet+=v;else{toast('Du har ikke nok mynter.');return}tone(1200,.04,'square',.05);ui()});
 /* resultatet kommer fra databasen: win er det spilleren får tilbake */
 const settle=win=>{st.ph='done';const p=val(st.p),d=val(st.d);let msg='';
  if(p===21&&st.p.length===2&&win>st.bet*2)msg='BLACKJACK! Du får 3 til 2.';else if(d===21&&st.d.length===2&&!win)msg='Jeg har blackjack. Beklager!';else if(p===21&&d===21&&st.p.length===2&&st.d.length===2)msg='Begge har blackjack. Uavgjort.';
  else if(p>21)msg='Over 21. Huset vinner.';else if(d>21)msg='Dealeren gikk over 21! Du vinner.';else if(win>st.bet)msg='Du slo meg. Godt spilt!';else if(win===st.bet)msg='Likt. Du får innsatsen tilbake.';else msg='Dealeren vinner denne.';
  if(win)pay(win);casRes('bj',win-st.bet);say(msg+(win>st.bet?` (+${win-st.bet})`:''));if(win>st.bet)sfx(win>st.bet*2?'lvl':'catch');else if(!win)sfx('no');ui()};
 /* dealerens kort vises ett og ett */
 const reveal=(r)=>{const all=r.d.map(kc);st.ph='dealer';st.d=all.slice(0,2);ui();const t=()=>{if(st.d.length<all.length){st.d.push(all[st.d.length]);tone(900,.05,'square',.04);ui();setTimeout(t,550)}else settle(+r.win||0)};setTimeout(t,500)};
 const handle=r=>{st.bet=+r.bet||st.bet;st.p=r.p.map(kc);tone(900,.05,'square',.04);
  if(r.done){if(val(st.p)>21){st.d=r.d.map(kc);settle(+r.win||0)}else reveal(r)}else{st.d=r.d.map(kc);ui()}};
 const act=async a=>{if(busy||st.ph!=='play')return;busy=true;let r;try{r=await casRPC('bj',a,0)}catch(e){busy=false;casErr(e);return}busy=false;handle(r)};
 o.on('deal',async()=>{if(busy||st.bet<10||st.bet>coins())return;if(!casUse(o,blackjack))return;busy=true;let r;
  try{r=await casRPC('bj','deal',st.bet)}catch(e){busy=false;casBack();casBadge(o);casErr(e);return}busy=false;
  pay(-st.bet);st.p=r.p.map(kc);st.d=r.d.map(kc);st.ph='play';say(rnd(['Lykke til.','Kortene er delt.','La oss se hva du har.']));ui();
  if(r.done)settle(+r.win||0)});
 o.on('hit',()=>act('hit'));
 o.on('stand',()=>act('stand'));
 o.on('dbl',async()=>{if(busy||st.ph!=='play'||coins()<st.bet||st.p.length!==2)return;busy=true;let r;try{r=await casRPC('bj','dbl',0)}catch(e){busy=false;casErr(e);return}busy=false;pay(-st.bet);handle(r)});
 o.on('new',()=>{const b=Math.min(st.bet,coins());st={bet:b>=10?b:0,ph:'bet'};say('Plasser innsatsen din.');chips(o);allIn();ui()})})}

/* ---- Felles bord: flere spillere ved samme blackjack- eller pokerbord (pm_bjt / pm_pkt i databasen) ---- */
const fbRPC=async(kind,id,a,bet)=>{await window.PM_BACKEND.init();const r=await window.PM_BACKEND.client().rpc(kind==='bj'?'pm_bjt':'pm_pkt',{p_t:id,p_a:a,p_bet:bet||0});if(r.error)throw new Error(r.error.message||'feil');return r.data};
const bjVal=cs=>{let v=0,a=0;cs.forEach(c=>{v+=c.r>=11&&c.r<=13?10:c.r===14?11:c.r;if(c.r===14)a++});while(v>21&&a){v-=10;a--}return v};
/* utbetaling: gevinsten er godkjent i databasen; her legges den til i appen når runden er ferdig */
const fbSettle=(kind,r,M)=>{const me=r&&r.seats&&r.seats[r.me];if(!me||r.ph!=='done'||!(+me.bet>0)||M.paid===r.rnd)return;M.paid=r.rnd;
 const win=+me.win||0,used=kind==='bj'?+me.bet:(+me.bet)*(me.st==='done_call'?3:1);if(win)pay(win);casRes(kind,win-used);if(win>used)sfx('catch');else if(win<used)sfx('no')};
function fbPick(kind,id){const solo=kind==='bj'?blackjack:poker;
 const o=ov(kind==='bj'?'🃏 Blackjack':'♠️ Poker',`<p>Vil du spille alene mot dealeren, eller sette deg ved det felles bordet sammen med andre?</p><p class="muted" id="fbN">Sjekker hvem som sitter der …</p><div class="row"><button class="btn em" data-v="felles">👥 Felles bord</button><button class="btn" data-v="alene">Spill alene</button></div>`,o=>{
  o.on('alene',()=>casGate(solo));o.on('felles',()=>casGate(()=>fellesbord(kind,id)))});
 (async()=>{try{await window.PM_BACKEND.init();const r=await window.PM_BACKEND.client().rpc('pm_bjt_n',{p_t:id});const n=+r.data||0,e=o.querySelector('#fbN');if(e)e.textContent=n?`${n} ${n===1?'spiller sitter':'spillere sitter'} ved bordet nå (høyst 5).`:'Ingen sitter ved bordet nå. Sett deg, så kan andre bli med.'}catch(e){}})()}
function fellesbord(kind,id){const M={paid:-1,last:'',busy:false,bet:0,r:null,tm:0,gone:false};const bj=kind==='bj';
 const o=ov(bj?'🃏 Felles blackjack-bord':'♠️ Felles pokerbord',`<div class="vltable ${bj?'bj':'pk'}"><div class="vldealer">${npcBig(bj?DEAL2:DEAL1,3)}<div class="vlspeech" id="fbSay">«Velkommen til bordet.»</div></div>
 <div class="vlrowc"><small>Dealer <span id="fbDv"></span></small><div class="vlhand" id="fbD"></div></div>${bj?'':'<div class="vlrowc"><small>Bordet</small><div class="vlhand" id="fbB"></div></div>'}
 <div id="fbSeats" class="fbseats"></div>
 <div class="vlbet"><span>${bj?'Innsats':'Ante'}: <b id="fbBet">0</b></span><span class="muted">Du har <b id="fbC">${coins()}</b> mynter</span></div><div class="vlchips"></div>
 ${bj?'<div class="row fbown"><input id="fbIn" type="number" inputmode="numeric" min="10" step="1" placeholder="Egen innsats" style="width:8.5em"><button class="btn" data-v="own">Sett</button></div>':''}
 <div class="row" id="fbAct"></div></div><p class="muted">${bj?'Alle spiller mot dealeren og tar tur. Runden starter når alle har satset, eller 15 sekunder etter første innsats. Blackjack betaler 3 til 2.':'Alle får de samme felleskortene og spiller hver mot dealeren (casino hold\'em). Ante 10–250, og du må ha 3 × ante. Runden starter når alle har lagt inn ante, eller etter 15 sekunder.'} Har du ikke gjort noe på 30 sekunder, ${bj?'står du':'kaster du deg'} automatisk.</p>`,o=>{
  o.classList.add('fbov');
  const say=t=>{const s=o.querySelector('#fbSay');if(s)s.textContent='«'+t+'»'};
  const mine=()=>M.r&&M.r.seats?M.r.seats[M.r.me]:null;
  const draw=()=>{const r=M.r;if(!r)return;const me=mine(),cards=a=>(a||[]).map(k=>k<0?{hid:1}:kc(k));const H=a=>a.map(c=>c.hid?cardH(null,true):cardH(c)).join('');
   o.querySelector('#fbC').textContent=coins();o.querySelector('#fbBet').textContent=me&&+me.bet>0?me.bet:M.bet;
   const dc=cards(r.d);o.querySelector('#fbD').innerHTML=bj&&r.ph==='play'?H(dc)+cardH(null,true):H(dc);
   o.querySelector('#fbDv').textContent=bj&&r.ph==='done'&&dc.length?'('+bjVal(dc)+')':!bj&&r.ph==='done'&&dc.length?'('+hname(best7(dc.concat(cards(r.b))))+(r.dq===false?', kvalifiserer ikke':'')+')':'';
   if(!bj)o.querySelector('#fbB').innerHTML=H(cards(r.b));
   const stTxt=s=>({wait:'venter',out:'står over',play:bj?'spiller':'tenker',stand:'står',bust:'over 21',call:'blir med',fold:'kastet',done_fold:'kastet',done_call:'ferdig',done:'ferdig'}[s]||s);
   o.querySelector('#fbSeats').innerHTML=(r.seats||[]).map((s,i)=>{const cs=cards(s.p),v=bj&&cs.length?' ('+bjVal(cs)+')':(!bj&&cs.length&&!cs[0].hid&&r.b&&r.b.length===5?' ('+hname(best7(cs.concat(cards(r.b))))+')':'');
    const res=r.ph==='done'&&+s.bet>0?` · ${(+s.win||0)>(bj?+s.bet:(+s.bet)*(s.st==='done_call'?3:1))?'vant '+s.win:(+s.win||0)?'fikk '+s.win+' tilbake':'tapte'}`:'';
    return `<div class="fbseat${i===r.me?' me':''}${bj&&r.turn===i?' turn':''}"><small><b>${esc(i===r.me?'Du':s.n)}</b>${+s.bet>0?' · '+s.bet:''} · ${stTxt(s.st)}${v}${res}</small><div class="vlhand">${H(cs)}</div></div>`}).join('')||'<p class="muted">Ingen ved bordet.</p>';
   const a=o.querySelector('#fbAct'),canBet=r.ph==='bet'&&me&&!(+me.bet>0);
   o.querySelector('.vlchips').style.display=canBet?'':'none';const ow=o.querySelector('.fbown');if(ow)ow.style.display=canBet?'':'none';
   a.innerHTML=canBet?`<button class="btn em" data-v="bet"${M.bet<10?' disabled':''}>${bj?'Sats':'Legg inn ante'}</button>`:
    bj&&r.ph==='play'&&r.turn===r.me?`<button class="btn em" data-v="hit">Trekk (hit)</button><button class="btn" data-v="stand">Stå</button>${me.p.length===2&&coins()>=+me.bet?'<button class="btn ghost" data-v="dbl">Doble</button>':''}`:
    !bj&&r.ph==='play'&&me&&me.st==='play'?`<button class="btn em" data-v="call">Bli med (${me.bet*2})</button><button class="btn ghost" data-v="fold">Kast deg</button>`:'';
   say(r.ph==='bet'?(r.left!=null?`Runden starter om ${r.left} sekunder.`:'Plasser innsatsene.'):r.ph==='play'?(bj?(r.turn===r.me?`Din tur. ${r.tleft} sekunder.`:r.turn!=null?`${esc((r.seats[r.turn]||{}).n||'')} sin tur.`:'Dealeren trekker.'):(me&&me.st==='play'?`Bli med eller kast? ${r.tleft} sekunder.`:'Venter på de andre.')):'Runden er ferdig. Ny runde om litt.')};
  const apply=r=>{if(!r)return;M.r=r;fbSettle(kind,r,M);const k=JSON.stringify(r);if(k!==M.last){M.last=k;draw()}};
  const poll=async()=>{if(M.gone||M.busy)return;try{apply(await fbRPC(kind,id,'see',0))}catch(e){}};
  const act=async(a,bet)=>{if(M.busy)return null;M.busy=true;try{const r=await fbRPC(kind,id,a,bet);M.busy=false;apply(r);return r}catch(e){M.busy=false;const m=String(e&&e.message||'');toast(/Ikke nok mynter/.test(m)?'Kasinoet godtar bare mynter som er lagret. Vent litt og prøv igjen.':/fullt/.test(m)?'Bordet er fullt (5 spillere).':m.length<60?m:'Kasinoet svarer ikke akkurat nå.');throw e}};
  chips(o);
  o.on('chip',b=>{const v=+b.dataset.c;if(!v)M.bet=0;else if(bj?M.bet+v<=coins():(M.bet+v)*3<=coins()&&M.bet+v<=250)M.bet+=v;else{toast(bj?'Du har ikke nok mynter.':'Du trenger 3 × ante, og maks ante er 250.');return}tone(1200,.04,'square',.05);draw()});
  o.on('own',()=>{const i=o.querySelector('#fbIn'),v=Math.floor(+(i&&i.value));if(!(v>=10)){toast('Skriv inn minst 10 mynter.');return}if(v>coins()){toast('Du har bare '+coins()+' mynter.');return}M.bet=v;draw()});
  o.on('bet',async()=>{const b=M.bet;if(b<10||(bj?b>coins():b*3>coins()))return;if(!casUse(o,()=>fellesbord(kind,id)))return;try{await act('bet',b);pay(-b);draw()}catch(e){casBack();casBadge(o)}});
  o.on('hit',()=>act('hit').catch(()=>{}));o.on('stand',()=>act('stand').catch(()=>{}));
  o.on('dbl',async()=>{const me=mine();if(!me)return;const b=+me.bet;try{await act('dbl');pay(-b);draw()}catch(e){}});
  o.on('call',async()=>{const me=mine();if(!me)return;const b=+me.bet;try{await act('call');pay(-b*2);draw()}catch(e){}});
  o.on('fold',()=>act('fold').catch(()=>{}));
  act('join').catch(()=>{});M.tm=setInterval(poll,1500);
  /* lukkes vinduet midt i en runde, spilles runden ferdig i bakgrunnen (står/kaster) og gevinsten legges til */
  o._stop=()=>{M.gone=true;clearInterval(M.tm);const me=mine();if(me&&+me.bet>0&&M.r.ph!=='done'&&M.paid!==M.r.rnd){fbRPC(kind,id,'leave',0).catch(()=>{});
    let n=0;const t=setInterval(async()=>{n++;try{const r=await fbRPC(kind,id,'see',0);if(r.ph==='done'||n>40){clearInterval(t);fbSettle(kind,r,M);fbRPC(kind,id,'leave',0).catch(()=>{})}}catch(e){if(n>40)clearInterval(t)}},2000)}
   else fbRPC(kind,id,'leave',0).catch(()=>{})}})}

/* ---- Kasinoet: 10 spørsmål gir 5 runder (blackjack, poker og spilleautomaten til sammen) ---- */
const CQN=10,CRN=5;
const casLeft=()=>{const c=S().casino;return c&&+c.left>0?+c.left:0};
/* viser hvor mange runder som er igjen, øverst i spillvinduet */
function casBadge(o){if(!o)return;let b=o.querySelector('.vlcas');if(!b){const bd=o.querySelector('.vlbd');if(!bd)return;bd.insertAdjacentHTML('afterbegin','<p class="vlcas"></p>');b=o.querySelector('.vlcas')}const n=casLeft();b.textContent=n?'🎟️ '+n+' av '+CRN+' runder igjen':'🎟️ Ingen runder igjen. Neste runde krever '+CQN+' nye spørsmål.';b.classList.toggle('none',!n)}
function casGate(fn){if(casLeft()>0){fn();casBadge(document.querySelector('.vlov'));return}
 ov('🎰 Kasino H&amp;V',`<p>Vil du spille i kasinoet, må du først svare på <b>${CQN} spørsmål</b>. Da får du <b>${CRN} runder</b> til sammen på blackjack, poker og spilleautomaten.</p><p class="muted">Når rundene er brukt opp, får du ${CQN} nye spørsmål.</p><div class="row"><button class="btn em" data-v="go">Start spørsmålene</button><button class="btn ghost" data-v="no">Ikke nå</button></div>`,o=>{o.on('go',()=>{closeOv();casQuiz(fn)});o.on('no',()=>closeOv())})}
function casQuiz(fn){const R={i:0,ok:0,used:[]};
 const next=()=>{if(R.i>=CQN){S().casino={left:CRN,at:Date.now()};save();sfx('lvl');
   ov('🎰 Klar for kasinoet!',`<p>Du svarte riktig på <b>${R.ok} av ${CQN}</b>. Du har nå <b>${CRN} runder</b>.</p><div class="row"><button class="btn em" data-v="go">Spill</button></div>`,o=>o.on('go',()=>{closeOv();fn();casBadge(document.querySelector('.vlov'))}));return}
  let q,t=0;do{q=H.rq()}while(R.used.includes(q.id)&&t++<50);R.used.push(q.id);
  H.ask(`🎰 Kasinoet · spørsmål ${R.i+1} av ${CQN} · ${R.ok} riktige`,q,ok=>{R.i++;if(ok)R.ok++;next()},()=>toast('Du ga opp. Svar på '+CQN+' spørsmål for å spille i kasinoet.'))};
 next()}
/* bruker én runde. Er rundene brukt opp, lukkes spillet og spørsmålene starter (så åpnes samme spill igjen) */
function casUse(o,game){if(casLeft()<=0){closeOv();toast('Rundene dine er brukt opp. Svar på '+CQN+' nye spørsmål for å spille videre.');casGate(game);return false}
 S().casino.left--;save();casBadge(o);return true}

/* ---- Penger mistet på casino: tapet per spiller ligger i caslost/<uid>, hagen viser summen for alle ---- */
let CASTOT=null,casT=0,CASAGG=null;
const fmtN=n=>Math.max(0,Math.floor(+n||0)).toLocaleString('nb-NO');
const fmtS=n=>{n=Math.floor(+n||0);const a=Math.abs(n),t=a>=1e6?(a/1e6).toFixed(a>=1e7?0:1).replace('.',',')+' mill':a.toLocaleString('nb-NO');return(n<0?'−':'')+t};
const CGN={bj:'🃏 Blackjack',pk:'♠️ Poker',sl:'🎰 Spilleautomaten'};
const cDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
/* egen casinostatistikk: tapt, vunnet, runder, største tap, per spill og i dag */
function casMine(){const s=S();let c=s.casStat;if(!c||typeof c!=='object')c=s.casStat={lost:Math.floor(+s.casLost||0),won:0,r:0,big:0,g:{},day:{d:'',l:0}};c.g=c.g&&typeof c.g==='object'?c.g:{};c.day=c.day&&typeof c.day==='object'?c.day:{d:'',l:0};return c}
function casCounts(id){return!((isAdm(id)&&!CASCFG.adm)||CASCFG.skip.includes(id))}
/* én runde ferdig: net = hva du sitter igjen med i forhold til innsatsen (negativ = tapt) */
function casRes(game,net){net=Math.floor(+net||0);casResetCheck();const c=casMine(),g=c.g[game]=c.g[game]||{l:0,w:0,r:0},td=cDay();c.r=(+c.r||0)+1;g.r++;if(c.day.d!==td)c.day={d:td,l:0};
 if(net<0){c.lost=(+c.lost||0)-net;g.l-=net;c.day.l-=net;if(-net>(+c.big||0))c.big=-net}else if(net>0){c.won=(+c.won||0)+net;g.w+=net}
 S().casLost=c.lost;save();
 try{db().doc('caslost/'+uid()).set({lost:c.lost,won:c.won,r:c.r,big:c.big,g:c.g,day:c.day,rAt:+c.rAt||0,name:myName(),at:Date.now()})}catch(e){}
 if(net<0&&CASTOT!=null&&casCounts(uid())){CASTOT-=net;if(CASAGG){CASAGG.lost-=net;CASAGG.td-=net}casShow(true)}}
const casLoss=n=>casRes('x',-n);
function casShow(bump){const el=document.getElementById('vlCasTot');if(!el||CASTOT==null)return;el.textContent=fmtS(CASTOT);if(bump){const g=el.closest('.vlcaspile');if(g){g.classList.remove('bump');void g.getBBox();g.classList.add('bump')}}}
/* admin justerer statistikken i config/caslost: adm = tell med admins (av som standard, så admin med mange mynter
   ikke ødelegger tallet), skip = spillere som ikke telles, adj = pluss/minus på totalen. Gjelder bare når satt av en admin. */
let CASCFG={adm:false,skip:[],adj:0,reset:{},all:0};
/* nullstilling: reset[id] / all = tidspunkt. Det som er lagret før det, teller ikke, og spilleren nullstiller sin egen */
const casRT=id=>Math.max(+(CASCFG.reset||{})[id]||0,+CASCFG.all||0);
function casResetCheck(){const ts=casRT(uid());if(!ts)return;const c=casMine();if(ts<=(+c.rAt||0))return;S().casStat={lost:0,won:0,r:0,big:0,g:{},day:{d:'',l:0},rAt:ts};S().casLost=0;save();
 try{db().doc('caslost/'+uid()).set({lost:0,won:0,r:0,big:0,g:{},day:{d:'',l:0},rAt:ts,name:myName(),at:Date.now()})}catch(e){}}
async function casLoad(force){if(!force&&Date.now()-casT<20000)return CASTOT;casT=Date.now();try{const[sn,cf]=await Promise.all([db().collection('caslost').get(),db().doc('config/caslost').get().catch(()=>null)]);
 const c=cf&&cf.exists?cf.data()||{}:{};CASCFG=isAdm(c.by)?{adm:!!c.adm,skip:Array.isArray(c.skip)?c.skip.filter(x=>typeof x==='string'):[],adj:Math.floor(+c.adj||0),reset:c.reset&&typeof c.reset==='object'?c.reset:{},all:+c.all||0}:{adm:false,skip:[],adj:0,reset:{},all:0};casResetCheck();
 const td=cDay(),A={lost:0,won:0,r:0,td:0,g:{},big:{n:0,nm:''}},ALL=[];
 for(const d of sn.docs){const v=d.data()||{};/* tall fra før en nullstilling teller ikke, til spilleren selv har nullstilt (rAt) */if((+v.rAt||0)<casRT(d.id))continue;const n=Math.floor(+v.lost||0);if(n<=0&&!(+v.r>0))continue;const nm=String(v.name||'Ukjent').slice(0,16),ad=isAdm(d.id),off=!casCounts(d.id),w=Math.floor(+v.won||0);
  ALL.push({id:d.id,nm,n,w,r:Math.floor(+v.r||0),big:Math.floor(+v.big||0),ad,off});if(off)continue;
  A.lost+=n;A.won+=w;A.r+=Math.floor(+v.r||0);if(v.day&&v.day.d===td)A.td+=Math.floor(+v.day.l||0);if((+v.big||0)>A.big.n)A.big={n:Math.floor(+v.big),nm};
  if(v.g&&typeof v.g==='object')for(const k of Object.keys(CGN)){const x=v.g[k];if(!x)continue;const o=A.g[k]=A.g[k]||{l:0,w:0,r:0};o.l+=Math.floor(+x.l||0);o.w+=Math.floor(+x.w||0);o.r+=Math.floor(+x.r||0)}}
 CASAGG=A;CASTOT=Math.max(0,A.lost+CASCFG.adj);casLoad.raw=A.lost;casLoad.all=ALL.sort((x,y)=>y.n-x.n);casLoad.top=ALL.filter(x=>!x.off&&x.n>0).slice(0,10).map(x=>[x.nm,x.n,x.id]);casShow()}catch(e){}return CASTOT}
setInterval(()=>{if(P.cur==='kart'&&rk()==='v_ute'&&document.visibilityState==='visible'){casShow();casLoad()}},4000);
setInterval(async()=>{if(!inV()||document.visibilityState!=='visible'||rk()==='v_ute')return;try{const cf=await db().doc('config/caslost').get();const c=cf&&cf.exists?cf.data()||{}:{};if(isAdm(c.by)){CASCFG={...CASCFG,reset:c.reset&&typeof c.reset==='object'?c.reset:{},all:+c.all||0};casResetCheck()}}catch(e){}},30000);
/* bunken vokser med tallet: 3, 6, 10 eller 15 sekker */
const PILE={3:[[-14,-6,1],[14,-6,1],[0,-22,1]],6:[[-21,-6,1],[0,-6,1.05],[21,-6,1],[-11,-22,1],[11,-22,1],[0,-38,.95]],
 10:[[-24,-5,.85],[-8,-5,.85],[8,-5,.85],[24,-5,.85],[-16,-19,.85],[0,-19,.85],[16,-19,.85],[-8,-33,.85],[8,-33,.85],[0,-47,.85]],
 15:[[-28,-4,.7],[-14,-4,.7],[0,-4,.7],[14,-4,.7],[28,-4,.7],[-21,-16,.7],[-7,-16,.7],[7,-16,.7],[21,-16,.7],[-14,-28,.7],[0,-28,.7],[14,-28,.7],[-7,-40,.7],[7,-40,.7],[0,-52,.7]]};
function casPile(X,Y,W,Hh){const bag=(x,y,k)=>{const w=18*k,h=20*k;return`<g transform="translate(${x},${y})"><path d="M${-w/2} ${-h*.15}q${-w*.12} ${h*.75} ${w*.15} ${h*.7}h${w*.7}q${w*.27} ${h*.05} ${w*.15} ${-h*.7}q${-w*.2} ${-h*.35} ${-w*.32} ${-h*.42}h${-w*.36}q${-w*.12} ${h*.07} ${-w*.32} ${h*.42}z" fill="#d8b86a" stroke="${INK}" stroke-width="1.5"/><path d="M${-w*.2} ${-h*.6}l${w*.2} ${h*.06}l${w*.2} ${-h*.06}l${-w*.06} ${h*.18}h${-w*.28}z" fill="#c9a24e" stroke="${INK}" stroke-width="1.2"/><rect x="${-w*.22}" y="${-h*.6}" width="${w*.44}" height="${h*.08}" fill="#8a2a1a"/><text x="0" y="${h*.32}" text-anchor="middle" font-size="${9*k}" font-weight="900" fill="#6a4a10">$</text></g>`};
 const t=+CASTOT||0,lay=PILE[t>=1e6?15:t>=1e5?10:t>=1e4?6:3];
 const cx=X+W/2,b=Y+Hh-4;let s=`<ellipse cx="${cx}" cy="${b+1}" rx="${W/2-2}" ry="5" fill="#000" opacity=".2"/>`;
 lay.forEach(([dx,dy,k])=>s+=bag(cx+dx,b+dy-6,k));
 [[-28,-2],[-18,0],[18,-1],[28,-3],[4,1]].forEach(([dx,dy])=>s+=`<ellipse cx="${cx+dx}" cy="${b+dy}" rx="4" ry="2" fill="#ffc92e" stroke="#a87a00" stroke-width=".8"/>`);
 const ty=Y-30;s+=`<g class="vlcaspile">${r(cx-56,ty,112,30,'#1d1b33','rx="6" opacity=".92"')}<text id="vlCasTot" x="${cx}" y="${ty+15}" text-anchor="middle" font-size="14" font-weight="900" fill="#ffc92e">${CASTOT==null?'…':fmtS(CASTOT)}</text>${tx(cx,ty+26,'Penger mistet på casino',3.6,'#fff')}</g>`;
 return s}
async function casInfo(){const t=await casLoad(true),A=CASAGG||{lost:0,won:0,r:0,td:0,g:{},big:{n:0}},L=casLoad.top||[],me=casMine(),my=uid(),net=A.lost-A.won,mnet=(+me.won||0)-(+me.lost||0);
 const kpi=(v,l,c)=>`<div class="vlk${c?' '+c:''}"><b>${v}</b><span>${l}</span></div>`;
 const gmax=Math.max(1,...Object.values(A.g).map(x=>x.l||0));
 const games=Object.keys(CGN).filter(k=>A.g[k]&&(A.g[k].r||A.g[k].l)).map(k=>{const x=A.g[k];return`<div class="vlgrow"><span>${CGN[k]}</span><div class="vlgbar"><i style="width:${Math.round(100*x.l/gmax)}%"></i></div><small>tapt <b>${fmtS(x.l)}</b> · vunnet ${fmtS(x.w)} · ${fmtN(x.r)} runder</small></div>`}).join('');
 const mg=Object.keys(CGN).filter(k=>me.g[k]&&me.g[k].r).map(k=>{const x=me.g[k],n=(x.w||0)-(x.l||0);return`<li>${CGN[k]}: ${n>=0?'+':''}${fmtS(n)} <small class="muted">(${fmtN(x.r)} runder)</small></li>`}).join('');
 const myRank=L.findIndex(x=>x[2]===my);
 ov('💰 Penger mistet på casino',`<div class="vlcs"><p class="vlcs-big">${fmtN(t)} <small>mynter</small></p><p class="muted vlcs-sub">tapt på kasinoet i 2. etasje${CASCFG.adj?' (justert av admin)':''}</p>
 <div class="vlks">${kpi(fmtS(A.td),'tapt i dag')}${kpi(fmtS(A.won),'vunnet tilbake','ok')}${kpi(fmtS(net),'netto til huset',net>0?'bad':'ok')}${kpi(fmtN(A.r),'runder spilt')}</div>
 ${games?`<h4>Per spill</h4>${games}`:''}
 ${L.length?`<h4>Størst tap</h4><ol class="vlcstop">${L.map(([n,v,id],i)=>`<li class="${id===my?'me':''}">${i<3?['🥇','🥈','🥉'][i]+' ':''}${esc(n)}<b>${fmtS(v)}</b></li>`).join('')}</ol>${A.big.n?`<p class="muted">Største tap på én runde: <b>${fmtS(A.big.n)}</b> (${esc(A.big.nm)})</p>`:''}`:'<p class="muted">Ingen har tapt noe ennå. Huset venter.</p>'}
 <h4>Ditt casino</h4>${(+me.r||0)||(+me.lost||0)?`<div class="vlks">${kpi(fmtS(me.lost||0),'tapt','bad')}${kpi(fmtS(me.won||0),'vunnet','ok')}${kpi((mnet>=0?'+':'')+fmtS(mnet),'netto',mnet>=0?'ok':'bad')}${kpi(fmtN(me.r||0),'runder')}</div>${mg?`<ul class="vlcsmy">${mg}</ul>`:''}${me.big?`<p class="muted">Ditt største tap på én runde: ${fmtS(me.big)}.${myRank>=0?` Du er nr. ${myRank+1} på tapslisten.`:''}</p>`:''}`:'<p class="muted">Du har ikke spilt på kasinoet ennå.</p>'}
 <p class="muted vlcs-tip">Husk: huset vinner alltid til slutt. 🎲</p></div>${isAdm(my)?casAdm():''}`,o=>{
  const saveCfg=async(ch,msg)=>{const c={...CASCFG,...ch,by:uid(),at:Date.now()};try{await db().doc('config/caslost').set(c);toast(msg)}catch(e){toast('Kunne ikke lagre.');return}await casLoad(true);closeOv();casInfo()};
  o.on('cAdm',()=>saveCfg({adm:!CASCFG.adm},CASCFG.adm?'Admins telles ikke med lenger.':'Admins telles med.'));
  o.on('cSkip',b=>{const id=b.dataset.id,on=CASCFG.skip.includes(id);saveCfg({skip:on?CASCFG.skip.filter(x=>x!==id):[...CASCFG.skip,id]},on?'Telles med igjen.':'Telles ikke med.')});
  o.on('cAdj',()=>{const v=Math.floor(+(o.querySelector('#casAdj')||{}).value||0);if(!v){toast('Skriv et tall, f.eks. -5000 eller 2000.');return}saveCfg({adj:CASCFG.adj+v},`Justert med ${v>0?'+':''}${v.toLocaleString('nb-NO')}.`)});
  o.on('cSet',()=>{const v=Math.floor(+(o.querySelector('#casSet')||{}).value);if(!(v>=0)){toast('Skriv totalen du vil vise.');return}saveCfg({adj:v-(casLoad.raw||0)},`Totalen er satt til ${v.toLocaleString('nb-NO')}.`)});
  o.on('cReset',()=>saveCfg({adj:0},'Justeringen er fjernet.'));
  /* nullstill én: lagres i config (så spilleren nullstiller sin egen) og dokumentet tømmes med en gang */
  o.on('cRes1',async b=>{const id=b.dataset.id,nm=b.dataset.nm||'spilleren';if(!confirm(`Nullstille casinostatistikken til ${nm}?`))return;const now=Date.now();try{await db().doc('caslost/'+id).set({lost:0,won:0,r:0,big:0,g:{},day:{d:'',l:0},rAt:now,name:nm,at:now})}catch(e){}saveCfg({reset:{...(CASCFG.reset||{}),[id]:now}},`${nm} er nullstilt.`)});
  o.on('cResAll',()=>{if(!confirm('Nullstille casinostatistikken til ALLE? Totalen starter på 0.'))return;saveCfg({all:Date.now(),reset:{},adj:0},'Alle er nullstilt. Totalen starter på 0.')})})}
/* adminpanel for statistikken */
function casAdm(){const A=casLoad.all||[];return`<div class="vlcasadm"><h4>🛠️ Admin: juster statistikken</h4>
 <p class="muted">Utregnet fra spillerne: <b>${fmtN(casLoad.raw||0)}</b>. Justering: <b>${CASCFG.adj>0?'+':''}${(CASCFG.adj||0).toLocaleString('nb-NO')}</b>. Vises: <b>${fmtN(CASTOT)}</b>.</p>
 <div class="row"><button class="btn${CASCFG.adm?' em':' ghost'}" data-v="cAdm">${CASCFG.adm?'✓ Admins telles med':'Admins telles ikke med'}</button></div>
 <div class="row"><input type="number" id="casAdj" placeholder="+/- f.eks. -5000" style="width:10em"><button class="btn ghost" data-v="cAdj">Juster</button></div>
 <div class="row"><input type="number" id="casSet" min="0" placeholder="Ny total" style="width:10em"><button class="btn ghost" data-v="cSet">Sett totalen</button>${CASCFG.adj?'<button class="btn ghost" data-v="cReset">Fjern justering</button>':''}</div>
 ${A.length?`<p><b>Hver spiller</b> <small class="muted">trykk for å ta med eller ikke</small></p><div class="vlcasl">${A.map(x=>`<span class="vlcasp"><button class="btn ${x.off?'ghost':''}" data-v="cSkip" data-id="${esc(x.id)}"${x.ad&&!CASCFG.adm?' disabled title="Admin: styres av knappen over"':''}>${x.off?'⛔':'✓'} ${esc(x.nm)}${x.ad?' (admin)':''}: ${fmtN(x.n)}</button><button class="btn ghost" data-v="cRes1" data-id="${esc(x.id)}" data-nm="${esc(x.nm)}" title="Nullstill ${esc(x.nm)}">↺</button></span>`).join('')}</div>`:''}
 <div class="row"><button class="btn ghost" data-v="cResAll">↺ Nullstill alle</button></div></div>`}

/* ---- Poker (Casino Hold'em mot dealeren) ---- */
const CAT=['Høyeste kort','Ett par','To par','Tre like','Straight','Flush','Hus','Fire like','Straight flush'];
function ev5(cs){const rs=cs.map(c=>c.r).sort((a,b)=>b-a),fl=cs.every(c=>c.s===cs[0].s),cnt={};rs.forEach(x=>cnt[x]=(cnt[x]||0)+1);const g_=Object.entries(cnt).map(([k,n])=>[n,+k]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]);const u=[...new Set(rs)];let st=0;if(u.length===5){if(u[0]-u[4]===4)st=u[0];else if(u[0]===14&&u[1]===5)st=5}
 if(st&&fl)return[8,st];if(g_[0][0]===4)return[7,g_[0][1],g_[1][1]];if(g_[0][0]===3&&g_[1][0]===2)return[6,g_[0][1],g_[1][1]];if(fl)return[5,...rs];if(st)return[4,st];if(g_[0][0]===3)return[3,...g_.map(x=>x[1])];if(g_[0][0]===2&&g_[1][0]===2)return[2,...g_.map(x=>x[1])];if(g_[0][0]===2)return[1,...g_.map(x=>x[1])];return[0,...rs]}
const cmpH=(a,b)=>{for(let i=0;i<Math.max(a.length,b.length);i++){const d=(a[i]||0)-(b[i]||0);if(d)return d}return 0};
function best7(cs){let b=null;for(let a=0;a<7;a++)for(let c=a+1;c<7;c++){const h=ev5(cs.filter((_,i)=>i!==a&&i!==c));if(!b||cmpH(h,b)>0)b=h}return b}
const hname=h=>h[0]===8&&h[1]===14?'Royal flush':CAT[h[0]];
const antePay=h=>h[0]===8&&h[1]===14?100:h[0]===8?20:h[0]===7?10:h[0]===6?3:h[0]===5?2:1;
function poker(){let st={ante:0,ph:'bet'},busy=false;
 const o=ov('♠️ Pokerrommet med Dealer Dani',`<div class="vltable pk"><div class="vldealer">${npcBig(DEAL1,3)}<div class="vlspeech" id="pkSay">«Casino Hold'em. Du spiller mot meg. Legg inn ante.»</div></div><div class="vlrowc"><small>Dealer <span id="pkDv"></span></small><div class="vlhand" id="pkD"></div></div><div class="vlrowc"><small>Bordet</small><div class="vlhand" id="pkB"></div></div><div class="vlrowc"><small>Du <span id="pkPv"></span></small><div class="vlhand" id="pkP"></div></div>
 <div class="vlbet"><span>Ante: <b id="pkA">0</b></span><span class="muted">Du har <b id="pkC">${coins()}</b> mynter</span></div><div class="vlchips"></div><div class="row" id="pkAct"></div></div>
 <details class="muted"><summary>Slik spiller du</summary><p>Du legger inn ante og får to kort. Tre kort legges på bordet (floppen). Da kan du kaste deg (miste ante) eller syne med dobbel ante. Så kommer to kort til, og den beste femkortshånden av sju vinner.</p><p>Dealeren må ha minst et par 4-ere for å «kvalifisere». Gjør hun ikke det, vinner ante etter tabellen og synet får du tilbake. Ante betaler: royal flush 100×, straight flush 20×, fire like 10×, hus 3×, flush 2×, ellers 1×.</p></details>`,o=>{
 const say=t=>{const s=o.querySelector('#pkSay');if(s)s.textContent='«'+t+'»'};
 const ui=()=>{o.querySelector('#pkA').textContent=st.ante;o.querySelector('#pkC').textContent=coins();const show=st.ph==='done';o.querySelector('#pkD').innerHTML=st.d?hand(st.d,show?null:0):'';o.querySelector('#pkB').innerHTML=st.b?hand(st.b):'';o.querySelector('#pkP').innerHTML=st.p?hand(st.p):'';
  o.querySelector('#pkPv').textContent=st.p&&st.b?'('+hname(st.b.length===5?best7(st.p.concat(st.b)):ev5pad(st.p.concat(st.b)))+')':'';o.querySelector('#pkDv').textContent=show&&st.d?'('+hname(best7(st.d.concat(st.b)))+')':'';
  const a=o.querySelector('#pkAct');a.innerHTML=st.ph==='bet'?`<button class="btn em" data-v="deal"${st.ante<10||coins()<st.ante*3?' disabled':''}>Del ut</button>${st.ante&&coins()<st.ante*3?'<small class="muted">Du må ha 3 × ante (ante + syn).</small>':''}`:st.ph==='flop'?`<button class="btn em" data-v="call">Syn (${st.ante*2})</button><button class="btn ghost" data-v="fold">Kast deg</button>`:`<button class="btn em" data-v="new">Ny hånd</button>`;
  o.querySelector('.vlchips').style.display=st.ph==='bet'?'':'none'};
 const ev5pad=cs=>cs.length>=5?(cs.length===5?ev5(cs):best7(cs)):[0];
 chips(o);ui();
 o.on('chip',b=>{const v=+b.dataset.c;if(st.ph!=='bet')return;if(!v)st.ante=0;else if((st.ante+v)*3<=coins()&&st.ante+v<=250)st.ante+=v;else{toast('Du trenger 3 × ante i mynter, og maks ante er 250.');return}tone(1200,.04,'square',.05);ui()});
 o.on('deal',async()=>{if(busy||st.ante<10||coins()<st.ante*3)return;if(!casUse(o,poker))return;busy=true;let r;
  try{r=await casRPC('pk','deal',st.ante)}catch(e){busy=false;casBack();casBadge(o);casErr(e);return}busy=false;
  pay(-st.ante);st.p=r.p.map(kc);st.d=[{r:2,s:0},{r:2,s:0}];st.b=r.b.map(kc);st.ph='flop';say(rnd(['Floppen er lagt. Syner du?','Hmm. Interessant flop.','Din tur. Syn eller kast?']));tone(900,.05,'square',.04);ui()});
 o.on('fold',async()=>{if(busy||st.ph!=='flop')return;busy=true;let r;try{r=await casRPC('pk','fold',0)}catch(e){busy=false;casErr(e);return}busy=false;
  st.ph='done';st.d=r.d.map(kc);st.b=r.b.map(kc);casRes('pk',-st.ante);say('Du kastet deg. Anten går til huset.');ui()});
 o.on('call',async()=>{if(busy||st.ph!=='flop')return;if(coins()<st.ante*2){toast('Ikke nok mynter.');return}busy=true;let r;try{r=await casRPC('pk','call',0)}catch(e){busy=false;casErr(e);return}busy=false;
  pay(-st.ante*2);st.b=r.b.map(kc);st.d=r.d.map(kc);st.ph='done';const ph=best7(st.p.concat(st.b)),dh=best7(st.d.concat(st.b));const q=dh[0]>=2||(dh[0]===1&&dh[1]>=4);const back=+r.win||0;let msg='';
  if(!q)msg=`Jeg kvalifiserer ikke (${hname(dh)}). Du vinner ante ${antePay(ph)}× og får synet tilbake.`;
  else{const c=cmpH(ph,dh);msg=c>0?`${hname(ph)} slår ${hname(dh).toLowerCase()}. Du vinner!`:c===0?'Helt likt. Alle får innsatsen tilbake.':`${hname(dh)} slår ${hname(ph).toLowerCase()}. Huset vinner.`}
  if(back)pay(back);const net=back-st.ante*3;casRes('pk',net);say(msg+(net>0?` (+${net})`:''));if(net>0)sfx('catch');else if(net<0)sfx('no');ui()});
 o.on('new',()=>{const a=st.ante;st={ante:a*3<=coins()?a:0,ph:'bet'};say('Ny hånd. Legg inn ante.');chips(o);ui()})})}

/* ---- Spilleautomaten ---- */
function slots(){const SY=['🍒','🍋','🍔','💎','🏆','7️⃣'],WT=[30,25,20,12,8,5],PAY={'🍒':5,'🍋':8,'🍔':10,'💎':20,'🏆':40,'7️⃣':77};let bet=10,spin=false;
 const o=ov('🎰 Spilleautomaten',`<div class="vlslot"><div class="vlreels"><span>7️⃣</span><span>7️⃣</span><span>7️⃣</span></div><div class="vlbet"><span>Innsats: <b id="slB">10</b></span><span class="muted">Du har <b id="slC">${coins()}</b> mynter</span></div><div class="row">${[10,50,100].map(v=>`<button class="btn ghost" data-v="b" data-c="${v}">${v}</button>`).join('')}<button class="btn em" data-v="spin">🎰 Spinn!</button></div><p id="slR" class="vlres"></p><small class="muted">Tre like: 🍒 5× · 🍋 8× · 🍔 10× · 💎 20× · 🏆 40× · 7️⃣ 77×. To 🍒: 2×.</small></div>`,o=>{
 const upd=()=>{o.querySelector('#slB').textContent=bet;o.querySelector('#slC').textContent=coins()};
 o.on('b',b=>{bet=+b.dataset.c;upd()});
 o.on('spin',async()=>{if(spin)return;if(coins()<bet){toast('Ikke nok mynter.');return}if(!casUse(o,slots))return;spin=true;let r;try{r=await casRPC('sl','spin',bet)}catch(e){spin=false;casBack();casBadge(o);casErr(e);return}
  pay(-bet);upd();const res=r.res,els=[...o.querySelectorAll('.vlreels span')];o.querySelector('#slR').textContent='';
  els.forEach((el,i)=>{el.classList.add('spin');const iv=setInterval(()=>{el.textContent=rnd(SY);tone(500+Math.random()*400,.03,'square',.03)},70);setTimeout(()=>{clearInterval(iv);el.textContent=res[i];el.classList.remove('spin');tone(300,.08,'square',.06)},800+i*450)});
  setTimeout(()=>{spin=false;const w=+r.win||0,m=w/bet;casRes('sl',w-bet);if(w){pay(w);sfx(m>=20?'lvl':'catch')}o.querySelector('#slR').textContent=w?`Du vant ${w} mynter! ${m>=40?'JACKPOT! 🎉':''}`:rnd(['Ingenting denne gangen.','Nesten!','Automaten ler lavt.']);upd()},800+2*450+150)})})}

/* ---- Musikkrommet ---- */
function music(which){const TABS_=[['piano','🎹 Piano'],['drums','🥁 Trommer'],['guitar','🎸 Gitar'],['harp','🪕 Harpe'],['sax','🎷 Saksofon'],['dj','🎧 DJ'],['karaoke','🎤 Karaoke']];let beat=null;
 const o=ov('🎶 Musikkrommet',`<div class="row vltabs">${TABS_.map(([k,n])=>`<button class="btn ghost" data-v="tab" data-k="${k}">${n}</button>`).join('')}</div><div id="muB"></div>`,o=>{
 const body=o.querySelector('#muB');
 const pluck=(f,t)=>{tone(f,1.2,'triangle',.12,t);tone(f*2,.4,'sine',.03,t)};
 const sax=(f)=>{const a=ac();if(!a)return;const t=a.currentTime,os=a.createOscillator(),fi=a.createBiquadFilter(),g_=a.createGain();os.type='sawtooth';os.frequency.value=f;fi.type='lowpass';fi.frequency.value=1400;g_.gain.setValueAtTime(.0001,t);g_.gain.exponentialRampToValueAtTime(.12,t+.06);g_.gain.exponentialRampToValueAtTime(.0001,t+.7);os.connect(fi);fi.connect(g_);g_.connect(a.destination);os.start(t);os.stop(t+.75)};
 const DR_={kick:()=>tone(150,.35,'sine',.5,0,40),snare:()=>{noise(.18,.35,1200);tone(190,.1,'triangle',.15)},hat:()=>noise(.05,.2,7000),tom:()=>tone(220,.3,'sine',.35,0,90),crash:()=>noise(.9,.25,4000),bell:()=>{tone(800,.25,'square',.06);tone(540,.25,'square',.06)}};
 const CH={C:[48,52,55,60,64],G:[43,47,50,55,59,67],Am:[45,52,57,60,64],F:[41,48,53,57,60],D:[50,57,62,66],Em:[40,47,52,55,59,64]};
 const KEYS='asdfghjklø'.split(''),BK={w:1,e:3,t:6,y:8,u:10,o:13,p:15};
 const show=k=>{if(beat){clearInterval(beat);beat=null}o._key=null;o.querySelectorAll('[data-v="tab"]').forEach(b=>b.classList.toggle('em',b.dataset.k===k));
  if(k==='piano'){const wh=[0,2,4,5,7,9,11,12,14,16,17,19,21,23];body.innerHTML=`<div class="vlpiano">${wh.map((n,i)=>`<button class="pw" data-v="n" data-n="${60+n}">${KEYS[i]?KEYS[i].toUpperCase():''}</button>`).join('')}${[1,3,6,8,10,13,15,18,20,22].map(n=>{const i=wh.filter(w=>w<n).length;return`<button class="pb" style="left:calc(${i}*100%/14 - 3.2%)" data-v="n" data-n="${60+n}"></button>`}).join('')}</div><p class="muted">Trykk på tangentene, eller bruk tastaturet (A S D F G H J K L og W E T Y U for de svarte).</p><button class="btn ghost" data-v="song">▶ Spill «Lisa gikk til skolen»</button>`;
   o._key=e=>{const i=KEYS.indexOf(e.key.toLowerCase());if(i>=0&&!e.repeat){pnote(60+wh[i]);return true}if(BK[e.key.toLowerCase()]!=null&&!e.repeat){pnote(60+BK[e.key.toLowerCase()]);return true}}}
  else if(k==='drums')body.innerHTML=`<div class="vlpads">${[['kick','Basstromme','1'],['snare','Skarptromme','2'],['hat','Hi-hat','3'],['tom','Tam-tam','4'],['crash','Cymbal','5'],['bell','Kubjelle','6']].map(([d,n,key])=>`<button class="vlpad" data-v="d" data-d="${d}"><b>${n}</b><small>${key}</small></button>`).join('')}</div><button class="btn ghost" data-v="groove">▶ Start/stopp takt</button>`;
  else if(k==='guitar')body.innerHTML=`<div class="vlpads">${Object.keys(CH).map(c=>`<button class="vlpad g" data-v="ch" data-c="${c}"><b>${c}</b></button>`).join('')}</div><p class="muted">Trykk på en akkord for å klimpre. Prøv C, G, Am, F.</p>`;
  else if(k==='harp')body.innerHTML=`<div class="vlharp">${[60,62,64,65,67,69,71,72,74,76,77,79].map(n=>`<button data-v="hp" data-n="${n}"></button>`).join('')}</div><button class="btn ghost" data-v="gliss">✨ Glissando</button>`;
  else if(k==='sax')body.innerHTML=`<div class="vlpads">${[['Do',60],['Re',62],['Mi',63],['Fa',65],['So',67],['La',70],['Ti',72]].map(([n,f])=>`<button class="vlpad s" data-v="sx" data-n="${f}"><b>${n}</b></button>`).join('')}</div><p class="muted">Bluesskala. Spill noe smooth.</p>`;
  else if(k==='dj')body.innerHTML=`<div class="vlpads"><button class="vlpad" data-v="dj" data-d="beat"><b>▶ Beat</b></button><button class="vlpad" data-v="dj" data-d="horn"><b>📯 Lufthorn</b></button><button class="vlpad" data-v="dj" data-d="scratch"><b>💿 Scratch</b></button><button class="vlpad" data-v="dj" data-d="drop"><b>💥 Drop</b></button></div>`;
  else if(k==='karaoke')body.innerHTML=`<div class="vlkar"><p class="vlly">🎤 «Villa-sangen»</p><p id="kaL">Trykk på «Syng» for å starte.</p></div><button class="btn em" data-v="sing">▶ Syng</button>`;
  if(k==='drums')o._key=e=>{const m={1:'kick',2:'snare',3:'hat',4:'tom',5:'crash',6:'bell'}[e.key];if(m&&!e.repeat){DR_[m]();return true}}};
 const pnote=n=>{tone(nf(n),.9,'triangle',.18);tone(nf(n)*2,.3,'sine',.03);const b=o.querySelector(`[data-n="${n}"]`);if(b){b.classList.add('on');setTimeout(()=>b.classList.remove('on'),150)}};
 o.on('tab',b=>show(b.dataset.k));o.on('n',b=>pnote(+b.dataset.n));
 o.on('song',()=>{[67,64,64,65,62,62,60,62,64,65,67,67,67].forEach((n,i)=>setTimeout(()=>pnote(n),i*330))});
 o.on('d',b=>DR_[b.dataset.d]());o.on('groove',()=>{if(beat){clearInterval(beat);beat=null;return}let i=0;beat=setInterval(()=>{if(i%4===0)DR_.kick();if(i%4===2)DR_.snare();DR_.hat();i++},220)});
 o.on('ch',b=>CH[b.dataset.c].forEach((n,i)=>pluck(nf(n),i*.03)));
 o.on('hp',b=>pluck(nf(+b.dataset.n)));o.on('gliss',()=>[60,62,64,65,67,69,71,72,74,76,77,79,81,84].forEach((n,i)=>pluck(nf(n),i*.06)));
 o.on('sx',b=>sax(nf(+b.dataset.n)));
 o.on('dj',b=>{const d=b.dataset.d;if(d==='beat'){if(beat){clearInterval(beat);beat=null;return}let i=0;beat=setInterval(()=>{if(i%2===0)DR_.kick();if(i%4===2)noise(.15,.3,1500);DR_.hat();if(i%8===0)tone(55,.4,'sawtooth',.1);i++},200)}if(d==='horn'){[0,.15,.3].forEach(t=>{tone(440,.35,'sawtooth',.1,t,460);tone(554,.35,'sawtooth',.08,t,580)})}if(d==='scratch')tone(300,.25,'sawtooth',.1,0,900),tone(900,.2,'sawtooth',.1,.25,300);if(d==='drop'){tone(800,1,'sawtooth',.12,0,60);noise(.8,.3,200,.9,'lowpass');DR_.crash()}});
 o.on('sing',()=>{const L=['🎵 Vi bor i en villa med fem etasjer 🎵','🎵 Med basseng og robot som aldri blir lei 🎵','🎵 Butleren vitser, og jeten er fake 🎵','🎵 Men TikTok-en går viralt, hei hei hei! 🎵','👏 Naboene klager. Det var vel verdt det.'];const mel=[67,67,69,67,72,71,67,67,69,67,74,72];mel.forEach((n,i)=>tone(nf(n),.3,'square',.05,i*.32));L.forEach((l,i)=>setTimeout(()=>{const e=o.querySelector('#kaL');if(e)e.textContent=l},i*1100))});
 o._stop=()=>{if(beat)clearInterval(beat)};show(which||'piano')})}
})();
