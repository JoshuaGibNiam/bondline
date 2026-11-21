/* Bondline virtual lab: spectroscopy bench (north-east). Three unknown vials drawn from the ten NMR-suite compounds.
   Run IR (ATR) and mass spectra here, print the 1H NMR, then identify each unknown.
   IR peaks and MS fragments are typical textbook values; 1H NMR data come from /lab/nmr/data.js. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, S = LAB.state, H = LAB.BENCH_H;
  var NMR = {}; (window.NMR_DATA || []).forEach(function (m) { NMR[m.id] = m; });
  // [wavenumber, depth 0–1, width] and labels
  var IR = {
    ethanol: { p: [[3340, .65, 150], [2970, .45, 30], [2890, .25, 25], [1450, .2, 18], [1050, .7, 22], [880, .3, 12]], l: [[3340, 'O–H (alcohol), broad'], [2970, 'C–H'], [1050, 'C–O']] },
    ethylacetate: { p: [[2985, .3, 25], [1742, .85, 18], [1373, .35, 12], [1240, .8, 25], [1047, .55, 18]], l: [[1742, 'C=O (ester)'], [1240, 'C–O (ester)'], [2985, 'C–H']] },
    butanone: { p: [[2980, .35, 30], [1715, .9, 18], [1365, .35, 12], [1170, .4, 15]], l: [[1715, 'C=O (ketone)'], [2980, 'C–H']] },
    chloropropane: { p: [[2975, .5, 30], [1460, .3, 15], [1385, .25, 10], [1250, .3, 15], [740, .6, 20], [610, .45, 15]], l: [[2975, 'C–H'], [740, 'C–Cl']] },
    propanal: { p: [[2980, .4, 30], [2820, .25, 12], [2720, .3, 12], [1730, .9, 18], [1390, .3, 12], [1110, .25, 12]], l: [[1730, 'C=O (aldehyde)'], [2720, 'aldehyde C–H (2720 and 2820)']] },
    toluene: { p: [[3030, .3, 25], [2920, .25, 20], [1605, .3, 10], [1495, .45, 10], [1460, .3, 10], [730, .75, 12], [695, .7, 10]], l: [[3030, 'aromatic C–H (above 3000)'], [1495, 'aromatic C=C'], [730, 'ring C–H bend']] },
    propanoic: { p: [[3000, .55, 400], [1712, .9, 20], [1415, .35, 15], [1240, .55, 20], [935, .35, 25]], l: [[3000, 'O–H (acid): very broad, 2500–3300'], [1712, 'C=O (acid)'], [1240, 'C–O']] },
    bromopropane: { p: [[2965, .5, 30], [1460, .35, 15], [1250, .45, 15], [645, .6, 20], [560, .4, 15]], l: [[2965, 'C–H'], [645, 'C–Br']] },
    propan2ol: { p: [[3350, .65, 150], [2970, .5, 30], [1380, .3, 12], [1130, .6, 18], [950, .35, 12]], l: [[3350, 'O–H (alcohol), broad'], [1130, 'C–O'], [2970, 'C–H']] },
    pxylene: { p: [[3020, .3, 25], [2920, .35, 20], [1515, .55, 10], [1450, .25, 10], [795, .8, 12]], l: [[3020, 'aromatic C–H'], [1515, 'aromatic C=C'], [795, 'C–H bend (1,4-disubstituted)']] },
  };
  var MS = {
    ethanol: { M: 46, b: [[46, 22], [45, 52], [31, 100], [29, 23], [27, 24]], l: { 31: 'CH₂OH⁺ (base peak)', 45: 'M − H' } },
    ethylacetate: { M: 88, b: [[88, 10], [73, 7], [70, 13], [61, 15], [45, 18], [43, 100], [29, 25]], l: { 43: 'CH₃CO⁺ (base peak)', 61: 'CH₃COOH₂⁺' } },
    butanone: { M: 72, b: [[72, 25], [57, 8], [43, 100], [29, 16], [27, 12]], l: { 43: 'CH₃CO⁺ (base peak)', 57: 'C₂H₅CO⁺' } },
    chloropropane: { M: 78, b: [[78, 22], [80, 7], [63, 9], [65, 3], [43, 100], [41, 36], [27, 32]], l: { 43: 'C₃H₇⁺ (lost Cl)', 63: 'M − CH₃ (keeps Cl)', 78: 'M⁺ with ³⁵Cl; M+2 at 80 (3 : 1)' } },
    propanal: { M: 58, b: [[58, 70], [57, 25], [29, 100], [28, 70], [27, 40]], l: { 29: 'CHO⁺ / C₂H₅⁺ (base peak)', 57: 'M − H' } },
    toluene: { M: 92, b: [[92, 60], [91, 100], [65, 12], [63, 6], [39, 10]], l: { 91: 'C₇H₇⁺ (tropylium, base peak)', 65: 'C₅H₅⁺' } },
    propanoic: { M: 74, b: [[74, 75], [73, 45], [57, 30], [45, 60], [29, 100], [28, 85]], l: { 45: 'COOH⁺', 57: 'C₂H₅CO⁺', 29: 'C₂H₅⁺' } },
    bromopropane: { M: 122, b: [[122, 18], [124, 17], [43, 100], [41, 40], [27, 38]], l: { 43: 'C₃H₇⁺ (lost Br)', 122: 'M⁺ with ⁷⁹Br; M+2 at 124 (1 : 1)' } },
    propan2ol: { M: 60, b: [[60, 3], [59, 5], [45, 100], [43, 18], [27, 20]], l: { 45: 'CH₃CHOH⁺ (base peak)', 59: 'M − H' } },
    pxylene: { M: 106, b: [[106, 62], [105, 28], [91, 100], [77, 10]], l: { 91: 'C₇H₇⁺ (base peak)', 105: 'M − H' } },
  };
  var IDS = Object.keys(IR).filter(function (k) { return NMR[k]; });
  var vials = IDS.slice().sort(function () { return Math.random() - .5; }).slice(0, 3);
  // ---------- 3D ----------
  var g = new T.Group(); g.position.set(4.6, H, -5.62); LAB.scene.add(g);
  var irB = new T.Group(); irB.position.set(-0.85, 0, 0); g.add(irB);
  LAB.box(0.42, 0.16, 0.34, LAB.mat(0xe9edf3, { roughness: 0.4 }), 0, 0.08, 0, irB); LAB.box(0.42, 0.02, 0.34, LAB.mat(0x30384a), 0, 0.17, 0, irB);
  var crystal = LAB.mesh(new T.CylinderGeometry(0.018, 0.018, 0.004, 24), LAB.mat(0xbfe3ff, { metalness: 0.4, roughness: 0.05 }), 0.05, 0.182, 0.05, irB);
  var arm = new T.Group(); arm.position.set(0.05, 0.18, -0.08); irB.add(arm);
  LAB.box(0.03, 0.03, 0.14, LAB.mat(0x5b6474, { metalness: 0.6 }), 0, 0.12, 0.06, arm); LAB.mesh(new T.CylinderGeometry(0.006, 0.006, 0.12, 10), LAB.mat(0x9aa3ad, { metalness: 0.8 }), 0, 0.06, 0, arm);
  var tipA = LAB.mesh(new T.CylinderGeometry(0.008, 0.008, 0.04, 10), LAB.mat(0x9aa3ad, { metalness: 0.8 }), 0, 0.09, 0.13, arm);
  LAB.plane(0.2, 0.05, LAB.label([['FT-IR · ATR', 64, '#1f2a44', 800, 14]], { w: 400, h: 100, bg: '#e9edf3' }), -0.08, 0.09, 0.171, 0, irB);
  var msB = new T.Group(); msB.position.set(-0.1, 0, -0.02); g.add(msB);
  LAB.box(0.5, 0.42, 0.42, LAB.mat(0xdfe3e9, { roughness: 0.45 }), 0, 0.21, 0, msB);
  LAB.box(0.5, 0.05, 0.42, LAB.mat(0x1f5fd1, { roughness: 0.4 }), 0, 0.445, 0, msB);
  var port = LAB.mesh(new T.CylinderGeometry(0.012, 0.012, 0.03, 12), LAB.mat(0x30384a, { metalness: 0.6 }), 0.15, 0.485, 0.1, msB);
  var msLed = LAB.mesh(new T.SphereGeometry(0.008, 8, 6), new T.MeshBasicMaterial({ color: 0x2fbf7a }), -0.2, 0.38, 0.212, msB);
  LAB.plane(0.3, 0.06, LAB.label([['MASS SPECTROMETER', 54, '#1f2a44', 800, 22]], { w: 600, h: 120, bg: '#dfe3e9' }), 0, 0.3, 0.212, 0, msB);
  var mon = new T.Group(); mon.position.set(0.62, 0, -0.05); g.add(mon);
  LAB.box(0.03, 0.3, 0.03, LAB.mat(0x30384a), 0, 0.15, -0.05, mon); LAB.box(0.2, 0.012, 0.14, LAB.mat(0x30384a), 0, 0.006, -0.03, mon);
  LAB.box(0.56, 0.34, 0.025, LAB.mat(0x111522), 0, 0.42, -0.02, mon);
  var scr = PR.screen(0.53, 0.31, 1024, 600); scr.position.set(0, 0.42, -0.006); mon.add(scr);
  LAB.box(0.4, 0.015, 0.14, LAB.mat(0x222833), 0, 0.008, 0.17, mon);
  var vg = new T.Group(); vg.position.set(-0.52, 0, 0.12); g.add(vg);
  LAB.box(0.14, 0.03, 0.05, LAB.mat(0xf3f5f8), 0, 0.015, 0, vg);
  vials.forEach(function (v, i) { var b = PR.bottle(String(i + 1), 'unknown', { r: 0.011, h: 0.045, color: 0xf6f9ff, cap: 0xd33f49 }); b.position.set(-0.04 + i * 0.04, 0.03, 0); vg.add(b); });
  LAB.benchZone('spectra', 4.6, H + 0.3, -5.62, 2.4, 0.8, 0.8, 'the spectroscopy bench');
  LAB.mapMarks.push({ x: 4.6, z: -5.2, c: '#b18cff' });
  // ---------- state & panel ----------
  var E = { v: 0, mode: null, prog: 0, solved: {}, ids: {} }; LAB.spectra = E; if (/[?&]test\b/.test(location.search)) E._vials = vials;
  var root = null; function q(s) { return root && root.querySelector(s); }
  LAB.station({ id: 'spectra', name: 'Spectroscopy bench', ppe: ['coat', 'goggles'], view: { pos: [4.75, H + 0.6, -4.45], at: [4.62, H + 0.25, -5.62] }, mview: { pos: [4.3, H + 0.7, -4.35], at: [4.3, H - 0.05, -5.4] }, build: build, update: update });
  function fb(t, k) { var f = q('#sfb'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function build(el) {
    root = el;
    el.innerHTML = '<h3>Unknown vial</h3><div class="row" id="sv">' + vials.map(function (v, i) { return '<button class="b" data-v="' + i + '">Vial ' + (i + 1) + (E.solved[i] ? ' ✓' : '') + '</button>'; }).join('') + '</div>' +
      '<h3>Instruments</h3><div class="row"><button class="b pri" id="sir">Run IR</button><button class="b pri" id="sms">Run mass spectrum</button><button class="b pri" id="snmr">¹H NMR printout</button></div>' +
      '<canvas class="plot" id="splot"></canvas><p class="fb" id="sfb">Click a peak on the spectrum to see what it means.</p>' +
      '<h3>Identify vial <span id="svn">1</span></h3><div class="row"><select id="ssel"><option value="">Choose a compound…</option>' + IDS.map(function (k) { return '<option value="' + k + '">' + NMR[k].name + '</option>'; }).join('') + '</select><button class="b" id="scheck">Check</button></div>' +
      '<p class="mut">Want the full experience? <a href="/lab/nmr/" style="color:#9fc0ff">Run NMR yourself in the NMR suite</a> (the door on the east wall).</p>';
    q('#sv').querySelectorAll('[data-v]').forEach(function (b) { b.onclick = function () { E.v = +b.dataset.v; E.mode = null; selV(); draw(); }; });
    q('#sir').onclick = function () { run('ir'); }; q('#sms').onclick = function () { run('ms'); }; q('#snmr').onclick = function () { run('nmr'); };
    q('#scheck').onclick = check;
    q('#splot').onclick = clickPlot;
    selV(); draw();
  }
  function selV() { q('#sv').querySelectorAll('[data-v]').forEach(function (b) { b.classList.toggle('on', +b.dataset.v === E.v); }); q('#svn').textContent = E.v + 1; q('#ssel').value = E.ids[E.v] || ''; }
  function run(m) { E.mode = m; E.prog = 0; LAB.sfx(m === 'ms' ? 'hiss' : 'click'); fb(m === 'ir' ? 'A drop on the diamond crystal, clamp down, scan…' : m === 'ms' ? 'Injecting into the ion source… 70 eV electron beam.' : 'Printing the ¹H NMR spectrum (400 MHz, CDCl₃).'); }
  function update(dt) {
    if (E.mode && E.prog < 1) { E.prog = Math.min(1, E.prog + dt / (E.mode === 'nmr' ? 0.8 : 1.6)); draw(); if (E.prog >= 1) fb('Done. Click a peak to see what it means.'); }
    var down = E.mode === 'ir' && E.prog < 1 ? 1 : 0; arm.position.y = 0.18 - 0.05 * down;
    msLed.material.color.set(E.mode === 'ms' && E.prog < 1 ? (Math.sin(LAB.time * 20) > 0 ? 0xffc857 : 0x2fbf7a) : 0x2fbf7a);
  }
  // ---------- drawing (panel canvas + monitor) ----------
  var lastHit = [];
  function draw() {
    var c = q('#splot'); if (!c) return;
    var W = c.width = c.clientWidth * 2, Hh = c.height = c.clientHeight * 2;
    paint(c.getContext('2d'), W, Hh, false);
    var s = scr.userData; paint(s.ctx, s.canvas.width, s.canvas.height, true); s.tex.needsUpdate = true;
  }
  function paint(x, W, Hh, dark) {
    var id = vials[E.v], bg = dark ? '#0d1530' : '#f7f8fb', ink = dark ? '#cfe0ff' : '#1d2433', mut = dark ? '#6f7fa8' : '#7a8496', acc = dark ? '#ff9e8f' : '#c2185b';
    x.fillStyle = bg; x.fillRect(0, 0, W, Hh); x.font = (dark ? 26 : 22) + 'px sans-serif';
    var X0 = 40, Y0 = Hh - 40, PW = W - 60, PH = Hh - 70; lastHit = [];
    if (!E.mode) { x.fillStyle = mut; x.fillText('Choose an instrument to run vial ' + (E.v + 1), X0, Hh / 2); return; }
    x.fillStyle = ink; x.fillText('Vial ' + (E.v + 1) + ' · ' + { ir: 'IR (ATR)', ms: 'Mass spectrum', nmr: '¹H NMR, 400 MHz' }[E.mode], X0, 26);
    x.strokeStyle = mut; x.lineWidth = 2; x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X0 + PW, Y0); x.stroke();
    var rev = E.prog;
    if (E.mode === 'ir') {
      var d = IR[id], px = function (v) { return X0 + (4000 - v) / 3600 * PW; };
      [4000, 3000, 2000, 1500, 1000, 500].forEach(function (v) { x.fillStyle = mut; x.fillText(String(v), px(v) - 18, Y0 + 26); });
      x.strokeStyle = acc; x.lineWidth = dark ? 3 : 2.5; x.beginPath();
      for (var v = 4000; v >= 400; v -= 4) { if (px(v) > X0 + PW * rev) break; var tr = 0.95; d.p.forEach(function (p) { tr -= p[1] * Math.exp(-Math.pow((v - p[0]) / p[2], 2)); }); var yy = Y0 - PH + (1 - tr) * PH * 0.95; v === 4000 ? x.moveTo(px(v), yy) : x.lineTo(px(v), yy); }
      x.stroke(); d.l.forEach(function (l) { lastHit.push({ x: px(l[0]) / W, t: '<b>' + l[0] + ' cm⁻¹:</b> ' + l[1] }); });
      x.fillStyle = mut; x.fillText('wavenumber / cm⁻¹', X0 + PW - 200, Hh - 4);
    } else if (E.mode === 'ms') {
      var m = MS[id], mx = Math.ceil((m.M + 12) / 10) * 10, pm = function (v) { return X0 + (v - 10) / (mx - 10) * PW; };
      for (var t = 10; t <= mx; t += 10) { x.fillStyle = mut; x.fillText(String(t), pm(t) - 10, Y0 + 26); }
      m.b.forEach(function (b) { var h = b[1] / 100 * PH * 0.92 * Math.min(1, rev * 1.5); x.fillStyle = acc; x.fillRect(pm(b[0]) - 3, Y0 - h, 6, h); lastHit.push({ x: pm(b[0]) / W, t: '<b>m/z ' + b[0] + '</b>' + (m.l[b[0]] ? ': ' + m.l[b[0]] : '') + (b[0] === m.M ? ' (molecular ion M⁺, so Mr = ' + m.M + ')' : '') }); });
      x.fillStyle = mut; x.fillText('m/z', X0 + PW - 40, Hh - 4);
    } else {
      var n = NMR[id], a = Math.max(10, Math.ceil(Math.max.apply(null, n.env.map(function (e) { return e.d; })) + 1)), pp = function (dd) { return X0 + (a - dd) / (a + 0.5) * PW; };
      for (var q2 = 0; q2 <= a; q2 += 1) { x.fillStyle = mut; if (q2 % 2 === 0) x.fillText(String(q2), pp(q2) - 6, Y0 + 26); }
      n.env.forEach(function (e) {
        var mult = e.br ? 1 : 1 + e.c.reduce(function (s, c) { return s + c[0]; }, 0), co = [1]; for (var i = 1; i < mult; i++) { var nx = [1]; for (var j = 1; j < co.length; j++) nx.push(co[j - 1] + co[j]); nx.push(1); co = nx; }
        var mxc = Math.max.apply(null, co), tall = PH * 0.8 * Math.min(1, e.n / 4) * Math.min(1, rev * 1.4), sp = PW * 0.006;
        co.forEach(function (cc, i) { var xx = pp(e.d) + (i - (co.length - 1) / 2) * sp, hh = tall * cc / mxc; x.fillStyle = acc; x.fillRect(xx - (e.br ? 4 : 1), Y0 - hh, e.br ? 8 : 2, hh); });
        x.fillStyle = ink; x.fillText(e.n + 'H', pp(e.d) - 12, Y0 - tall - 10);
        var names = ['singlet', 'doublet', 'triplet', 'quartet', 'quintet', 'sextet', 'septet'];
        lastHit.push({ x: pp(e.d) / W, t: '<b>δ ' + e.d.toFixed(2) + ', ' + e.n + 'H, ' + (e.br ? 'broad singlet' : e.c.length > 1 ? 'multiplet' : names[mult - 1] || 'multiplet') + '.</b> ' + e.t });
      });
      x.fillStyle = mut; x.fillText('δ / ppm', X0 + PW - 70, Hh - 4);
    }
  }
  function clickPlot(ev) {
    if (!lastHit.length || E.prog < 1) return; var r = ev.target.getBoundingClientRect(), fx = (ev.clientX - r.left) / r.width;
    var best = lastHit.reduce(function (b, h) { return Math.abs(h.x - fx) < Math.abs(b.x - fx) ? h : b; });
    if (Math.abs(best.x - fx) < 0.08) fb(best.t);
  }
  function check() {
    var v = q('#ssel').value; if (!v) return; E.ids[E.v] = v;
    if (v === vials[E.v]) {
      E.solved[E.v] = 1; LAB.sfx('good'); fb('✓ Vial ' + (E.v + 1) + ' is <b>' + NMR[v].name + '</b> (' + NMR[v].f + ').', 'good');
      LAB.note('Spectroscopy', 'Vial ' + (E.v + 1) + ' = <b>' + NMR[v].name + '</b> (M⁺ ' + MS[v].M + ')');
      LAB.complete('spectra', 'Unknown identified from its spectra: ' + NMR[v].name + '.');
      q('#sv').querySelectorAll('[data-v]')[E.v].textContent = 'Vial ' + (E.v + 1) + ' ✓';
    } else {
      LAB.sfx('bad'); var mm = MS[v].M === MS[vials[E.v]].M;
      fb('Not quite.' + (mm ? ' Same Mr, so look at the IR and the NMR splitting.' : ' Check the molecular ion: ' + NMR[v].name + ' has Mr ' + MS[v].M + '.'), 'bad');
    }
  }
})();
