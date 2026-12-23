/* Bondline analytical lab: the instrument wing is part of Bondline Pro. The main lab stays free.
   Anyone can walk in and look around; opening a bench, instrument or case desk needs Pro. The rule is the one the notebook uses:
   the account's record in entitlements/{uid}, kept in bondline.ent between visits. Set enforce to false in pro-config.js to open it to everyone. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB) return;
  function get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function open() { var c = window.BONDLINE_PRO || {}, e = get('bondline.ent'); if (!c.enforce) return true; return !!e && Math.max(+e.subUntil || 0, +e.passUntil || 0, +e.grantUntil || 0) > Date.now(); }
  var waiting = null, checking = false;
  function gate(root, name, again) {
    waiting = again; var uid = null; try { uid = localStorage.getItem('bondline.uid'); } catch (e) {}
    root.innerHTML = '<div class="pro-gate"><h3>' + name + ' is part of Bondline Pro</h3><p>Pro opens the whole instrument wing: 20 instruments, the free bench with 270 chemicals, titrate-anything and 18 case files.</p>' +
      (checking ? '<p class="pg-c">Checking your account…</p>' : '') +
      '<a class="b pri" href="/?pro=plans">See Bondline Pro</a>' + (uid ? '' : '<p>Already have Pro? <a href="/?app">Sign in to Bondline</a> on this device, then come back here.</p>') +
      '<p>Or <a href="/?app&amp;invite">invite a friend</a>, and you both get 7 days of Pro.</p><p>The main lab is free: titration, flame tests, spectroscopy and 8 more benches through the doorway.</p></div>';
  }
  LAB.pro = { open: open, gate: gate, left: function () { waiting = null; } };
  function recheck() { LAB.renderJump && LAB.renderJump(); if (waiting && open()) { var f = waiting; waiting = null; f(); LAB.toast('<b>Pro is on.</b> The whole wing is open.', 'win', 5000); } else if (waiting) { var n = document.querySelector('.pg-c'); if (n) n.remove(); } }
  window.addEventListener('storage', function (e) { if (e.key === 'bondline.ent') recheck(); });
  // Ask the account itself, for people who have signed in on this device.
  (function () {
    var cfg = window.BONDLINE_FIREBASE, hint = null; try { hint = localStorage.getItem('bondline.uid'); } catch (e) {} if (!cfg || !hint) return; checking = true;
    function load(s) { return new Promise(function (y, n) { var e = document.createElement('script'); e.src = s; e.onload = y; e.onerror = n; document.head.appendChild(e); }); }
    function end() { checking = false; recheck(); }
    load('/vendor/firebase-app-compat.js').then(function () { return load('/vendor/firebase-auth-compat.js'); }).then(function () { return load('/vendor/firebase-firestore-compat.js'); }).then(function () {
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      firebase.auth().onAuthStateChanged(function (u) { if (!u) return end(); firebase.firestore().collection('entitlements').doc(u.uid).get().then(function (d) { try { localStorage.setItem('bondline.ent', JSON.stringify(d.exists ? d.data() : null)); } catch (e) {} end(); }, end); });
    }).catch(end);
  })();
})();
