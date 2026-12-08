/* Prosjektmon-app: konto med e-post og passord.
   «Lag konto» gjør dagens spiller permanent (fremgangen blir med).
   «Logg inn» henter en eksisterende spiller på en ny telefon/PC.
   «Hent fra Claude» tar inn flyttekoden, og går rett videre til «Lag konto».
   Etter at kontoen er laget, får man en innloggingslenke på e-post som virker på alle enheter. */
(function(){
  'use strict';
  var css = '\
.pmacc{position:fixed;right:14px;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:900;display:flex;align-items:center;gap:6px;padding:10px 14px;border-radius:999px;border:2px solid #1d1b33;background:#fff;color:#1d1b33;font:800 14px Inter,system-ui,sans-serif;box-shadow:0 4px 0 #1d1b33;cursor:pointer}\
.pmacc:active{transform:translateY(2px);box-shadow:0 2px 0 #1d1b33}\
.pmacc.ok{padding:10px 12px}\
@media(max-width:760px){.pmacc{bottom:calc(76px + env(safe-area-inset-bottom,0px));left:8px;right:auto;width:42px;height:42px;padding:0;justify-content:center;font-size:18px}.pmacc .pmacct{display:none}}\
body.pmtyping .pmacc{display:none}\
.pmaccdlg{position:fixed;inset:0;z-index:2000;background:rgba(15,18,40,.55);display:flex;align-items:center;justify-content:center;padding:16px;color-scheme:light}\
.pmaccbox{background:#fffdf4;color:#1d1b33;border:3px solid #1d1b33;border-radius:14px;box-shadow:0 6px 0 #1d1b33;max-width:400px;width:100%;max-height:calc(100vh - 32px);overflow:auto;padding:20px;font:15px/1.45 Inter,system-ui,sans-serif}\
.pmaccbox h3{font:14px/1.5 "Press Start 2P",monospace;margin:0 0 12px}\
.pmaccbox p{margin:0 0 12px}\
.pmaccbox label{display:block;font-weight:700;font-size:13px;margin:10px 0 4px}\
.pmaccbox input,.pmaccbox textarea{width:100%;box-sizing:border-box;padding:10px 12px;border:2px solid #1d1b33;border-radius:8px;font:16px Inter,system-ui,sans-serif;background:#fff!important;color:#1d1b33!important;caret-color:#1d1b33;text-indent:0!important;-webkit-text-fill-color:#1d1b33!important;opacity:1!important}\
.pmaccbox input:-webkit-autofill,.pmaccbox input:-webkit-autofill:focus{-webkit-box-shadow:0 0 0 40px #fff inset!important;-webkit-text-fill-color:#1d1b33!important}\
.pmaccbox input::placeholder,.pmaccbox textarea::placeholder{color:#8a8698;-webkit-text-fill-color:#8a8698;opacity:1}\
.pmaccbox input:focus,.pmaccbox textarea:focus{outline:3px solid #e8775a;outline-offset:1px}\
.pmaccbox textarea{height:90px;font:12px ui-monospace,monospace;padding:8px}\
.pmacctabs{display:flex;gap:6px;margin-bottom:12px}\
.pmacctabs button{flex:1;padding:8px 4px;border:2px solid #1d1b33;border-radius:8px;background:#fff;font:700 13px Inter,system-ui,sans-serif;cursor:pointer;color:#1d1b33}\
.pmacctabs button.on{background:#ffe14a}\
.pmaccrow{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap}\
.pmaccrow button{flex:1;padding:11px;border:2px solid #1d1b33;border-radius:10px;font:800 14px Inter,system-ui,sans-serif;cursor:pointer;background:#fff;color:#1d1b33}\
.pmaccrow button:disabled{opacity:.6;cursor:default}\
.pmaccrow .go{background:#ffe14a;box-shadow:0 3px 0 #1d1b33}\
.pmaccmsg{min-height:20px;margin-top:10px;font-size:14px;font-weight:600}\
.pmaccmsg.err{color:#c8382b}.pmaccmsg.okm{color:#1f7a3a}\
.pmaccnote{font-size:13px;color:#555;margin-top:8px}\
.pmacclink{display:flex;gap:6px;margin:6px 0 4px}\
.pmacclink input{flex:1;min-width:0;font:13px ui-monospace,monospace;padding:8px}\
.pmacclink button{padding:8px 12px;border:2px solid #1d1b33;border-radius:8px;background:#ffe14a;font:800 13px Inter,system-ui,sans-serif;cursor:pointer;color:#1d1b33}\
.pmaccsub{font-weight:800;margin:16px 0 4px;padding-top:12px;border-top:2px dashed #d8d2bd}\
.pmaccsteps{margin:4px 0 8px;padding-left:20px}.pmaccsteps li{margin:3px 0}\
.pmacctxt2{display:block;margin-top:8px;background:none;border:0;padding:0;color:#2f4fd0;font:600 14px Inter,system-ui,sans-serif;text-decoration:underline;cursor:pointer;text-align:left}\
.pmaccchk{display:flex!important;gap:8px;align-items:flex-start;font-weight:600!important;font-size:14px!important}\
.pmaccbox .pmaccchk.hide{display:none!important}\
.pmaccchk input{width:20px;height:20px;flex:none;margin:1px 0 0;accent-color:#1d1b33}\
.pmaccok{background:#e8f7ea;border:2px solid #1f7a3a;border-radius:10px;padding:10px 12px;margin:0 0 12px}\
.pmlinkmsg{position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:2100;max-width:calc(100vw - 24px);padding:10px 16px;border:2px solid #1d1b33;border-radius:12px;background:#e8f7ea;color:#1d1b33;font:700 14px Inter,system-ui,sans-serif;box-shadow:0 4px 0 #1d1b33}\
.pmlinkmsg.err{background:#ffe1dc}\
.pmaccdlg.gate{background:#1b1f45;z-index:2050}\
.pmgatelogo{text-align:center;font-size:40px;line-height:1;margin-bottom:4px}\
body.pmgated .pmacc{display:none}\
.pmtestbar{position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:2060;display:flex;align-items:center;gap:10px;padding:6px 8px 6px 14px;border:2px solid #1d1b33;border-top:0;border-radius:0 0 12px 12px;background:#b8f0c8;color:#1d1b33;font:700 13px Inter,system-ui,sans-serif;box-shadow:0 3px 0 #1d1b33;max-width:calc(100vw - 16px)}\
.pmtestbar button{padding:5px 10px;border:2px solid #1d1b33;border-radius:8px;background:#fff;font:800 12px Inter,system-ui,sans-serif;cursor:pointer;color:#1d1b33;white-space:nowrap}\
body.pmtest .pmacc{display:none}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function sb(){ return window.PM_BACKEND && window.PM_BACKEND.client(); }
  async function me(){ await window.PM_BACKEND.init(); var r = await sb().auth.getUser(); return r.data && r.data.user; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function appUrl(){ return location.origin + location.pathname; }
  /* ---------- testbruker for admin: egen spiller på denne enheten, bytt fram og tilbake ---------- */
  function ls(k, v){ try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
  function isTest(u){ return !!(u && ls('pm-admin-sess') && ls('pm-test-uid') === u.id); }
  function sessOf(s){ return JSON.stringify({ access_token: s.access_token, refresh_token: s.refresh_token }); }
  async function toTest(){
    await window.PM_BACKEND.init(); var c = sb();
    var s = (await c.auth.getSession()).data.session; if (!s) throw new Error('Ikke logget inn.');
    ls('pm-admin-sess', sessOf(s));
    var ok = false, t = null; try { t = JSON.parse(ls('pm-test-sess') || 'null'); } catch (e) {}
    if (t) { var r = await c.auth.setSession(t); ok = !r.error && r.data && r.data.user; if (ok) ls('pm-test-uid', r.data.user.id); }
    if (!ok) { var r2 = await c.auth.signInAnonymously(); if (r2.error) { await c.auth.setSession(JSON.parse(ls('pm-admin-sess'))); ls('pm-admin-sess', null); throw r2.error; } ls('pm-test-uid', r2.data.user.id); }
    location.reload();
  }
  async function toAdmin(){
    await window.PM_BACKEND.init(); var c = sb();
    var s = (await c.auth.getSession()).data.session; if (s) ls('pm-test-sess', sessOf(s));
    var a = null; try { a = JSON.parse(ls('pm-admin-sess') || 'null'); } catch (e) {}
    ls('pm-admin-sess', null);
    if (a) { var r = await c.auth.setSession(a); if (!r.error) { location.reload(); return; } }
    /* fikk ikke hentet admin-økten: logg inn som admin på vanlig måte */
    await c.auth.signInAnonymously(); location.reload();
  }
  function testBar(){
    if (document.getElementById('pmTestBar')) return;
    var b = document.createElement('div'); b.className = 'pmtestbar'; b.id = 'pmTestBar'; b.setAttribute('role', 'status');
    b.innerHTML = '<span>🧪 Testbruker</span><button type="button">Til admin</button>';
    b.querySelector('button').onclick = async function(){ this.disabled = true; this.textContent = 'Bytter …'; try { await toAdmin(); } catch (e) { this.disabled = false; this.textContent = 'Til admin'; alert('Klarte ikke å bytte tilbake: ' + ((e && e.message) || e)); } };
    document.body.appendChild(b); document.body.classList.add('pmtest');
  }
  function okEmail(e){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
  function nice(e){
    var m = String(e && (e.message || e.msg) || e || '');
    if (/already.*(registered|exists)|email_exists|user_already_exists/i.test(m)) return 'Den e-posten har allerede en konto. Velg «Logg inn» i stedet.';
    if (/invalid login|invalid_credentials/i.test(m)) return 'Feil e-post eller passord. Har du glemt passordet? Trykk på lenken under.';
    if (/same.*password|different from the old/i.test(m)) return 'Det nye passordet må være annerledes enn det gamle.';
    if (/password.*(6|short|weak)/i.test(m)) return 'Passordet må ha minst 6 tegn.';
    if (/valid email|invalid.*email|email_address_invalid/i.test(m)) return 'Sjekk at e-posten er skrevet riktig.';
    if (/rate limit|too many|security purposes/i.test(m)) return 'Det er sendt for mange e-poster akkurat nå. Vent litt og prøv igjen.';
    if (/signups not allowed|user not found|otp_disabled/i.test(m)) return 'Fant ingen konto med den e-posten.';
    if (/not confirmed|confirm/i.test(m)) return 'Kontoen må bekreftes på e-post før den kan brukes. Sjekk innboksen.';
    if (/sending.*(magic|email)|smtp/i.test(m)) return 'Klarte ikke å sende e-post akkurat nå. Prøv igjen om litt.';
    return m ? 'Noe gikk galt: ' + m : 'Noe gikk galt. Prøv igjen.';
  }
  function say(el, cls, text){ el.className = 'pmaccmsg' + (cls ? ' ' + cls : ''); el.textContent = text; }

  /* innloggingslenke på e-post: virker på alle enheter */
  async function sendLink(email){
    var r = await sb().auth.signInWithOtp({ email: email, options: { shouldCreateUser: false, emailRedirectTo: appUrl() } });
    if (r.error) throw r.error;
  }

  function hsh(s){ var x = 2166136261; for (var i = 0; i < s.length; i++){ x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x.toString(36); }
  async function importCode(raw){
    var c = String(raw || '').replace(/\s+/g, '');
    var m = c.match(/^PM1\.([0-9a-z]+)\.([A-Za-z0-9+\/=]+)$/);
    if (!m) throw new Error('Det ser ikke ut som en flyttekode. Kopier hele koden på nytt.');
    var bin = atob(m[2]), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    var body = new TextDecoder().decode(u);
    if (hsh('pm510|' + body) !== m[1]) throw new Error('Koden er ødelagt eller endret. Lag en ny i Claude-versjonen.');
    var o = JSON.parse(body); if (!o || o.v !== 1 || !o.docs || !o.docs.state) throw new Error('Koden mangler spillerdata.');
    var db = await window.claude.use('db'), uid = await (await window.claude.use('user')).id();
    var old = await db.collection('data/users/' + uid).get();
    for (var j = 0; j < old.docs.length; j++) { if (!o.docs[old.docs[j].id]) await old.docs[j].ref.delete(); }
    var ids = Object.keys(o.docs);
    for (var k = 0; k < ids.length; k++) await db.collection('data/users/' + uid).doc(ids[k]).set(o.docs[ids[k]]);
    window.PM_LOCK = true;
    return ids.length;
  }


  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'pmacc'; btn.id = 'pmAcc';
  btn.innerHTML = '🔐<span class="pmacct"> Lag konto</span>'; btn.title = 'Lag konto så du ikke mister fremgangen';
  btn.addEventListener('click', function(){ open(); });
  /* skjul knappen mens man skriver, så den ikke dekker feltet */
  document.addEventListener('focusin', function(e){ var t = e.target; if (t && t.matches && t.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]),textarea,select') && !t.closest('#pmAccDlg')) document.body.classList.add('pmtyping'); });
  document.addEventListener('focusout', function(){ setTimeout(function(){ var a = document.activeElement; if (!a || !a.matches || !a.matches('input,textarea,select')) document.body.classList.remove('pmtyping'); }, 50); });

  async function refresh(){
    try {
      var u = await me();
      if (u && !u.is_anonymous && u.email) { devRemember(u); btn.classList.add('ok'); btn.textContent = '👤'; btn.title = 'Konto: ' + u.email; btn.setAttribute('aria-label', 'Konto: ' + u.email); }
      else { btn.classList.remove('ok'); btn.innerHTML = '🔐<span class="pmacct"> Lag konto</span>'; btn.title = 'Lag konto så du ikke mister fremgangen'; btn.removeAttribute('aria-label'); }
    } catch (e) {}
  }

  function close(){ var d = document.getElementById('pmAccDlg'); if (d && !GATED) d.remove(); }
  function isAdmin(u){ try { return !!(u && window.PM && window.PM._ && window.PM._.admUid(u.id)) || !!document.querySelector('#tabs [data-tab="admin"],.navx [data-tab="admin"]'); } catch (e) { return false; } }
  function myLink(email){ return appUrl() + '?logginn=' + encodeURIComponent(email); }
  async function copy(text, inp){
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) { try { inp.focus(); inp.select(); return document.execCommand('copy'); } catch (e2) { return false; } }
  }
  var GATED = false;
  function dialog(html){
    var old = document.getElementById('pmAccDlg'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'pmaccdlg' + (GATED ? ' gate' : ''); d.id = 'pmAccDlg'; if (GATED) d.dataset.stay = '1';
    d.innerHTML = '<div class="pmaccbox" role="dialog" aria-modal="true">' + html + '</div>';
    d.addEventListener('click', function(ev){ if (ev.target === d && !d.dataset.stay) close(); });
    document.body.appendChild(d);
    return d;
  }

  /* felles steg-for-steg: slik bruker du spilleren på en annen enhet */
  function otherDevice(email){
    return '<p class="pmaccsub">Bruk spilleren på mobilen eller en annen PC</p>\
<ol class="pmaccsteps"><li>Åpne appen på den andre enheten. På iPhone: åpne den fra hjemskjermen.</li><li>Trykk <b>🔐 Lag konto</b> nederst på skjermen og velg <b>Logg inn</b>.</li><li>Skriv <b>' + esc(email) + '</b> og passordet ditt.</li></ol>\
<p style="margin:0 0 4px">Eller send deg selv denne lenken. E-posten er fylt inn, så du skriver bare passordet:</p>\
<div class="pmacclink"><input type="text" readonly aria-label="Lenke til brukeren din" value="' + esc(myLink(email)) + '"><button type="button" data-a="cp">Kopier</button></div>';
  }
  function wireCopy(d, msg){
    var li = d.querySelector('.pmacclink input'), b = d.querySelector('[data-a=cp]');
    if (!li || !b) return;
    li.onclick = function(){ li.select(); };
    b.onclick = async function(){ var ok = await copy(li.value, li); say(msg, ok ? 'okm' : 'err', ok ? 'Lenken er kopiert! Send den til deg selv og åpne den på den andre enheten.' : 'Klarte ikke å kopiere. Merk lenken og kopier den selv.'); };
  }

  /* ---------- innlogget: Din konto ---------- */
  function accountView(u, fresh, pre){
    var d = dialog('<h3>Din konto</h3>' + (fresh ? '<div class="pmaccok">✅ ' + esc(fresh) + '</div>' : '') + '<p>Du er logget inn som <b>' + esc(u.email) + '</b>. Fremgangen din er lagret på kontoen, og blir værende selv om du lukker appen.</p>' +
      otherDevice(u.email) +
      '<p class="pmaccsub">Glemt passordet?</p><p style="margin:0">Få en innloggingslenke på e-post. Trykk på den, så er du logget inn. Etterpå kan du lage nytt passord her.</p>\
<div class="pmaccrow" style="margin-top:8px"><button type="button" data-a="ml">📧 Send innloggingslenke til ' + esc(u.email) + '</button></div>\
<p class="pmaccsub">Bytt passord</p><label for="pmAccNP">Nytt passord</label><input id="pmAccNP" type="password" autocomplete="new-password" placeholder="Minst 6 tegn">\
<div class="pmaccrow" style="margin-top:8px"><button type="button" data-a="np">Lagre nytt passord</button></div>\
' + (isAdmin(u) ? '<p class="pmaccsub">🧪 Testbruker (bare for admin)</p><p style="margin:0">Spill som en vanlig spiller for å sjekke at alt virker. Testbrukeren er en egen spiller på denne enheten. Du kommer tilbake til admin med ett trykk.</p><div class="pmaccrow" style="margin-top:8px"><button type="button" data-a="test">🧪 Bytt til testbrukeren</button></div>' : '') + '\
<div class="pmaccmsg" aria-live="polite"></div>\
<div class="pmaccrow"><button type="button" data-a="out">Logg ut</button><button type="button" class="go" data-a="x">Lukk</button></div>');
    var msg = d.querySelector('.pmaccmsg');
    d.querySelector('[data-a=x]').onclick = close;
    wireCopy(d, msg);
    var tb = d.querySelector('[data-a=test]');
    if (tb) { tb.onclick = async function(){ tb.disabled = true; say(msg, '', 'Bytter til testbrukeren …'); try { await toTest(); } catch (e) { say(msg, 'err', nice(e)); tb.disabled = false; } }; if (pre && pre.test) setTimeout(function(){ tb.scrollIntoView({ block: 'center' }); tb.focus(); }, 50); }
    d.querySelector('[data-a=ml]').onclick = async function(){
      var b = this; b.disabled = true; say(msg, '', 'Sender …');
      try { await sendLink(u.email); say(msg, 'okm', 'Sendt til ' + u.email + '. Åpne e-posten på enheten du vil bruke, og trykk på lenken.'); }
      catch (e) { say(msg, 'err', nice(e)); b.disabled = false; }
    };
    var np = d.querySelector('#pmAccNP');
    np.addEventListener('keydown', function(ev){ if (ev.key === 'Enter') d.querySelector('[data-a=np]').click(); });
    d.querySelector('[data-a=np]').onclick = async function(){
      var b = this, p = np.value;
      if (p.length < 6) { say(msg, 'err', 'Passordet må ha minst 6 tegn.'); return; }
      b.disabled = true; say(msg, '', 'Lagrer …');
      try { var r = await sb().auth.updateUser({ password: p }); if (r.error) throw r.error; np.value = ''; say(msg, 'okm', 'Nytt passord er lagret. Bruk det neste gang du logger inn.'); }
      catch (e) { say(msg, 'err', nice(e)); }
      b.disabled = false;
    };
    d.querySelector('[data-a=out]').onclick = async function(){
      if (!confirm('Logge ut? Spilleren ligger trygt på kontoen, og du kan logge inn igjen når du vil.')) return;
      await sb().auth.signOut(); location.reload();
    };
  }

  /* ---------- lag konto (brukes både fra fanen og etter flyttekode) ---------- */
  async function createAccount(email, pass, mail, msg){
    await window.PM_BACKEND.init();
    if ((await devLock(await me())).length) throw new Error('Denne enheten har allerede en bruker. Alle kan bare ha én bruker, så logg inn med den.');
    var r = await sb().auth.updateUser({ email: email, password: pass });
    /* innloggingen på enheten hørte til en slettet bruker: start en ny innlogging og prøv én gang til */
    var fresh = false;
    if (r.error && /session missing|does not exist|user_not_found|invalid claim/i.test(r.error.message || '')) {
      try { await sb().auth.signOut({ scope: 'local' }); } catch (e) {}
      var an = await sb().auth.signInAnonymously(); if (an.error) throw an.error;
      r = await sb().auth.updateUser({ email: email, password: pass }); fresh = true;
    }
    if (r.error) throw r.error;
    if (fresh) { setTimeout(function(){ location.reload(); }, 2500); }
    var u2 = await me();
    if (!(u2 && u2.email === email && !u2.is_anonymous)) {
      say(msg, 'okm', 'Nesten ferdig! Vi har sendt en e-post til ' + email + '. Trykk på lenken i den for å bekrefte kontoen.');
      return null;
    }
    devRemember(u2);
    var sent = false;
    if (mail) { try { await sendLink(email); sent = true; } catch (e) {} }
    refresh();
    return { user: u2, sent: sent };
  }
  function doneText(email, res){
    return 'Kontoen er laget! Fremgangen din er lagret på ' + email + '.' + (res && res.sent ? ' Vi har sendt deg en e-post med innloggingslenke, så du finner veien tilbake fra alle enheter.' : '');
  }

  /* ---------- ikke innlogget: Lag konto / Logg inn / Hent fra Claude ---------- */
  /* ---------- én bruker per person: enheten (mobil eller PC) husker brukeren sin ----------
     Lagres både i localStorage og i en informasjonskapsel, så det overlever at den ene tømmes.
     Har enheten hatt en bruker (som ikke er admin), kan man ikke lage en ny der, bare logge inn. */
  function ck(k, v){ try { if (v === undefined) { var m = document.cookie.match(new RegExp('(?:^|; )' + k + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : null; }
    document.cookie = k + '=' + encodeURIComponent(v) + ';max-age=315360000;path=/;SameSite=Lax'; } catch (e) { return null; } }
  function devId(){ var id = ls('pm-dev') || ck('pmdev'); if (!id || !/^[a-z0-9]{12,40}$/.test(id)) { id = ''; for (var i = 0; i < 24; i++) id += 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random() * 36)]; } ls('pm-dev', id); ck('pmdev', id); return id; }
  function devAccts(){ var a = []; try { a = JSON.parse(ls('pm-dev-acct') || 'null') || []; } catch (e) {} try { var c = JSON.parse(atob(ck('pmacc') || '') || 'null'); if (Array.isArray(c)) c.forEach(function(x){ if (x && x.u && !a.some(function(y){ return y.u === x.u; })) a.push(x); }); } catch (e) {}
    return Array.isArray(a) ? a.filter(function(x){ return x && typeof x.u === 'string' && typeof x.e === 'string'; }).slice(0, 5) : []; }
  function devSave(a){ a = a.slice(0, 5); ls('pm-dev-acct', JSON.stringify(a)); try { ck('pmacc', btoa(JSON.stringify(a))); } catch (e) {} }
  async function devRemember(u){
    if (!u || u.is_anonymous || !u.email || isTest(u)) return;
    var a = devAccts(), id = devId();
    if (!a.some(function(x){ return x.u === u.id; })) { a.push({ u: u.id, e: u.email, t: Date.now() }); devSave(a); } else devSave(a);
    /* enheten føres også opp på brukeren, så admin kan se om noen har flere brukere */
    try { var db = await window.claude.use('db'), r = db.doc('dev/' + u.id), o = await r.get(), ids = (o.exists && Array.isArray((o.data() || {}).ids)) ? o.data().ids.filter(function(x){ return typeof x === 'string'; }) : [];
      if (ids.indexOf(id) < 0) { ids.push(id); await r.set({ ids: ids.slice(-5), at: Date.now() }); } } catch (e) {}
  }
  /* brukerne denne enheten har hatt, utenom admin og den som er innlogget nå */
  async function devLock(u){
    var a = devAccts().filter(function(x){ return !u || x.u !== u.id; }); if (!a.length) return [];
    var adm = [];
    try { var db = await window.claude.use('db'), c = await db.doc('config/admins').get(); if (c.exists) { var d = c.data() || {}; adm = (Array.isArray(d.uids) ? d.uids : []).concat(d.owner ? [d.owner] : []); } } catch (e) {}
    return a.filter(function(x){ return adm.indexOf(x.u) < 0; });
  }
  function maskMail(e){ var p = String(e).split('@'); return (p[0].length <= 2 ? p[0][0] + '*' : p[0].slice(0, 2) + '***') + '@' + (p[1] || ''); }
  function guestView(pre){
    var mode = 'new', gate = GATED, had = !!(pre && pre.had);
    var d = dialog((gate ? '<div class="pmgatelogo" aria-hidden="true">🎮</div><h3 style="text-align:center">Logg inn for å spille Prosjektmon</h3>' : '<h3>Konto</h3>') + '\
<div class="pmacctabs"><button type="button" data-m="in">Logg inn</button><button type="button" data-m="new" class="on">' + (gate && !had ? 'Ny bruker' : 'Lag konto') + '</button><button type="button" data-m="mv">' + (gate ? 'Overfør' : 'Hent fra Claude') + '</button></div>\
<p class="pmacctxt"></p>\
<div class="pmaccmv" style="display:none"><textarea id="pmAccC" placeholder="Lim inn flyttekoden her"></textarea></div>\
<div class="pmaccf"><label for="pmAccE">E-post</label><input id="pmAccE" type="email" autocomplete="username" inputmode="email" autocapitalize="off" spellcheck="false" placeholder="navn@eksempel.no">\
<label for="pmAccP">Passord</label><input id="pmAccP" type="password" autocomplete="new-password" placeholder="Minst 6 tegn">\
<label class="pmaccchk pmaccmail"><input type="checkbox" id="pmAccM" checked><span>Send meg en e-post med innloggingslenke, så jeg lett kommer inn på andre enheter</span></label>\
<button type="button" class="pmacctxt2 pmaccforgot" data-a="fg">Glemt passordet? Få en innloggingslenke på e-post</button></div>\
<div class="pmaccrow">' + (gate ? '' : '<button type="button" data-a="x">Avbryt</button>') + '<button type="button" class="go" data-a="go">Lag konto</button></div>\
<div class="pmaccmsg" aria-live="polite"></div><div class="pmaccnote"></div>');
    var txt = d.querySelector('.pmacctxt'), go = d.querySelector('[data-a=go]'), msg = d.querySelector('.pmaccmsg'), note = d.querySelector('.pmaccnote'),
        em = d.querySelector('#pmAccE'), pw = d.querySelector('#pmAccP'), mail = d.querySelector('#pmAccM');
    function setMode(m){
      mode = m;
      d.querySelectorAll('[data-m]').forEach(function(b){ b.classList.toggle('on', b.dataset.m === m); });
      if (m === 'new') { txt.textContent = gate && !had ? 'Lag en bruker med e-post og passord. Etterpå velger du navn og startmonster.' : 'Lagre spilleren din på en konto. Alt du har gjort til nå blir med, og du kan logge inn på andre enheter.'; go.textContent = 'Lag konto'; pw.autocomplete = 'new-password'; note.textContent = 'E-posten er brukernavnet ditt. Glemmer du passordet, kan du få en innloggingslenke på e-post.'; }
      else if (m === 'in') { txt.textContent = 'Har du allerede en konto? Logg inn for å hente spilleren din hit.'; go.textContent = 'Logg inn'; pw.autocomplete = 'current-password'; note.textContent = 'Spilleren som er på denne enheten nå, uten konto, blir byttet ut med den på kontoen.'; }
      else { txt.textContent = 'Spilte du i Claude-versjonen? Trykk «Flytt til appen» der, kopier koden og lim den inn her. Etterpå lager du konto, så spilleren er trygg.'; go.textContent = 'Hent'; note.textContent = 'Spilleren på denne enheten blir byttet ut med den fra Claude.'; }
      if (gate && !had && m !== 'new') note.textContent = '';
      d.querySelector('.pmaccf').style.display = m === 'mv' ? 'none' : '';
      d.querySelector('.pmaccmv').style.display = m === 'mv' ? '' : 'none';
      d.querySelector('.pmaccmail').classList.toggle('hide', m !== 'new');
      d.querySelector('.pmaccforgot').style.display = m === 'in' ? '' : 'none';
      say(msg, '', '');
    }
    var lock = (pre && pre.lock) || [];
    if (lock.length) {
      d.querySelectorAll('[data-m=new],[data-m=mv]').forEach(function(b){ b.style.display = 'none'; });
      var lk = document.createElement('div'); lk.className = 'pmaccmsg err pmacclock';
      lk.textContent = 'Denne enheten har allerede en bruker: ' + lock.map(function(x){ return maskMail(x.e); }).join(', ') + '. Alle kan bare ha én bruker, så logg inn med den. Deler du PC eller mobil med noen, kan de lage brukeren sin på sin egen enhet og logge inn her etterpå.';
      d.querySelector('.pmacctabs').after(lk);
      pre = Object.assign({}, pre, { mode: 'in', email: (pre && pre.email) || (lock.length === 1 ? lock[0].e : '') });
    }
    setMode(pre && pre.mode || 'new');
    if (pre && pre.email) em.value = pre.email;
    d.querySelectorAll('[data-m]').forEach(function(b){ b.onclick = function(){ setMode(b.dataset.m); }; });
    var xb = d.querySelector('[data-a=x]'); if (xb) xb.onclick = close;
    setTimeout(function(){ var e = (pre && pre.email) ? pw : (mode === 'mv' ? d.querySelector('#pmAccC') : em); e && e.focus(); }, 30);
    pw.addEventListener('keydown', function(ev){ if (ev.key === 'Enter') go.click(); });
    d.querySelector('[data-a=fg]').onclick = async function(){
      var email = em.value.trim().toLowerCase(), b = this;
      if (!okEmail(email)) { say(msg, 'err', 'Skriv e-posten din først, så sender vi lenken dit.'); em.focus(); return; }
      b.disabled = true; say(msg, '', 'Sender …');
      try { await window.PM_BACKEND.init(); await sendLink(email); say(msg, 'okm', 'Sendt! Åpne e-posten til ' + email + ' og trykk på lenken. Da er du logget inn, og kan lage nytt passord under 👤.'); }
      catch (e) { say(msg, 'err', nice(e)); }
      b.disabled = false;
    };
    go.onclick = async function(){
      say(msg, '', '');
      if (lock.length && mode !== 'in') { setMode('in'); say(msg, 'err', 'Denne enheten har allerede en bruker. Logg inn med den.'); return; }
      if (mode === 'mv') {
        go.disabled = true; say(msg, '', 'Henter …');
        try { var n = await importCode(d.querySelector('#pmAccC').value); afterImport(n); }
        catch (e) { say(msg, 'err', (e && e.message) || 'Klarte ikke å hente.'); go.disabled = false; }
        return;
      }
      var email = em.value.trim().toLowerCase(), pass = pw.value;
      if (!okEmail(email)) { say(msg, 'err', 'Skriv inn en gyldig e-post.'); return; }
      if (pass.length < 6) { say(msg, 'err', 'Passordet må ha minst 6 tegn.'); return; }
      go.disabled = true; say(msg, '', mode === 'new' ? 'Lager konto …' : 'Logger inn …');
      try {
        if (mode === 'new') {
          var res = await createAccount(email, pass, mail.checked, msg);
          if (res) { ungate(); accountView(res.user, doneText(email, res)); }
        } else {
          await window.PM_BACKEND.init();
          var r2 = await sb().auth.signInWithPassword({ email: email, password: pass });
          if (r2.error) throw r2.error;
          say(msg, 'okm', 'Logget inn! Laster spilleren din …');
          setTimeout(function(){ location.reload(); }, 700);
          return;
        }
      } catch (e) { say(msg, 'err', nice(e)); }
      go.disabled = false;
    };
  }

  /* etter flyttekoden: lag konto med en gang, så spilleren er trygg */
  function afterImport(n){
    var d = dialog('<h3>Spilleren er hentet!</h3><div class="pmaccok">✅ Hentet spilleren din fra Claude-versjonen (' + n + ' lagringer).</div>\
<p><b>Siste steg: lag konto.</b> Da er spilleren lagret trygt, og du kan bruke den på mobilen og andre enheter.</p>\
<label for="pmAccE">E-post (brukernavnet ditt)</label><input id="pmAccE" type="email" autocomplete="username" inputmode="email" autocapitalize="off" spellcheck="false" placeholder="navn@eksempel.no">\
<label for="pmAccP">Velg passord</label><input id="pmAccP" type="password" autocomplete="new-password" placeholder="Minst 6 tegn">\
<label class="pmaccchk"><input type="checkbox" id="pmAccM" checked><span>Send meg en e-post med innloggingslenke, så jeg lett kommer inn på andre enheter</span></label>\
<div class="pmaccrow"><button type="button" data-a="later">Senere</button><button type="button" class="go" data-a="go">Lag konto</button></div>\
<div class="pmaccmsg" aria-live="polite"></div><p class="pmaccnote">Uten konto ligger spilleren bare i denne nettleseren.</p>');
    d.dataset.stay = '1';
    var em = d.querySelector('#pmAccE'), pw = d.querySelector('#pmAccP'), msg = d.querySelector('.pmaccmsg'), go = d.querySelector('[data-a=go]');
    setTimeout(function(){ em.focus(); }, 30);
    pw.addEventListener('keydown', function(ev){ if (ev.key === 'Enter') go.click(); });
    if (GATED) d.querySelector('[data-a=later]').style.display = 'none';
    d.querySelector('[data-a=later]').onclick = function(){ say(msg, 'okm', 'Laster spilleren …'); location.reload(); };
    go.onclick = async function(){
      var email = em.value.trim().toLowerCase(), pass = pw.value;
      if (!okEmail(email)) { say(msg, 'err', 'Skriv inn en gyldig e-post.'); return; }
      if (pass.length < 6) { say(msg, 'err', 'Passordet må ha minst 6 tegn.'); return; }
      go.disabled = true; say(msg, '', 'Lager konto …');
      try {
        var res = await createAccount(email, pass, d.querySelector('#pmAccM').checked, msg);
        if (res) {
          var d2 = dialog('<h3>Alt er klart!</h3><div class="pmaccok">✅ ' + esc(doneText(email, res)) + '</div>' + otherDevice(email) + '<div class="pmaccmsg" aria-live="polite"></div><div class="pmaccrow"><button type="button" class="go" data-a="play">Start spillet</button></div>');
          d2.dataset.stay = '1';
          wireCopy(d2, d2.querySelector('.pmaccmsg'));
          d2.querySelector('[data-a=play]').onclick = function(){ location.reload(); };
          return;
        }
        d.querySelector('[data-a=later]').textContent = 'Start spillet';
      } catch (e) { say(msg, 'err', nice(e)); }
      go.disabled = false;
    };
  }

  async function open(pre){
    var u = null; try { u = await me(); } catch (e) {}
    if (u && !u.is_anonymous && u.email) accountView(u, null, pre);
    else if (isTest(u)) testView();
    else guestView(Object.assign({ had: await hadPlayer(u), lock: await devLock(u) }, pre || {}));
  }
  /* har denne enheten allerede en spiller uten konto? da er «Lag konto» riktig valg, så alt blir med */
  async function hadPlayer(u){ try { if (!u) return false; var db = await window.claude.use('db'); return !!(await db.doc('data/users/' + u.id + '/state').get()).exists; } catch (e) { return false; } }
  /* ---------- må logge inn for å spille ---------- */
  function ungate(){ GATED = false; document.body.classList.remove('pmgated'); var d = document.getElementById('pmAccDlg'); if (d) { d.classList.remove('gate'); delete d.dataset.stay; } }
  async function gate(){
    var u = null; try { u = await me(); } catch (e) { return; }
    if (!u || (!u.is_anonymous && u.email)) return;
    if (isTest(u)) { testBar(); return; }
    GATED = true; document.body.classList.add('pmgated');
    var had = await hadPlayer(u);
    guestView({ mode: had ? 'new' : 'in', had: had, lock: await devLock(u) });
  }
  function testView(){
    var d = dialog('<h3>🧪 Testbruker</h3><p>Du spiller nå som testbrukeren på denne enheten. Den er en vanlig spiller uten admin, så du ser alt slik spillerne ser det.</p><div class="pmaccmsg" aria-live="polite"></div><div class="pmaccrow"><button type="button" data-a="x">Lukk</button><button type="button" class="go" data-a="back">Tilbake til admin</button></div>');
    d.querySelector('[data-a=x]').onclick = close;
    d.querySelector('[data-a=back]').onclick = async function(){ this.disabled = true; try { await toAdmin(); } catch (e) { say(d.querySelector('.pmaccmsg'), 'err', nice(e)); this.disabled = false; } };
  }

  /* åpnet med lenken fra «Din konto»: vis «Logg inn» med e-posten fylt inn */
  async function fromLink(){
    var q = new URLSearchParams(location.search), em = q.get('logginn');
    if (!em) return;
    q.delete('logginn'); var rest = q.toString();
    history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
    try { var u = await me(); if (u && !u.is_anonymous && u.email && u.email.toLowerCase() === em.toLowerCase()) { open(); return; } } catch (e) {}
    open({ mode: 'in', email: em });
  }
  /* åpnet med innloggingslenken fra e-posten */
  async function fromMail(){
    if (!window.PM_LINK) return;
    try { await window.PM_BACKEND.init(); } catch (e) {}
    var L = window.PM_LINK; window.PM_LINK = null;
    var t = document.createElement('div'); t.className = 'pmlinkmsg' + (L.error ? ' err' : ''); t.setAttribute('role', 'status');
    t.textContent = L.error ? 'Innloggingslenken virket ikke (den kan være brukt eller for gammel). Be om en ny under 🔐.' : '✅ Du er logget inn' + (L.email ? ' som ' + L.email : '') + '. Lag gjerne nytt passord under 👤.';
    document.body.appendChild(t); setTimeout(function(){ t.remove(); }, 7000);
    refresh();
  }
  async function mount(){ if (!document.getElementById('pmAcc')) document.body.appendChild(btn); refresh(); await gate(); fromLink(); fromMail(); }
  window.PM_ACCOUNT = { open: open, toTest: toTest, toAdmin: toAdmin };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
