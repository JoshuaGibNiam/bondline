/* Bondline virtual lab (v42): organic synthesis in the fume cupboard. Make aspirin from salicylic acid.
   2-hydroxybenzoic acid + ethanoic anhydride → 2-(acetyloxy)benzoic acid (aspirin) + ethanoic acid, with an acid catalyst.
   Each choice changes the result: the reagent (anhydride vs acid), catalyst, water-bath temperature and time,
   cooling, how you filter and recrystallise. Then weigh it, find the yield, take a melting point, do the FeCl₃
   test for unreacted phenol, and send your product to the NMR suite. M(salicylic acid) = 138.12, M(aspirin) = 180.16. */
(function () {
  'use strict';
  var LAB = window.LAB; if (!LAB || !LAB.R) return;
  var T = LAB.T, PR = LAB.props, H = LAB.BENCH_H, hood = LAB.refs.hood;
  if (!hood) return;
  var X = hood.cx, Z = -5.6;
  var g = new T.Group(); g.position.set(X, H, Z); LAB.scene.add(g);
  var MSA = 138.12, MASP = 180.16;

  // ---------- 3D ----------
  var hp = PR.hotplate(); hp.position.set(-0.05, 0, 0.05); g.add(hp);
  var bath = PR.beaker(0.07, 0.09, 0xcfe6ff, 0.55); bath.position.set(-0.05, 0.075, 0.05); g.add(bath);
  var flask = PR.flask(0xf6f6f2); flask.position.set(-0.05, 0.08, 0.05); flask.setFill(0.01); g.add(flask);
  var sa = PR.bottle('Salicylic acid', '2-hydroxybenzoic acid', { r: 0.024, h: 0.07, color: 0xf7f7f2 }); sa.position.set(-0.45, 0, 0.14); g.add(sa);
  var anh = PR.bottle('Ethanoic anhydride', 'CORROSIVE · lachrymator', { r: 0.024, h: 0.085, color: 0xf3f8ff, hz: true }); anh.position.set(-0.36, 0, 0.14); g.add(anh);
  var acd = PR.bottle('Ethanoic acid', 'glacial', { r: 0.022, h: 0.08, color: 0xf3f8ff, hz: true }); acd.position.set(-0.28, 0, 0.16); g.add(acd);
  var h2so4 = PR.bottle('Conc. H₂SO₄', 'CORROSIVE', { r: 0.018, h: 0.06, color: 0xf3f8ff, hz: true }); h2so4.position.set(-0.2, 0, 0.16); g.add(h2so4);
  var fecl3 = PR.bottle('FeCl₃(aq)', 'neutral', { r: 0.016, h: 0.055, color: 0xe8b04a }); fecl3.position.set(0.42, 0, 0.16); g.add(fecl3);
  var ice = PR.beaker(0.06, 0.07, 0xe9f6ff, 0.6); ice.position.set(0.18, 0, 0.12); g.add(ice);
  var cubes = []; for (var i = 0; i < 7; i++) { var c = LAB.box(0.016, 0.016, 0.016, LAB.glassMat({ opacity: 0.5, color: 0xffffff }), 0.18 + (Math.random() - 0.5) * 0.06, 0.03 + Math.random() * 0.02, 0.12 + (Math.random() - 0.5) * 0.06, g, false); cubes.push(c); }
  // Büchner funnel and flask
  var bf = PR.flask(0xf3f8ff); bf.position.set(0.36, 0, -0.06); g.add(bf);
  var funnel = PR.lathe([[0.012, 0], [0.012, 0.03], [0.04, 0.04], [0.04, 0.07], [0.038, 0.07], [0.038, 0.042], [0.01, 0.032], [0.01, 0]], LAB.mat(0xf4f4f0, { roughness: 0.4 }), 28);
  funnel.position.set(0.36, 0.15, -0.06); g.add(funnel);
  var crystals = new T.Group(); g.add(crystals); crystals.position.set(-0.05, 0.085, 0.05);
  for (var k = 0; k < 40; k++) { var m = LAB.box(0.004, 0.0015, 0.008, LAB.mat(0xffffff, { roughness: 0.3 }), (Math.random() - 0.5) * 0.05, Math.random() * 0.01, (Math.random() - 0.5) * 0.05, crystals, false); m.rotation.y = Math.random() * 3; }
  crystals.visible = false;
  var cake = LAB.mesh(new T.CylinderGeometry(0.036, 0.036, 0.006, 24), LAB.mat(0xfbfbf8, { roughness: 0.9 }), 0.36, 0.215, -0.06, g); cake.visible = false;
  var steam = PR.particles(40, 0xffffff, 0.02); g.add(steam);
  LAB.benchZone('synth', X, H + 0.35, -5.6, 2.2, 0.8, 0.8, 'the fume cupboard (organic synthesis)');

  var STEPS = ['Weigh the salicylic acid', 'Add the reagent', 'Add the catalyst', 'Warm in the water bath', 'Add cold water and cool', 'Filter', 'Recrystallise', 'Dry, weigh and test'];
  var E = { step: 0, mass: 2.00, reagent: null, cat: null, temp: 70, mins: 15, cooled: false, ice: false, filter: null, recryst: null, product: null, mp: null, fe: null, runs: [], bathT: 21, heating: false, heatT: 0 };
  var root = null; function q(s) { return root && root.querySelector(s); }
  LAB.station({ id: 'synth', name: 'Make aspirin (fume cupboard)', ppe: ['coat', 'goggles', 'gloves'], view: { pos: [X + 0.05, H + 0.42, Z + 0.62], at: [X, H + 0.1, Z - 0.02] }, mview: { pos: [X, H + 0.55, Z + 0.85], at: [X, H - 0.05, Z + 0.05] }, build: build, update: update });
  function fb(t, k) { var f = q('#sfb'); if (f) { f.innerHTML = t; f.className = 'fb ' + (k || ''); } }
  function build(el) {
    root = el;
    el.innerHTML = '<p class="mut">Make aspirin from salicylic acid, then find your yield and check how pure it is. Every choice matters.</p>' +
      '<ol class="steps" id="ssteps"></ol><div id="sbody"></div><p class="fb" id="sfb"></p>' +
      '<h3>Your batches</h3><div style="overflow-x:auto"><table id="stab"></table></div>';
    draw();
  }
  function steps() { var o = q('#ssteps'); if (o) o.innerHTML = STEPS.map(function (s, i) { return '<li class="' + (i < E.step ? 'done' : i === E.step ? 'on' : '') + '">' + s + '</li>'; }).join(''); }
  function draw() {
    if (!root) return; steps();
    var B = q('#sbody'), s = E.step;
    if (s === 0) B.innerHTML = '<label>Mass of salicylic acid <output id="smo">' + E.mass.toFixed(2) + ' g</output></label><input type="range" id="sm" min="1" max="3" step="0.05" value="' + E.mass + '" style="width:100%;accent-color:#ff9e8f"><div class="row"><button class="b pri" id="sgo">Weigh it into the flask</button></div><p class="mut">Ethanoic anhydride is used in excess, so salicylic acid is the limiting reagent.</p>';
    if (s === 1) B.innerHTML = '<div class="row"><button class="b" data-r="anh">5 cm³ ethanoic anhydride</button><button class="b" data-r="acid">5 cm³ glacial ethanoic acid</button></div>';
    if (s === 2) B.innerHTML = '<div class="row"><button class="b" data-c="h2so4">5 drops conc. H₂SO₄</button><button class="b" data-c="none">No catalyst</button></div>';
    if (s === 3) B.innerHTML = '<label>Water bath <output id="sto">' + E.temp + ' °C</output></label><input type="range" id="st" min="40" max="100" step="5" value="' + E.temp + '" style="width:100%;accent-color:#ff9e8f">' +
      '<label>Time <output id="smi">' + E.mins + ' min</output></label><input type="range" id="smn" min="5" max="30" step="5" value="' + E.mins + '" style="width:100%;accent-color:#ff9e8f"><div class="row"><button class="b pri" id="sheat">Warm it (swirling)</button></div>';
    if (s === 4) B.innerHTML = '<p class="mut">Excess anhydride must be destroyed with water before you open the flask out of the cupboard.</p><div class="row"><button class="b" data-w="slow">Add 2 cm³ cold water dropwise, then 40 cm³ more</button><button class="b" data-w="fast">Tip in 40 cm³ water all at once</button></div><label style="justify-content:flex-start;gap:8px"><input type="checkbox" id="sice" checked> Then stand it in the ice bath for 10 minutes</label>';
    if (s === 5) B.innerHTML = '<div class="row"><button class="b" data-f="buchner">Büchner funnel, under reduced pressure</button><button class="b" data-f="gravity">Gravity filtration (filter paper in a funnel)</button></div>';
    if (s === 6) B.innerHTML = '<p class="mut">Recrystallising removes unreacted salicylic acid and other impurities, but you always lose some product.</p><div class="row"><button class="b" data-x="min">Dissolve in the minimum hot ethanol/water, cool slowly</button><button class="b" data-x="lots">Dissolve in lots of hot solvent</button><button class="b" data-x="skip">Skip it</button></div>';
    if (s === 7) {
      var P = E.product;
      B.innerHTML = '<div class="row" style="align-items:baseline;gap:12px"><span class="big">' + P.mass.toFixed(2) + ' g</span><span class="mut">of dry product</span></div>' +
        '<table><tr><td>Theoretical yield</td><td>' + P.theo.toFixed(2) + ' g</td></tr><tr><td>Percentage yield</td><td><b>' + P.pct.toFixed(0) + '%</b></td></tr></table>' +
        '<div class="row"><button class="b" id="smp">Melting point</button><button class="b" id="sfe">FeCl₃ test</button><button class="b" id="snmr">Run its NMR spectrum ↗</button></div><div id="sres"></div><div class="row"><button class="b pri" id="snew">Make another batch</button></div>';
    }
    wire();
  }
  function wire() {
    var b;
    if ((b = q('#sm'))) b.oninput = function () { E.mass = +this.value; q('#smo').textContent = E.mass.toFixed(2) + ' g'; };
    if ((b = q('#sgo'))) b.onclick = function () { LAB.sfx('clink'); flask.setFill(0.05); next('Weighed ' + E.mass.toFixed(2) + ' g of salicylic acid (' + (E.mass / MSA * 1000).toFixed(1) + ' mmol) into a conical flask.'); };
    root.querySelectorAll('[data-r]').forEach(function (x) { x.onclick = function () { E.reagent = x.dataset.r; LAB.sfx('pour', 0.6); flask.setFill(0.18); next(E.reagent === 'anh' ? 'Added ethanoic anhydride. It is a lachrymator (makes your eyes stream), which is one reason this is done in a fume cupboard.' : 'Added glacial ethanoic acid. Hmm: will that acylate a phenol well?'); }; });
    root.querySelectorAll('[data-c]').forEach(function (x) { x.onclick = function () { E.cat = x.dataset.c; LAB.sfx(E.cat === 'none' ? 'click' : 'drip', 0.6); next(E.cat === 'none' ? 'No catalyst added.' : 'Five drops of concentrated sulfuric acid: an acid catalyst.'); }; });
    if ((b = q('#st'))) b.oninput = function () { E.temp = +this.value; q('#sto').textContent = E.temp + ' °C'; };
    if ((b = q('#smn'))) b.oninput = function () { E.mins = +this.value; q('#smi').textContent = E.mins + ' min'; };
    if ((b = q('#sheat'))) b.onclick = function () {
      if (E.heating) return; E.heating = true; E.heatT = 2.5; hp.userData.led.material.color.set(0xff3b30); LAB.sfx('click');
      if (E.temp >= 100) LAB.safetyHit('aspboil', 3, 'A boiling water bath is too hot for this: ethanoic anhydride boils at 140 °C but the aspirin starts to break down. About 70–80 °C is enough.');
      fb('Warming at ' + E.temp + ' °C for ' + E.mins + ' minutes…');
    };
    root.querySelectorAll('[data-w]').forEach(function (x) { x.onclick = function () {
      E.water = x.dataset.w; E.ice = q('#sice').checked; LAB.sfx('pour', 0.7); flask.setFill(0.55);
      if (E.water === 'fast') LAB.safetyHit('aspwater', 4, 'Adding lots of water at once to excess anhydride reacts violently and spits hot ethanoic acid. Add a few drops first, carefully.');
      setTimeout(function () { crystals.visible = true; crystals.scale.set(1, E.ice ? 2.2 : 1.3, 1); }, 600);
      next(E.ice ? 'Crystals of crude aspirin appear as it cools in the ice bath.' : 'Some crystals form at room temperature.');
    }; });
    root.querySelectorAll('[data-f]').forEach(function (x) { x.onclick = function () { E.filter = x.dataset.f; crystals.visible = false; flask.setFill(0.01); cake.visible = true; LAB.sfx('pour', 0.5); next(E.filter === 'buchner' ? 'Filtered under reduced pressure and washed with a little ice-cold water. Fast, and the crystals end up fairly dry.' : 'Gravity filtration: slow, and the crystals stay wet.'); }; });
    root.querySelectorAll('[data-x]').forEach(function (x) { x.onclick = function () { E.recryst = x.dataset.x; finish(); }; });
    if ((b = q('#smp'))) b.onclick = function () { var P = E.product; E.mp = P.mp; out(P.sharp ? 'Melting point <b>' + P.mp + '</b>: sharp and close to the literature value (136 °C), so it is fairly pure.' : 'Melting point <b>' + P.mp + '</b>: low and over a range. Impurities lower and broaden the melting point.'); LAB.sfx('click'); mission(); };
    if ((b = q('#sfe'))) b.onclick = function () { var P = E.product; E.fe = P.phenol > 0.05; out(E.fe ? 'FeCl₃ turns <b style="color:#b06ad6">purple</b>: there is still a phenol OH, so unreacted salicylic acid is present (aspirin itself has no free phenol).' : 'FeCl₃ stays <b style="color:#c9a227">yellow-orange</b>: no free phenol, so very little salicylic acid is left.'); LAB.sfx('drip'); mission(); };
    if ((b = q('#snmr'))) b.onclick = function () { window.open('/lab/nmr/?mol=' + encodeURIComponent(E.product.pct > 2 ? 'aspirin' : 'salicylic acid'), '_blank', 'noopener'); };
    if ((b = q('#snew'))) b.onclick = function () { Object.assign(E, { step: 0, reagent: null, cat: null, water: null, filter: null, recryst: null, product: null, mp: null, fe: null }); cake.visible = false; crystals.visible = false; flask.setFill(0.01); fb(''); draw(); };
  }
  function out(h) { var r = q('#sres'); if (r) r.innerHTML = '<p>' + h + '</p>'; }
  function next(msg) { E.step++; fb(msg, 'good'); draw(); }
  function finish() {
    // conversion of salicylic acid in the water bath
    var reag = E.reagent === 'anh' ? 0.96 : 0.06, cat = E.cat === 'none' ? 0.55 : 1;
    var tf = Math.exp(-Math.pow((Math.min(E.temp, 85) - 80) / 22, 2)) * (E.temp > 90 ? 0.8 : 1), time = 1 - Math.exp(-E.mins / 7);
    var conv = Math.min(0.97, reag * cat * tf * time);
    var hydro = (E.temp > 90 ? 0.08 : 0) + (E.water === 'fast' ? 0.03 : 0); // some aspirin hydrolysed back
    var rec = (E.ice ? 0.92 : 0.72) * (E.filter === 'buchner' ? 0.95 : 0.85);
    var theo = E.mass / MSA * MASP, asp = theo * conv * (1 - hydro) * rec;
    var unreactedSA = E.mass * (1 - conv * (1 - hydro)) * 0.55 * rec; // some unreacted acid crystallises with the product
    var purity, mass, phenol;
    if (E.recryst === 'skip') { mass = asp + unreactedSA + (E.filter === 'gravity' ? 0.12 : 0.04); phenol = unreactedSA / Math.max(0.01, mass); }
    else { var keep = E.recryst === 'min' ? 0.8 : 0.45; mass = asp * keep; phenol = unreactedSA * 0.03 / Math.max(0.01, mass); }
    purity = asp * (E.recryst === 'skip' ? 1 : (E.recryst === 'min' ? 0.8 : 0.45)) / Math.max(0.01, mass);
    mass = Math.max(0, mass + (Math.random() - 0.5) * 0.02);
    var pct = 100 * mass / theo;
    var sharp = purity > 0.97 && E.recryst !== 'skip';
    var mp = mass < 0.05 ? '— (too little to measure)' : sharp ? '134–136 °C' : purity > 0.85 ? '126–132 °C' : purity > 0.5 ? '118–128 °C' : '150–157 °C (mostly salicylic acid, m.p. 159 °C)';
    E.product = { mass: mass, theo: theo, pct: pct, purity: purity, phenol: phenol, sharp: sharp, mp: mp };
    E.runs.unshift({ m: E.mass, r: E.reagent, c: E.cat, t: E.temp, min: E.mins, x: E.recryst, pct: pct, mp: mp });
    E.step = 7; cake.visible = true; LAB.sfx('pop', 0.6);
    fb((E.recryst === 'skip' ? 'Dried the crude product.' : E.recryst === 'min' ? 'Recrystallised: pure white needles.' : 'Recrystallised, but with so much solvent that a lot stayed dissolved.') + ' Weighed it on the balance.', 'good');
    draw(); table();
    LAB.note('Synthesis', 'Aspirin batch: ' + E.mass.toFixed(2) + ' g salicylic acid, ' + (E.reagent === 'anh' ? 'ethanoic anhydride' : 'ethanoic acid') + ', ' + (E.cat === 'none' ? 'no catalyst' : 'H₂SO₄') + ', ' + E.temp + ' °C for ' + E.mins + ' min, ' + ({ min: 'recrystallised', lots: 'recrystallised (too much solvent)', skip: 'not recrystallised' })[E.recryst] + '. Yield <b>' + pct.toFixed(0) + '%</b> (' + mass.toFixed(2) + ' g of ' + theo.toFixed(2) + ' g).');
  }
  function mission() {
    var P = E.product; if (!P) return;
    if (E.mp && E.fe != null) {
      if (P.sharp && P.pct >= 50 && !E.fe) { LAB.note('Synthesis', 'Pure aspirin: m.p. ' + P.mp + ', negative FeCl₃ test, yield ' + P.pct.toFixed(0) + '%.'); LAB.complete('synth', 'Pure aspirin made with a ' + P.pct.toFixed(0) + '% yield.'); }
      else fb('For the mission you need a sharp melting point near 136 °C, a negative FeCl₃ test and at least a 50% yield. Change something and make another batch.', 'bad');
    }
  }
  function table() {
    var tb = q('#stab'); if (!tb) return;
    tb.innerHTML = '<thead><tr><th>#</th><th>Reagent</th><th>Cat.</th><th>Bath</th><th>Recryst.</th><th>Yield</th><th>m.p.</th></tr></thead><tbody>' + E.runs.slice(0, 8).map(function (r, i) {
      return '<tr><td>' + (E.runs.length - i) + '</td><td>' + (r.r === 'anh' ? 'anhydride' : 'acid') + '</td><td>' + (r.c === 'none' ? 'none' : 'H₂SO₄') + '</td><td>' + r.t + ' °C, ' + r.min + ' min</td><td>' + r.x + '</td><td>' + r.pct.toFixed(0) + '%</td><td style="font-size:12px">' + r.mp + '</td></tr>'; }).join('') + '</tbody>';
  }
  function update(dt) {}
  LAB.tick(function (dt) {
    if (E.heating) {
      E.heatT -= dt; E.bathT += (E.temp - E.bathT) * Math.min(1, dt * 1.5);
      if (E.bathT > 50 && Math.random() < 0.4) steam.userData.emit(new T.Vector3(-0.05 + (Math.random() - 0.5) * 0.08, 0.17, 0.05), new T.Vector3(0, 0.08, 0), 0.02, 1.4);
      if (E.heatT <= 0) { E.heating = false; hp.userData.led.material.color.set(0x441111); next('Warmed at ' + E.temp + ' °C for ' + E.mins + ' minutes. The solid dissolved and reacted.'); }
    } else E.bathT += (21 - E.bathT) * Math.min(1, dt * 0.3);
    steam.userData.step(dt, -0.02);
  });
  LAB.synth = E;
})();
