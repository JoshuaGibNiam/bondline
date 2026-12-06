// Bondline seasonal touches (Christmas). Loaded early so the page never flashes.
// Festive decoration stays on Home, the landing page and Bondle. It never appears in lessons, quizzes
// or practice, because decorative extras make learning a little worse (the "seductive details" effect).
(function () {
  'use strict';
  var KEY = 'bondline.season';
  var root = document.documentElement;

  function inSeason(d) {
    d = d || new Date();
    var m = d.getMonth(), day = d.getDate();
    return m === 11 || (m === 0 && day <= 6); // 1 December to 6 January
  }
  function pref() { try { return localStorage.getItem(KEY) || 'auto'; } catch (e) { return 'auto'; } }
  function on() { var p = pref(); return p === 'on' || (p === 'auto' && inSeason()); }
  function apply() { if (on()) root.setAttribute('data-season', 'xmas'); else root.removeAttribute('data-season'); }
  function setPref(p) {
    try { if (p === 'auto') localStorage.removeItem(KEY); else localStorage.setItem(KEY, p); } catch (e) {}
    apply();
    try { window.dispatchEvent(new Event('bondline:season')); } catch (e) {}
  }
  apply();

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Light snowfall inside one element. Returns a stop() function.
  function snow(host, opts) {
    opts = opts || {};
    if (!host || reduce || !on()) return function () {};
    var old = host.querySelector(':scope > .season-snow');
    if (old && old._stop) old._stop();
    var cv = document.createElement('canvas');
    cv.className = 'season-snow';
    cv.setAttribute('aria-hidden', 'true');
    host.appendChild(cv);
    var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = 0, H = 0, flakes = [], raf = 0, visible = true, last = 0, stopped = false;
    var density = opts.density || 1;

    function colour() {
      var dark = getComputedStyle(root).colorScheme === 'dark';
      return dark ? '255,255,255' : '150,175,200';
    }
    var rgb = opts.rgb || colour();

    function size() {
      var r = host.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(70, Math.round((W * H) / 9000 * density));
      while (flakes.length < n) flakes.push(flake(true));
      flakes.length = n;
    }
    function flake(anywhere) {
      return {
        x: Math.random() * W, y: anywhere ? Math.random() * H : -6,
        r: 0.8 + Math.random() * 2.2, v: 10 + Math.random() * 22,
        drift: Math.random() * Math.PI * 2, a: 0.25 + Math.random() * 0.45
      };
    }
    function frame(t) {
      raf = 0;
      if (stopped || !visible || document.hidden) return;
      var dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016); last = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.drift += dt * 0.8;
        f.y += f.v * dt; f.x += Math.sin(f.drift) * 8 * dt;
        if (f.y > H + 6) { flakes[i] = flake(false); continue; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283);
        ctx.fillStyle = 'rgba(' + rgb + ',' + f.a + ')'; ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && !stopped && visible && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }

    size();
    var ro = window.ResizeObserver ? new ResizeObserver(size) : null; if (ro) ro.observe(host);
    var io = window.IntersectionObserver ? new IntersectionObserver(function (e) { visible = e[0].isIntersecting; kick(); }) : null;
    if (io) io.observe(host);
    var onVis = function () { kick(); };
    var onScheme = function () { rgb = opts.rgb || colour(); };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('bondline:appearance', onScheme);
    kick();

    function stop() {
      stopped = true; if (raf) cancelAnimationFrame(raf);
      if (ro) ro.disconnect(); if (io) io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('bondline:appearance', onScheme);
      if (cv.parentNode) cv.parentNode.removeChild(cv);
    }
    cv._stop = stop;
    return stop;
  }

  function auto() { var els = document.querySelectorAll('[data-snow]'); for (var i = 0; i < els.length; i++) snow(els[i], { density: 0.7, rgb: els[i].getAttribute('data-snow') === 'white' ? '255,255,255' : '' }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();

  window.BondlineSeason = { inSeason: inSeason, pref: pref, setPref: setPref, on: on, apply: apply, snow: snow };
})();
