/* Bondline virtual lab (v41): rates of reaction (south-east island, left).
   Magnesium + hydrochloric acid, with the hydrogen collected in a gas syringe:  Mg + 2HCl → MgCl₂ + H₂.
   Choose the acid concentration, the temperature (water bath) and ribbon or powder, start the stopwatch and watch
   the volume–time graph build up. 0.050 g Mg is always the limiting reagent, so every run ends at about 49 cm³.
   Model: V(t) = Vmax(1 − e^(−kt)), k = k₀·[HCl]·2^((T − 20)/10)·(surface factor), a simple first-order model that
   gives the textbook patterns (rate ∝ concentration, roughly doubles per 10 °C, powder much faster). */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, H = LAB.BENCH_H;
  var X = 2.25, Z = 3.35;
  var g = new T.Group(); g.position.set(X, H, Z); LAB.scene.add(g);
  var VMAX = 0.050 / 24.31 * 24000; // cm³ of H₂ at room temperature and pressure
  var RUNCOL = ['#d33f49', '#1f5fd1', '#1f8a5b', '#c27a12', '#7b4fc9', '#0e9fb3', '#e26d1b', '#6c7a91'];

  // ---------- 3D ----------
  var stand = PR.stand(0.6); stand.position.set(-0.32, 0, -0.05); g.add(stand);
  var bath = PR.beaker(0.075, 0.08, 0xcfe6ff, 0.5); bath.position.set(-0.22, 0, 0.02); g.add(bath);
  var flask = PR.flask(0xeef6ff); flask.position.set(-0.22, 0.004, 0.02); flask.setFill(0.35); g.add(flask);
  var bung = LAB.mesh(new T.CylinderGeometry(0.019, 0.016, 0.02, 20), LAB.mat(0xb3442c, { roughness: 0.8 }), -0.22, 0.142, 0.02, g);
  var tubeM = LAB.glassMat({ opacity: 0.45 });
  var up = LAB.mesh(new T.CylinderGeometry(0.003, 0.003, 0.11, 10), tubeM, -0.22, 0.2, 0.02, g);
  var across = LAB.mesh(new T.CylinderGeometry(0.003, 0.003, 0.14, 10), tubeM, -0.15, 0.255, 0.02, g); across.rotation.z = Math.PI / 2;
  var syr = new T.Group(); syr.position.set(-0.08, 0.255, 0.02); g.add(syr);
  var barrel = LAB.mesh(new T.CylinderGeometry(0.014, 0.014, 0.24, 24, 1, true), LAB.glassMat({ opacity: 0.3 }), 0.12, 0, 0, syr); barrel.rotation.z = Math.PI / 2;
  var scaleTex = LAB.canvasTex(512, 64, function (x, w, h) { x.fillStyle = 'rgba(255,255,255,0)'; x.clearRect(0, 0, w, h); x.fillStyle = '#121a24'; x.font = '700 20px sans-serif'; for (var i = 0; i <= 100; i += 5) { var px = 10 + i / 100 * (w - 20); x.fillRect(px, 0, 2, i % 10 ? 14 : 26); if (i % 20 === 0) x.fillText(String(i), px - 8, 50); } });
  var scaleM = new T.Mesh(new T.PlaneGeometry(0.22, 0.028), new T.MeshBasicMaterial({ map: scaleTex, transparent: true })); scaleM.position.set(0.125, 0.004, 0.0146); syr.add(scaleM);
  var head = LAB.mesh(new T.CylinderGeometry(0.0135, 0.0135, 0.006, 24), LAB.mat(0x2b3140), 0.012, 0, 0, syr); head.rotation.z = Math.PI / 2;
  var rod = LAB.mesh(new T.CylinderGeometry(0.003, 0.003, 0.24, 8), LAB.mat(0xdfe3e8), 0.13, 0, 0, syr); rod.rotation.z = Math.PI / 2;
  var knob = LAB.mesh(new T.CylinderGeometry(0.016, 0.016, 0.005, 20), LAB.mat(0xdfe3e8), 0.25, 0, 0, syr); knob.rotation.z = Math.PI / 2;
  var clamp2 = PR.clamp(0.12); clamp2.position.set(-0.32, 0.24, 0.02); g.add(clamp2);
  var mgBox = PR.bottle('Magnesium', 'ribbon & powder', { r: 0.02, h: 0.06, color: 0xb7bcc4 }); mgBox.position.set(0.2, 0, 0.13); g.add(mgBox);
  var acids = [];
  [0.5, 1.0, 2.0].forEach(function (c, i) { var b = PR.bottle('HCl', c.toFixed(1) + ' mol dm⁻³', { r: 0.02, h: 0.075, color: 0xf3f8ff, hz: c >= 2 }); b.position.set(0.02 + i * 0.06, 0, 0.14); g.add(b); acids.push(b); });
  var bubbles = PR.particles(80, 0xffffff, 0.0035); g.add(bubbles);
  var mg = LAB.box(0.03, 0.0015, 0.004, LAB.mat(0xc9ced6, { metalness: 0.9, roughness: 0.3 }), -0.22, 0.01, 0.02, g, false); mg.visible = false;
  LAB.benchZone('rates', X, H + 0.3, 3.15, 1.7, 0.7, 0.9, 'the rates of reaction bench');
  LAB.mapMarks.push({ x: X, z: 3.6, c: '#c084fc' });

  var E = { c: 1.0, T: 20, form: 'ribbon', running: false, t: 0, k: 0, v: 0, speed: 1, runs: [], cur: null, bathT: 20 };
  var root = null; function q(s) { return root && root.querySelector(s); }
  LAB.station({ id: 'rates', name: 'Rates of reaction', ppe: ['coat', 'goggles'], view: { pos: [X + 0.02, H + 0.36, Z + 0.55], at: [X - 0.02, H + 0.12, Z - 0.02] }, mview: { pos: [X - 0.02, H + 0.5, Z + 0.78], at: [X - 0.02, H - 0.05, Z + 0.05] }, build: build });
  function fb(t, k) { var f = q('#rfb'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function build(el) {
    root = el;
    el.innerHTML = '<p class="mut">Mg + 2HCl → MgCl₂ + H₂. Add 0.050 g of magnesium to 50 cm³ of acid and collect the hydrogen in the gas syringe. Change <b>one variable at a time</b>.</p>' +
      '<h3>Variables</h3>' +
      '<label>Acid concentration <output id="rco">1.00 mol dm⁻³</output></label><div class="row">' + [0.25, 0.5, 1.0, 1.5, 2.0].map(function (c) { return '<button class="b" data-c="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
      '<label>Water bath temperature <output id="rto">20 °C</output></label><input type="range" id="rt" min="15" max="55" step="5" value="20" style="width:100%;accent-color:#ff9e8f">' +
      '<label>Magnesium</label><div class="row"><button class="b" data-f="ribbon">Ribbon</button><button class="b" data-f="powder">Powder</button></div>' +
      '<h3>Run</h3><div class="row"><button class="b pri" id="rgo">Add the Mg and start the stopwatch</button><button class="b" id="rsp">Speed ×1</button></div>' +
      '<div class="row" style="align-items:baseline;gap:16px"><span class="big" id="rclock">0.0 s</span><span class="big" id="rvol">0.0 cm³</span></div>' +
      '<canvas class="plot" id="rplot"></canvas><p class="fb" id="rfb"></p>' +
      '<h3>Results</h3><div style="overflow-x:auto"><table id="rtab"></table></div><div class="row"><button class="b" id="rclear">Clear results</button></div>' +
      '<details style="margin-top:8px;font-size:13.5px;color:#aeb9d3"><summary>What to look for</summary><p>The initial rate is the gradient at the start of the curve. Compare runs where only one thing changed. Why does every curve level off at the same volume? Which reagent runs out?</p></details>';
    el.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { if (E.running) return; E.c = +b.dataset.c; sync(); }; });
    el.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { if (E.running) return; E.form = b.dataset.f; sync(); }; });
    q('#rt').oninput = function () { if (E.running) { this.value = E.T; return; } E.T = +this.value; sync(); };
    q('#rgo').onclick = start; q('#rsp').onclick = function () { E.speed = E.speed === 1 ? 5 : 1; this.textContent = 'Speed ×' + E.speed; };
    q('#rclear').onclick = function () { if (E.running) return; E.runs = []; table(); plot(); };
    sync(); table(); plot();
  }
  function sync() {
    if (!root) return;
    root.querySelectorAll('[data-c]').forEach(function (b) { b.classList.toggle('on', +b.dataset.c === E.c); });
    root.querySelectorAll('[data-f]').forEach(function (b) { b.classList.toggle('on', b.dataset.f === E.form); });
    q('#rco').textContent = E.c.toFixed(2) + ' mol dm⁻³'; q('#rto').textContent = E.T + ' °C' + (E.T > 20 ? ' (bath heating)' : E.T < 20 ? ' (iced water)' : ''); q('#rt').value = E.T;
    bath.setColor(E.T > 22 ? 0xffd9cc : E.T < 18 ? 0xd6f2ff : 0xcfe6ff, 0.5);
  }
  function start() {
    if (E.running) return;
    if (E.runs.length >= 8) { fb('That’s eight runs. Clear the results to do more.', 'bad'); return; }
    E.k = 0.02 * E.c * Math.pow(2, (E.T - 20) / 10) * (E.form === 'powder' ? 6 : 1);
    E.running = true; E.t = 0; E.v = 0;
    E.cur = { c: E.c, T: E.T, form: E.form, pts: [[0, 0]], col: RUNCOL[E.runs.length % RUNCOL.length] };
    E.runs.push(E.cur);
    mg.visible = true; mg.scale.set(E.form === 'powder' ? 0.3 : 1, 1, E.form === 'powder' ? 2.5 : 1); LAB.sfx('clink');
    q('#rgo').disabled = true; fb('Bung in, stopwatch running…');
  }
  function finish() {
    E.running = false; mg.visible = false; q('#rgo').disabled = false;
    var r = E.cur; r.t40 = r.pts.filter(function (p) { return p[1] >= 40; })[0]; r.t40 = r.t40 ? r.t40[0] : null;
    var p10 = r.pts.filter(function (p) { return p[0] >= 10; })[0] || r.pts[r.pts.length - 1]; r.rate = p10[1] / Math.max(1, p10[0]);
    fb('Done: ' + r.pts[r.pts.length - 1][1].toFixed(1) + ' cm³ of hydrogen. Initial rate ≈ <b>' + r.rate.toFixed(2) + ' cm³ s⁻¹</b>.', 'good');
    table(); plot(); checkMission();
  }
  function checkMission() {
    // three runs at different concentrations with the temperature and Mg form unchanged
    var groups = {};
    E.runs.forEach(function (r) { if (r.rate == null) return; var k = r.T + '|' + r.form; (groups[k] = groups[k] || {})[r.c] = r; });
    for (var k in groups) {
      var cs = Object.keys(groups[k]).map(Number).sort(function (a, b) { return a - b; });
      if (cs.length >= 3) {
        var lo = groups[k][cs[0]], hi = groups[k][cs[cs.length - 1]];
        LAB.note('Rates', 'At ' + lo.T + ' °C with Mg ' + lo.form + ': ' + cs.map(function (c) { return c + ' M → ' + groups[k][c].rate.toFixed(2) + ' cm³/s'; }).join(', ') + '. ' + (hi.c / lo.c).toFixed(1) + '× the concentration gave ' + (hi.rate / lo.rate).toFixed(1) + '× the initial rate.');
        LAB.complete('rates', 'Rate rises with concentration: a fair test with three concentrations.');
        return;
      }
    }
    var n = E.runs.length; if (n >= 2) fb(q('#rfb').innerHTML + ' For the mission, do three runs at <b>different concentrations</b> with the temperature and magnesium unchanged.');
  }
  function table() {
    var tb = q('#rtab'); if (!tb) return;
    tb.innerHTML = '<thead><tr><th></th><th>[HCl]</th><th>T</th><th>Mg</th><th>t for 40 cm³</th><th>initial rate</th></tr></thead><tbody>' + E.runs.map(function (r, i) {
      return '<tr><td><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + r.col + '"></span> ' + (i + 1) + '</td><td>' + r.c + ' M</td><td>' + r.T + ' °C</td><td>' + r.form + '</td><td>' + (r.t40 != null ? r.t40.toFixed(0) + ' s' : r.rate == null ? '…' : '—') + '</td><td>' + (r.rate != null ? r.rate.toFixed(2) + ' cm³/s' : '…') + '</td></tr>';
    }).join('') + '</tbody>';
  }
  function plot() {
    var c = q('#rplot'); if (!c) return; var w = c.clientWidth, h = c.clientHeight; if (!w) return;
    c.width = w * 2; c.height = h * 2; var x = c.getContext('2d'); x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, w, h);
    var L = 34, B = h - 22, R = w - 8, Tp = 10;
    var tmax = Math.max(60, Math.ceil(Math.max.apply(null, [60].concat(E.runs.map(function (r) { return r.pts[r.pts.length - 1][0]; }))) / 30) * 30);
    x.strokeStyle = '#ccd3df'; x.lineWidth = 1; x.fillStyle = '#5a6878'; x.font = '10px "JetBrains Mono", monospace';
    for (var v = 0; v <= 60; v += 10) { var y = B - v / 60 * (B - Tp); x.beginPath(); x.moveTo(L, y); x.lineTo(R, y); x.stroke(); x.fillText(String(v), 6, y + 3); }
    for (var t = 0; t <= tmax; t += tmax > 180 ? 60 : 30) { var px = L + t / tmax * (R - L); x.fillText(String(t), px - 6, h - 8); }
    x.fillText('cm³', 6, 8); x.fillText('time / s', R - 50, B - 4);
    E.runs.forEach(function (r) { x.strokeStyle = r.col; x.lineWidth = 2; x.beginPath(); r.pts.forEach(function (p, i) { var px = L + p[0] / tmax * (R - L), py = B - p[1] / 60 * (B - Tp); i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke(); });
  }
  var plotT = 0;
  LAB.tick(function (dt) {
    // syringe plunger follows the gas volume
    var target = E.running ? E.v : (E.cur ? E.cur.pts[E.cur.pts.length - 1][1] : 0);
    var px = 0.012 + Math.min(100, target) / 100 * 0.2; head.position.x = px; rod.position.x = px + 0.118; knob.position.x = px + 0.238;
    if (!E.running) { bubbles.userData.step(dt, -0.04); return; }
    var st = dt * E.speed; E.t += st;
    var ideal = VMAX * (1 - Math.exp(-E.k * E.t));
    E.v = Math.max(E.v, ideal + (Math.random() - 0.5) * 0.25);
    var rate = VMAX * E.k * Math.exp(-E.k * E.t);
    for (var i = 0; i < Math.min(6, rate * 0.8); i++) bubbles.userData.emit(new T.Vector3(-0.22 + (Math.random() - 0.5) * 0.04, 0.012, 0.02 + (Math.random() - 0.5) * 0.03), new T.Vector3(0, 0.06, 0), 0.01, 0.5);
    bubbles.userData.step(dt, -0.04);
    mg.scale.x = Math.max(0.05, (E.form === 'powder' ? 0.3 : 1) * (1 - ideal / VMAX));
    plotT += dt;
    if (plotT > 0.2) { plotT = 0; E.cur.pts.push([E.t, Math.round(E.v * 10) / 10]); var cl = q('#rclock'), vo = q('#rvol'); if (cl) cl.textContent = E.t.toFixed(1) + ' s'; if (vo) vo.textContent = E.v.toFixed(1) + ' cm³'; plot(); }
    if (ideal > VMAX * 0.995 || E.t > 600) { E.cur.pts.push([E.t, Math.round((ideal > VMAX * 0.995 ? VMAX : E.v) * 10) / 10]); finish(); }
  });
  LAB.rates = E;
})();
