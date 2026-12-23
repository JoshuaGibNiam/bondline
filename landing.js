// Bondline landing page: finish an SN2 mechanism yourself. Loaded with `defer`; does nothing for returning users.
(function () {
  'use strict';
  var root = document.documentElement, lp = document.getElementById('landing');
  if (!lp || root.classList.contains('lp-off')) return;

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || lp).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || lp).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var easeQ = function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };

  // Keep the app underneath out of reach while the landing page is open.
  var others = Array.prototype.slice.call(document.body.children).filter(function (el) { return el !== lp && el.tagName !== 'SCRIPT'; });
  others.forEach(function (el) { el.setAttribute('inert', ''); });
  function stopKeys(e) { if (!lp.contains(e.target) && e.target !== document.body) return; if (e.ctrlKey || e.metaKey || e.altKey || e.key === 'Escape' || e.key === '?' || e.key === '/') e.stopImmediatePropagation(); }
  window.addEventListener('keydown', stopKeys, true);

  // ---------- open the app ----------
  var leaving = false;
  function openApp() {
    if (leaving) return; leaving = true;
    try { localStorage.setItem('bondline.landing', 'seen'); } catch (e) {}
    if (/[?&]about\b/.test(location.search)) { try { history.replaceState(null, '', location.pathname); } catch (e) {} }
    others.forEach(function (el) { el.removeAttribute('inert'); });
    window.removeEventListener('keydown', stopKeys, true);
    var done = function () {
      root.classList.add('lp-off');
      var h = document.getElementById('hello');
      if (h && !h.hidden) h.focus({ preventScroll: true });
    };
    if (reduce) { done(); return; }
    lp.classList.add('lp-leave');
    setTimeout(done, 760);
  }
  $$('[data-lp-open]').forEach(function (b) { b.addEventListener('click', openApp); });
  $$('[data-lp-top]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); lp.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); }); });

  // ---------- the moving background (landing-ink.js) ----------
  // window.BL_three(ok, fail) fetches three.js once, for this and for the 3D story (landing3d.js).
  function script(src, ok, fail) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s); }
  var three = null;
  window.BL_three = function (ok, fail) {
    three = three || new Promise(function (y, n) { if (window.THREE) y(); else script('vendor/three.min.js', y, n); });
    three.then(ok, fail);
  };
  function plain() { lp.classList.add('lp-flat'); }
  var font = new Promise(function (ok) { // the wordmark is drawn on the canvas, so its font has to be there first (but not for ever)
    setTimeout(ok, 4000); if (!document.fonts || !document.fonts.load) return ok();
    (function ask(n) { document.fonts.load('700 100px "Bricolage Grotesque"', 'Bondline').then(function (f) { if (f.length || !n) ok(); else setTimeout(function () { ask(n - 1); }, 100); }, ok); })(30);
  });
  window.BL_three(function () { script('landing-ink.js', function () {
    font.then(function () { if (!root.classList.contains('lp-off') && !window.BL_ink(lp, window.THREE, reduce)) plain(); });
  }, plain); }, plain);

  // ---------- the mechanism ----------
  var sn = $('.lp-sn2'), say = $('.lp-say'), show = $('.lp-show'), hero = $('.lp-page');
  if (!sn) return;
  var S = {
    co: $('.sn2-co', sn), cbr: $('.sn2-cbr', sn), h1: $('.sn2-h1', sn), wedge: $('.sn2-wedge', sn), hash: $('.sn2-hash', sn),
    ha: $('.sn2-ha', sn), hb: $('.sn2-hb', sn), hc: $('.sn2-hc', sn), o: $('.sn2-o', sn), br: $('.sn2-br', sn),
    oq: $('.sn2-o .sn2-q', sn), brq: $('.sn2-br .sn2-q', sn), lp: $('.sn2-lp', sn), ts: $('.sn2-ts', sn), from: $('.sn2-from', sn)
  };
  var OX = -250, BX = 110, arrows = $$('.sn2-arrow', sn), LAST = arrows.length - 1;
  function setLine(l, x1, y1, x2, y2) { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); }
  function pos(g, x, y) { g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); }
  // t: 0 = starting materials, 1 = products. The atoms wait until .1 while the arrows fade.
  function react(t) {
    var m = easeQ(clamp((t - .1) / .9, 0, 1)), s = 1 - 2 * m; // m .5 = transition state; s: the umbrella, +1 to -1
    var ox = OX + 160 * (1 - (1 - m) * (1 - m)), bx = BX + 160 * m * m, L = 78;
    // The three hydrogens lean away from the leaving group and flip to the other side: one up, one behind, one in front.
    var H = [[-.42 * s, -.92], [-.82 * s - .3 * (1 - s * s), .44], [-.3 * s + .12 * (1 - s * s), .86]].map(function (v) { return [v[0] * L, v[1] * L]; });
    var top = H[0], back = H[1], front = H[2];
    setLine(S.h1, 0, 0, top[0], top[1]); pos(S.ha, top[0] * 1.38, top[1] * 1.3);
    setLine(S.hash, 0, 0, back[0] * .82, back[1] * .82); pos(S.hb, back[0] * 1.32, back[1] * 1.3);
    var fx = front[0] * .82, fy = front[1] * .82, nl = Math.hypot(fx, fy) || 1, nx = -fy / nl * 7, ny = fx / nl * 7;
    S.wedge.setAttribute('points', '0,0 ' + (fx + nx).toFixed(1) + ',' + (fy + ny).toFixed(1) + ' ' + (fx - nx).toFixed(1) + ',' + (fy - ny).toFixed(1));
    pos(S.hc, front[0] * 1.3, front[1] * 1.3); pos(S.o, ox, 0); pos(S.br, bx, 0);
    setLine(S.co, -21, 0, ox + 21, 0); setLine(S.cbr, 17, 0, bx - 21, 0);
    S.co.style.opacity = m < .25 ? 0 : 1; S.co.style.strokeDasharray = m < .75 ? '7 9' : 'none';
    S.cbr.style.opacity = m > .75 ? 0 : 1; S.cbr.style.strokeDasharray = m > .25 ? '7 9' : 'none';
    S.ts.style.opacity = clamp(1 - Math.abs(m - .5) * 4, 0, 1);
    S.oq.style.opacity = S.lp.style.opacity = m < .25 ? 1 : 0; S.brq.style.opacity = m > .75 ? 1 : 0;
    arrows.forEach(function (a) { a.style.opacity = 1 - clamp(t / .16, 0, 1); });
  }

  // What can be touched, and the two arrows that finish the mechanism.
  var SPOT = { o: [OX, -6, 50], c: [0, 0, 32], bond: [60, 0, 27], br: [BX + 4, 0, 34], ha: [-45, -93, 24], hb: [-84, 45, 24], hc: [-30, 87, 24] };
  var STEPS = [
    { from: 'o', to: 'c', d: 'M-240 -32C-196 -112 -80 -108 -24 -24', at: [OX + 8, -22, 16], ask: 'This reaction is missing its curly arrows. Drag from the <b>lone pair on oxygen</b> to the <b>carbon</b>.', tap: 'Good start. Now tap where those electrons go.' },
    { from: 'bond', to: 'br', d: 'M58 -8C62 -62 104 -68 111 -26', at: [57, 0, 24], ask: 'Yes. But carbon can only hold four bonds, so one has to break. Drag from the <b>C–Br bond</b> to the <b>bromine</b>.', tap: 'Good start. Now tap where those electrons go.' }
  ];
  var step = 0, from = null, busy = false, down = null, raf = 0;
  function tell(h) { say.innerHTML = '<span>' + h + '</span>'; }
  function wrongStart(n) {
    if (step === 0) return n === 'br' ? 'Bromine has lone pairs too, but it’s about to leave. Start from the <b>lone pair on oxygen</b>.' : 'Curly arrows start where the electrons are. Look for the <b>two red dots on oxygen</b>.';
    return n === 'o' ? 'That arrow is already drawn. Now the <b>C–Br bond</b> has to break: start from the middle of that line.' : 'This time the electrons are in the bond. Start from the middle of the <b>line between C and Br</b>.';
  }
  function wrongEnd(n) {
    if (step === 0) return n === 'br' || n === 'bond' ? 'Not there. Bromine pulls electrons away from carbon, so the <b>carbon</b> is the atom hydroxide attacks.' : n && n[0] === 'h' ? 'Hydroxide can take a hydrogen in other reactions. Here it attacks the <b>carbon</b>.' : 'An arrow has to end on an atom or a bond. Finish it on the <b>carbon</b>.';
    return n === 'c' ? 'Then carbon would keep the electrons. Bromine holds them better, so finish on the <b>bromine</b>.' : 'The electrons leave with bromine. Finish the arrow on <b>Br</b>.';
  }
  function near(p) { var best = null, bd = 1; Object.keys(SPOT).forEach(function (k) { var s = SPOT[k], d = Math.hypot(p.x - s[0], p.y - s[1]) / s[2]; if (d < bd) { bd = d; best = k; } }); return best; }
  function point(e) { return new DOMPoint(e.clientX, e.clientY).matrixTransform(sn.getScreenCTM().inverse()); }
  function arrow(i, d) { arrows[i].setAttribute('d', d || 'M0 0'); arrows[i].style.display = d ? '' : 'none'; }
  function drop() { from = null; down = null; sn.classList.remove('drag'); if (step <= LAST) arrow(step, ''); }
  function mark() { var s = STEPS[step]; S.from.style.opacity = s ? 1 : 0; if (s) { S.from.setAttribute('cx', s.at[0]); S.from.setAttribute('cy', s.at[1]); S.from.setAttribute('rx', s.at[2]); S.from.setAttribute('ry', 9); } }
  function commit() {
    from = null; down = null; sn.classList.remove('drag'); arrow(step, STEPS[step].d); step++; mark();
    if (step <= LAST) tell(STEPS[step].ask); else play();
  }
  function finish(n) { if (n === STEPS[step].to) commit(); else { drop(); tell(wrongEnd(n)); } }
  function play() {
    busy = true; sn.classList.add('done'); show.textContent = 'Start again';
    tell('Hydroxide attacks from the back, bromide leaves, and the molecule turns inside out.');
    var end = function () { busy = false; react(1); tell('<b>You made methanol.</b> That was a whole S<sub>N</sub>2 mechanism, and it’s how Bondline works: draw it, then watch it happen.'); };
    if (reduce) return end();
    var t0 = performance.now();
    raf = requestAnimationFrame(function tick(t) { var k = clamp((t - t0) / 3200, 0, 1); react(k); if (k < 1) raf = requestAnimationFrame(tick); else end(); });
  }
  function reset() { cancelAnimationFrame(raf); busy = false; step = 0; from = down = null; sn.classList.remove('done', 'drag'); show.textContent = 'Draw it for me'; arrows.forEach(function (a, i) { arrow(i, ''); }); react(0); mark(); tell(STEPS[0].ask); }

  sn.addEventListener('pointerdown', function (e) {
    if (busy || step > LAST || e.button) return;
    var p = point(e), n = near(p); if (!n) { if (from) { drop(); tell(STEPS[step].ask); } return; }
    e.preventDefault(); hero.classList.remove('lp-wait');
    if (from) { finish(n); return; }                                   // second tap
    if (n !== STEPS[step].from) { tell(wrongStart(n)); return; }
    from = n; down = p; sn.classList.add('drag'); try { sn.setPointerCapture(e.pointerId); } catch (x) {}
  });
  sn.addEventListener('pointermove', function (e) {
    if (!from) return; var a = STEPS[step].at, p = point(e), d = Math.hypot(p.x - a[0], p.y - a[1]);
    if (d < 24) return arrow(step, '');
    arrow(step, 'M' + a[0] + ' ' + (a[1] - 6) + 'Q' + ((a[0] + p.x) / 2).toFixed(1) + ' ' + (Math.min(a[1], p.y) - Math.min(90, d * .5)).toFixed(1) + ' ' + p.x.toFixed(1) + ' ' + p.y.toFixed(1));
  });
  sn.addEventListener('pointerup', function (e) {
    if (!from || !down) return; var p = point(e), tap = Math.hypot(p.x - down.x, p.y - down.y) < 14; down = null;
    if (tap) { arrow(step, ''); tell(STEPS[step].tap); } else finish(near(p));
  });
  sn.addEventListener('pointercancel', drop);
  show.addEventListener('click', function () {
    hero.classList.remove('lp-wait');
    if (step > LAST) return reset();
    if (busy) return; drop(); busy = true;
    (function next() { commit(); if (step <= LAST) { busy = true; setTimeout(next, reduce ? 0 : 1600); } })();
  });
  reset(); hero.classList.add('lp-wait');
})();
