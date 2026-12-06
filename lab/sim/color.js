/* Bondline virtual lab (v42): colorimetry (west wall, north of the chromatography bench).
   Find the concentration of an unknown copper(II) sulfate solution with a calibration curve.
   Make standards by diluting 0.100 mol dm⁻³ stock to 10.0 cm³, zero the colorimeter on a water blank, choose a
   filter, measure the absorbance of each standard and of the unknown, then read the unknown off the line.
   Beer–Lambert law: A = εcl, with l = 1.00 cm. Cu²⁺(aq) absorbs red light strongly (ε ≈ 12 dm³ mol⁻¹ cm⁻¹ near
   800 nm, its complementary colour is blue), green weakly and blue hardly at all. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, H = LAB.BENCH_H;
  var Zc = 4.35;
  var g = new T.Group(); g.position.set(-7.58, H, Zc); g.rotation.y = Math.PI / 2; LAB.scene.add(g);
  var EPS = { red: 12.0, green: 2.6, blue: 0.4 };
  var UNKC = Math.round((0.025 + Math.random() * 0.065) * 1000) / 1000;

  // ---------- 3D ----------
  var meter = new T.Group(); meter.position.set(0.05, 0, 0); g.add(meter);
  LAB.box(0.2, 0.08, 0.14, LAB.mat(0xe6e9ee, { roughness: 0.5 }), 0, 0.04, 0, meter);
  LAB.box(0.03, 0.03, 0.03, LAB.mat(0x15181d), 0.04, 0.095, 0, meter);
  var can = document.createElement('canvas'); can.width = 256; can.height = 96; var cx = can.getContext('2d'); var tex = new T.CanvasTexture(can); tex.encoding = T.sRGBEncoding;
  var scr = new T.Mesh(new T.PlaneGeometry(0.09, 0.034), new T.MeshBasicMaterial({ map: tex })); scr.position.set(-0.04, 0.06, 0.0705); meter.add(scr);
  LAB.plane(0.12, 0.02, LAB.label([['COLORIMETER', 56, '#121a24']], { w: 512, h: 90, bg: '#e6e9ee' }), 0.02, 0.025, 0.0705, 0, meter);
  var stock = PR.bottle('CuSO₄(aq)', '0.100 mol dm⁻³ stock', { r: 0.024, h: 0.085, color: 0x3f8fe8 }); stock.position.set(-0.32, 0, 0.12); g.add(stock);
  var unk = PR.bottle('Unknown', 'CuSO₄(aq)', { r: 0.02, h: 0.07, color: 0x3f8fe8 }); unk.position.set(-0.24, 0, 0.14); g.add(unk);
  var rack = PR.rack(6); rack.position.set(-0.08, 0, 0.14); g.add(rack);
  var cuv = LAB.box(0.012, 0.045, 0.012, LAB.glassMat({ opacity: 0.4 }), 0.09, 0.105, 0, meter);
  var cuvLiq = LAB.box(0.01, 0.03, 0.01, PR.liquidMat(0x3f8fe8, 0.6), 0.09, 0.1, 0, meter); cuvLiq.visible = false;
  var tubes = [];
  LAB.benchZone('color', -7.6, H + 0.3, Zc, 0.8, 0.7, 1.3, 'the colorimeter');
  LAB.mapMarks.push({ x: -7.4, z: Zc, c: '#3f8fe8' });

  var STD = [[2, 8], [4, 6], [6, 4], [8, 2], [10, 0]];
  var E = { filter: 'red', zero: null, made: [], pts: [], unk: [], answer: null };
  var root = null; function q(s) { return root && root.querySelector(s); }
  LAB.station({ id: 'color', name: 'Colorimetry', ppe: ['coat', 'goggles'], view: { pos: [-7.02, H + 0.36, Zc], at: [-7.6, H + 0.1, Zc] }, mview: { pos: [-6.85, H + 0.5, Zc], at: [-7.55, H - 0.05, Zc] }, build: build });
  function fb(t, k) { var f = q('#kfb'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function build(el) {
    root = el;
    el.innerHTML = '<p class="mut">What is the concentration of the unknown copper(II) sulfate? Make standards, then build a calibration curve.</p>' +
      '<h3>1 · Make standards (to 10.0 cm³)</h3><table><thead><tr><th>Stock</th><th>Water</th><th>c / mol dm⁻³</th><th></th></tr></thead><tbody>' +
      STD.map(function (s, i) { return '<tr><td>' + s[0].toFixed(1) + ' cm³</td><td>' + s[1].toFixed(1) + ' cm³</td><td>' + (0.1 * s[0] / 10).toFixed(3) + '</td><td><button class="b" data-mk="' + i + '">Make</button></td></tr>'; }).join('') + '</tbody></table>' +
      '<h3>2 · Colorimeter</h3><div class="row"><button class="b" data-fl="red">Red filter</button><button class="b" data-fl="green">Green filter</button><button class="b" data-fl="blue">Blue filter</button></div>' +
      '<div class="row"><button class="b" id="kzero">Zero it with a water blank</button></div>' +
      '<div class="row" id="kmeas"></div><div class="row"><button class="b" id="kunk">Measure the unknown</button><button class="b" id="kclr">Clear readings</button></div>' +
      '<canvas class="plot" id="kplot" style="height:220px"></canvas><p class="mut" id="kfit"></p>' +
      '<h3>3 · Your answer</h3><div class="row" style="align-items:center"><input id="kans" type="number" step="0.001" min="0" placeholder="0.000" style="width:120px;font:inherit;padding:6px 8px;border-radius:8px;border:1px solid #2e3a60;background:#0e1530;color:#fff"> mol dm⁻³ <button class="b pri" id="kchk">Check</button></div><p class="fb" id="kfb"></p>';
    root.querySelectorAll('[data-mk]').forEach(function (b) { b.onclick = function () { make(+b.dataset.mk); }; });
    root.querySelectorAll('[data-fl]').forEach(function (b) { b.onclick = function () { E.filter = b.dataset.fl; E.zero = null; E.pts = []; E.unk = []; sync(); fb('Filter changed: zero the colorimeter again, and re-measure.', ''); }; });
    q('#kzero').onclick = function () { E.zero = E.filter; cuvLiq.visible = true; cuvLiq.material.color.set(0xeef6ff); LAB.sfx('click'); show(0, 'zeroed'); fb('Zeroed on water: now the reading is due only to the copper ions.', 'good'); sync(); };
    q('#kunk').onclick = function () { var a = read(UNKC); if (a == null) return; E.unk.push(a); show(a); cuvLiq.material.color.set(tint(UNKC)); sync(); };
    q('#kclr').onclick = function () { E.pts = []; E.unk = []; sync(); };
    q('#kchk').onclick = check;
    sync(); show(null);
  }
  function tint(c) { return new T.Color(0xeef6ff).lerp(new T.Color(0x1a63d8), Math.min(1, c / 0.1)).getHex(); }
  function make(i) {
    if (E.made.indexOf(i) >= 0) { fb('You already made that one.'); return; }
    E.made.push(i); LAB.sfx('pour', 0.5);
    var c = 0.1 * STD[i][0] / 10, t = PR.testTube(tint(c)); t.position.set(-0.155 + E.made.length * 0.04, 0.008, 0.14); t.setFill(0.6); t.setColor(tint(c), 0.75); g.add(t); tubes.push(t);
    fb('Made ' + c.toFixed(3) + ' mol dm⁻³: ' + STD[i][0] + ' cm³ of stock made up to 10 cm³ with distilled water (use a burette or graduated pipette).', 'good'); sync();
  }
  function read(c) {
    if (E.zero !== E.filter) { fb('Zero the colorimeter on a blank first, or every reading includes the absorbance of the water and cuvette.', 'bad'); return null; }
    var a = EPS[E.filter] * c * 1.0 + (Math.random() - 0.5) * 0.008;
    return Math.max(0, Math.round(a * 1000) / 1000);
  }
  function sync() {
    if (!root) return;
    root.querySelectorAll('[data-fl]').forEach(function (b) { b.classList.toggle('on', b.dataset.fl === E.filter); });
    var M = q('#kmeas'); M.innerHTML = E.made.slice().sort().map(function (i) { var c = 0.1 * STD[i][0] / 10; return '<button class="b" data-ms="' + i + '">Measure ' + c.toFixed(3) + '</button>'; }).join('') || '<span class="mut">Make some standards first.</span>';
    M.querySelectorAll('[data-ms]').forEach(function (b) { b.onclick = function () { var c = 0.1 * STD[+b.dataset.ms][0] / 10, a = read(c); if (a == null) return; E.pts = E.pts.filter(function (p) { return p[0] !== c; }).concat([[c, a]]); cuvLiq.material.color.set(tint(c)); show(a); LAB.sfx('click'); sync(); }; });
    plot();
  }
  function fit() { // least squares through the origin and with intercept: report the usual y = mx + b
    var P = E.pts; if (P.length < 2) return null;
    var n = P.length, sx = 0, sy = 0, sxx = 0, sxy = 0; P.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
    var m = (n * sxy - sx * sy) / (n * sxx - sx * sx), b = (sy - m * sx) / n;
    var ss = 0, st = 0, my = sy / n; P.forEach(function (p) { ss += Math.pow(p[1] - (m * p[0] + b), 2); st += Math.pow(p[1] - my, 2); });
    return { m: m, b: b, r2: st ? 1 - ss / st : 1 };
  }
  function plot() {
    var c = q('#kplot'); if (!c) return; var w = c.clientWidth, h = c.clientHeight; if (!w) return;
    c.width = w * 2; c.height = h * 2; var x = c.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, w, h);
    var L = 40, B = h - 24, R = w - 10, Tp = 10, amax = Math.max(0.2, EPS[E.filter] * 0.11);
    var px = function (v) { return L + v / 0.11 * (R - L); }, py = function (v) { return B - v / amax * (B - Tp); };
    x.strokeStyle = '#ccd3df'; x.fillStyle = '#5a6878'; x.font = '10px "JetBrains Mono",monospace';
    for (var cc = 0; cc <= 0.1001; cc += 0.02) { x.beginPath(); x.moveTo(px(cc), Tp); x.lineTo(px(cc), B); x.stroke(); x.fillText(cc.toFixed(2), px(cc) - 12, h - 8); }
    var st = amax > 1 ? 0.2 : amax > 0.4 ? 0.1 : 0.05; for (var a = 0; a <= amax + 1e-9; a += st) { x.beginPath(); x.moveTo(L, py(a)); x.lineTo(R, py(a)); x.stroke(); x.fillText(a.toFixed(2), 4, py(a) + 3); }
    x.fillText('absorbance', L + 4, Tp + 10); x.fillText('[Cu²⁺] / mol dm⁻³', R - 110, B - 4);
    var F = fit(), out = q('#kfit');
    if (F) { x.strokeStyle = '#1f5fd1'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(px(0), py(F.b)); x.lineTo(px(0.11), py(F.m * 0.11 + F.b)); x.stroke(); }
    E.pts.forEach(function (p) { x.fillStyle = '#d33f49'; x.beginPath(); x.arc(px(p[0]), py(p[1]), 4, 0, 6.3); x.fill(); });
    if (E.unk.length) { var au = E.unk.reduce(function (s, v) { return s + v; }, 0) / E.unk.length; x.strokeStyle = '#1f8a5b'; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(L, py(au)); x.lineTo(R, py(au)); x.stroke(); x.setLineDash([]); x.fillStyle = '#1f8a5b'; x.fillText('unknown A = ' + au.toFixed(3), L + 6, py(au) - 4);
      if (F) { var cu = (au - F.b) / F.m; x.beginPath(); x.arc(px(cu), py(au), 5, 0, 6.3); x.fill(); } }
    if (out) out.innerHTML = F ? 'Best-fit line: A = ' + F.m.toFixed(2) + ' × c ' + (F.b >= 0 ? '+ ' : '− ') + Math.abs(F.b).toFixed(3) + ' (R² = ' + F.r2.toFixed(4) + '). The gradient is ε × l, so ε ≈ ' + F.m.toFixed(1) + ' dm³ mol⁻¹ cm⁻¹ with this filter.' + (E.filter !== 'red' ? ' The line is shallow: this filter lets through light that Cu²⁺ hardly absorbs. Which colour does a blue solution absorb?' : '') : 'Measure at least two standards to draw the calibration line.';
  }
  function show(a, msg) {
    cx.fillStyle = '#c8d8b8'; cx.fillRect(0, 0, 256, 96); cx.fillStyle = '#1e2a14'; cx.font = '700 46px "JetBrains Mono",monospace'; cx.textAlign = 'right';
    cx.fillText(a == null ? '----' : a.toFixed(3), 236, 62); cx.font = '600 20px sans-serif'; cx.textAlign = 'left'; cx.fillText(E.filter.toUpperCase(), 12, 86); tex.needsUpdate = true;
  }
  function check() {
    var v = +q('#kans').value;
    if (!(v > 0)) { fb('Type the concentration you read off your graph.', 'bad'); return; }
    if (E.pts.length < 3 || !E.unk.length) { fb('Use at least three standards and measure the unknown first.', 'bad'); return; }
    var err = Math.abs(v - UNKC) / UNKC;
    if (err <= 0.05) { fb('✓ Within 5%: the unknown is ' + UNKC.toFixed(3) + ' mol dm⁻³.', 'good'); LAB.note('Colorimetry', 'Unknown CuSO₄ = <b>' + v.toFixed(3) + '</b> mol dm⁻³ (true ' + UNKC.toFixed(3) + '), ' + E.filter + ' filter, ' + E.pts.length + ' standards.'); LAB.complete('color', 'Found the unknown concentration to within 5%.'); }
    else fb('Not within 5% yet (you’re ' + (100 * err).toFixed(0) + '% out). Check you used the red filter, zeroed first, and read across from the unknown’s absorbance to the line, then down.', 'bad');
  }
  LAB.color = E;
})();
