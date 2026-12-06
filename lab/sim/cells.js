/* Bondline virtual lab (v41): electrochemistry bench (south-east island, right).
   Voltaic cells: two metal | metal-ion half-cells, a salt bridge and a high-resistance voltmeter.
   e.m.f. = E(right) − E(left), with each electrode potential from the Nernst equation at 298 K:
   E = E° + (0.0592 / n) log[Mⁿ⁺]. Standard electrode potentials are the usual data-book values.
   Electrolysis: aqueous solutions with inert (graphite) or copper electrodes; predict the products at each electrode. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, H = LAB.BENCH_H;
  var X = 4.4, Z = 3.35;
  var g = new T.Group(); g.position.set(X, H, Z); LAB.scene.add(g);

  var MET = {
    Mg: { name: 'Magnesium', ion: 'Mg²⁺', n: 2, E: -2.37, col: 0xc9ced6, sol: 0xf3f7fb, salt: 'MgSO₄' },
    Zn: { name: 'Zinc', ion: 'Zn²⁺', n: 2, E: -0.76, col: 0x9aa3ad, sol: 0xf3f7fb, salt: 'ZnSO₄' },
    Fe: { name: 'Iron', ion: 'Fe²⁺', n: 2, E: -0.44, col: 0x6e6a66, sol: 0xdcecd2, salt: 'FeSO₄' },
    Pb: { name: 'Lead', ion: 'Pb²⁺', n: 2, E: -0.13, col: 0x5d6470, sol: 0xf3f7fb, salt: 'Pb(NO₃)₂' },
    Cu: { name: 'Copper', ion: 'Cu²⁺', n: 2, E: 0.34, col: 0xc46a3c, sol: 0x5fa8e8, salt: 'CuSO₄' },
    Ag: { name: 'Silver', ion: 'Ag⁺', n: 1, E: 0.80, col: 0xd9dde2, sol: 0xf3f7fb, salt: 'AgNO₃' }
  };
  var CONC = [1, 0.1, 0.01, 0.001];
  function Eel(m, c) { return MET[m].E + 0.0592 / MET[m].n * Math.log10(c); }

  // ---------- 3D: voltaic cell ----------
  var cellG = new T.Group(); g.add(cellG);
  function halfCell(x) {
    var o = new T.Group(); o.position.set(x, 0, 0); cellG.add(o);
    var b = PR.beaker(0.045, 0.085, 0x5fa8e8, 0.65); o.add(b);
    var el = LAB.box(0.022, 0.12, 0.003, LAB.mat(0xc46a3c, { metalness: 0.85, roughness: 0.35 }), 0, 0.09, 0, o);
    return { g: o, beaker: b, el: el };
  }
  var L = halfCell(-0.12), Rc = halfCell(0.12);
  var bridge = LAB.mesh(new T.TorusGeometry(0.09, 0.008, 10, 40, Math.PI), LAB.mat(0xf3efe2, { roughness: 0.9 }), 0, 0.075, -0.012, cellG);
  var vm = new T.Group(); vm.position.set(0, 0, -0.14); cellG.add(vm);
  LAB.box(0.14, 0.08, 0.05, LAB.mat(0xf2c230, { roughness: 0.5 }), 0, 0.04, 0, vm);
  var vcan = document.createElement('canvas'); vcan.width = 256; vcan.height = 96; var vx = vcan.getContext('2d');
  var vtex = new T.CanvasTexture(vcan); vtex.encoding = T.sRGBEncoding;
  var vscr = new T.Mesh(new T.PlaneGeometry(0.1, 0.038), new T.MeshBasicMaterial({ map: vtex })); vscr.position.set(0, 0.055, 0.026); vm.add(vscr);
  var redT = LAB.mesh(new T.CylinderGeometry(0.006, 0.006, 0.012, 12), LAB.mat(0xd33f49), 0.04, 0.012, 0.03, vm); redT.rotation.x = Math.PI / 2;
  var blkT = LAB.mesh(new T.CylinderGeometry(0.006, 0.006, 0.012, 12), LAB.mat(0x15181d), -0.04, 0.012, 0.03, vm); blkT.rotation.x = Math.PI / 2;
  function wire(a, b, col) {
    var mid = a.clone().add(b).multiplyScalar(0.5); mid.y += 0.08;
    var curve = new T.QuadraticBezierCurve3(a, mid, b);
    return new T.Mesh(new T.TubeGeometry(curve, 20, 0.0018, 6, false), LAB.mat(col, { roughness: 0.6 }));
  }
  cellG.add(wire(new T.Vector3(-0.12, 0.155, 0), new T.Vector3(-0.04, 0.012, -0.11), 0x15181d));
  cellG.add(wire(new T.Vector3(0.12, 0.155, 0), new T.Vector3(0.04, 0.012, -0.11), 0xd33f49));
  var eflow = PR.particles(30, 0xffe066, 0.006); cellG.add(eflow);

  // ---------- 3D: electrolysis cell ----------
  var elyG = new T.Group(); g.add(elyG); elyG.visible = false;
  var eb = PR.beaker(0.06, 0.1, 0x5fa8e8, 0.65); elyG.add(eb);
  var cath = LAB.box(0.016, 0.13, 0.006, LAB.mat(0x2a2d33, { roughness: 0.7 }), -0.025, 0.1, 0, elyG);
  var anod = LAB.box(0.016, 0.13, 0.006, LAB.mat(0x2a2d33, { roughness: 0.7 }), 0.025, 0.1, 0, elyG);
  var pp = new T.Group(); pp.position.set(0, 0, -0.15); elyG.add(pp);
  LAB.box(0.16, 0.09, 0.07, LAB.mat(0x2f3a55, { roughness: 0.5 }), 0, 0.045, 0, pp);
  LAB.plane(0.12, 0.03, LAB.label([['POWER PACK  6 V d.c.', 46, '#e9edf6']], { w: 512, h: 120, bg: '#2f3a55' }), 0, 0.07, 0.036, 0, pp);
  var ppLed = LAB.mesh(new T.SphereGeometry(0.005, 10, 8), new T.MeshBasicMaterial({ color: 0x441111 }), 0.06, 0.03, 0.036, pp);
  elyG.add(wire(new T.Vector3(-0.025, 0.165, 0), new T.Vector3(-0.04, 0.03, -0.115), 0x15181d));
  elyG.add(wire(new T.Vector3(0.025, 0.165, 0), new T.Vector3(0.04, 0.03, -0.115), 0xd33f49));
  var gasC = PR.particles(60, 0xffffff, 0.0035), gasA = PR.particles(60, 0xffffff, 0.0035); elyG.add(gasC); elyG.add(gasA);
  var cloud = LAB.mesh(new T.CylinderGeometry(0.02, 0.02, 0.05, 16), new T.MeshBasicMaterial({ color: 0x7a3d0c, transparent: true, opacity: 0 }), 0.025, 0.04, 0, elyG);

  LAB.benchZone('cells', X, H + 0.3, 3.15, 1.6, 0.7, 0.9, 'the electrochemistry bench');
  LAB.mapMarks.push({ x: X, z: 3.6, c: '#ffd166' });

  // electrolysis: products for aqueous solutions
  var ELY = {
    cuso4: { name: 'CuSO₄(aq)', sol: 0x5fa8e8, cat: 'Cu', an: 'O2', why: 'Cu²⁺ is lower than H⁺ in the reactivity series (more easily reduced), so copper plates the cathode. Sulfate isn’t oxidised; water is, giving oxygen.' },
    naclc: { name: 'NaCl(aq), concentrated', sol: 0xf3f7fb, cat: 'H2', an: 'Cl2', why: 'Na⁺ is far too reactive to be discharged, so water is reduced to hydrogen. Concentrated chloride is oxidised to chlorine (and NaOH is left in solution).' },
    nacld: { name: 'NaCl(aq), very dilute', sol: 0xf3f7fb, cat: 'H2', an: 'O2', why: 'Hydrogen at the cathode again. With very little chloride, water is oxidised instead, so the anode gives mainly oxygen.' },
    h2so4: { name: 'H₂SO₄(aq), dilute', sol: 0xf3f7fb, cat: 'H2', an: 'O2', why: 'Hydrogen at the cathode and oxygen at the anode, in a 2 : 1 volume ratio: this is the electrolysis of water.' },
    cucl2: { name: 'CuCl₂(aq)', sol: 0x63b39a, cat: 'Cu', an: 'Cl2', why: 'Copper plates the cathode; chloride is oxidised to chlorine at the anode.' },
    ki: { name: 'KI(aq)', sol: 0xf3f7fb, cat: 'H2', an: 'I2', why: 'Hydrogen at the cathode. Iodide is easily oxidised, so iodine forms at the anode and the solution there turns brown.' }
  };
  var CATP = { Cu: 'copper', H2: 'hydrogen', Na: 'sodium' }, ANP = { O2: 'oxygen', Cl2: 'chlorine', I2: 'iodine', CuD: 'copper dissolves' };

  var E = { mode: 'cell', l: 'Zn', r: 'Cu', cl: 1, cr: 1, bridge: true, rec: [], pairs: {}, ely: 'cuso4', elec: 'C', on: false, onT: 0, solved: {}, read: 0 };
  var root = null; function q(s) { return root && root.querySelector(s); }
  LAB.station({ id: 'cells', name: 'Electrochemistry', ppe: ['coat', 'goggles'], view: { pos: [X, H + 0.36, Z + 0.5], at: [X, H + 0.08, Z - 0.04] }, mview: { pos: [X, H + 0.5, Z + 0.72], at: [X, H - 0.08, Z + 0.04] }, build: build, leave: function () { E.on = false; } });
  function fb(t, k) { var f = q('#cfb'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function opt(sel) { return Object.keys(MET).map(function (k) { return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + MET[k].name + ' | ' + MET[k].ion + '</option>'; }).join(''); }
  function copt(sel) { return CONC.map(function (c) { return '<option value="' + c + '"' + (c === sel ? ' selected' : '') + '>' + c + ' mol dm⁻³</option>'; }).join(''); }
  function build(el) {
    root = el;
    el.innerHTML = '<div class="row"><button class="b" data-m="cell">Voltaic cell</button><button class="b" data-m="ely">Electrolysis</button></div><div id="cbody"></div><p class="fb" id="cfb"></p><div id="cextra"></div>';
    el.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { E.mode = b.dataset.m; E.on = false; draw(); }; });
    draw();
  }
  function draw() {
    root.querySelectorAll('[data-m]').forEach(function (b) { b.classList.toggle('on', b.dataset.m === E.mode); });
    cellG.visible = E.mode === 'cell'; elyG.visible = E.mode === 'ely'; fb('');
    var B = q('#cbody');
    if (E.mode === 'cell') {
      B.innerHTML = '<p class="mut">Two half-cells: each metal dips into a solution of its own ions. The voltmeter’s red (+) lead goes to the right-hand electrode.</p>' +
        '<h3>Left half-cell (black lead)</h3><div class="row"><select id="cl" style="width:auto">' + opt(E.l) + '</select><select id="ccl" style="width:auto">' + copt(E.cl) + '</select></div>' +
        '<h3>Right half-cell (red lead)</h3><div class="row"><select id="cr" style="width:auto">' + opt(E.r) + '</select><select id="ccr" style="width:auto">' + copt(E.cr) + '</select></div>' +
        '<div class="row"><button class="b" id="cbr">Salt bridge: in</button><button class="b" id="cswap">Swap the half-cells</button></div>' +
        '<div class="row" style="align-items:baseline;gap:10px"><span class="big" id="cv">0.00 V</span><span class="mut" id="cvn"></span></div>' +
        '<div class="row"><button class="b pri" id="crec">Record this cell</button></div><h3>Recorded cells</h3><div style="overflow-x:auto"><table id="ctab"></table></div>' +
        '<details style="margin-top:8px;font-size:13.5px;color:#aeb9d3"><summary>Standard electrode potentials</summary><table>' + Object.keys(MET).map(function (k) { var m = MET[k]; return '<tr><td>' + m.ion + ' + ' + m.n + 'e⁻ ⇌ ' + k + '</td><td>' + (m.E > 0 ? '+' : '−') + Math.abs(m.E).toFixed(2) + ' V</td></tr>'; }).join('') + '</table></details>';
      q('#cl').onchange = function () { E.l = this.value; upd(); }; q('#cr').onchange = function () { E.r = this.value; upd(); };
      q('#ccl').onchange = function () { E.cl = +this.value; upd(); }; q('#ccr').onchange = function () { E.cr = +this.value; upd(); };
      q('#cbr').onclick = function () { E.bridge = !E.bridge; upd(); LAB.sfx('click'); };
      q('#cswap').onclick = function () { var t = E.l; E.l = E.r; E.r = t; t = E.cl; E.cl = E.cr; E.cr = t; q('#cl').value = E.l; q('#cr').value = E.r; q('#ccl').value = E.cl; q('#ccr').value = E.cr; upd(); };
      q('#crec').onclick = record;
      upd(); table();
    } else {
      B.innerHTML = '<p class="mut">Pass a current through an aqueous solution. Watch both electrodes, test any gas, then say what forms at each.</p>' +
        '<h3>Solution</h3><div class="row"><select id="ce" style="width:auto">' + Object.keys(ELY).map(function (k) { return '<option value="' + k + '"' + (k === E.ely ? ' selected' : '') + '>' + ELY[k].name + '</option>'; }).join('') + '</select></div>' +
        '<h3>Electrodes</h3><div class="row"><button class="b" data-el="C">Graphite (inert)</button><button class="b" data-el="Cu">Copper</button></div>' +
        '<div class="row"><button class="b pri" id="con">Switch on</button><button class="b" id="ctest">Test the gases</button></div>' +
        '<h3>What forms?</h3><div class="row" style="align-items:center"><span style="width:76px">Cathode (−)</span><select id="cpc" style="width:auto"><option value="">?</option>' + Object.keys(CATP).map(function (k) { return '<option value="' + k + '">' + CATP[k] + '</option>'; }).join('') + '</select></div>' +
        '<div class="row" style="align-items:center"><span style="width:76px">Anode (+)</span><select id="cpa" style="width:auto"><option value="">?</option>' + Object.keys(ANP).map(function (k) { return '<option value="' + k + '">' + ANP[k] + '</option>'; }).join('') + '</select></div>' +
        '<div class="row"><button class="b pri" id="cchk">Check</button></div><p class="mut" id="csolved"></p>';
      q('#ce').onchange = function () { E.ely = this.value; E.on = false; resetEly(); };
      root.querySelectorAll('[data-el]').forEach(function (b) { b.onclick = function () { E.elec = b.dataset.el; E.on = false; resetEly(); }; });
      q('#con').onclick = function () { E.on = !E.on; E.onT = 0; this.textContent = E.on ? 'Switch off' : 'Switch on'; ppLed.material.color.set(E.on ? 0xff3b30 : 0x441111); LAB.sfx('click'); if (E.on) fb('Current flowing. Watch the electrodes…'); };
      q('#ctest').onclick = testGas; q('#cchk').onclick = checkEly;
      resetEly();
    }
  }
  function resetEly() {
    if (!root || E.mode !== 'ely') return;
    root.querySelectorAll('[data-el]').forEach(function (b) { b.classList.toggle('on', b.dataset.el === E.elec); });
    var s = ELY[E.ely]; eb.setColor(s.sol, s.sol === 0xf3f7fb ? 0.35 : 0.65);
    var em = E.elec === 'Cu' ? 0xc46a3c : 0x2a2d33; cath.material.color.set(em); anod.material.color.set(em); anod.scale.set(1, 1, 1); cloud.material.opacity = 0;
    cath.material.metalness = anod.material.metalness = E.elec === 'Cu' ? 0.85 : 0.1;
    var b = q('#con'); if (b) b.textContent = 'Switch on'; ppLed.material.color.set(0x441111);
    q('#csolved').textContent = Object.keys(E.solved).length ? 'Solved: ' + Object.keys(E.solved).map(function (k) { return k; }).join(', ') : '';
  }
  function products() { var s = ELY[E.ely]; return { cat: s.cat, an: E.elec === 'Cu' ? 'CuD' : s.an }; }
  function testGas() {
    if (E.onT < 2) { fb('Switch on and let it run for a few seconds first.', 'bad'); return; }
    var p = products(), out = [];
    if (p.cat === 'H2') out.push('Cathode gas: a lighted splint gives a <b>squeaky pop</b>.'); else out.push('Cathode: no gas; a pink-brown coating is building up.');
    if (p.an === 'O2') out.push('Anode gas: it <b>relights a glowing splint</b>.');
    else if (p.an === 'Cl2') out.push('Anode gas: pale green-yellow, and it <b>bleaches damp blue litmus</b> (turns it red first).');
    else if (p.an === 'I2') out.push('Anode: no gas, but the solution around it turns <b>brown</b>.');
    else out.push('Anode: no gas, and the copper electrode is getting <b>thinner</b>.');
    fb(out.join('<br>'));
  }
  function checkEly() {
    var p = products(), c = q('#cpc').value, a = q('#cpa').value;
    if (E.onT < 2) { fb('Run the electrolysis first and look at what happens.', 'bad'); return; }
    if (c === p.cat && a === p.an) {
      var key = ELY[E.ely].name + (E.elec === 'Cu' ? ' (Cu electrodes)' : '');
      E.solved[key] = 1; fb('✓ Right. ' + ELY[E.ely].why + (E.elec === 'Cu' ? ' With a copper anode, the anode itself is oxidised: Cu → Cu²⁺ + 2e⁻ (this is how copper is purified).' : ''), 'good');
      q('#csolved').textContent = 'Solved: ' + Object.keys(E.solved).join(', ');
      if (Object.keys(E.solved).length >= 3) { LAB.note('Electrolysis', 'Products predicted for: ' + Object.keys(E.solved).join('; ') + '.'); LAB.complete('electrolysis', 'Electrolysis products worked out for three solutions.'); }
    } else fb('Not quite. ' + (c !== p.cat ? 'At the cathode, compare the metal ion with H⁺: is the metal less reactive than hydrogen? ' : '') + (a !== p.an ? 'At the anode, think about the electrode material first, then whether there is a halide to oxidise.' : ''), 'bad');
  }
  function emf() {
    if (!E.bridge) return 0;
    return Eel(E.r, E.cr) - Eel(E.l, E.cl);
  }
  function upd() {
    if (!root || E.mode !== 'cell') return;
    var v = emf();
    L.el.material.color.set(MET[E.l].col); Rc.el.material.color.set(MET[E.r].col);
    L.beaker.setColor(MET[E.l].sol, MET[E.l].sol === 0xf3f7fb ? 0.35 : 0.3 + 0.35 * E.cl); Rc.beaker.setColor(MET[E.r].sol, MET[E.r].sol === 0xf3f7fb ? 0.35 : 0.3 + 0.35 * E.cr);
    bridge.visible = E.bridge; q('#cbr').textContent = 'Salt bridge: ' + (E.bridge ? 'in' : 'out');
    q('#cv').textContent = (v < 0 ? '−' : '') + Math.abs(v).toFixed(2) + ' V';
    var pos = v >= 0 ? E.r : E.l, neg = v >= 0 ? E.l : E.r;
    q('#cvn').innerHTML = !E.bridge ? 'No salt bridge: the circuit is incomplete, so no reading.' : Math.abs(v) < 0.005 ? 'No difference between the half-cells.' :
      '<b>' + MET[pos].name + '</b> is the positive electrode (reduction: ' + MET[pos].ion + ' gains electrons). Electrons flow through the wire from ' + MET[neg].name.toLowerCase() + ' to ' + MET[pos].name.toLowerCase() + '.' + (v < 0 ? ' The reading is negative because the red lead is on the negative electrode.' : '');
    E.read = v; drawVM(v);
  }
  function drawVM(v) {
    vx.fillStyle = '#c8d8b8'; vx.fillRect(0, 0, 256, 96); vx.fillStyle = '#1e2a14'; vx.font = '700 58px "JetBrains Mono", monospace'; vx.textAlign = 'right';
    vx.fillText((v < 0 ? '-' : ' ') + Math.abs(v).toFixed(2), 210, 70); vx.font = '700 30px sans-serif'; vx.fillText('V', 246, 70); vtex.needsUpdate = true;
  }
  drawVM(0);
  function record() {
    if (!E.bridge) { fb('Put the salt bridge in first: without it there is no complete circuit.', 'bad'); return; }
    var v = emf(), r = { l: E.l, r: E.r, cl: E.cl, cr: E.cr, v: v }; E.rec.unshift(r); if (E.rec.length > 10) E.rec.pop();
    if (E.l !== E.r) E.pairs[[E.l, E.r].sort().join('-')] = Math.abs(v);
    LAB.sfx('pop', 0.5); table();
    var n = Object.keys(E.pairs).length;
    if (n >= 3) {
      var best = Object.keys(E.pairs).sort(function (a, b) { return E.pairs[b] - E.pairs[a]; })[0];
      LAB.note('Cells', 'Measured ' + n + ' cells. Biggest e.m.f.: ' + best.replace('-', ' / ') + ' at ' + E.pairs[best].toFixed(2) + ' V (the two metals furthest apart in the electrochemical series).');
      LAB.complete('cells', 'Three voltaic cells measured.');
    } else fb('Recorded. Measure ' + (3 - n) + ' more cell' + (3 - n === 1 ? '' : 's') + ' with different pairs of metals for the mission.');
  }
  function table() {
    var tb = q('#ctab'); if (!tb) return;
    tb.innerHTML = '<thead><tr><th>Left</th><th>Right</th><th>e.m.f.</th></tr></thead><tbody>' + E.rec.map(function (r) { return '<tr><td>' + r.l + ' | ' + MET[r.l].ion + ' ' + r.cl + ' M</td><td>' + r.r + ' | ' + MET[r.r].ion + ' ' + r.cr + ' M</td><td>' + (r.v < 0 ? '−' : '+') + Math.abs(r.v).toFixed(2) + ' V</td></tr>'; }).join('') + '</tbody>';
  }
  var flowT = 0;
  LAB.tick(function (dt) {
    // electrons drift along the wire from the negative electrode, when the circuit is complete
    if (cellG.visible && E.bridge && Math.abs(E.read) > 0.01 && LAB.current && LAB.current() && LAB.current().id === 'cells') {
      flowT += dt; if (flowT > 0.12) { flowT = 0; var negX = E.read >= 0 ? -0.12 : 0.12; eflow.userData.emit(new T.Vector3(negX, 0.16, 0), new T.Vector3(-negX * 1.2, 0.04, -0.3), 0.01, 0.5); }
    }
    eflow.userData.step(dt, 0.1);
    if (elyG.visible && E.on) {
      E.onT += dt; var p = products();
      if (p.cat === 'H2' && Math.random() < 0.6) gasC.userData.emit(new T.Vector3(-0.025 + (Math.random() - 0.5) * 0.01, 0.03 + Math.random() * 0.06, 0.004), new T.Vector3(0, 0.07, 0), 0.01, 0.9);
      if (p.cat === 'Cu') cath.material.color.lerp(new T.Color(0xc46a3c), dt * 0.25), cath.material.metalness = Math.min(0.85, cath.material.metalness + dt * 0.1);
      if ((p.an === 'O2' && Math.random() < 0.3) || (p.an === 'Cl2' && Math.random() < 0.45)) gasA.userData.emit(new T.Vector3(0.025 + (Math.random() - 0.5) * 0.01, 0.03 + Math.random() * 0.06, 0.004), new T.Vector3(0, 0.07, 0), 0.01, 0.9);
      if (p.an === 'Cl2') eb.setColor(new T.Color(eb.userData.liq.material.color.getHex()).lerp(new T.Color(0xe9f2c8), dt * 0.05).getHex());
      if (p.an === 'I2') cloud.material.opacity = Math.min(0.55, cloud.material.opacity + dt * 0.05);
      if (p.an === 'CuD') anod.scale.z = Math.max(0.35, anod.scale.z - dt * 0.02);
      if (E.ely === 'cuso4' && E.elec === 'C') eb.setColor(new T.Color(eb.userData.liq.material.color.getHex()).lerp(new T.Color(0xcfe3f5), dt * 0.02).getHex(), 0.6);
    }
    gasC.userData.step(dt, -0.05); gasA.userData.step(dt, -0.05);
  });
  LAB.cells = E;
})();
