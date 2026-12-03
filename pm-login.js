/* Prosjektmon-app: konto med e-post og passord.
   «Lag konto» gjør dagens spiller permanent (fremgangen blir med).
   «Logg inn» henter en eksisterende spiller på en ny telefon/PC. */
(function(){
  'use strict';
  var css = '\
.pmacc{position:fixed;right:14px;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:900;display:flex;align-items:center;gap:6px;padding:10px 14px;border-radius:999px;border:2px solid #1d1b33;background:#fff;color:#1d1b33;font:800 14px Inter,system-ui,sans-serif;box-shadow:0 4px 0 #1d1b33;cursor:pointer}\
.pmacc:active{transform:translateY(2px);box-shadow:0 2px 0 #1d1b33}\
.pmacc.ok{padding:10px 12px}\
@media(max-width:760px){.pmacc{bottom:calc(76px + env(safe-area-inset-bottom,0px));left:10px;right:auto;padding:8px 12px;font-size:13px}}\
.pmaccdlg{position:fixed;inset:0;z-index:2000;background:rgba(15,18,40,.55);display:flex;align-items:center;justify-content:center;padding:16px}\
.pmaccbox{background:#fffdf4;color:#1d1b33;border:3px solid #1d1b33;border-radius:14px;box-shadow:0 6px 0 #1d1b33;max-width:380px;width:100%;padding:20px;font:15px/1.45 Inter,system-ui,sans-serif}\
.pmaccbox h3{font:14px/1.5 "Press Start 2P",monospace;margin:0 0 12px}\
.pmaccbox p{margin:0 0 12px}\
.pmaccbox label{display:block;font-weight:700;font-size:13px;margin:10px 0 4px}\
.pmaccbox input{width:100%;box-sizing:border-box;padding:10px 12px;border:2px solid #1d1b33;border-radius:8px;font:16px Inter,system-ui,sans-serif;background:#fff}\
.pmacctabs{display:flex;gap:6px;margin-bottom:12px}\
.pmacctabs button{flex:1;padding:8px;border:2px solid #1d1b33;border-radius:8px;background:#fff;font:700 14px Inter,system-ui,sans-serif;cursor:pointer;color:#1d1b33}\
.pmacctabs button.on{background:#ffe14a}\
.pmaccrow{display:flex;gap:8px;margin-top:16px}\
.pmaccrow button{flex:1;padding:11px;border:2px solid #1d1b33;border-radius:10px;font:800 14px Inter,system-ui,sans-serif;cursor:pointer;background:#fff;color:#1d1b33}\
.pmaccrow .go{background:#ffe14a;box-shadow:0 3px 0 #1d1b33}\
.pmaccmsg{min-height:20px;margin-top:10px;font-size:14px;font-weight:600}\
.pmaccmsg.err{color:#c8382b}.pmaccmsg.okm{color:#1f7a3a}\
.pmaccnote{font-size:13px;color:#555;margin-top:8px}\
.pmacclink{display:flex;gap:6px;margin:6px 0 4px}\
.pmacclink input{flex:1;min-width:0;font:13px ui-monospace,monospace;padding:8px}\
.pmacclink button{padding:8px 12px;border:2px solid #1d1b33;border-radius:8px;background:#ffe14a;font:800 13px Inter,system-ui,sans-serif;cursor:pointer;color:#1d1b33}\
.pmaccsub{font-weight:800;margin:14px 0 4px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function sb(){ return window.PM_BACKEND && window.PM_BACKEND.client(); }
  async function me(){ await window.PM_BACKEND.init(); var r = await sb().auth.getUser(); return r.data && r.data.user; }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function nice(e){
    var m = String(e && (e.message || e.msg) || e || '');
    if (/already.*(registered|exists)|email_exists|user_already_exists/i.test(m)) return 'Den e-posten har allerede en konto. Velg «Logg inn» i stedet.';
    if (/invalid login|invalid_credentials/i.test(m)) return 'Feil e-post eller passord.';
    if (/password.*(6|short|weak)/i.test(m)) return 'Passordet må ha minst 6 tegn.';
    if (/valid email|invalid.*email|email_address_invalid/i.test(m)) return 'Sjekk at e-posten er skrevet riktig.';
    if (/rate limit|too many/i.test(m)) return 'For mange forsøk. Vent litt og prøv igjen.';
    if (/confirm/i.test(m)) return 'Kontoen må bekreftes på e-post før den kan brukes.';
    if (/sending.*(magic|email)|smtp|otp_disabled|signups not allowed/i.test(m)) return 'Klarte ikke å sende e-post akkurat nå. Bruk lenken over og skriv passordet i stedet.';
    return m ? 'Noe gikk galt: ' + m : 'Noe gikk galt. Prøv igjen.';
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
  btn.textContent = '🔐 Lag konto';
  btn.addEventListener('click', open);

  async function refresh(){
    try {
      var u = await me();
      if (u && !u.is_anonymous && u.email) { btn.classList.add('ok'); btn.textContent = '👤'; btn.title = 'Konto: ' + u.email; btn.setAttribute('aria-label', 'Konto: ' + u.email); }
      else { btn.classList.remove('ok'); btn.textContent = '🔐 Lag konto'; btn.title = 'Lag konto så du ikke mister fremgangen'; }
    } catch (e) {}
  }

  function close(){ var d = document.getElementById('pmAccDlg'); if (d) d.remove(); }

  function myLink(email){ return location.origin + location.pathname + '?logginn=' + encodeURIComponent(email); }
  async function copy(text, inp){
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) { try { inp.focus(); inp.select(); return document.execCommand('copy'); } catch (e2) { return false; } }
  }

  async function open(pre){
    close();
    var u = null; try { u = await me(); } catch (e) {}
    var d = document.createElement('div'); d.className = 'pmaccdlg'; d.id = 'pmAccDlg';
    d.addEventListener('click', function(ev){ if (ev.target === d) close(); });
    if (u && !u.is_anonymous && u.email) {
      d.innerHTML = '<div class="pmaccbox" role="dialog" aria-modal="true"><h3>Din konto</h3><p>Du er logget inn som <b>' + esc(u.email) + '</b>. Fremgangen din er lagret på kontoen.</p>\
<p class="pmaccsub">Bruk samme spiller på mobilen</p>\
<p style="margin:0 0 4px">Kopier lenken og åpne den på mobilen. E-posten din er fylt inn, så du skriver bare passordet.</p>\
<div class="pmacclink"><input type="text" readonly aria-label="Lenke til brukeren din" value="' + esc(myLink(u.email)) + '"><button type="button" data-a="cp">Kopier</button></div>\
<p style="margin:10px 0 4px">Husker du ikke passordet? Få en innloggingslenke på e-post. Åpne e-posten på mobilen og trykk på lenken.</p>\
<div class="pmaccrow" style="margin-top:6px"><button type="button" data-a="ml">📧 Send innloggingslenke til e-posten min</button></div>\
<div class="pmaccmsg" aria-live="polite"></div>\
<div class="pmaccrow"><button type="button" data-a="out">Logg ut</button><button type="button" class="go" data-a="x">Lukk</button></div></div>';
      document.body.appendChild(d);
      d.querySelector('[data-a=x]').onclick = close;
      var lm = d.querySelector('.pmaccmsg'), li = d.querySelector('.pmacclink input');
      li.onclick = function(){ li.select(); };
      d.querySelector('[data-a=cp]').onclick = async function(){
        var ok = await copy(li.value, li);
        lm.className = 'pmaccmsg ' + (ok ? 'okm' : 'err'); lm.textContent = ok ? 'Lenken er kopiert! Send den til deg selv og åpne den på mobilen.' : 'Klarte ikke å kopiere. Merk lenken og kopier den selv.';
      };
      d.querySelector('[data-a=ml]').onclick = async function(){
        var b = this; b.disabled = true; lm.className = 'pmaccmsg'; lm.textContent = 'Sender …';
        try {
          var r = await sb().auth.signInWithOtp({ email: u.email, options: { shouldCreateUser: false, emailRedirectTo: location.origin + location.pathname } });
          if (r.error) throw r.error;
          lm.className = 'pmaccmsg okm'; lm.textContent = 'Sendt til ' + u.email + '. Åpne e-posten på mobilen og trykk på lenken.';
        } catch (e) { lm.className = 'pmaccmsg err'; lm.textContent = nice(e); b.disabled = false; }
      };
      d.querySelector('[data-a=out]').onclick = async function(){
        await sb().auth.signOut(); location.reload();
      };
      return;
    }
    var mode = 'new';
    d.innerHTML = '<div class="pmaccbox" role="dialog" aria-modal="true"><h3>Konto</h3>\
<div class="pmacctabs"><button type="button" data-m="new" class="on">Lag konto</button><button type="button" data-m="in">Logg inn</button><button type="button" data-m="mv">Hent fra Claude</button></div>\
<p class="pmacctxt"></p>\
<textarea id="pmAccC" placeholder="Lim inn flyttekoden her" style="display:none;width:100%;box-sizing:border-box;height:90px;font:12px ui-monospace,monospace;border:2px solid #1d1b33;border-radius:8px;padding:8px"></textarea><div class="pmaccf"><label for="pmAccE">E-post</label><input id="pmAccE" type="email" autocomplete="email" inputmode="email" placeholder="navn@eksempel.no">\
<label for="pmAccP">Passord</label><input id="pmAccP" type="password" autocomplete="new-password" placeholder="Minst 6 tegn"></div>\
<div class="pmaccrow"><button type="button" data-a="x">Avbryt</button><button type="button" class="go" data-a="go">Lag konto</button></div>\
<div class="pmaccmsg" aria-live="polite"></div><div class="pmaccnote"></div></div>';
    document.body.appendChild(d);
    var txt = d.querySelector('.pmacctxt'), go = d.querySelector('[data-a=go]'), msg = d.querySelector('.pmaccmsg'), note = d.querySelector('.pmaccnote'), pw = d.querySelector('#pmAccP');
    function setMode(m){
      mode = m;
      d.querySelectorAll('[data-m]').forEach(function(b){ b.classList.toggle('on', b.dataset.m === m); });
      if (m === 'new') { txt.textContent = 'Lagre spilleren din på en konto. Alt du har gjort til nå blir med, og du kan logge inn på andre enheter.'; go.textContent = 'Lag konto'; pw.autocomplete = 'new-password'; note.textContent = 'Husk passordet. Det finnes ingen «glemt passord» ennå.'; }
      else if (m === 'in') { txt.textContent = 'Har du allerede en konto? Logg inn for å hente spilleren din hit.'; go.textContent = 'Logg inn'; pw.autocomplete = 'current-password'; note.textContent = 'Spilleren som er på denne enheten nå, uten konto, blir byttet ut.'; }
      else { txt.textContent = 'Spilte du i Claude-versjonen? Trykk «Flytt til appen» der, kopier koden og lim den inn her.'; go.textContent = 'Hent'; note.textContent = 'Spilleren på denne enheten blir byttet ut med den fra Claude. Lag konto etterpå så den er trygg.'; }
      d.querySelector('.pmaccf').style.display = m === 'mv' ? 'none' : '';
      d.querySelector('#pmAccC').style.display = m === 'mv' ? 'block' : 'none';
      msg.textContent = ''; msg.className = 'pmaccmsg';
    }
    setMode(pre && pre.mode || 'new');
    if (pre && pre.email) d.querySelector('#pmAccE').value = pre.email;
    d.querySelectorAll('[data-m]').forEach(function(b){ b.onclick = function(){ setMode(b.dataset.m); }; });
    d.querySelector('[data-a=x]').onclick = close;
    setTimeout(function(){ var e = (pre && pre.email) ? pw : d.querySelector('#pmAccE'); e && e.focus(); }, 30);
    pw.addEventListener('keydown', function(ev){ if (ev.key === 'Enter') go.click(); });
    go.onclick = async function(){
      msg.className = 'pmaccmsg';
      if (mode === 'mv') {
        go.disabled = true; msg.textContent = 'Henter …';
        try { var n = await importCode(d.querySelector('#pmAccC').value); msg.className = 'pmaccmsg okm'; msg.textContent = 'Hentet ' + n + ' lagringer! Laster spilleren …'; setTimeout(function(){ location.reload(); }, 900); }
        catch (e) { msg.className = 'pmaccmsg err'; msg.textContent = (e && e.message) || 'Klarte ikke å hente.'; go.disabled = false; }
        return;
      }
      var email = d.querySelector('#pmAccE').value.trim().toLowerCase(), pass = pw.value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.className = 'pmaccmsg err'; msg.textContent = 'Skriv inn en gyldig e-post.'; return; }
      if (pass.length < 6) { msg.className = 'pmaccmsg err'; msg.textContent = 'Passordet må ha minst 6 tegn.'; return; }
      go.disabled = true; msg.textContent = mode === 'new' ? 'Lager konto …' : 'Logger inn …';
      try {
        await window.PM_BACKEND.init();
        if (mode === 'new') {
          var r = await sb().auth.updateUser({ email: email, password: pass });
          if (r.error) throw r.error;
          var u2 = await me();
          if (u2 && u2.email === email && !u2.is_anonymous) {
            msg.className = 'pmaccmsg okm'; msg.textContent = 'Konto laget! Fremgangen din er nå lagret på ' + email + '.';
            refresh(); setTimeout(close, 1800);
          } else {
            msg.className = 'pmaccmsg err'; msg.textContent = 'Kontoen venter på bekreftelse på e-post. Sjekk innboksen.';
          }
        } else {
          var r2 = await sb().auth.signInWithPassword({ email: email, password: pass });
          if (r2.error) throw r2.error;
          msg.className = 'pmaccmsg okm'; msg.textContent = 'Logget inn! Laster spilleren din …';
          setTimeout(function(){ location.reload(); }, 700);
        }
      } catch (e) { msg.className = 'pmaccmsg err'; msg.textContent = nice(e); }
      go.disabled = false;
    };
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
  function mount(){ if (!document.getElementById('pmAcc')) document.body.appendChild(btn); refresh(); fromLink(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
