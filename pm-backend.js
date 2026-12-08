/* Prosjektmon som egen app: gir spillet det samme window.claude-grensesnittet
   som i Claude-artefakten, men lagrer i en felles Supabase-database.
   Selve spillet (game3.js, app.js, index.html) er uendret. */
(function(){
  'use strict';
  var CFG = window.PM_CONFIG || {};
  var ready = null, sb = null, myId = null, owner = false, hasState = false;
  /* Tomme spillere (ikke valgt startmonster) skal ikke dukke opp hos andre */
  function quiet(path){ if (hasState || !myId) return false; if (path === 'data/users/' + myId + '/state') { hasState = true; return false; } return path === 'profiles/' + myId || path === 'stats/' + myId || path === 'inv/' + myId; }

  function err(code, msg){ var e = new Error(msg || code); e.code = code; return e; }
  function norm(p){ return String(p).replace(/^\/+|\/+$/g, ''); }
  function split(p){ p = norm(p); var i = p.lastIndexOf('/'); return { parent: i < 0 ? '' : p.slice(0, i), id: i < 0 ? p : p.slice(i + 1), path: p }; }
  function rid(){ var a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', s = ''; var b = new Uint8Array(20); crypto.getRandomValues(b); for (var i = 0; i < 20; i++) s += a[b[i] % 62]; return s; }
  function clone(v){ return v == null ? v : JSON.parse(JSON.stringify(v)); }

  /* Innloggingslenke fra e-post: token ligger i #-delen av lenken. Ta vare på den før spillet bruker #-delen til faner. */
  var LINK = null;
  (function(){
    try {
      var h = new URLSearchParams(String(location.hash || '').replace(/^#/, ''));
      if (h.get('access_token') && h.get('refresh_token')) LINK = { access_token: h.get('access_token'), refresh_token: h.get('refresh_token') };
      else if (h.get('error_description') || h.get('error_code')) LINK = { error: h.get('error_description') || h.get('error_code') };
      if (LINK) { history.replaceState(null, '', location.pathname + location.search); window.APP_H0 = ''; window.PM_LINK = LINK.error ? { error: LINK.error } : { ok: true }; }
    } catch (e) {}
  })();

  function init(){
    if (ready) return ready;
    ready = (async function(){
      if (!window.supabase || !CFG.url || !CFG.key) throw err('not_granted', 'Mangler oppsett');
      sb = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'pm-auth', detectSessionInUrl: false } });
      if (LINK && LINK.access_token) {
        try { var ls = await sb.auth.setSession(LINK); if (ls.error) throw ls.error; window.PM_LINK = { ok: true, email: ls.data && ls.data.user && ls.data.user.email }; }
        catch (e) { window.PM_LINK = { error: (e && e.message) || 'Lenken virket ikke' }; }
        LINK = null;
      }
      var s = (await sb.auth.getSession()).data.session;
      /* innloggingen kan høre til en bruker som er slettet: da startes en ny, ren innlogging (ellers går det ikke å lage konto) */
      if (s) {
        try {
          var gu = await sb.auth.getUser();
          var ge = gu && gu.error;
          if (ge && (ge.status === 401 || ge.status === 403 || /session missing|does not exist|user_not_found|invalid claim/i.test(ge.message || ''))) {
            try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {}
            s = null;
          }
        } catch (e) {}
      }
      if (!s) {
        var r = await sb.auth.signInAnonymously();
        if (r.error) throw r.error;
        s = r.data.session;
      }
      myId = s.user.id;
      var code = new URLSearchParams(location.search).get('eier');
      if (code) {
        try { await sb.rpc('claim_owner', { p_code: code }); } catch (e) {}
        history.replaceState(null, '', location.pathname);
      }
      try { var hs = await sb.from('docs').select('path').eq('path', 'data/users/' + myId + '/state').maybeSingle(); hasState = !!(hs.data); } catch (e) { hasState = true; }
      try { var o = await sb.from('owners').select('uid').eq('uid', myId).maybeSingle(); owner = !!(o.data); } catch (e) {}
      return sb;
    })();
    return ready;
  }

  /* ---------- snapshots ---------- */
  function DocSnap(path, row){
    var p = split(path);
    this.id = p.id; this.exists = !!row; this._d = row ? row.data : undefined;
    this.ref = new DocRef(p.path);
  }
  DocSnap.prototype.data = function(){ return this._d === undefined ? undefined : clone(this._d); };
  DocSnap.prototype.get = function(k){ return this._d ? clone(this._d[k]) : undefined; };
  function QuerySnap(rows){
    this.docs = rows.map(function(r){ return new DocSnap(r.path, r); });
    this.size = this.docs.length; this.empty = this.size === 0;
  }
  QuerySnap.prototype.forEach = function(f){ this.docs.forEach(f); };

  /* ---------- live updates by polling ---------- */
  function watch(fetcher, onNext, onErr, ms){
    var stop = false, last = null, t = null;
    async function tick(){
      if (stop) return;
      try {
        var r = await fetcher();
        var key = JSON.stringify(r.raw);
        if (key !== last) { last = key; onNext && onNext(r.snap); }
      } catch (e) { onErr && onErr(e); }
      if (!stop) t = setTimeout(tick, document.visibilityState === 'visible' ? (ms || CFG.liveMs || 2000) : 15000);
    }
    tick();
    return function(){ stop = true; clearTimeout(t); };
  }

  /* ---------- hurtiglager for spørringer ---------- */
  var QC = {};
  function dirty(parent){ if (parent === 'profiles') return; Object.keys(QC).forEach(function(k){ if (k.indexOf(parent + '|') === 0) delete QC[k]; }); }

  /* ---------- posisjoner på kartet: liten, rask spørring på bare dem som har flyttet seg ---------- */
  var POS = {};
  function overlay(r){ var q = POS[String(r.path).slice(9)]; if (!q || !r.data || (+q.mv || 0) <= (+r.data.mv || 0)) return r; return { path: r.path, data: Object.assign({}, r.data, q) }; }
  var posBusy = false;
  async function posTick(){
    if (posBusy || !sb || !myId || document.visibilityState !== 'visible' || !window.PMB || window.PMB.cur !== 'kart') return;
    posBusy = true;
    try {
      var since = String(Date.now() - 8000);
      var r = await sb.from('docs').select('id,px:data->px,py:data->py,reg:data->reg,ride:data->ride,car:data->car,face:data->face,mv:data->mv,last:data->last').eq('parent', 'profiles').gt('data->>mv', since).neq('id', myId);
      if (!r.error && r.data && r.data.length) {
        var ch = [];
        r.data.forEach(function(x){ var o = POS[x.id]; if (o && o.mv === x.mv) return; var v = { mv: x.mv }; ['px','py','reg','ride','car','face','last'].forEach(function(k){ if (x[k] != null) v[k] = x[k]; }); POS[x.id] = v; ch.push(x.id); });
        if (ch.length) window.dispatchEvent(new CustomEvent('pm-pos', { detail: { pos: POS, ids: ch } }));
      }
    } catch (e) {}
    posBusy = false;
  }
  setInterval(posTick, 700);
  window.PM_POS = POS;

  /* ---------- documents ---------- */
  function DocRef(path){ var p = split(path); this.path = p.path; this.id = p.id; this._p = p; }
  DocRef.prototype.collection = function(c){ return new Query(this.path + '/' + c); };
  DocRef.prototype._fetch = async function(){
    await init();
    var r = await sb.from('docs').select('path,data').eq('path', this.path).maybeSingle();
    if (r.error) throw r.error;
    return { raw: r.data, snap: new DocSnap(this.path, r.data) };
  };
  DocRef.prototype.get = async function(){ return (await this._fetch()).snap; };
  DocRef.prototype.set = async function(data, opt){
    await init();
    if (window.PM_LOCK && /^data\/users\//.test(this.path)) return;
    if (quiet(this.path)) return;
    if (opt && opt.merge) {
      var cur = await this.get();
      data = Object.assign({}, cur.exists ? cur.data() : {}, data);
    }
    var r = await sb.from('docs').upsert({ path: this.path, parent: this._p.parent, id: this._p.id, data: clone(data) || {}, updated_at: new Date().toISOString() });
    if (r.error) throw r.error;
    dirty(this._p.parent);
  };
  DocRef.prototype.update = async function(patch){
    await init();
    if (window.PM_LOCK && /^data\/users\//.test(this.path)) return;
    if (quiet(this.path)) return;
    var r = await sb.rpc('doc_merge', { p_path: this.path, p_parent: this._p.parent, p_id: this._p.id, p_patch: clone(patch) || {} });
    if (r.error) throw err('not-found', r.error.message);
    dirty(this._p.parent);
  };
  DocRef.prototype.delete = async function(){
    await init();
    var r = await sb.from('docs').delete().eq('path', this.path);
    if (r.error) throw r.error;
    dirty(this._p.parent);
  };
  /* kamprom i Online-arena oppdateres oftere, så svar og runder kommer raskt fram */
  function fastMs(path){ return /^rooms\//.test(path) ? (CFG.roomMs || 600) : 0; }
  DocRef.prototype.onSnapshot = function(next, onErr){ var self = this; return watch(function(){ return self._fetch(); }, next, onErr, fastMs(self.path)); };

  /* ---------- collections and queries ---------- */
  function Query(path, ord, lim){ this.path = norm(path); this._ord = ord || null; this._lim = lim || null; this.id = split(path).id; }
  Query.prototype.doc = function(id){ return new DocRef(this.path + '/' + (id == null ? rid() : id)); };
  Query.prototype.orderBy = function(f, dir){ return new Query(this.path, { f: f, desc: String(dir || '').toLowerCase() === 'desc' }, this._lim); };
  Query.prototype.limit = function(n){ return new Query(this.path, this._ord, n); };
  Query.prototype._fetch = function(){
    var key = this.path + '|' + JSON.stringify(this._ord) + '|' + this._lim, c = QC[key], self = this;
    if (c && (c.p || Date.now() - c.at < 900)) return c.p || Promise.resolve(c.r);
    c = QC[key] = { at: 0, p: null, r: null };
    c.p = self._fetch0().then(function(r){ c.r = r; c.at = Date.now(); c.p = null; return r; }, function(e){ delete QC[key]; throw e; });
    return c.p;
  };
  Query.prototype._fetch0 = async function(){
    await init();
    var rows = [], from = 0, page = 1000;
    var q0 = this._ord;
    for (;;) {
      var q = sb.from('docs').select('path,data').eq('parent', this.path);
      if (q0) q = q.order('data->' + q0.f, { ascending: !q0.desc, nullsFirst: false });
      else q = q.order('path', { ascending: true });
      var want = this._lim ? Math.min(page, this._lim - rows.length) : page;
      var r = await q.range(from, from + want - 1);
      if (r.error) throw r.error;
      rows = rows.concat(r.data || []);
      if (!r.data || r.data.length < want || (this._lim && rows.length >= this._lim)) break;
      from += want;
    }
    if (this.path === 'profiles') rows = rows.map(overlay);
    return { raw: rows, snap: new QuerySnap(rows) };
  };
  Query.prototype.get = async function(){ return (await this._fetch()).snap; };
  Query.prototype.add = async function(data){ var d = this.doc(); await d.set(data); return d; };
  Query.prototype.onSnapshot = function(next, onErr){ var self = this; return watch(function(){ return self._fetch(); }, next, onErr, self.path === 'profiles' ? 2500 : fastMs(self.path)); };

  var DB = {
    doc: function(p){ return new DocRef(p); },
    collection: function(p){ return new Query(p); }
  };

  var USER = {
    id: async function(){ await init(); return myId; },
    isOwner: async function(){ await init(); return owner; },
    displayName: async function(){ return null; }
  };

  window.claude = {
    use: async function(name){
      if (name === 'db') { await init(); return DB; }
      if (name === 'user') { await init(); return USER; }
      return null; /* Claude-hjelp (sample) finnes bare inne i Claude */
    }
  };
  window.PM_BACKEND = { init: init, client: function(){ return sb; } };
})();
