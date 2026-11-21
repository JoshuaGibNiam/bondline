/* Bondline virtual lab: test-tube reactions for organic functional groups (west wall bench).
   Four unknown liquids (from cyclohexene, ethanol, propanal, propanone, ethanoic acid, 2-methylpropan-2-ol)
   and seven reagents. Some tests need a warm water bath. Heating organics over a flame is a safety mistake. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, S = LAB.state, H = LAB.BENCH_H;
  var g = new T.Group(); g.position.set(-7.58, H, -1.5); g.rotation.y = Math.PI / 2; LAB.scene.add(g);
  var CMP = {
    hexene: { name: 'Cyclohexene', cls: 'alkene' }, ethanol: { name: 'Ethanol', cls: 'primary alcohol' }, propanal: { name: 'Propanal', cls: 'aldehyde' },
    propanone: { name: 'Propanone', cls: 'ketone' }, acid: { name: 'Ethanoic acid', cls: 'carboxylic acid' }, tbuoh: { name: '2-Methylpropan-2-ol', cls: 'tertiary alcohol' },
  };
  // reagent: start colour, needs warming, results by compound: [colour, effect, words]
  var RG = {
    br2: { name: 'Bromine water', c0: 0xe8822a, warm: false, pos: { hexene: [0xf4f7fb, null, 'orange → colourless (decolourised)'] }, neg: 'stays orange' },
    cr: { name: 'Acidified K₂Cr₂O₇', c0: 0xf08a24, warm: true, pos: { ethanol: [0x2e8b57, null, 'orange → green'], propanal: [0x2e8b57, null, 'orange → green'] }, neg: 'stays orange' },
    tol: { name: 'Tollens’ reagent', c0: 0xf1f3f5, warm: true, pos: { propanal: [0xbfc4ca, 'mirror', 'silver mirror on the tube'] }, neg: 'no change' },
    feh: { name: 'Fehling’s solution', c0: 0x1f5fd1, warm: true, pos: { propanal: [0x4c7a3a, 'ppt:0xb5401f', 'blue → brick-red precipitate'] }, neg: 'stays blue' },
    dnph: { name: '2,4-DNPH (Brady’s)', c0: 0xf6a623, warm: false, pos: { propanal: [0xf6a623, 'ppt:0xff8c00', 'orange precipitate'], propanone: [0xf6a623, 'ppt:0xff8c00', 'orange precipitate'] }, neg: 'no precipitate' },
    nahco3: { name: 'Sodium hydrogencarbonate', c0: 0xf4f7fb, warm: false, pos: { acid: [0xf4f7fb, 'fizz', 'fizzing: CO₂ gas'] }, neg: 'no fizzing' },
    iod: { name: 'Iodine + NaOH (iodoform)', c0: 0xf1d98a, warm: true, pos: { ethanol: [0xf6efd6, 'ppt:0xf2d64b', 'pale yellow precipitate (antiseptic smell)'], propanone: [0xf6efd6, 'ppt:0xf2d64b', 'pale yellow precipitate (antiseptic smell)'] }, neg: 'no precipitate' },
  };
  var RK = Object.keys(RG);
  var pool = Object.keys(CMP).sort(function () { return Math.random() - .5; }).slice(0, 4), UNK = { A: pool[0], B: pool[1], C: pool[2], D: pool[3] };
  // ---------- 3D ----------
  var rack = PR.rack(6); rack.position.set(0.05, 0, 0.12); g.add(rack);
  var slots = [];
  for (var i = 0; i < 6; i++) { slots.push({ x: 0.05 - 0.1 + (i - 2.5) * 0.04 + 0.1, tube: null }); }
  var reag = {};
  RK.forEach(function (k, i) { var b = PR.bottle(RG[k].name.replace(/ \(.*\)/, ''), k === 'tol' ? 'make fresh' : '', { r: 0.02, h: 0.075, brown: k === 'tol' || k === 'iod', color: RG[k].c0, hz: k === 'br2' || k === 'cr' || k === 'dnph' }); b.position.set(-0.36 + i * 0.075, 0, -0.14); g.add(b); reag[k] = b; });
  var unk = {};
  ['A', 'B', 'C', 'D'].forEach(function (k, i) { var b = PR.bottle('Unknown ' + k, 'organic liquid', { r: 0.018, h: 0.065, color: 0xf6f9ff, hz: true }); b.position.set(-0.5 + i * 0.06, 0, 0.1); g.add(b); unk[k] = b; });
  var hp = PR.hotplate(); hp.position.set(0.45, 0, 0.02); g.add(hp);
  var bath = PR.beaker(0.055, 0.1, 0xcfe6ff, 0.55); bath.position.set(0.45, 0.076, 0.02); g.add(bath);
  var therm = LAB.mesh(new T.CylinderGeometry(0.0025, 0.0025, 0.2, 8), LAB.glassMat({ opacity: 0.5 }), 0.47, 0.17, 0.0, g); therm.rotation.z = 0.2;
  var steam = PR.particles(40, 0xffffff, 0.02); g.add(steam);
  var bubbles = PR.particles(60, 0xffffff, 0.004); g.add(bubbles);
  var bun = PR.bunsen(); bun.position.set(0.3, 0, -0.1); g.add(bun);
  LAB.benchZone('tests', -7.6, H + 0.3, -1.5, 0.8, 0.7, 2.0, 'the test-tube bench');
  LAB.mapMarks.push({ x: -7.4, z: -1.5, c: '#2fbf7a' });

  var E = { sel: 'A', bathOn: false, temp: 21, obs: {}, ids: {}, next: 0, warmTube: null, warmT: 0 };
  var root = null; function q(s) { return root && root.querySelector(s); }
  LAB.station({ id: 'tests', name: 'Test-tube reactions', ppe: ['coat', 'goggles', 'gloves'], view: { pos: [-7.0, H + 0.4, -1.78], at: [-7.6, H + 0.1, -1.86] }, mview: { pos: [-6.85, H + 0.5, -1.7], at: [-7.55, H - 0.1, -1.72] }, build: build, update: update });
  function fb(t, k) { var f = q('#ofb'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function build(el) {
    root = el;
    el.innerHTML = '<p class="mut">Pick an unknown, then a reagent. 1 cm³ of each goes into a clean test tube.</p><h3>Unknown</h3><div class="row" id="ou">' + ['A', 'B', 'C', 'D'].map(function (k) { return '<button class="b" data-u="' + k + '">' + k + '</button>'; }).join('') + '</div>' +
      '<h3>Reagent</h3><div class="row" id="or">' + RK.map(function (k) { return '<button class="b" data-r="' + k + '">' + RG[k].name + (RG[k].warm ? ' 🌡' : '') + '</button>'; }).join('') + '</div>' +
      '<h3>Heating</h3><div class="row"><button class="b" id="obath">Water bath: off</button><span class="mut" id="otemp">21 °C</span></div><div class="row"><button class="b" id="owarm">Warm the last tube in the water bath</button><button class="b" id="obun">Heat it over a Bunsen</button></div>' +
      '<p class="fb" id="ofb"></p><h3>Results</h3><div style="overflow-x:auto"><table id="otab"></table></div><h3>Identify</h3><div id="oid"></div>';
    q('#ou').querySelectorAll('[data-u]').forEach(function (b) { b.onclick = function () { E.sel = b.dataset.u; sel(); }; });
    q('#or').querySelectorAll('[data-r]').forEach(function (b) { b.onclick = function () { test(b.dataset.r); }; });
    q('#obath').onclick = function () { E.bathOn = !E.bathOn; q('#obath').textContent = 'Water bath: ' + (E.bathOn ? 'heating' : 'off'); hp.userData.led.material.color.set(E.bathOn ? 0xff3b30 : 0x441111); LAB.sfx('click'); };
    q('#owarm').onclick = function () { warm(false); }; q('#obun').onclick = function () { warm(true); };
    sel(); table();
  }
  function sel() { q('#ou').querySelectorAll('[data-u]').forEach(function (b) { b.classList.toggle('on', b.dataset.u === E.sel); }); }
  var tubes = [];
  function test(rk) {
    var r = RG[rk], u = E.sel, cmp = UNK[u];
    var slot = E.next % 6; E.next++;
    if (slots[slot].tube) g.remove(slots[slot].tube);
    var t = PR.testTube(r.c0); t.position.set(-0.075 + slot * 0.04, 0.008, 0.12); g.add(t); slots[slot].tube = t;
    t.setFill(0.55); t.setColor(r.c0, rk === 'tol' || rk === 'nahco3' ? 0.35 : 0.8);
    t.userData.test = { rk: rk, u: u, cmp: cmp, warmed: false, done: false, t0: LAB.time };
    LAB.sfx('pour', 0.6); E.last = t;
    if (!r.warm) setTimeout(function () { result(t); }, 700); else fb(r.name + ' added to unknown ' + u + '. This test needs <b>warming in a water bath</b> (about 60 °C).');
    if (rk === 'tol') setTimeout(function () { LAB.toast('Tollens’ reagent must be made fresh and poured away straight after use: left standing it can form explosive silver compounds.', 'sup', 7000); }, 1200);
  }
  function warm(flame) {
    var t = E.last; if (!t || t.userData.test.done) { fb('Add a reagent to a tube first.', 'bad'); return; }
    if (flame) { LAB.safetyHit('organicflame', 8, '<b>Never heat flammable organic liquids over a Bunsen flame.</b> Use a hot water bath, with no flames nearby.'); return; }
    if (E.temp < 50) { fb('The water bath is only ' + Math.round(E.temp) + ' °C. Switch it on and wait until it’s about 60 °C.', 'bad'); return; }
    E.warmTube = t; E.warmT = 2.2; t.userData.from = t.position.clone(); LAB.sfx('clink');
  }
  function result(t) {
    var d = t.userData.test; if (d.done) return; d.done = true;
    var r = RG[d.rk], p = r.pos[d.cmp], words = p ? p[2] : r.neg;
    if (p) {
      var tw = { t: 0 }; var c0 = new T.Color(r.c0), c1 = new T.Color(p[0]);
      var step = function () { tw.t += 0.04; t.setColor(c0.clone().lerp(c1, Math.min(1, tw.t)).getHex(), d.rk === 'br2' ? 0.8 - 0.45 * Math.min(1, tw.t) : null); if (tw.t < 1) setTimeout(step, 40); }; step();
      if (p[1] === 'mirror') setTimeout(function () { t.userData.mirror.visible = true; }, 600);
      if (p[1] && p[1].indexOf('ppt:') === 0) setTimeout(function () { var m = t.userData.ppt; m.material.color.set(+p[1].slice(4)); m.visible = true; m.scale.y = 1.4; }, 500);
      if (p[1] === 'fizz') { t.userData.fizz = 3; LAB.sfx('fizz'); }
      LAB.sfx('pop', 0.6);
    }
    E.obs[d.u] = E.obs[d.u] || {}; E.obs[d.u][d.rk] = { w: words, pos: !!p };
    fb('Unknown ' + d.u + ' + ' + r.name + ': <b>' + words + '</b>.', p ? 'good' : '');
    table();
  }
  function table() {
    var tb = q('#otab'); if (!tb) return;
    tb.innerHTML = '<thead><tr><th></th>' + RK.map(function (k) { return '<th title="' + RG[k].name + '">' + { br2: 'Br₂', cr: 'Cr₂O₇²⁻', tol: 'Tollens', feh: 'Fehling', dnph: 'DNPH', nahco3: 'NaHCO₃', iod: 'I₂/OH⁻' }[k] + '</th>'; }).join('') + '</tr></thead><tbody>' +
      ['A', 'B', 'C', 'D'].map(function (u) { return '<tr><td><b>' + u + '</b></td>' + RK.map(function (k) { var o = E.obs[u] && E.obs[u][k]; return '<td title="' + (o ? o.w : '') + '">' + (o ? (o.pos ? '✔︎' : '✗') : '') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
    var idd = q('#oid'); idd.innerHTML = ['A', 'B', 'C', 'D'].map(function (u) { return '<div class="row" style="align-items:center"><b style="width:22px">' + u + '</b><select data-i="' + u + '"><option value="">?</option>' + Object.keys(CMP).map(function (k) { return '<option value="' + k + '"' + (E.ids[u] === k ? ' selected' : '') + '>' + CMP[k].name + '</option>'; }).join('') + '</select></div>'; }).join('') + '<button class="b pri" id="ocheck">Check my answers</button><p class="mut">✔︎ = positive result, ✗ = negative. Hover a tick for the details.</p>';
    idd.querySelectorAll('select').forEach(function (s) { s.onchange = function () { E.ids[s.dataset.i] = s.value; }; });
    q('#ocheck').onclick = check;
  }
  function check() {
    var right = 0, wrong = [];
    ['A', 'B', 'C', 'D'].forEach(function (u) { if (E.ids[u] === UNK[u]) right++; else wrong.push(u); });
    var tested = ['A', 'B', 'C', 'D'].filter(function (u) { return E.obs[u] && Object.keys(E.obs[u]).length >= 2; }).length;
    if (tested < 4) { fb('Run at least two tests on every unknown first.', 'bad'); return; }
    if (!wrong.length) {
      fb('✓ All four correct!', 'good');
      LAB.note('Organic tests', ['A', 'B', 'C', 'D'].map(function (u) { return u + ' = <b>' + CMP[UNK[u]].name + '</b> (' + CMP[UNK[u]].cls + ')'; }).join('; '));
      LAB.complete('organic', 'All four unknown liquids identified.');
    } else fb(right + ' of 4 right. Look again at ' + wrong.join(', ') + '. Tip: an aldehyde gives Tollens’ and Fehling’s, a ketone gives DNPH but not Tollens’, and iodoform needs a CH₃CO– or CH₃CH(OH)– group.', 'bad');
  }
  function update(dt) {}
  LAB.tick(function (dt) {
    if (E.bathOn) E.temp = Math.min(62, E.temp + dt * 1.4); else E.temp = Math.max(21, E.temp - dt * 0.4);
    var tt = q('#otemp'); if (tt) tt.textContent = Math.round(E.temp) + ' °C';
    if (E.temp > 45 && Math.random() < (E.temp - 45) / 40) steam.userData.emit(new T.Vector3(0.45 + (Math.random() - .5) * 0.06, 0.18, 0.02), new T.Vector3(0, 0.08, 0), 0.02, 1.5);
    steam.userData.step(dt, -0.02);
    if (E.warmTube) {
      var t = E.warmTube; E.warmT -= dt;
      var k = Math.min(1, (2.2 - E.warmT) / 0.4), back = E.warmT < 0.4 ? E.warmT / 0.4 : 1;
      var from = t.userData.from; t.position.set(from.x + (0.45 - from.x) * k * back, from.y + 0.05 * k * back, from.z + (0.02 - from.z) * k * back);
      if (E.warmT <= 0) { t.position.copy(from); E.warmTube = null; t.userData.test.warmed = true; result(t); }
    }
    slots.forEach(function (s) { var t = s.tube; if (t && t.userData.fizz > 0) { t.userData.fizz -= dt; for (var i = 0; i < 2; i++) bubbles.userData.emit(new T.Vector3(t.position.x + (Math.random() - .5) * 0.01, 0.03, t.position.z), new T.Vector3(0, 0.12, 0), 0.01, 0.6); } });
    bubbles.userData.step(dt, -0.05);
  });
  LAB.tests = E; if (/[?&]test\b/.test(location.search)) E._unk = UNK;
})();
