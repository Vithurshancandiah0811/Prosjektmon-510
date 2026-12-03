/* Prosjektmon-app: konto med e-post og passord.
   «Lag konto» gjør dagens spiller permanent (fremgangen blir med).
   «Logg inn» henter en eksisterende spiller på en ny telefon/PC. */
(function(){
  'use strict';
  var css = '\
.pmacc{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:900;display:flex;align-items:center;gap:6px;padding:10px 14px;border-radius:999px;border:2px solid #1d1b33;background:#fff;color:#1d1b33;font:800 14px Inter,system-ui,sans-serif;box-shadow:0 4px 0 #1d1b33;cursor:pointer}\
.pmacc:active{transform:translateY(2px);box-shadow:0 2px 0 #1d1b33}\
.pmacc.ok{padding:10px 12px}\
@media(max-width:760px){.pmacc{bottom:calc(76px + env(safe-area-inset-bottom,0px));left:10px;padding:8px 12px;font-size:13px}}\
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
.pmaccnote{font-size:13px;color:#555;margin-top:8px}';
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
    return m ? 'Noe gikk galt: ' + m : 'Noe gikk galt. Prøv igjen.';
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

  async function open(){
    close();
    var u = null; try { u = await me(); } catch (e) {}
    var d = document.createElement('div'); d.className = 'pmaccdlg'; d.id = 'pmAccDlg';
    d.addEventListener('click', function(ev){ if (ev.target === d) close(); });
    if (u && !u.is_anonymous && u.email) {
      d.innerHTML = '<div class="pmaccbox" role="dialog" aria-modal="true"><h3>Din konto</h3><p>Du er logget inn som <b>' + esc(u.email) + '</b>. Fremgangen din er lagret på kontoen, så du kan logge inn på en annen telefon eller PC og fortsette der.</p><div class="pmaccrow"><button type="button" data-a="out">Logg ut</button><button type="button" class="go" data-a="x">Lukk</button></div><div class="pmaccmsg"></div></div>';
      document.body.appendChild(d);
      d.querySelector('[data-a=x]').onclick = close;
      d.querySelector('[data-a=out]').onclick = async function(){
        await sb().auth.signOut(); location.reload();
      };
      return;
    }
    var mode = 'new';
    d.innerHTML = '<div class="pmaccbox" role="dialog" aria-modal="true"><h3>Konto</h3>\
<div class="pmacctabs"><button type="button" data-m="new" class="on">Lag konto</button><button type="button" data-m="in">Logg inn</button></div>\
<p class="pmacctxt"></p>\
<label for="pmAccE">E-post</label><input id="pmAccE" type="email" autocomplete="email" inputmode="email" placeholder="navn@eksempel.no">\
<label for="pmAccP">Passord</label><input id="pmAccP" type="password" autocomplete="new-password" placeholder="Minst 6 tegn">\
<div class="pmaccrow"><button type="button" data-a="x">Avbryt</button><button type="button" class="go" data-a="go">Lag konto</button></div>\
<div class="pmaccmsg" aria-live="polite"></div><div class="pmaccnote"></div></div>';
    document.body.appendChild(d);
    var txt = d.querySelector('.pmacctxt'), go = d.querySelector('[data-a=go]'), msg = d.querySelector('.pmaccmsg'), note = d.querySelector('.pmaccnote'), pw = d.querySelector('#pmAccP');
    function setMode(m){
      mode = m;
      d.querySelectorAll('[data-m]').forEach(function(b){ b.classList.toggle('on', b.dataset.m === m); });
      if (m === 'new') { txt.textContent = 'Lagre spilleren din på en konto. Alt du har gjort til nå blir med, og du kan logge inn på andre enheter.'; go.textContent = 'Lag konto'; pw.autocomplete = 'new-password'; note.textContent = 'Husk passordet. Det finnes ingen «glemt passord» ennå.'; }
      else { txt.textContent = 'Har du allerede en konto? Logg inn for å hente spilleren din hit.'; go.textContent = 'Logg inn'; pw.autocomplete = 'current-password'; note.textContent = 'Spilleren som er på denne enheten nå, uten konto, blir byttet ut.'; }
      msg.textContent = ''; msg.className = 'pmaccmsg';
    }
    setMode('new');
    d.querySelectorAll('[data-m]').forEach(function(b){ b.onclick = function(){ setMode(b.dataset.m); }; });
    d.querySelector('[data-a=x]').onclick = close;
    setTimeout(function(){ var e = d.querySelector('#pmAccE'); e && e.focus(); }, 30);
    pw.addEventListener('keydown', function(ev){ if (ev.key === 'Enter') go.click(); });
    go.onclick = async function(){
      var email = d.querySelector('#pmAccE').value.trim().toLowerCase(), pass = pw.value;
      msg.className = 'pmaccmsg';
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

  function mount(){ if (!document.getElementById('pmAcc')) document.body.appendChild(btn); refresh(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
