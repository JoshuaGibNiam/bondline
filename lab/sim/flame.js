/* Bondline virtual lab: flame tests (east island).
   Light a Bunsen safely (lit splint first, then gas), open the air hole for a blue flame, clean a nichrome loop in HCl,
   dip it in a salt and hold it in the flame. Two unknown salts to identify. Sodium contamination and cobalt glass included. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, S = LAB.state, H = LAB.BENCH_H;
  var X = 3.3, Z = 0.2;
  var g = new T.Group(); g.position.set(X, H, Z); LAB.scene.add(g);
  var ION = {
    Li: { name: 'Lithium chloride', ion: 'Li⁺', col: 0xff1744, word: 'crimson red' },
    Na: { name: 'Sodium chloride', ion: 'Na⁺', col: 0xffb000, word: 'bright yellow-orange' },
    K: { name: 'Potassium chloride', ion: 'K⁺', col: 0xc77dff, word: 'lilac (pale purple)' },
    Ca: { name: 'Calcium chloride', ion: 'Ca²⁺', col: 0xff5a1f, word: 'orange-red (brick red)' },
    Cu: { name: 'Copper(II) chloride', ion: 'Cu²⁺', col: 0x1de9b6, word: 'blue-green' },
    Ba: { name: 'Barium chloride', ion: 'Ba²⁺', col: 0x9be15d, word: 'apple green' },
  };
  var KEYS = Object.keys(ION);
  var U = { A: null, B: null }; (function () { var k = KEYS.slice().sort(function () { return Math.random() - .5; }); U.A = k[0]; U.B = k[1]; })();
  // ---------- 3D ----------
  LAB.box(0.3, 0.012, 0.3, LAB.mat(0x5b5f66, { roughness: 0.95 }), 0.15, 0.006, -0.05, g); // heat-proof mat
  var bun = PR.bunsen(); bun.position.set(0.15, 0.012, -0.05); g.add(bun);
  var hose = LAB.mesh(new T.CylinderGeometry(0.005, 0.005, 0.3, 8), LAB.mat(0xd9792b, { roughness: 0.6 }), 0.13, 0.012, 0.06, g); hose.rotation.set(Math.PI / 2, 0, 0.15);
  var tap = LAB.refs.gasTaps[1];
  var loopG = new T.Group(); loopG.position.set(0.44, 0.02, 0.18); loopG.rotation.set(0, 0.4, Math.PI / 2 - 0.08); g.add(loopG);
  LAB.mesh(new T.CylinderGeometry(0.008, 0.009, 0.08, 12), LAB.mat(0xb9895a), 0, 0.04, 0, loopG);
  LAB.mesh(new T.CylinderGeometry(0.0009, 0.0009, 0.12, 6), LAB.mat(0xb0b6bd, { metalness: 0.9, roughness: 0.3 }), 0, 0.14, 0, loopG);
  var tip = LAB.mesh(new T.TorusGeometry(0.0045, 0.0009, 6, 14), LAB.mat(0xb0b6bd, { metalness: 0.9, roughness: 0.3 }), 0, 0.205, 0, loopG);
  var hcl = PR.beaker(0.025, 0.06, 0xf3f8ff, 0.5); hcl.position.set(0.4, 0, -0.06); g.add(hcl);
  var hl = PR.bottle('Hydrochloric acid', 'conc. CORROSIVE', { r: 0.024, h: 0.09, color: 0xf3f8ff, hz: true }); hl.position.set(0.52, 0, -0.14); g.add(hl);
  var glasses = {};
  KEYS.concat(['A', 'B']).forEach(function (k, i) {
    var wg = PR.watchGlass(k === 'Cu' ? 0x2a9d8f : k === 'A' || k === 'B' ? 0xf2f2ee : 0xf6f6f2); wg.position.set(-0.42 + (i % 4) * 0.105, 0, 0.0 + Math.floor(i / 4) * 0.13); g.add(wg); glasses[k] = wg;
    var lab = LAB.plane(0.08, 0.03, LAB.label([[k.length === 1 && 'AB'.indexOf(k) >= 0 ? 'Unknown ' + k : k + 'Cl' + (k === 'Ca' || k === 'Cu' || k === 'Ba' ? '₂' : ''), 64, '#121a24', 800, 10]], { w: 256, h: 96 }), 0, 0.002, 0.05, 0, wg); lab.rotation.x = -Math.PI / 2;
  });
  var igniter = new T.Group(); igniter.position.set(0.0, 0.01, 0.22); igniter.rotation.y = -0.6; g.add(igniter);
  LAB.box(0.12, 0.02, 0.025, LAB.mat(0xc62828), 0, 0.01, 0, igniter); LAB.mesh(new T.CylinderGeometry(0.003, 0.003, 0.1, 6), LAB.mat(0x9aa3ad, { metalness: 0.8 }), 0.1, 0.01, 0, igniter).rotation.z = Math.PI / 2;
  var sparks = PR.particles(40, 0xffe08a, 0.008); g.add(sparks);
  LAB.benchZone('flame', X, H + 0.3, Z, 2.2, 0.7, 0.9, 'the flame test bench');
  LAB.mapMarks.push({ x: X, z: 0.7, c: '#ffb000' });

  // ---------- state ----------
  var F = { gas: false, lit: false, air: 0, gasT: 0, loop: 'clean', na: false, colour: null, colT: 0, cobalt: false, obs: {}, ids: {}, roar: null, holding: 0 };
  var root = null; function q(s) { return root && root.querySelector(s); }
  var st = LAB.station({ id: 'flame', name: 'Flame test bench', ppe: ['coat', 'goggles'], view: { pos: [X + 0.3, H + 0.42, Z + 0.62], at: [X + 0.36, H + 0.12, Z - 0.06] }, mview: { pos: [X + 0.05, H + 0.5, Z + 0.8], at: [X + 0.05, H - 0.1, Z + 0.05] }, build: build, update: update, leave: function () { if (F.lit) LAB.flameLeft(F.air > 0.5); setCobalt(false); } });
  function fb(t, k) { var f = q('#ffb'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function build(el) {
    root = el;
    el.innerHTML = '<h3>Bunsen burner</h3><div class="row"><button class="b" id="fig">Light the igniter</button><button class="b" id="fgas">Gas tap: off</button></div>' +
      '<label>Air hole <output id="fairt">closed: yellow safety flame</output></label><input type="range" id="fair" min="0" max="1" step="0.05" value="0">' +
      '<h3>Nichrome wire loop</h3><div class="row"><button class="b" id="fclean">Clean: dip in HCl, then into the flame</button></div><div class="row" id="fsalts"></div>' +
      '<div class="row"><button class="b pri" id="fhold">Hold the loop in the flame</button><button class="b" id="fco">View through cobalt blue glass</button></div>' +
      '<p class="fb" id="ffb">Light the igniter first, then turn on the gas. Never the other way round.</p>' +
      '<h3>Observations</h3><table id="fobs"><thead><tr><th>Sample</th><th>Flame colour</th><th>Ion</th></tr></thead><tbody></tbody></table>';
    var s = q('#fsalts'); s.innerHTML = KEYS.concat(['A', 'B']).map(function (k) { return '<button class="b" data-s="' + k + '">' + (k.length === 1 ? 'Unknown ' + k : k + 'Cl' + (k === 'Ca' || k === 'Cu' || k === 'Ba' ? '₂' : '')) + '</button>'; }).join('');
    q('#fig').onclick = ignite; q('#fgas').onclick = toggleGas;
    var air = q('#fair'); air.value = F.air; air.oninput = function () { F.air = +air.value; airTxt(); };
    q('#fclean').onclick = clean; q('#fhold').onclick = hold; q('#fco').onclick = function () { setCobalt(!F.cobalt); };
    s.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { dip(b.dataset.s); }; });
    airTxt(); table(); gasBtn();
  }
  function airTxt() { var t = q('#fairt'); if (t) t.textContent = F.air < 0.3 ? 'closed: yellow safety flame' : F.air < 0.75 ? 'half open' : 'open: blue roaring flame'; bun.userData.collar.rotation.y = F.air * 2; }
  function gasBtn() { var b = q('#fgas'); if (b) { b.textContent = 'Gas tap: ' + (F.gas ? 'ON' : 'off'); b.classList.toggle('on', F.gas); } tap.userData.handle.rotation.y = F.gas ? Math.PI / 2 : 0; }
  var igT = 0;
  function ignite() { igT = 1.2; LAB.sfx('click'); for (var i = 0; i < 18; i++) sparks.userData.emit(new T.Vector3(0.15, 0.16, -0.05), new T.Vector3(0, 0.3, 0), 0.6, 0.4); if (F.gas && !F.lit) light(); else if (!F.gas) fb('Igniter lit. Now turn on the gas.'); }
  function toggleGas() {
    F.gas = !F.gas; gasBtn(); LAB.sfx(F.gas ? 'hiss' : 'click');
    if (F.gas) { F.gasT = 0; if (igT > 0) light(); else fb('Gas on but nothing lit: light it now!', 'bad'); }
    else { if (F.lit) { F.lit = false; fb('Gas off: flame out.'); } }
  }
  function light() {
    F.lit = true; LAB.sfx('whoomp', 0.6); if (!F.roar) F.roar = LAB.loop('roar');
    if (F.air > 0.5) { LAB.safetyHit('airopen', 3, 'Close the air hole before lighting: start with the yellow safety flame, so it lights gently and you can see it.'); }
    fb('Lit! The yellow flame is the safety flame: easy to see. Open the air hole for a hot blue flame for the tests.', 'good');
  }
  function clean() {
    if (!F.lit) { fb('You need a lit burner to burn the loop clean.', 'bad'); return; }
    F.loop = 'clean'; F.na = false; LAB.sfx('drip'); fb('Loop dipped in HCl and held in the flame until it gave no colour: clean.', 'good'); flash(null, 0.8);
  }
  function dip(k) {
    if (F.loop !== 'clean' && F.loop !== k) { F.contam = F.loop; }
    else F.contam = null;
    F.loop = k; LAB.sfx('clink'); fb('Loop dipped in ' + (k.length === 1 ? 'Unknown ' + k : ION[k].name.toLowerCase()) + '. Now hold it in the flame.');
  }
  function sampleIon(k) { return k === 'A' || k === 'B' ? U[k] : k; }
  function hold() {
    if (!F.lit) { fb('Light the burner first.', 'bad'); return; }
    if (F.loop === 'clean') { fb('The loop is clean: no colour. Dip it in a salt first.'); flash(null, 0.6); return; }
    var k = sampleIon(F.loop), c = ION[k].col, note = '';
    if (F.contam && F.contam !== F.loop) { var ck = sampleIon(F.contam); if (ck === 'Na' || k !== 'Na') { c = new T.Color(c).lerp(new T.Color(ION[ck].col), 0.5).getHex(); note = ' The colour looks mixed: the loop wasn’t cleaned after the last sample.'; } F.na = F.na || ck === 'Na'; }
    if (F.air < 0.5) note += ' It’s hard to see in the yellow flame: open the air hole for a blue flame.';
    flash(c, 3.2); F.seen = F.loop; LAB.sfx('fizz');
    var shown = F.cobalt && k !== 'K' && k !== 'Li' ? 'hard to see through the blue glass' : (F.cobalt && k === 'K' ? 'lilac / pink-violet' : ION[k].word);
    if (F.cobalt && sampleIon(F.contam || '') === 'Na' && k === 'K') note = ' The cobalt glass blocks the sodium yellow, so the potassium lilac shows.';
    fb('The flame turns <b>' + shown + '</b>.' + note, note ? '' : 'good');
    F.obs[F.loop] = F.cobalt && k === 'K' ? 'lilac (through cobalt glass)' : (note.indexOf('mixed') >= 0 ? 'mixed: ' + ION[k].word : ION[k].word);
    table();
    F.loop = 'used:' + F.loop; F.contam = F.loop.slice(5);
    F.loop = F.contam; // still loaded until cleaned
  }
  function flash(c, d) { F.colour = c; F.colT = d; }
  function setCobalt(on) { F.cobalt = on; document.body.classList.toggle('cobalt', on); var b = q('#fco'); if (b) b.classList.toggle('on', on); }
  function table() {
    var tb = q('#fobs tbody'); if (!tb) return;
    tb.innerHTML = KEYS.concat(['A', 'B']).map(function (k) {
      var unk = k === 'A' || k === 'B', o = F.obs[k] || '—';
      var idc = unk ? '<select data-u="' + k + '"><option value="">?</option>' + KEYS.map(function (x) { return '<option value="' + x + '"' + (F.ids[k] === x ? ' selected' : '') + '>' + ION[x].ion + '</option>'; }).join('') + '</select>' : ION[k].ion;
      return '<tr><td>' + (unk ? '<b>Unknown ' + k + '</b>' : k + ' salt') + '</td><td>' + o + '</td><td>' + idc + '</td></tr>';
    }).join('');
    tb.querySelectorAll('select').forEach(function (s) { s.onchange = function () { F.ids[s.dataset.u] = s.value; checkIds(); }; });
  }
  function checkIds() {
    if (!F.ids.A || !F.ids.B) return;
    if (!F.obs.A || !F.obs.B) { fb('Test both unknowns in the flame before you decide.', 'bad'); return; }
    var okA = F.ids.A === U.A, okB = F.ids.B === U.B;
    if (okA && okB) { fb('✓ Both right: A is ' + ION[U.A].ion + ', B is ' + ION[U.B].ion + '.', 'good'); LAB.note('Flame tests', 'Unknown A: ' + F.obs.A + ' → <b>' + ION[U.A].ion + '</b>; Unknown B: ' + F.obs.B + ' → <b>' + ION[U.B].ion + '</b>'); LAB.complete('flame', 'Both unknown ions identified.'); }
    else fb((okA ? 'A is right. ' : 'Check A again. ') + (okB ? 'B is right.' : 'Check B again.') + ' Compare with the known salts, and clean the loop between samples.', 'bad');
  }
  // ---------- flame visuals ----------
  function update(dt) {
    if (igT > 0) igT -= dt;
    sparks.userData.step(dt, 1);
    if (F.gas && !F.lit) { F.gasT += dt; if (F.gasT > 4 && !F.warnGas) { F.warnGas = 1; LAB.safetyHit('gasunlit', 5, 'Gas is escaping unlit! Turn the gas off. Always have the lit splint or igniter ready <b>before</b> you turn on the gas.'); } }
  }
  LAB.tick(function (dt, t) {
    var u = bun.userData, fl = u.flame; fl.visible = F.lit;
    if (F.roar) F.roar.set(F.lit ? 0.03 + F.air * 0.12 : 0);
    if (!F.lit) { u.light.intensity = 0; return; }
    var a = F.air, flick = 1 + Math.sin(t * 31) * 0.05 + Math.sin(t * 17) * 0.04;
    var yellow = new T.Color(0xffa31a), blue = new T.Color(0x3d6bff), base = yellow.clone().lerp(blue, a);
    if (F.colT > 0) { F.colT -= dt; if (F.colour) base.lerp(new T.Color(F.colour), Math.min(1, F.colT * 2) * (0.55 + a * 0.4)); }
    u.outer.material.color.copy(base); u.outer.material.opacity = 0.8 - a * 0.45 + (F.colT > 0 && F.colour ? 0.25 : 0);
    u.outer.scale.set(1 - a * 0.25, (1.45 - a * 0.55) * flick, 1 - a * 0.25); u.outer.position.y = 0.06 * (1.45 - a * 0.55);
    u.inner.visible = a > 0.35; u.inner.material.opacity = a * 0.9;
    u.light.intensity = 0.5 + (1 - a) * 0.4; u.light.color.copy(base);
    var tinted = F.colT > 0 && F.colour; u.glow.material.color.copy(base); u.glow.material.opacity = tinted ? 0.95 : 0.55 - a * 0.25;
    u.glow.scale.set(tinted ? 0.13 : 0.08 - a * 0.02, (tinted ? 0.26 : 0.2 - a * 0.07) * flick, 1);
    // the loop moves into the flame while a colour shows
    var inF = F.colT > 0 ? 1 : 0; F.holding += (inF - F.holding) * Math.min(1, dt * 6);
    var hk = F.holding; // rest on the bench → tip of the wire in the hot part of the flame
    loopG.position.set(0.44 + (0.31 - 0.44) * hk, 0.02 + (0.075 - 0.02) * hk, 0.18 + (-0.05 - 0.18) * hk);
    loopG.rotation.set(0, 0.4 * (1 - hk), Math.PI / 2 - 0.08 - 0.6 * hk);
    tip.material.emissive && tip.material.emissive.setHex(F.holding > 0.5 ? 0xff5500 : 0x000000);
  });
  LAB.flame = F;
})();
