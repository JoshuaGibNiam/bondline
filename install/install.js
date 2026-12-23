/* Bondline: install guide (v1.53). Shows the steps for this device, and a one-tap button where the browser allows it. */
(function () {
  'use strict';
  var root = document.documentElement, $ = function (s) { return document.querySelector(s); }, all = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var ua = navigator.userAgent || '', ids = ['iphone', 'android', 'windows', 'mac'], evt = null;
  var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var mine = ios ? 'iphone' : /Android/i.test(ua) ? 'android' : /Macintosh/.test(ua) ? 'mac' : 'windows';
  function show(id) {
    all('.dev').forEach(function (s) { s.hidden = s.id !== id; });
    all('[data-dev]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.dev === id)); });
  }
  function fromHash() { var h = location.hash.slice(1); return ids.indexOf(h) >= 0 ? h : ''; }
  root.classList.add('js');
  show(fromHash() || mine);
  window.addEventListener('hashchange', function () { if (fromHash()) show(fromHash()); });
  all('[data-dev]').forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.dev); try { history.replaceState(null, '', '#' + b.dataset.dev); } catch (e) {} }); });
  if ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone) $('[data-have]').hidden = false;
  else if (/Instagram|FBAN|FBAV|TikTok|musical_ly|BytedanceWebview|Snapchat/i.test(ua)) $('[data-inapp]').hidden = false;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); evt = e; $('[data-one]').hidden = false; });
  window.addEventListener('appinstalled', function () { evt = null; $('[data-one]').innerHTML = '<p style="margin:0"><b>Bondline is installed.</b> Open it from your apps.</p>'; $('[data-one]').hidden = false; });
  $('[data-install]').addEventListener('click', function () { if (!evt) return; var e = evt; evt = null; e.prompt(); e.userChoice.then(function (r) { if (r.outcome !== 'accepted') $('[data-one]').hidden = true; }); });
})();
