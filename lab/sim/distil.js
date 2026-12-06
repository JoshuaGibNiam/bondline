/* Bondline virtual lab (v42): fractional distillation (east wall, below the periodic table).
   Separate ethanol from 100 cm³ of a 50:50 (by volume) ethanol–water mixture.
   Set the apparatus up (anti-bumping granules, thermometer bulb level with the side arm, condenser water in at the
   bottom, a fractionating column or not), heat, watch the still-head temperature and change receivers to collect
   fractions. Vapour–liquid equilibrium uses tabulated ethanol–water data at 1 atm (with the azeotrope near
   x = 0.89, 95.6% by mass, so you can never get pure ethanol this way); the column counts as 3 theoretical plates. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, H = LAB.BENCH_H;
  var Zc = -0.75;
  var g = new T.Group(); g.position.set(7.58, H, Zc); g.rotation.y = -Math.PI / 2; LAB.scene.add(g);
  // ethanol–water VLE at 1 atm: liquid mole fraction x → vapour y, and bubble point / °C
  var VX = [0, 0.019, 0.0721, 0.0966, 0.1238, 0.1661, 0.2337, 0.2608, 0.3273, 0.3965, 0.5079, 0.5198, 0.5732, 0.6763, 0.7472, 0.8943, 1];
  var VY = [0, 0.17, 0.3891, 0.4375, 0.4704, 0.5089, 0.5445, 0.558, 0.5826, 0.6122, 0.6564, 0.6599, 0.6841, 0.7385, 0.7815, 0.8943, 1];
  var VT = [100, 95.5, 89.0, 86.7, 85.3, 84.1, 82.7, 82.3, 81.5, 80.7, 79.8, 79.7, 79.3, 78.74, 78.41, 78.15, 78.3];
  function lerp(X, Y, x) { if (x <= X[0]) return Y[0]; for (var i = 1; i < X.length; i++) if (x <= X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (x - X[i - 1]) / (X[i] - X[i - 1]); return Y[Y.length - 1]; }
  var yOf = function (x) { return lerp(VX, VY, x); }, tOf = function (x) { return lerp(VX, VT, x); };
  var ME = 0.789 / 46.07, MW = 0.997 / 18.02; // mol per cm³
  function volPct(x) { var ve = x / ME, vw = (1 - x) / MW; return 100 * ve / (ve + vw); }

  // ---------- 3D ----------
  var mantle = LAB.mesh(new T.CylinderGeometry(0.07, 0.06, 0.07, 24), LAB.mat(0x5a6170, { roughness: 0.7 }), -0.2, 0.035, 0, g);
  var stand = PR.stand(0.75); stand.position.set(-0.32, 0, -0.06); g.add(stand);
  var rbf = new T.Mesh(new T.SphereGeometry(0.055, 28, 20), LAB.glassMat({ opacity: 0.3 })); rbf.position.set(-0.2, 0.11, 0); g.add(rbf);
  var pot = new T.Mesh(new T.SphereGeometry(0.052, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), PR.liquidMat(0xf3f8ff, 0.5)); pot.position.set(-0.2, 0.11, 0); g.add(pot);
  var column = LAB.mesh(new T.CylinderGeometry(0.012, 0.012, 0.3, 16), LAB.glassMat({ opacity: 0.35 }), -0.2, 0.32, 0, g);
  var beads = LAB.mesh(new T.CylinderGeometry(0.01, 0.01, 0.26, 12), LAB.mat(0xdfe6ee, { roughness: 0.4, transparent: true, opacity: 0.5 }), -0.2, 0.32, 0, g);
  var head = LAB.mesh(new T.CylinderGeometry(0.012, 0.012, 0.06, 12), LAB.glassMat({ opacity: 0.35 }), -0.2, 0.5, 0, g);
  var therm = LAB.mesh(new T.CylinderGeometry(0.0025, 0.0025, 0.2, 8), LAB.glassMat({ opacity: 0.6 }), -0.2, 0.57, 0, g);
  var bulb = LAB.mesh(new T.SphereGeometry(0.004, 8, 6), LAB.mat(0xd33f49), -0.2, 0.47, 0, g);
  var cond = new T.Group(); cond.position.set(-0.2, 0.49, 0); cond.rotation.z = -0.32; g.add(cond);
  LAB.mesh(new T.CylinderGeometry(0.018, 0.018, 0.34, 18), LAB.glassMat({ opacity: 0.3 }), 0.17, 0, 0, cond).rotation.z = Math.PI / 2;
  var water = LAB.mesh(new T.CylinderGeometry(0.016, 0.016, 0.32, 18), PR.liquidMat(0xbfe2ff, 0.35), 0.17, 0, 0, cond); water.rotation.z = Math.PI / 2;
  var recv = PR.beaker(0.022, 0.13, 0xf3f8ff, 0.01); recv.position.set(0.16, 0, 0.0); g.add(recv);
  var drips = PR.particles(30, 0xe8f2ff, 0.006); g.add(drips);
  var bubbles = PR.particles(60, 0xffffff, 0.004); g.add(bubbles);
  var gran = PR.bottle('Anti-bumping granules', '', { r: 0.016, h: 0.05, color: 0x9aa3ad }); gran.position.set(0.3, 0, 0.14); g.add(gran);
  var mix = PR.bottle('Ethanol + water', '50 : 50 by volume', { r: 0.024, h: 0.085, color: 0xf3f8ff, hz: true }); mix.position.set(0.36, 0, 0.14); g.add(mix);
  LAB.benchZone('distil', 7.6, H + 0.4, Zc, 0.8, 0.9, 1.6, 'the distillation apparatus');
  LAB.mapMarks.push({ x: 7.4, z: Zc, c: '#9be15d' });

  var E = { setup: { gran: true, bulb: 'arm', water: 'bottom', column: true }, power: 0, ne: 0, nw: 0, T: 21, head: 21, on: false, started: false, frac: [], cur: null, done: false, warn: {} };
  function reset() {
    var ve = 50, vw = 50; E.ne = ve * ME; E.nw = vw * MW; E.T = 21; E.head = 21; E.power = 0; E.on = false; E.frac = []; E.cur = null; E.done = false; E.total = 0;
    pot.scale.y = 1; recv.setFill(0.01);
  }
  reset();
  var root = null; function q(s) { return root && root.querySelector(s); }
  LAB.station({ id: 'distil', name: 'Fractional distillation', ppe: ['coat', 'goggles'], view: { pos: [6.95, H + 0.38, Zc], at: [7.6, H + 0.2, Zc] }, mview: { pos: [6.8, H + 0.55, Zc], at: [7.55, H + 0.05, Zc] }, build: build, leave: function () { E.power = 0; } });
  function fb(t, k) { var f = q('#dfb'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function seg(attr, opts, cur) { return '<div class="row">' + opts.map(function (o) { return '<button class="b' + (String(o[0]) === String(cur) ? ' on' : '') + '" data-' + attr + '="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  function build(el) {
    root = el; var s = E.setup;
    el.innerHTML = '<p class="mut">Collect a fraction that is mostly ethanol (b.p. 78 °C) from a 50:50 mixture with water (b.p. 100 °C).</p>' +
      '<h3>Set up</h3>' + seg('gr', [[1, 'Add anti-bumping granules'], [0, 'No granules']], s.gran ? 1 : 0) + seg('bu', [['arm', 'Thermometer bulb by the side arm'], ['liq', 'Bulb down in the liquid']], s.bulb) +
      seg('wa', [['bottom', 'Condenser water in at the bottom'], ['top', 'Water in at the top']], s.water) + seg('co', [[1, 'Fractionating column'], [0, 'No column (simple distillation)']], s.column ? 1 : 0) +
      '<h3>Heat</h3><label>Heating mantle <output id="dpo">0%</output></label><input type="range" id="dp" min="0" max="100" step="5" value="' + E.power + '" style="width:100%;accent-color:#ff9e8f">' +
      '<div class="row" style="align-items:baseline;gap:16px"><span class="big" id="dth">21.0 °C</span><span class="mut">still head</span><span class="big" id="dvol">0.0 cm³</span><span class="mut">collected</span></div>' +
      '<div class="row"><button class="b pri" id="dnew">Change receiver (start a new fraction)</button><button class="b" id="drst">Empty and refill the flask</button></div>' +
      '<canvas class="plot" id="dplot" style="height:190px"></canvas><h3>Fractions</h3><div style="overflow-x:auto"><table id="dtab"></table></div><p class="fb" id="dfb"></p>';
    function setup(attr, key, conv) { root.querySelectorAll('[data-' + attr + ']').forEach(function (b) { b.onclick = function () { if (E.started) { fb('Change the set-up before you start heating (empty and refill to start again).', 'bad'); return; } E.setup[key] = conv(b.getAttribute('data-' + attr)); root.querySelectorAll('[data-' + attr + ']').forEach(function (x) { x.classList.toggle('on', x === b); }); sync3d(); }; }); }
    setup('gr', 'gran', function (v) { return v === '1'; }); setup('bu', 'bulb', String); setup('wa', 'water', String); setup('co', 'column', function (v) { return v === '1'; });
    q('#dp').oninput = function () { E.power = +this.value; q('#dpo').textContent = E.power + '%'; if (E.power > 0 && !E.started) { E.started = true; if (E.setup.water === 'top') LAB.safetyHit('condtop', 3, 'Condenser water goes in at the bottom and out at the top. In at the top, the jacket never fills, so vapour escapes uncondensed (and ethanol vapour is flammable).'); E.cur = { v: 0, ne: 0, t0: null, t1: null }; } };
    q('#dnew').onclick = function () { if (!E.cur || E.cur.v < 0.05) { fb('Collect something in this receiver first.'); return; } E.frac.push(E.cur); E.cur = { v: 0, ne: 0, t0: null, t1: null }; recv.setFill(0.01); LAB.sfx('clink'); table(); check(); };
    q('#drst').onclick = function () { reset(); E.started = false; E.hist = []; fb('Fresh 100 cm³ of the mixture, and new granules.'); table(); sync3d(); };
    sync3d(); table();
  }
  function sync3d() { column.visible = beads.visible = E.setup.column; bulb.position.y = E.setup.bulb === 'arm' ? 0.47 : 0.1; therm.position.y = E.setup.bulb === 'arm' ? 0.57 : 0.2; therm.scale.y = E.setup.bulb === 'arm' ? 1 : 2.2; water.scale.y = E.setup.water === 'bottom' ? 1 : 0.5; }
  function table() {
    var tb = q('#dtab'); if (!tb) return;
    var rows = E.frac.concat(E.cur && E.cur.v > 0.05 ? [Object.assign({ live: true }, E.cur)] : []);
    tb.innerHTML = '<thead><tr><th>#</th><th>Head temperature</th><th>Volume</th><th>Ethanol</th></tr></thead><tbody>' + rows.map(function (f, i) {
      var x = f.ne / Math.max(1e-9, f.ne + f.nw), vp = volPct(x);
      return '<tr><td>' + (i + 1) + (f.live ? ' (collecting)' : '') + '</td><td>' + (f.t0 == null ? '—' : f.t0.toFixed(1) + '–' + f.t1.toFixed(1) + ' °C') + '</td><td>' + f.v.toFixed(1) + ' cm³</td><td>' + vp.toFixed(0) + '% by volume</td></tr>'; }).join('') + '</tbody>';
  }
  function check() {
    var good = E.frac.filter(function (f) { var vp = volPct(f.ne / Math.max(1e-9, f.ne + f.nw)); return f.t0 >= 77 && f.t1 <= 80.5 && f.v >= 30 && vp >= 85; })[0];
    if (good && !E.done) { E.done = true; var vp = volPct(good.ne / (good.ne + good.nw)); LAB.note('Distillation', 'Fraction at ' + good.t0.toFixed(1) + '–' + good.t1.toFixed(1) + ' °C: ' + good.v.toFixed(1) + ' cm³, about ' + vp.toFixed(0) + '% ethanol by volume' + (E.setup.column ? ' (with a fractionating column).' : ' (simple distillation).')); LAB.complete('distil', 'Separated an ethanol-rich fraction by distillation.'); fb('✓ A good ethanol fraction. You can’t do better than about 96%: ethanol and water form an azeotrope.', 'good'); }
    else if (!E.done && E.frac.length) fb('For the mission, collect at least 30 cm³ while the head stays between 77 and 80 °C, with at least 85% ethanol.');
  }
  E.hist = [];
  function plot() {
    var c = q('#dplot'); if (!c) return; var w = c.clientWidth, h = c.clientHeight; if (!w) return;
    c.width = w * 2; c.height = h * 2; var x = c.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, w, h);
    var L = 34, B = h - 20, R = w - 8, Tp = 8, vmax = 100, px = function (v) { return L + v / vmax * (R - L); }, py = function (t) { return B - (t - 20) / 85 * (B - Tp); };
    x.strokeStyle = '#ccd3df'; x.fillStyle = '#5a6878'; x.font = '10px "JetBrains Mono",monospace';
    [20, 40, 60, 78, 100].forEach(function (t) { x.beginPath(); x.moveTo(L, py(t)); x.lineTo(R, py(t)); x.stroke(); x.fillText(t, 6, py(t) + 3); });
    for (var v = 0; v <= 100; v += 20) x.fillText(v, px(v) - 6, h - 6);
    x.fillText('head °C', L + 4, Tp + 10); x.fillText('volume collected / cm³', R - 140, B - 4);
    x.strokeStyle = '#d33f49'; x.lineWidth = 2; x.beginPath(); E.hist.forEach(function (p, i) { i ? x.lineTo(px(p[0]), py(p[1])) : x.moveTo(px(p[0]), py(p[1])); }); x.stroke();
  }
  var uiT = 0, bumpT = 0;
  LAB.tick(function (dt) {
    var nl = E.ne + E.nw, xp = nl ? E.ne / nl : 0, tb = nl > 0.05 ? tOf(xp) : 300;
    // heat the pot towards its boiling point (or cool it)
    var heat = E.power / 100;
    if (E.T < tb) E.T = Math.min(tb, E.T + dt * (heat * 6 - (E.T - 21) * 0.01));
    else if (heat < 0.05) E.T = Math.max(21, E.T - dt * 2);
    var boiling = heat > 0.05 && E.T >= tb - 0.05 && nl > 0.05;
    if (boiling && !E.setup.gran && Math.random() < dt * 0.4) { LAB.safetyHit('bump', 4, 'The liquid is bumping: big bubbles of vapour erupting suddenly. Always add anti-bumping granules before you heat.'); LAB.sfx('pop', 0.8); }
    if (boiling) {
      // vapour from the pot, enriched on each plate of the column
      var y = yOf(xp); if (E.setup.column) { y = yOf(y); y = yOf(y); }
      var rate = heat * 0.04 * dt; // mol of vapour per second (about a minute to boil off most of the ethanol at full power)
      rate = Math.min(rate, nl * 0.5);
      var de = rate * y, dw = rate * (1 - y); de = Math.min(de, E.ne); dw = Math.min(dw, E.nw);
      E.ne -= de; E.nw -= dw;
      var lost = E.setup.water === 'top' ? 0.35 : 0;
      var dv = (de * (1 - lost)) / ME + (dw * (1 - lost)) / MW;
      E.head = E.setup.bulb === 'arm' ? tOf(y) : E.T;
      if (E.cur) { E.cur.v += dv; E.cur.ne = (E.cur.ne || 0) + de * (1 - lost); E.cur.nw = (E.cur.nw || 0) + dw * (1 - lost); if (E.cur.t0 == null) E.cur.t0 = E.head; E.cur.t0 = Math.min(E.cur.t0, E.head); E.cur.t1 = Math.max(E.cur.t1 || 0, E.head); }
      E.total = (E.total || 0) + dv;
      if (Math.random() < 0.6) drips.userData.emit(new T.Vector3(0.16, 0.3, 0), new T.Vector3(0, -0.2, 0), 0.005, 0.6);
      for (var i = 0; i < 2; i++) bubbles.userData.emit(new T.Vector3(-0.2 + (Math.random() - 0.5) * 0.05, 0.075, (Math.random() - 0.5) * 0.05), new T.Vector3(0, 0.05, 0), 0.01, 0.4);
    } else E.head += ((E.setup.bulb === 'arm' ? 21 : E.T) - E.head) * Math.min(1, dt * 0.2);
    drips.userData.step(dt, 0.4); bubbles.userData.step(dt, -0.05);
    pot.scale.y = Math.max(0.05, (E.ne / ME + E.nw / MW) / 100);
    if (E.cur) recv.setFill(Math.min(0.95, E.cur.v / 60));
    uiT += dt; if (uiT > 0.25 && root) { uiT = 0; var th = q('#dth'), dv2 = q('#dvol'); if (th) th.textContent = E.head.toFixed(1) + ' °C'; if (dv2) dv2.textContent = (E.total || 0).toFixed(1) + ' cm³'; if (E.started) { E.hist.push([E.total || 0, E.head]); if (E.hist.length > 600) E.hist.shift(); } plot(); table(); }
    if (nl < 0.05 && heat > 0.05) { E.power = 0; var p = q('#dp'); if (p) { p.value = 0; q('#dpo').textContent = '0%'; } LAB.toast('Never heat the flask dry: switched the mantle off.', 'warn', 5000); }
  });
  LAB.distil = E;
})();
