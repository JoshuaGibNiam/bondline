/* Bondline v46: a short spotlight tour of the toolkit for first-time visitors. It offers itself once, as a small card in the
   corner (never on top of the tool), and remembers in bondline.tkTour that it has been offered or taken.
   Keyboard: → / Enter next, ← back, Esc closes. Also opened from /toolkit/#tour or any [data-tk-tour] button. */
(function () {
  'use strict';
  var KEY = 'bondline.tkTour';
  function ls(v) { try { if (v === undefined) return localStorage.getItem(KEY); localStorage.setItem(KEY, v); } catch (e) { return null; } }
  var STEPS = [
    { sel: '.tk-br', t: 'Pick a branch', b: 'Physical, inorganic, analytical, biochemistry and more. Each chip narrows the list to that branch.' },
    { sel: '.tk-list', t: 'Every tool, grouped', b: 'Calculators that show their working, simulations, 3D models, puzzles and practice. New in this update: a buffer designer, an electrolysis predictor, Period 3, redox titrations, DNA and more.' },
    { sel: '#tkMain', t: 'The tool opens here', b: 'Change any value and the answer updates straight away. Wrong answers come with an explanation of the likely slip.' },
    { sel: '.tk-list a[href="#daily"]', t: 'One calculation a day', b: 'The daily calculation is the same for everyone. Keep your streak going and share your result.' },
    { sel: '.lede a[href="/chemistry/"]', t: 'See how it all connects', b: 'The map of all chemistry links every branch and topic to its tools.' }
  ];
  var st = null;
  function css() {
    if (document.getElementById('tkTourCss')) return;
    var s = document.createElement('style'); s.id = 'tkTourCss';
    s.textContent = '.tkt-ring{position:fixed;z-index:9998;border-radius:14px;box-shadow:0 0 0 9999px rgba(10,15,23,.55),0 0 0 3px #ffb000;pointer-events:none;transition:all .25s ease}' +
      '.tkt-card{position:fixed;z-index:9999;width:min(340px,calc(100vw - 32px));background:#fff;color:#121a24;border-radius:16px;padding:16px 18px;box-shadow:0 18px 50px rgba(0,0,0,.3);font-size:15px;line-height:1.45}' +
      '.tkt-card h2{font-size:18px;margin:2px 0 6px}.tkt-card p{margin:0 0 12px;color:#3a4756}.tkt-k{font-size:12px;color:#5a6878;font-weight:600;letter-spacing:.04em}' +
      '.tkt-b{display:flex;gap:8px;align-items:center}.tkt-b span{flex:1}.tkt-b button{font:inherit;font-size:14px;font-weight:600;min-height:40px;padding:8px 14px;border-radius:10px;border:1px solid #d8dfe8;background:#fff;cursor:pointer;color:inherit}' +
      '.tkt-b .pri{background:#1f5fd1;border-color:#1f5fd1;color:#fff}.tkt-b .lnk{border:0;background:none;color:#5a6878;padding:8px 4px}' +
      '.tkt-offer{position:fixed;right:16px;bottom:16px;z-index:9997;max-width:min(320px,calc(100vw - 32px));background:#121a24;color:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 12px 34px rgba(0,0,0,.3);font-size:14.5px;display:flex;gap:10px;align-items:center}' +
      '.tkt-offer b{display:block}.tkt-offer button{font:inherit;font-size:14px;font-weight:600;border-radius:10px;padding:8px 12px;border:0;cursor:pointer;min-height:38px}.tkt-offer .go{background:#ffb000;color:#121a24}.tkt-offer .x{background:transparent;color:#c9d4e3}' +
      '@media (prefers-reduced-motion:reduce){.tkt-ring{transition:none}}';
    document.head.appendChild(s);
  }
  function target(s) { var el = document.querySelector(s.sel); if (!el) return null; var r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2 ? el : null; }
  function start() {
    closeOffer(); css(); if (st) end();
    var steps = STEPS.filter(function (s) { return document.querySelector(s.sel); });
    if (!steps.length) return;
    st = { i: 0, steps: steps, ring: document.createElement('div'), card: document.createElement('div') };
    st.ring.className = 'tkt-ring'; st.card.className = 'tkt-card'; st.card.setAttribute('role', 'dialog'); st.card.setAttribute('aria-modal', 'true'); st.card.setAttribute('aria-labelledby', 'tktT');
    document.body.appendChild(st.ring); document.body.appendChild(st.card);
    st.card.addEventListener('click', function (e) { var b = e.target.closest('[data-tkt]'); if (!b) return; var k = b.dataset.tkt; if (k === 'next') go(st.i + 1); else if (k === 'back') go(st.i - 1); else end(); });
    document.addEventListener('keydown', key, true); addEventListener('resize', place); addEventListener('scroll', place, true);
    ls('done'); go(0);
  }
  function key(e) {
    if (!st) return;
    if (e.key === 'Escape') { e.preventDefault(); end(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(st.i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(st.i - 1); }
    else if (e.key === 'Tab') { var f = [].slice.call(st.card.querySelectorAll('button')), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  }
  function go(i) {
    if (!st) return; if (i < 0) i = 0; if (i >= st.steps.length) return end();
    st.i = i; var s = st.steps[i], el = target(s), n = st.steps.length;
    if (el) { var r = el.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 40) el.scrollIntoView({ block: r.height > innerHeight * 0.6 ? 'start' : 'center' }); }
    st.card.innerHTML = '<div class="tkt-k">Toolkit tour · ' + (i + 1) + ' of ' + n + '</div><h2 id="tktT">' + s.t + '</h2><p>' + s.b + '</p><div class="tkt-b"><button class="lnk" data-tkt="end">' + (i === n - 1 ? 'Close' : 'Skip') + '</button><span></span>' + (i ? '<button data-tkt="back">Back</button>' : '') + '<button class="pri" data-tkt="next">' + (i === n - 1 ? 'Done' : 'Next') + '</button></div>';
    setTimeout(function () { place(); var f = st && st.card.querySelector('.pri'); if (f) f.focus({ preventScroll: true }); }, 60);
  }
  function place() {
    if (!st) return; var s = st.steps[st.i], el = target(s), c = st.card, W = innerWidth, H = innerHeight;
    if (!el) { st.ring.style.cssText = 'left:50%;top:50%;width:0;height:0'; c.style.left = Math.max(16, (W - c.offsetWidth) / 2) + 'px'; c.style.top = Math.max(16, (H - c.offsetHeight) / 2) + 'px'; return; }
    var r = el.getBoundingClientRect(), x = Math.max(4, r.left - 6), y = Math.max(4, r.top - 6), w = Math.min(W - 8, r.width + 12), h = Math.min(H - y - 4, r.height + 12);
    st.ring.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + Math.max(20, h) + 'px';
    var cw = c.offsetWidth, ch = c.offsetHeight, cx, cy;
    if (W > 700 && r.right + 16 + cw < W) { cx = r.right + 16; cy = Math.min(Math.max(16, r.top), H - ch - 16); }
    else if (y + h + 12 + ch < H) { cy = y + h + 12; cx = Math.min(Math.max(16, r.left), W - cw - 16); }
    else if (y - 12 - ch > 0) { cy = y - 12 - ch; cx = Math.min(Math.max(16, r.left), W - cw - 16); }
    else { cx = (W - cw) / 2; cy = H - ch - 16; }
    c.style.left = Math.round(cx) + 'px'; c.style.top = Math.round(cy) + 'px';
  }
  function end() {
    if (!st) return; st.ring.remove(); st.card.remove(); st = null;
    document.removeEventListener('keydown', key, true); removeEventListener('resize', place); removeEventListener('scroll', place, true);
  }
  var offer = null;
  function closeOffer() { if (offer) { offer.remove(); offer = null; } }
  function offerTour() {
    if (ls() || st) return; css();
    offer = document.createElement('div'); offer.className = 'tkt-offer'; offer.setAttribute('role', 'region'); offer.setAttribute('aria-label', 'Toolkit tour');
    offer.innerHTML = '<div style="flex:1"><b>New to the toolkit?</b>A 30-second tour of where everything is.</div><button class="go">Show me</button><button class="x" aria-label="No thanks">✕</button>';
    offer.querySelector('.go').onclick = start; offer.querySelector('.x').onclick = function () { ls('no'); closeOffer(); };
    document.body.appendChild(offer);
  }
  window.BLTkTour = { start: start, offer: offerTour };
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-tk-tour]')) { e.preventDefault(); start(); } });
  function boot() {
    if (!document.getElementById('tkNav')) return;
    if (location.hash === '#tour') { setTimeout(start, 600); return; }
    setTimeout(offerTour, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
