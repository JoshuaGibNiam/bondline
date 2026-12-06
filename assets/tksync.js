/* Bondline v46: progress sync for signed-in users. Toolkit and game progress kept in localStorage (flashcard schedule,
   drill stats, balancing levels, salt and spectra stats, Guess the element, Bondle weekly bests, the daily calculation and
   recent mistakes) is copied to users/{uid}/notes/_tk, so it follows you between devices.
   Each item is stored as a JSON string with its own "last changed" time, and the newest copy of each item wins
   (recent mistakes are merged instead). It never blocks anything: signed out, offline or on any error it does nothing.
   Used by the toolkit page (which loads the Firebase compat SDK only for people who have signed in on this device)
   and by the notebook (which passes in its own Firestore and user). */
(function () {
  'use strict';
  if (window.BLTkSync) return;
  // key → longest JSON string we will sync (the rules allow the same sizes)
  var KEYS = { fc: 100000, drillStats: 8000, drillBest: 100, balProg: 400, bookletBest: 100, saltStats: 400, specStats: 400, bhStats: 4000,
    chromStats: 4000, halideGame: 2000, dailyCalc: 20000, elementle: 40000, bondleWeekly: 8000, slips: 60000 };
  var META = 'bondline.tkSync', S = { db: null, uid: null, busy: false, timer: 0, last: 0, listeners: [] };
  function get(k) { try { return localStorage.getItem('bondline.' + k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem('bondline.' + k, v); } catch (e) {} }
  function meta() { try { var m = JSON.parse(localStorage.getItem(META) || 'null'); if (m && m.at && m.h) return m; } catch (e) {} return { at: {}, h: {} }; }
  function saveMeta(m) { try { localStorage.setItem(META, JSON.stringify(m)); } catch (e) {} }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + ':' + s.length; }
  // Note local edits made since the last sync (on any Bondline page) by comparing hashes.
  function touch(m) {
    var now = Date.now();
    Object.keys(KEYS).forEach(function (k) { var raw = get(k); if (raw == null) return; var h = hash(raw); if (m.h[k] !== h) { m.at[k] = m.h[k] == null ? 1 : Math.max(now, (m.at[k] || 0) + 1); m.h[k] = h; } });
    // (data that was never synced from this device counts as oldest, so a first sync on a new device takes the account's copy)
  }
  function mergeSlips(a, b) {
    var all = [], seen = {}; [a, b].forEach(function (s) { try { (JSON.parse(s || '[]') || []).forEach(function (r) { var id = r.t + '|' + r.q; if (!seen[id]) { seen[id] = 1; all.push(r); } }); } catch (e) {} });
    all.sort(function (x, y) { return x.t - y.t; }); return JSON.stringify(all.slice(-200));
  }
  async function sync() {
    if (!S.db || !S.uid || S.busy) return; if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    S.busy = true;
    try {
      var ref = S.db.collection('users').doc(S.uid).collection('notes').doc('_tk'), m = meta(); touch(m);
      var snap = await ref.get(), R = snap.exists ? snap.data() : {}, rat = R.at || {}, up = { v: 1, at: {} }, push = false, changed = [];
      Object.keys(KEYS).forEach(function (k) {
        var lt = m.at[k] || 0, rt = +rat[k] || 0, lv = get(k), rv = typeof R[k] === 'string' ? R[k] : null;
        if (k === 'slips' && lv != null && rv != null && lv !== rv) { var mg = mergeSlips(lv, rv); if (mg !== lv) { put(k, mg); changed.push(k); } if (mg !== rv) { up[k] = mg; push = true; } m.h[k] = hash(mg); m.at[k] = Math.max(lt, rt); up.at[k] = m.at[k]; return; }
        if (rv != null && rt > 0 && rt >= lt) { if (rv !== lv) { put(k, rv); changed.push(k); } m.h[k] = hash(rv); m.at[k] = rt; up.at[k] = rt; return; }
        if (lv != null && (lt > rt || !rt) && lv.length <= KEYS[k]) { var ts = lt <= 1 ? Date.now() : lt; m.at[k] = ts; up[k] = lv; up.at[k] = ts; push = true; return; }
        if (rt) up.at[k] = rt;
      });
      if (push) await ref.set(up, { merge: true });
      saveMeta(m); S.last = Date.now();
      if (changed.length) S.listeners.forEach(function (f) { try { f(changed); } catch (e) {} });
    } catch (e) { if (window.console) console.warn('Bondline progress sync', e && e.message || e); }
    S.busy = false;
  }
  function soon() { clearTimeout(S.timer); S.timer = setTimeout(sync, 4000); }
  function start(db, uid) {
    if (!db || !uid) return; var first = S.uid !== uid; S.db = db; S.uid = uid; if (first) sync();
    if (!S.wired) {
      S.wired = true;
      setInterval(function () { if (document.visibilityState === 'visible') sync(); }, 45000);
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') sync(); else if (Date.now() - S.last > 15000) sync(); });
      window.addEventListener('online', soon);
    }
  }
  function stop() { S.db = null; S.uid = null; }
  // For public pages without Firebase: load the compat SDK only if someone has signed in on this device before.
  function auto() {
    var cfg = window.BONDLINE_FIREBASE; var hint = null; try { hint = localStorage.getItem('bondline.uid'); } catch (e) {}
    if (!cfg || !hint) return;
    function load(src) { return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
    var go = async function () {
      try {
        if (!window.firebase || !window.firebase.auth) for (var n of ['app', 'auth', 'firestore']) await load('/vendor/firebase-' + n + '-compat.js');
        if (!firebase.apps.length) firebase.initializeApp(cfg);
        firebase.auth().onAuthStateChanged(function (u) { if (u) start(firebase.firestore(), u.uid); else stop(); });
      } catch (e) {}
    };
    if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 3000 }); else setTimeout(go, 1500);
  }
  window.BLTkSync = { start: start, stop: stop, sync: sync, soon: soon, auto: auto, keys: KEYS, onChange: function (f) { S.listeners.push(f); } };
})();
