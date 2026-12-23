/* Bondline Pro check for pages outside the notebook (the lab's instrument wing and the practical exam).
   BLPro.open() is true when the person has Pro. The rule is the notebook's own: enforce in pro-config.js, then the account's record in
   entitlements/{uid}, kept in bondline.ent between visits. BLPro.on(fn) runs fn after the account has been checked or changes. */
(function () {
  'use strict';
  if (window.BLPro) return;
  var P = window.BLPro = { checking: false, known: false }, L = [];
  function get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  P.open = function () { var c = window.BONDLINE_PRO || {}, e = get('bondline.ent'); if (!c.enforce) return true; return !!e && Math.max(+e.subUntil || 0, +e.passUntil || 0, +e.grantUntil || 0) > Date.now(); };
  P.on = function (f) { L.push(f); };
  function tell() { L.forEach(function (f) { try { f(P.open()); } catch (e) { if (window.console) console.warn(e); } }); }
  // {title, what} → the panel people without Pro see
  P.gate = function (o) {
    return '<div class="pro-gate"><h3>' + o.title + '</h3><p>' + o.what + '</p>' + (P.checking ? '<p class="pg-c">Checking your account…</p>' : '') +
      '<a class="b pri" href="/?pro=plans">See Bondline Pro</a>' + (P.known ? '' : '<p>Already have Pro? <a href="/?app">Sign in to Bondline</a> on this device, then come back here.</p>') +
      '<p>Or <a href="/?app&amp;invite">invite a friend</a>, and you both get 7 days of Pro.</p>' + (o.free ? '<p>' + o.free + '</p>' : '') + '</div>';
  };
  window.addEventListener('storage', function (e) { if (e.key === 'bondline.ent') tell(); });
  // Ask the account itself, for people who have signed in on this device.
  var cfg = window.BONDLINE_FIREBASE; try { P.known = !!localStorage.getItem('bondline.uid'); } catch (e) {}
  if (!cfg || !P.known) return; P.checking = true;
  function load(s) { return new Promise(function (y, n) { var e = document.createElement('script'); e.src = s; e.onload = y; e.onerror = n; document.head.appendChild(e); }); }
  function end() { P.checking = false; tell(); }
  load('/vendor/firebase-app-compat.js').then(function () { return load('/vendor/firebase-auth-compat.js'); }).then(function () { return load('/vendor/firebase-firestore-compat.js'); }).then(function () {
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    firebase.auth().onAuthStateChanged(function (u) { if (!u) { P.known = false; return end(); } firebase.firestore().collection('entitlements').doc(u.uid).get().then(function (d) { try { localStorage.setItem('bondline.ent', JSON.stringify(d.exists ? d.data() : null)); } catch (e) {} end(); }, end); });
  }).catch(end);
})();
