/* Bondline practical exam: the apparatus. Each bench draws itself into an element and keeps its state in a plain object, so a paper can be
   saved and picked up again. Nothing on a bench tells you a reading: you read the scale yourself, as in the exam.
   BLBench[type](el, st, def, save) → {stop()} */
(function () {
  'use strict';
  var B = window.BLBench = {}, esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function cv(el, w, h) { var c = el, d = Math.min(2, window.devicePixelRatio || 1); c.width = w * d; c.height = h * d; c.style.width = '100%'; c.style.maxWidth = w + 'px'; var x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); return x; }
  function mix(a, b, t) { t = Math.max(0, Math.min(1, t)); return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
  function css(c, a) { return 'rgba(' + c.slice(0, 3).map(Math.round).join(',') + ',' + (a == null ? c[3] == null ? 1 : c[3] : a) + ')'; }
  function near(v, s) { return v + (Math.random() + Math.random() - 1) * s; }
  function msg(el, t) { var m = el.querySelector('.bn-msg'); if (m) m.textContent = t; }

  // ---------- burette ----------
  function burScale(x, X, Y, W, HH, v, liq) { // a close-up of the scale round the meniscus, 1.4 cm³ tall
    x.save(); x.beginPath(); x.rect(X, Y, W, HH); x.clip(); x.fillStyle = '#fff'; x.fillRect(X, Y, W, HH); var span = 1.4, top = v - .62, y = function (q) { return Y + (q - top) / span * HH; }, L = X + W * .3, R = X + W * .78;
    x.fillStyle = '#eef3f8'; x.fillRect(L, Y, R - L, HH); var ym = y(v), dip = 9;
    x.fillStyle = css(liq, Math.max(.35, liq[3])); x.beginPath(); x.moveTo(L, ym - dip); x.quadraticCurveTo((L + R) / 2, ym + dip, R, ym - dip); x.lineTo(R, Y + HH); x.lineTo(L, Y + HH); x.fill(); x.strokeStyle = 'rgba(20,32,50,.75)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(L, ym - dip); x.quadraticCurveTo((L + R) / 2, ym + dip, R, ym - dip); x.stroke();
    x.strokeStyle = '#9fb0c4'; x.lineWidth = 2; x.beginPath(); x.moveTo(L, Y); x.lineTo(L, Y + HH); x.moveTo(R, Y); x.lineTo(R, Y + HH); x.stroke(); x.fillStyle = '#182334'; x.strokeStyle = '#182334'; x.font = '600 17px "Bricolage Grotesque",sans-serif'; x.textBaseline = 'middle';
    for (var k = Math.ceil(Math.max(0, top) * 10 - 1e-6); k <= (top + span) * 10 && k <= 500; k++) { var yy = y(k / 10), big = k % 10 === 0, mid = k % 5 === 0; x.strokeStyle = yy > ym + 2 && liq[3] > .8 ? '#fff' : '#182334'; x.lineWidth = big ? 2.2 : 1.3; x.beginPath(); x.moveTo(L, yy); x.lineTo(L + (R - L) * (big ? .62 : mid ? .46 : .3), yy); x.stroke(); if (big) x.fillText(String(k / 10), X + W * .1, yy); }
    x.restore(); x.strokeStyle = '#c6d1de'; x.lineWidth = 1; x.strokeRect(X + .5, Y + .5, W - 1, HH - 1);
  }
  B.titration = function (el, st, def, save) {
    if (st.v == null) { st.v = null; st.runs = st.runs || []; st.f = null; }
    el.innerHTML = '<canvas class="bn-c" role="img" aria-label="Burette, flask and a close-up of the burette scale"></canvas><p class="bn-msg" aria-live="polite"></p><div class="bn-b"><button data-a="fill">Fill the burette</button><button data-a="flask">' + esc(def.flaskBtn) + '</button>' + (def.late ? '<button data-a="late">' + esc(def.late) + '</button>' : '') + '</div><div class="bn-b tap"><button data-h="fast">Open the tap</button><button data-h="slow">Slowly</button><button data-a="drop">One drop</button></div><p class="bn-n">Hold a tap button to run it. The box on the right is the burette scale close up: read the bottom of the meniscus.</p>';
    var c = el.querySelector('canvas'), W = 420, H = 380, x = cv(c, W, H), run = 0, last = 0, raf = 0, sw = 0, fall = 0;
    function col() { return st.f ? def.colour(st.f.v / st.f.ve, st.f) : null; }
    function draw() {
      x.clearRect(0, 0, W, H); x.fillStyle = '#f7f9fc'; x.fillRect(0, 0, W, H); x.fillStyle = '#dfe5ec'; x.fillRect(0, H - 26, W, 26); x.fillStyle = '#59677a'; x.fillRect(44, 24, 7, H - 50); x.fillRect(24, H - 32, 120, 8); x.fillRect(48, 86, 74, 6);
      x.fillStyle = '#eef3f8'; x.fillRect(112, 14, 16, 206); if (st.v != null) { var y0 = 16 + 200 * st.v / 50; x.fillStyle = css(def.liq, Math.max(.35, def.liq[3])); x.fillRect(113, y0, 14, 220 - y0); } x.strokeStyle = '#9fb0c4'; x.lineWidth = 1.4; x.strokeRect(112, 14, 16, 206); x.strokeStyle = '#6b7a8e'; x.lineWidth = 1; for (var i = 0; i <= 10; i++) { x.beginPath(); x.moveTo(112, 16 + i * 20); x.lineTo(119, 16 + i * 20); x.stroke(); }
      x.fillStyle = '#7a8aa0'; x.fillRect(108, 220, 24, 8); x.fillRect(118, 228, 4, 18); if (run || fall) { x.fillStyle = css(def.liq, .9); if (run > .5) x.fillRect(119, 246, 2, 34); else { x.beginPath(); x.arc(120, 250 + fall * 40, 2.4, 0, 7); x.fill(); } }
      var fy = 272, cx = 120, a = Math.sin(sw) * 2.5; x.save(); x.translate(cx + a, fy); x.beginPath(); x.moveTo(-11, 0); x.lineTo(-11, 22); x.lineTo(-44, 74); x.quadraticCurveTo(-47, 82, -38, 82); x.lineTo(38, 82); x.quadraticCurveTo(47, 82, 44, 74); x.lineTo(11, 22); x.lineTo(11, 0);
      if (st.f) { var cc = col(); x.save(); x.clip(); x.fillStyle = css(cc); var lv = 52 - Math.min(16, st.f.v * .55); x.fillRect(-60, lv, 120, 60); if (run && def.flash) { x.fillStyle = css(def.flash, .55); x.beginPath(); x.ellipse(0, lv + 5, 12, 6, 0, 0, 7); x.fill(); } x.restore(); } x.strokeStyle = '#8fa1b6'; x.lineWidth = 2; x.stroke(); x.restore(); x.fillStyle = '#fff'; x.fillRect(72, H - 28, 100, 5);
      if (st.v != null) burScale(x, 216, 24, 186, 232, st.v, def.liq); else { x.fillStyle = '#5a6878'; x.font = '15px "Bricolage Grotesque",sans-serif'; x.textBaseline = 'alphabetic'; x.fillText('The burette is empty.', 232, 130); }
      x.fillStyle = '#5a6878'; x.font = '14px "Bricolage Grotesque",sans-serif'; x.textBaseline = 'alphabetic'; x.fillText(st.f ? 'Flask on a white tile' : 'No flask yet', 216, 290); if (st.f) { x.fillStyle = css(mix([255, 255, 255, 1], col(), 1)); x.strokeStyle = '#c6d1de'; x.fillStyle = '#fff'; x.fillRect(216, 300, 186, 34); x.fillStyle = css(col()); x.fillRect(216, 300, 186, 34); x.strokeRect(216.5, 300.5, 185, 33); }
    }
    function add(d) { if (st.v == null) { msg(el, 'Fill the burette first.'); return false; } if (st.v + d > 50.4) { msg(el, 'The burette has run past its scale. Refill it and start this titration again.'); run = 0; return false; } st.v += d; if (st.f) { st.f.v += d; } return true; }
    function loop(t) { raf = 0; var dt = Math.min(.05, (t - (last || t)) / 1000); last = t; if (run) add(run * dt); if (fall) { fall += dt * 3; if (fall >= 1) fall = 0; } sw += dt * (run || fall ? 14 : 0); draw(); if (run || fall) raf = requestAnimationFrame(loop); else { last = 0; end(); } }
    function go() { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }
    function end() { if (st.f) { var r = st.runs[st.runs.length - 1]; if (r) { r.v = +st.f.v.toFixed(3); r.end = +st.v.toFixed(3); } } save(); }
    el.onclick = function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
      if (a === 'fill') { st.v = +(Math.round(Math.random() * 38) * .05).toFixed(2); if (st.f && st.f.v > 0) { st.f = null; msg(el, 'Refilled. That titration was not finished, so take a fresh flask.'); } else msg(el, 'Filled and the funnel removed. Read the scale before you start.'); }
      if (a === 'flask') { st.f = { v: 0, ve: near(def.ve, .035), late: 0 }; st.runs.push({ start: st.v, v: 0, ve: st.f.ve }); msg(el, def.flaskMsg); }
      if (a === 'late') { if (!st.f) msg(el, 'You need a flask first.'); else { st.f.late = st.f.v / st.f.ve < .8 ? 2 : 1; msg(el, st.f.late === 2 ? 'Starch added while there was still a lot of iodine. The end point will be slow to show.' : 'Starch added.'); } }
      if (a === 'drop') { if (st.f && st.runs.length && st.runs[st.runs.length - 1].v === 0) st.runs[st.runs.length - 1].start = st.v; if (add(.05)) { fall = .01; go(); } }
      draw(); save();
    };
    function hold(e) { var b = e.target.closest && e.target.closest('[data-h]'); if (!b) return; e.preventDefault(); if (st.v == null) return msg(el, 'Fill the burette first.'); if (st.f && st.runs.length && st.runs[st.runs.length - 1].v === 0) st.runs[st.runs.length - 1].start = st.v; run = b.dataset.h === 'fast' ? 2.6 : .28; b.classList.add('on'); go(); }
    function off() { if (!run) return; run = 0; el.querySelectorAll('.on').forEach(function (b) { b.classList.remove('on'); }); }
    el.addEventListener('pointerdown', hold); addEventListener('pointerup', off); addEventListener('pointercancel', off); addEventListener('blur', off);
    el.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) hold(e); }); el.addEventListener('keyup', off); el.addEventListener('contextmenu', function (e) { if (e.target.closest('[data-h]')) e.preventDefault(); });
    draw(); return { stop: function () { off(); cancelAnimationFrame(raf); removeEventListener('pointerup', off); removeEventListener('pointercancel', off); removeEventListener('blur', off); el.removeEventListener('pointerdown', hold); el.onclick = null; } };
  };

  // ---------- thermometer in a cup ----------
  B.thermo = function (el, st, def, save) {
    if (st.t == null) { st.t = 0; st.add = null; st.n = {}; }
    el.innerHTML = '<canvas class="bn-c" role="img" aria-label="Plastic cup with a thermometer, a clock and a close-up of the thermometer scale"></canvas><p class="bn-msg" aria-live="polite"></p><div class="bn-b"><button data-a="next">Stir and wait ½ minute</button><button data-a="add">' + esc(def.addBtn) + '</button><button data-a="reset">Start again with fresh solution</button></div><p class="bn-n">Each press moves the clock on by half a minute, so you don’t have to sit and wait. Read the thermometer to the nearest 0.5 °C.</p>';
    var W = 420, H = 330, x = cv(el.querySelector('canvas'), W, H);
    function temp(t) { var T = def.T0; if (st.add != null && t > st.add) { var d = t - st.add; T = def.T0 + def.dT * (1 - Math.exp(-d * 3.4)) * Math.exp(-def.k * d); } if (st.n[t] == null) st.n[t] = (Math.random() - .5) * .35; return T + st.n[t]; }
    function draw() {
      var T = temp(st.t); x.fillStyle = '#f7f9fc'; x.fillRect(0, 0, W, H); x.fillStyle = '#dfe5ec'; x.fillRect(0, H - 24, W, 24); x.fillStyle = css(st.add == null ? def.c0 : def.c1); x.beginPath(); x.moveTo(54, 190); x.lineTo(62, 294); x.lineTo(138, 294); x.lineTo(146, 190); x.fill(); x.strokeStyle = '#c3ccd8'; x.lineWidth = 7; x.beginPath(); x.moveTo(46, 150); x.lineTo(58, 300); x.lineTo(142, 300); x.lineTo(154, 150); x.stroke();
      x.strokeStyle = '#b9c5d3'; x.lineWidth = 8; x.beginPath(); x.moveTo(104, 20); x.lineTo(104, 276); x.stroke(); x.strokeStyle = '#d33f49'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(104, 276); x.lineTo(104, 250 - T * 2.1); x.stroke(); x.fillStyle = '#d33f49'; x.beginPath(); x.arc(104, 278, 6, 0, 7); x.fill();
      x.fillStyle = '#121a24'; x.font = '700 30px "Bricolage Grotesque",sans-serif'; x.textBaseline = 'alphabetic'; x.fillText(Math.floor(st.t) + ':' + (st.t % 1 ? '30' : '00'), 178, 54); x.font = '13px "Bricolage Grotesque",sans-serif'; x.fillStyle = '#5a6878'; x.fillText('minutes', 178, 74);
      var X = 270, Y = 20, w = 130, h = 280, sp = 9, lo = T - 4.6, y = function (q) { return Y + h - (q - lo) / sp * h; }; x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.fillStyle = '#fff'; x.fillRect(X, Y, w, h); x.fillStyle = '#eef3f8'; x.fillRect(X + 62, Y, 22, h); x.fillStyle = '#d33f49'; x.fillRect(X + 69, y(T), 8, h); x.fillStyle = '#182334'; x.strokeStyle = '#182334'; x.font = '600 16px "Bricolage Grotesque",sans-serif'; x.textBaseline = 'middle';
      for (var k = Math.ceil(lo); k <= lo + sp; k++) { var b = k % 5 === 0; x.lineWidth = b ? 2 : 1.2; x.beginPath(); x.moveTo(X + 84, y(k)); x.lineTo(X + (b ? 112 : 102), y(k)); x.stroke(); if (k % 5 === 0) x.fillText(String(k), X + 22, y(k)); } x.restore(); x.strokeStyle = '#c6d1de'; x.lineWidth = 1; x.strokeRect(X + .5, Y + .5, w - 1, h - 1);
    }
    el.onclick = function (e) { var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
      if (a === 'next') { if (st.t >= 12) msg(el, 'That’s long enough. Use the readings you have.'); else { st.t += .5; msg(el, ''); } }
      if (a === 'add') { if (st.add != null) msg(el, 'You’ve already added it.'); else { st.add = st.t; msg(el, 'Added at ' + st.t + ' minutes. Keep stirring.'); } }
      if (a === 'reset') { st.t = 0; st.add = null; st.n = {}; msg(el, 'Fresh solution measured into a clean, dry cup.'); }
      draw(); save(); };
    draw(); return { stop: function () { el.onclick = null; } };
  };

  // ---------- crucible and balance ----------
  B.balance = function (el, st, def, save) {
    if (!st.m) { st.m = +(16 + Math.random() * 6).toFixed(3); st.s = 0; st.w = 0; st.h = 0; st.on = 1; st.hot = 0; }
    el.innerHTML = '<canvas class="bn-c" role="img" aria-label="Crucible on a balance"></canvas><p class="bn-msg" aria-live="polite"></p><div class="bn-b"><button data-a="solid">Add the sample to the crucible</button><button data-a="heat">Heat for 2 minutes</button><button data-a="cool">Cool and put on the balance</button><button data-a="reset">Clean crucible, start again</button></div><p class="bn-n">The balance shows the mass of everything on it, to 0.01 g.</p>';
    var W = 420, H = 300, x = cv(el.querySelector('canvas'), W, H);
    function mass() { return st.m + st.s * (1 - def.wf * (1 - Math.pow(.13, st.h))); }
    function draw() { x.fillStyle = '#f7f9fc'; x.fillRect(0, 0, W, H); x.fillStyle = '#dfe5ec'; x.fillRect(0, H - 24, W, 24);
      x.fillStyle = '#39465a'; x.fillRect(236, 190, 160, 86); x.fillStyle = '#cfd8e3'; x.fillRect(250, 180, 132, 10); x.fillStyle = '#0d1a2b'; x.fillRect(256, 214, 120, 40); x.fillStyle = '#7fe3a2'; x.font = '700 24px "JetBrains Mono",monospace'; x.textAlign = 'right'; x.textBaseline = 'middle'; x.fillText(st.on ? mass().toFixed(2) + ' g' : '0.00 g', 370, 235); x.textAlign = 'left';
      var cx = st.on ? 316 : 100, y = st.on ? 180 : 176; if (!st.on) { x.strokeStyle = '#59677a'; x.lineWidth = 4; x.beginPath(); x.moveTo(50, 276); x.lineTo(62, 178); x.moveTo(150, 276); x.lineTo(138, 178); x.moveTo(56, 178); x.lineTo(144, 178); x.stroke(); x.fillStyle = '#59677a'; x.fillRect(92, 236, 16, 40); if (st.hot) { x.fillStyle = 'rgba(76,134,255,.75)'; x.beginPath(); x.moveTo(90, 236); x.quadraticCurveTo(100, 176, 110, 236); x.fill(); } }
      x.fillStyle = '#fff'; x.strokeStyle = '#8fa1b6'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - 30, y - 42); x.lineTo(cx - 18, y - 2); x.lineTo(cx + 18, y - 2); x.lineTo(cx + 30, y - 42); x.closePath(); x.fill(); x.stroke(); if (st.s) { x.fillStyle = css(mix(def.c0, def.c1, 1 - Math.pow(.13, st.h))); x.beginPath(); x.moveTo(cx - 25, y - 26); x.quadraticCurveTo(cx, y - 36, cx + 25, y - 26); x.lineTo(cx + 18, y - 4); x.lineTo(cx - 18, y - 4); x.fill(); } }
    el.onclick = function (e) { var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
      if (a === 'solid') { if (st.s) msg(el, 'The sample is already in.'); else { st.s = +(def.mass + Math.random() * .3).toFixed(3); msg(el, 'All of the sample is in the crucible.'); } }
      if (a === 'heat') { if (!st.s) msg(el, 'Add the sample first.'); else { st.on = 0; st.hot = 1; st.h++; msg(el, st.h === 1 ? 'Heated gently at first, then strongly. Steam comes off.' : 'Heated again. ' + (st.h < 3 ? 'A little more steam.' : 'No more steam to see.')); } }
      if (a === 'cool') { st.on = 1; st.hot = 0; msg(el, 'Cooled to room temperature.'); }
      if (a === 'reset') { st.m = 0; B.balance(el, st, def, save); return save(); }
      draw(); save(); };
    draw(); return { stop: function () { el.onclick = null; } };
  };

  // ---------- disappearing cross ----------
  B.cross = function (el, st, def, save) {
    if (st.v == null) { st.v = 50; st.t = 0; st.go = 0; st.log = []; }
    el.innerHTML = '<canvas class="bn-c" role="img" aria-label="Beaker over a printed cross, seen from above, with a stopwatch"></canvas><p class="bn-msg" aria-live="polite"></p><label class="bn-l">Volume of FA 5 / cm³ <input type="number" min="10" max="50" step="5" value="' + st.v + '"></label><div class="bn-b"><button data-a="mix">Add the acid and start the clock</button><button data-a="stop">Stop the clock</button></div><p class="bn-n">Water makes the total up to 50 cm³. The clock runs four times faster than real life, so watch closely.</p>';
    var W = 420, H = 270, x = cv(el.querySelector('canvas'), W, H), raf = 0, last = 0, inp = el.querySelector('input');
    function draw() { var f = st.go ? Math.min(1.25, st.t / st.te) : 0; x.fillStyle = '#f7f9fc'; x.fillRect(0, 0, W, H); x.save(); x.beginPath(); x.arc(130, 135, 108, 0, 7); x.clip(); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.strokeStyle = '#111'; x.lineWidth = 13; x.beginPath(); x.moveTo(92, 97); x.lineTo(168, 173); x.moveTo(168, 97); x.lineTo(92, 173); x.stroke(); x.fillStyle = 'rgba(247,240,196,' + (f <= 0 ? .12 : Math.min(.995, .12 + .88 * Math.pow(f, 1.7))) + ')'; x.fillRect(0, 0, W, H); x.restore(); x.strokeStyle = '#8fa1b6'; x.lineWidth = 4; x.beginPath(); x.arc(130, 135, 108, 0, 7); x.stroke(); x.fillStyle = '#121a24'; x.font = '700 40px "Bricolage Grotesque",sans-serif'; x.textBaseline = 'alphabetic'; var s = Math.floor(st.t); x.fillText(Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2), 276, 140); x.fillStyle = '#5a6878'; x.font = '14px "Bricolage Grotesque",sans-serif'; x.fillText('min : s', 276, 164); }
    function loop(t) { raf = 0; if (st.go !== 1) return; var dt = Math.min(.1, (t - (last || t)) / 1000); last = t; st.t += dt * 4; draw(); if (st.t > 400) { st.go = 2; return; } raf = requestAnimationFrame(loop); }
    el.onclick = function (e) { var b = e.target.closest('[data-a]'); if (!b) return;
      if (b.dataset.a === 'mix') { var v = Math.round(+inp.value); if (!(v >= 10 && v <= 50)) return msg(el, 'Use between 10 and 50 cm³ of FA 5.'); st.v = v; st.te = near(def.K / v, def.K / v * .025); st.t = 0; st.go = 1; last = 0; msg(el, v + ' cm³ of FA 5 and ' + (50 - v) + ' cm³ of water. Stop the clock when you can’t see the cross.'); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
      else if (st.go === 1) { st.go = 2; st.log.push([st.v, +st.t.toFixed(1), +st.te.toFixed(1)]); msg(el, 'Stopped. Write the time in your table.'); draw(); save(); } };
    if (st.go === 1) { st.go = 0; st.t = 0; } draw(); return { stop: function () { cancelAnimationFrame(raf); el.onclick = null; } };
  };

  // ---------- test-tubes ----------
  var C = { white: [246, 247, 250], cream: [243, 234, 196], yellow: [240, 219, 110], blue: [150, 200, 232], deep: [36, 60, 170], green: [130, 175, 140], greyg: [142, 164, 146], dgreen: [44, 110, 72], brown: [156, 84, 44], off: [235, 224, 204], pk: [170, 40, 140] }, CLR = [232, 240, 247, .55];
  B.SALT = { // cation: solution colour, [NaOH drops], [NaOH excess], [NH3 drops], [NH3 excess]. Each is [precipitate, liquid, words]
    'Mg2+': { c: 0, a: ['white'], b: ['white'], d: ['white'], e: ['white'] }, 'Al3+': { c: 0, a: ['white'], b: [0], d: ['white'], e: ['white'] }, 'Zn2+': { c: 0, a: ['white'], b: [0], d: ['white'], e: [0] }, 'Ca2+': { c: 0, a: ['white'], b: ['white'], d: [0], e: [0] },
    'Cu2+': { c: 'blue', a: ['blue'], b: ['blue'], d: ['blue'], e: [0, 'deep'] }, 'Fe2+': { c: 'pgreen', a: ['green', 0, 1], b: ['green', 0, 1], d: ['green', 0, 1], e: ['green', 0, 1] }, 'Fe3+': { c: 'pyellow', a: ['brown'], b: ['brown'], d: ['brown'], e: ['brown'] }, 'Cr3+': { c: 'dgreen', a: ['greyg'], b: [0, 'dgreen'], d: ['greyg'], e: ['greyg'] }, 'Mn2+': { c: 'ppink', a: ['off', 0, 1], b: ['off', 0, 1], d: ['off', 0, 1], e: ['off', 0, 1] },
    'NH4+': { c: 0, a: [0], b: [0], d: [0], e: [0] }, 'Na+': { c: 0, a: [0], b: [0], d: [0], e: [0] }, 'K+': { c: 0, a: [0], b: [0], d: [0], e: [0] } };
  var SOL = { blue: [150, 200, 232, .75], pgreen: [205, 226, 205, .7], pyellow: [226, 190, 110, .8], dgreen: [60, 120, 90, .8], ppink: [248, 236, 238, .6], deep: [36, 60, 170, .9], pk: [170, 40, 140, .85] };
  // What a tube looks like after a list of additions. One rule book for the bench and the mark scheme.
  B.look = function (salt, adds) {
    var S = B.SALT[salt[0]], an = salt[1], n = {}, r = { l: S.c ? SOL[S.c] : CLR, p: 0, turn: 0, gas: 0, lit: 0, lime: 0, w: '' }; adds.forEach(function (a) { n[a] = (n[a] || 0) + 1; }); var last = adds[adds.length - 1], acid = n.HCl || n.HNO3;
    function set(k) { r.p = k[0] ? C[k[0]] : 0; r.pn = k[0]; r.turn = k[2] || 0; if (k[0] && S.c) r.l = CLR; if (k[1]) r.l = SOL[k[1]]; }
    if (n.NaOH) { set(n.NaOH > 1 ? S.b : S.a); if (n.heat && (salt[0] === 'NH4+' || n.Al && (an === 'NO3-' || an === 'NO2-'))) { r.gas = 'NH3'; r.lit = n.litmus ? 1 : 0; } if (n.Al) r.bub = 1; }
    else if (n.NH3 && !n.AgNO3) set(n.NH3 > 1 ? S.e : S.d);
    if (n.AgNO3 && !n.NaOH) { var h = { 'Cl-': 'white', 'Br-': 'cream', 'I-': 'yellow' }[an]; if (h) { r.p = C[h]; r.pn = h; if (n.NH3) { if (an === 'Cl-') { r.p = 0; r.pn = 0; } else if (an === 'Br-') r.part = 1; } if (salt[0] === 'Cu2+' && n.NH3) r.l = SOL.deep; } else if ((an === 'CO32-' || an === 'SO32-') && !acid) { r.p = C.white; r.pn = 'white'; } }
    if (n['Ba(NO3)2'] && !n.NaOH) { if (an === 'SO42-') { r.p = C.white; r.pn = 'white'; } else if ((an === 'SO32-' || an === 'CO32-') && !acid) { r.p = C.white; r.pn = 'white'; } }
    if (acid && !n.NaOH && !n.NH3) { if (an === 'CO32-') { r.bub = 1; r.gas = 'CO2'; if (n.lime) r.lime = 1; } if (an === 'NO2-') { r.gas = 'NO2'; r.fume = 1; } if (an === 'SO32-') r.gas = 'SO2'; }
    if (n.KMnO4) { if (an === 'SO32-' || an === 'NO2-' || salt[0] === 'Fe2+') r.dec = 1; else r.l = an === 'I-' ? [150, 84, 30, .85] : SOL.pk; }
    return r;
  };
  B.WORDS = function (r) { var w = [], cn = { white: 'white', cream: 'cream', yellow: 'yellow', blue: 'pale blue', green: 'green', greyg: 'grey-green', brown: 'red-brown', off: 'off-white' }; if (r.pn) w.push(cn[r.pn] + ' solid' + (r.turn ? ', turning brown at the top' : '') + (r.part ? ', partly gone' : '')); w.push(r.l === SOL.deep ? 'dark blue liquid' : r.l === SOL.pk ? 'purple liquid' : r.l === SOL.dgreen ? 'dark green liquid' : r.l === SOL.blue ? 'pale blue liquid' : r.l === SOL.pgreen ? 'very pale green liquid' : r.l === SOL.pyellow ? 'yellow-brown liquid' : r.l[0] === 150 && r.l[2] === 30 ? 'brown liquid' : 'colourless liquid'); if (r.bub) w.push('bubbles'); if (r.fume) w.push('brown fumes'); if (r.gas === 'SO2') w.push('sharp, choking smell'); if (r.gas === 'NH3') w.push('pungent smell'); if (r.lit) w.push('damp red litmus paper has gone blue'); if (r.lime) w.push('limewater has gone milky'); return w.join('; '); };
  var RG = [['NaOH', 'NaOH(aq), a few drops'], ['NH3', 'NH₃(aq), a few drops'], ['HCl', 'Dilute HCl'], ['HNO3', 'Dilute HNO₃'], ['AgNO3', 'AgNO₃(aq)'], ['Ba(NO3)2', 'Ba(NO₃)₂(aq)'], ['KMnO4', 'Acidified KMnO₄, one drop'], ['Al', 'Aluminium foil'], ['heat', 'Warm gently'], ['litmus', 'Hold damp red litmus at the mouth'], ['lime', 'Pass the gas into limewater']];
  B.tubes = function (el, st, def, save) {
    if (!st.s) { st.s = def.salts[0].id; st.a = []; }
    el.innerHTML = '<div class="bn-s" role="group" aria-label="Sample">' + def.salts.map(function (s) { return '<button data-s="' + s.id + '">' + s.id + '</button>'; }).join('') + '<button data-a="new">Fresh portion</button></div><canvas class="bn-c" role="img" aria-label="Test-tube"></canvas><p class="bn-say" hidden></p><p class="bn-h"></p><div class="bn-g">' + RG.map(function (r) { return '<button data-r="' + r[0] + '">' + r[1] + '</button>'; }).join('') + '</div><p class="bn-n">Press an alkali twice for an excess. <button class="bn-t" data-a="say">Describe the colours</button> (for anyone who finds them hard to tell apart)</p>';
    var W = 420, H = 250, x = cv(el.querySelector('canvas'), W, H), raf = 0, t0 = 0;
    function salt() { return def.salts.filter(function (s) { return s.id === st.s; })[0].salt; }
    function draw(t) { raf = 0; var r = B.look(salt(), st.a), lvl = 128 - Math.min(40, st.a.length * 9), bot = 214; x.fillStyle = '#f7f9fc'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; x.fillRect(130, 6, 160, 238); x.strokeStyle = '#e3e9f0'; x.strokeRect(130.5, 6.5, 159, 237); x.save(); x.beginPath(); x.moveTo(188, 26); x.lineTo(188, 204); x.arc(210, 204, 22, Math.PI, 0, true); x.lineTo(232, 26); x.closePath(); x.clip(); x.fillStyle = css(r.dec ? CLR : r.l); x.fillRect(180, lvl, 60, 120);
      if (r.p) { var h = r.part ? 26 : 58; x.fillStyle = css(r.p, .96); x.beginPath(); x.moveTo(180, bot - h + 12); for (var i = 0; i <= 12; i++) x.lineTo(180 + i * 5, bot - h + 12 + Math.sin(i * 1.7) * 3); x.lineTo(240, 240); x.lineTo(180, 240); x.fill(); x.fillStyle = css(r.p, .4); x.fillRect(180, lvl + 6, 60, 120); if (r.turn) { x.fillStyle = css(C.brown, .75); x.fillRect(180, lvl, 60, 11); } }
      if (r.fume) { x.fillStyle = 'rgba(176,96,30,.4)'; x.fillRect(180, 30, 60, lvl - 30); } if (r.bub) { x.strokeStyle = 'rgba(90,110,140,.8)'; x.lineWidth = 1.3; for (i = 0; i < 16; i++) { var u = ((t || 0) / 900 + i * .37) % 1; x.beginPath(); x.arc(192 + (i * 29) % 36, bot - u * (bot - lvl), 1.6 + (i % 3), 0, 7); x.stroke(); } } x.restore();
      x.strokeStyle = '#8fa1b6'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(184, 22); x.lineTo(188, 26); x.lineTo(188, 204); x.arc(210, 204, 22, Math.PI, 0, true); x.lineTo(232, 26); x.lineTo(236, 22); x.stroke();
      if (st.a.indexOf('litmus') >= 0) { x.fillStyle = r.lit ? '#4a63c8' : '#d8707c'; x.save(); x.translate(236, 18); x.rotate(.5); x.fillRect(0, -6, 60, 12); x.restore(); } if (st.a.indexOf('lime') >= 0) { x.fillStyle = r.lime ? 'rgba(236,238,242,1)' : 'rgba(224,236,246,.6)'; x.fillRect(316, 150, 34, 74); x.strokeStyle = '#8fa1b6'; x.strokeRect(316, 130, 34, 95); x.beginPath(); x.moveTo(214, 14); x.lineTo(333, 14); x.lineTo(333, 200); x.stroke(); } if (st.a.indexOf('heat') >= 0) { x.fillStyle = 'rgba(76,134,255,.6)'; x.beginPath(); x.moveTo(200, 246); x.quadraticCurveTo(210, 222, 220, 246); x.fill(); }
      if (r.bub) raf = requestAnimationFrame(draw); }
    function ui() { el.querySelectorAll('[data-s]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.s === st.s); }); var nm = {}; RG.forEach(function (q) { nm[q[0]] = q[1]; }); var seen = {}; el.querySelector('.bn-h').textContent = st.a.length ? st.s + ' + ' + st.a.map(function (a) { seen[a] = (seen[a] || 0) + 1; return seen[a] > 1 ? 'more, to excess' : nm[a]; }).join(' + ') : 'A fresh portion of ' + st.s + ' in a clean test-tube.'; var s = el.querySelector('.bn-say'); s.hidden = !st.say; var r = B.look(salt(), st.a); s.textContent = B.WORDS(r.dec ? Object.assign({}, r, { l: CLR }) : r) + '.'; cancelAnimationFrame(raf); draw(performance.now()); }
    el.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.s) { st.s = b.dataset.s; st.a = []; } else if (b.dataset.a === 'new') st.a = []; else if (b.dataset.a === 'say') st.say = !st.say; else if (b.dataset.r) { var k = b.dataset.r, n = st.a.filter(function (q) { return q === k; }).length; if (n >= ((k === 'NaOH' || k === 'NH3') ? 2 : 1)) return; st.a.push(k); (st.log = st.log || []).push(st.s + ':' + st.a.join('+')); } ui(); save(); };
    ui(); return { stop: function () { cancelAnimationFrame(raf); el.onclick = null; } };
  };
})();
