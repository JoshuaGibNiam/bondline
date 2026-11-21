/* Bondline virtual lab: acid–base titration (west island).
   Find the concentration of an acid by titrating 25.00 cm3 of it with 0.100 mol dm-3 NaOH.
   pH is calculated exactly (charge balance), so indicators behave properly, including methyl orange failing with a weak acid.
   Realistic mistakes are modelled: not rinsing the burette or pipette with the right solution, leaving the funnel in,
   an air bubble in the jet, and misreading the meniscus. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, S = LAB.state, H = LAB.BENCH_H;
  var X = -3.3, Z = 0.2;
  var g = new T.Group(); g.position.set(X, H, Z); LAB.scene.add(g);

  // ---------- 3D set-up ----------
  var stand = PR.stand(1.0); stand.position.set(0, 0, 0); g.add(stand);
  var clamp = PR.clamp(0.1); clamp.position.set(0, 0.62, -0.11); g.add(clamp);
  var bur = PR.burette(); bur.position.set(0, 0.24, -0.01); g.add(bur);
  var funnel = PR.lathe([[0.004, 0], [0.006, 0], [0.006, 0.03], [0.03, 0.07], [0.032, 0.072], [0.028, 0.07], [0.005, 0.032], [0.004, 0.03]], LAB.glassMat(), 24);
  funnel.position.set(0, 0.24 + 0.79, -0.01); g.add(funnel); funnel.visible = false;
  var tile = PR.tile(); tile.position.set(0, 0, -0.01); g.add(tile);
  var flask = PR.flask(0xffffff); flask.position.set(0, 0.008, -0.01); g.add(flask); flask.visible = false;
  var naoh = PR.bottle('Sodium hydroxide', '0.100 mol dm⁻³', { color: 0xeef6ff, hz: true }); naoh.position.set(-0.55, 0, 0.12); g.add(naoh);
  var acidB = PR.bottle('Acid X', 'concentration ?', { color: 0xf3f8ff, hz: true }); acidB.position.set(0.5, 0, 0.12); g.add(acidB);
  var beakA = PR.beaker(0.03, 0.07, 0xeef6ff, 0.35); beakA.position.set(0.32, 0, 0.18); g.add(beakA);
  var beakB = PR.beaker(0.03, 0.07, 0xeef6ff, 0.35); beakB.position.set(-0.34, 0, 0.2); g.add(beakB);
  var waste = PR.beaker(0.045, 0.1, 0xdfe8f0, 0.15); waste.position.set(-0.8, 0, -0.05); g.add(waste);
  var pip = PR.pipette(); pip.rotation.z = Math.PI / 2; pip.position.set(0.48, 0.012, 0.3); g.add(pip);
  var wash = PR.washBottle(); wash.position.set(-0.78, 0, 0.25); g.add(wash);
  var ind1 = PR.bottle('Phenolphthalein', 'indicator', { r: 0.016, h: 0.06, color: 0xf8f8f8 }); ind1.position.set(0.72, 0, -0.02); g.add(ind1);
  var ind2 = PR.bottle('Methyl orange', 'indicator', { r: 0.016, h: 0.06, color: 0xf28c28 }); ind2.position.set(0.82, 0, 0.06); g.add(ind2);
  var meter = new T.Group(); meter.position.set(-0.95, 0, 0.18); g.add(meter);
  LAB.box(0.12, 0.05, 0.16, LAB.mat(0x1f2a44), 0, 0.025, 0, meter);
  var mscreen = PR.screen(0.09, 0.03, 256, 90); mscreen.rotation.x = -0.6; mscreen.position.set(0, 0.052, 0.02); meter.add(mscreen);
  var probe = LAB.mesh(new T.CylinderGeometry(0.004, 0.004, 0.16, 8), LAB.mat(0x30384a), 0.12, 0.08, -0.05, meter); probe.rotation.z = 0.4;
  var stream = new T.Mesh(new T.CylinderGeometry(0.0007, 0.0007, 1, 6), PR.liquidMat(0xeaf4ff, 0.7)); stream.visible = false; g.add(stream);
  var drops = PR.particles(30, 0xd8ecff, 0.006); g.add(drops);
  LAB.benchZone('titration', X, H + 0.3, Z, 2.2, 0.7, 0.9, 'the titration bench');
  LAB.mapMarks.push({ x: X, z: 0.7, c: '#ff9e8f' });

  // ---------- chemistry ----------
  var Cb = 0.100, Va = 25.0, KaW = 1.8e-5;
  var E = { acid: 'HCl', Ca: 0, ind: null, rinsedBur: null, rinsedPip: null, funnel: false, bubble: true, inFlask: 0, base: 0, reading: 50.9, buretteFilled: false, rate: 0, swirl: true, probe: false, curve: [], local: 0, titres: [], startRead: null, readingStage: null, dropT: 0, phase: 'setup', errors: {}, hint: 0 };
  function newAcid() { E.Ca = Math.round((0.075 + Math.random() * 0.06) * 1000) / 1000; }
  newAcid();
  function pH() {
    var Vb = E.base, Vt = (E.inFlask + Vb) / 1000; if (E.inFlask <= 0) return 7;
    var CbEff = Cb * (E.rinsedBur === 'water' ? 0.97 : 1), CaEff = E.Ca * (E.rinsedPip === 'water' ? 0.97 : 1);
    var na = CaEff * E.inFlask / 1000, nb = CbEff * Vb / 1000, cA = na / Vt, cNa = nb / Vt;
    if (E.acid === 'HCl') { var ex = cA - cNa; if (Math.abs(ex) < 1e-7) return 7; return ex > 0 ? -Math.log10(ex / 2 + Math.sqrt(ex * ex / 4 + 1e-14)) : 14 + Math.log10(-ex / 2 + Math.sqrt(ex * ex / 4 + 1e-14)); }
    // weak acid: solve [H+] + [Na+] = [OH-] + [A-] by bisection on pH
    var lo = 0, hi = 14;
    for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2, h = Math.pow(10, -m), f = h + cNa - 1e-14 / h - cA * KaW / (KaW + h); if (f > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function colour(p) { // flask colour for the indicator at pH p (plus local overshoot)
    if (!E.ind) return [0xf4f9ff, 0.35];
    if (E.ind === 'phph') { var k = Math.max(0, Math.min(1, (p - 8.2) / 1.8)); if (k <= 0) return [0xf6f9ff, 0.35]; var c = new T.Color(0xfff2f8).lerp(new T.Color(0xd81b60), Math.pow(k, 0.7)); return [c.getHex(), 0.35 + 0.4 * k]; }
    var k2 = Math.max(0, Math.min(1, (p - 3.1) / 1.3)); var c2 = new T.Color(0xd93a2b).lerp(new T.Color(0xf6c21a), k2); return [c2.getHex(), 0.72];
  }
  function updFlask() {
    var V = E.inFlask + E.base; if (Math.abs(V - (E.lastV || -1)) > 0.2) { E.lastV = V; flask.setFill(0.04 + V / 230); }
    var p = pH(), pl = p; if (E.local > 0) pl = Math.max(p, Math.min(12, p + E.local * 6));
    var c = colour(pl); flask.setColor(c[0], c[1]);
    if (E.probe) { var x = mscreen.userData.ctx; x.fillStyle = '#9fe3b3'; x.fillRect(0, 0, 256, 90); x.fillStyle = '#0b1a10'; x.font = '700 58px "JetBrains Mono",monospace'; x.fillText('pH ' + p.toFixed(2), 14, 66); mscreen.userData.tex.needsUpdate = true; }
  }
  // reading shown on the burette (what you'd read), separate from what was delivered
  function setReading(r) { E.reading = r; bur.setVolume(r); }

  // ---------- panel ----------
  var root = null;
  function q(s) { return root && root.querySelector(s); }
  var st = LAB.station({ id: 'titration', name: 'Titration bench', ppe: ['coat', 'goggles', 'gloves'], view: { pos: [X + 0.3, H + 0.45, Z + 0.6], at: [X + 0.2, H + 0.2, Z - 0.04] }, mview: { pos: [X + 0.05, H + 0.55, Z + 0.85], at: [X + 0.05, H - 0.1, Z + 0.1] }, build: build, update: update });
  var STEPS = ['Rinse and fill the burette', 'Pipette 25.00 cm³ of acid into the flask', 'Add indicator', 'Read the burette', 'Titrate to the end point', 'Read the burette again', 'Repeat for concordant titres', 'Work out the concentration'];
  function stepIx() {
    if (E.phase === 'done') return concordant().length >= 2 ? 7 : 6;
    if (!E.buretteFilled) return 0; if (E.inFlask <= 0) return 1; if (!E.ind) return 2; if (E.startRead == null) return 3;
    if (E.phase === 'titrate') return 4; if (E.phase === 'readEnd') return 5; if (concordant().length < 2) return 6; return 7;
  }
  function build(el) {
    root = el;
    el.innerHTML = '<div id="tsteps"></div>' +
      '<h3>Acid</h3><div class="row"><button class="b" data-acid="HCl">Hydrochloric acid</button><button class="b" data-acid="CH3COOH">Ethanoic acid (harder)</button></div>' +
      '<div id="tbody"></div><h3>Results</h3><table id="ttab"><thead><tr><th></th><th>Start</th><th>End</th><th>Titre / cm³</th></tr></thead><tbody></tbody></table>' +
      '<div class="row"><button class="b" id="tprobe">pH probe: off</button><button class="b" id="thint">Hint</button><button class="b" id="treset">Start again</button></div>' +
      '<canvas class="plot" id="tcurve" hidden></canvas><p class="fb" id="tfb"></p>';
    el.querySelectorAll('[data-acid]').forEach(function (b) { b.onclick = function () { if (E.base > 0 || E.inFlask > 0) { fb('Start again to change the acid.', 'bad'); return; } E.acid = b.dataset.acid; newAcid(); render(); }; });
    q('#tprobe').onclick = function () { E.probe = !E.probe; q('#tcurve').hidden = !E.probe; render(); updFlask(); };
    q('#thint').onclick = hint; q('#treset').onclick = function () { reset(true); };
    render();
  }
  function fb(t, k) { var f = q('#tfb'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function btn(id, txt, pri, dis) { return '<button class="b' + (pri ? ' pri' : '') + '" id="' + id + '"' + (dis ? ' disabled' : '') + '>' + txt + '</button>'; }
  function render() {
    if (!root) return;
    root.querySelectorAll('[data-acid]').forEach(function (b) { b.classList.toggle('on', b.dataset.acid === E.acid); });
    acidB.children.forEach(function () {});
    var si = stepIx();
    q('#tsteps').innerHTML = '<p class="stepline"><b>Step ' + (si + 1) + ' of ' + STEPS.length + '</b> · ' + STEPS[si] + '</p><details><summary>All steps</summary><ul class="steps">' + STEPS.map(function (s, i) { return '<li class="' + (i < si ? 'done' : i === si ? 'on' : '') + '">' + s + '</li>'; }).join('') + '</ul></details>';
    q('#tprobe').textContent = 'pH probe: ' + (E.probe ? 'on' : 'off');
    var h = '';
    if (si === 0) {
      h = '<h3>Burette</h3><p>Rinse it first, then fill it with sodium hydroxide using the funnel.</p><div class="row">' + btn('rw', 'Rinse with distilled water') + btn('rn', 'Rinse with NaOH') + '</div><div class="row">' + btn('fill', 'Fill with NaOH (funnel)', true) + '</div>';
    } else if (si === 1) {
      h = '<h3>Burette</h3><div class="row">' + (E.funnel ? btn('nofun', 'Remove the funnel', true) : '<span class="mut">Funnel removed ✓</span>') + ' ' + (E.bubble ? btn('jet', 'Run a little out to fill the jet') : '<span class="mut">Jet filled ✓</span>') + '</div>' +
        '<h3>Pipette</h3><p>Rinse the pipette, then fill it to the line with the filler and run 25.00 cm³ into a clean conical flask.</p><div class="row">' + btn('pw', 'Rinse pipette with water') + btn('pa', 'Rinse pipette with the acid') + '</div><div class="row">' + btn('pip', 'Pipette 25.00 cm³ of acid', true) + '</div>';
    } else if (si === 2) {
      h = '<h3>Indicator</h3><p>Add 2–3 drops.</p><div class="row">' + btn('i1', 'Phenolphthalein', true) + btn('i2', 'Methyl orange', true) + '</div>';
    } else if (si === 3 || si === 5) {
      h = '<h3>Read the burette</h3><p>Read the <b>bottom of the meniscus</b> at eye level, to the nearest 0.05 cm³ (e.g. 12.35).</p><canvas id="bview" width="300" height="360" style="width:150px;height:180px;background:#fff;border-radius:8px;display:block;margin:6px auto"></canvas><div class="row" style="justify-content:center"><input type="number" id="rin" step="0.05" min="0" max="50" placeholder="0.00"> ' + btn('rok', 'Record reading', true) + '</div>';
    } else if (si === 4) {
      h = '<h3>Titrate</h3><label>Tap <output id="rtxt">closed</output></label><input type="range" id="tap" min="0" max="3" step="1" value="' + E.rate + '"><div class="row">' + btn('drop', 'Add one drop') + btn('sw', E.swirl ? 'Swirling ✓' : 'Swirl the flask') + btn('done', 'End point reached', true) + '</div><p class="mut">Go fast at first, then drop by drop near the end. The end point is the first permanent colour change.</p>';
    } else if (si === 6) {
      h = '<h3>Next titration</h3><p>You need at least two titres within 0.10 cm³ of each other.</p><div class="row">' + btn('again', 'Wash the flask and titrate again', true) + '</div>';
    } else {
      var c = concordant(), mean = c.reduce(function (s, t) { return s + t; }, 0) / c.length;
      h = '<h3>Calculate</h3><p>Mean of concordant titres: <b class="big">' + mean.toFixed(2) + ' cm³</b></p><p class="mut">moles NaOH = 0.100 × titre ÷ 1000 → moles acid (1 : 1) → ÷ 0.02500 dm³</p><div class="row"><input type="number" id="cin" step="0.001" placeholder="0.000"> mol dm⁻³ ' + btn('cok', 'Check', true) + '</div>' + (concordant().length ? '' : '') + '<div class="row">' + btn('again', 'Do another titration') + '</div>';
    }
    q('#tbody').innerHTML = h;
    var tb = q('#ttab tbody'); tb.innerHTML = E.titres.map(function (t, i) { return '<tr><td>' + (i === 0 ? 'Rough' : i) + '</td><td>' + t.s.toFixed(2) + '</td><td>' + t.e.toFixed(2) + '</td><td>' + t.v.toFixed(2) + '</td></tr>'; }).join('') || '<tr><td colspan="4" class="mut">No titres yet</td></tr>';
    wire(); if (si === 3 || si === 5) drawView();
  }
  function on(id, f) { var b = q('#' + id); if (b) b.onclick = f; }
  function wire() {
    on('rw', function () { E.rinsedBur = E.rinsedBur === 'naoh' ? 'naoh' : 'water'; LAB.sfx('pour'); fb('Rinsed with distilled water. Water left inside would dilute the NaOH, so rinse with NaOH as well.'); });
    on('rn', function () { E.rinsedBur = 'naoh'; LAB.sfx('pour'); fb('Rinsed with NaOH: now any liquid left inside is the same solution you’re filling it with.', 'good'); });
    on('fill', function () {
      if (!E.rinsedBur) E.errors.burNoRinse = 1; if (E.rinsedBur === 'water') E.errors.burWater = 1;
      funnel.visible = true; E.funnel = true; LAB.sfx('pour'); var r0 = 0.2 + Math.random() * 1.4; animLevel(50.9, Math.round(r0 / 0.05) * 0.05 + 0.012, 1.2, function () { E.buretteFilled = true; E.bubble = true; render(); fb('Filled. Now remove the funnel and run a little liquid out to clear the air bubble from the jet.'); });
    });
    on('nofun', function () { funnel.visible = false; E.funnel = false; LAB.sfx('clink'); render(); });
    on('jet', function () { E.bubble = false; E.flushJet = true; var r = E.reading + 0.35; animLevel(E.reading, r, 0.6, function () { render(); }); LAB.sfx('drip'); });
    on('pw', function () { E.rinsedPip = E.rinsedPip === 'acid' ? 'acid' : 'water'; LAB.sfx('pour'); fb('Rinsed with water. Drops of water left in the pipette would dilute the acid, so rinse with the acid too.'); });
    on('pa', function () { E.rinsedPip = 'acid'; LAB.sfx('pour'); fb('Rinsed with the acid.', 'good'); });
    on('pip', function () {
      if (E.rinsedPip !== 'acid') E.errors.pipWater = E.rinsedPip === 'water' ? 1 : 0;
      flask.visible = true; flask.setColor(0xf4f9ff, 0.35); pipAnim(function () { E.inFlask = Va; updFlask(); render(); fb('25.00 cm³ of acid in the flask. Touch the tip on the inside of the flask, but don’t blow out the last drop.'); });
    });
    on('i1', function () { E.ind = 'phph'; LAB.sfx('drip'); updFlask(); render(); });
    on('i2', function () { E.ind = 'mo'; LAB.sfx('drip'); updFlask(); render(); });
    on('rok', readOK);
    var tap = q('#tap'); if (tap) { var names = ['closed', 'drop by drop', 'slow', 'fast']; var f = function () { E.rate = +tap.value; q('#rtxt').textContent = names[E.rate]; }; tap.oninput = f; f(); }
    on('drop', function () { addBase(0.05, true); });
    on('sw', function () { E.swirl = !E.swirl; render(); });
    on('done', function () { if (E.base <= 0) { fb('Open the tap and add some NaOH first.', 'bad'); return; } E.rate = 0; E.phase = 'readEnd'; stream.visible = false; render(); });
    on('again', function () {
      E.inFlask = 0; E.base = 0; E.ind = null; E.startRead = null; E.phase = 'setup'; E.curve = []; E.lastV = -1; E.local = 0; flask.visible = false; LAB.sfx('water');
      if (E.reading > 25) { E.buretteFilled = false; funnel.visible = false; fb('Not enough left in the burette for another titration: refill it.'); } else fb('Flask washed with distilled water. (Water left in the flask is fine: it doesn’t change the moles of acid.)');
      render();
    });
    on('cok', checkConc);
  }
  function animLevel(a, b, d, done) { var t0 = LAB.time; var f = function () { var k = Math.min(1, (LAB.time - t0) / d); setReading(a + (b - a) * k); if (k < 1) requestAnimationFrame(f); else if (done) done(); }; f(); }
  function pipAnim(done) {
    var t0 = LAB.time, p0 = pip.position.clone(), r0 = pip.rotation.z;
    LAB.sfx('pour');
    var f = function () {
      var k = Math.min(1, (LAB.time - t0) / 2.2), u = Math.min(1, k * 2);
      pip.rotation.z = r0 * (1 - u); pip.position.set(p0.x + (0.03 - p0.x) * u, p0.y + (0.16 - p0.y) * u, p0.z + (0.05 - p0.z) * u);
      pip.userData.liq.visible = k < 0.9; if (k >= 1) { pip.rotation.z = r0; pip.position.copy(p0); pip.userData.liq.visible = false; done(); } else requestAnimationFrame(f);
    }; f();
  }
  // ---------- titrating ----------
  function addBase(v, drop) {
    if (E.reading >= 50) { fb('The burette is empty!', 'bad'); E.rate = 0; return; }
    if (E.inFlask <= 0) return;
    E.base += v; var shown = v;
    if (E.bubble && !E.bubbleGone) { E.bubbleGone = true; shown += 0.3; E.errors.bubble = 1; } // the bubble leaves the jet: the reading drops but less liquid is delivered
    setReading(E.reading + shown);
    // a drop briefly turns the liquid where it lands, unless it's mixed in
    var p = pH(); if (E.ind) E.local = Math.min(1, E.local + (drop ? 0.35 : v * 0.6));
    if (E.probe) E.curve.push([E.base, p]);
    drops.userData.emit(new T.Vector3(0, 0.22, -0.01), new T.Vector3(0, -0.6, 0), 0.01, 0.3);
    if (drop) LAB.sfx('drip', 0.6);
  }
  function update(dt) {
    if (E.phase === 'titrate' && E.startRead != null) {
      var rate = [0, 0, 0.25, 1.1][E.rate];
      if (E.rate === 1) { E.dropT -= dt; if (E.dropT <= 0) { E.dropT = 0.55; addBase(0.05, true); } }
      else if (rate > 0) addBase(rate * dt, false);
      stream.visible = E.rate >= 2; if (stream.visible) { stream.scale.y = 0.2; stream.position.set(0, 0.14, -0.01); }
      if (E.funnel && E.base > 0 && !E.funnelDrip) { E.funnelDrip = 1; E.errors.funnel = 1; LAB.safetyHit('funnel', 0, 'You left the funnel in the burette. Drops from it change the reading during the titration.'); setReading(E.reading - 0.15); }
    }
    E.local = Math.max(0, E.local - dt * (E.swirl ? 1.6 : 0.35));
    if (E.swirl && flask.visible && E.phase === 'titrate') { var t = LAB.time * 6; flask.position.x = Math.cos(t) * 0.004; flask.position.z = -0.01 + Math.sin(t) * 0.004; }
    drops.userData.step(dt, 3);
    if (flask.visible) updFlask();
    if (E.probe && E.curve.length && LAB.time % 0.25 < dt) drawCurve();
    if (stepIx() !== E.lastStep) { E.lastStep = stepIx(); render(); }
  }
  // ---------- burette reading view ----------
  function drawView() {
    var c = q('#bview'); if (!c) return; var x = c.getContext('2d'), w = c.width, h = c.height, r = E.reading;
    var c0 = Math.floor(r) - 1, c1 = c0 + 3, sc = h / (c1 - c0), yOf = function (v) { return (v - c0) * sc; };
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(200,225,255,.55)'; x.fillRect(70, yOf(r) + 6, 160, h);
    x.strokeStyle = '#9aa5b5'; x.lineWidth = 3; x.beginPath(); x.moveTo(70, 0); x.lineTo(70, h); x.moveTo(230, 0); x.lineTo(230, h); x.stroke();
    x.fillStyle = '#111'; x.font = '700 26px sans-serif';
    for (var v = Math.ceil(c0 * 10) / 10; v <= c1; v = Math.round((v + 0.1) * 10) / 10) { var y = yOf(v), whole = Math.abs(v - Math.round(v)) < 0.001, half = Math.abs(v * 2 - Math.round(v * 2)) < 0.001; x.fillRect(70, y - 1, whole ? 80 : half ? 55 : 34, 2); if (whole) x.fillText(String(Math.round(v)), 160, y + 9); }
    // meniscus: concave, bottom at the reading
    x.strokeStyle = '#3b6fb6'; x.lineWidth = 3; x.beginPath(); x.moveTo(70, yOf(r) - 10); x.quadraticCurveTo(150, yOf(r) + 12, 230, yOf(r) - 10); x.stroke();
    x.fillStyle = 'rgba(160,200,245,.5)'; x.beginPath(); x.moveTo(70, yOf(r) - 10); x.quadraticCurveTo(150, yOf(r) + 12, 230, yOf(r) - 10); x.lineTo(230, h); x.lineTo(70, h); x.fill();
  }
  function readOK() {
    var v = parseFloat(q('#rin').value), tr = Math.round(E.reading / 0.05) * 0.05;
    if (isNaN(v)) { fb('Type the reading first.', 'bad'); return; }
    if (Math.abs(v - tr) > 0.051) { E.hint++; LAB.sfx('bad'); fb('Not quite. Read the very bottom of the curved meniscus, and remember a burette reads <b>downwards</b> from 0.', 'bad'); return; }
    LAB.sfx('good');
    if (E.phase === 'readEnd') {
      var t = { s: E.startRead, e: v, v: Math.round((v - E.startRead) * 100) / 100, delivered: E.base, err: Object.assign({}, E.errors) };
      E.titres.push(t); E.phase = 'done'; E.startRead = null; E.errors.bubble = 0; E.errors.funnel = 0;
      var over = endpointCheck(); fb('Titre ' + (E.titres.length === 1 ? '(rough)' : E.titres.length - 1) + ': <b>' + t.v.toFixed(2) + ' cm³</b>. ' + over, over.indexOf('over') >= 0 ? 'bad' : 'good');
      LAB.note('Titration', 'Titre ' + (E.titres.length === 1 ? '(rough)' : E.titres.length - 1) + ': ' + t.s.toFixed(2) + ' → ' + t.e.toFixed(2) + ' = <b>' + t.v.toFixed(2) + ' cm³</b> (' + (E.acid === 'HCl' ? 'HCl' : 'ethanoic acid') + ', ' + (E.ind === 'phph' ? 'phenolphthalein' : 'methyl orange') + ')');
    } else { E.startRead = v; E.phase = 'titrate'; fb('Start reading recorded: ' + v.toFixed(2) + ' cm³. Now open the tap.', 'good'); }
    render();
  }
  function endpointCheck() {
    var p = pH();
    if (E.ind === 'phph') { if (p < 8.2) return 'The colour wasn’t permanent yet: you stopped early.'; if (p > 10.2) return 'That’s overshot: the pink is too dark. Go drop by drop near the end.'; return 'Good end point: just permanently pink.'; }
    if (p < 3.1) return 'Still red: you stopped early.'; if (p > 5.5 && E.acid === 'HCl') return 'Overshot: the end point for methyl orange is the first orange, not yellow.'; return 'Colour change seen.';
  }
  function concordant() {
    var a = E.titres.slice(1).map(function (t) { return t.v; }), best = [];
    for (var i = 0; i < a.length; i++) { var g2 = a.filter(function (b) { return Math.abs(b - a[i]) <= 0.1; }); if (g2.length > best.length) best = g2; }
    return best.length >= 2 ? best : [];
  }
  function checkConc() {
    var v = parseFloat(q('#cin').value), c = concordant(); if (isNaN(v)) return;
    var mean = c.reduce(function (s, t) { return s + t; }, 0) / c.length, fromData = 0.1 * mean / 25;
    if (Math.abs(v - fromData) / fromData > 0.012) { LAB.sfx('bad'); fb('Check the maths: ' + '0.100 × ' + mean.toFixed(2) + ' ÷ 1000 = ' + (0.1 * mean / 1000).toExponential(3) + ' mol NaOH = mol acid. Divide by 0.02500 dm³.', 'bad'); return; }
    var err = (fromData - E.Ca) / E.Ca * 100, msgs = [];
    var all = E.titres.slice(1).filter(function (t) { return c.indexOf(t.v) >= 0; });
    var flags = {}; all.forEach(function (t) { Object.keys(t.err).forEach(function (k) { if (t.err[k]) flags[k] = 1; }); });
    if (E.errors.burWater) msgs.push('the burette was rinsed only with water, which diluted the NaOH (titres too big)');
    if (E.errors.burNoRinse) msgs.push('the burette wasn’t rinsed at all');
    if (E.errors.pipWater) msgs.push('the pipette was rinsed only with water, which diluted the acid');
    if (flags.bubble) msgs.push('an air bubble left the jet during a titre');
    if (flags.funnel) msgs.push('the funnel was left in');
    if (E.acid === 'CH3COOH' && E.ind === 'mo') msgs.push('methyl orange changes colour at pH 3–4, long before a weak acid is neutralised (the equivalence point is about pH 8.7). Use phenolphthalein');
    LAB.note('Titration', 'Concentration of ' + (E.acid === 'HCl' ? 'HCl' : 'ethanoic acid') + ': <b>' + v.toFixed(3) + ' mol dm⁻³</b> (true value ' + E.Ca.toFixed(3) + ', error ' + (err >= 0 ? '+' : '') + err.toFixed(1) + '%)');
    if (Math.abs(err) <= 1.5) { fb('✓ ' + v.toFixed(3) + ' mol dm⁻³. The true value was ' + E.Ca.toFixed(3) + ' (' + (err >= 0 ? '+' : '') + err.toFixed(1) + '%). Excellent technique!', 'good'); LAB.complete('titration', 'Titration done: ' + v.toFixed(3) + ' mol dm⁻³.'); S.best.titration = Math.min(Math.abs(err), S.best.titration == null ? 99 : S.best.titration); LAB.save(); }
    else fb('Your maths is right, but the true concentration was ' + E.Ca.toFixed(3) + ' (' + (err >= 0 ? '+' : '') + err.toFixed(1) + '% out). ' + (msgs.length ? 'Why: ' + msgs.join('; ') + '.' : 'Check your end points: stop at the first permanent colour change.') + ' Start again and fix it.', 'bad');
  }
  function drawCurve() {
    var c = q('#tcurve'); if (!c || c.hidden) return; var x = c.getContext('2d'), w = c.width = c.clientWidth * 2, h = c.height = c.clientHeight * 2;
    x.fillStyle = '#f7f8fb'; x.fillRect(0, 0, w, h); var X0 = 50, Y0 = h - 34, W = w - 70, Hh = h - 50, xm = Math.max(30, E.base + 5);
    x.strokeStyle = '#99a'; x.beginPath(); x.moveTo(X0, 10); x.lineTo(X0, Y0); x.lineTo(X0 + W, Y0); x.stroke();
    x.fillStyle = '#556'; x.font = '20px sans-serif'; for (var p = 0; p <= 14; p += 2) x.fillText(String(p), 14, Y0 - p / 14 * Hh + 6); x.fillText('volume NaOH / cm³', X0 + W - 190, h - 6);
    x.strokeStyle = '#d81b60'; x.lineWidth = 3; x.beginPath(); E.curve.forEach(function (pt, i) { var px = X0 + pt[0] / xm * W, py = Y0 - pt[1] / 14 * Hh; i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke();
  }
  function hint() {
    var si = stepIx(), H2 = ['Rinse the burette with water, then with a little NaOH, then fill it. Remove the funnel and fill the jet.', 'Rinse the pipette with the acid, then deliver exactly 25.00 cm³ into the flask on the white tile.', 'Phenolphthalein works for both acids here: colourless → pink. Methyl orange only suits strong acid + strong base.', 'Burettes read downwards. Read the bottom of the meniscus and give 2 decimal places, ending in 0 or 5.', 'Open the tap to “fast”, then “drop by drop” near the end. Swirl. Stop at the first permanent pale pink.', 'Read the bottom of the meniscus again.', 'Do another titration. Two titres within 0.10 cm³ are concordant.', 'mol NaOH = 0.100 × mean titre ÷ 1000; mol acid = mol NaOH; concentration = mol ÷ 0.02500.'][si];
    fb('💡 ' + H2);
  }
  function reset(full) {
    Object.assign(E, { lastV: -1, ind: null, rinsedBur: null, rinsedPip: null, funnel: false, bubble: true, bubbleGone: false, inFlask: 0, base: 0, buretteFilled: false, rate: 0, local: 0, startRead: null, phase: 'setup', errors: {}, curve: [], funnelDrip: 0 });
    if (full) { E.titres = []; newAcid(); }
    setReading(50.9); flask.visible = false; funnel.visible = false; render(); fb('Fresh start' + (full ? ' with a new acid sample.' : '.'));
  }
  LAB.titration = E;
})();
